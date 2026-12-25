"""python3 -B scripts/e2e/paired-bids.py BUILD_DIR [--pause] [--five]

Independent Chromium sessions against an isolated local room. Rotate delayed
room state delivery between teams in five-team mode. DOM mutation times are not physical screen paint times.
"""
from datetime import datetime, timezone
import json
import os
import re
from pathlib import Path
import shutil
import sys
import time

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def stamp(ms):
    return datetime.fromtimestamp(ms / 1000, timezone.utc).isoformat()


def player(browser, origin, api, width, name, errors):
    team = api('teams', dict(name=name, game_id='test'))
    page = browser.new_page(viewport=dict(width=width, height=800), has_touch=True,
                            is_mobile=True, service_workers='block')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
    page.goto(origin + '/quiz-party/#/player', wait_until='commit')
    page.locator('.mel-wait').wait_for(timeout=45000)
    page.evaluate("""() => {
      const fetch = window.fetch
      window.fetch = async (...args) => {
        const response = await fetch(...args)
        if (response.url.includes('/api/session') && response.status === 200) {
          const state = await response.clone().json()
          if (state?.melody?.stage === 'bidding' && !state.paused_at) {
            const key = state.melody.key
            if (window.trial?.key === key) {
              const trial = window.trial
              // Buffer first. This simulates late delivery to the UI, not a TCP
              // timeout or repeated abort of the original response body.
              const buffered = new Response(await response.arrayBuffer(), {
                headers: response.headers, status: response.status
              })
              await new Promise(resolve => setTimeout(resolve, trial.delay))
              trial.end = Date.parse(state.melody.deadline)
              trial.received ??= Date.now()
              return buffered
            }
          }
        }
        return response
      }
      new MutationObserver(() => {
        const t = window.trial
        if (!t) return
        const buttons = document.querySelectorAll('.mel-keys button')
        if (!t.opened && buttons.length === 5) {
          const dom = Date.now()
          const at = performance.now()
          if (buttons[0].getClientRects().length) {
            t.opened = Date.now()
            t.dom = dom
            const mark = performance.getEntriesByName('qp.bid.wake', 'mark')
              .find(m => m.detail.end === t.end && m.startTime <= at)
            if (mark) {
              t.wake = dom - Math.round(at - mark.startTime)
              t.corrected = mark.detail.sinceStartMs
            }
          }
        }
        if (t.opened && !buttons.length) t.closed ??= Date.now()
      }).observe(document.body, {subtree:true, childList:true})
    }""")
    return page, team['id']


