"""python3 -B scripts/e2e/bid-resume.py BUILD — Chromium, локальная комната."""
from datetime import datetime, timezone
import json
import shutil
import sys
import time

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def stamp(seconds):
    return datetime.fromtimestamp(seconds, timezone.utc).isoformat()


def check(browser, origin, api):
    api('pack/p', dict(id='p', name='Test', theme='classic', settings=dict(play_mode='phones'),
                       rounds=[dict(id='r', title_lines=['Музыка'], mechanic='melody',
                                    settings={}, rules=[], timer_seconds=30, questions=[])]))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False, melody=dict(stage='listen', key='0-0')), 'PATCH')
    team = api('teams', dict(name='Сосны', game_id='test'))
    page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, is_mobile=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
    page.goto(origin + '/quiz-party/#/player', wait_until='commit')
    expect(page.locator('.mel-wait')).to_contain_text('СЛУШАЕМ', timeout=30000)
    page.wait_for_function('!!navigator.serviceWorker.controller')
    # Удерживаем ответ предыдущего опроса, пока ведущий открывает ставки.
    page.evaluate("""() => {
      const fetch = window.fetch
      window.wake = { starts: [], opened: 0, hidden: false, writes: 0 }
      // Headless Chromium оставляет все вкладки видимыми. Имитируем события
      // возврата и откладываем таймеры, сохраняя реальные часы и сетевые запросы.
      Object.defineProperty(document, 'hidden', {get: () => wake.hidden})
      const schedule = window.setTimeout.bind(window)
      window.setTimeout = (fn, delay, ...args) => schedule(function run() {
        if (wake.hidden) schedule(run, 100)
        else fn(...args)
      }, delay)
      wake.show = visible => {
        wake.hidden = !visible
        document.dispatchEvent(new Event('visibilitychange'))
      }
      window.fetch = async (...args) => {
        if (String(args[0]).includes('/api/answers') && args[1]?.method === 'POST') wake.writes++
        if (!String(args[0]).includes('/api/session')) return fetch(...args)
        wake.starts.push(performance.now())
        const response = await fetch(...args)
        if (wake.starts.length === 1) await new Promise(resolve => {wake.release = resolve})
        return response
      }
      new MutationObserver(() => {
        if (!wake.opened && document.querySelectorAll('.mel-keys button').length === 5)
          wake.opened = performance.now()
      }).observe(document.body, {subtree:true, childList:true})
    }""")
    page.wait_for_function('!!wake.release')
    page.evaluate('wake.show(false)')
    now = time.time()
    end = now + 5
    api('session', dict(melody=dict(stage='bidding', key='0-0', bidOpensAt=stamp(now-1),
                                    deadline=stamp(end))), 'PATCH')
    page.evaluate('''() => {
      wake.show(true)
      window.dispatchEvent(new Event('pageshow'))
      wake.at = performance.now()
      wake.release()
    }''')
    keys = page.locator('.mel-keys button')
    expect(keys).to_have_count(5, timeout=4500)
    report = page.evaluate("""() => ({
      next: Math.round(wake.starts[1]-wake.at),
      opened: Math.round(wake.opened-wake.at), requests: wake.starts.length
    })""")
    print(report)
    page.evaluate('wake.show(false)')
    time.sleep(max(0, end - time.time() + .4))
    # Нажатие по устаревшей кнопке до следующего рендера.
    page.evaluate('''() => {
      document.querySelector('.mel-keys button').click()
      wake.show(true)
    }''')
    expect(page.locator('.mel-wait')).to_contain_text('СТАВКИ ЗАКРЫТЫ', timeout=2500)
    expect(keys).to_have_count(0)
    assert not errors and api('answers') == [], errors
    assert page.evaluate("wake.writes === 0 && !localStorage.getItem('qp-answer-queue')")
    assert 0 <= report['next'] < 500, report


with sync_playwright() as pw, local_game(sys.argv[1]) as (origin, _, api):
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    check(browser, origin, api)
    browser.close()
