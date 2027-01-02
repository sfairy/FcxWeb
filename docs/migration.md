# FcxWeb 升级重构迁移记录

> 说明：本文档前半部分记录 Vue 2 → 3、TS 4.9 → 7.1.2、Vite/Bun 与 Go 1.27 的历史迁移，其中 `frontend/`、`backend/`、`dist/frontend`、`dist/backend` 等路径已在 2027-01-01 的 Monorepo 重组中迁移到 `FcxWeb/frontend`、`FcxWeb/backend`、`dist/FcxWeb/...` 与 `dist/FcxWeb-Store/...`。最新目录、授权链路与 Store 契约请以本节及 `README.md`、`docs/architecture.md`、`docs/license.md` 为准。

## 2027-01-02：授权与登录机制全面加固

- **授权协议（默认不签名、兼容历史签名）**：Store 生成的授权码为 SM4-CBC Hex，`license.lic` 为 AES-128-ECB 加密 OEM 内容；FcxWeb 通过 `DecryptActiveCodeCompat` / `DecryptOEMLicenseBytesCompat` 同时兼容无签名内容与历史 `FCXLSIG1.active/oem.*` Ed25519 签名信封（签名信封仍验签并拒绝篡改）。旧拼写 `/WitePhysicalID` 下线（410），正式路径 `/WritePhysicalID`，授权写接口收紧为管理员。
- **会话与口令**：FcxWeb 采用 HS256 JWT + `user_sessions` 服务端会话 + HttpOnly Cookie（响应体不再返回 token），注销/改密/禁用删除/角色变更即时吊销；移除默认 `jwtkey=4ti7ng2y0u` 与 `mysqlpwd=Crazy1234567`，启动校验 `JWT_KEY`。口令哈希升级为真实 scrypt v2（`$scrypt$ln=15,r=8,p=1$...`），修复伪 scrypt/格式解析缺陷，支持旧 MD5/bcrypt/明文/坏哈希识别与登录在线迁移；新增密码策略、失败锁定、管理员重置密码（`/AdminResetPassword`）与强制改密（`must_change_password` 前后端门禁）。
- **RBAC 与隔离**：`api_permission.go` 重写为单一公开/登录/管理员策略、逐路由操作映射、未知默认拒绝；角色 CRUD/菜单/操作/设备权限持久化并实时生效；项目上下文统一解析且 fail-closed，通用 CRUD 按项目隔离；屏蔽认证/敏感表（`user`/`project_user`/`roles_list`/`user_api_access_token`）通用 CRUD 与任意 SQL/`PRAGMA`，响应脱敏密码/令牌/设备证书；管理/用户 API 令牌仅存哈希、归属校验；设备证书绑定改为 mTLS 强校验；XSRF/Origin 防护收紧，调试服务默认仅 127.0.0.1 且 `/debug/license` 需 `FCXWEB_DEBUG_TOKEN`；系统配置密钥脱敏/只写不读且仅管理员可写；前端移除 MD5 密码提交与本地凭据/令牌存储，清理第三方明文商店默认地址。
- **Store 双后台与多租户隔离**：Store 后端拆分为用户后台 `/store/v1/*`（`requireUser`）与管理员后台 `/store-admin/v1/*`（`requireAdmin` 要求 `is_admin && is_admin_session`），新增服务端 Cookie 会话（随机令牌仅存 SHA-256）、CSRF/Origin 校验、首次初始化 `/setup`（`STORE_SETUP_TOKEN`，无默认管理员/欢迎码）、注册默认关闭与 `store_settings`、账号管理（自锁/最后管理员保护）、审计日志与管理员跨用户 OEM/授权码管理。每用户独立 OEM 配置与授权码；`license.lic` 固定写入 `${STORE_DATA_DIR}/static/company/license.lic` 并提供 `/static/company/license.lic`，旧扁平接口返回 410/下线。Store 前端拆分为用户后台、管理员后台与初始化模块；`must_change_password` 强制改密与路由守卫对齐。
- **验证**：新增/更新 `packages/license`、FcxWeb 认证/RBAC/项目隔离与 Store 服务测试；`scripts/verify.sh` 改为临时目录 + 强密钥 + `/setup` → Cookie/CSRF → 双后台 → 授权码/`.lic` 端到端冒烟；`scripts/dev.mjs` 自动生成/持久化开发 `JWT_KEY` 与随机 Store 管理员口令。

## 2027-01-01：Monorepo 重组、主项目授权重构与 FcxWeb-Store 新建

