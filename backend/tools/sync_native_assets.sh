#!/usr/bin/env bash
# 同步只读原项目中的原生运行时资产到部署目录，避免仓库内软链接耦合。
# 用法：backend/tools/sync_native_assets.sh [目标目录，默认 backend]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
DEST="${1:-$ROOT/backend}"
SRC="$ROOT/原项目"
mkdir -p "$DEST/vendorBin/.m7s" "$DEST/yolomodels"
for f in ffmpeg.exe MonibucaServer.exe libonnxruntime.so.1.30.0 libonnxruntime_aarch64.so.1.30.0 onnxruntime.dll; do
  if [ -f "$SRC/vendorBin/$f" ]; then cp -f "$SRC/vendorBin/$f" "$DEST/vendorBin/$f"; fi
done
if [ -f "$SRC/yolomodels/yolov8n-face.onnx" ]; then
  cp -f "$SRC/yolomodels/yolov8n-face.onnx" "$DEST/yolomodels/yolov8n-face.onnx"
fi
echo "native assets synced to $DEST"
