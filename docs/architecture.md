# FcxWeb 架构说明

## 总体架构（Monorepo）

```mermaid
flowchart LR
  subgraph Repo[FcxWeb Monorepo]
    subgraph Main[FcxWeb 主项目]
      FE["FcxWeb/frontend<br/>Vue 3 + Vite 8"] -->|HTTP| BE["FcxWeb/backend<br/>Go 1.27.5 + Beego v2"]
      BE --> Gate["license 门禁 / 统一鉴权过滤器"]
      Gate --> Lic["内部 license 状态管理"]
      Lic --> Shared["packages/license<br/>Ed25519 签名信封 / SM4-CBC / AES-ECB / 机器码"]
      BE --> Data["data/<br/>SQLite · sessions · audits · auth/active.dat"]
      BE --> Static["frontend 构建产物<br/>views/static/assets + integrity"]
    end
    subgraph Store[FcxWeb-Store 授权商店]
      SFE["FcxWeb-Store/frontend<br/>Vue 3 + Ant Design Vue 4"] -->|HTTP| SBE["FcxWeb-Store/backend<br/>Go + Beego v2 + GORM/SQLite"]
      SBE --> SDB["SQLite<br/>users · user_sessions · audit_logs · store_settings · system_auth_codes · company_licenses"]
      SBE --> Shared
    end
  end
  FE -->|"用户后台 /store/v1/* 与管理员后台 /store-admin/v1/*"| SBE
  BE -->|"GET /static/company/license.lic<br/>FCXWEB_LICENSE_SERVER_URL"| SBE
```

工作区由 Bun workspaces 统一管理：根 `package.json` 声明 `workspaces: ["FcxWeb/frontend", "FcxWeb-Store/frontend"]`，依赖提升到根 `node_modules`，构建产物统一写入根 `dist/`。

## 主项目前端（`FcxWeb/frontend`）

### 入口与插件

- `src/main.ts` 创建 Vue 应用，装配 Pinia、vue-i18n、Ant Design Vue、全局指令与全局组件。
- `App.vue` 通过 `<a-config-provider>` 注入 antd 中英文 locale 与主题 token，并同步 dayjs locale。
- `src/plugins/antd.ts` 注册常用 antd v4 组件；`src/locales/` 提供中英文资源。

### 路由与授权守卫

- `src/router/routes/index.ts` 定义 138 条业务路径与公共路由（`/login`、`/license`、`/403`、`/404` 等）。
- `src/router/index.ts` 使用 `createWebHistory()` 与 `/:pathMatch(.*)*` 兜底；全局守卫除 token 校验外，在进入非公开路由前通过 `fetchLicenseStatus()` 查询授权状态：
  - 未授权/已过期且目标不是 `/license`：重定向 `/license`，避免业务页面死循环；
  - 已授权访问 `/license`：重定向 `/login`；
  - `/login`、`/404`、静态页等公开路由保持可达。

### 状态管理

- Pinia stores：`account`、`user`、`permission`、`project`、`setting`。
- 兼容层由 `composables/usePiniaCompat.ts` 承接旧页面 store 兼容调用；新功能直接使用 Pinia 与 Composition API。

### API 层与授权页面

- `src/api/client.ts` 是唯一 axios 实例出口。
- `src/api/services/LicenseApi.ts` 封装授权接口与类型：
  - `AUTH_STORE_URL`：读取 `VITE_STORE_URL`，默认空字符串（不内置第三方明文地址，未配置时隐藏外部商店入口）；
  - `getPhysicalIDCheck`、`getAuthLicenseInfo`、`writePhysicalID`、`uploadAuthFile`。
- 授权相关页面：
  - `views/auth/LoginPage.vue`（`/license`）：挂载时展示真实机器码，支持提交授权码激活、上传 `.lic` 与跳转 FcxWeb-Store 获取授权码；
  - `views/auth/SystemAuth.vue`：展示机器码、授权类型、剩余时间与 OEM 品牌信息，multipart 上传 `.lic` 到 `/AuthUpload`；
  - `Login.vue` 与 `DashboardLogic.ts`：回填并展示真实授权状态。

## 主项目后端（`FcxWeb/backend`）

### 入口与分层

