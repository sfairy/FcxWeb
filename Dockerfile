# FcxWeb / FcxWeb-Store 多目标镜像（对齐 HomeOS-3D 部署方式）。
#
# 目标：
#   backend-build   ARG PROJECT=FcxWeb|FcxWeb-Store，Go 1.27.5 + CGO 构建 linux/amd64 后端
#   backend-export  FROM scratch 导出 /app 后端树，供 docker buildx --output type=local
#                   落盘根 dist/<Project>/backend/linux-amd64
#   app             FcxWeb 运行镜像：dist/FcxWeb/backend/linux-amd64 + dist/FcxWeb/frontend
#   store           FcxWeb-Store 运行镜像：dist/FcxWeb-Store/backend/linux-amd64
#                   + dist/FcxWeb-Store/frontend
#   frontend-build  可选：在容器内用 Node 26 + Bun 1.5.0 重建两个前端（默认运行目标直接
#                   消费宿主机 ./scripts/build.sh 产出的根 dist/ 前端）
#
# 构建示例：
#   ./scripts/build.sh --docker
#   docker build --platform linux/amd64 --target app   -t fcxweb:latest       .
#   docker build --platform linux/amd64 --target store -t fcxweb-store:latest .
#   GitHub Actions：.github/workflows/docker.yml 手动触发构建并推送 ghcr.io 镜像
#
# 注意：工作区根 dist/ 必须进入构建上下文（运行目标 COPY 其中的后端与前端产物），
# packages/license 也必须进入上下文（两个后端的 go.mod replace 均指向它）。

ARG NODE_IMAGE=node:26-bookworm-slim
ARG BUN_IMAGE=oven/bun:1.5.0
ARG GO_IMAGE=golang:1.27.5-bookworm
ARG DEBIAN_IMAGE=debian:bookworm-slim

# ---------------------------------------------------------------------------
# 可选前端构建（Node 26 运行时 + Bun 1.5.0 执行 bun install / vite build）
# ---------------------------------------------------------------------------
FROM --platform=linux/amd64 ${BUN_IMAGE} AS bun-bin

FROM --platform=linux/amd64 ${NODE_IMAGE} AS frontend-build
COPY --from=bun-bin /usr/local/bin/bun /usr/local/bin/bun
RUN chmod +x /usr/local/bin/bun

WORKDIR /src
COPY package.json bun.lock bunfig.toml ./
COPY FcxWeb/frontend/package.json ./FcxWeb/frontend/package.json
COPY FcxWeb-Store/frontend/package.json ./FcxWeb-Store/frontend/package.json
RUN bun install --frozen-lockfile

COPY FcxWeb/frontend ./FcxWeb/frontend
COPY FcxWeb-Store/frontend ./FcxWeb-Store/frontend
RUN bun run --cwd FcxWeb/frontend build \
 && bun run --cwd FcxWeb-Store/frontend build

# ---------------------------------------------------------------------------
# 后端构建：ARG PROJECT 选择 FcxWeb 或 FcxWeb-Store，固定 linux/amd64
# ---------------------------------------------------------------------------
FROM --platform=linux/amd64 ${GO_IMAGE} AS backend-build
ARG PROJECT=FcxWeb

RUN case "$PROJECT" in \
        FcxWeb|FcxWeb-Store) ;; \
        *) echo "未知 PROJECT='$PROJECT'：只认 FcxWeb / FcxWeb-Store" >&2; exit 1 ;; \
    esac

# go-libiec61850 的 linux64 静态库非 PIC，Go 外部链接默认注入 -Wl,-z,nocopyreloc，
# 需要用包装器剥离该参数（与宿主机 scripts/build.sh、原有构建保持一致）。
RUN printf '#!/bin/bash\nargs=()\nfor arg in "$@"; do\n  if [ "$arg" != "-Wl,-z,nocopyreloc" ]; then args+=("$arg"); fi\ndone\nexec /usr/bin/gcc "${args[@]}"\n' \
      > /usr/local/bin/gcc-nocopyreloc \
 && chmod +x /usr/local/bin/gcc-nocopyreloc

WORKDIR /src
ENV CGO_ENABLED=1 \
    GOOS=linux \
    GOARCH=amd64 \
    GOPROXY=https://goproxy.cn,direct

# 保持 Monorepo 相对路径，go.mod 的 replace ../../packages/license 才能解析。
COPY packages/license ./packages/license
COPY FcxWeb/backend/go.mod FcxWeb/backend/go.sum ./FcxWeb/backend/
COPY FcxWeb-Store/backend/go.mod FcxWeb-Store/backend/go.sum ./FcxWeb-Store/backend/
RUN cd "/src/${PROJECT}/backend" && go mod download

COPY FcxWeb/backend ./FcxWeb/backend
COPY FcxWeb-Store/backend ./FcxWeb-Store/backend

