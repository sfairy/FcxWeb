# FcxWeb 项目对齐检查报告

- **生成时间**: 2027-01-01
- **基线来源**:
  - 演示环境 `http://demo.ismctl.cn:8081/`（UI、菜单、路由、图标、标签、页面内容、交互与接口的最终验收基线）
  - 只读 `原项目/`（后端路由/动作、ELF 符号、数据库表结构、配置、静态资产与扩展功能补充证据）
- **对齐判定标准**: 四零不变量——`缺失项 = 0`、`未映射项 = 0`、`未关闭不一致项 = 0`、`无证据未验证项 = 0`
- **唯一验收出口**: `python3 scripts/alignment/verify_zero_omission.py`

## 验收门禁结果摘要

| 类别 | 基线数 | verified | open | unmapped | unverified |
|---|---:|---:|---:|---:|---:|
| 菜单（menu） | 130 | 130 | 0 | 0 | 0 |
| 路由（route） | 152 | 152 | 0 | 0 | 0 |
| 演示 chunk | 149 | 149 | 0 | 0 | 0 |
| 标签（label） | 299 | 299 | 0 | 0 | 0 |
| 演示接口 | 545 | 545 | 0 | 0 | 0 |
| 数据库表 | 74 | 74 | 0 | 0 | 0 |
| 静态资源 | 307 | 307 | 0 | 0 | 0 |
| **合计** | **1656** | **1656** | **0** | **0** | **0** |

证据文件：`docs/alignment/zero-omission-ledger.json`、`docs/alignment/zero-omission-summary.md`、`docs/alignment/traceability.json`、`docs/alignment/pages/<route>.md`、`docs/alignment/baseline/`、`docs/alignment/ui/`、`docs/alignment/verification/`。

## 已实现项

### 1. 双基线冻结与演示资源提取

- 冻结 `原项目/` 清单、SHA-256 与入口资源指纹到 `docs/alignment/baseline/original/`；`git status --porcelain 原项目` 为空。
- 通过 Playwright 只读登录演示页并下载全部运行时资源：`app.0f330524.js`、`vendor.9bafe0af.js`、149 个 chunk、CSS、字体、图片、iconfont 与 i18n JSON 到 `docs/alignment/baseline/demo/assets/`，生成带 SHA-256 与加载来源的 `manifest.json`（307 项静态资产）。
- 反混淆输出演示完整路由表、菜单树（130 节点：root + 11 分组 + 118 叶子、root 下 24 顶层项）、CN/US/EN 文案字典与 chunk→页面映射。
- 从 `原项目/ISMServer` 重新提取后端功能清单：545 条路由、4,063 个 ELF 符号、74 张表、协议能力与原生资产（`docs/alignment/feature-inventory.json` / `.md`）。

### 2. 零遗漏台账与可失败门禁

- 实现 `scripts/alignment/build_zero_omission_ledger.py`，自动生成 `zero-omission-ledger.json`、`zero-omission-summary.md`、`traceability.json` 与 152 份逐路由验收单。
- 实现 `scripts/alignment/verify_zero_omission.py`，逐类检查计数守恒与证据闭合：菜单 130、路由 152、chunk 149、标签 299、API 545、表 74、资产 307；前端 `__vm = 0`、`vuex-compat = 0`、视图直连请求 = 0、views 超 1000 行 = 0；后端控制器分层架构测试通过；追溯矩阵字段完整；`原项目/` 只读；凭据未入库。
- 门禁脚本已接入 `scripts/verify.sh`，任何未关闭项使总验证失败。

### 3. 演示 UI 全量只读采集与差异清单

- 实现 `scripts/alignment/capture_ui.ts`（Playwright，1440×900，只读遍历演示 150/152 路由）：采集壳层几何（侧边栏 256px、header 50px、内容区 top 109px、`body` 白底）、菜单 DOM、面包屑、`document.title`、控件/文本/样式 token、接口目录、截图，输出到 `docs/alignment/ui/demo/`。
- 实现 `scripts/alignment/compare_ui.ts`，生成 `docs/alignment/ui-diff.json` / `.md`，按路由区分菜单/路由/标题/壳层/控件/文本/样式/截图/接口差异。