### 1. 工作区与目录迁移

- `frontend/` → `FcxWeb/frontend/`，`backend/` → `FcxWeb/backend/`。
- 原 `frontend/node_modules` 提升至工作区根 `node_modules/`，根 `bun.lock` 统一承载两个前端依赖；根 `package.json` 配置 Bun workspaces：
  - `FcxWeb/frontend`（主项目 Vue 3 + TS 7.1.2 + Vite 8 + Ant Design Vue 4）
  - `FcxWeb-Store/frontend`（授权商店 Vue 3 + TS + Vite 8 + Pinia + Ant Design Vue 4）
- 构建产物统一写入根 `dist/`：
  - `dist/FcxWeb/frontend/`、`dist/FcxWeb/backend/<platform>/`
  - `dist/FcxWeb-Store/frontend/`、`dist/FcxWeb-Store/backend/<platform>/`
  - 清理旧 `dist/frontend`、`dist/backend`。
- Vite 输出路径更新为 `../../../dist/FcxWeb/frontend` 与 `../../../dist/FcxWeb-Store/frontend`；开发端口分别为 8082 / 5567，代理分别指向 8081 / 5566。

### 2. 共享授权协议包 `packages/license`

按原 `FcxServer/FcxWebServer` 反汇编与真实样本还原并集中维护协议：

- `active.dat` / `AuthCode`：256 字符 Hex（128 字节）→ SM4-CBC/PKCS7(JSON)，Key `eJ#fw@8ezaayeC#b`，IV `rewf*kNT2jh^5Gx8`；JSON 字段 `ISMProtectedID/CreateDate/IsBatch/AuthorizationDays/IsAuthLimit`。
- `license.lic`：`Base64(AES-128-ECB/PKCS7(JSON))`，Key `abcdsxyzhkj12345`；包含 `AuthSecretContent/AuthSecretKey/AuthCode` 与 OEM 品牌字段。
- 机器码：稳定机器标识（`FCXWEB_MACHINE_ID` → `/host/etc/machine-id` → `/etc/machine-id` → 数据目录持久化 `data/auth/machine-id` → IOPlatformUUID/主机名）→ `HMAC-SHA256(key=machineID, msg=FcxWeb)` → `MD5Upper(...)[8:24]`。
- 单元测试覆盖真实 `active.dat` 样本（`B2C451737492755E`、`910A58D4D5B86BDD`）、SM4/AES 往返、授权期限/机器码不匹配/批量授权/OEM 校验与机器码确定性。

### 3. 主项目授权体系接入

- 重写 `FcxWeb/backend/internal/license/manager.go`：加载/缓存 `data/auth/active.dat` 与唯一的 `static/company/license.lic`，文件变化自动刷新；支持 `FCXWEB_DATA_DIR` 与 `FCXWEB_LICENSE_SERVER_URL` 在线同步 OEM 授权。
- 新增 `dispatch/handlers/license.go` 完整实现 `/GetPhysicalIDCheck`、`/WitePhysicalID`、`/GetAuthLicenseInfo`、`/AuthUpload`；`auth_license.go` 实现 `/checkLicense`、`/saveLicense`。
- 业务控制器 `GetSystemParams` / `GetSystemParamsList` 改为动态读取授权状态；新增授权门禁中间件 `routers/license_gate.go`（未授权仅放行登录/授权/静态/SPA/健康检查）。
- 前端新增 `src/api/services/LicenseApi.ts` 与 `views/auth/` 授权页改造；`router/index.ts` 增加授权守卫；`Login.vue`、`DashboardLogic.ts`、`SystemAuth.vue` 展示真实机器码/剩余时间/OEM 信息，支持 multipart 上传 `.lic`。

### 4. 新建 FcxWeb-Store

- 后端：Go 1.27.5 + Beego v2 + GORM/SQLite，端口 5566，数据目录 `STORE_DATA_DIR`（容器 `/data`），首启种子管理员 `sfairy / fcx6041246`。
- 接口兼容演示站：`/login`、`/register`、`/GetUserInfo`、`/GetSystemAuthCode`、`/AddSystemAuthCode`、`/EditSystemAuthCode`、`/DeleteSystemAuthCode`、`/GetCompanyLicense`、`/SaveCompanyLicense`、`/UploadCompanyLicense`、`/static/company/license.lic`、`/healthz` 与 SPA 托管。
- 前端：`/login`、`/register`、`/AuthCode`（授权码列表/新增/编辑/复制/下载）、`/Profile`（OEM 品牌配置与 `.lic` 上传/下载）。
- 商店生成授权码直接复用 `packages/license.EncryptActiveCode`，`license.lic` 使用共享 AES 格式，与主项目协议一致。

