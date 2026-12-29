"""Black-box test of the installed APK on a disposable Android TV emulator."""
import io
import os
import ipaddress
import json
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


def send(identity, action, **args):
    # Connect from the emulator's own private network. Keep stdin open until
    # NanoHTTPD closes the response. No forwarding or public listener on the runner.
    payload = json.dumps(dict(action=action, **args)).encode()
    headers = ("POST /api HTTP/1.1\r\nHost: " + address + ":7331\r\n"
               "Content-Type: application/json\r\nX-Quiz: " + identity +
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
        r"INSTRUMENTATION_RESULT: (webviewDisk|webviewMetrics|gameDisk)=(\d+)", result)), flush=True)
    rows.append(row)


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
    assert request(host, "state")["phase"] == "lobby"
    joining_address, joining = scan("join")
    assert joining_address == address
    request(player, "join", code=joining, name="Команда ТВ")
    request(host, "start", rev=0)
    assert request(player, "answer", index=0, choice=1, previous=-1)["choice"] == 1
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
if os.getenv("GITHUB_STEP_SUMMARY"):
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
        print("\n".join(rows), file=out)