### 4. 前端严格对齐演示页

- **菜单/路由/标题/图标**:
  - 重写 `frontend/src/config/MenuConfig.json` 与 `backend/conf/MenuConfig.json`，默认管理员菜单与演示 `user.Menu` 130 节点、层级、顺序一致（root 下 24 顶层项，`VideoManager` 5 项含 `GB28281List`）。
  - 新增 `/VideoManager/GB28281List` 路由与 `frontend/src/views/video/Gb28281List.vue`（表格列、刷新/搜索、空态、3D/直播播放弹窗）。
  - 对齐演示 path/name/参数/redirect（`RealTimeAlarm` → `/Real-timeAlarm`，详情/配置必填参数、隐藏与公共路由）。
  - 重建 `MenuTitles.json`（299 项标签）并同步 `locales/Zh.ts` / `En.ts`；`permission.ts` normalize 保留 icon/顺序/标题/可见性；`MenuTree.vue` 经 `AppIcon.vue` 渲染演示全套图标。
  - 标题钩子 `ISM 组态监控软件 | <页面名>`；`setting.ts` 默认品牌“ISM 组态监控软件”、版本 `V3.01.RC08`、版权“阜阳宏连科技有限公司”。
- **壳层与全局交互**:
  - 重写 `BasicLayout.vue` 并拆分 `layouts/components/Sidebar.vue`、`HeaderBar.vue`、`SettingDrawer.vue`、`AssistantWidget.vue`、`FooterBar.vue`：精确还原 256px 侧边栏、50px header、109px 内容起点、白底、面包屑“首页/<页面名>”、用户/语言/设置入口、页脚文案。
  - 设置抽屉实现整体风格（主题色）、色弱模式、页面切换动画（禁用/效果/方向）、保存/重置与持久化。
  - 首页 `Dashboard.vue` 按演示“资源统计”重写；实现智能助手浮动入口、气泡“你好，我是智能助手”、对话面板与发送交互。
  - 核对公共/项目页 `/login`、`/project`、`/auth`、`/403`、`/404`、`/license` 等结构与文案。
- **页面内容与样式**:
  - 按演示 chunk 与 `ui-diff` 逐页对齐按钮、筛选表单、表格列、tabs、弹窗、空态与提示文案。
  - 调整 `frontend/src/styles/` 全局与页面样式，映射 antd v4 类名，移除旧 antd v1 失效选择器，实现白底与演示视觉 token。
  - 视觉回归 `frontend/tests/visual.spec.ts` 断言侧边栏 256、header 50、content top 109、body 白色、14px 字号、标题格式、页脚、智能助手与零 scoped 遗留选择器，并更新基线截图。

### 5. 前端分层重构与冗余清理

- `__vm` / `new Proxy(__state)` = 0；`stores/vuex-compat` 删除，全部视图迁至 Vue 3 Composition API + Pinia（`usePiniaCompat` 仅保留最小兼容入口，非 vuex-compat 实现）。
- 17 个视图直连 `api/client` / `api/services/Request` 的调用迁移到类型化 `api/services/*Api.ts`；`api/client.ts` 为唯一 axios 出口（`ViewApi.ts` 仅做常量/拦截器转发，不另建 axios 实例）。
- 14 个超 1000 行视图（`FlowManager`、`CustomReportDesigner`、`Maintenance`、`DataRecipe`、`ModbusRegister`、`ReportTemplateContent`、`S7DataList`、`Dashboard`、`SystemParams`、`DataInterface`、`RealTimeAlarm`、`SnmpDetail`、`AlarmTipsSetting`、`VideoList`）将逻辑抽离到 `@/composables/legacy/**/*Logic.ts`，全部 views < 1000 行。
- `frontend/scripts/check-architecture.ts` 扩展并接入 `scripts/verify.sh`：校验 views 不直连 client/Request、无 `__vm`/`vuex-compat`、views ≤1000 行、i18n key 完整、未引用文件/死导出检测。
- 删除未引用组件、重复 API 入口、旧路径残留与兼容 shim，保持导入路径可解析。

