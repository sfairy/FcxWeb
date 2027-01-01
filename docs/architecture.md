# FcxWeb 架构说明

## 总体架构

```mermaid
flowchart LR
  subgraph FE[frontend]
    Main[main.ts] --> Plugins[plugins: antd / i18n / pinia / directives]
    Plugins --> Router[router: 138 业务路径 + 公共/兜底路由]
    Router --> Layouts[layouts: BasicLayout / BlankLayout]
    Layouts --> Views["views + components（`<script setup lang="ts">`）"]
    Views --> Stores[Pinia stores]
    Views --> Features[features / composables / utils]
    Features --> Api[api/client.ts + api/services/*]
  end
  subgraph BE[backend]
    Cmd["cmd/ismserver"] --> App[internal/app]
    App --> Routers[internal/routers]
    Routers --> Controllers[internal/controllers]
    Controllers --> Service[internal/service]
    Service --> Repo[internal/repository]
    Repo --> Models[internal/models]
    App --> Tasks[internal/task + internal/protocol]
  end
  Api -->|HTTP| Routers
  Dist["dist/backend 静态托管 + integrity"] --> App
```

## 前端分层与规范

### 入口与插件（`src/main.ts`、`src/plugins/`）

- `main.ts` 创建 Vue 应用，依次装配 Pinia、vue-i18n、Ant Design Vue、全局指令，注册全局组件（`AppIcon`、`ChartPanel`、`VideoPlayer`、`LuckysheetPanel`、`ThreeViewer`），并挂载到 `#app`。
- 兼容期全局属性：`$t`、`$te`、`$i18n`、`$EventBus`、`$message`、`$notification`、`$confirm`、`$form`、`$nextTick`。
- `App.vue` 通过 `<a-config-provider>` 注入 antd 中英文 locale 与主题 token（主色 `#1890ff`、圆角 4、字号 14），并监听 locale 同步 `dayjs.locale`。
- `src/plugins/antd.ts` 全量注册常用 antd v4 组件（`a-*` / `AMessage` 等）。
- `src/plugins/i18n.ts` 仅负责安装 `i18n` 实例；`src/locales/index.ts` 保留 `localStorage['ism-locale']` 读写，提供 `getLocale/setLocale/translate` 与兼容对象（含 `te`）。
- `src/composables/useI18nLocale.ts` 暴露 `t`、`te`、`locale`、`getLocale`、`setLocale`，供 SFC 使用。

### 路由与菜单（`src/router/`）

- `router/routes/index.ts` 导出类型化 `RouteRecordRaw[]`，保持 138 条业务路由的 `path/name/meta` 与公共路由（`/login`、`/license`、`/403`、`/404`、`/root` 重定向等）。
- `router/index.ts` 创建 `createWebHistory()` 路由，使用 `/:pathMatch(.*)*` 兜底到 `/404`；全局守卫负责 token 校验、重定向与页面标题。
- `src/config/UiRoutes.json`、`MenuConfig.json`、`OptMenuConfig.json`、`UserMenuConfig.json`、`MenuTitles.json` 驱动菜单树、面包屑与标题；`src/components/MenuTree.vue` 渲染递归菜单。
- `BasicLayout.vue` 承载侧边栏、头部面包屑、项目切换、全屏、用户下拉与内容区；内容区 `<router-view>` 由 Vue 3 `<transition>` 包裹。

### 状态管理（`src/stores/`）

- 使用 Pinia 定义 5 个 store：
  - `account`：用户信息、角色、权限、路由配置，持久化键 `ism-user`。
  - `user`：登录 token、用户信息、登录/登出/拉取信息，持久化键 `ism-token`、`ism-user`。
  - `permission`：菜单变体（`MenuConfig` / `OptMenuConfig` / `UserMenuConfig`）、菜单树与权限集合，持久化键 `ism-menu`。
  - `project`：项目列表与当前项目 UUID，持久化键 `ism-projects`、`ism-project`。
  - `setting`：系统名称、语言、主题、布局与站点参数，语言键 `ism-locale`。
- `vuex-compat.ts` 提供兼容桥接：`__vm.$store.state.setting/...`、`getters`、`dispatch`、`commit` 映射到 Pinia stores；`state.permission.loaded`、`project.projects -> list`、`project.currentProject -> uuid` 等别名兼容历史页面写法。

### API 层（`src/api/`）

- `api/client.ts` 是全仓库唯一允许引入 `axios` 的文件：统一 baseURL、超时、请求/响应拦截、Cookie `Authorization` / `ProjectUuid` / `ShareAppToken` 与 `localStorage['ism-token']` 桥接、错误消息语义。
- `api/services/*.ts` 按业务域封装 36 个 service，全部通过泛型 `request<T>` 调用。
- `api/Index.ts`、`api/User.ts` 保留对外导出兼容。

