#!/usr/bin/env python3
"""Generate dual-mode monochrome neofetch terminal SVGs with ASCII Artemis."""

from __future__ import annotations

import argparse
import html
import json
import os
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = REPO_ROOT / "assets"
ASCII_FILE = ASSETS_DIR / "artemis-ascii.txt"

MONO_FONT = (
    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "
    "'Liberation Mono', 'Courier New', monospace"
)

PALETTES = {
    "dark": {
        "bg": "#0a0a0a",
        "header": "#111110",
        "border": "#232320",
        "ink": "#eeede8",
        "muted": "#9b9a94",
        "faint": "#666560",
        "swatches": [
            "#1c1c1a",
            "#333330",
            "#4d4d48",
            "#696862",
            "#87867f",
            "#a8a79f",
            "#cbc9c1",
            "#eeede8",
        ],
    },
    "light": {
        "bg": "#f2f1ec",
        "header": "#e8e7e0",
        "border": "#d3d2ca",
        "ink": "#121210",
        "muted": "#52514c",
        "faint": "#787770",
        "swatches": [
            "#121210",
            "#2f2e2b",
            "#4c4b46",
            "#696861",
            "#86857d",
            "#a4a39a",
            "#c3c2b8",
            "#e2e1d8",
        ],
    },
}


def fetch_github_stats(username: str, token: str | None) -> tuple[str, str]:
    """Fetch public repository count and total stars from the GitHub REST API."""
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": f"{username}-neofetch-updater",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"

    today_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    try:
        user_req = urllib.request.Request(
            f"https://api.github.com/users/{username}", headers=headers
        )
        with urllib.request.urlopen(user_req, timeout=10) as resp:
            user_data = json.loads(resp.read().decode("utf-8"))
        public_repos = int(user_data.get("public_repos", 0))

        stars = 0
        page = 1
        while True:
            repo_req = urllib.request.Request(
                f"https://api.github.com/users/{username}/repos?per_page=100&page={page}",
                headers=headers,
            )
            with urllib.request.urlopen(repo_req, timeout=10) as resp:
                repos = json.loads(resp.read().decode("utf-8"))
            if not repos:
                break
            stars += sum(int(r.get("stargazers_count", 0)) for r in repos)
            if len(repos) < 100:
                break
            page += 1

        repo_word = "repo" if public_repos == 1 else "repos"
        star_word = "star" if stars == 1 else "stars"
        return f"{public_repos} public {repo_word} · {stars} {star_word}", f"{today_utc} UTC"
    except (urllib.error.URLError, TimeoutError, ValueError, KeyError) as exc:
        print(f"[WARN] GitHub API fetch skipped ({exc}); using offline fallback.")
        return f"github.com/{username} · live on GitHub", "2026-12-15 UTC"


