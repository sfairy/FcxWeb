# FcxWeb Monorepo（主项目 + FcxWeb-Store 授权商店）

FcxWeb 是一套前后端一体的工业监控与运维平台；本仓库同时包含主项目 `FcxWeb` 与授权商店 `FcxWeb-Store`，并通过共享协议包 `packages/license` 统一还原原 `FcxWebServer` 的授权校验、激活与 OEM 授权机制。

## 技术栈与工具链

| 组件 | 版本 / 说明 |
| --- | --- |
| Bun | 1.5.0（根工作区依赖安装、前端脚本与构建入口） |
| Node.js | 26.x（仅作为 Vite / tsc 等 CLI 的运行时兼容基础） |
| Go | 1.27.5（FcxWeb / FcxWeb-Store / packages/license） |
| C 工具链 | 后端 `native`、SQLite 等需要 `CGO_ENABLED=1` 与本地 C 编译器 |
| Python | 3.x（`scripts/gen_integrity.py` 生成静态资源完整性清单） |
| Docker | 多目标镜像与 compose 部署（固定 `linux/amd64`） |

## 目录结构

```text
FcxWeb/
├── package.json                 # Bun workspaces: FcxWeb/frontend, FcxWeb-Store/frontend
├── bun.lock
├── node_modules/                # 工作区统一依赖（由原 frontend/node_modules 提升）
├── FcxWeb/                      # 主项目
│   ├── frontend/                # Vue 3 + TS 7.1.2 + Vite 8 + Ant Design Vue 4
│   └── backend/                 # Go 1.27.5 + Beego v2 后端（module fcxweb/backend）
│       ├── cmd/fcxwebserver/
│       ├── internal/{app,config,controllers,license,routers,...}
│       ├── conf/                # 配置与 integrity.json
│       ├── data/                # 运行期基线数据（含 data/auth/active.dat）
│       ├── sys_script/ vendorBin/ yolomodels/
│       └── go.mod / go.sum
├── FcxWeb-Store/                # 授权商店（端口 5566，复刻 http://auth.ismctl.cn:5566/）
│   ├── frontend/                # Vue 3 + TS + Vite 8 + Pinia + Ant Design Vue 4
│   └── backend/                 # Go + Beego v2 + GORM/SQLite（module fcxweb/store）
├── packages/license/            # 共享授权协议包（SM4-CBC / AES-128-ECB / 机器码 / 状态判定）
├── scripts/                     # build.sh / verify.sh / gen_integrity.py / 原生资产同步等
├── .github/workflows/           # checks.yml（门禁）与 docker.yml（手动构建推送 GHCR）
├── docs/                        # architecture.md / migration.md / license.md
├── dist/                        # 统一构建产物（FcxWeb 与 FcxWeb-Store）
├── Dockerfile                   # 多目标：frontend-build / backend-build / backend-export / app / store
├── docker-compose.yml           # 同机部署：fcxweb-store + fcxweb
├── docker-compose.app.yml       # 客户机单应用部署：fcxweb
└── .dockerignore
```

## 快速开始

### 安装依赖

```bash
bun install --frozen-lockfile
```

### 前端开发

```bash
bun run dev:app      # FcxWeb 前端，Vite 默认 http://127.0.0.1:8080
bun run dev:store    # FcxWeb-Store 前端，Vite 默认 http://127.0.0.1:5567
```

- `FcxWeb/frontend/vite.config.ts` 将 `/static`、`/login`、`/routes` 与授权相关接口代理到 `127.0.0.1:8081`，构建输出到 `dist/FcxWeb/frontend`。
- `FcxWeb-Store/frontend/vite.config.ts` 将登录/注册/授权码/OEM 授权与静态 `license.lic` 接口代理到 `127.0.0.1:5566`，构建输出到 `dist/FcxWeb-Store/frontend`。

### 后端开发

```bash
# 主项目
cd FcxWeb/backend
CGO_ENABLED=1 go run ./cmd/fcxwebserver

# 授权商店
cd FcxWeb-Store/backend
CGO_ENABLED=1 go run ./cmd/store
```

## 授权机制概览

- 共享协议实现在 `packages/license`：`active.dat` 为 256 位 hex 字符串（SM4-CBC/PKCS7），`license.lic` 为 `Base64(AES-128-ECB/PKCS7(JSON))`。
- 主项目启动后读取 `data/auth/active.dat` 与 `data/auth/license.lic`（兼容 `static/company/license.lic`），通过 `GetPhysicalIDCheck`、`WitePhysicalID`、`GetAuthLicenseInfo`、`AuthUpload`、`/checkLicense`、`/saveLicense` 接口完成激活与 OEM 授权；未授权/过期时由授权门禁拦截业务 API，仅放行授权、登录与静态/SPA 资源。
- 授权商店提供登录、注册、授权码生成/编辑/删除、OEM 品牌配置与 `GET /static/company/license.lic`；首启自动创建默认管理员：
  - 用户名：`sfairy`
  - 密码：`fcx6041246`
  - 默认欢迎码：`fcxweb`（可用 `STORE_WELCOME_CODE` 覆盖）
