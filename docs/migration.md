# FcxWeb 升级重构迁移记录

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
  - 规模：627 个 Go 文件 / 119,553 行，109 个包目录；module `ISMServer`，go 1.26.0
  - 直接依赖含 beego v2.1.0、gorm v1.25.12、sonic v1.15.2 等 41 项

## 迁移决策

- **解除逆向对等约束（function_only）**：归档 `tools/reverse`、`contracts`、`docs/analysis` 等至 `legacy/`，以新架构 + 新测试为准；不再保留 PascalCase 文件门禁、ELF/模板 AST/CSS 对拍与旧 integrity 对拍门禁。
- **前端技术栈**：Bun 1.5.0 + Vite 8.4.6 + Vue 3.5.49 + Vue Router 4.6.5 + Pinia 4.1.1 + vue-i18n 11.7.3 + ant-design-vue 4.2.6 + @ant-design/icons-vue 7.0.1 + dayjs + TypeScript 7.1.2。
- **TS 7.1.2 方式（ts7_only）**：TS 7.1.2 为原生 Go 编译器，无旧 Compiler API；`@volar/typescript` peer 为 `<7`，不使用 vue-tsc。`tsc --noEmit -p tsconfig.json` 严格检查全部 `.ts/.d.ts`；`.vue` 由 Vite 构建 + Vitest/Playwright 保障。
- **SFC 深度（full_composition）**：全部 174 个 SFC（含新增通用组件）迁 `<script setup lang="ts">`（Composition API）；移除 `this: any`、`defineLooseComponent`、`@babel/runtime`、`regenerator-runtime`、`require()` 与反编译包裹痕迹。
- **后端（go_and_all_deps + standard_layout_rename_module）**：Go 1.27.5；全部直接依赖升到最新兼容版；标准布局 `cmd/` + `internal/`，module 改 `fcxweb/backend`，包/目录/Go 文件名小写蛇形，修 `gb28281`→`gb28181` 等拼写，拆分巨型文件。
- **对外契约保持**：138 条前端路由 path/name/meta、545 条后端路由、`/static` 与 `/login` `/routes` 代理、`conf/integrity.json` 校验语义、`dist/backend` 部署布局与工作目录相对路径（`conf/`、`data/`）。

## 阶段进展

- 阶段 0（基线锁定）：已创建分支并记录基线。
- 阶段 1（根归档）：`legacy/` 归档旧工具/契约/分析/对拍/旧门禁；清理 `public/static/css`、`public/static/js` 旧编译产物与生成残留；重写 `.gitignore`。
- 阶段 2（后端依赖升级）：`backend/go.mod` 升级到 `go 1.27.5`、module `fcxweb/backend`，直接依赖更新（beego v2.3.10、gorm v1.31.2、sonic v1.16.0、ClickHouse v2.53.0、paho.mqtt v1.5.2、gopsutil v3.24.5 等）并修复 API 变化。
- 阶段 3（后端布局与质量）：完成 `cmd/ismserver`、`cmd/auditscan`、`internal/*` 标准布局与小写蛇形命名；`migrations/` 归档为 schema 参考；`action_dispatcher.go` 已按领域拆出 automation/display_media/runtime_menu/system，但 `history_models.go`（1,561 行）、`action_dispatcher.go`（1,525 行）、`protocol/videoserver/config.go`（1,239 行）、`controllers/ai_config.go`（1,229 行）等千行级文件仍待继续拆分；测试重构为 `internal/tests` 行为测试、`style_test.go` 风格检查与控制器静态 parity 守卫；删除重复入口与死代码。
- 阶段 4（前端工程化）：Bun 1.5.0 + `bun.lock` 替代旧锁文件；新增 `vite.config.ts`、`index.html`、`tsconfig.json`；Pinia stores + `vuex-compat.ts` 兼容桥接；`api/client.ts` 统一 axios 出口；i18n/feedback/eventBus/日期 dayjs 适配/Univer ESM 化/React DOM shim 完成。
- 阶段 5（SFC 与样式）：174 个 SFC 全部迁至 `<script setup lang="ts">` 语法并外置样式、迁移 antd v4 选择器与 Vue 3 transition 类名；但**仅完成外层 `<script setup>` 与运行时兼容壳迁移**，未完成函数体内反编译 async 状态机与 `__vm` 代理代码的语义重写（详见「遗留项复核」）；修复运行期 ECharts 实例 / i18n `$te` / 项目 store 别名 / `TextareaWithCount` / 历史报表和冗余设置等问题；建立新视觉基线。
- 阶段 6（脚本与测试）：根 `scripts/{build.sh,verify.sh,gen_integrity.py,sync_native_assets.sh,verify_linux_cgo.sh}` 完成；前端脚本 TS 化（`check-architecture.ts`、`tests/static-server.ts`、Playwright/Vitest TS 配置）；后端全量测试命令化。
- 阶段 7（文档与验收）：完成 README、architecture、migration 文档；执行全量验收命令并修复至全部通过。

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
- 不使用 Volar/vue-tsc；SFC 模板类型由构建与 E2E 覆盖（见已知限制）。

