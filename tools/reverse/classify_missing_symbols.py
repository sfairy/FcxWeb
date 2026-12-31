#!/usr/bin/env python3
"""对 binary-surface-align.json 的真缺失符号做包归属分类（一次性分析）。"""
import json, re, os, collections, subprocess

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
d = json.load(open(os.path.join(ROOT, "docs/analysis/binary-surface-align.json"), encoding="utf-8"))
names = d["symbol_face"]["true_missing_in_source"]

orig = subprocess.run(["strings", os.path.join(ROOT, "原项目/FcxServer")],
                      capture_output=True, text=True).stdout.splitlines()
symset = set(orig)

cats = collections.Counter()
samples = {}
for n in names:
    hits = [s for s in symset if s.endswith("." + n) or (")." + n) in s]
    pkg = "?"
    for h in hits:
        if h.startswith("ISMServer/"):
            pkg = h.split(".")[0].replace("ISMServer/", "")
            break
        if "/" in h and not h.startswith("github"):
            pkg = h.split(".")[0]
            break
        if h.startswith("github") or h.startswith("local."):
            pkg = "THIRD-PARTY"
            break
    cats[pkg] += 1
    samples.setdefault(pkg, []).append(n)

for k, v in cats.most_common(25):
    print(v, k, samples[k][:4])