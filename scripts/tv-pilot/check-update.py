"""Read-only, offline checks for two already signed TV APKs on the maintainer's PC."""
import argparse
import os
from pathlib import Path
import re
import subprocess
import zipfile


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def describe(tools, path, sdk):
    def run(program, *args):
        exe = tools / (program + (".bat" if program == "apksigner" else ".exe") if os.name == "nt" else program)
        return subprocess.check_output([str(exe), *args, str(path)], text=True, encoding="utf-8", errors="replace")

    manifest = run("aapt", "dump", "badging")
    package = re.search(r"^package: name='([^']+)' versionCode='([0-9]+)'", manifest, re.M)
    minimum = re.search(r"^sdkVersion:'([0-9]+)'", manifest, re.M)
    require(package and minimum and "leanback-launchable-activity:" in manifest, "Unsupported TV APK")
    require("application-debuggable" not in manifest, "Debug application")
    require(int(minimum[1]) <= sdk, "This TV needs a newer Android version")
    output = run("apksigner", "verify", "--print-certs")
    certs = re.findall(r"^Signer #[0-9]+ certificate SHA-256 digest: ([a-fA-F0-9]{64})\s*$", output, re.M)
    require(len(certs) == 1, "Expected a single validated Android signing certificate")
    return package[1], int(package[2]), certs[0].lower()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("installed", type=Path, help="Trusted copy of the APK installed on this device")
    parser.add_argument("candidate", type=Path)
    parser.add_argument("--tools", type=Path, required=True, help="Android SDK build-tools folder")
    parser.add_argument("--pilot", action="store_true", help="Allow the isolated pilot ID instead of the stable ID")
    parser.add_argument("--sdk", type=int, required=True, help="Android API level on this TV")
    parser.add_argument("--free-bytes", type=int, required=True, help="Available bytes before copying the installer")
    args = parser.parse_args()
    old, new = (describe(args.tools, path, args.sdk) for path in (args.installed, args.candidate))
    expected = "ru.quizparty.tv.pilot" if args.pilot else "ru.quizparty.tv"
    require(old[0] == new[0] == expected, "Application ID or channel changed")
    require(old[2] == new[2], "Signing certificate changed")
    require(0 < old[1] < new[1] <= 2_100_000_000, "Version code must increase")
    # Keep an APK for Downloads, one staged install, a decoded copy for
    # installation, 1 MiB for metadata and the library's 512 MiB reserve.
    # ART compilation and Android's own reserve are device-specific.
    size = args.candidate.stat().st_size
    with zipfile.ZipFile(args.candidate) as archive:
        estimate = 2 * size + sum(item.file_size for item in archive.infolist()) + (513 << 20)
    print(f"{expected} {old[1]} -> {new[1]}, download {size} bytes, free-space estimate {estimate} bytes")
    require(args.free_bytes >= estimate, "Insufficient free space before download")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, subprocess.CalledProcessError, zipfile.BadZipFile) as error:
        raise SystemExit(str(error))
