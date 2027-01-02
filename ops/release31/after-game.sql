-- Local console only. No raw plays, identities, names, IDs, answers or free text.
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SET LOCAL statement_timeout = '10s';
SET LOCAL lock_timeout = '2s';

-- The same activity checks as the migration guard, but without taking write locks.
SELECT count(*) FILTER (WHERE paused_at IS NOT NULL OR phase IS NULL
          OR phase NOT IN ('lobby','finale') OR (phase='lobby' AND pack_id IS NOT NULL)) AS busy_rooms,
       (SELECT count(*) FROM public.teams JOIN public.game_sessions USING (game_id)
          WHERE last_seen_at >= transaction_timestamp() - interval '10 minutes') AS recent_teams
FROM public.game_sessions;

-- Compare the timestamp with the evening in the editor. A rehearsal can also be the latest play.
WITH game AS (
  SELECT h.game_id, h.pack_id, h.played_at FROM public.pack_plays h
  WHERE NOT EXISTS (SELECT FROM public.game_sessions s
                    WHERE s.game_id=h.game_id AND s.phase IS DISTINCT FROM 'finale')
  ORDER BY h.played_at DESC NULLS LAST, h.game_id LIMIT 1
), entries AS (
  SELECT a.team_id, a.question_ref, a.round_number, a.is_correct, a.created_at,
         btrim(a.answer_text) <> '' AS filled
  FROM public.answers a JOIN game USING (game_id)
), replies AS (
  SELECT a.is_correct,
    CASE WHEN r.mechanic NOT IN ('stakes_unique','stakes_free')
      THEN extract(epoch FROM a.created_at-s.shown_at) END AS sec
  FROM entries a CROSS JOIN game g
  JOIN public.pack_questions p ON a.question_ref='q-'||p.id::text
  JOIN public.pack_rounds r ON r.id=p.round_id AND r.pack_id=g.pack_id
  LEFT JOIN public.question_shown s ON s.game_id=g.game_id
    AND s.question_ref=a.question_ref AND s.round_number=a.round_number
  WHERE a.filled
), participants AS (
  SELECT id FROM public.teams JOIN game USING (game_id)
  UNION SELECT team_id FROM entries
)
SELECT to_char(g.played_at AT TIME ZONE 'UTC','YYYY-MM-DD HH24:MI:SS') AS played_utc,
       (SELECT count(*) FROM participants) AS teams,
       (SELECT count(*) FROM public.question_shown JOIN game USING (game_id)) AS shown,
       (SELECT count(*) FROM entries) AS all_rows,
       (SELECT count(rating) FROM public.question_ratings JOIN game USING (game_id)) AS votes,
       stats.*
FROM game g CROSS JOIN (
  SELECT count(*) AS replies, count(*) FILTER (WHERE is_correct) AS correct,
         count(*) FILTER (WHERE is_correct IS NULL) AS ungraded,
         count(*) FILTER (WHERE sec < 0) AS before_show,
         count(*) FILTER (WHERE sec >= 0) AS timed,
         percentile_disc(ARRAY[0.5,0.95]) WITHIN GROUP (ORDER BY round(sec,2))
           FILTER (WHERE sec >= 0) AS p50_p95_seconds
  FROM replies
) stats;
ROLLBACK;
