"""Local Chromium audit. Build Vite with VITE_SUPABASE_URL=https://fixture.invalid
and VITE_SUPABASE_ANON_KEY=local-fixture-key. Pass dist and screenshot directories.
The editor only sees intercepted responses. The host uses a temporary local game.
"""

from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, time, json, shutil
from urllib.parse import urlparse
from local_game import local_game

build = Path(sys.argv[1]).resolve()
out = Path(sys.argv[2])
out.mkdir(exist_ok=True)
role = dict(
    user_id="tester",
    display_name="Анна",
    role="owner",
    email="admin@example.test",
    can_edit_all=True,
)
pack = dict(
    id="p",
    name="Наш квиз 10",
    status="ready",
    created_by="tester",
    theme="classic",
    updated_at="2026-12-23T09:00:00Z",
    settings=dict(play_mode="phones"),
)
packs = [
    dict(pack, id=str(i) if i else "p", name=n, status=st)
    for i, (n, st) in enumerate(
        [
            ("Наш квиз 10", "ready"),
            ("Кино, сериалы и мультфильмы", "draft"),
            ("Музыкальный квиз", "played"),
            ("Зимний турнир", "archived"),
        ]
    )
]
rounds = [
    dict(
        id="r" + str(i),
        pack_id="p",
        mechanic=m,
        title_lines=[name],
        position=i,
        settings={},
        rules=["Обсудите ответ в команде"],
        timer_seconds=30,
    )
    for i, (m, name) in enumerate(
        [
            ("standard", "Разминка"),
            ("four_pics", "Три попытки"),
            ("race", "Гонка бульдогов"),
            ("melody", "Угадай мелодию"),
            ("blitz", "Блиц"),
        ]
    )
]
qs = [
    dict(
        id="q" + str(i),
        round_id=r["id"],
        position=0,
        hidden=False,
        question_text="Какой город называют Северной Венецией?",
        media={},
        service={},
        answer=dict(mode="free_text", correct="Санкт-Петербург"),
    )
    for i, r in enumerate(rounds)
]
errors = []
writes = []


def shot(p, name):
    p.wait_for_timeout(380)
    print(
        name,
        p.evaluate(
            """()=>[document.documentElement.scrollWidth,innerWidth,...[...document.querySelectorAll('button,a,input,select,summary')].filter(e=>e.offsetWidth&&e.getBoundingClientRect().right>innerWidth+2&&e.closest('.adm-ov-panel,.ed-page,.remote')).slice(0,6).map(e=>e.innerText.slice(0,18)||e.ariaLabel)]"""
        ),
    )
    assert (
        p.evaluate("document.documentElement.scrollWidth") <= p.viewport_size["width"]
    ), name
    p.screenshot(path=out / (name + ".jpg"), quality=85)


def mock(route):
    req = route.request
    u = urlparse(req.url)
    if u.hostname == "site.test":
        f = build / (u.path.removeprefix("/quiz-party/") or "index.html")
        return route.fulfill(path=f) if f.is_file() else route.abort()
    if u.hostname != "fixture.invalid":
        return route.abort()
    t = u.path.split("/")[-1]
    if req.method == "OPTIONS":
        return route.fulfill(
            status=200,
            headers={
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Methods": "*",
            },
        )
    if req.method == "HEAD":
        return route.fulfill(
            status=200,
            headers={
                "Content-Range": "0-4/5",
                "Access-Control-Expose-Headers": "Content-Range",
            },
        )
    if req.method == "POST":
        writes.append(t)
    if t == bad or req.method != "GET":
        return route.fulfill(status=400, json={"message": "test fault"})
    data = {
        "editor_roles": [
            role,
            dict(
                role,
                user_id="2",
                role="editor",
                display_name="Александра",
                email="long.address.example@private.example.test",
            ),
        ],
        "packs": packs,
        "pack_rounds": rounds,
        "pack_questions": qs,
    }.get(t, [])
    if "object" in req.headers.get("accept", "") or "user_id=eq." in u.query:
        data = data[0] if data else None
    if t == "pack_questions" and isinstance(data, list):
        # PostgREST сообщает размер выборки в ответе на select(count="exact").
        return route.fulfill(json=data, headers={
            "Content-Range": f"0-{len(data)-1}/{len(data)}" if data else "*/0",
            "Access-Control-Expose-Headers": "Content-Range",
        })
    route.fulfill(json=data)


def page(w=390, h=810):
    p = b.new_page(
        viewport=dict(width=w, height=h),
        is_mobile=w < 800,
        has_touch=True,
        service_workers="block",
    )
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.set_default_timeout(40000)
    return p


