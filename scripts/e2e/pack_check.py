"""Снимок редактора подменяется только в локальном Chromium. Игра остаётся в лобби."""
from io import BytesIO
import wave
import subprocess
import imageio_ffmpeg
from playwright.sync_api import expect


def verify_pack(page, api, images, pack, question, rnd, out):
    with BytesIO() as raw:
        with wave.open(raw, 'wb') as f:
            f.setparams((1, 2, 8000, 0, 'NONE', ''))
            f.writeframes(bytes(16000))
        images['/api/media/read.wav'] = ('audio/wav', raw.getvalue())
    images['/api/media/bad.png'] = ('image/png', b'not an image')
    # Короткий технический видеосигнал, без звука и внешних адресов.
    sample = subprocess.check_output([imageio_ffmpeg.get_ffmpeg_exe(), '-loglevel', 'error', '-f', 'lavfi',
                                      '-i', 'color=blue:size=64x36:duration=1', '-an', '-c:v', 'libvpx',
                                      '-f', 'webm', 'pipe:1'])
    images['/api/media/check.webm'] = ('video/webm', sample)
    hidden = dict(question, id='draft', hidden=True, question_text='Скрытый вопрос',
                  media=dict(voice='secret.mp3'))
    visible = dict(question, position=1, media=dict(question=['bad.png'], voice='read.wav'))
    source = dict(pack, status='draft', rounds=[dict(rnd, rules=['Запишите ответ'], questions=[hidden, visible])])
    state = api('session')
    reads, writes = [], []
    def observe(request):
        if (request.method not in ('GET', 'HEAD', 'OPTIONS') and '/auth/' not in request.url
                and '/storage/v1/object/list/' not in request.url):
            writes.append(request.method + ' ' + request.url.split('?')[0])
        if 'secret.mp3' in request.url:
            writes.append('hidden file')

    def read(route):
        reads.append(1)
        route.fulfill(json=source)

    page.on('request', observe)
    page.route('**/api/pack/demo?*', read)
    page.evaluate("""() => {
        window.qpLeaks = []
        window.qpWatch = new MutationObserver(() => {
            if (document.querySelector('.pv-backdrop, .mel-overlay, .jp-overlay, .mz-overlay, .maze-overlay'))
                window.qpLeaks.push('portal')
        })
        qpWatch.observe(document.body, {subtree:true, childList:true})
    }""")
    start = page.get_by_role('button', name='Проверить игру', exact=True)
    section = page.locator('.ed-rehearsal')
    result = section.locator('.ed-run-report')
    def reopen():
        page.get_by_role('button', name='К списку пакетов', exact=True).click()
        page.get_by_role('button', name='Открыть пакет «Проверка слайдов»', exact=True).click()
        expect(start).to_be_enabled()
    try:
        page.set_viewport_size(dict(width=320, height=640))
        reopen()
        start.click()
        expect(result).to_be_visible(timeout=30000)
        expect(result).to_contain_text('вопросов 1 · файлов 2 · экранов 4')
        print('Pack check: first report', result.inner_text(), flush=True)
        assert not result.get_by_text('Не удалось проверить', exact=False).count(), result.inner_text()
        assert 'Озвучка вопроса' not in result.inner_text(), result.inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), page.evaluate("""() =>
            Array.from(document.querySelectorAll('.ed-page *')).filter(n=>n.getBoundingClientRect().right > innerWidth+1)
              .map(n=>n.className).slice(0,20)""")
        page.screenshot(path=out / 'rehearsal-320.png', full_page=True)
        result.get_by_role('button').filter(has_text='Файл вопроса 1').first.click()
        expect(page.locator('.qm-window textarea').first).to_have_value(question['question_text'])
        page.get_by_role('button', name='Закрыть без сохранения').click()
        page.get_by_role('button', name='К пакету', exact=True).click()
        expect(start).to_be_visible()
        print('Pack check: bad image, silent voice, hidden row, editor target OK', flush=True)
        # Второй снимок отличается. Устаревший отчёт должен исчезнуть.
        start.click()
        expect(page.locator('iframe[title="Проверка экрана проектора"]')).to_have_count(1)
        visible['question_text'] = 'Другой цвет?'
        expect(section.get_by_role('alert')).to_contain_text('изменился', timeout=20000)
        expect(result).to_have_count(0)
        start.click()
        section.get_by_role('button', name='Остановить', exact=True).click()
        expect(page.locator('iframe[title="Проверка экрана проектора"]')).to_have_count(0)
        expect(result).to_have_count(0)
        print('Pack check: stale snapshot and cancel OK', flush=True)

        from pack_matrix import make_rounds
        failures = []
        for theme in ['theatre', 'ny_book', 'enchanted_forest', 'classic']:
            source.update(theme=theme, rounds=make_rounds(rnd, question, theme))
            reopen()
            start.click()
            expect(result).to_be_visible(timeout=180000)
            hints = result.locator('details.ed-readability')
            if hints.count():
                assert not hints.evaluate('el => el.open')
                assert not hints.locator('button').first.is_visible()
                hints.locator('summary').click()
                expect(hints.get_by_role('button').first).to_be_visible()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                assert 'возможно, обрезан' not in hints.inner_text()
                assert 'не удалось' not in hints.inner_text().lower()
                print('Pack check: small labels folded, links accessible', theme, flush=True)
            summary = result.inner_text()
            problems = [s for s in summary.splitlines() if 'не удалось' in s.lower() or 'экран не открылся' in s]
            print('Pack check:', theme, summary.splitlines()[0], 'issues', summary[:900], flush=True)
            failures.extend((theme, line) for line in problems)
            if 'не открывается' in summary or 'файл не найден' in summary:
                failures.append((theme, 'fixture media failed'))
            print('Scene diagnostics:', theme, [line for line in summary.splitlines()
                  if '×' in line or 'не удалось' in line.lower()][:50], flush=True)
            page.screenshot(path=out / ('preflight-' + theme + '.png'), full_page=True)
        assert not failures, failures[:12]
        assert not writes, writes
        assert not page.evaluate('window.qpLeaks'), 'portal outside preview'
        final = api('session')
        assert all(final.get(k) == state.get(k) for k in ('game_id', 'phase', 'round_number', 'question_index'))
        print('Pack check: 4 themes, no writes, no leaked portals, lobby unchanged', flush=True)
    finally:
        page.remove_listener('request', observe)
        page.unroute('**/api/pack/demo?*', read)
        page.evaluate('window.qpWatch.disconnect()')
        page.set_viewport_size(dict(width=1280, height=800))