- `cmd/fcxwebserver/main.go` → `internal/app.Main()`：配置检查/热加载、授权状态初始化、可选 OEM 在线同步、ORM 与 Beego 装配、后台任务/媒体服务、debugServer（`:6060`）与主 HTTP 服务（`:8081`）。
- `internal/app`：生命周期、静态目录解析、SPA 兜底。
- `internal/routers`：
  - 546 条业务路由（`routes_table.go`）与命名空间注册；
  - `license_gate.go` 授权门禁过滤器；
  - 授权白名单 `/GetPhysicalIDCheck`、`/WritePhysicalID`、`/GetAuthLicenseInfo`、`/AuthUpload`、`/checkLicense`、`/saveLicense`、`/login` 等；旧拼写 `/WitePhysicalID` 返回 410；
  - `api_permission.go` 统一公开/登录/管理员策略 + 精确路由操作映射 + 项目隔离 + 敏感表屏蔽 + 设备证书绑定，未知路由/动作默认拒绝；
  - `middleware/jwt.go` HS256 JWT + `user_sessions` 服务端会话校验 + HttpOnly Cookie + XSRF/Origin；启动 `ValidateSigningKey()` 校验强 `JWT_KEY`。
- `internal/controllers`：HTTP 适配；`dispatch/handlers/license.go` 承载授权动作，`auth_license.go` 承载 `/checkLicense`、`/saveLicense`。
- `internal/license`：`manager.go` 加载并缓存 `data/auth/active.dat` 与 `static/company/license.lic`，实现 `State()` / `Refresh()` / 在线 OEM 同步；核心编解码与状态计算统一委托 `packages/license`。
- `internal/service`、`internal/repository`、`internal/models`：业务编排与数据访问分层。
- `internal/protocol`、`internal/task`、`internal/reporting`、`internal/native`、`internal/security` 等保持原有业务能力。

### 授权状态与门禁

- 未授权/过期时，门禁仅放行授权、登录、健康检查与静态/SPA 资源；业务 API 返回 `4030` JSON，授权成功后无需重启立即解除。
- `GetSystemParams` / `GetSystemParamsList` 的 `IsLicense/IsOEM/ProtectedID/IsAuthLimit/IsAuthTimeLimit/AuthRemainingTime*` 动态读取 `license.State()`。
- 详细算法、字段与接口见 [license.md](license.md)。

## 授权商店（`FcxWeb-Store`）

### 后端

```text
FcxWeb-Store/backend/
├── cmd/store/main.go
├── conf/app.conf
└── internal/
    ├── app/            # 启动装配与路由注册
    ├── config/         # 环境变量配置（STORE_*）
    ├── controllers/    # 登录/注册/授权码/OEM/页面与健康检查
    ├── middleware/     # HttpOnly Cookie 会话、requireUser/requireAdmin、CSRF/Origin 防护
    ├── models/         # User / UserSession / AuditLog / StoreSetting / SystemAuthCode / CompanyLicense
    ├── repository/     # SQLite + GORM 访问层与自动迁移
    └── service/        # 业务逻辑、Ed25519 签名、多租户隔离与审计
```

- 数据表：`users`（含 `is_admin`、`is_active`、`must_change_password`、`failed_login_count`、`locked_until`）、`user_sessions`、`audit_logs`、`store_settings`、`system_auth_codes`、`company_licenses`（`user_uuid` 唯一）。
- 新库无默认管理员/欢迎码；首次部署通过 `/setup` + `STORE_SETUP_TOKEN` 创建首个管理员，注册默认关闭并由管理员后台设置。
- 接口分为用户后台 `/store/v1/*` 与管理员后台 `/store-admin/v1/*`（`requireAdmin` 要求 `is_admin` 且 `is_admin_session`）；旧扁平接口返回 410 Gone；`license.lic` 固定存放在 `static/company/license.lic` 并通过 `/static/company/license.lic` 提供下载。
- 授权码使用 `packages/license.EncryptActiveCode`（SM4-CBC Hex，不签名），`license.lic` 使用 `EncryptOEMLicense`（AES-128-ECB，不签名），与主项目读取协议一致；主项目兼容读取历史 `FCXLSIG1.*` 签名信封。
- 提供健康检查 `/healthz`、`/setup` 初始化与 SPA 静态托管。

### 前端

```text
FcxWeb-Store/frontend/src/
├── api/{client.ts,store.ts,admin.ts,types.ts}
├── modules/
│   ├── storefront/        # 用户后台：/user/authentication/:mode、/user/dashboard/index、/user/oem、/user/profile
│   ├── admin/             # 管理员后台：/admin/:page?/:tab?（概览/账号/授权码/OEM/审计/设置）
│   └── setup/             # 首次初始化 /setup
└── styles/main.css
```