### 5. 统一构建与多目标部署

- `scripts/build.sh` 重写为统一入口，支持 `--skip-frontend`、`--skip-backend`、`--host`、`--docker`、`--with-runtime`，产出根 `dist/FcxWeb` 与 `dist/FcxWeb-Store`；`--docker` 通过 `Dockerfile` 的 `backend-export` 产出 `linux-amd64` 后端并刷新 `conf/integrity.json`。
- 根 `Dockerfile` 重写为多目标：`frontend-build`（可选）、`backend-build`、`backend-export`、`app`、`store`，固定 Go 1.27.5 / Bun 1.5.0 / Node 26 / Debian bookworm-slim 与 `linux/amd64`。
- `docker-compose.yml` 部署 `fcxweb-store`（5566）+ `fcxweb`（8081），`docker-compose.app.yml` 为客户端单应用部署（默认商店 `http://auth.ismctl.cn:5566`）；对齐 HomeOS-3D 的固定 hostname、只读宿主 machine-id/DMI 挂载、命名卷、固定子网、资源/日志上限与健康检查。
- `scripts/verify.sh` 更新到新路径并执行 Store → FcxWeb 端到端授权/OEM 冒烟。

## 基线（重构前，分支 `refactor/vue3-ts7-go127`）

- 分支起点：`main` @ `f14baf5`
- 工具链：Go 1.27.5（darwin/arm64）、Node 26.15.1、Bun 1.5.0
- 前端基线：
  - 旧工程检查脚本：check-pages（138 路由）、check-quality（errorCount=0）、check-api-layer（apiServices=36 / storeModules=5 / axiosFiles=2）均通过
  - 旧工程 `type-check`（TS 4.9）：通过
  - 规模：169 个 SFC / 61,666 行，129 个 TS / 46,147 行，131 个 CSS / 30,524 行
  - 旧技术栈：Vue 2.7.16 + Vue CLI 4.5.19 + TypeScript 4.9.5 + Vuex 3.6.2 + Vue Router 3.5.4 + vue-i18n 8.28.2 + ant-design-vue 1.7.8
- 后端基线：
  - 旧 Gates 测试（`go test ./gates`）：ok（0.870s）
  - 规模：627 个 Go 文件 / 119,553 行，109 个包目录；module `FcxWeb`，go 1.26.0
  - 直接依赖含 beego v2.1.0、gorm v1.25.12、sonic v1.15.2 等 41 项

## 迁移决策

- **解除逆向对等约束（function_only）**：不再保留 PascalCase 文件门禁、ELF/模板 AST/CSS 对拍与旧 integrity 对拍门禁，以新架构 + 构建/冒烟验收为准。
- **前端技术栈**：Bun 1.5.0 + Vite 8.4.6 + Vue 3.5.49 + Vue Router 4.6.5 + Pinia 4.1.1 + vue-i18n 11.7.3 + ant-design-vue 4.2.6 + @ant-design/icons-vue 7.0.1 + dayjs + TypeScript 7.1.2。
- **TS 7.1.2 方式（ts7_only）**：TS 7.1.2 为原生 Go 编译器，无旧 Compiler API；`@volar/typescript` peer 为 `<7`，不使用 vue-tsc。`tsc --noEmit -p tsconfig.json` 严格检查全部 `.ts/.d.ts`；`.vue` 由 Vite 构建保障。
- **SFC 深度（full_composition）**：全部 174 个 SFC（含新增通用组件）迁 `<script setup lang="ts">`（Composition API）；移除 `this: any`、`defineLooseComponent`、`@babel/runtime`、`regenerator-runtime`、`require()` 与反编译包裹痕迹。
- **后端（go_and_all_deps + standard_layout_rename_module）**：Go 1.27.5；全部直接依赖升到最新兼容版；标准布局 `cmd/` + `internal/`，module 改 `fcxweb/backend`，包/目录/Go 文件名小写蛇形，修 `gb28281`→`gb28181` 等拼写，拆分巨型文件。
- **对外契约保持**：138 条前端路由 path/name/meta、545 条后端路由、`/static` 与 `/login` `/routes` 代理、`conf/integrity.json` 校验语义、`dist/backend` 部署布局与工作目录相对路径（`conf/`、`data/`）。