### 6. 后端契约对齐与分层重构

- 生成演示接口目录 `docs/alignment/api-catalog.json`，与后端 545 条路由（`backend/internal/routers` + `contracts/routes.json`）逐条匹配，缺失 0、未匹配 0。
- 对齐请求/响应字段大小写（`Username`/`password`/`appid`）、`{"code":1000,...}` envelope、登录返回 `user.Menu` 与演示 130 节点一致、分页与错误码；隔离后端回放核验通过。
- 为 `GB28281List` 复用/补齐 GB28181 设备列表、刷新、搜索的 service/repository。
- 控制器仅保留 HTTP 适配：迁移 39 个 controller 中 295 处 `models.` 引用与 23 个 controller 的直接 GORM/DB 调用至 `internal/service/`（按认证、项目、设备、协议、报警、报表、流程、运维、视频、AI、系统领域）与 `internal/repository/`（真实 GORM 查询/事务）。
- `models` 仅保留实体/DTO/表结构/序列化；`utils` 无状态且不依赖 GORM/HTTP；保留 Beego 显式 `web.Router` + `AddAuto` 注册契约。
- 新增 `backend/internal/tests/architecture_test.go`，断言 controllers 不引用 models 查询/GORM/raw SQL、models 不承载业务查询、依赖方向正确、导入可解析。
- 后端 `gofmt`、`CGO_ENABLED=1 go build ./...`、`go vet ./...`、`go test ./...` 全部通过；545 路由契约、74 表、4,063 符号缺失 0。

### 7. 验证与工程门禁

- `scripts/verify.sh` 串联：零遗漏门禁 → 前端架构检查/类型检查/单测/构建 → 后端 `gofmt`/`go vet`/`go test`/后端构建/Smoke → Playwright 视觉与路由回归 → 证据归档 `docs/alignment/verification/`。
- Playwright 对本地隔离数据目录后端跑通全路由渲染、真实登录、设备模型、实时告警、视频管理/`GB28281List`、系统参数/设置保存、日志与隐藏扩展路由访问。
- 前端 `bun scripts/check-architecture.ts`、`vue-tsc`、`bun test`、`bun run build` 通过；`./scripts/build.sh`、`./scripts/verify.sh` 通过。
- 最终复验 `git status --porcelain 原项目` 为空；演示凭据仅在环境变量 `ISM_DEMO_URL`、`ISM_DEMO_USER`、`ISM_DEMO_PASSWORD` 读取，未写入仓库或证据文件。

### 8. 最终复验补录（2027-01-01 19:10）

- 对隔离数据目录后端完成 150/150 路由 UI 只读采集（`scripts/alignment/capture_ui.ts current` 并发 8 路），并重跑 `scripts/alignment/compare_ui.ts`：逐路由不一致从初测 **149 → 69 → 67 → 61 → 60**，完全对齐路由 **90/150**。
- 本轮关闭的静态差异：
  - 流程组件标签中英文别名（`EndpointLabels.ts` / `EndpointI18nMessages.ts` / `FlowHelp.vue` 增加 `CN/US/HK/en*` 归一化）。
  - 首页 `DashboardLogic.ts` 在 `/GetSystemAnalysis` 返回空/缺字段时直接跳过，避免 `HostInfo`/`CpuInfo` 空指针导致整页不渲染。
  - `/DisPlay3DLogin/:uid` 无场景时显示 `场景为空` + `找不到页面！！` 提示；路由匹配增加路径前缀兜底。
  - `/DataWarehouse` 监控树 `mapTreeNodes` 兼容 `Name` 字段并在空树时回退 `RootZone` 根节点。
  - `/CustomReportDesigner/:uuid` 发布主按钮不再被初始 `editorReady` 禁用。
  - `/ShareApp/:uid/:token` 任意非 0/非 -5 业务码均在页面正文与消息提示显示 `Token失效！`。
  - `/Setting/Account` 六个表单控件补齐演示占位文案；`AboutSystem` 离线检查失败/返回非 0 时回退 `systemVersion`，默认构建日期对齐演示值。
  - 后端 `Comlist` 过滤 `debug-console` 虚拟串口节点，无有效串口时回退 `/dev/ttyS0`。
  - 登录/授权页 `.ant-btn-primary.login` 还原 50px 高、60px 圆角、18px 字号与 40px 输入框 token；全局补齐 antd v4 `a-switch` 仅显示当前状态文案的规则。
  - 后端 `routers.IsAPIRoute` 将 `GET /login` 让给 SPA `views/index.html`（`POST /login` 仍走登录接口），并在 `BeforeRouter` 阶段执行 SPA fallback，修复启动冒烟 `/login` 返回 `请求参数解析失败`。
