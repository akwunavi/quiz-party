#!/usr/bin/python3 -I
"""Two fixed reports. Only ciphertext can reach SSH stdout."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import syslog

BASE = Path(__file__).resolve().parent
CERT = BASE / 'recipient.pem'
CERT_HASH = '8533f3a7326534bded9f74a66baf498686c01285ea57f261dccd55f88cc15d59'
# Selectors identify one pack or play. No raw UUIDs in the catalogue.
PACK = "encode(sha256(uuid_send(p.id)), 'hex')"
PLAY = "encode(sha256(uuid_send(h.game_id)), 'hex')"
HISTORY = """
FROM public.pack_plays h JOIN public.packs p ON p.id=h.pack_id
WHERE NOT EXISTS (SELECT FROM public.game_sessions s
                  WHERE s.game_id=h.game_id AND s.phase IS DISTINCT FROM 'finale')
"""
QUERIES = {
    ('content', True): f"""SELECT {PACK} AS selector,p.name,p.status,p.updated_at
        FROM public.packs p ORDER BY p.updated_at DESC,p.id""",
    ('history', True): f"""SELECT {PLAY} AS selector,p.name,h.played_at
        {HISTORY} ORDER BY h.played_at DESC,h.game_id""",
    ('content', False): f"""
        SELECT r.position AS round_position,r.mechanic,r.timer_seconds,
               q.position AS question_position,q.question_text,q.answer_note,
               q.answer->>'mode' AS mode,q.answer->>'correct' AS correct,
               q.answer->>'correct_choice' AS correct_choice,
               q.answer->>'correct_order' AS correct_order,
               q.answer->>'word' AS word,q.answer->>'phrase' AS phrase,
               q.answer->'correct_pairs' AS correct_pairs,q.answer->'accept' AS accept,
               q.answer->'choices' AS choices,q.answer->'display' AS display,
               q.answer->'left' AS left_items,q.answer->'right' AS right_items,
               q.answer->'right_labels' AS right_labels,
               CASE WHEN jsonb_typeof(q.media->'question')='array'
                   THEN jsonb_array_length(q.media->'question') END AS media_count
        FROM public.packs p JOIN public.pack_rounds r ON r.pack_id=p.id
        LEFT JOIN public.pack_questions q ON q.round_id=r.id AND NOT q.hidden
        WHERE {PACK}=:'selector'
        ORDER BY r.position,q.position""",
    ('history', False): f"""
        WITH game AS (SELECT h.game_id,h.pack_id {HISTORY} AND {PLAY}=:'selector'),
        members AS (
          SELECT team_id, dense_rank() OVER (ORDER BY team_id) AS team_no FROM (
            SELECT t.id AS team_id FROM public.teams t JOIN game USING(game_id)
            UNION SELECT a.team_id FROM public.answers a JOIN game USING(game_id)
          ) m
        ), events AS (
          SELECT coalesce(a.round_number,s.round_number) AS round_number,
                 coalesce(a.question_ref,s.question_ref) AS ref,
                 a.team_id,s.shown_at,a.created_at,a.accepted_at,a.updated_at,
                 a.is_correct,a.stake,a.answer_text
          FROM (SELECT a.round_number,a.question_ref,a.team_id,a.created_at,a.accepted_at,a.updated_at,a.is_correct,a.stake,a.answer_text FROM public.answers a JOIN game USING(game_id)) a
          FULL JOIN (SELECT s.round_number,s.question_ref,s.shown_at FROM public.question_shown s JOIN game USING(game_id)) s
          USING(round_number,question_ref)
        )
        SELECT e.round_number,r.mechanic,q.position AS question_position,
          CASE WHEN q.id IS NOT NULL THEN 'question'
               WHEN e.ref ~ '^q-(adjust|paper|race|maze|duel|blitz|melody)(-[a-z0-9]+)*$'
                 THEN split_part(e.ref,'-',2) ELSE 'other' END AS kind,
          m.team_no,t.name AS team_name,(SELECT count(*) FROM members) AS team_count,
          e.shown_at,e.created_at,e.accepted_at,e.updated_at,e.is_correct,e.stake,
          CASE WHEN q.id IS NOT NULL THEN e.answer_text END AS answer_text
        FROM events e CROSS JOIN game g LEFT JOIN members m ON m.team_id=e.team_id
        LEFT JOIN public.teams t ON t.id=m.team_id AND t.game_id=g.game_id
        LEFT JOIN public.pack_questions q ON e.ref='q-'||q.id::text
          AND EXISTS (SELECT FROM public.pack_rounds pr WHERE pr.id=q.round_id AND pr.pack_id=g.pack_id)
        LEFT JOIN public.pack_rounds r ON q.round_id=r.id
        ORDER BY e.round_number,e.shown_at,q.position,m.team_no,e.created_at"""
}


def clean(row):
    # No nested settings, URLs or arbitrary properties of option objects.
    if 'choices' in row:
        row['choices'] = [{k: c.get(k) for k in ('key','text') if isinstance(c.get(k),str)}
                          for c in (row['choices'] or []) if isinstance(c,dict)]
    for key in ('correct','word','phrase','correct_choice','correct_order','mode','answer_text'):
        if isinstance(row.get(key),str) and row[key].lstrip().startswith(('{','[')):
            row[key] = None
    for key in ('correct_pairs','accept','display','left_items','right_items','right_labels'):
        if key in row and not isinstance(row[key],str):
            row[key] = [s for s in (row[key] or []) if isinstance(s,str)] if isinstance(row[key],list) else None
    return row


def report(scope, selector):
    if scope not in ('content','history') or not re.fullmatch('catalog|[0-9a-f]{64}',selector):
        raise ValueError('invalid request')
    query = QUERIES[scope, selector == 'catalog']
    sql = f"""BEGIN READ ONLY;