def editor(w=390, auth=True):
    p = page(w)
    p.route("**/*", mock)
    if auth:
        tok = json.dumps(
            dict(
                access_token="fixture",
                refresh_token="test",
                expires_at=int(time.time()) + 6000,
                token_type="bearer",
                user=dict(id="tester", email=role["email"]),
            )
        )
        p.add_init_script(
            f'localStorage.setItem("sb-fixture-auth-token",JSON.stringify({tok}));localStorage.setItem("qp-editor-role",JSON.stringify({json.dumps(role)}))'
        )
    p.goto("https://site.test/quiz-party/#/editor")
    p.locator(".ed-list" if auth else "input").first.wait_for()
    return p


def text(p, n):
    return p.get_by_text(n, exact=True).first


def panels():
    global bad
    bad = ""
    p = editor(320, False)
    shot(p, "login")
    p.close()
    p = editor()
    text(p, pack["name"]).wait_for()
    print(p.locator("body").inner_text()[:460], errors)
    shot(p, "packs")
    text(p, "Архив · 1").click()
    text(p, "Зимний турнир").wait_for()
    assert not text(p, pack["name"]).count()
    text(p, "К пакетам").click()
    search = p.get_by_label("Поиск по названию")
    search.fill("МУЗЫК")
    assert text(p, "Музыкальный квиз").count() == 1
    assert not text(p, pack["name"]).count()
    search.fill("")
    p.get_by_label("Редакторы и права доступа").first.click()
    shot(p, "roles")
    p.get_by_label("К списку пакетов").first.click()
    text(p, pack["name"]).click()
    shot(p, "pack")
    print(p.locator("body").inner_text()[:530])
    p.set_viewport_size(dict(width=1440, height=900))
    shot(p, "pack-wide")
    p.set_viewport_size(dict(width=320, height=700))
    shot(p, "pack-small")
    p.close()
    bad = "packs"
    p = editor()
    text(p, "Обновить список").wait_for()
    shot(p, "list-fail")
    bad = ""
    text(p, "Обновить список").click()
    text(p, pack["name"]).wait_for()
    bad = "packs"
    text(p, "Банк вопросов").click()
    p.get_by_text("Не удалось открыть банк", exact=False).first.wait_for()
    assert "packs" not in writes, writes
    text(p, "Новый пакет").click()
    p.get_by_label("Название нового пакета").fill("Тест")
    text(p, "Создать пакет").evaluate("el => {el.click(); el.click()}")
    p.get_by_text("Создание не подтверждено", exact=False).first.wait_for()
    assert writes.count("packs") == 1, writes
    p.close()
    bad = ""
    p = editor()
    text(p, pack["name"]).wait_for()
    # A legacy game cache lacks hidden questions. Never edit that copy.
    p.evaluate(
        "pack => localStorage.setItem('qp-pack-p', JSON.stringify(pack))",
        dict(pack, name="Старый пакет", rounds=[]),
    )
    bad = "packs"
    text(p, pack["name"]).click()
    text(p, "Повторить").wait_for()
    shot(p, "pack-fail")
    bad = ""
    text(p, "Повторить").click()
    p.locator(".ed-tb").wait_for()
    p.close()