## 共享授权协议包（`packages/license`）

- `signing.go`：Ed25519 签名信封 `FCXLSIG1.<kind>.<key_id>.<payload_b64>.<sig_b64>`、密钥 ID、PEM 私钥/公钥加载与验签。
- `active.go`：`ActiveLicense`、授权码编解码（`EncryptActiveCode` / `DecryptActiveBytesLegacy` / 兼容读取 `DecryptActiveCodeCompat`）、历史签名信封函数与时间解析。
- `crypto.go`：PKCS#7、SM4-CBC、AES-128-ECB、MD5Upper/ShortMachineCode。
- `machine.go`：稳定机器标识读取/持久化与机器码派生。
- `oem.go`：`OEMLicense` JSON 字段、AES-ECB 编解码（`EncryptOEMLicense` / `DecryptOEMLicenseBytesLegacy`）、兼容读取（`DecryptOEMLicenseBytesCompat`，同时支持无签名与签名信封）与校验。
- `state.go`：`State` 结构、`Evaluate` 语义与剩余时间计算。
- `license_test.go`：授权码/OEM 兼容读取（无签名与历史签名信封、篡改拒绝）、密钥持久化、状态分支与机器码确定性测试。

## 构建、静态托管与完整性校验

1. `scripts/build.sh`：
   - 前端：`bun install --frozen-lockfile` + 分别构建 `FcxWeb/frontend`、`FcxWeb-Store/frontend` → `dist/<Project>/frontend/`。
   - 后端宿主机模式：构建 `fcxwebserver` 与 `fcxwebstoreserver`，装配：
     - `dist/FcxWeb/backend/<platform>/`：二进制、`conf/`、`data/` 基线、`views/index.html`、`static/`、`assets/`、`sys_script/`、`vendorBin/`、`yolomodels/`、`conf/integrity.json`；
     - `dist/FcxWeb-Store/backend/<platform>/`：二进制、`conf/`、`data/` 基线。
   - 后端 Docker 模式（`--docker`）：通过 `Dockerfile` 的 `backend-export` 目标产出 `dist/<Project>/backend/linux-amd64`，并为主项目按前端产物生成 `conf/integrity.json`。
2. `scripts/gen_integrity.py`：以部署根（含 `static/**` 与 `assets/**`）生成 md5 清单 `conf/integrity.json`，同步到 `FcxWeb/backend/conf/integrity.json`。
3. `scripts/verify.sh`：执行后端 gofmt/build/vet、`packages/license` 与商店单测、两个前端类型检查、完整构建，并启动 Store（5566）与 FcxWeb（8081）完成端到端授权/OEM 冒烟。
4. `scripts/sync_native_assets.sh`：同步 `vendorBin` / `yolomodels` 原生资产；`scripts/verify_linux_cgo.sh` 校验 Linux + CGO 构建。

## 部署架构（对齐 HomeOS-3D）

- `Dockerfile` 多目标：
  - `frontend-build`（可选）：Node 26 + Bun 1.5.0 容器内重建前端；
  - `backend-build`：Go 1.27.5 + CGO 构建 `linux/amd64` 后端；
  - `backend-export`：`FROM scratch` 导出后端树；
  - `app`：Debian bookworm-slim 运行镜像，装配后端 + 前端，暴露 8081/6060/8083，卷 `/app/data`，健康检查 `127.0.0.1:6060/debug/healthz`；
  - `store`：运行镜像装配商店后端 + 前端，暴露 5566，卷 `/data`，健康检查 `/healthz`。
- `docker-compose.yml`：`fcxweb-store` + `fcxweb`（固定 hostname、只读宿主 machine-id/DMI、固定子网、资源与日志上限、健康检查）。
- `docker-compose.app.yml`：客户机仅 `fcxweb`，商店地址由 `FCXWEB_STORE_URL` / `FCXWEB_LICENSE_SERVER_URL` 显式配置（无第三方默认地址），并需提供强 `JWT_KEY` 与 `FCXWEB_DEBUG_TOKEN`。

## 对齐后的前端/后端约定

- 前端所有 `.vue` 使用 `<script setup lang="ts">`，样式外置到 `src/styles/views/<domain>/`；禁止 `any` 兜底；API 统一经 `src/api/client.ts`。
- 后端 Go 文件名全部 snake_case，对外接口/JSON/路由保持兼容；`gofmt -l .` 为空且 `CGO_ENABLED=1 go build ./... && go vet ./...` 通过。
