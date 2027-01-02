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
├── FcxWeb-Store/                # 授权商店（端口 5566，用户后台 /store/v1 + 管理员后台 /store-admin/v1）
│   ├── frontend/                # Vue 3 + TS + Vite 8 + Pinia + Ant Design Vue 4
│   └── backend/                 # Go + Beego v2 + GORM/SQLite（module fcxweb/store）
├── packages/license/            # 共享授权协议包（SM4-CBC 授权码 / AES-128-ECB OEM / 历史 Ed25519 签名兼容 / 机器码 / 状态判定）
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

### 一键开发模式（两个项目同时启动）

与 HomeOS-3D 一致，根目录执行一条命令即可同时拉起两个项目的前后端开发服务：

```bash
bun run dev
```

| 服务 | 地址 | 说明 |
| --- | --- | --- |
| FcxWeb 前端（Vite HMR） | http://127.0.0.1:8082/ | 改代码即时热更新，全部 API 经 Vite 代理到 8081 |
| FcxWeb-Store 前端（Vite HMR） | http://127.0.0.1:5567/ | 首次进入 `/setup` 初始化后登录 `/user/authentication/login` 或 `/admin`，API 代理到 5566 |
| FcxWeb 后端 API | http://127.0.0.1:8081/ | 调试健康检查：http://127.0.0.1:6060/debug/healthz（默认仅监听 127.0.0.1，`/debug/license` 需 `FCXWEB_DEBUG_TOKEN`） |
| FcxWeb-Store 后端 API | http://127.0.0.1:5566/ | 无硬编码默认管理员，首次部署通过 `/setup` + `STORE_SETUP_TOKEN` 创建首个管理员 |

`bun run dev`（即 `scripts/dev.mjs`）会自动完成：

- 首次启动编译两个 Go 后端到 `.runtime/dev/bin/`，源码改动（`cmd/`、`internal/`、`packages/license/`）自动重新编译并重启；
- 首次启动用 `migrations/schema.sql + seed.sql` 初始化主项目开发库 `.runtime/dev/fcxweb.db`，并自动生成 256 位随机 `JWT_KEY` 持久化到 `.runtime/dev/jwt.key`（可通过环境变量 `JWT_KEY` 覆盖）；
- 首次启动自动完成 Store `/setup` 初始化（使用 `STORE_SETUP_TOKEN`，默认 `fcxweb-local-dev-setup-token` 可由环境变量覆盖），随机生成管理员密码并打印到控制台，同时保存到 `.runtime/dev/store-admin-dev.json`（权限 0600）；也可用 `STORE_ADMIN_PASSWORD` 指定；
- 初始化后自动登录本地授权商店签发不限期授权码并激活主项目（数据目录 `FcxWeb/backend/data/`，授权码文件为 `FcxWeb/backend/data/auth/active.dat`），无需手工激活；
- 授权商店开发数据位于 `.runtime/dev/store-data/`（`.runtime/` 已被 git 忽略，不影响仓库与生产数据）；
- 启动前检查端口占用，`Ctrl-C` 优雅停止全部子进程。

可选参数：

```bash
bun run dev --lan            # 绑定 0.0.0.0，局域网可访问
bun run dev --backend-only   # 只启动两个 Go 后端（不启动 Vite）
bun run dev --no-watch       # 关闭 Go 后端源码变更自动重启
bun run dev --no-activate    # 跳过开发授权自动激活
bun run dev:backend          # 等价于 --backend-only
```

单前端调试仍可分别使用：

```bash
bun run dev:app      # 仅 FcxWeb 前端 Vite，http://127.0.0.1:8082
bun run dev:store    # 仅 FcxWeb-Store 前端 Vite，http://127.0.0.1:5567
```

> Vite 开发代理会分流 Vite 模块请求、`public/` 静态文件与浏览器 SPA 导航，其余请求全部转发到对应后端；刷新 `/login`、`/license`、`/setup` 等前端路由不会落到后端 JSON 或 404。主项目种子账号 `sfairy` 为历史演示账号，首次登录会自动把旧口令哈希在线升级为 v2 scrypt（推荐登录后在 `/Setting/Account?tab=security` 修改为强口令）。

## 授权与认证机制概览

