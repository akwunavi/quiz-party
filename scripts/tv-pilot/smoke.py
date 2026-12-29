"""Black-box test of the installed APK on a disposable Android TV emulator."""
import io
import ipaddress
import json
import re
import secrets
import subprocess
import time

from PIL import Image
import zxingcpp


APP = "ru.quizparty.tv.pilot"
COMPONENT = APP + "/ru.quizparty.tv.MainActivity"


def adb(*args):
    return subprocess.check_output(["adb", *args], timeout=30)


def start():
    adb("shell", "am", "start", "-W", "-n", COMPONENT)
    time.sleep(2)
    assert adb("shell", "pidof", APP).strip(), "TV process did not start"


def scan(role):
    for _ in range(32):
        picture = Image.open(io.BytesIO(adb("exec-out", "screencap", "-p")))
        for barcode in zxingcpp.read_barcodes(picture.convert("RGB")):
            match = re.fullmatch(r"http://([0-9.]+):7331/#" + role + r"=([0-9a-f]{48})", barcode.text)
            if match:
                assert ipaddress.IPv4Address(match[1]).is_private
                print("Decoded " + role + " QR from the Android TV display", flush=True)
                return match.groups()
        time.sleep(1)
    # Only public status information on failure. Never emit a screenshot or token.
    status = adb("shell", "dumpsys", "window", "windows").decode(errors="replace")
    print([line for line in status.splitlines() if "mCurrentFocus" in line][:1])
    logs = adb("logcat", "-d", "-t", "400", "AndroidRuntime:E", "chromium:W", "*:S").decode(errors="replace")
    print(re.sub(r"[a-f0-9]{32,}", "[redacted]", logs[-1200:]))
    print(adb("shell", "wm", "size").decode())
    print(adb("shell", "getprop", "ro.build.version.release").decode())
    raise RuntimeError("Did not see " + role + " QR in the running TV app")


def request(identity, action, **args):
    # Connect from the emulator's own private network. Keep stdin open until
    # NanoHTTPD closes the response. No forwarding or public listener on the runner.
    payload = json.dumps(dict(action=action, **args)).encode()
    headers = ("POST /api HTTP/1.1\r\nHost: " + address + ":7331\r\n"
               "Content-Type: application/json\r\nX-Quiz: " + identity +
               "\r\nConnection: close\r\nContent-Length: " + str(len(payload)) + "\r\n\r\n")
    cmd = ["adb", "shell", "-T", "toybox", "nc", "-w", "5", address, "7331"]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE) as nc:
        nc.stdin.write(headers.encode() + payload)
        nc.stdin.flush()
        nc.wait(timeout=12)
        response = nc.stdout.read()
    assert response.startswith(b"HTTP/1.1 200"), "LAN request failed: " + action
    return json.loads(response.split(b"\r\n\r\n", 1)[1])


start()
address, pairing = scan("host")
host, player = secrets.token_hex(24), secrets.token_hex(24)
request(host, "pair", code=pairing)
_, joining = scan("join")
request(player, "join", code=joining, name="Команда ТВ")
request(host, "start", rev=0)
assert request(player, "answer", index=0, choice=1, previous=-1)["choice"] == 1
request(host, "pause", rev=1)
adb("shell", "am", "force-stop", APP)
start()
assert request(player, "state")["choice"] == 1
assert request(host, "state")["paused"] is True
adb("shell", "input", "keyevent", "KEYCODE_DPAD_CENTER")
_, replacement = scan("host")
assert replacement != pairing
print("Android TV passed: pairing, registration, answer, pause, process restart, D-pad")
