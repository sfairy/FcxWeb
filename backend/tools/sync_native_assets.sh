#!/usr/bin/env bash
# 将只读原项目中的原生运行时资产同步到可部署目录（默认 backend/），
# 生成 vendorBin/manifest.sha256 供部署后校验；不创建软链接。
# 用法：backend/tools/sync_native_assets.sh [目标目录，默认 backend]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DEST="${1:-$ROOT/backend}"
SRC="$ROOT/原项目"
mkdir -p "$DEST/vendorBin/.m7s" "$DEST/yolomodels"

# 核心可执行文件与动态库（Windows/Linux 双平台）
for f in ffmpeg ffmpeg.exe MonibucaServer.exe \
         libonnxruntime.so.1.30.0 libonnxruntime_aarch64.so.1.30.0 onnxruntime.dll librknnrt.so; do
  if [ -f "$SRC/vendorBin/$f" ]; then
    cp -f "$SRC/vendorBin/$f" "$DEST/vendorBin/$f"
  fi
done
chmod +x "$DEST/vendorBin/ffmpeg" "$DEST/vendorBin/MonibucaServer.exe" "$DEST/vendorBin/ffmpeg.exe" 2>/dev/null || true

# onnxruntime 分发目录（仅运行期库与许可文件，避免打包冗余安装包/文档）
if [ -d "$SRC/vendorBin/ort-arm64/runtime" ]; then
  mkdir -p "$DEST/vendorBin/ort-arm64/runtime"
  cp -f "$SRC/vendorBin/ort-arm64/runtime/"* "$DEST/vendorBin/ort-arm64/runtime/" 2>/dev/null || true
fi
if [ -d "$SRC/vendorBin/ort-gpu-cuda12/runtime" ]; then
  mkdir -p "$DEST/vendorBin/ort-gpu-cuda12/runtime"
  cp -f "$SRC/vendorBin/ort-gpu-cuda12/runtime/"* "$DEST/vendorBin/ort-gpu-cuda12/runtime/" 2>/dev/null || true
fi

# 模型资产（视频分析）
if [ -d "$SRC/yolomodels" ]; then
  find "$SRC/yolomodels" -maxdepth 1 -type f -print0 | while IFS= read -r -d '' f; do
    cp -f "$f" "$DEST/yolomodels/$(basename "$f")"
  done
fi

# 部署清单（相对路径 + sha256），供 verify-gates 与生产部署比对
(
  cd "$DEST"
  if command -v sha256sum >/dev/null 2>&1; then
    find vendorBin yolomodels -type f ! -name manifest.sha256 -print0 | sort -z | while IFS= read -r -d '' f; do sha256sum "$f"; done > vendorBin/manifest.sha256
  else
    find vendorBin yolomodels -type f ! -name manifest.sha256 -print0 | sort -z | while IFS= read -r -d '' f; do shasum -a 256 "$f"; done > vendorBin/manifest.sha256
  fi
)
echo "native assets synced to $DEST (manifest: $DEST/vendorBin/manifest.sha256)"
