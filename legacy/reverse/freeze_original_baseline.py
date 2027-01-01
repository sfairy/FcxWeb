#!/usr/bin/env python3
"""Freeze the current 原项目/ baseline (read-only) into machine-readable evidence.

The original directory is git-ignored, so git status cannot prove it is untouched.
This script records path/size/sha256 for every file plus backend binary metadata,
a deterministic tree digest, and frontend entry bundle metadata. Re-run it to
prove the original baseline has not changed since alignment started.
"""
import hashlib
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ORIG = os.path.join(ROOT, "原项目")
OUT_DIR = os.path.join(ROOT, "docs", "analysis", "current-baseline")


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    files = []
    tree_hasher = hashlib.sha256()
    total_size = 0
    for root, dirs, names in os.walk(ORIG):
        dirs.sort()
        for name in sorted(names):
            full = os.path.join(root, name)
            rel = os.path.relpath(full, ORIG).replace(os.sep, "/")
            size = os.path.getsize(full)
            digest = sha256_file(full)
            files.append({"path": rel, "size": size, "sha256": digest})
            tree_hasher.update(f"{rel}\t{size}\t{digest}\n".encode())
            total_size += size

    tree_digest = tree_hasher.hexdigest()
    with open(os.path.join(OUT_DIR, "orig-sha256.txt"), "w", encoding="utf-8") as fh:
        for item in files:
            fh.write(f"{item['sha256']}  {item['size']}  原项目/{item['path']}\n")

    binaries = {}
    for name in ("ISMServer", "FcxServer"):
        p = os.path.join(ORIG, name)
        if os.path.exists(p):
            meta = {"path": name, "size": os.path.getsize(p), "sha256": sha256_file(p)}
            try:
                file_out = subprocess.run(["file", p], capture_output=True, text=True).stdout.strip()
                meta["file"] = file_out
            except Exception:
                pass
            try:
                ver = subprocess.run(["go", "version", "-m", p], capture_output=True, text=True, timeout=120)
                meta["go_version_m"] = ver.stdout
                meta["go_version_tool"] = ver.stderr
            except Exception as exc:
                meta["go_version_error"] = str(exc)
            binaries[name] = meta

    js_dir = os.path.join(ORIG, "static", "js")
    entries = {}
    if os.path.isdir(js_dir):
        for name in sorted(os.listdir(js_dir)):
            if name.startswith(("app.", "vendor.")) and name.endswith(".js.gz"):
                full = os.path.join(js_dir, name)
                entries[name] = {"size": os.path.getsize(full), "sha256": sha256_file(full)}
    css_dir = os.path.join(ORIG, "static", "css")
    css_count = len([n for n in os.listdir(css_dir) if n.endswith(".css")]) if os.path.isdir(css_dir) else 0
    chunk_count = len([n for n in os.listdir(js_dir) if n.startswith("chunk-") and n.endswith(".js.gz")]) if os.path.isdir(js_dir) else 0

    manifest = {
        "source": "原项目/",
        "file_count": len(files),
        "total_size": total_size,
        "tree_sha256": tree_digest,
        "chunk_js_gz_count": chunk_count,
        "css_count": css_count,
        "entry_bundles": entries,
        "binaries": binaries,
        "files": files,
    }
    with open(os.path.join(OUT_DIR, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=1)
    with open(os.path.join(OUT_DIR, "orig-sha256.txt"), encoding="utf-8") as fh:
        pass
    print(json.dumps({
        "file_count": len(files),
        "total_size": total_size,
        "tree_sha256": tree_digest,
        "chunk_js_gz_count": chunk_count,
        "css_count": css_count,
        "entry_bundles": list(entries),
        "binaries": {k: {kk: vv for kk, vv in v.items() if kk != "go_version_m"} for k, v in binaries.items()},
    }, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
