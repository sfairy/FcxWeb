#!/usr/bin/env python3
# 重新生成 conf/integrity.json：以 static/ 目录为根，全量 md5（含 .gz/.br 伴生文件）。
# 用法：python3 tools/gen_integrity.py [static根目录] [输出文件]
import hashlib
import json
import os
import sys
import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "..", "static")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "..", "conf", "integrity.json")


def md5_of(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    files = {}
    for dirpath, _dirnames, filenames in os.walk(STATIC):
        for name in filenames:
            full = os.path.join(dirpath, name)
            rel = os.path.relpath(full, STATIC).replace(os.sep, "/")
            files[rel] = md5_of(full)
    manifest = {
        "version": 2,
        "algorithm": "md5",
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
        "count": len(files),
        "files": dict(sorted(files.items())),
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    print("integrity written:", OUT, "files:", manifest["count"])


if __name__ == "__main__":
    main()