### 3. Vite / Vue CLI / Bun

- 删除 `vue.config.js`、`babel.config.js`、旧锁文件与旧检查脚本；`public/index.html` 上移至 `frontend/index.html`。
- Vite alias：`@` → `src`；`react-dom/client` → `reactDomClientShim.ts`（Univer/amis 兼容 ESM，无 `require()`）。
- 脚本统一 `bun run` / `bunx`；TS 脚本由 Bun 原生执行；`trustedDependencies` 显式放行 `esbuild`、`vue-demi`。
- 构建输出 `../dist/frontend`，`emptyOutDir: true`，手动分包 `vue/antd/charts/three/flow/spreadsheet`。

### 4. Go 1.26 → 1.27.5 与标准布局

- `ISMServer` → `fcxweb/backend`；`backend/src` 移除，改为 `backend/cmd` + `backend/internal`。
- 包与目录全部小写；`protocol/gb28281*` → `gb28181*` 等拼写修正；Go 文件改为 snake_case（保留构建标签后缀）。
- 巨型文件按领域拆分；测试重构为行为测试与风格检查。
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
- 现有日期组件已被 Playwright 路由冒烟覆盖；表单密集页的日期回显/清空行为建议在后续迭代中继续补充交互用例。

## 已知限制

- **无 vue-tsc SFC 级类型检查**：TS 7.1.2 与 Volar 不兼容，`tsc --noEmit` 仅覆盖 `.ts/.d.ts`；`.vue` 由 Vite 编译、Vitest 与 Playwright 运行期验证。模板类型错误依赖构建/E2E 发现。
- **Vite 开发代理限制**：默认仅代理 `/static`、`/login`、`/routes` 到 `127.0.0.1:8081`；页面 API 使用相对路径，完整接口联调需使用 `dist/backend` 托管或另配代理规则。Vite dev 适合前端页面/静态资源开发。
- **动态路由菜单与历史兼容桥接**：166/174 个 SFC 仍通过 `__vm` 兼容代理、148 个 SFC 含 `componentInstance*`、171 个文件仍引用 `$refs`；`src/utils/common/async-state.ts` 是 742 行 vendored regenerator 运行时（`@ts-nocheck`），72 个 SFC 仍走 `getAsyncRuntime/runAsync` 状态机。新功能必须直接使用 Pinia store 与 Composition API，历史代码需在后续迭代逐页重写。
- **ECharts 实例响应式**：Chart 实例需使用 `shallowRef` 或 `markRaw` 保存，避免 Vue 3 深层代理导致内部状态异常。
- **视觉基线**：`frontend/tests/visual.spec.ts-snapshots/` 为升级后的新基线（非旧版对比）；UI 变化后需显式更新并评审。
- **原生运行时资产**：`vendorBin`、`yolomodels` 依赖本地只读 `原项目/` 素材，通过 `scripts/sync_native_assets.sh` 同步；仓库不提交这些二进制资产。
- **`demo.goscript`**：部署目录中的 `sys_script/demo.go` 由构建脚本从 `demo.goscript` 生成；修改示例脚本时请改 `.goscript` 源文件。
- **未执行的环境级检查**：`scripts/verify_linux_cgo.sh` 依赖 Linux/Docker 与 Linux Go 工具链，本次 macOS 环境未实际执行；`docs/api/` 接口文档目录尚未建立。
- **前端开发依赖版本与计划差异**：实际锁定 `@types/node@24.19.5`、`sass@1.109.0`、`vitest@4.1.12`（计划列出的是 `26.6.12`、`2.3.0`、`5.1.2`）；`@vitejs/plugin-vue` 解析为 `6.1.2`。如必须严格对齐计划版本，需要确认 registry 可用版本后升级并复跑测试。

## 遗留项复核（2027-01-01）