### 领域模块与工具（`src/features/`、`src/composables/`、`src/utils/`）

- `features/{ai,device,ops,reporting}`：纯 TS 领域逻辑（流程 DSL/图/调试、配方、报表运行时、AI 辅助等）。
- `composables/`：当前实际提供 `useEventBus`、`useFeedback`、`useForm`（含 `useAntdForm` / `createLegacyForm`）、`useI18nLocale`、`usePopupContainer`。迁移计划中的 `useAuth`、`usePermission`、`useCrudTable`、`usePagedList`、`useModal`、`useFormState`、`useDateRange`、`useChart`、`useVisionDetector` 尚未独立抽离，页面仍主要经由 `__vm` / Pinia 兼容桥访问。
- `utils/`：已拆出 `date/dayjsCompat.ts`、`common/{async-runner,async-state,collection}.ts`；历史 `utils/modules/`（34 个文件）仍保留，尚未按 `date`、`export`、`report`、`chart`、`media`、`common` 目标目录完成迁移；另有 `reactDomClientShim.ts`。

### 组件与页面规范

- 所有 `.vue` SFC 必须使用 `<script setup lang="ts">`，模板内使用 antd v4 组件（`v-model:value` / `v-model:checked` / `v-model:open` 等）。
- 视图样式统一外置到 `src/styles/views/<domain>/<View>.css` 并通过 `<style src="@/styles/views/...">` 引用；全局重置与 antd 覆写在 `src/styles/index.scss`、`src/styles/app.css`。
- `src/directives/`：权限指令（`v-auth` / `v-permission`）、`fullscreen`、`dragModal`。
- `src/types/`：`dynamic.ts` 等公共类型；禁止使用 `any` 作为兜底类型。
- 国际化：`src/locales/Zh.ts` 与 `En.ts` 为纯 JSON 兼容对象，键集合必须完全一致，由 `scripts/check-architecture.ts` 校验。
- 架构门禁 `frontend/scripts/check-architecture.ts` 检查：SFC `<script setup lang="ts">`、无 `any`/反编译 helper/旧 babel/regenerator、axios 仅限 `api/client.ts`、无 Vue 2 API、路由视图存在且 ≥138 条、`UiRoutes.json` 无旧逆向审计元数据、i18n key 一致、样式无旧 Vue 2 scoped/transition 与 antd v1 选择器。
- **门禁盲区**：当前门禁不拦截 `__vm` / `componentInstance*` / `$refs` 兼容代理、`getAsyncRuntime` / `runAsync`、`@ts-nocheck`、超大 SFC 或未拆出的历史 `utils/modules/`；相关遗留项见 [migration.md](migration.md) 的「遗留项复核」。

### 前端测试结构

- `frontend/tests/unit/`（Vitest + jsdom）：日期工具与 dayjs 适配、SM4、公式引擎、报表绑定/流程 DSL、Pinia stores 与 API client。
- `frontend/tests/routes.spec.ts`（Playwright）：遍历 `UiRoutes.json` 的 138 条菜单路径 + `/login`、`/license`、`/403`、`/404`，mock API，断言无 pageerror/console.error、页面非空、无裸 i18n key、样式已加载；**未覆盖** 34 条隐藏/参数化基础路由（如 `/DisPlayEditor`、`/FlowDesigner`、`/Project`、`/Maintenance*`、`/ShareApp/:uid/:token` 等），也未做登录、表单 CRUD、日期组件、报表设计器、流程设计器、视频/3D 等交互用例。
- `frontend/tests/visual.spec.ts`（Playwright）：核心页（dashboard、OPCUA/Modbus 模型、OpcuaNodeid、FlowManager）的计算样式断言 + 快照基线。
- `frontend/tests/static-server.ts`：以 Bun 原生运行静态服务器，托管 `../dist/frontend` 并支持 SPA fallback（供 Playwright `webServer` 使用）。

## 后端分层与包职责

### 入口

- `backend/cmd/ismserver/main.go`：唯一服务入口，调用 `internal/app` 启动 Beego 应用、任务与协议服务。
- `backend/cmd/auditscan/main.go`：审计扫描工具入口。

### `backend/internal/`