RUN set -eux; \
    mkdir -p /app; \
    case "$PROJECT" in \
      FcxWeb) \
        cd /src/FcxWeb/backend; \
        CGO_ENABLED=1 CC=/usr/local/bin/gcc-nocopyreloc \
          go build -trimpath -o /app/fcxwebserver ./cmd/fcxwebserver; \
        cp -R conf /app/conf; \
        mkdir -p /app/data; \
        for item in db historyData.db hj212_2017.json mibs tpl cert auth upgrade dbbackup; do \
          if [ -e "data/$item" ]; then cp -R "data/$item" "/app/data/$item"; fi; \
        done; \
        for item in sys_script vendorBin yolomodels; do \
          if [ -d "$item" ]; then cp -R "$item" "/app/$item"; fi; \
        done; \
        if [ -f /app/sys_script/demo.goscript ]; then \
          cp -f /app/sys_script/demo.goscript /app/sys_script/demo.go; \
        fi; \
        chmod +x /app/fcxwebserver; \
        if [ -f /app/vendorBin/ffmpeg ]; then chmod +x /app/vendorBin/ffmpeg; fi; \
        ;; \
      FcxWeb-Store) \
        cd /src/FcxWeb-Store/backend; \
        CGO_ENABLED=1 \
          go build -trimpath -o /app/fcxwebstoreserver ./cmd/store; \
        cp -R conf /app/conf; \
        mkdir -p /app/data; \
        chmod +x /app/fcxwebstoreserver; \
        ;; \
    esac

# 导出阶段：FROM scratch + 只 COPY /app，使
# docker buildx --output type=local,dest=dist/<Project>/backend/linux-amd64 得到干净后端树。
FROM scratch AS backend-export
COPY --from=backend-build /app /

# ---------------------------------------------------------------------------
# 运行镜像公共底座（Debian bookworm-slim）
# ---------------------------------------------------------------------------
FROM --platform=linux/amd64 ${DEBIAN_IMAGE} AS runtime-base

ENV TZ=Asia/Shanghai
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      ca-certificates tzdata coreutils hostname curl tini \
 && rm -rf /var/lib/apt/lists/* \
 && groupadd --system --gid 1000 fcxweb \
 && useradd --system --uid 1000 --gid fcxweb --home-dir /app --shell /usr/sbin/nologin fcxweb

# ---------------------------------------------------------------------------
# FcxWeb 主应用运行镜像
# ---------------------------------------------------------------------------
FROM runtime-base AS app

ENV FCXWEB_DATA_DIR=/app/data \
    FCXWEB_CONF_DIR=/app/conf \
    FCXWEB_STATIC_DIR=/app/frontend/static \
    FCXWEB_ASSETS_DIR=/app/frontend/assets \
    FCXWEB_FRONTEND_INDEX=/app/frontend/index.html

WORKDIR /app

# 后端树来自 backend-export（保留 conf/data/scripts/vendorBin/yolomodels）
COPY dist/FcxWeb/backend/linux-amd64 /app
# 前端构建产物独立装配，与后端同进程托管
COPY dist/FcxWeb/frontend /app/frontend

# 运行期数据目录必须可写：SQLite、会话、证书缓存与授权码文件 active.dat
# （OEM 授权 license.lic 位于 /app/static/company/license.lic）
RUN mkdir -p /app/data/auth \
 && chown -R fcxweb:fcxweb /app/data \
 && chmod +x /app/fcxwebserver 2>/dev/null || true

# 8081: HTTP/API 与前端静态页面；6060: 调试/健康检查；8083: 视频 HTTP 服务
EXPOSE 8081 6060 8083
VOLUME ["/app/data"]

USER fcxweb

HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=5 \
  CMD curl -fsS http://127.0.0.1:6060/debug/healthz >/dev/null || exit 1

ENTRYPOINT ["tini", "--"]
CMD ["./fcxwebserver"]

# ---------------------------------------------------------------------------
# FcxWeb-Store 授权商店运行镜像
# ---------------------------------------------------------------------------
FROM runtime-base AS store

ENV STORE_DATA_DIR=/data \
    STORE_HOST=0.0.0.0 \
    STORE_PORT=5566 \
    STORE_FRONTEND_DIR=/app/dist

WORKDIR /app

COPY dist/FcxWeb-Store/backend/linux-amd64 /app
COPY dist/FcxWeb-Store/frontend /app/dist

RUN mkdir -p /data \
 && chown -R fcxweb:fcxweb /data \
 && chmod +x /app/fcxwebstoreserver 2>/dev/null || true

EXPOSE 5566
VOLUME ["/data"]

USER fcxweb

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=5 \
  CMD curl -fsS http://127.0.0.1:5566/healthz >/dev/null || exit 1

ENTRYPOINT ["tini", "--"]
CMD ["./fcxwebstoreserver"]