- 详细字段、算法、机器码规则、流程图与 Store 接口契约见 [docs/license.md](docs/license.md)。

## 统一构建（输出到根 dist/）

```bash
./scripts/build.sh                 # 宿主机平台完整构建（前端 + 两个后端装配）
./scripts/build.sh --skip-frontend # 仅重建后端（复用已有 dist 前端）
./scripts/build.sh --skip-backend  # 仅重建两个前端
./scripts/build.sh --docker        # 前端构建 + Dockerfile backend-export 产出 linux-amd64 后端
./scripts/build.sh --with-runtime  # 强制重新同步 vendorBin/yolomodels 原生运行时资产
```

构建产物布局：

```text
dist/
├── FcxWeb/
│   ├── frontend/                # index.html / assets / static
│   └── backend/<platform>/      # linux-amd64 或 darwin-arm64 等
│       ├── fcxwebserver
│       ├── conf/                # 含 integrity.json
│       ├── data/                # 运行期基线数据
│       ├── views/index.html     # 宿主机装配时由前端入口生成
│       ├── static/ assets/      # 前端静态资源（宿主机装配）
│       ├── sys_script/ vendorBin/ yolomodels/
└── FcxWeb-Store/
    ├── frontend/
    └── backend/<platform>/
        ├── fcxwebstoreserver
        ├── conf/
        └── data/
```

说明：

- `scripts/gen_integrity.py` 以最终部署根（包含 `static/**` 与 `assets/**`）生成 `conf/integrity.json`，并同步一份到 `FcxWeb/backend/conf/integrity.json`。
- `./scripts/build.sh --docker` 使用 `docker buildx` 的 `backend-export` 目标导出干净后端树到 `dist/<Project>/backend/linux-amd64`；`app` / `store` 运行镜像再分别装配 `dist/<Project>/backend/linux-amd64` 与 `dist/<Project>/frontend`。

## 部署（对齐 HomeOS-3D）

基础镜像与工具链固定为：Go `1.27.5`、Bun `1.5.0`、Node `26`、Debian `bookworm-slim`，平台固定 `linux/amd64`。

### 1. 同机部署（管理员/开发者）：商店 + 主应用

```bash
./scripts/build.sh --docker
docker compose up -d --build
```

- `fcxweb-store`：`${STORE_BIND:-127.0.0.1}:5566:5566`，数据卷 `fcxweb-store-data:/data`，健康检查 `GET /healthz`。
- `fcxweb`：`${APP_BIND:-127.0.0.1}:8081:8081`，数据卷 `fcxweb-data:/app/data`，健康检查 `GET http://127.0.0.1:6060/debug/healthz`；容器内通过 `FCXWEB_LICENSE_SERVER_URL=http://fcxweb-store:5566` 同步 OEM 授权。
- `depend_on` 保证商店健康后再启动主应用；`FCXWEB_STORE_URL` 供前端激活页跳转商店。
- 默认仅发布 8081；6060（调试/健康检查）与 8083（视频 HTTP）保留容器内部暴露。

### 2. 客户机单应用部署

```bash
./scripts/build.sh --docker
docker build --platform linux/amd64 --target app -t fcxweb:latest .
docker compose -f docker-compose.app.yml up -d
```

- 仅包含 `fcxweb` 服务，端口 `8081:8081`，数据卷 `fcxweb-data:/app/data`。
- `FCXWEB_LICENSE_SERVER_URL` 默认指向已部署商店 `http://auth.ismctl.cn:5566`，可通过环境变量覆盖为新域名。
- 建议只读挂载宿主 machine-id/DMI 以稳定机器码：默认 `${FCXWEB_MACHINE_ID_PATH:-/etc/machine-id}:/host/etc/machine-id:ro`、`${FCXWEB_DMI_PATH:-/sys/class/dmi/id}:/host/sys/class/dmi/id:ro`；macOS / Docker Desktop 可通过 `FCXWEB_MACHINE_ID` 固定机器标识，或依赖数据卷内持久化的 `data/auth/machine-id`。

### 3. GitHub Actions 自动构建并发布镜像（ghcr.io）

