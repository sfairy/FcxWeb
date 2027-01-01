#!/usr/bin/env python3
"""Freeze the read-only 原项目 baseline (file manifest, hashes, entry fingerprints)."""
import hashlib
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ORIG = ROOT / "原项目"
OUT = ROOT / "docs" / "alignment" / "baseline" / "original"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    files = []
    total_bytes = 0
    if ORIG.exists():
        for path in sorted(ORIG.rglob("*")):
            if not path.is_file():
                continue
            rel = path.relative_to(ORIG).as_posix()
            size = path.stat().st_size
            total_bytes += size
            files.append({"path": rel, "size": size, "sha256": sha256_file(path)})
    entries = {}
    for rel in [
        "ISMServer",
        "static/js/app.5825a598.js.gz",
        "static/js/vendor.24841f71.js.gz",
        "static/css/app.091222de.css",
        "static/css/vendor.44ed30fd.css",
        "conf/MenuConfig.json",
        "conf/router/OptMenuConfig.json",
        "conf/router/UserMenuConfig.json",
        "data/db/ism.db",
    ]:
        p = ORIG / rel
        if p.exists():
            entries[rel] = {"size": p.stat().st_size, "sha256": sha256_file(p)}
    manifest = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "root": "原项目",
        "fileCount": len(files),
        "totalBytes": total_bytes,
        "entries": entries,
        "files": files,
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2))
    with (OUT / "orig-sha256.txt").open("w") as fh:
        for item in files:
            fh.write(f"{item['sha256']}  {item['path']}\n")
    print(json.dumps({"fileCount": len(files), "totalBytes": total_bytes, "entries": list(entries)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