def run(browsers, origin, _, api, pause):
    api('pack/p', dict(id='p', name='Test', theme='classic', settings=dict(play_mode='phones'),
                       rounds=[dict(id='r', title_lines=['Музыка'], mechanic='melody',
                                    settings={}, rules=[], timer_seconds=30, questions=[])]))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False, melody=dict(stage='listen', key='0-0')), 'PATCH')
    errors = []
    five = '--five' in sys.argv
    names = ['Альфа', 'Бета', 'Гамма', 'Дельта', 'Омега'][:5 if five else 2]
    widths = [393, 360, 375, 412, 430]
    clients = [player(browsers[i], origin, api, widths[i], name, errors)
               for i, name in enumerate(names)]
    pages, ids = zip(*clients)
    assert len(set(ids)) == len(names)
    samples = []
    lead = int(re.search(r"BID_LEAD_MS = (\d+)", (Path(__file__).resolve().parents[2] / "src/lib/liveWindow.ts").read_text())[1])
    delays = [0, 450, 900, 1800, 3200]
    trials = ([delays[i:] + delays[:i] for i in range(5)] if five
              else [[0, d] for d in (0, 900, 3200)])
    for i, lags in enumerate(trials + ([[0] * len(pages)] if pause else [])):
        key = f'0-{i}'
        if i:
            api('session', dict(melody=dict(stage='listen', key=key)), 'PATCH')
            for page in pages:
                expect(page.locator('.mel-wait')).to_contain_text('СЛУШАЕМ', timeout=15000)
        for page, lag in zip(pages, lags, strict=True):
            page.evaluate('t => {window.trial = t}', dict(key=key, delay=lag))
        start = round(time.time()*1000) + lead
        end = start + 10000
        api('session', dict(melody=dict(stage='bidding', key=key, bidOpensAt=stamp(start),
                                         deadline=stamp(end))), 'PATCH')
        for page in pages:
            try:
                page.wait_for_function('window.trial.opened > 0', timeout=14000)
            except Exception:
                print(page.evaluate('window.trial'), page.locator('body').inner_text(), errors)
                raise
            expect(page.locator('.mel-keys button')).to_have_count(5)
        stats = [page.evaluate('window.trial') for page in pages]
        opened = [t['opened'] - start for t in stats]
        received = [t['received'] - start for t in stats]
        wake = [t['wake'] - start if 'wake' in t else None for t in stats]
        dom = [t['dom'] - start for t in stats]
        print('delays', lags, 'received', received, 'wake', wake, 'dom', dom, 'opened', opened,
              'gap', max(opened) - min(opened), flush=True)
        if i < len(trials):
            for page in pages:
                page.wait_for_function('window.trial.closed > 0', timeout=15000)
            closed = [page.evaluate('window.trial.closed') - end for page in pages]
            print('closed', closed, flush=True)
            for j, lag in enumerate(lags):
                samples.append(dict(trial=i+1, team=names[j], width=widths[j], delay=lag,
                                    received=received[j], wake=wake[j], corrected=stats[j].get('corrected'),
                                    dom=dom[j], opened=opened[j], closed=closed[j],
                                    remaining=max(0, end - start - max(0, opened[j]))))
            if five:
                (Path(os.environ.get('QP_REPORT_DIR', '.')) / 'measurements.json').write_text(json.dumps(samples, ensure_ascii=False))
            assert min(opened) >= -100, opened
            assert all(-100 <= dt < 1000 for dt in closed), closed
            for j, lag in enumerate(lags):
                if lag == 3200:
                    assert received[j] >= lag - lead and opened[j] >= received[j]
                    assert opened[j] < 500, (names[j], received, opened)
                assert opened[j] - max(0, received[j]) < 500, (names[j], lag, received, opened)
            continue
        def submit(j):
            pages[j].locator('.mel-keys button').nth(choices[j]).tap()
            expect(pages[j].locator('.pl-sent')).to_contain_text('Ставка принята')
        choices = list(range(5)) if five else [1, 2]
        submit(0)
        api('session?ifStateRev=' + str(api('session')['state_rev']),
            dict(paused_at=stamp(round(time.time()*1000))), 'PATCH')
        timers = [page.get_by_role('timer') for page in pages]
        for page in pages:
            expect(page.get_by_text('Таймер на паузе')).to_be_visible(timeout=5000)
        pages[0].wait_for_timeout(400)
        frozen = [timer.inner_text() for timer in timers]
        pages[0].wait_for_timeout(10500)
        assert time.time()*1000 > end
        assert len(set(frozen)) == 1 and frozen == [timer.inner_text() for timer in timers], frozen
        for j in range(1, len(pages)):
            submit(j)
        rows = api('answers')
        assert len(rows) == len(pages)
        assert {r['team_id']: r['answer_text'] for r in rows} == {
            team: str(10 - 2*choice) for team, choice in zip(ids, choices, strict=True)}
        print('pause', frozen, 'saved', [r['answer_text'] for r in rows], flush=True)
    assert not errors, errors


if __name__ == '__main__':
    with local_game(sys.argv[1]) as game, sync_playwright() as pw:
        browsers = [pw.chromium.launch(executable_path=shutil.which('chromium')) for _ in range(5 if '--five' in sys.argv else 2)]
        try:
            run(browsers, *game, '--pause' in sys.argv)
        finally:
            for browser in browsers:
                browser.close()
