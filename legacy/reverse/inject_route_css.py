#!/usr/bin/env python3
"""Inject route-level original chunk CSS into views that only carry component CSS.

The recovered SFCs reference the CSS of the chunk where the component module was
extracted from.  Original router records also carry the route chunk id; for a few
pages (e.g. CustomReportDesigner) that adds shared dialog/layout rules.  Inject
those route chunk stylesheets as well, without duplicating existing references.
"""
from __future__ import annotations

import json
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ROUTER = os.path.join(ROOT, "frontend", "src", "router", "index.js")
VIEWS = os.path.join(ROOT, "frontend", "src", "views")
CSS_DIR = os.path.join(ROOT, "frontend", "src", "styles", "pages")
STYLE_LEDGER = os.path.join(ROOT, "docs", "analysis", "parity", "style-rule-map.json")

ROUTE_RE = re.compile(
    r'path:\s*["\']([^"\']+)["\'].*?import\("@/views/([^"/]+)/index\.vue"\).*?'
    r'"chunk":\s*"?(chunk-[0-9a-f]+)'
)


def load_chunk_css_map() -> dict[str, str]:
    mapping: dict[str, str] = {}
    if not os.path.exists(STYLE_LEDGER):
        return mapping
    ledger = json.load(open(STYLE_LEDGER, encoding="utf-8"))
    for entry in ledger.get("files", []):
        target = entry.get("target") or ""
        source = os.path.basename(entry.get("source") or "")
        if not source.startswith("chunk-") or not target.startswith("frontend/src/styles/pages/"):
            continue
        chunk_id = source.split(".")[0]
        mapping[chunk_id] = os.path.basename(target)
    return mapping


def main() -> None:
    src = open(ROUTER, encoding="utf-8").read()
    chunk_css_map = load_chunk_css_map()
    by_view: dict[str, set[str]] = {}
    for m in ROUTE_RE.finditer(src):
        path, view, chunk = m.group(1), m.group(2), m.group(3)
        by_view.setdefault(view, set()).add(chunk)
    added = 0
    for view, chunks in sorted(by_view.items()):
        vf = os.path.join(VIEWS, view, "index.vue")
        if not os.path.exists(vf):
            continue
        text = open(vf, encoding="utf-8").read()
        existing = set(re.findall(r"styles/pages/([^\"]+\.css)", text))
        missing = []
        for cid in sorted(chunks):
            css_name = chunk_css_map.get(cid)
            if css_name and css_name not in existing and os.path.exists(os.path.join(CSS_DIR, css_name)):
                missing.append(css_name)
        if not missing:
            continue
        tags = "\n".join(f'<style src="@/styles/pages/{css_name}"></style>' for css_name in missing)
        # Insert before the first existing style tag so route CSS precedes component CSS.
        idx = text.find("<style")
        if idx == -1:
            text = text.rstrip() + "\n" + tags + "\n"
        else:
            text = text[:idx] + tags + "\n" + text[idx:]
        open(vf, "w", encoding="utf-8").write(text)
        added += 1
        print(f"route CSS injected: {view} <- {', '.join(missing)}")
    print(f"views updated: {added}")


if __name__ == "__main__":
    main()