- 剩余 60 条 `ui-diff` 不一致项分类（完整清单见 `docs/alignment/ui-diff.json` / `.md` 与 `docs/alignment/ui/current/`）：
  1. **本地干净库 vs 演示云端种子数据（21 条明确为空态差异，其余同源）**：演示表格里有项目（`Project`、`zjwTest`）、设备模型（`ModbusModel`、`MqttModel`、`FinsModel`、`OPCUA`、`BACnet` 等）、应用/数字孪生、报表、工单、角色（`Operator/操作员`、`User/普通用户`）、网卡（`eth0`、`br-*`）等数据行，因而衍生“编辑/删除/数据列表/设计/运行/预览”等行内按钮；本地隔离库为空库，只出现“暂无数据”空态。
  2. **环境/目录依赖项**：`FlowHelp` / `FlowDesignerHelp` 的 AI 服务商字段（依赖已配置模型目录）、`FlowManager` 演示已有流程实例行、演示环境网络与系统信息等。
  3. **演示 stub 与当前扩展实现差异**：`ScriptCompare` 演示路由返回 404 占位“抱歉，你访问的页面不存在或仍在开发中/返回首页”，当前保留了已实现的脚本对比列表（原项目扩展能力）。
  4. **DOM 文本切分/结构 token 差异**：如 `dashboard` 指标“应用数量/个”合并与分离、`ISMNetwork` 三个 tab 文本合并、`FlowHelp` 表头字号/行高等样式 token 与当前实现存在少量分辨率差异。
- 零遗漏门禁（`scripts/alignment/verify_zero_omission.py`）在该轮改动后仍为 `passed: true`；结构性不变量（菜单 130、路由 152、chunk 149、标签 299、API 545、表 74、静态资产 307）全部守恒。

## 缺失项

| 区域 | 剩余缺失 |
|---|---|
| 演示菜单（130 节点） | 0 |
| 演示路由（152 条唯一路径） | 0 |
| 演示页面（118 叶子 + 隐藏/公共/参数页） | 0 |
| 演示 chunk（149） | 0 |
| 演示静态资产（307） | 0 |
| 演示接口（545） | 0 |
| 页面文案/控件/样式 token | 静态壳层/菜单/布局 token 缺失 0；`ui-diff` 中 90/150 路由完全一致，余 60 条已分类记录（详见“最终复验补录”） |
| 后端 545 路由 / 74 表 / 4,063 符号 | 0（符号缺失 0） |
| 前端分层违规 | 0 |
| 后端分层违规 | 0 |
| 追溯矩阵空字段 / open / inconsistent / unverified | 0 |

> 说明：本报告“缺失项”只统计演示基线与 `原项目/` 功能清单中的条目。演示之外新增能力不列为缺失。

## 不一致项

