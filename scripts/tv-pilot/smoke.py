"""Black-box test of the installed APK on a disposable Android TV emulator."""
import io
import hashlib
import os
import ipaddress
import json
from pathlib import Path
import re
import secrets
import subprocess
import sys
import time

from PIL import Image
import zxingcpp


APP = "ru.quizparty.tv.pilot"
COMPONENT = APP + "/ru.quizparty.tv.MainActivity"


def adb(*args):
    return subprocess.check_output(["adb", *args], timeout=30)


def start():
    adb("shell", "am", "start", "-S", "-W", "-n", COMPONENT)
    time.sleep(2)
    assert adb("shell", "pidof", APP).strip(), "TV process did not start"


def scan(role):
    # Android TV can bring its launcher in front during first-boot setup.
    # Return to the existing singleTask without restarting the game.
    for attempt in range(32):
        if attempt in (7, 18):
            focus = adb("shell", "dumpsys", "window").decode(errors="replace")
            if not any(APP in line and "mCurrentFocus" in line for line in focus.splitlines()):
                print("Restore foreground after TV setup", flush=True)
                adb("shell", "am", "start", "-W", "-n", COMPONENT)
        picture = Image.open(io.BytesIO(adb("exec-out", "screencap", "-p")))
        for barcode in zxingcpp.read_barcodes(picture.convert("RGB")):
            match = re.fullmatch(r"http://([0-9.]+):7331/#" + role + r"=([0-9a-f]{48})", barcode.text)
            if match:
                assert ipaddress.IPv4Address(match[1]).is_private
                print("Decoded " + role + " QR from the Android TV display", flush=True)
                return match.groups()
        time.sleep(1)
    # Only public status information on failure. Never emit a screenshot or token.
    status = adb("shell", "dumpsys", "window").decode(errors="replace")
    print([line for line in status.splitlines() if "mCurrentFocus" in line][:1])
    logs = adb("logcat", "-d", "-t", "400", "AndroidRuntime:E", "chromium:W", "*:S").decode(errors="replace")
    print(re.sub(r"[a-f0-9]{32,}", "[redacted]", logs[-1200:]))
    print(adb("shell", "wm", "size").decode())
    print(adb("shell", "getprop", "ro.build.version.release").decode())
    raise RuntimeError("Did not see " + role + " QR in the running TV app")


def request(identity, action, **args):
    # Retry only TCP refusal (nothing sent). Never replay a command if a
    # response could have got lost after the server received the request.
    for attempt in range(6):
        try:
            return send(identity, action, **args)
        except ConnectionRefusedError:
            print("Connection refused while testing", action, "attempt", attempt + 1, flush=True)
            time.sleep(1)
    raise ConnectionError("Server did not come back")


def send(identity, action, *, path="/api", upload=None, plan=None, command=None, **args):
    # Connect from the emulator's own private network. Keep stdin open until
    # NanoHTTPD closes the response. No forwarding or public listener on the runner.
    if upload is None:
        message = command if command is not None else dict(action=action, **args)
        payload = json.dumps(message, ensure_ascii=False).encode()
        content = "application/json"
    else:
        payload = upload
        content = "application/octet-stream\r\nX-Plan: " + plan
    headers = ("POST " + path + " HTTP/1.1\r\nHost: " + address + ":7331\r\n"
               "Content-Type: " + content + "\r\nX-Quiz: " + identity +
               "\r\nConnection: close\r\nContent-Length: " + str(len(payload)) + "\r\n\r\n")
    cmd = ["adb", "shell", "-T", "toybox", "nc", "-w", "5", address, "7331"]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE) as nc:
        nc.stdin.write(headers.encode() + payload)
        nc.stdin.flush()
        nc.wait(timeout=12)
        response = nc.stdout.read()
        if not response and b"Connection refused" in nc.stderr.read():
            raise ConnectionRefusedError()
    if not response:
        raise RuntimeError("Server returned an empty response")
    status = response.split(b"\r\n", 1)[0].decode(errors="replace")
    if path == "/live" and status.startswith("HTTP/1.1 409"):
        reason = json.loads(response.split(b"\r\n\r\n", 1)[1]).get("error")
        known = ("Обнови подключение к ТВ", "Игра сменилась", "Войди по QR-коду", "Проверь подключение команды",
                 "ТВ не ответил вовремя. Проверь экран игры", "Экран приостановлен", "Срок запроса истёк",
                 "Пульт или команда уже сменились", "Верни игру на экран ТВ и подключи ведущего",
                 "Не удалось сохранить игру. Проверь место на ТВ")
        raise AssertionError(f"TV live conflict: {reason if reason in known else 'unknown'}")
    assert status.startswith("HTTP/1.1 200"), f"LAN request failed: {action} ({status})"
    return json.loads(response.split(b"\r\n\r\n", 1)[1])