def host():
    with local_game(build) as (origin, pin, api):
        api(
            "pack/p",
            dict(
                pack, rounds=[dict(r, questions=[qs[i]]) for i, r in enumerate(rounds)]
            ),
        )
        api(
            "session",
            dict(
                game_id="g",
                pack_id="p",
                phase="lobby",
                round_number=0,
                question_index=0,
                timer_started_at=None,
                reveal=False,
                melody={},
            ),
            "PATCH",
        )
        for name in [
            "Север",
            "Изподвыподверта",
            "Котики",
            "Очень длинное название команды",
            "Волна",
        ]:
            api("teams", dict(name=name, game_id="g"))
        p = page()
        p.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
        p.route(
            "**/*",
            lambda r: (
                r.continue_() if r.request.url.startswith(origin + "/") else r.abort()
            ),
        )
        p.goto(origin + "/quiz-party/#/admin")
        p.get_by_label("Ещё", exact=True).wait_for()
        shot(p, "lobby")
        for label, n in [
            ("Ещё", "menu"),
            ("Звук", "sound"),
            ("Время", "timing"),
            ("Ход игры", "preview"),
        ]:
            p.get_by_label(label, exact=True).first.tap()
            shot(p, n)
            if n == "menu":
                draw = text(p, "Рандомайзер команд")
                draw.click()
                names = p.get_by_label("ВСТАВЬ ИМЕНА")
                names.fill("Ира\nОлег")
                p.keyboard.press("Escape")
                p.get_by_label("Ещё", exact=True).first.tap()
                draw.click()
                assert names.input_value() == "Ира\nОлег"
                assert not api("session").get("random_groups")
            if n == "sound":
                assert p.locator(".adm-media-controls button").evaluate(
                    "el => el.clientWidth >= el.parentElement.clientWidth - 2"
                )
            print(n, p.locator(".adm-ov-panel").inner_text()[:210])
            p.get_by_label("Закрыть", exact=True).first.tap()
        text(p, "Выбрать раунд").tap()
        shot(p, "rounds")
        p.get_by_label("Закрыть", exact=True).first.tap()
        text(p, "Команды · 5").tap()
        shot(p, "teams")
        print(p.locator(".adm-ov-panel").inner_text()[:350])
        for title, n in [
            ("Таблица результатов", "results"),
            ("Ручная коррекция", "adjust"),
            ("Оценки игры", "ratings"),
        ]:
            p.get_by_text(title, exact=False).first.click()
            shot(p, n)
            p.keyboard.press("Shift+Tab")
            assert p.locator(".adm-ov-panel").last.evaluate(
                "el=>el.contains(document.activeElement)"
            )
            p.keyboard.press("Escape")
            assert p.locator(".adm-ov-panel").count() == 1
            assert p.evaluate("document.body.style.overflow") == "hidden"
        p.locator(".adm-ov-close").first.click()
        assert p.evaluate("document.body.style.overflow") != "hidden"
        p.set_viewport_size(dict(width=1440, height=900))
        shot(p, "lobby-wide")
        p.set_viewport_size(dict(width=320, height=620))
        shot(p, "lobby-small")
        p.get_by_label("Ещё", exact=True).first.tap()
        text(p, "Пакет и офлайн").tap()
        shot(p, "offline")
        p.locator(".adm-ov-close").first.click()
        # Обзор не должен требовать второго нажатия выше области прокрутки.
        p.set_viewport_size(dict(width=375, height=610))
        dialogs = []

        def confirm_round(dialog):
            dialogs.append(dialog.message)
            if len(dialogs) == 1:
                dialog.dismiss()
            else:
                dialog.accept()

        p.on("dialog", confirm_round)
        p.get_by_label("Ход игры", exact=True).first.tap()
        panel = p.locator(".adm-ov-panel")
        panel.get_by_role("button", name="Разминка").tap()
        assert not dialogs
        target = panel.get_by_role("button", name="Блиц")
        target.tap()
        assert len(dialogs) == 1 and "Блиц" in dialogs[0]
        assert panel.is_visible() and api("session")["phase"] == "lobby"
        target.tap()
        assert len(dialogs) == 2 and dialogs[0] == dialogs[1]
        panel.wait_for(state="hidden")

        def wait_intro(number):
            for _ in range(60):
                session = api("session")
                if session["phase"] == "round_intro" and session["round_number"] == number:
                    return
                p.wait_for_timeout(100)
            raise AssertionError((session["phase"], session["round_number"]))

        wait_intro(4)
        p.locator(".remote-head small", has_text="Правила").first.wait_for()
        p.get_by_label("Ещё", exact=True).first.tap()
        panel.get_by_text("Выбрать раунд", exact=True).tap()
        p.locator(".adm-round").nth(1).tap()
        assert len(dialogs) == 3 and "Три попытки" in dialogs[-1]
        wait_intro(1)
        p.remove_listener("dialog", confirm_round)
        print("Round confirmation OK")
        for i in [0, 1, 2, 4]:
            api(
                "session",
                dict(phase="question", round_number=i, question_index=0, melody={}),
                "PATCH",
            )
            p.wait_for_timeout(2300)
            shot(p, "live" + str(i))
        p.close()


def deep():
    global bad
    bad = ""
    p = editor(320)
    text(p, pack["name"]).click()
    p.locator(".ed-tb").wait_for()
    p.get_by_label("Настройки", exact=True).first.click()
    shot(p, "settings")
    p.get_by_label("Пакет", exact=True).first.click()
    text(p, "Разминка").click()
    shot(p, "round")
    print("round", p.locator("body").inner_text()[:360])
    p.get_by_label("Настройки", exact=True).first.click()
    shot(p, "rset")
    p.get_by_label("Настройки", exact=True).first.click()
    p.get_by_label("Правила", exact=True).first.click()
    shot(p, "rules")
    p.get_by_label("Вопросы", exact=True).first.click()
    p.get_by_text("Какой город", exact=False).first.click()
    shot(p, "question")
    print(p.locator("body").inner_text()[:320])
    p.close()


with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which("chromium"))
    for run in (deep, panels, host):
        run()
    b.close()
    assert not errors, errors
