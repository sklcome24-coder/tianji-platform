#!/usr/bin/env python3
"""線上落後偵測——確認 GitHub Pages 上跑的就是本機這一份。

為什麼要有（2026-09-10 立，三件事同一天冒出來）：
  · 紫微「大限對應公元年由程式算」2026-09-06 就修好了，**只在本機、從未提交**，
    線上免費版整整四天還在讓模型自己換算歲數（曾算差十一年）。
  · Pages 上躺著一支 2026-09-01 的舊 xuankong.html，沒有五黃順逆修正
    （替卦 216 盤中 14 張排錯，含光明頂），公開可達卻沒人發現。
  · 免費版漏掉 2026-08-28 的 429 修正，上架版早就有。

**共通點都是「改好了，但線上沒有」。** 修得對不對是一回事，有沒有送到人手上是另一回事。
這支只回答後者：**線上那一份，位元組是不是等於本機這一份。**

用法：
    python3 check_live_sync.py            # 檢查，落後就 exit 1
    python3 check_live_sync.py --quiet    # 只在有問題時輸出（給 cron 用）
"""
from __future__ import annotations

import argparse
import hashlib
import pathlib
import subprocess
import sys
import time
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
BASE = "https://sklcome24-coder.github.io/tianji-platform"

# 會部署出去、且有人會直接打開的頁。左為檔名，右為（原始檔, 重建指令）——
# 沒有原始檔的是手寫靜態頁，不必重建。
PAGES = {
    "index.html":    None,
    "ziwei.html":    ("ziwei.src.html", "python3 build_ziwei_app.py"),
    "jingfang.html": None,
    "xuankong.html": None,
    "liuyao.html":   None,
    "backend.json":  None,
    "assets/ziwei-insights.js": None,   # 技能包產生（make_platform_insights.py），紫微頁的六親應期、貴人、定盤都靠它
    "assets/ziwei-patterns.js": None,   # v3 的格局、四化引動判定（2026-12-21）
    "assets/ziwei-yujing.js": None,     # 年度預警，畫面和 PDF 共用（2026-12-28）
    "assets/ziwei-pdf.js": None,        # 命卦輸出 PDF
}

PROBLEMS: list[str] = []
AGES: dict[str, str] = {}


def sha(b: bytes) -> str:
    return hashlib.sha256(b).hexdigest()


def fetch(name: str, timeout: int = 40) -> bytes | None:
    # ⚠ 2026-09-11 實測更正：**?bust= 破不了這個快取**。GitHub Pages 的 CDN
    # 忽略 query string，也忽略 Cache-Control: no-cache 請求頭——帶 bust=A、
    # bust=B、完全不帶，三者回的 age 一模一樣（皆 x-cache: HIT）。
    # 先前註解寫「不破快取會誤判成同步」是錯的，反了：快取只會落後、不會超前，
    # 所以它造成的是**誤判落後**（安全方向），不會把沒同步的說成同步。
    # 真正讓新內容立刻可見的是 Pages 部署完成時的 CDN purge，與這個參數無關。
    # 參數留著無害（省得動三支腳本），但別再以為它有作用。
    # 一併取回 age，誤判落後時看得出是不是快取造成的。
    url = f"{BASE}/{name}?bust={int(time.time())}"
    try:
        with urllib.request.urlopen(url, timeout=timeout) as r:
            AGES[name] = r.headers.get("age", "?")
            return r.read()
    except Exception as e:                                   # noqa: BLE001
        PROBLEMS.append(f"{name}：抓不到線上檔（{type(e).__name__}）")
        return None