def footprint(label):
    # Don't allow a foreground task to auto-restart while measuring it.
    adb("shell", "am", "force-stop", APP)
    result = adb("shell", "am", "instrument", "-w", APP + ".test/ru.quizparty.tv.SizeProbe").decode()
    values = {k: int(v) for k, v in re.findall(r"INSTRUMENTATION_RESULT: (\w+Bytes)=(\d+)", result)}
    if len(values) != 3:
        raise RuntimeError("StorageStats unavailable: " + result[-500:])
    app, data, cache = (values[key] for key in ("appBytes", "dataBytes", "cacheBytes"))
    assert app > 0 and data >= cache
    row = f"| {label} | {app} | {data - cache} | {cache} | {app + data} |"
    print(row, flush=True)
    print("Allocated blocks in bytes (subsets, not additional)", dict(re.findall(
        r"INSTRUMENTATION_RESULT: (webviewDisk|webviewMetrics|gameDisk|historyDisk|packsDisk|blockSize|freeDisk)=(\d+)", result)), flush=True)
    rows.append(row)
    return {k:int(v) for k,v in re.findall(r"INSTRUMENTATION_RESULT: (historyDisk|packsDisk|blockSize|freeDisk)=(\d+)", result)}


def wait_display(host):
    for _ in range(40):
        state = request(host, "state")
        if not state["hidden"]:
            return state
        time.sleep(.2)
    raise RuntimeError("The TV screen did not render")


def fresh_trial(label):
    global address
    if os.getenv("TV_DEVICE") == "older":
        footprint(label + " · installed")
    # Measure only across actual process boundaries. Killing WebView to
    # measure the lobby would interrupt pairing and invalidate that test.
    start()
    host, player = secrets.token_hex(24), secrets.token_hex(24)
    address, pairing = scan("host")
    request(host, "pair", code=pairing)
    assert wait_display(host)["phase"] == "lobby"
    joining_address, joining = scan("join")
    assert joining_address == address
    request(player, "join", code=joining, name="Команда ТВ")
    opening = request(host, "timing", rev=0, seconds=90)["rev"] if label == "Compact" else 0
    started = request(host, "start", rev=opening)
    assert request(player, "answer", index=0, choice=1, previous=-1, turn=started["turn"])["choice"] == 1
    if label == "Compact":
        # No prior pause or HOME. Android may discard the process between
        # the answer acknowledgement and the next clock checkpoint.
        adb("shell", "am", "force-stop", APP)
        resume(host, player)
        restored = wait_display(host)
        assert restored["paused"] and 0 < restored["ms"] <= started["ms"]
        assert restored["turn"] == started["turn"] and restored["received"] == 1
        assert restored["teamStatus"][0]["choice"] == 1
        resumed = request(host, "resume", rev=restored["rev"])
        assert not resumed["paused"] and 0 < resumed["ms"] <= restored["ms"]
        print("Forced stop after live answer retained the turn, answer and clock", flush=True)
        adb("shell", "input", "keyevent", "KEYCODE_HOME")
        deadline = time.monotonic() + 8
        while not request(host, "state")["hidden"]:
            assert time.monotonic() < deadline, "TV did not enter background"
            time.sleep(.15)
        frozen = request(host, "state")
        assert frozen["paused"] and frozen["ms"] > 0
        adb("shell", "am", "start", "-W", "-n", COMPONENT)
        for _ in range(25):
            if not request(host, "state")["hidden"]:
                break
            time.sleep(.2)
        visible = request(host, "state")
        assert not visible["hidden"] and visible["paused"] and visible["ms"] == frozen["ms"]
        print("HOME and return: manual resume required, time preserved", flush=True)
        offer = request(host, "transfer", name="Команда ТВ", rev=visible["rev"])
        assert offer["moving"] == "Команда ТВ" and "#team=" in offer["link"]
        player = secrets.token_hex(24)
        moved = request(player, "takeTeam", code=offer["link"].split("#team=")[1])
        assert moved["choice"] == 1 and moved["paused"] and moved["ms"] == frozen["ms"]
        print("Team replacement on installed APK preserved the answer and clock", flush=True)
    else:
        request(host, "pause", rev=1)
    footprint(label + " · saved")
    resume(host, player)
    time.sleep(2)  # Server readiness precedes WebView input readiness.
    adb("shell", "input", "keyevent", "KEYCODE_DPAD_CENTER")
    _, replacement = scan("host")
    assert replacement != pairing
    print(label + " passed: pairing, answer, pause, process restart, D-pad", flush=True)
    return host, player


