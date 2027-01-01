#!/usr/bin/env python3
"""CSS rule-level parity verifier.

Compares every 原项目/static/css/*.css baseline against its restored source
(inline SFC <style> block, src/styles/app.css, src/styles/vendor.css,
frontend/parity/styles/pages/*.css or separated src/styles/views/**/*.css). Multi-block
view stylesheets delimit each original style block with
`/* @style-block: N */` comments so every baseline chunk still maps to an
exact normalized block segment. Normalization mirrors tools/reverse/build_parity_ledgers.py:
comments, scoped attributes, whitespace, hex case, media query spacing and
zero-unit decimals are normalized before comparison.

Exit 1 on any unmapped baseline file or rule-level drift.
Usage: python3 tools/reverse/verify_css_parity.py [--gate]
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ORIG_CSS = os.path.join(ROOT, "原项目/static/css")
LEDGER = os.path.join(ROOT, "docs/analysis/parity/style-rule-map.json")


def norm_css(text):
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"\[data-v-[0-9a-f]+\]", "", text)
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"\s*([{}:;,>+~!)])\s*", r"\1", text)
    text = re.sub(r"\b(media|supports|container|document)\s+\(", r"\1(", text)
    text = re.sub(r"\(\s*", "(", text)
    text = re.sub(r";}", "}", text)
    text = re.sub(r"(?<![\d.])0+\.(\d+)", r".\1", text)
    text = re.sub(r'\[([a-zA-Z-]+)([*^$|~]?=)"([^"]+)"\]', '[' + r'\1\2\3' + ']', text)
    text = re.sub(r"\s*\*\s*", "*", text)
    text = re.sub(r"/\s+", "/", text)
    text = text.replace("../../static/", "/static/")
    text = re.sub(r"#[0-9a-fA-F]{3,8}\b", lambda m: m.group(0).lower(), text)
    return text.strip()


STYLE_BLOCK_MARKER = re.compile(r"/\*\s*@style-block\s*:\s*\d+\s*\*/")


def split_style_blocks(raw):
    """Split an external view stylesheet into its original style block segments."""
    if not STYLE_BLOCK_MARKER.search(raw):
        return [raw]
    return [part for part in STYLE_BLOCK_MARKER.split(raw) if norm_css(part)]


def target_blocks(rel_target):
    target_path = os.path.join(ROOT, rel_target)
    if not os.path.exists(target_path):
        return None
    raw = open(target_path, encoding="utf-8", errors="ignore").read()
    if target_path.endswith(".vue"):
        return re.findall(r"<style[^>]*>([\s\S]*?)</style>", raw)
    if target_path.endswith(".css"):
        return split_style_blocks(raw)
    return [raw]


def main():
    ledger = json.load(open(LEDGER, encoding="utf-8"))
    entries = ledger.get("files", [])
    status = {e["source"]: e for e in entries}
    baseline = sorted("原项目/static/css/" + fn for fn in os.listdir(ORIG_CSS) if fn.endswith(".css"))
    missing_entries = [p for p in baseline if p not in status]
    drift = []
    unmapped = []
    checked = 0
    for src in baseline:
        entry = status.get(src)
        if not entry:
            continue
        if not entry.get("target"):
            unmapped.append(src)
            continue
        blocks = target_blocks(entry["target"])
        if blocks is None:
            drift.append((src, entry["target"], "target missing"))
            continue
        src_text = open(os.path.join(ROOT, src), encoding="utf-8", errors="ignore").read()
        src_norm = norm_css(src_text)
        checked += 1
        if not any(norm_css(block) == src_norm for block in blocks):
            drift.append((src, entry["target"], "normalized rule mismatch"))

    report = {
        "baselineFiles": len(baseline),
        "checked": checked,
        "missingLedgerEntries": missing_entries,
        "unmapped": unmapped,
        "drift": [{"source": s, "target": t, "reason": r} for s, t, r in drift],
    }
    out = os.path.join(ROOT, "docs/analysis/parity/css-rule-diff.json")
    json.dump(report, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    if missing_entries or unmapped or drift:
        if "--gate" in sys.argv:
            print("[css-diff] FAIL", json.dumps({k: report[k] for k in ("missingLedgerEntries", "unmapped", "drift")}, ensure_ascii=False)[:2000])
            sys.exit(1)
        print("[css-diff] issues:", len(missing_entries), len(unmapped), len(drift))
        sys.exit(1)
    print(f"[css-diff] ok baseline={len(baseline)} checked={checked} drift=0 unmapped=0")


if __name__ == "__main__":
    main()