def git(*args: str) -> str:
    return subprocess.run(["git", *args], cwd=HERE, capture_output=True,
                          text=True).stdout.strip()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--quiet", action="store_true", help="只在有問題時輸出（cron 用）")
    a = ap.parse_args()
    say = (lambda *x: None) if a.quiet else print

    say("【一】產物是否落後原始檔（該重建卻沒重建）")
    for name, src in PAGES.items():
        if not src:
            continue
        s, cmd = src
        sp, op = HERE / s, HERE / name
        stale = sp.stat().st_mtime > op.stat().st_mtime
        say(f"  {'✘' if stale else '✔'} {name} ← {s}"
            + (f"　原始檔較新，請先跑：{cmd}" if stale else ""))
        if stale:
            PROBLEMS.append(f"{name} 未重建（{s} 較新，請跑 {cmd}）")

    say("\n【二】本機是否有未提交／未推的可部署檔")
    dirty = [l for l in git("status", "--porcelain").splitlines()
             if l[3:].strip().strip('"') in PAGES]
    say("  ✔ 無未提交的可部署檔" if not dirty else "  ✘ 未提交：" + "、".join(l[3:] for l in dirty))
    PROBLEMS.extend(f"{l[3:]} 未提交" for l in dirty)
    ahead = git("rev-list", "--count", "@{u}..HEAD") or "0"
    say(f"  {'✔ 沒有未推的 commit' if ahead == '0' else f'✘ 有 {ahead} 個 commit 未推'}")
    if ahead != "0":
        PROBLEMS.append(f"{ahead} 個 commit 未推")

    say("\n【三】線上 ↔ 本機 逐檔比對（破 CDN 快取）")
    for name in PAGES:
        p = HERE / name
        if not p.exists():
            PROBLEMS.append(f"{name} 本機不存在")
            say(f"  ✘ {name}　本機不存在")
            continue
        live = fetch(name)
        if live is None:
            say(f"  ✘ {name}　抓不到線上檔")
            continue
        mine = p.read_bytes()
        same = sha(live) == sha(mine)
        say(f"  {'✔' if same else '✘'} {name}　線上 {len(live):,} B ／ 本機 {len(mine):,} B"
            + ("" if same else "　← 線上落後，請跑 ./deploy.sh"))
        if not same:
            PROBLEMS.append(f"{name} 線上與本機不同（線上 {len(live):,} B／本機 {len(mine):,} B）")

    say("\n【四】傳承稱謂（各歸各門，不可互串）")
    # 2026-09-11：兩個 skill 的 audit 都有稱謂守門，但**這個倉庫不在它們的範圍內**——
    # engine/ 下兩個檔一直留著舊稱謂到今天才發現。
    # 分門判定：紫微檔（ziwei*／engine/）不得出現師說那一門的稱謂；
    # 玄空／六爻頁**本來就是那一門**，寫「混元禪師」是對的，不可一律禁。
    # 本檔自己要寫出這些詞才能列管，故排除自己（先前一律禁時自己咬自己）。
    ZW_BAN = ["師父", "混元", "唯心聖教", "師說"]
    ALL_BAN = ["倪師法"]
    hits = []
    for f in HERE.rglob("*"):
        if not f.is_file() or ".git" in f.parts or f.name == pathlib.Path(__file__).name:
            continue
        if f.suffix not in (".js", ".html", ".py", ".md", ".json", ".sh"):
            continue
        try:
            txt = f.read_text(encoding="utf-8", errors="strict")
        except (UnicodeDecodeError, OSError):
            continue
        rel = str(f.relative_to(HERE))
        bans = list(ALL_BAN) + (ZW_BAN if ("ziwei" in rel or rel.startswith("engine/")) else [])
        for w in bans:
            if w in txt:
                hits.append(f"{rel}：{w} × {txt.count(w)}")
    say("  ✔ 各歸各門" if not hits else "  ✘ " + "；".join(hits[:5]))
    PROBLEMS.extend(hits)

    if PROBLEMS:
        print(f"\n✘ 線上未同步，共 {len(PROBLEMS)} 項：")
        for x in PROBLEMS:
            print("  · " + x)
        print("\n  修法：./deploy.sh \"這次改了什麼\"")
        sys.exit(1)
    say("\n✓ 線上與本機完全一致")


if __name__ == "__main__":
    main()
