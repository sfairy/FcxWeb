#!/usr/bin/env python3
# 重新生成 conf/integrity.json：以最终部署根（包含 static/ 与 assets/）为基准，
# 覆盖 /static/** 素材与 Vite 构建产物 /assets/**（全量 md5）。
# 用法：python3 scripts/gen_integrity.py [部署根目录，默认 dist/FcxWeb/backend/linux-amd64] [输出文件]
import datetime
import hashlib
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEPLOY_ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "dist", "FcxWeb", "backend", "linux-amd64")
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "FcxWeb", "backend", "conf", "integrity.json")
PREFIXES = ("static", "assets")


def md5_of(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    deploy_root = os.path.abspath(DEPLOY_ROOT)
    files = {}
    for prefix in PREFIXES:
        base = os.path.join(deploy_root, prefix)
        if not os.path.isdir(base):
            continue
        for dirpath, _dirnames, filenames in os.walk(base):
            for name in filenames:
                full = os.path.join(dirpath, name)
                rel = os.path.relpath(full, deploy_root).replace(os.sep, "/")
                if rel.startswith(prefix + "/"):
                    files[rel] = md5_of(full)
    manifest = {
        "version": 2,
        "algorithm": "md5",
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
        "count": len(files),
        "files": dict(sorted(files.items())),
    }
    os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)
    print("integrity written:", os.path.abspath(OUT), "root:", deploy_root, "files:", manifest["count"])


if __name__ == "__main__":
    main()