## 阶段进展

- 阶段 0（基线锁定）：已创建分支并记录基线。
- 阶段 1（根归档）：清理旧工具/契约/分析/对拍/旧门禁与 `public/static/css`、`public/static/js` 旧编译产物和生成残留；重写 `.gitignore`。
- 阶段 2（后端依赖升级）：`backend/go.mod` 升级到 `go 1.27.5`、module `fcxweb/backend`，直接依赖更新（beego v2.3.10、gorm v1.31.2、sonic v1.16.0、ClickHouse v2.53.0、paho.mqtt v1.5.2、gopsutil v3.24.5 等）并修复 API 变化。
- 阶段 3（后端布局与质量）：完成 `cmd/fcxwebserver`、`internal/*` 标准布局与小写蛇形命名；`migrations/` 归档为 schema 参考；`action_dispatcher.go` 已按领域拆出 automation/display_media/runtime_menu/system；删除重复入口与死代码。
- 阶段 4（前端工程化）：Bun 1.5.0 + `bun.lock` 替代旧锁文件；新增 `vite.config.ts`、`index.html`、`tsconfig.json`；Pinia stores + `vuex-compat.ts` 兼容桥接；`api/client.ts` 统一 axios 出口；i18n/feedback/eventBus/日期 dayjs 适配/Univer ESM 化/React DOM shim 完成。
- 阶段 5（SFC 与样式）：174 个 SFC 全部迁至 `<script setup lang="ts">` 语法并外置样式、迁移 antd v4 选择器与 Vue 3 transition 类名；但**仅完成外层 `<script setup>` 与运行时兼容壳迁移**，未完成函数体内反编译 async 状态机与 `__vm` 代理代码的语义重写（详见「遗留项复核」）；修复运行期 ECharts 实例 / i18n `$te` / 项目 store 别名 / `TextareaWithCount` / 历史报表和冗余设置等问题。
- 阶段 6（脚本与验收）：根 `scripts/{build.sh,verify.sh,gen_integrity.py,sync_native_assets.sh,verify_linux_cgo.sh}` 完成；前端脚本 TS 化。
- 阶段 7（文档与验收）：完成 README、architecture、migration 文档；执行验收命令并修复至通过。

## 破坏性变化与处理

### 1. Vue 2 → Vue 3 / Composition API

- 生命周期：`beforeDestroy` → `onBeforeUnmount`，`destroyed` → `onUnmounted`；`v-on.native` 移除。
- 响应式：`$set/$delete` 移除，直接赋值/`delete`；`filters` 改为 computed/method。
- 路由：`*` 改为 `/:pathMatch(.*)*`；`<router-view>` transition 改为 Vue 3 插槽写法。
- 事件总线：保留 `eventBus` 兼容对象（`on/off/emit`），逐步使用 `useEventBus`。
- Vuex → Pinia：5 个模块改为 `defineStore`；兼容层保证旧页面中 `__vm.$store.state/...` 与 `dispatch/commit` 语义继续可用。
- 指令：补齐权限（`v-auth`/`v-permission`）、`fullscreen`、`dragModal` 的 Vue 3 实现。

### 2. TypeScript 4.9 → 7.1.2

- 严格模式：`strict`、`noImplicitAny`、`strictNullChecks`、`noUnusedLocals` 等开启。
- 清除 `any` 兜底、`this: any`、`defineLooseComponent`；用 `src/types/dynamic.ts`（`DynamicValue`/`DynamicRecord`）与具体接口替代。
- 不使用 Volar/vue-tsc；SFC 模板类型由 Vite 构建覆盖（见已知限制）。

### 3. Vite / Vue CLI / Bun

- 删除 `vue.config.js`、`babel.config.js`、旧锁文件与旧检查脚本；`public/index.html` 上移至 `frontend/index.html`。
- Vite alias：`@` → `src`；`react-dom/client` → `reactDomClientShim.ts`（Univer/amis 兼容 ESM，无 `require()`）。
- 脚本统一 `bun run` / `bunx`；TS 脚本由 Bun 原生执行；`trustedDependencies` 显式放行 `esbuild`、`vue-demi`。
- 构建输出 `../dist/frontend`，`emptyOutDir: true`，手动分包 `vue/antd/charts/three/flow/spreadsheet`。

### 4. Go 1.26 → 1.27.5 与标准布局

