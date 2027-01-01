# FcxWeb 工业监控平台

FcxWeb 是一套前后端一体的工业监控与运维平台：前端提供设备/协议配置、实时监控、报表设计、流程编排、视频与 AI 分析等管理界面；后端提供协议采集、任务调度、历史数据、报表运行时与静态资源托管。

当前仓库已完成全栈升级重构：

- **前端**：Vue 3.5.49 + TypeScript 7.1.2 + Vite 8.4.6 + Vue Router 4.6.5 + Pinia 4.1.1 + vue-i18n 11.7.3 + ant-design-vue 4.2.6 + dayjs，包管理器统一为 **Bun 1.5.0**。
- **后端**：Go 1.27.5，module `fcxweb/backend`，标准 `cmd/` + `internal/` 布局，直接依赖升级到最新兼容版本。
- **测试**：Vitest 单测 + Playwright 路由冒烟/视觉基线 + Go 行为测试与全量构建校验。

更多设计与迁移说明见 [docs/architecture.md](docs/architecture.md) 与 [docs/migration.md](docs/migration.md)。

## 全量对齐与零遗漏门禁

当前仓库已按演示页基线完成菜单、路由、chunk、文案、接口契约、数据表、静态资源与分层结构的全量对齐，并提供可失败的零遗漏门禁：

```bash
python3 scripts/alignment/build_zero_omission_ledger.py
python3 scripts/alignment/verify_zero_omission.py
```

- 对齐基线与逆向产物：`docs/alignment/baseline/`（`原项目/` 只读冻结清单 + 演示 149 chunks/CSS/静态资源/路由/文案）。
- 零遗漏台账与追溯矩阵：`docs/alignment/zero-omission-ledger.json`、`docs/alignment/zero-omission-summary.md`、`docs/alignment/traceability.json`、逐路由验收单 `docs/alignment/pages/`。
- UI 采集与差异：`scripts/alignment/capture_ui.ts`、`compare_ui.ts`，结果位于 `docs/alignment/ui/` 与 `docs/alignment/ui-diff.json`。
- 对齐检查报告：`docs/alignment-report.md`；壳层、路由、接口、分层与构建验证均已纳入 `scripts/verify.sh`。
- 演示凭据仅从 `ISM_DEMO_URL` / `ISM_DEMO_USER` / `ISM_DEMO_PASSWORD` 读取，不写入仓库。

## 环境要求

| 组件 | 版本 / 说明 |
| --- | --- |
| Bun | 1.5.0（前端安装、脚本与 TS 脚本运行） |
| Node.js | 26.x（仅作为 Vite / tsc / Playwright 等 CLI 的运行时兼容基础） |
| Go | 1.27.5（后端构建与测试） |
| C 工具链 | 后端 `native` 等包需要 `CGO_ENABLED=1` 与本地 C 编译器 |
| Python | 3.x（`scripts/gen_integrity.py` 生成完整性质检清单） |

> Go 1.27.5 建议开启模块代理；脚本默认使用 `GOPROXY` 环境变量（未设置时使用 `https://goproxy.cn,direct`）与本地 `~/go/pkg/mod` 缓存。

## 目录结构

```text
FcxWeb/
├── frontend/                  # Vue 3 前端工程（Bun + Vite 8 + TS 7.1.2）
│   ├── scripts/               # TS 脚本（架构门禁等，bun 直接运行）
│   ├── src/
│   │   ├── api/               # client.ts（axios 唯一出口）与 services/*
│   │   ├── components/        # base/common/device/report/video/flow 等组件
│   │   ├── composables/       # 复用组合式逻辑
│   │   ├── features/          # 领域纯 TS 逻辑（ai/device/ops/reporting）
│   │   ├── layouts/           # 基础布局与空布局
│   │   ├── locales/           # zh/en 国际化资源
│   │   ├── plugins/           # antd / i18n / pinia 装配
│   │   ├── router/            # 路由定义（138 条业务路径 + 公共路由）
│   │   ├── stores/            # Pinia stores 与兼容桥接
│   │   ├── styles/            # 全局样式 + 按视图拆分的外置样式
│   │   ├── utils/             # 日期/导出/报表/图表/通用工具
│   │   └── views/             # 业务页面（全部 <script setup lang="ts">）
│   └── tests/                 # Vitest 单测 + Playwright 冒烟/视觉基线
├── backend/                   # Go 后端（module fcxweb/backend）
│   ├── cmd/ismserver/         # 唯一服务入口
│   ├── cmd/auditscan/         # 审计扫描工具入口
│   ├── internal/              # 业务实现（app/controllers/service/repository/protocol/task...）
│   ├── conf/                  # 配置与 integrity.json
│   ├── data/                  # 运行期数据目录
│   ├── migrations/            # Schema 参考（不参与运行时路径）
│   ├── sys_script/            # 脚本引擎示例（源码后缀为 .goscript）
│   ├── vendorBin/ yolomodels/ # 原生运行时与模型资产
│   └── go.mod / go.sum
├── scripts/                   # 构建、验收、完整性质检、素材同步、Linux CGO 校验
├── docs/                      # 架构与迁移文档
├── dist/                      # 构建产物（frontend/ 与可独立部署的 backend/）
└── legacy/                    # 旧逆向工具/契约/分析基线的只读归档
```

