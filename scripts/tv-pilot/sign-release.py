"""Sign a reviewed stable TV build offline. Keep the keystore and passphrases outside the repo."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import runpy
import subprocess
import tempfile
import zipfile


checks = runpy.run_path(str(Path(__file__).with_name("check-update.py")))
describe, require = checks["describe"], checks["require"]
PACKAGE = "ru.quizparty.tv"


def digest(path):
    with path.open("rb") as stream:
        return hashlib.sha256(stream.read()).hexdigest()


def sign(args, work):
    tools = args.tools.resolve()
    signer = ["java", "-jar", str(tools / "lib" / "apksigner.jar")]
    source, result = work / "unsigned.apk", work / "QuizParty-TV.apk"
    source.write_bytes(args.unsigned.read_bytes())
    original = digest(source)
    require(original == args.sha256.lower(), "Unsigned APK checksum changed")
    require(not args.output.exists(), "Use a new output directory")
    require(1 <= args.version_code <= 2100000000, "Invalid version code")
    require(args.version_code == 1 or args.previous, "Supply the previous trusted stable APK")
    require(args.keystore.is_file(), "Keystore missing")
    aapt = tools / ("aapt.exe" if os.name == "nt" else "aapt")
    badging = subprocess.check_output([str(aapt), "dump", "badging", str(source)],
                                      text=True, encoding="utf-8", errors="replace")
    package = re.search(r"^package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", badging, re.M)
    require(package and package[1] == PACKAGE and int(package[2]) == args.version_code, "Unexpected channel or version")
    require("application-debuggable" not in badging and "leanback-launchable-activity:" in badging, "Not a release TV build")
    minimum = re.search(r"^sdkVersion:'(\d+)'", badging, re.M)
    require(minimum and int(minimum[1]) <= 26, "Minimum SDK changed")
    with zipfile.ZipFile(source) as archive:
        require(not any(re.fullmatch(r"META-INF/[^/]+\.(SF|RSA|DSA|EC)", n, re.I)
                        for n in archive.namelist()), "Input already signed")
    require(b"APK Sig Block 42" not in source.read_bytes(), "Input already signed")
    align = tools / ("zipalign.exe" if os.name == "nt" else "zipalign")
    subprocess.run([str(align), "-c", "4", str(source)], check=True)
    old = describe(tools, args.previous, 26) if args.previous else None
    if old:
        require(old[0] == PACKAGE and old[1] < args.version_code, "Wrong channel or non-increasing update")

    # With no env variables apksigner prompts locally. Passwords never appear in argv.
    password = []
    for option, name in (("--ks-pass", "TV_SIGN_STORE_PASS"), ("--key-pass", "TV_SIGN_KEY_PASS")):
        if name in os.environ:
            password.extend([option, "env:" + name])
    subprocess.run([*signer, "sign", "--ks", str(args.keystore), "--ks-key-alias", args.alias,
                    *password, "--v4-signing-enabled", "false", "--out", str(result), str(source)], check=True)
    app, version, cert = describe(tools, result, 26)
    require((app, version) == (PACKAGE, args.version_code), "Signed manifest changed")
    require(not old or cert == old[2], "Signing certificate changed")
    info = subprocess.check_output([*signer, "verify", "--print-certs", str(result)],
                                   text=True, encoding="utf-8", errors="replace")
    require("CN=Android Debug" not in info, "Refusing Android debug certificate")
    subprocess.run([str(align), "-c", "4", str(result)], check=True)
    manifest = dict(package=app, versionCode=version, versionName=package[3], minimumSdk=int(minimum[1]),
                    previousVersionCode=old[1] if old else None, certificateSha256=cert,
                    unsignedSha256=original, sha256=digest(result), bytes=result.stat().st_size, apk=result.name)
    args.output.mkdir(mode=0o700)
    try:
        (args.output / "release.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
        result.rename(args.output / result.name)
    except OSError:
        (args.output / "release.json").unlink(missing_ok=True)
        args.output.rmdir()
        raise
    print(f"{app} v{version}, {manifest['bytes']} bytes, SHA-256 {manifest['sha256']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("unsigned", type=Path)
    parser.add_argument("--tools", type=Path, required=True, help="Android SDK build-tools/35.0.0")
    parser.add_argument("--keystore", type=Path, required=True)
    parser.add_argument("--alias", required=True)
    parser.add_argument("--sha256", required=True, help="Expected digest of the reviewed unsigned APK")
    parser.add_argument("--version-code", type=int, required=True)
    parser.add_argument("--previous", type=Path, help="Trusted previous signed stable APK, required after v1")
    parser.add_argument("--output", type=Path, required=True, help="New directory for APK and release.json")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(dir=args.output.parent) as temp:
        sign(args, Path(temp))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, subprocess.CalledProcessError, zipfile.BadZipFile) as error:
        raise SystemExit(str(error))