def resume(host, player):
    start()
    for _ in range(10):
        try:
            if request(player, "state")["choice"] == 1 and request(host, "state")["paused"] is True:
                return
        except (AssertionError, OSError):
            pass
        time.sleep(1)
    raise RuntimeError("Answer or pause lost")


def upgrade_game(host, player, saved):
    # The old pilot wrote this state, its archived demo and its local media.
    # Deliberately interrupt a session only on a disposable Android TV AVD.
    def restored():
        start()
        state = wait_display(host)
        end = time.monotonic() + 30
        while state.get("recovering"):
            assert time.monotonic() < end, "Media recovery did not finish"
            time.sleep(.25)
            state = request(host, "state")
        assert state["paused"] and not state["failed"]
        for key in ("phase", "packId", "index", "count", "ms", "received", "text"):
            assert saved[key] == state[key], key
        for key in ("score", "name", "choice"):
            assert saved["teamStatus"][0][key] == state["teamStatus"][0][key], key
        reply = request(player, "state")
        assert reply["choice"] == saved["teamStatus"][0]["choice"] and reply["paused"]
        assert "correct" not in reply
        return state

    def version(code):
        package = adb("shell", "dumpsys", "package", APP).decode()
        assert re.search(r"\bversionCode=" + str(code) + r"\b", package)

    def rejected(path, reason):
        result = subprocess.run(["adb", "install", "-r", "-t", path],
                                capture_output=True, timeout=90)
        assert result.returncode and reason in result.stdout + result.stderr, result.stderr[-350:]

    free_samples = []

    def sample():
        # df is partition-wide. Other processes can change it, so this is a
        # sampled low water mark, not a byte-perfect maximum for this app.
        fields = adb("shell", "df", "-k", "/data").splitlines()[-1].split()
        free_samples.append(int(fields[-3]) * 1024)

    version(4)
    previous = footprint("Previous compact · saved game and package")
    rejected("QuizParty-TV-rejected.apk", b"INSTALL_FAILED_UPDATE_INCOMPATIBLE")
    version(4)
    candidate = "QuizParty-TV.apk"
    download = "/data/local/tmp/quizparty-ci-update.apk"
    length = str(Path(candidate).stat().st_size)
    sample()
    adb("push", candidate, download)
    try:
        sample()
        session = adb("shell", "pm", "install-create", "-r", "-t", "-S", length)
        number = re.search(rb"\[(\d+)\]", session)[1].decode()
        try:
            assert b"Success" in adb("shell", "pm", "install-write", "-S", length, number, "base.apk", download)
            sample()
        finally:
            assert b"Success" in adb("shell", "pm", "install-abandon", number)
        version(4)
        restored()
        adb("shell", "am", "force-stop", APP)
        sample()
        result = adb("shell", "pm", "install", "-r", "-t", download)
        assert b"Success" in result, result[-350:]
        sample()
        version(6)
    finally:
        adb("shell", "rm", "-f", download)
    sample()
    rejected("QuizParty-TV-previous.apk", b"INSTALL_FAILED_VERSION_DOWNGRADE")
    version(6)
    restored()
    current = footprint("Compact · after in-place upgrade")
    assert current["packsDisk"] == previous["packsDisk"] > 0
    assert current["historyDisk"] == previous["historyDisk"] > 0
    line = (f"\nAPK update · download {length} bytes · /data free before {free_samples[0]} · "
            f"sampled minimum {min(free_samples)} · after cleanup {free_samples[-1]} bytes")
    rows.append(line)
    print(line, flush=True)
    print("Other signer, cancellation, downgrade and same-signer upgrade checked", flush=True)
    return restored()