- 共享协议实现在 `packages/license`：`active.dat`（授权码）为 SM4-CBC Hex 文本，`license.lic` 为 AES-128-ECB 加密的 OEM 品牌内容，默认均不签名；FcxWeb 同时兼容读取历史 `FCXLSIG1.active/oem.*` Ed25519 签名信封（签名信封仍验签，篡改、错误 kind 或未知 key_id 均拒绝）。
- 主项目启动后读取 `data/auth/active.dat` 与 `static/company/license.lic`（唯一 OEM 授权文件），通过 `GetPhysicalIDCheck`、`WritePhysicalID`（旧拼写 `/WitePhysicalID` 返回 410）、`GetAuthLicenseInfo`、`AuthUpload`、`/checkLicense`、`/saveLicense` 完成激活与 OEM 授权；未授权/过期时由授权门禁拦截业务 API，仅放行授权、登录与静态/SPA 资源。
- 主项目认证采用 HS256 JWT + 服务端 `user_sessions` + HttpOnly Cookie（响应体不返回会话 token），口令为真实 scrypt v2 并支持旧哈希登录后在线迁移；首次登录/管理员重置密码后强制改密；启动必须配置强 `JWT_KEY`；单一路由策略默认拒绝并做项目隔离、敏感字段脱敏与设备证书绑定。
- FcxWeb-Store 已拆分为用户后台 `/store/v1/*` 与管理员后台 `/store-admin/v1/*`：服务端 HttpOnly Cookie 会话、CSRF/Origin 校验、`requireUser`/`requireAdmin`；**无默认管理员/欢迎码**，首次部署通过 `/setup` + `STORE_SETUP_TOKEN` 创建管理员，注册默认关闭并由管理员设置页配置。
- Store 按用户隔离 OEM 配置与授权码；`license.lic` 直接写入 `static/company/license.lic` 并通过固定地址 `GET /static/company/license.lic` 提供下载（最近一次保存/导入的 OEM 配置），旧扁平接口已下线（410 Gone）。
- 前端路由：Store 用户后台 `/user/authentication/login|register`、`/user/dashboard/index`、`/user/oem`、`/user/profile`，管理员后台 `/admin/:page?/:tab?`，首次初始化 `/setup`。
- 详细字段、签名密钥、机器码规则、流程图、Store 双后台接口契约与部署配置见 [docs/license.md](docs/license.md)。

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
- 启动前必须显式设置强随机 `JWT_KEY`（例如 `export JWT_KEY=$(openssl rand -hex 32)`）；可选 `FCXWEB_DEBUG_TOKEN` 控制 `/debug/license`。
- Store 首次启动无默认管理员：设置 `STORE_SETUP_TOKEN`（建议随机值，未设置时启动日志打印一次性令牌）后访问 `/setup` 创建首个管理员；初始化后登录 `/user/authentication/login` 或 `/admin`。生产环境可注入 `FCXWEB_LICENSE_PRIVATE_KEY` / `FCXWEB_LICENSE_KEY_PATH` 使用独立签名私钥，并同步 FcxWeb `FCXWEB_LICENSE_PUBLIC_KEY*`。
- Store 生成的 `license.lic` 固定存放在 `${STORE_DATA_DIR}/static/company/license.lic` 并暴露为 `/static/company/license.lic`（保存或导入 OEM 配置后自动更新）；`FCXWEB_LICENSE_SERVER_URL` 指向商店地址即可自动拉取 `/static/company/license.lic`，也可用 `FCXWEB_LICENSE_URL` 指定完整地址。
- `depend_on` 保证商店健康后再启动主应用；`FCXWEB_STORE_URL` 供前端激活页跳转商店。
- 默认仅发布 8081；6060（调试/健康检查，默认仅容器/本机监听）与 8083（视频 HTTP）保留容器内部暴露。

### 2. 客户机单应用部署

```bash
./scripts/build.sh --docker
docker build --platform linux/amd64 --target app -t fcxweb:latest .
docker compose -f docker-compose.app.yml up -d
```

- 仅包含 `fcxweb` 服务，端口 `8081:8081`，数据卷 `fcxweb-data:/app/data`。
- 必须显式配置强随机 `JWT_KEY`；`FCXWEB_LICENSE_SERVER_URL` 与 `FCXWEB_STORE_URL` 无第三方默认地址，部署时指向自建商店（同步地址为 `/static/company/license.lic`）；生产环境应启用 HTTPS 并按需配置 `FCXWEB_LICENSE_PUBLIC_KEY*`。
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

`verify.sh` 会在临时目录分别启动 `dist/FcxWeb-Store/backend/<platform>`（5566）与 `dist/FcxWeb/backend/<platform>`（8081），显式注入强 `JWT_KEY`、`STORE_SETUP_TOKEN`、`FCXWEB_DEBUG_TOKEN`，并使用 Cookie jar + CSRF 头验证：

1. Store 空库 `/setup` 流程与 fail-closed 重定向（`/`、`/admin`、`/user/authentication/login` → `/setup`，旧 `/login` `/register` 跳转新路由），错误 setup token 被拒、重复初始化被拒、初始化后 `/setup` → `/admin`；
2. Cookie 会话登录（响应体无 token）、用户后台与管理员后台权限边界、`/store-admin/v1/*` 账号/授权码/审计/设置管理、跨用户 OEM 配置隔离、旧扁平接口 410；
3. `/static/company/license.lic` 落盘与下载、授权码与主项目 `/WritePhysicalID` 写入 `active.dat`，校验/状态立即生效；篡改或非法内容被拒；
4. 主项目未授权时返回真实机器码、业务 API 被门禁拦截、`/checkLicense` 为 `false`；激活后 `/AuthUpload` 可验签 OEM `.lic` 并返回品牌信息，非法 `.lic` 返回 `-2`；
5. 主项目认证加固：Cookie/XSRF、路由默认拒绝、强制改密、角色/项目隔离等单元测试与前端页面可达性。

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
