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
    Cmd["cmd/fcxwebserver"] --> App[internal/app]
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
- `src/plugins/i18n.ts` 仅负责安装 `i18n` 实例；`src/locales/index.ts` 保留 `localStorage['fcxweb-locale']` 读写，提供 `getLocale/setLocale/translate` 与兼容对象（含 `te`）。
- `src/composables/useI18nLocale.ts` 暴露 `t`、`te`、`locale`、`getLocale`、`setLocale`，供 SFC 使用。

### 路由与菜单（`src/router/`）

- `router/routes/index.ts` 导出类型化 `RouteRecordRaw[]`，保持 138 条业务路由的 `path/name/meta` 与公共路由（`/login`、`/license`、`/403`、`/404`、`/root` 重定向等）。
- `router/index.ts` 创建 `createWebHistory()` 路由，使用 `/:pathMatch(.*)*` 兜底到 `/404`；全局守卫负责 token 校验、重定向与页面标题。
- `src/config/UiRoutes.json`、`MenuConfig.json`、`OptMenuConfig.json`、`UserMenuConfig.json`、`MenuTitles.json` 驱动菜单树、面包屑与标题；`src/components/MenuTree.vue` 渲染递归菜单。
- `BasicLayout.vue` 承载侧边栏、头部面包屑、项目切换、全屏、用户下拉与内容区；内容区 `<router-view>` 由 Vue 3 `<transition>` 包裹。

### 状态管理（`src/stores/`）

- 使用 Pinia 定义 5 个 store：
  - `account`：用户信息、角色、权限、路由配置，持久化键 `fcxweb-user`。
  - `user`：登录 token、用户信息、登录/登出/拉取信息，持久化键 `fcxweb-token`、`fcxweb-user`。
  - `permission`：菜单变体（`MenuConfig` / `OptMenuConfig` / `UserMenuConfig`）、菜单树与权限集合，持久化键 `fcxweb-menu`。
  - `project`：项目列表与当前项目 UUID，持久化键 `fcxweb-projects`、`fcxweb-project`。
  - `setting`：系统名称、语言、主题、布局与站点参数，语言键 `fcxweb-locale`。
- `vuex-compat.ts` 提供兼容桥接：`__vm.$store.state.setting/...`、`getters`、`dispatch`、`commit` 映射到 Pinia stores；`state.permission.loaded`、`project.projects -> list`、`project.currentProject -> uuid` 等别名兼容历史页面写法。

### API 层（`src/api/`）

- `api/client.ts` 是全仓库唯一允许引入 `axios` 的文件：统一 baseURL、超时、请求/响应拦截、Cookie `Authorization` / `ProjectUuid` / `ShareAppToken` 与 `localStorage['fcxweb-token']` 桥接、错误消息语义。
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
- 国际化：`src/locales/Zh.ts` 与 `En.ts` 为纯 JSON 兼容对象，键集合必须保持一致。

## 后端分层与包职责

### 入口

- `backend/cmd/fcxwebserver/main.go`：唯一服务入口，调用 `internal/app` 启动 Beego 应用、任务与协议服务。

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
| `task/` | 任务与调度：`alarm`、`customreport`、`dealwithcustomdata`、`historydata`、`fcxwebscript`、`lifecycle`、`maintenance`、`realdata`、`recipeschedule`、`staticdata`、`syncdata`、`systemconfigfile`、`taskplan`、`triggeralarm` |
| `reporting/` | 报表运行时：`application`、`data`、`external`、`partition`、`runtime`、`store` |
| `recipe/` | 配方定义与内嵌 `openapi.json` |
| `flow/` | 流程管理与设备写入 |
| `security/` | 安全与设备证书（`devicecert`） |
| `utils/` | 通用工具：`errmsg`、`frontendintegrity`、`fcxwebtime`、`panicdump`、`runtimeevent`、`sse` 等 |

### 命名与代码约束