def media_trial(host, player, *, upgrade=False):
    # The last footprint probe stopped the paused demo with replacement QR open.
    resume(host, player)
    scan("host")
    adb("shell", "input", "keyevent", "KEYCODE_DPAD_CENTER")
    state = request(host, "state")
    for _ in range(25):
        if not state["pairing"]:
            break
        time.sleep(0.3)
        state = request(host, "state")
    assert not state["pairing"], "Pairing QR still on screen"
    for _ in range(state["total"]):
        state = request(host, "close", rev=state["rev"])
        state = request(host, "next", rev=state["rev"])
    assert state["phase"] == "final"
    state = request(host, "again", rev=state["rev"])
    assert state["phase"] == "lobby"
    if upgrade:
        old_games = request(host, "history", offset=0)["games"]
        assert len(old_games) == 1 and old_games[0]["pack"] == "demo"
    source = Path("quizpack/online")
    manifest = json.loads((source / "manifest.json").read_text(encoding="utf-8"))
    media = {item["hash"]: item["mime"] for item in manifest["files"]}
    assert set(media.values()) == {"image/webp", "audio/wav", "video/webm"}

    def library(action, **args):
        return request(host, action, path="/library", rev=state["rev"], **args)

    plan = library("plan", manifest=manifest)
    print("TV plan in bytes", {k: plan[k] for k in ("free", "required", "download") if k in plan}, flush=True)
    assert plan["ready"] and sorted(plan["missing"]) == sorted(media)
    for digest in plan["missing"]:
        assert re.fullmatch("[a-f0-9]{64}", digest)
        data = (source / digest).read_bytes()
        result = request(host, "upload", path="/file/" + digest, upload=data, plan=plan["ticket"])
        assert result["ok"]
        print("Uploaded", media[digest], len(data), "bytes", flush=True)
    assert library("commit", ticket=plan["ticket"])["ok"]

    # A cold start must recover the library and host identity. The same quiz
    # should install again with no media transfer before it becomes active.
    start()
    state = request(host, "state")
    assert state["phase"] == "lobby"
    plan = library("plan", manifest=manifest)
    assert plan["ready"] and plan["missing"] == []
    assert library("commit", ticket=plan["ticket"])["ok"]
    assert library("select", id=manifest["id"], revision=manifest["revision"])["ok"]
    state = wait_display(host)
    assert library("verify", id=manifest["id"], revision=manifest["revision"])["files"] == 3
    joining_address, joining = scan("join")
    assert joining_address == address
    request(player, "join", code=joining, name="Команда ТВ")
    state = wait_display(host)
    state = request(host, "start", rev=state["rev"])
    for index, question in enumerate(manifest["questions"]):
        mime = media[question["media"]]
        deadline = time.monotonic() + 30
        while True:
            status = (mime, state["phase"], state.get("failed"), state.get("reason"),
                      state.get("played"), state.get("ms"))
            assert not state.get("failed"), status
            if state["phase"] == "question" and (mime.startswith("image/") or state.get("played")):
                print("Verified TV playback state", status, flush=True)
                break
            assert state["phase"] in ("loading", "question") and time.monotonic() < deadline, status
            time.sleep(0.35)
            state = request(host, "state")
        assert state["index"] == index and state["text"] == question["text"]
        choice = question["correct"]
        reply = request(player, "answer", index=index, choice=choice, previous=-1, turn=state["turn"])
        assert reply["choice"] == choice and "correct" not in reply
        if upgrade and index == 0:
            saved = request(host, "pause", rev=state["rev"])
            assert saved["paused"] and saved["ms"] > 0 and saved["received"] == 1
            state = upgrade_game(host, player, saved)
        state = request(host, "close", rev=state["rev"])
        assert state["phase"] == "reveal" and state["correct"] == choice
        state = request(host, "next", rev=state["rev"])
        print("TV WebView ready, answer accepted and revealed", mime, flush=True)
    assert state["phase"] == "final" and state["rows"][0]["score"] == len(manifest["questions"])
    history = request(host, "history", offset=0)
    assert history["count"] == 2 and history["games"][0]["teams"][0]["score"] == 3
    assert history["games"][1]["pack"] == "demo"
    if upgrade:
        assert history["games"][1:] == old_games
        state = request(host, "again", rev=state["rev"])
        assert library("verify", id=manifest["id"], revision=manifest["revision"])["files"] == 3
        print("4cc5e1e -> current pilot kept local package, scores, answers, pause and history", flush=True)
    print("Both local results retained after restart and package change", flush=True)
    print("Compact passed: local import, cold restart, deduplication and media game", flush=True)


