#!/usr/bin/env python3
"""Refresh projects.json from the public GitHub API (no auth needed).

Run locally or from the weekly GitHub Actions workflow. Output is a
committed static snapshot consumed by /projects/.
"""
import json
import pathlib
import urllib.request

API = "https://api.github.com/users/rafaabou/repos?per_page=100&type=owner&sort=pushed&direction=desc"
OUT = pathlib.Path(__file__).resolve().parent.parent / "projects.json"
LIMIT = 12


def main() -> None:
    req = urllib.request.Request(API, headers={"User-Agent": "portfolio-projects-snapshot", "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        repos = json.load(resp)

    kept = [r for r in repos if not r.get("fork") and not r.get("archived")]
    kept.sort(key=lambda r: (r.get("stargazers_count", 0), r.get("pushed_at", "")), reverse=True)

    data = {
        "user": "rafaabou",
        "profileUrl": "https://github.com/rafaabou",
        "repos": [
            {
                "name": r["name"],
                "description": r.get("description") or "",
                "url": r["html_url"],
                "language": r.get("language") or "",
                "stars": r.get("stargazers_count", 0),
                "forks": r.get("forks_count", 0),
                "updatedAt": r.get("pushed_at", ""),
                "topics": r.get("topics", []),
            }
            for r in kept[:LIMIT]
        ],
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {OUT} with {len(data['repos'])} repos")


if __name__ == "__main__":
    main()
