#!/usr/bin/env python3
"""Resolve the current read-only original baseline binary and cache paths.

The previous baseline (FcxServer) was replaced by ISMServer with newer frontend
entry bundles. Cache directories are keyed by binary digest so stale objdump/nm
artifacts from the old binary can never leak into a new baseline extraction.
"""
import hashlib
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ORIG = os.path.join(ROOT, "原项目")
CANDIDATES = ("ISMServer", "FcxServer")


def current_binary():
    for name in CANDIDATES:
        path = os.path.join(ORIG, name)
        if os.path.exists(path):
            return path
    raise FileNotFoundError("no original binary found under 原项目/")


def binary_digest(path=None):
    path = path or current_binary()
    stat = os.stat(path)
    key = f"{os.path.basename(path)}:{stat.st_size}:{int(stat.st_mtime)}"
    h = hashlib.sha1(path.encode() + key.encode()).hexdigest()[:12]
    # also fold first/last 1MB to be robust across file replacement
    with open(path, "rb") as fh:
        head = fh.read(1 << 20)
        fh.seek(max(0, stat.st_size - (1 << 20)))
        tail = fh.read(1 << 20)
    h = hashlib.sha1(h.encode() + head + tail).hexdigest()[:12]
    return h


def cache_dir(path=None):
    path = path or current_binary()
    d = os.path.join(ROOT, ".runtime", "cache-current", binary_digest(path))
    os.makedirs(d, exist_ok=True)
    return d