本次复核确认以下问题/遗漏仍未解决，已在 `architecture.md` 与本节如实记录：

1. **SFC 反编译残留（高优先级）**：虽然全部 SFC 已改为 `<script setup lang="ts">`，但函数体仍是 Babel/反编译风格：`__vm`（166 文件）、`componentInstance*`（148 文件）、`__getPath`（166 文件）、`$refs`（171 文件）；`src/utils/common/async-state.ts` 为重命名的 regenerator 运行时且带 `// @ts-nocheck`，`getAsyncRuntime` / `runAsync` 仍出现在 72 个 SFC。`check-architecture.ts` 未拦截这些模式，因此门禁通过不代表反编译痕迹已清除。这与「清除反编译包裹痕迹」的计划目标存在实质差距。
2. **巨型文件未按计划拆分（中优先级）**：
   - 前端：`FlowManager.vue` 3,618 行、`CustomReportDesigner.vue` 2,924 行、`Maintenance.vue` 1,418 行、`DataRecipe.vue` 1,395 行、`ModbusRegister.vue` 1,211 行等，尚未拆为子组件 + composables。
   - 后端：`internal/models/history_models.go` 1,561 行、`internal/controllers/action_dispatcher.go` 1,525 行、`internal/protocol/videoserver/config.go` 1,239 行、`internal/controllers/ai_config.go` 1,229 行、`internal/task/historydata/deal_with_history_data.go` 1,134 行等仍为千行文件。
3. **目录/composable 目标未全部落地（中优先级）**：`composables/` 仅有 `useEventBus`、`useFeedback`、`useForm`、`useI18nLocale`、`usePopupContainer`；缺少计划中的 `useAuth`、`usePermission`、`useCrudTable`、`usePagedList`、`useModal`、`useFormState`、`useDateRange`、`useChart`、`useVisionDetector`。`utils/modules/` 仍有 34 个历史文件未迁入目标子目录。
4. **测试覆盖缺口（中优先级）**：`tests/routes.spec.ts` 仅覆盖 138 条菜单路径 + 4 个公共路径，未覆盖 34 条隐藏/参数化基础路由；复核时探测隐藏路由发现 `/DisPlayEditor`（`DisplayModelList.vue`）对缺失 `data.List` 直接取 `.length` 抛 pageerror，已做防御性修复并清理 `UiRoutes.json` 中的旧 `chunk/css/chunk_candidates/matched_elf_routes/evidence_level` 等逆向审计元数据、在门禁中增加对应检查。仍缺登录/权限、表单 CRUD、日期组件 dayjs 回显/清空、报表设计器、流程设计器、视频/3D 等交互用例；视觉基线仅 5 个核心页。
5. **后端遗留噪声（低优先级）**：部分 Go 注释仍保留 `ISMServer` 二进制来源表述；`go test ./...` 会在 `backend/internal/tests/logs/ism.log` 生成日志（已清理现有残留并已被 `.gitignore` 的 `*.log` 忽略）；`routes_table.go` 头注释已改为指向 `legacy/contracts/routes.json`，全仓 `analysis/` 引用已改为 `legacy/analysis/`。
6. **已确认保持项的核验**：后端 `routes_table.go` 为 545 条路由；前端 router 定义 179 条 path 记录，`UiRoutes.json` 138 条业务路径均可被匹配；Go 文件名全部 snake_case，`gofmt`/`go vet`/`go test` 与前端类型/单测/构建/E2E 需在复核后复跑确认。

## 验证结果（重构后）

- 前端：
  - `bun run type-check`：0 error
  - `bun scripts/check-architecture.ts`：ok（174 个 SFC / 143 个 TS / 179 条路由记录 / i18n zh=2995 en=2995 / 131 个样式文件；复核后新增 `UiRoutes.json` 旧审计元数据检查）
  - `bun run test:unit`：5 个测试文件 / 17 个用例全部通过
  - `bun run test:e2e`：路由冒烟（138 业务路径 + `/login`、`/license`、`/403`、`/404`）与视觉基线测试通过
- 后端：
  - `gofmt -l .`：无输出
  - `CGO_ENABLED=1 go build ./...`：通过
  - `CGO_ENABLED=1 go vet ./...`：通过
  - `CGO_ENABLED=1 go test ./...`：全部通过
- 全链路：`./scripts/build.sh` 与 `./scripts/verify.sh` 通过（含 `dist/backend` 独立启动冒烟 `/login`）。