## 快速开始

### 前端开发

```bash
cd frontend
bun install --frozen-lockfile
bun run dev            # Vite 开发服务器，默认 http://127.0.0.1:8080
```

开发代理说明：

- `vite.config.ts` 仅将 `/static`、`/login`、`/routes` 代理到 `http://127.0.0.1:8081`。
- 页面 API 请求使用相对路径；**完整的接口联调**有两种方式：
  1. 构建并启动 `dist/backend`，由后端同时托管前端静态页面与全部 API（推荐，最接近生产）；
  2. 在本地开发时通过 Vite 代理或独立反向代理把 API 请求转发到后端 8081 端口。
- 仅访问登录页或静态资源时，可直接使用 Vite 开发服务器。

### 后端开发

```bash
cd backend
CGO_ENABLED=1 go run ./cmd/ismserver
# 服务默认监听 8081，可通过 conf/ 下配置调整
```

运行后端测试与静态检查：

```bash
cd backend
gofmt -l . | (! grep .)
CGO_ENABLED=1 go build ./...
CGO_ENABLED=1 go vet ./...
CGO_ENABLED=1 go test ./...
```

## 构建与部署

全栈构建脚本会安装前端依赖、生成前端产物、编译后端并装配可独立运行的 `dist/backend/`：

```bash
./scripts/build.sh
```

产物布局：

```text
dist/
├── frontend/
│   ├── index.html
│   ├── assets/                # Vite 构建 JS/CSS/字体等
│   └── static/                # 运行期静态素材（/static URL 保持不变）
└── backend/
    ├── ismserver              # 后端二进制
    ├── conf/                  # 配置 + integrity.json
    ├── data/                  # 运行期数据
    ├── views/index.html       # 前端入口页
    ├── static/ assets/        # 前端静态资源（部署根下的完整性质检范围）
    ├── sys_script/ vendorBin/ yolomodels/
```

启动部署目录：

```bash
cd dist/backend
./ismserver
```

- 访问 `http://127.0.0.1:8081/login` 可加载前端页面。
- `conf/integrity.json` 由 `scripts/gen_integrity.py` 以 `dist/backend` 为部署根生成，覆盖 `static/**` 与 `assets/**`，并同步一份到 `backend/conf/integrity.json`。
- 如仅需重新装配后端或同步原生素材：
  - `./scripts/build.sh --skip-frontend`（复用已有 `dist/frontend`）
  - `./scripts/sync_native_assets.sh [目标目录]`（从本地只读 `原项目/` 同步运行时库与模型，生成 `vendorBin/manifest.sha256`）
  - `./scripts/verify_linux_cgo.sh`（Linux + CGO 生产构建校验，本机非 Linux 时使用 Docker 与 Linux Go 工具链）

## 测试与验收

### 前端

```bash
cd frontend
bun run type-check              # tsc 7.1.2 --noEmit，覆盖全部 .ts/.d.ts
bun run build                   # 输出 ../dist/frontend
bun run test:unit               # Vitest 单测
bun scripts/check-architecture.ts
bun run test:e2e                # Playwright 路由冒烟 + 视觉基线
bun run check                   # 架构门禁 + type-check
```

- Playwright 优先使用 `PLAYWRIGHT_CHROMIUM_EXECUTABLE` 指定的浏览器，其次自动探测本机 Playwright 缓存中的 Chromium，最后回退到 `channel: "chromium"`。
- 首次在无浏览器缓存的机器上运行 E2E，可执行 `bunx playwright install chromium`。
- 视觉基线位于 `frontend/tests/visual.spec.ts-snapshots/`；更新基线使用 `bunx playwright test tests/visual.spec.ts --update-snapshots`。

### 全链路验收

```bash
./scripts/verify.sh                 # 后端检查 + 前端门禁/单测 + 全量构建 + 启动冒烟 + Playwright E2E
./scripts/verify.sh --skip-e2e      # 跳过 E2E
./scripts/verify.sh --skip-backend  # 跳过后端 gofmt/build/vet/test
```

`verify.sh` 会在临时目录中启动 `dist/backend/ismserver` 冒烟验证 `/login` 静态托管，不污染工作区数据。

## 常用脚本

| 脚本 | 用途 |
| --- | --- |
| `scripts/build.sh` | 前端 Bun 构建 + 后端 CGO 构建 + 部署装配 + integrity 生成 |
| `scripts/verify.sh` | 全量验收：后端检查、前端门禁/type-check/单测、全量构建、启动冒烟、Playwright E2E |
| `scripts/gen_integrity.py` | 按部署根生成 md5 完整性清单 `integrity.json` |
| `scripts/sync_native_assets.sh` | 同步 `vendorBin` / `yolomodels` 原生资产并生成 sha256 清单 |
| `scripts/verify_linux_cgo.sh` | Linux + CGO 构建与协议探针测试（支持 Docker 交叉验证） |

## 相关文档

- [架构说明](docs/architecture.md)：前端分层规范、Pinia/路由/API/组件约定、后端包职责与部署流程。
- [迁移记录](docs/migration.md)：Vue 2 → 3、TS 4.9 → 7.1.2、Vite/Bun、antd v4、dayjs、Go 1.27 的迁移决策、破坏性变化与已知限制。