| 目录 | 职责 |
| --- | --- |
| `app/` | 应用生命周期、配置加载、路由注册、视图/静态目录解析、任务启动与优雅退出 |
| `config/` | 配置结构、ini/环境读取与默认值 |
| `controllers/` | HTTP 控制器与动作分发（兼容旧 `ActionDispatcher` 路由；`action_dispatcher.go` 已拆出 automation/display_media/runtime_menu/system 文件，但主文件仍有约 1,525 行） |
| `routers/` | Beego 路由表与命名空间注册（保持 545 条后端路由，`routes_table.go` 由原路由表生成） |
| `models/` | GORM 模型与数据结构；`history_models.go`、`protocol_models_*.go`、`crud_extra.go` 等仍为千行级文件，尚未完成按领域细拆 |
| `repository/` | 数据访问层（GORM/历史库查询封装） |
| `service/` | 业务服务层（系统、设备、报表、维护等） |
| `middleware/` | HTTP 中间件（鉴权、CORS、日志等） |
| `global/` | 全局状态与共享上下文 |
| `license/` | 授权校验 |
| `runstate/` | 运行时状态快照 |
| `redundancy/` | 主备冗余与切换 |
| `native/` | cgo 原生桥接（`csrc/` 保持 `${SRCDIR}/csrc` 相对路径）；`!linux \|\| !cgo` stub 与 `linux && cgo` 实现通过构建标签区分 |
| `protocol/` | 协议与采集：`modbus`、`opcua`、`s7`、`snmp`、`iec104`、`iec61850`、`hj212`、`bacnet`、`dlt645`、`cjt188`、`comli`、`dnp3`、`ethernetip`、`fins`、`sl651`、`mqtt`、`mqttbroken`、`gb28181client/server`、`datainterface`、`transcode`、`videoanalysis`、`videoserver`、`websocket`、`lifecycle`、`systemdata` 等，目录/包名全部小写 |
| `task/` | 任务与调度：`alarm`、`customreport`、`dealwithcustomdata`、`historydata`、`ismscript`、`lifecycle`、`maintenance`、`realdata`、`recipeschedule`、`staticdata`、`syncdata`、`systemconfigfile`、`taskplan`、`triggeralarm` |
| `reporting/` | 报表运行时：`application`、`data`、`external`、`partition`、`runtime`、`store` |
| `recipe/` | 配方定义与内嵌 `openapi.json` |
| `flow/` | 流程管理与设备写入 |
| `security/` | 安全与设备证书（`devicecert`） |
| `utils/` | 通用工具：`errmsg`、`frontendintegrity`、`ismtime`、`panicdump`、`runtimeevent`、`sse` 等 |
| `tests/` | 行为测试与风格检查：运行时路由/协议/数据探针、包名与文件名小写检查、无 `Templete/Protocal` 拼写 |

### 命名与代码约束

- Go 文件名全部 snake_case，构建标签后缀使用 `_linux.go`、`_windows.go`、`_darwin.go`、`_unix.go`、`_stub.go` 等；包名与目录名全小写。
- 对外接口、JSON/gorm/form tag、路由路径与动作名保持兼容，不随内部重命名改变。
- `gofmt -l .` 必须为空；`CGO_ENABLED=1 go build ./... && go vet ./... && go test ./...` 必须通过。
- `internal/tests/style_test.go` 等轻量风格测试辅助防止 PascalCase 文件与旧拼写回归。
- 部分 Go 包注释仍保留 `ISMServer` 二进制来源说明（作为逆向依据溯源，不参与构建）；`analysis/` 路径引用已在本次复核中统一改为 `legacy/analysis/`，`contracts/routes.json` 改为 `legacy/contracts/routes.json`。`go test ./internal/tests` 会在测试包工作目录生成被 `.gitignore` 忽略的 `logs/ism.log`。

## 构建、静态托管与完整性校验

1. `scripts/build.sh`：
   - `frontend`：`bun install --frozen-lockfile` + `bun run build` → `dist/frontend/{index.html,assets,static}`。
   - `backend`：`CGO_ENABLED=1 go build -o dist/backend/ismserver ./cmd/ismserver`。
   - 装配 `dist/backend/{conf,data,views,sys_script,vendorBin,yolomodels}`，复制 `dist/frontend/{index.html -> views/index.html, static, assets}`，并处理 `sys_script/demo.goscript`（源文件避免被 `gofmt` 误解析，部署时同时复制为 `demo.go` 以兼容脚本加载）。
   - 调用 `python3 scripts/gen_integrity.py dist/backend dist/backend/conf/integrity.json`，并同步到 `backend/conf/integrity.json`。
2. `scripts/verify.sh` 在临时目录启动 `dist/backend/ismserver`，校验 `http://127.0.0.1:8081/login` 返回前端入口页且包含 `<div id="app">`。
3. `scripts/sync_native_assets.sh` 从本地只读 `原项目/` 同步 `vendorBin` 与 `yolomodels` 并生成 sha256 清单；`scripts/verify_linux_cgo.sh` 在 Linux 或 Docker 环境中执行 `CGO_ENABLED=1` 构建与协议探针测试。
4. `legacy/` 仅作只读归档保存旧逆向工具、契约、分析与对拍基线，不参与构建、运行时或新门禁；`原项目/` 仅本地只读参考，不纳入版本控制。