def live_trial(host, player):
    # The compact TV itself runs the shared game's worker. The two HTTP
    # identities below are a remote and a team on its private emulator LAN.
    start()
    state = wait_display(host)
    assert state["phase"] == "lobby"
    choice = dict(id="city", round_id="quiz", position=0, hidden=False, service={}, media={},
                  question_text="Назовите столицу Италии.",
                  answer=dict(mode="choice", correct_choice="А", display="Рим",
                              choices=[dict(key=k, text=t) for k, t in
                                       zip("АБВГ", ("Рим", "Париж", "Берлин", "Москва"))]))
    rnd = dict(id="quiz", title_lines=["Города"], rules=["Дайте ответ"], position=0,
               questions=[choice], settings={}, timer_seconds=90, mechanic="standard",
               pack_id="pilot", answers_reveal="after_round")
    pack = dict(format=2, id="pilot", title="ТВ", revision=1, files=[], seconds=90,
                questions=["city"], decor={}, game=dict(id="pilot", status="ready", name="ТВ",
                theme="classic", settings=dict(play_mode="phones"), rounds=[rnd]))

    def library(action, **args):
        return request(host, action, path="/library", rev=state["rev"], **args)

    plan = library("plan", manifest=pack)
    assert plan["ready"] and plan["download"] == 0
    assert library("commit", ticket=plan["ticket"])["ok"]
    assert library("select", id="pilot", revision=1)["ok"]
    state = wait_display(host)
    assert state["packId"] == "pilot"
    request(player, "join", code=state["joinLink"].split("#join=")[1], name="Стол 1")
    state = request(host, "start", rev=request(host, "state")["rev"])
    game = state["live"]
    team = request(player, "state")["team"]["id"]

    def live(identity, route, method="GET", body=None):
        command = dict(game=game, path="/api/" + route, method=method, body=body)
        result = request(identity, "live", path="/live", command=command)
        assert result["status"] == 200, (method, route, result["status"])
        return result["body"]

    def session_ready():
        # Entering /game is asynchronous. Retry only the read-only request.
        deadline = time.monotonic() + 40
        while True:
            try:
                return live(host, "session")
            except (AssertionError, ConnectionError, RuntimeError):
                if time.monotonic() > deadline:
                    raise
                time.sleep(.5)

    intro = session_ready()
    assert intro["phase"] == "round_intro" and intro["game_id"] == game
    now = live(host, "server-now")["now"]
    stamp = time.strftime("%Y-%m-%dT%H:%M:%S", time.gmtime(now // 1000)) + f".{now % 1000:03d}Z"
    assert live(host, f"session?ifStateRev={intro['state_rev']}", "PATCH",
                dict(phase="question", question_index=0, timer_started_at=stamp))["ok"]
    current = live(host, "session")
    assert current["phase"] == "question" and current["paused_at"] is None
    answer = dict(game_id=game, team_id=team, round_number=0, question_ref="q-city", answer_text="А")
    assert live(player, "answers", "POST", [answer])["count"] == 1
    # The POST acknowledged a durable write. Kill the app before any poll.
    adb("shell", "am", "force-stop", APP)
    start()
    assert request(player, "state")["team"]["id"] == team
    restored = session_ready()
    assert restored["game_id"] == game and restored["pack_id"] == "pilot"
    assert restored["phase"] == "question" and restored["paused_at"] is not None
    assert restored["question_index"] == 0 and restored["timer_started_at"] == stamp
    for identity in (player, host):
        saved = live(identity, "answers")
        assert len(saved) == 1 and all(saved[0][key] == value for key, value in answer.items())
    assert live(host, f"session?ifStateRev={restored['state_rev']}", "PATCH", dict(paused_at=None))["ok"]
    assert live(host, "session")["paused_at"] is None
    print("Format 2 WebView: game, roles, answer, pause and resume after force-stop OK", flush=True)
    footprint("Compact · shared game after recovery")


def revision_trial(host, initial):
    # The disposable TV has completed its first media game. Keep both
    # receipts while replacing one file and cleaning the local library.
    start()
    state = wait_display(host)
    state = request(host, "again", rev=state["rev"])
    source = Path("quizpack/online")
    packet = json.loads((source / "manifest.json").read_text(encoding="utf-8"))
    packet["revision"] += 1
    packet["questions"][0]["text"] += "?"
    key = packet["id"]

    def library(action, **args):
        return request(host, action, path="/library", rev=state["rev"], **args)

    assert library("select", id="demo", revision=1)["ok"]
    state = wait_display(host)
    plan = library("plan", manifest=packet)
    assert plan["ready"] and plan["download"] == 0 and not plan["missing"]
    assert library("commit", ticket=plan["ticket"])["ok"]
    same = footprint("Compact · text update")
    assert same["packsDisk"] <= initial["packsDisk"] + same["blockSize"]

    # A local, generated image increases disk usage enough to observe the
    # second revision alongside the working one, even with large blocks.
    temp = io.BytesIO()
    pixels = bytes((n * 17 + (n >> 5) * 13 + (n >> 8)) % 256 for n in range(512 * 256 * 3))
    Image.frombytes("RGB", (512, 256), pixels).save(temp, format="PNG", compress_level=0)
    content = temp.getvalue()
    digest = hashlib.sha256(content).hexdigest()
    img = next(item for item in packet["files"] if item["mime"].startswith("image/"))
    for question in packet["questions"]:
        if question.get("media") == img["hash"]:
            question["media"] = digest
    img.update(hash=digest, mime="image/png", bytes=len(content))
    packet["revision"] += 1

    def stage():
        plan = library("plan", manifest=packet)
        assert plan["ready"] and plan["missing"] == [digest] and plan["download"] == len(content)
        assert request(host, "upload", path="/file/" + digest, upload=content, plan=plan["ticket"])["ok"]
        return plan["ticket"]

    start()
    state = wait_display(host)
    stage()
    staged = footprint("Compact · staged replacement")
    assert staged["packsDisk"] > same["packsDisk"]
    # The probe stopped the process before publication. Keep the old
    # revision playable and reuse the fully checked new image on retry.
    start()
    state = wait_display(host)
    assert library("verify", id=key, revision=2)["files"] == 3
    retry = library("plan", manifest=packet)
    assert retry["ready"] and not retry["missing"] and retry["download"] == 0
    assert library("cancel", ticket=retry["ticket"])["ok"]
    assert library("verify", id=key, revision=2)["files"] == 3
    assert library("commit", ticket=stage())["ok"]
    assert library("verify", id=key, revision=3)["files"] == 3
    changed = footprint("Compact · one new image")
    start()
    state = wait_display(host)
    assert library("remove", id=key, revision=3)["ok"]
    assert all(p["id"] != key for p in library("list")["items"])
    archive = request(host, "history", offset=0)
    assert archive["count"] == 2 and {g["pack"] for g in archive["games"]} == {key, "demo"}
    assert next(g for g in archive["games"] if g["pack"] == key)["revision"] == 1
    cleaned = footprint("Compact · removed, history retained")
    assert cleaned["packsDisk"] < same["packsDisk"]
    print("Sampled library allocation in bytes", [row["packsDisk"] for row in
          (initial, same, staged, changed, cleaned)], flush=True)
    print("Text-only reuse, interrupted update, cancellation, single-file update and independent history passed", flush=True)


if adb("shell", "getprop", "ro.kernel.qemu").strip() != b"1":
    raise RuntimeError("Use a disposable emulator")
rows = ["### Android StorageStats · bytes", "| Stage | Code | Data without cache | Cache | Total |",
        "|---|---:|---:|---:|---:|"]


def diagnostics(kind, error, trace):
    print("AVD diagnostics at failure", flush=True)
    adb("shell", "getprop", "sys.boot_completed")
    subprocess.run(["adb", "shell", "pidof", APP], check=False)
    print(adb("shell", "ip", "-4", "-o", "addr", "show").decode(), flush=True)
    focus = adb("shell", "dumpsys", "window").decode(errors="replace")
    print([line for line in focus.splitlines() if "mCurrentFocus" in line][:1])
    logs = adb("logcat", "-d", "-t", "800", "AndroidRuntime:E", "ActivityManager:I",
               "chromium:W", "*:S").decode(errors="replace")
    events = [line for line in logs.splitlines() if APP in line or "AndroidRuntime" in line]
    print(re.sub(r"[a-f0-9]{32,}", "[redacted]", "\n".join(events[-16:])))
    media_logs = adb("logcat", "-d", "-t", "1000", "MediaCodec:W", "chromium:W",
                     "CCodec:W", "ACodec:W", "cr_media:E", "*:S").decode(errors="replace")
    print(re.sub(r"[a-f0-9]{32,}", "[redacted]", media_logs[-2000:]))
    # Android WebView reports script exceptions at INFO. Never print raw
    # screen contents, URLs, credentials or arbitrary console messages.
    console = adb("logcat", "-d", "-t", "1500", "chromium:I", "*:S").decode(errors="replace")
    messages = set()
    for line in console.splitlines():
        if ":CONSOLE" not in line:
            continue
        msg = line.split('", source:', 1)[0].split("] ", 1)[-1]
        if not re.search(r"(?:\w*Error|Uncaught|TV[- :_]|tv[- :_]|worker|engine|live\.js)", msg, re.I):
            continue
        msg = re.sub(r"https?://\S+|[A-Za-z0-9_=-]{24,}|#[^\s]+", "[redacted]", msg)
        messages.add(msg[:200])
    print("WebView console", sorted(messages)[:12], flush=True)
    try:
        # Keep the accessibility dump in the emulator shell's PTY.
        view = subprocess.check_output(["adb", "shell", "-tt", "uiautomator", "dump", "/dev/tty"],
                                       stderr=subprocess.DEVNULL, timeout=8).decode(errors="replace")
        labels = ("Подключаемся", "Восстанавливаем игру", "Проверяем подключение", "Города", "Стол 1")
        print("WebView labels", [label for label in labels if label in view], flush=True)
    except subprocess.SubprocessError:
        print("WebView labels unavailable", flush=True)
    sys.__excepthook__(kind, error, trace)


sys.excepthook = diagnostics
# A/B storage comparison and in-place upgrade on the older model.
# The newer model boots directly into the distributed APK, with no
# instrumentation running before its first round.
if os.getenv("TV_DEVICE") == "older":
    debug_host, debug_player = fresh_trial("Debug")
    adb("install", "-r", "-t", "QuizParty-TV.apk")
    resume(debug_host, debug_player)
    print("Same signer replacement retained the game", flush=True)
    footprint("After replacement")
    assert b"Success" in adb("uninstall", APP)
assert b"Success" in adb("install", "-t", "QuizParty-TV.apk")
assert b"Success" in adb("install", "-t", "-r", "SizeProbe.apk")
host, player = fresh_trial("Compact")
for _ in range(10):
    adb("shell", "am", "force-stop", APP)
    resume(host, player)
footprint("Compact · 10 more starts")
media_trial(host, player)
revision_trial(host, footprint("Compact · media game"))
live_trial(host, player)
# Start a separate fixture from the real older source, rebuilt in CI with
# the same temporary test signer. Never uninstall between A and B.
assert b"Success" in adb("uninstall", APP)
assert b"Success" in adb("install", "-t", "QuizParty-TV-previous.apk")
assert b"Success" in adb("install", "-t", "-r", "SizeProbe.apk")
old_host, old_player = fresh_trial("Previous")
media_trial(old_host, old_player, upgrade=True)
if os.getenv("GITHUB_STEP_SUMMARY"):
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
        print("\n".join(rows), file=out)
