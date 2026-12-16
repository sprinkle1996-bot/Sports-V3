#!/usr/bin/env python3
"""Pre-push smoke check for Sports V3 (no build step, no dependencies).

Catches the class of bug that broke V3.2 on 2026-12-16: a splice that
deleted helper functions next to the edited code, so every card render
threw and the app reported "Could not load scores."

Usage: python3 smoke_check.py [path-to-standalone-dir]
Exit code 0 = safe to push, 1 = do not push.
"""
import json, re, subprocess, sys
from pathlib import Path

root = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
failures = []

def check(name, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + name + (f" — {detail}" if detail and not ok else ""))
    if not ok:
        failures.append(name)

app = (root / "app.js").read_text()
index = (root / "index.html").read_text()
css = (root / "styles.css").read_text()

# 1. JS parses
r = subprocess.run(["node", "--check", str(root / "app.js")], capture_output=True, text=True)
check("app.js syntax", r.returncode == 0, r.stderr.strip()[:200])

# 2. Helpers whose absence breaks rendering (the V3.2 regression) + core engine entry points
critical = ["isGamblingAd", "resolveWatchLink", "extractBroadcasts"]
check("const defined: GAMBLING_AD_REGEX",
      re.search(r"const\s+GAMBLING_AD_REGEX\s*=", app) is not None)
for fn in critical:
    check(f"helper defined: {fn}", re.search(rf"function\s+{fn}\s*\(", app) is not None)

# 3. Every literal getElementById target exists in index.html
#    (IDs the app itself injects via innerHTML templates don't need to)
dynamic_ids = set(re.findall(r'id="([A-Za-z0-9_-]+)"', app))
wanted = sorted(set(re.findall(r'getElementById\("([^"]+)"\)', app)) - dynamic_ids)
present = set(re.findall(r'id="([^"]+)"', index))
missing = [i for i in wanted if i not in present]
check(f"all {len(wanted)} element IDs present", not missing, f"missing: {missing}")

# 4. CSS braces balance
check("styles.css braces balance", css.count("{") == css.count("}"),
      f"{css.count('{')} open vs {css.count('}')} close")

# 5. Asset cache-bust versions agree (stale shell = update looks broken on the phone)
versions = re.findall(r'(?:styles\.css|app\.js)\?v=(\d+)', index)
check("asset ?v= versions match", len(versions) == 2 and versions[0] == versions[1], str(versions))

# 6. Manifest is valid JSON
try:
    json.loads((root / "manifest.json").read_text()); ok = True
except Exception as e:
    ok = False
check("manifest.json valid", ok)

# 7. Desktop version (desktop/) — shares app.js, so it needs the same
#    element IDs; a phone-only ID addition would break desktop silently.
desktop = root / "desktop"
if desktop.is_dir():
    d_index = (desktop / "index.html").read_text()
    d_js = (desktop / "desktop.js").read_text()
    d_css = (desktop / "desktop.css").read_text()

    r = subprocess.run(["node", "--check", str(desktop / "desktop.js")],
                       capture_output=True, text=True)
    check("desktop.js syntax", r.returncode == 0, r.stderr.strip()[:200])

    d_wanted = sorted(set(wanted) | set(re.findall(r'getElementById\("([^"]+)"\)', d_js)))
    d_present = set(re.findall(r'id="([^"]+)"', d_index))
    d_missing = [i for i in d_wanted if i not in d_present]
    check(f"desktop: all {len(d_wanted)} element IDs present", not d_missing,
          f"missing: {d_missing}")

    check("desktop.css braces balance", d_css.count("{") == d_css.count("}"),
          f"{d_css.count('{')} open vs {d_css.count('}')} close")

    # Shared assets must carry the same cache-bust version on desktop as phone
    d_versions = re.findall(r'(?:styles\.css|app\.js)\?v=(\d+)', d_index)
    check("desktop shared asset ?v= matches phone",
          len(d_versions) == 2 and d_versions == versions, str(d_versions))

    try:
        json.loads((desktop / "manifest.json").read_text()); ok = True
    except Exception:
        ok = False
    check("desktop manifest.json valid", ok)

print("\n" + ("ALL CHECKS PASSED — safe to push" if not failures else f"DO NOT PUSH: {failures}"))
sys.exit(1 if failures else 0)