- `FcxWeb` → `fcxweb/backend`；`backend/src` 移除，改为 `backend/cmd` + `backend/internal`。
- 包与目录全部小写；`protocol/gb28281*` → `gb28181*` 等拼写修正；Go 文件改为 snake_case（保留构建标签后缀）。
- 巨型文件按领域拆分。
- `backend/sys_script/demo.go` 改为 `demo.goscript` 源文件，构建装配时复制为 `dist/backend/sys_script/demo.go`，避免 `gofmt` 误解析脚本语法。
- `CGO_ENABLED=1` 为默认构建约束；`native` 保留 `!linux || !cgo` stub 与 `linux && cgo` 实现。
- 运行期与完整性：`gen_integrity.py` 以 `dist/backend` 为根覆盖 `static/**` 与 `assets/**`，同步写回 `backend/conf/integrity.json`。

## antd v1 → v4 迁移对照表

| 旧写法（antd v1 / Vue 2） | 新写法（antd v4 / Vue 3） |
| --- | --- |
| `a-input/a-select/a-input-number/a-textarea` 的 `v-model` | `v-model:value` |
| `a-switch/a-checkbox/a-radio` 的 `v-model` | `v-model:checked` |
| `a-tabs` `v-model` | `v-model:activeKey` |
| `a-tree` `v-model` | `v-model:selectedKeys` / `v-model:checkedKeys` |
| `a-layout-sider` `v-model` | `v-model:collapsed` |
| `a-modal` / `a-drawer` 的 `visible` | `open`（配合 `v-model:open`） |
| `bodyStyle` / `maskStyle` | `styles`（或组件对应 `styles` 属性） |
| `dropdownClassName` | `popupClassName` |
| `getCalendarContainer` | `getPopupContainer` |
| `a-form` 的 `:form` + `this.$form.createForm` | `useAntdForm` / `createLegacyForm` + `formRef`，`a-form` 移除 `:form` |
| `v-decorator` 规则 | `a-form-item` 的 `:name` + `:rules` + 控件 `v-model:value/checked` |
| `a-icon type="x"` | `@ant-design/icons-vue` 图标组件 / `AppIcon` 映射 |
| `slot="x"` | `#x` / `v-slot:x` |
| `a-table` 自定义列/插槽 | 保持 v4 插槽方案并逐页校验 |
| Vue 2 transition `-enter` / `-leave` | `-enter-from` / `-leave-from` / `-leave-to` |
| antd v1 选择器 `.ant-select-dropdown-menu` / `.ant-calendar-*` / `.ant-time-picker` / `.ant-select-selection` | 映射为 antd v4 的 `.ant-select-dropdown` / `.ant-picker-*` / `.ant-select-selector` |
| Vue 2 `[data-v-xxxx]` 内联 scoped 选择器 | 移除属性选择器，统一外置样式（无 `scoped` 编译属性） |

## dayjs 日期适配说明

- antd v4 的 `a-date-picker`、`a-range-picker`、`a-month-picker`、`a-week-picker` 的 `value` / `defaultValue` / `showTime.defaultValue` 只接受 dayjs 对象；旧工程传入 moment 对象或字符串。
- 引入显式依赖 `dayjs` 并加载 `dayjs/locale/zh-cn`、`dayjs/locale/en`；`App.vue` 监听 i18n locale 同步 `dayjs.locale`。
- 新增 `src/utils/date/dayjsCompat.ts`：提供字符串/moment ↔ dayjs 的边界转换与格式化适配，并在日期组件 `:value/:defaultValue` 和 `@change` 回调边界使用；空值与清空行为保持原语义。
- 工具层 `moment` / `moment-timezone` 仍在格式化与日期范围逻辑中使用，已与新日期组件边界隔离；后续可按需统一迁移到 dayjs。
- 表单密集页的日期回显/清空行为建议在后续迭代中重点验证。

## 已知限制

