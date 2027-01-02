"""Audit bytes in the inner APK and stage just its allowlisted assets for Chromium."""
import os
from pathlib import Path
import sys
import zipfile

LIVE = {"live.js", "live.css", "engine.js"}
ASSETS = {"app.css", "library.js", "remote.js", "remote.css", "app.js", "index.html", "house.webp",
          "lora-cyrillic-700-normal.woff2", "lora-latin-700-normal.woff2"}


def inspect(apk, target=None, *, previous=False):
    sizes = {"APK": apk.stat().st_size, "DEX": 0, "backdrop": 0, "fonts": 0,
             "web": 0, "game screens": 0, "game engine": 0, "other entries": 0}
    with zipfile.ZipFile(apk) as archive:
        files = archive.infolist()
        names = {entry.filename for entry in files}
        if len(files) != len(names):
            raise ValueError("Duplicate APK entry")
        assets = {name[7:] for name in names if name.startswith("assets/")}
        allowed = ASSETS if previous else ASSETS | LIVE
        if assets != allowed:
            raise ValueError(f"Check APK payload: {sorted(assets ^ allowed)}")
        for entry in files:
            name = entry.filename
            if name.startswith("lib/") or name.endswith((".mp3", ".mp4", ".ogg", ".wav")):
                raise ValueError(f"Unexpected media or native library in pilot: {name}")
            key = "other entries"
            if name.startswith("assets/"):
                key = "fonts" if name.endswith(".woff2") else "backdrop" if name.endswith(".webp") else "web"
                if name[7:] in LIVE:
                    key = "game engine" if name.endswith("/engine.js") else "game screens"
                if target:
                    (target / name[7:]).write_bytes(archive.read(entry))
            elif name.endswith(".dex"):
                key = "DEX"
            sizes[key] += entry.compress_size
        sizes["headers, alignment and signing"] = sizes["APK"] - sum(f.compress_size for f in files)
        print(apk.name, "largest entries", sorted(((f.compress_size, f.filename) for f in files), reverse=True)[:6])
    return sizes


def main():
    before, after, dest = map(Path, sys.argv[1:4])
    dest.mkdir(parents=True, exist_ok=True)
    full, slim = inspect(before), inspect(after, dest)
    rows = ["### TV payload · bytes", "| Component | Debug | Compact | Saved |", "|---|---:|---:|---:|"]
    for key in full:
        rows.append(f"| {key} | {full[key]} | {slim[key]} | {full[key] - slim[key]} |")
    if len(sys.argv) > 4:
        old = inspect(Path(sys.argv[4]), previous=True)
        rows.extend(["", "### Compact APK changes since 4cc5e1e · bytes",
                     "| Component | Before | After | Change |", "|---|---:|---:|---:|"])
        for key in slim:
            rows.append(f"| {key} | {old[key]} | {slim[key]} | {slim[key] - old[key]:+d} |")
    # The first measured compact APK (PR #106, 3685099) is a reference,
    # not an arbitrary size cap on future functionality.
    baseline = 194_226
    delta = slim["APK"] - baseline
    rows.extend(["", f"Compact vs 3685099 ({baseline} bytes): {delta:+d} bytes"])
    if delta >= 1024:
        print(f"::warning::TV APK grew by {delta} bytes since 3685099. Check the payload report.")
    table = "\n".join(rows)
    print(table)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as out:
            print(table, file=out)
    if any(slim[key] >= full[key] for key in ("APK", "DEX", "backdrop")):
        raise ValueError("Compact build no longer saves space")


if __name__ == "__main__":
    main()
