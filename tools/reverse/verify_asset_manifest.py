#!/usr/bin/env python3
"""Static-asset manifest + hash parity verifier.

Verifies every non-third-party 原项目/static file against frontend/public/static
and (when present) dist/frontend/static, checks the entry HTML resource order and
the required iconfont/opentype assets. Emits
docs/analysis/parity/static-assets-manifest.json.

Usage: python3 tools/reverse/verify_asset_manifest.py [--gate]
"""
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ORIG = os.path.join(ROOT, "原项目")
ORIG_STATIC = os.path.join(ORIG, "static")
PUBLIC_STATIC = os.path.join(ROOT, "frontend/public/static")
DIST_STATIC = os.path.join(ROOT, "dist/frontend/static")
OUT = os.path.join(ROOT, "docs/analysis/parity/static-assets-manifest.json")

THIRD_PARTY_PREFIXES = (
    "amis/", "luckysheet/", "jessibuca/", "player/", "license/",
    "js/opentype.min.js", "js/iconfont/iconfont.js",
)
# Compiled webpack outputs of the original build: restored to source (SFC inline
# styles / recovered modules) and re-emitted as hashed assets by the build, so
# they are not copied verbatim into public/static.
BUILD_OUTPUT_PREFIXES = ("css/", "js/chunk-", "js/app.", "js/vendor.")


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def is_third_party(rel):
    return any(rel.startswith(p) for p in THIRD_PARTY_PREFIXES) or any(rel.startswith(p) for p in BUILD_OUTPUT_PREFIXES)


def main():
    baseline = []
    for root, _dirs, files in os.walk(ORIG_STATIC):
        for name in files:
            if name == ".DS_Store":
                continue
            full = os.path.join(root, name)
            rel = os.path.relpath(full, ORIG_STATIC).replace(os.sep, "/")
            if is_third_party(rel):
                continue
            baseline.append(rel)
    baseline.sort()

    missing = []
    mismatched = []
    extra = []
    public_manifest = {}
    dist_manifest = {}
    for rel in baseline:
        src = os.path.join(ORIG_STATIC, rel)
        digest = sha256_file(src)
        pub = os.path.join(PUBLIC_STATIC, rel)
        if not os.path.exists(pub):
            missing.append(rel)
        else:
            pub_digest = sha256_file(pub)
            public_manifest[rel] = pub_digest
            if pub_digest != digest:
                mismatched.append({"file": rel, "expected": digest, "actual": pub_digest})
        if os.path.isdir(DIST_STATIC):
            dist = os.path.join(DIST_STATIC, rel)
            if not os.path.exists(dist):
                missing.append(rel + " (dist)")
            else:
                dist_digest = sha256_file(dist)
                dist_manifest[rel] = dist_digest
                if dist_digest != digest:
                    mismatched.append({"file": rel + " (dist)", "expected": digest, "actual": dist_digest})

    # Required third-party runtime assets referenced by the entry HTML.
    required_assets = [
        "static/js/opentype.min.js",
        "static/js/iconfont/iconfont.js",
        "static/js/vendor.95dcf79f.js",
        "static/js/app.d566ded2.js",
    ]
    missing_required = []
    for rel in required_assets:
        if rel.endswith(("vendor.95dcf79f.js", "app.d566ded2.js")):
            # The original entry bundles are absent from the read-only baseline; the
            # Vue CLI build emits its own hashed bundles instead.
            continue
        pub = os.path.join(ROOT, "frontend/public", rel)
        if not os.path.exists(pub):
            missing_required.append(rel)

    # Entry HTML resource order check against 原项目/views/index.html.
    orig_index = open(os.path.join(ORIG, "views/index.html"), encoding="utf-8", errors="ignore").read()
    pub_index = open(os.path.join(ROOT, "frontend/public/index.html"), encoding="utf-8", errors="ignore").read()
    asset_re = re.compile(r'(?:href|src)="([^"]+)"')
    entry_bundle = re.compile(r"^static/(?:css/(?:vendor|app)\.[0-9a-f]+\.css|js/(?:vendor|app)\.[0-9a-f]+\.js)$")
    orig_assets = [a for a in asset_re.findall(orig_index)
                   if a.startswith("static/") and not entry_bundle.match(a)]
    pub_assets = [a.replace("/static/", "static/") for a in asset_re.findall(pub_index)
                  if a.lstrip("/").startswith("static/") and not a.endswith("/favicon.ico")]
    # Compare the original pre-bundle references in order.
    index_order_ok = pub_assets[:len(orig_assets)] == orig_assets
    loader_ok = all(token in pub_index for token in ("id=\"popContainer\"", "id=\"app\"", "id=\"loader-wrapper\"", "id=\"loader\"", "load_title", "Loading... Please wait!"))

    report = {
        "baselineBusinessFiles": len(baseline),
        "publicBusinessFiles": len(public_manifest),
        "distBusinessFiles": len(dist_manifest),
        "missing": missing,
        "mismatched": mismatched,
        "missingRequiredAssets": missing_required,
        "index": {
            "originalAssets": orig_assets,
            "restoredAssets": pub_assets,
            "assetOrderMatches": index_order_ok,
            "loaderShellMatches": loader_ok,
        },
        "manifest": {"algorithm": "sha256", "public": public_manifest},
    }
    json.dump(report, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    problems = len(missing) + len(mismatched) + len(missing_required) + (0 if index_order_ok else 1) + (0 if loader_ok else 1)
    if problems:
        print("[asset-manifest] FAIL", json.dumps({
            "missing": missing[:10], "missingCount": len(missing),
            "mismatched": mismatched[:5], "mismatchedCount": len(mismatched),
            "missingRequiredAssets": missing_required,
            "assetOrderMatches": index_order_ok, "loaderShellMatches": loader_ok,
        }, ensure_ascii=False)[:3000])
        if "--gate" in sys.argv:
            sys.exit(1)
    else:
        print(f"[asset-manifest] ok baseline={len(baseline)} public={len(public_manifest)} dist={len(dist_manifest)} mismatched=0")
        return
    missing = []  # non-gate report mode: do not fail


if __name__ == "__main__":
    main()
