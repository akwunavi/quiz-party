"""python3 -B scripts/e2e/two-phones.py BUILD_DIR [--through-28] [--five]

Run from the repo root with PostgreSQL 17 tools, Playwright and Chromium.
No external HTTP or database. Synthetic pack and room polling, real SQL RPCs.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from time import time
from urllib.parse import urlparse
from uuid import uuid4

from playwright.sync_api import expect, sync_playwright


def run(build, lab):
    env = {k: v for k, v in os.environ.items() if not k.startswith('PG')}
    env.update(PGHOST=str(lab), PGUSER='postgres', PGDATABASE='postgres', LC_ALL='C',
               PGOPTIONS='-c client_min_messages=warning')

    def cmd(*args, **kw):
        return subprocess.run(args, env=env, text=True, check=True, stdout=subprocess.PIPE,
                              timeout=45, **kw).stdout.strip()

    def sql(query, **params):
        values = ['--set=' + k + '=' + str(v) for k, v in params.items()]
        return cmd('psql', '-XqAt', '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=verbose',
                   *values, input=query, stderr=subprocess.PIPE)

    db = str(lab / 'db')
    cmd('initdb', '-D', db, '-U', 'postgres', '--no-locale', '-E', 'UTF8', '-A', 'trust')
    cmd('pg_ctl', '-D', db, '-l', str(lab / 'log'), '-o',
        f"-c listen_addresses='' -k {lab} -c jit=off", '-w', 'start')
    try:
        assert sql('show data_directory') == db
        sql(Path('ops/audit/bootstrap.sql').read_text())
        for path in sorted(Path('supabase/migrations').glob('*.sql')):
            if path.name[:4] <= '0026' and not path.name.endswith('_verify.sql'):
                sql(path.read_text())
        stages = ['0026','0027'] if '--through-28' in sys.argv else ['0026']
        if '--through-28' in sys.argv:
            stages.append('0028')
        for stage in stages:
            if stage == '0028':
                sql(Path('supabase/migrations/0028_game_pause.sql').read_text())
            if stage == '0027':
                sql(Path('supabase/migrations/0027_answers_editor_only.sql').read_text())
            check(build, sql)
            print(stage, 'answers, transfer, revocation and bids OK', flush=True)
    finally:
        cmd('pg_ctl', '-D', db, '-m', 'fast', '-w', 'stop')


def check(build, sql):
    game, user = str(uuid4()), str(uuid4())
    session = dict(id='room', game_id=game, pack_id='p', phase='question', round_number=0,
                   question_index=0, reveal=False, melody=dict(rv=dict(qid='q1', phase=1)))
    sql("""insert into auth.users(id) values(:'u');
        insert into editor_roles(user_id,role) values(:'u','editor');
        insert into game_sessions(created_by,game_id,phase,melody)
        values(:'u',:'g','question',:'m');""", u=user, g=game, m=json.dumps(session['melody']))
    data = {
        'game_sessions': [session],
        'teams': [],
        'packs': dict(id='p', name='Игра', theme='classic', settings=dict(play_mode='phones')),
        'pack_rounds': [dict(id=r, title_lines=['Раунд'], position=i, mechanic=kind,
                             settings={}, rules=[], timer_seconds=30)
                        for i, (r, kind) in enumerate([('r', 'four_pics'), ('music', 'melody')])],
        'player_pack_questions': [dict(id='q1', position=0, round_id='r', question_text='Столица?',
                                      answer=dict(mode='free_text'), media={}, service={})],
    }
    headers = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*',
               'Access-Control-Allow-Methods': 'GET, POST, DELETE, PATCH, OPTIONS'}
    functions = {
        'topic_action': 'p', 'team_sheet': 'g t k r race', 'team_presence': 'g t k',
        'team_submit': 'g t k r ref reply points set_points', 'claim_transfer': 'g code k',
    }
    errors = []

    def route(r):
        url = urlparse(r.request.url)
        if url.hostname == 'game.invalid':
            path = (build / (url.path.removeprefix('/quiz-party/') or 'index.html')).resolve()
            if path.is_relative_to(build) and path.is_file():
                return r.fulfill(path=path)
            return r.abort()
        if not url.path.startswith('/rest/v1/'):
            return r.abort()
        if r.request.method == 'OPTIONS':
            return r.fulfill(status=204, headers=headers)
        name = url.path.split('/')[-1]
        if name == 'answers':
            errors.append('direct answers access')
            return r.abort()
        if name not in functions:
            return r.fulfill(json=data.get(name, []), headers=headers)
        payload = r.request.post_data_json
        keys = functions[name].split()
        assert set(payload) == set(keys), (name, list(payload))
        params = {k: json.dumps(v) if isinstance(v, dict) else v
                  for k, v in payload.items() if v is not None}
        args = ','.join(k + " => :'" + k + "'" if k in params else k + ' => null' for k in keys)
        try:
            result = sql(f'set role anon; select public.{name}({args});', **params)
        except subprocess.CalledProcessError as e:
            if 'QT403' not in e.stderr:
                errors.append(e.stderr.splitlines()[0])
            return r.fulfill(status=403, json={'code': 'QT403', 'message': 'Denied'}, headers=headers)
        if name == 'topic_action':
            data['teams'].append(json.loads(result))
        if not result:
            return r.fulfill(status=204, headers=headers)
        return r.fulfill(json=json.loads(result), headers=headers)

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))

        firefox = pw.firefox.launch()
        if '--reverse' in sys.argv:
            browser, firefox = firefox, browser
        print(browser.browser_type.name, 'to', firefox.browser_type.name, flush=True)
        def phone(width=393, engine=browser):
            page = engine.new_page(viewport=dict(width=width, height=852), has_touch=True,
                                    is_mobile=engine.browser_type.name=="chromium", service_workers='block')
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.route('**/*', route)
            page.goto('https://game.invalid/quiz-party/#/player?room=room', wait_until='commit')
            return page

        teams = [('Альфа', 'Рим'), ('Бета', 'Париж'), ('Гамма', 'Прага'),
                 ('Дельта', 'Осло'), ('Омега', 'Лима')][:5 if '--five' in sys.argv else 2]
        pages = [phone(w) for w in [393, 360, 375, 412, 430][:len(teams)]]
        a, b = pages[:2]
        for page, (team, answer) in zip(pages, teams, strict=True):
            page.get_by_placeholder('Название команды').fill(team)
            page.get_by_text('Играть!', exact=True).tap()
            page.get_by_placeholder('Слово').fill(answer)
            page.locator('.pl-send').tap()
            expect(page.locator('.pl-sent')).to_contain_text(answer, timeout=10000)
        for page, team, (_, own) in zip(pages, data['teams'], teams, strict=True):
            for _, other in teams:
                if own != other:
                    expect(page.locator('body')).not_to_contain_text(other)
            ticket = page.evaluate('key => localStorage.getItem(key)',
                                   'qp-ticket-' + game + '-' + team['id'])
            sheet = sql("""set role anon; select team_sheet(:'g',:'t',:'k',0);""",
                        g=game, t=team['id'], k=ticket)
            rows = json.loads(sheet)['rows']
            assert [(r['team_id'], r['answer_text']) for r in rows] == [(team['id'], own)]
        print(len(teams), 'separate team sheets OK', flush=True)
        old_key = a.evaluate('(key) => localStorage.getItem(key)',
                             'qp-ticket-' + game + '-' + data['teams'][0]['id'])
        assert old_key
        def host_route(r):
            if r.request.url=='https://panel.invalid/':
                return r.fulfill(content_type='text/html',body='<html><body></body></html>')
            if r.request.method=='OPTIONS':
                return r.fulfill(status=204,headers=headers)
            if not r.request.url.endswith('/rpc/issue_transfer'):
                return r.abort()
            payload=r.request.post_data_json
            assert payload==dict(g=game,t=data['teams'][0]['id'])
            result=sql("set role authenticated; set request.jwt.claim.sub=:'u'; select issue_transfer(:'g',:'t');", u=user,g=game,t=payload['t'])
            return r.fulfill(json=result,headers=headers)
        host=browser.new_page()
        host.route('**/*',host_route)
        host.goto('https://panel.invalid/')
        host.add_script_tag(path='qa-panel.js')
        host.evaluate('args=>window.mountPanel(args)',dict(game=game,teams=data['teams']))
        host.get_by_text('Сменить телефон команды',exact=True).click()
        host.get_by_label('Команда для переноса').select_option(data['teams'][0]['id'])
        host.get_by_text('Получить код',exact=True).click()
        code=host.locator('strong').inner_text(timeout=8000)
        assert len(code.replace(' ',''))==12
        def total():
            rows=json.loads(sql("select json_agg(a) from answers a where team_id=:'t';", t=key))
            return host.evaluate('args=>window.total(args)',[data['teams'][0],rows])
        key = data['teams'][0]['id']
        sql("set role authenticated; set request.jwt.claim.sub=:'u'; update answers set is_correct=true where team_id=:'t';", u=user,t=key)
        def snapshot():
            return sql("select team_id,question_ref,answer_text,is_correct,stake from answers where team_id=:'t';", t=key)
        before = snapshot()
        assert 'Рим|t' in before, before
        points=total()
        assert points>0,points
        new = phone(390,firefox)
        new.get_by_text('Сменить телефон', exact=True).tap()
        new.get_by_placeholder('Код от ведущего').fill(code)
        new.get_by_text('Подключиться', exact=True).tap()
        expect(new.locator('.pl-sent')).to_contain_text('Рим', timeout=10000)
        expect(a.get_by_text('Этот телефон отключён', exact=False)).to_be_visible(timeout=12000)
        expect(b.locator('.pl-sent')).to_contain_text('Париж')
        try:
            sql("""set role anon; select team_submit(:'g',:'t',:'k',0,'q-one','stale');""",
                g=game, t=data['teams'][0]['id'], k=old_key)
        except subprocess.CalledProcessError as e:
            assert 'QT403' in e.stderr
        else:
            raise AssertionError('Previous phone was able to write')
        assert snapshot()==before
        assert points==total()
        print('HOST UI and team points before/after:',points,total(),flush=True)
        assert sql("select count(*) from teams where game_id=:'g';",g=game)==str(len(teams))
        try:
            sql("set role anon; select claim_transfer(:'g',:'c',gen_random_uuid());",g=game,c=code.replace(" ",""))
        except subprocess.CalledProcessError as e:
            assert '42501' in e.stderr
        else:
            raise AssertionError('Code reused')
        new.reload(wait_until='commit')
        expect(new.locator('.pl-sent')).to_contain_text('Рим',timeout=15000)
        print('same team, answer, grade, reload, single-use code and previous device rejected OK',flush=True)
        pages[0] = new
        a.close()
        for page in pages:
            page.evaluate('''() => {
                const observer = new MutationObserver(() => {
                    if (document.querySelectorAll('.mel-keys button').length === 5) {
                        window.opened = Date.now()
                        observer.disconnect()
                    }
                })
                observer.observe(document.body, {subtree: true, childList: true})
            }''')

        def stamp(t):
            return datetime.fromtimestamp(t, timezone.utc).isoformat()

        start = time() + 4
        session.update(round_number=1, melody=dict(key='0-0', stage='bidding',
                       bidOpensAt=stamp(start), deadline=stamp(start + 15)))
        sql("update game_sessions set round_number=1,melody=:'m' where game_id=:'g';",
            m=json.dumps(session['melody']), g=game)
        for page in pages:
            expect(page.locator('.mel-wait')).to_contain_text('ПРИГОТОВЬТЕСЬ', timeout=5000)
        for page in pages:
            expect(page.locator('.mel-keys button')).to_have_count(5, timeout=6000)
        opened = [page.evaluate('window.opened') for page in pages]
        print('Bid buttons in DOM, ms relative to start:', [t - round(start * 1000) for t in opened],
              'gap:', max(opened) - min(opened), flush=True)
        assert min(opened) >= int(start * 1000) - 5
        for i, page in enumerate(pages):
            page.locator('.mel-keys button').nth(i).tap()
            expect(page.locator('.pl-sent')).to_contain_text('Ставка принята', timeout=7000)
        assert sql("""select count(*) from (select team_id from answers where game_id=:'g'
                   group by team_id having count(*)=2 and count(*) filter
                   (where question_ref='q-mel-0-0-bid')=1) t;""", g=game) == str(len(teams))
        firefox.close()
        browser.close()
        assert not errors, errors


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as folder:
        try:
            run(Path(sys.argv[1]).resolve(), Path(folder).resolve())
        except subprocess.CalledProcessError as e:
            print(e.stderr, file=sys.stderr)
            raise