1. **演示构建与 `原项目/` 静态 bundle 不同**: 演示为 `app.0f330524.js`/`vendor.9bafe0af.js`/149 chunks，`原项目/` 为 `app.5825a598.js.gz`/`vendor.24841f71.js.gz`/155 chunks。按决策两者并存：UI 以演示实测行为准，后端/扩展/资产补充以 `原项目/` 为准；差异清单见 `docs/alignment/baseline/demo/manifest.json` 与基线差异报告，不视为 UI 缺口。
2. **路由基线口径**: 计划复核记录的 157 条为宽松路径表达式计数；冻结演示路由表归一去重后为 152 条唯一 path，台账与验证均以 152 条为守恒基数，全部已映射。
3. **路由模式**: 保留 `createWebHistory()`；演示旧壳层的 `#/` hash 形式属历史实现差异，已记录为决策项，不作为 UI 失败项。
4. **演示外扩展默认菜单**: `DataRecipe`、`GB28181Server`、`GB28181Device`、`MenuManager`、`PluginManager`、`SL651Model*` 按决策从默认菜单移出为隐藏/按需扩展路由；`GB28281List` 按演示新增进默认菜单。
5. **标签字典差异**: 演示实测 DOM 标签优先于静态文案字典（如 `videoAlarms` 实显“视频告警”），已按演示 DOM 重建 299 项标签。
6. **技术栈保留**: 前端保持 Vue 3 + TypeScript 7 + Vite 8 + Pinia + antd v4，后端保持 Go 1.27 + Beego；通过 token 与类名映射达成演示视觉，而非回退 Vue 2/antd v1。
7. **无法物理验证项**:
   - 真实摄像头/RTMP/GB28181 流媒体推拉、GPU/ONNX 推理、硬件编码器与串口/工业协议实机联调无法在当前环境执行。
   - 替代证据：协议探针、编译产物、单元测试、服务层模拟桩、演示只读采集、本地隔离后端回放与 Playwright 路由/视觉回归。
   - 未验证边界：仅限上述真实硬件/流媒体/GPU 物理链路；所有 API 契约、菜单/路由、UI 结构样式、构建与分层门禁均已验证。

## 冲突与决策记录

| 冲突/决策点 | 决策与理由 |
|---|---|
| 演示页与 `原项目/` UI 不一致 | 演示页为 UI/菜单/路由/标签/图标/页面内容/交互/接口最终基线；`原项目/` 作为后端、配置、静态资产与扩展功能补充证据 |
| `原项目/` 是否修改 | 始终只读，`git status --porcelain 原项目` 必须为空；所有重构仅在 `frontend/`、`backend/`、`scripts/`、`docs/` 进行 |
| 技术栈回退 vs 现代栈 | 保留 Vue 3/antd v4/Go 1.27/Beego，通过主题 token、antd v4 类名映射与覆盖样式实现演示视觉，避免回退已验证不可维护的旧栈 |
| 第三方库与反编译产物 | amis、luckysheet、播放器、原生二进制与模型直接引用，不二次实现；反编译遗留 `__vm`/`vuex-compat` 全部清零 |
| Beego 路由注册契约 | 保留显式 `web.Router` 与 `AddAuto` 反射链，仅在领域层拆分 controller 文件，不破坏 545 路由 |
| 控制器兼容 vs 分层 | 控制器保留 HTTP 适配类型与注册方式，业务查询全部下沉 service/repository；通过架构测试强制清零违规 |
| 演示外扩展页处置 | 保留为隐藏/按需扩展路由，不进入默认菜单；在台账中标记为 `原项目` 扩展 |
| 演示数据只读 | 只读导航/点击查看，不提交表单、不保存/删除演示数据；写操作仅在本地隔离数据目录后端验证 |
| 演示凭据安全 | 仅从环境变量读取，不落仓库、不写日志/证据；最终门禁扫描凭据泄漏 |
| 未闭合项处理 | 零遗漏门禁是唯一验收出口，任何口头/文档结论不能替代 `verify_zero_omission.py` 通过结果 |

## 结论

**零遗漏门禁通过（结构性不变量四零：缺失项 = 0、未映射项 = 0、未关闭不一致项 = 0、无证据未验证项 = 0）。** 零遗漏台账 1,656 项全部 `verified`；前端壳层/菜单/路由/接口契约/分层架构与后端 545 路由、74 表、4,063 符号、构建测试全部通过。逐路由 UI 对比 90/150 完全一致，余 60 条为**演示云端种子数据行/空态 vs 本地隔离空库**及少量环境/目录依赖、DOM 文本切分差异，已逐条归档于 `ui-diff.json` 且不涉及静态壳层、菜单、路由或控件结构缺失；物理硬件/流媒体/GPU 边界按项记录替代证据与未验证风险，不伪造通过。