def build_artemis_svg_rows(ascii_art: str) -> tuple[str, int, int]:
    cell_w = 6
    cell_h = 10
    split_rows = ascii_art.rstrip("\n").split("\n")
    num_rows = len(split_rows)
    num_cols = max(len(r) for r in split_rows)
    lines = []
    for r, row in enumerate(split_rows):
        xs = []
        chars = []
        for c, ch in enumerate(row):
            if ch == " ":
                continue
            xs.append(str(c * cell_w + cell_w // 2))
            chars.append(html.escape(ch, quote=False))
        if chars:
            y = r * cell_h + 8
            lines.append(f'    <text x="{" ".join(xs)}" y="{y}">{"".join(chars)}</text>')
    return "\n".join(lines), num_rows, num_cols


def render_neofetch_svg(
    *,
    theme: str,
    artemis_rows: str,
    num_rows: int,
    num_cols: int,
    github_summary: str,
    synced_str: str,
) -> str:
    p = PALETTES[theme]
    esc = lambda s: html.escape(s, quote=False)

    artemis_weight = ' font-weight="700"' if theme == "light" else ""
    scale = min(304 / (num_rows * 10), 276 / (num_cols * 6))
    tx = round(178 - (num_cols * 6 * scale) / 2, 1)
    ty = round(204 - (num_rows * 10 * scale) / 2, 1)

    rows = [
        ("Location", "Auckland NZ", 108, False),
        ("Focus", "SOC Triage · Web Recon · Blue Team", 129, False),
        ("Platforms", "TryHackMe (@4ltair) · Hack The Box", 150, False),
        ("Write-Ups", "8 published (Web · SOC · OSINT · AI)", 171, False),
        ("Live Site", "cygnus25.github.io/security-writeups", 192, False),
        ("Domains", "SIEM · Alert Triage · AppSec · OSINT", 225, False),
        ("Tooling", "gobuster · ffuf · DevTools · Python · PS", 246, False),
        ("Standards", "OWASP Top 10 · MITRE ATT&CK · NIST 800-61", 267, False),
        ("GitHub", github_summary, 300, True),
        ("Synced", synced_str, 321, True),
    ]

    info_svg = []
    for key, val, y, is_faint in rows:
        val_fill = p["faint"] if is_faint else p["muted"]
        info_svg.append(
            f'    <text x="368" y="{y}" font-weight="700" fill="{p["ink"]}">{esc(key)}</text>\n'
            f'    <text x="492" y="{y}" fill="{val_fill}">{esc(val)}</text>'
        )

    swatches_svg = "\n".join(
        f'    <rect x="{368 + i * 28}" y="342" width="24" height="12" fill="{color}" />'
        for i, color in enumerate(p["swatches"])
    )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="960" height="380" viewBox="0 0 960 380" role="img" aria-label="yser neofetch monochrome terminal profile">
  <rect x="0.5" y="0.5" width="959" height="379" fill="{p['bg']}" stroke="{p['border']}" />
  <rect x="1" y="1" width="958" height="31" fill="{p['header']}" />
  <line x1="1" y1="32.5" x2="959" y2="32.5" stroke="{p['border']}" stroke-width="1" />
  <g font-family="{MONO_FONT}" font-size="11">
    <text x="20" y="20" fill="{p['muted']}">yser@auckland: ~</text>
    <text x="940" y="20" text-anchor="end" fill="{p['faint']}">neofetch --monochrome</text>
  </g>
  <g transform="translate({tx}, {ty}) scale({scale:.4f})" fill="{p['ink']}" font-family="{MONO_FONT}" font-size="10"{artemis_weight} text-anchor="middle">
{artemis_rows}
  </g>
  <g font-family="{MONO_FONT}" font-size="13">
    <text x="368" y="70" font-size="15" font-weight="700" fill="{p['ink']}">yser@auckland</text>
    <line x1="368" y1="82" x2="912" y2="82" stroke="{p['border']}" stroke-width="1" />
{chr(10).join(info_svg)}
  </g>
  <g>
{swatches_svg}
  </g>
</svg>
"""


def main() -> None:
    parser = argparse.ArgumentParser(description="Render neofetch ASCII Artemis SVGs.")
    parser.add_argument(
        "--fetch",
        action="store_true",
        help="Query live GitHub API stats (automatically enabled when GITHUB_TOKEN is set).",
    )
    parser.add_argument("--username", default="cygnus25", help="GitHub username.")
    args = parser.parse_args()

    token = os.environ.get("GITHUB_TOKEN")
    if args.fetch or token:
        github_summary, synced_str = fetch_github_stats(args.username, token)
    else:
        github_summary = f"github.com/{args.username} · live on GitHub"
        synced_str = "2026-12-15 UTC"

    ascii_art = ASCII_FILE.read_text(encoding="utf-8")
    artemis_rows, num_rows, num_cols = build_artemis_svg_rows(ascii_art)

    for theme in ("dark", "light"):
        out_path = ASSETS_DIR / f"neofetch-{theme}.svg"
        svg_text = render_neofetch_svg(
            theme=theme,
            artemis_rows=artemis_rows,
            num_rows=num_rows,
            num_cols=num_cols,
            github_summary=github_summary,
            synced_str=synced_str,
        )
        out_path.write_text(svg_text, encoding="utf-8")
        ET.parse(out_path)
        print(f"[OK] {out_path} ({out_path.stat().st_size} bytes, valid XML)")


if __name__ == "__main__":
    main()