- **无 vue-tsc SFC 级类型检查**：TS 7.1.2 与 Volar 不兼容，`tsc --noEmit` 仅覆盖 `.ts/.d.ts`；`.vue` 由 Vite 编译验证，模板类型错误依赖构建发现。
- **Vite 开发代理**：`vite.config.ts` 已改为全量分流代理（Vite 模块 / `public` 静态文件 / SPA 导航交给 Vite，其余 API 与 WebSocket 全部转发到 127.0.0.1:8081 / 5566），可通过 `bun run dev` 一条命令同时启动两个项目的开发模式；Vite dev 不再受接口白名单限制。
- **动态路由菜单与历史兼容桥接**：166/174 个 SFC 仍通过 `__vm` 兼容代理、148 个 SFC 含 `componentInstance*`、171 个文件仍引用 `$refs`；`src/utils/common/async-state.ts` 是 742 行 vendored regenerator 运行时（`@ts-nocheck`），72 个 SFC 仍走 `getAsyncRuntime/runAsync` 状态机。新功能必须直接使用 Pinia store 与 Composition API，历史代码需在后续迭代逐页重写。
- **ECharts 实例响应式**：Chart 实例需使用 `shallowRef` 或 `markRaw` 保存，避免 Vue 3 深层代理导致内部状态异常。
- **原生运行时资产**：`vendorBin`、`yolomodels` 依赖本地只读 `原项目/` 素材，通过 `scripts/sync_native_assets.sh` 同步；仓库不提交这些二进制资产。
- **`demo.goscript`**：部署目录中的 `sys_script/demo.go` 由构建脚本从 `demo.goscript` 生成；修改示例脚本时请改 `.goscript` 源文件。
- **未执行的环境级检查**：`scripts/verify_linux_cgo.sh` 依赖 Linux/Docker 与 Linux Go 工具链，本次 macOS 环境未实际执行；`docs/api/` 接口文档目录尚未建立。
- **前端开发依赖版本与计划差异**：实际锁定 `@types/node@24.19.5`、`sass@1.109.0`；`@vitejs/plugin-vue` 解析为 `6.1.2`。如必须严格对齐计划版本，需要确认 registry 可用版本后升级并复跑构建。

## 遗留项复核（2027-01-01）

本次复核确认以下问题/遗漏仍未解决，已在 `architecture.md` 与本节如实记录：

1. **SFC 反编译残留（高优先级）**：虽然全部 SFC 已改为 `<script setup lang="ts">`，但函数体仍是 Babel/反编译风格：`__vm`（166 文件）、`componentInstance*`（148 文件）、`__getPath`（166 文件）、`$refs`（171 文件）；`src/utils/common/async-state.ts` 为重命名的 regenerator 运行时且带 `// @ts-nocheck`，`getAsyncRuntime` / `runAsync` 仍出现在 72 个 SFC。这与「清除反编译包裹痕迹」的计划目标存在实质差距。
2. **巨型文件未按计划拆分（中优先级）**：
   - 前端：`FlowManager.vue` 3,618 行、`CustomReportDesigner.vue` 2,924 行、`Maintenance.vue` 1,418 行、`DataRecipe.vue` 1,395 行、`ModbusRegister.vue` 1,211 行等，尚未拆为子组件 + composables。
   - 后端：`internal/models/history_models.go` 1,561 行、`internal/controllers/action_dispatcher.go` 1,525 行、`internal/protocol/videoserver/config.go` 1,239 行、`internal/controllers/ai_config.go` 1,229 行、`internal/task/historydata/deal_with_history_data.go` 1,134 行等仍为千行文件。
3. **目录/composable 目标未全部落地（中优先级）**：`composables/` 仅有 `useEventBus`、`useFeedback`、`useForm`、`useI18nLocale`、`usePopupContainer`；缺少计划中的 `useAuth`、`usePermission`、`useCrudTable`、`usePagedList`、`useModal`、`useFormState`、`useDateRange`、`useChart`、`useVisionDetector`。`utils/modules/` 仍有 34 个历史文件未迁入目标子目录。
4. **后端遗留噪声（低优先级）**：部分 Go 注释仍保留 `FcxWeb` 二进制来源表述；`routes_table.go` 等文件头注释中的历史逆向路径仅作溯源说明，不再作为构建依赖。
5. **已确认保持项的核验**：后端 `routes_table.go` 为 545 条路由；前端 router 定义 179 条 path 记录，`UiRoutes.json` 138 条业务路径均可被匹配；Go 文件名全部 snake_case，`gofmt`/`go vet` 与前端类型检查/构建需在复核后复跑确认。

## 验证结果（重构后）

- 前端：
  - `bun run type-check`：0 error
  - `bun run build`：通过
- 后端：
  - `gofmt -l .`：无输出
  - `CGO_ENABLED=1 go build ./...`：通过
  - `CGO_ENABLED=1 go vet ./...`：通过
- 全链路：`./scripts/build.sh` 与 `./scripts/verify.sh` 通过（含 `dist/backend` 独立启动冒烟 `/login`）。