- Go 文件名全部 snake_case，构建标签后缀使用 `_linux.go`、`_windows.go`、`_darwin.go`、`_unix.go`、`_stub.go` 等；包名与目录名全小写。
- 对外接口、JSON/gorm/form tag、路由路径与动作名保持兼容，不随内部重命名改变。
- `gofmt -l .` 必须为空；`CGO_ENABLED=1 go build ./... && go vet ./...` 必须通过。
- 部分 Go 包注释仍保留 `FcxWeb` 二进制来源说明（作为历史溯源，不参与构建）。

## 构建、静态托管与完整性校验

1. `scripts/build.sh`：
   - `frontend`：`bun install --frozen-lockfile` + `bun run build` → `dist/frontend/{index.html,assets,static}`。
   - `backend`：`CGO_ENABLED=1 go build -o dist/backend/fcxwebserver ./cmd/fcxwebserver`。
   - 装配 `dist/backend/{conf,data,views,sys_script,vendorBin,yolomodels}`，复制 `dist/frontend/{index.html -> views/index.html, static, assets}`，并处理 `sys_script/demo.goscript`（源文件避免被 `gofmt` 误解析，部署时同时复制为 `demo.go` 以兼容脚本加载）。
   - 调用 `python3 scripts/gen_integrity.py dist/backend dist/backend/conf/integrity.json`，并同步到 `backend/conf/integrity.json`。
2. `scripts/verify.sh` 在临时目录启动 `dist/backend/fcxwebserver`，校验 `http://127.0.0.1:8081/login` 返回前端入口页且包含 `<div id="app">`。
3. `scripts/sync_native_assets.sh` 从本地只读 `原项目/` 同步 `vendorBin` 与 `yolomodels` 并生成 sha256 清单；`scripts/verify_linux_cgo.sh` 在 Linux 或 Docker 环境中执行 `CGO_ENABLED=1` 构建校验。
4. `原项目/` 仅本地只读参考，不纳入版本控制。


## 对齐后分层结构（2027-01-01）

### 前端

- 壳层拆分：`src/layouts/BasicLayout.vue` 组合 `layouts/components/{Sidebar,HeaderBar,SettingDrawer,AssistantWidget,FooterBar}.vue`，使用 Pinia（`permission` / `setting` / `user` / `project`）与纯 Vue 3 Composition API；壳层几何与演示一致（侧边栏 256px、header 50px、内容区 top 109px、白色 body、字号 14px、页脚与智能助手）。
- 菜单与路由：`src/config/MenuConfig.json` 与演示登录返回的 130 个节点逐项一致（含 `GB28281List` 国标视频）；`src/config/UiRoutes.json` 映射全部演示路由与参数路径；`src/config/RouteMeta.json` 保存图标/权限；`src/config/MenuTitles.json` 对齐演示中英文/中文标签。
- 视图分层：超过 1000 行的 14 个视图已将 setup 逻辑抽取到 `src/composables/legacy/**/*Logic.ts`，所有视图保持在 1000 行以内。
- API 出口：所有视图请求经 `src/api/services/ViewApi.ts` 等类型化 service 转发，唯一 axios 实例仍为 `src/api/client.ts`。
- 旧兼容层已移除：删除 `stores/vuex-compat.ts`，由 Pinia 驱动的 `composables/usePiniaCompat.ts` 承接旧 store 兼容调用；代码中不再存在 `__vm` 标识。

### 后端

- 路由与契约：`internal/routers/routes_table.go` 保持 545 条原项目路由（方法/路径/控制器动作逐条一致），`internal/models` 保留 74 张表映射。
- 分层：controllers 仅做 HTTP 适配，禁止导入 gorm/database/sql 与直接 GORM 查询；业务编排位于 `internal/service`（12 个文件），数据访问位于 `internal/repository`（9 个文件），models 仅保留实体/DTO/表结构。

### 验收

- `scripts/verify.sh` 依次执行后端 gofmt/build/vet、前端 type-check、全量构建与启动冒烟。
