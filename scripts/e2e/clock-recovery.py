"""Exercise startup and resume clock recovery on an isolated local server."""
from datetime import datetime, timezone
from pathlib import Path
import json
import shutil
import sys
import time
from playwright.sync_api import sync_playwright
from local_game import local_game


def stamp(ms):
    return datetime.fromtimestamp(ms / 1000, timezone.utc).isoformat()


with local_game(Path(sys.argv[1])) as (origin, pin, api), sync_playwright() as pw:
    api('pack/p', dict(id='p', name='Test', theme='classic', settings=dict(play_mode='phones'),
                       rounds=[dict(id='r', title_lines=['Музыка'], mechanic='melody',
                                    settings={}, rules=[], timer_seconds=30, questions=[])]))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False, melody=dict(stage='listen', key='0-0')), 'PATCH')
    team = api('teams', dict(name='Test', game_id='test'))
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = browser.new_page(viewport=dict(width=360,height=740), service_workers='block')
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    p.add_init_script("""(() => {
      const request = window.fetch
      window.samples = 0
      window.realNow = Date.now
      window.fetch = async (...args) => {
        const response = await request(...args)
        if (!response.url.endsWith('/api/server-now')) return response
        window.samples++
        if (window.dropWake) {
          window.dropWake = false
          throw new Error('lost resume sample')
        }
        if (!window.resumeTest && window.samples <= 3) {
          await new Promise(resolve => setTimeout(resolve, 900))
          if (window.samples === 1 && window.dropFirst) throw new Error('lost clock response')
        }
        return response
      }
    })()""")
    p.add_init_script("localStorage.setItem('qp-team', " + json.dumps(json.dumps(team)) + ")")
    if '--resume' in sys.argv:
        p.add_init_script('window.resumeTest = true')
    if '--drop-first' in sys.argv:
        p.add_init_script('window.dropFirst = true')
    p.goto(origin + '/quiz-party/#/player', wait_until='commit')
    p.locator('.mel-wait').wait_for()
    p.wait_for_function('window.samples >= 3')
    if '--resume' in sys.argv:
        # После успешной начальной сверки имитируем сдвиг часов устройства
        # и потерю первого ответа при возвращении вкладки.
        p.wait_for_timeout(1500)
        p.evaluate("""() => {
          Date.now = () => realNow() - 800
          window.dropWake = true
          document.dispatchEvent(new Event('visibilitychange'))
        }""")
    p.evaluate("""() => new MutationObserver(() => {
      if(document.querySelector('.mel-keys button')) window.openedAt ??= realNow()
    }).observe(document.body,{childList:true,subtree:true})""")
    start = round(time.time()*1000) + 5000
    api('session', dict(melody=dict(stage='bidding', key='0-0', bidOpensAt=stamp(start),
                                     deadline=stamp(start + 10000))), 'PATCH')
    p.wait_for_function('window.openedAt')
    samples, opened = p.evaluate('[window.samples, window.openedAt]')
    print('clock requests',samples,'opening offset ms',opened-start)
    browser.close()
    assert samples > 3 and abs(opened-start) < 250