参考 HomeOS-3D 的 GitHub Actions 流水线，仓库内置两条工作流：

| 工作流 | 触发 | 内容 |
| --- | --- | --- |
| `.github/workflows/checks.yml` | push 到 `main`、PR、`workflow_call`、手动 | `static`（type-check + gofmt/build/vet/单测）/ `build`（构建两个前端并上传 `frontend-app`、`frontend-store` 制品）/ `lint-infra`（shellcheck + actionlint + compose 校验） |
| `.github/workflows/docker.yml` | 手动 `workflow_dispatch` | `meta` 计算版本与镜像名 → `checks` 复用门禁与前端制品 → `build` 导出后端到根 `dist/` 并以 buildx 构建推送 → `merge` 合并 manifest list |

- 版本号唯一来源是根 `package.json` 的 `version`：默认分支构建推送 `:<version>` + `:latest`，非默认分支退化为 `:sha-<short>`，仅在默认分支追加 `latest`。
- 发布镜像：`ghcr.io/<namespace>/fcxweb:<tag>`（`target=app`）与 `ghcr.io/<namespace>/fcxweb-store:<tag>`（`target=store`）；`namespace` 默认取 `vars.IMAGE_NAMESPACE` 或仓库 owner（小写）。
- 认证默认使用 `secrets.GHCR_TOKEN`，未配置时回退 `secrets.GITHUB_TOKEN`（需要 `packages: write` 权限）；手动触发方式：GitHub 仓库 **Actions → Docker → Run workflow**。
- 后端由 Dockerfile `backend-export` 阶段在容器内编译导出（`gha` 构建缓存与运行镜像阶段共享）；前端由 `checks.build` 上传制品后在 build job 下载到 `dist/<Project>/frontend`；`FcxWeb` 额外生成 `conf/integrity.json`。
- 当前仅构建 `linux/amd64`（`go-libiec61850` 静态库与 `vendorBin` 原生资产为 x86-64）；后续补齐 arm64 依赖后只需在 `docker.yml` 的 matrix 增加 arm64 项，merge job 会自动合并多架构 manifest。
- 使用远程镜像部署时通过 compose 环境变量替换本地构建镜像：

```bash
FCXWEB_IMAGE=ghcr.io/<owner>/fcxweb:latest \
FCXWEB_STORE_IMAGE=ghcr.io/<owner>/fcxweb-store:latest \
docker compose up -d --no-build
```

## 类型检查、测试与验收

```bash
bun run type-check                              # 两个前端 TypeScript 检查
(cd packages/license && go test ./...)          # 授权协议单元测试
(cd FcxWeb-Store/backend && go test ./...)      # 商店业务与协议测试
./scripts/verify.sh                             # 全量验收：gofmt/build/vet + type-check + 单测 + 构建 + Store→FcxWeb 端到端授权冒烟
```

`verify.sh` 会在临时目录分别启动 `dist/FcxWeb-Store/backend/<platform>`（5566）与 `dist/FcxWeb/backend/<platform>`（8081），验证：

1. 商店默认账号登录、授权码新增/列表与前端页面可访问；
2. 主项目未授权时返回真实机器码、业务 API 被门禁拦截、`/checkLicense` 为 `false`；
3. 使用商店生成的授权码调用 `/WitePhysicalID` 写 `data/auth/active.dat`，授权状态与剩余时间立即生效；
4. 商店 `/static/company/license.lic` 可被主项目 `/AuthUpload` 接收并返回 OEM 品牌信息；非法 `.lic` 返回 `-2`；
5. 主项目 `/license` 与商店 `/login` 前端页面可访问。

## 常用脚本

| 脚本 | 用途 |
| --- | --- |
| `scripts/build.sh` | 统一构建入口：两个前端 + 两个后端装配到根 `dist/` |
| `scripts/verify.sh` | 全量验收与端到端授权冒烟 |
| `scripts/gen_integrity.py` | 生成完整性清单 `conf/integrity.json` |
| `scripts/sync_native_assets.sh` | 从本地只读 `原项目/` 同步 `vendorBin` / `yolomodels` |
| `scripts/verify_linux_cgo.sh` | Linux + CGO 生产构建校验 |

## 相关文档

- [docs/architecture.md](docs/architecture.md)：Monorepo 架构、前后端分层、授权门禁与构建/部署链路。
- [docs/migration.md](docs/migration.md)：Vue 2 → 3、TS 4.9 → 7.1.2、Go 1.27 与本次 Monorepo/Store/授权体系迁移记录。
- [docs/license.md](docs/license.md)：授权协议字段、算法、机器码规则、激活/OEM 流程图与 FcxWeb-Store 接口契约。