SET LOCAL search_path=pg_catalog;
SET LOCAL lock_timeout='1s';
SET LOCAL statement_timeout='10s';
SELECT row_to_json(item) FROM ({query} LIMIT 10001) item;
ROLLBACK;
"""
    result = subprocess.run(['/usr/bin/docker','exec','-i','supabase-db','psql','-XqAt',
        '-U','postgres','-d','postgres','-v','ON_ERROR_STOP=1','-v','selector='+selector],
        input=sql.encode(), capture_output=True, timeout=20, check=True)
    if len(result.stdout)>8*1024*1024:
        raise ValueError('report too large')
    rows = [clean(json.loads(s)) for s in result.stdout.splitlines()]
    if len(rows)>10000:
        raise ValueError('report too large')
    return json.dumps({'scope':scope,'selector':selector,'rows':rows},ensure_ascii=False).encode()


def main():
    os.umask(0o077)
    os.chdir('/')
    os.environ.clear()
    os.environ.update(PATH='/usr/bin:/bin',HOME='/root')
    if sys.argv[1:] not in (['content'],['history']):
        return 64
    scope = sys.argv[1]
    try:
        if hashlib.sha256(CERT.read_bytes()).hexdigest() != CERT_HASH:
            raise ValueError('recipient mismatch')
        selector = sys.stdin.buffer.readline(67).decode('ascii').removesuffix('\n')
        data = report(scope, selector)
        encrypted = subprocess.run(['/usr/bin/openssl','cms','-encrypt','-binary','-outform','DER',
            '-aes-256-gcm',CERT],input=data,capture_output=True,check=True,timeout=10)
        sys.stdout.buffer.write(encrypted.stdout)
        syslog.syslog('quiz-report '+scope+' completed')
        return 0
    except Exception:
        syslog.syslog('quiz-report '+scope+' rejected or failed')
        return 1


if __name__ == '__main__':
    sys.exit(main())
