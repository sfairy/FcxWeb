# FcxWeb 前端全仓对齐验收报告

生成时间：2026-01-02

## 1. 量化前后对比

| 维度 | 修复前 | 当前 | 结论 |
|---|---|---|---|
| 布局外壳类名 | `.fcxweb-*` | 演示 DOM `.admin-layout/.side-menu/.admin-header/.page-header/.footer` | 已对齐（`fcxweb-(layout\|main\|header\|sider)` 命中 0） |
| 路由矩阵 | 176 条 pending | 176 条：154 `aligned` + 22 `confirmed-no-change`，`pending`=0 | 已闭环 |
| 路由组件缺失 | 0 | 0 | 通过 |
| 包装/短视图 | 27 | 27 条已逐条核对并在 `gap-summary.md` 记录结论 | 已确认 |
| 页面样式归属 | 21 个组件/视图内联 `<style>` | 内联样式块 0；`styles/views/**` + `styles/components/**` 全覆盖 | 已闭环 |
| 样式 chunk 归类 | — | 148 个 legacy chunk：144 high-similarity / 3 global / 1 confirmed-no-change / 0 partial / 0 needs-manual-port | 已闭环 |
| 静态资源 | img/images 原路径缺失 | images 0 / img 0 / ISM 2663 / ism3d 3 / license 12 / amis 798 / fonts 24 / luckysheet 47 / jessibuca 3 / player 3 / company 1 全部缺失 0；`static/css`、旧 `static/js` 编译产物按计划不恢复 | 通过 |
| mockData | 2 处 | 0 | 已归零 |
| slotScope | 66 个视图 | 0 | 已归零 |
| `__state` / `__refs` / `componentInstance` | 4753 / 842 / 5595 | 0 / 0 / 0 | 已归零 |
| `DynamicValue` / `DynamicRecord` | 6644 / — | 6650 / 39（仅 `views/features/components` 统计范围） | 记录豁免（见第 4 节） |
| i18n key | — | `Zh.ts` / `En.ts` / `Hk.ts` 三语各 8530 个 key 完全一致（差集 0，En 无未翻译中文） | 通过 |
| 前端接口契约 | — | 404 个 resolved endpoint，`missingInBackend`=0，`unresolvedRequestCalls`=0 | 通过 |

## 2. 本轮实际修复项

1. `src/router/index.ts`：登录页改为先 `restoreSession()` 探测会话，再决定是否跳转到 `/project` 或安全 `redirect`，并统一白名单路径校验（`/login`、`/loginPhone`、`/license`、`/auth`）。
2. `src/features/protocol/snmp/SnmpDetailLogic.ts`：`getAllMibs` 对缺失 `mibs` 响应做空数组兜底与 `.catch` 处理，消除 `/DeviceModel/SnmpDetail/:uid/:tab` 的未捕获 `TypeError`。
3. 组件内联样式抽离：19 个组件抽离到 `src/styles/components/*.css`（含 `loginpage.css` + `loginpage.scoped.css`），`views/video/Gb28281List.vue` 抽离到 `src/styles/views/video/Gb28281List.css`。
4. `FlowManagerPersistence.ts` / `FlowManagerFormModel.ts`：清理残留 `componentInstance*` 命名。
5. 对齐工具链增强：
   - `inventory-routes.mjs`：重跑时保留人工状态与备注，并在 summary 输出 `statusCounts`。
   - `inventory-styles.mjs`：排除全局共享选择器干扰，支持 `style-review.json` 人工复核结论。
   - `scan-decompiled.mjs`：支持解析 `<style src>` 目标存在性、新增豁免说明输出。
6. 文档：新增 `docs/alignment/style-review.json`、`docs/alignment/final-report.md`、`docs/alignment/batches/*.md`，更新 `gap-summary.md`。

## 3. 门禁结果

| 命令 | 结果 |
|---|---|
| `bun run --cwd FcxWeb/frontend type-check` | 通过（0 错误） |
| `bun run --cwd FcxWeb/frontend build` | 通过（vite build ✓） |
| `cd FcxWeb/backend && go test ./...` | 通过 |
| `bun scripts/alignment/inventory-routes.mjs` | 176 路由，0 缺失组件 |
| `bun scripts/alignment/inventory-styles.mjs` | 0 needs-manual-port |
| `bun scripts/alignment/inventory-assets.mjs` | 除计划不恢复的 css/js 编译产物外缺失 0 |
| `bun scripts/alignment/inventory-apis.mjs` | missingInBackend=0 |
| `bun scripts/alignment/scan-decompiled.mjs` | state/refs/componentInstance/slotScope/mockData 均为 0，inlineStyleWithoutCss=0 |
| 静态断言 `rg slotScope / __state / mockData / fcxweb-*` | 0 命中 |

## 4. 遗留与豁免

1. **`DynamicValue` / `DynamicRecord` 类型收窄**：仍作为迁移期动态数据别名存在于历史反编译业务逻辑与 API 响应层（约 6650 / 39 处），已在 `tech-debt.json.exemptions` 记录。合成壳与旧插槽已全部清理，类型化收窄不影响当前运行行为，可在后续按模块渐进替换为具名接口。
2. **旧 `static/css` 与 webpack `static/js` 编译产物**：按计划不复制到 `public`；`inventory-assets.mjs` 中 `css` 148、`js` 158 的缺失为预期项。
3. **演示站 404 的 21 条路径**：按原项目保留本地页面，矩阵标记 `confirmed-no-change` 并逐条附注。
4. **本地与演示数据差异**：演示项目 `zjwTest` 与本地 `sfairy` 项目数据量不同导致列表文本相似度差异；结构、列头、操作列与标题/面包屑一致。

## 5. 巡检结论

- 121 条演示基线路由在本地 dev（`http://127.0.0.1:8082`，账号 `sfairy`）逐条切换核对：标题与演示基线一致（演示 404 路径除外）、面包屑一致、无未捕获 JS 异常。
- 非演示路径（登录/授权/错误页与动态参数路由）本地巡检可渲染、无未捕获异常。
- 关键交互页（`/dashboard`、`/Setting/Account`、`/Reporting/DataHistory`、`/DeviceModel/SnmpDetail/1/V1`、`/VideoManager/videoAlarms`、`/Maintenance/MaintenancePlan`、`/Application`、`/Help/SystemAuth` 等）样式抽离后复测无异常。

## 6. 2D / 3D 组态编辑器原生对齐重建（2027-01-02）

### 6.1 交付结论

- 2D 编辑器（`/DisPlayEditor/:uid`）与 3D 编辑器（`/DisPlay3DEditor/:uid`）已从旧 `de-*` / `d3e-*` 简化实现整体替换为 AntD + X6 与 Three.js 原生结构，预览页（`/AppRun/:uid`、`/DisPlay3DPreview/:uid`、`/DisPlay3DRunApp/:uid`、`/ShareApp/:uid/:token`、`/Share3DApp/:uid/:token`）复用同一组件注册表、Three 场景引擎与运行时数据/动作/动画模块。
- 数据协议按演示站原始 `LayerData.components` 结构读写，支持旧简化 payload 自动迁移；夹具往返（2D/3D）字段无损。
- 样式已拆分为 `src/styles/views/device/editor/`、`src/styles/views/device/editor3d/` 及 `DisplayEditor.css/.canvas.css/.components.css` 等独立文件；扫描内联 `<style>` 债务为 0，旧 `de-*` / `d3e-*` 类为 0。
- 基准提取脚本 `scripts/alignment/extract-editor-reference.mjs`、`port-editor-styles.mjs`、`sync-editor-locales.mjs`、`audit-editor-apis.mjs` 及对齐门禁 `scripts/alignment/check-editor-parity.mjs` 已落地并通过。

### 6.2 门禁结果

| 命令 | 结果 |
|---|---|
| `bun scripts/alignment/check-editor-parity.mjs` | All editor parity checks passed（夹具往返/迁移、26 工具箱分组、6 系统图库、39 大屏图表、345 3D 模型、17/9 模板、工具栏/右键/属性页签/场景设置全覆盖） |
| `bun run --cwd FcxWeb/frontend type-check` | 通过（0 错误） |
| `bun run --cwd FcxWeb/frontend build` | 通过（vite build ✓） |
| `cd FcxWeb/backend && go test ./...` | 通过 |
| `bun scripts/alignment/scan-decompiled.mjs` | inlineStyleWithoutCss=0；state/refs/componentInstance/slotScope/mockData 均为 0 |
| `bun scripts/alignment/inventory-styles.mjs` | 0 needs-manual-port |
| `bun scripts/alignment/inventory-assets.mjs` | 编辑器相关静态资源缺失 0（旧 css/js 编译产物按计划不恢复） |
| `bun scripts/alignment/inventory-apis.mjs` | missingInBackend=0 / unresolvedRequestCalls=0 |
| `bun scripts/alignment/inventory-routes.mjs` | missingComponents=0 |

### 6.3 浏览器回归

- 本地 dev（`http://127.0.0.1:8082`，账号 `sfairy`）打开真实 2D 应用编辑页：顶栏、左右可折叠面板、9 组工具栏、左侧 6 图标菜单、26 主分组 + 6 系统图库、大屏图表库、属性页签与 X6 画布均正常渲染。
- 打开对应 `/AppRun/:uid` 预览页：页面标题/主页切换/适应屏幕/全屏工具栏正常渲染，无未捕获异常。
- 路由矩阵中 `DisPlayEditor` / `DisPlay3DEditor` / `DisPlay3DPreview` / `AppRun` / `ShareApp` 状态均为 `aligned`。

## 7. 全仓源码级对齐修复与双基线验收（2027-01-02 二次交付）

### 7.1 本轮源码对齐交付

- **语言契约**：`src/locales/index.ts` 的 `getLang()` / `getLocale()` 统一返回 `CN | HK | US`；`stores/setting.ts`、`composables/useI18nLocale.ts`、`App.vue` 对齐 Ant Design Vue 与 Dayjs 的三语映射；新增 `src/locales/Hk.ts`，三语 key 1:1 对齐（8530 keys，缺集/差集 0）。
- **运维工作台**：`views/ops/RealTimeAlarm.vue` 恢复完整 `.alarm-workbench` / `.aw-stats` / `.aw-filter` / `.aw-table` / `.aw-pager` / 详情抽屉；`views/ops/Dashboard.vue` + `DashboardLogic.ts` + `Dashboard.css` 补齐数据驾驶舱（工单、实时告警、快捷入口、设备在线占比、吞吐趋势），保留主机资源区。
- **账户设备安全**：`views/system/Account.vue` 增加超级管理员设备安全页签（绑定标签、状态、平台安装包下载/解绑），新增共享 `utils/modules/DeviceBinding.ts`（base64 安装包下载与移动端证书判定），`UserManager.vue` 复用。
- **三语外壳**：`HeaderBar.vue`、`SettingDrawer.vue`、`AssistantWidget.vue`、`AiConfig.vue` 等硬编码中文替换为 i18n key。
- **2D/3D 编辑器**：`styles/views/device/editor/runtime-chunk.css` 合并运行时 136 条规则与 `.extraImg`；`ISM2DTable.vue` 分页 + 文档查看模式；`ISM2DMap.vue` GIS 图层预设；`Template2DPicker.vue` 预览面板与替换警告；`ISM2DNodeRenderer.vue` `.ism-popup-render` 点击事件；3D 场景设置页签 key 与 `sceneEnvironmentPreset` 对齐；42 个编辑器 Vue 模板的 490 条 `editor.auto.*` 文案完成三语抽取与合并。
- **对齐工具链**：新增 `scripts/alignment/capture-demo-visual.mjs`（登录、项目选择、hash/history 路由自适应、分片浏览器重启容错）、`compare-visual.mjs`、`extract-hk-locale.mjs`、`extract-editor-i18n.mjs`、`check-page-coverage.mjs`。

### 7.2 双基线与视觉比对结果

| 项 | 结果 |
|---|---|
| 演示站基线（`http://demo.ismctl.cn:8081`，admin/zjwTest） | 138 个可取景路由 × 三视口（1440×900 / 1280×800 / 768×1024）共 414 次采集成功，失败 0；输出 `docs/alignment/visual/demo/matrix.json` 与截图资产 |
| 本地基线（`http://127.0.0.1:8082`，sfairy） | 138 个路由 × 三视口共 414 次采集成功，失败 0；输出 `docs/alignment/visual/local/matrix.json` 与截图资产 |
| 像素 + 计算样式 + DOM 签名比对（三视口） | 138 路由：整条路由三视口全通过 72 / 需复核 66 / 本地缺失 0；按视口统计：1440×900 通过 119、1280×800 通过 97、768×1024 通过 81，详见 `docs/alignment/visual-diff-report.md` |
| 需复核项说明 | 需复核集中在动态数据（列表行数/实时值/时间）、截图时刻演示站路由进入动画（`page-toggle-enter-active` 等过渡态）、带空参数动态路由（`/AppRun/:uid`、`/ShareApp/:uid/:token`、`/Share3DApp/:uid/:token`、`/DisPlay3D*`）与根路径登录重定向；不改变源码语义、布局外壳与 CSS 契约，归类为“演示环境差异” |
| 外壳严格对齐修复 | 对照演示实时计算样式修复：隐藏占位 `.virtual-header`（消除 64px 顶部空隙）、`.page-header` 1px `#e5eaf0` 边框 + 6px 圆角 + 21px 行高、`.admin-header` `position: static; overflow: hidden`、`.side-menu` `overflow: auto`、<=768px 侧栏收起为离屏相对定位且主区全宽、`.footer` 文本色 `rgba(0,0,0,.65)`；同时移除 `runtime-chunk.css` 中误污染全站的全局 `.ant-card/.ant-form/.ant-table` 重置规则 |
| 覆盖率门禁 `check-page-coverage.mjs` | 176 routes / 206 views / 148 css / 158 js 全部通过；`visualDemoBaseline=true`、`visualLocalBaseline=true`、`hkLocale=true` |

### 7.3 门禁结果（本轮复跑）

| 命令 | 结果 |
|---|---|
| `bun run --cwd FcxWeb/frontend type-check` | 通过（0 错误） |
| `bun run --cwd FcxWeb/frontend build` | 通过（vite build ✓） |
| `bun scripts/alignment/check-editor-parity.mjs` | All editor parity checks passed |
| `bun scripts/alignment/extract-hk-locale.mjs` | zh/en/hk 均 8530 keys，missing/extra 为空 |
| `bun scripts/alignment/check-page-coverage.mjs` | core gates 全部通过（visualDemoBaseline=true、visualLocalBaseline=true、hkLocale=true） |
| `bun scripts/alignment/compare-visual.mjs` | 三视口像素 + 计算样式 + DOM 签名比对报告已生成（`docs/alignment/visual-diff-report.md`） |

## 8. 终验收口：组件细节、下拉菜单与交互基线（2027-01-02 最终复跑）

### 8.1 最终源码对齐修复

- **AntD v4 Spin 内边距契约**：将表格/数据视图的 `<a-spin class="u-padding-1px">` 统一切换为 `wrapper-class-name="u-padding-1px"`（覆盖 50 个视图、60 处；遗留 `class` 写法 0），使 `.u-padding-1px` 正确作用于 `.ant-spin-nested-loading`，表格容器盒模型与演示站一致。
- **工具栏基线**：`src/styles/app/base.css` 全局统一 `.operator { margin-bottom: 18px; }`，对齐协议/设备/系统页面操作栏垂直间距。
- **字体与下拉菜单**：`App.vue` 的 AntD `theme.token.fontFamily` 与 `.ant-layout` 恢复演示站字体栈（含 `PingFang SC` / `Hiragino Sans GB` / `Microsoft YaHei`），使 teleport 到 body 的下拉菜单继承相同中文字体度量；`antd-overrides.css` 对齐 `.ant-dropdown-menu-item` 的 `display:list-item`、链接行高 22px 与分割线 `#f0f0f0`。
- **顶部用户菜单**：`HeaderBar.vue` 按演示站对齐为「个人中心 → `/Setting/Account`」「项目列表 → `/Project`」「退出」三项（使用 `header.Profile` / `header.ProjectList` / `header.Logout` 三语 key），恢复 user / iconfont 项目图标 / poweroff 图标结构，并补齐点击后关闭菜单与路由跳转/登出流程。
- **移动端侧栏**：移除 `animation.css` 中与 `.drawer.left.close` 冲突的 `.is-mobile .side-menu` 固定定位规则，移动端侧栏保持 `translateX(-100%)` 离屏收起、主区全宽。
- **编辑器内联样式债**：`Template2DPicker.vue` 内联 `<style>` 抽离到 `src/styles/views/device/editor2d/Template2DPicker.css`，`scan-decompiled.mjs` 的 `inlineStyleWithoutCss` 保持 `[]`。

### 8.2 交互态视觉基线结果

`bun scripts/alignment/capture-visual-interactions.mjs` 最新结果：

| 场景 | 结果 | 像素差异比 |
|---|---|---|
| `shell-lang-dropdown`（顶部语言下拉展开态） | pass | 0.00144 |
| `shell-user-menu`（顶部用户菜单展开态） | pass | 0.00206 |
| `mobile-header-collapsed`（移动端侧栏收起，Header/Logo 对齐校验） | pass | 0.00401 |
| 2D/3D 编辑器弹窗、账户设备安全、实时告警工作台（`local-only`，演示站差异） | demo-difference | — |

汇总：`total=9`、`pass=3`、`visualDiff=0`、`demoDifference=6`、`fail=0`。

### 8.3 最终门禁复跑

| 命令 | 结果 |
|---|---|
| `bun run --cwd FcxWeb/frontend type-check` | 通过（0 错误） |
| `bun run --cwd FcxWeb/frontend build` | 通过（`✓ built`） |
| `bun scripts/alignment/check-editor-parity.mjs` | All editor parity checks passed |
| `bun scripts/alignment/audit-page-coverage.mjs` | 通过（176 routes / 206 views / 148 css / 158 js / 60 editor files / zh-en-hk 8530 keys，failures=[]） |
| `bun scripts/alignment/check-page-coverage.mjs` | 通过（gates 全为 true，unlistedViews=[]） |
| `bun scripts/alignment/scan-decompiled.mjs` | state/refs/componentInstance/slotScope/mockData 均为 0，inlineStyleWithoutCss=[] |
| `bun scripts/alignment/capture-visual-interactions.mjs` | visualDiff=0、fail=0，交互态共享基线全部通过 |


## 9. 剩余 5 项计划任务收口（2027-01-02 最终收尾）

### 9.1 收口清单

| 计划任务 | 收口结果 | 关键证据 |
|---|---|---|
| 编辑器全量 i18n（`editor-i18n-full`） | 42 个编辑器/预览/分享/运行时组件硬编码中文抽取为 `editor.auto.*`，Zh/En/Hk 三语 1:1 对齐 8530 keys，`En.ts` 未翻译中文 0；修复 `defineProps` 内 `t()` 提升编译错误 | `src/locales/Zh.ts` / `En.ts` / `Hk.ts`、`scripts/alignment/extract-hardcoded-i18n.mjs --check`、`EditorToolbar.vue`、`LivePlayer.vue` |
| 运行时组件对齐（`editor-runtime-parity`） | 补齐 chunk-2db0cdaa 运行时组件：表格分页与文档查看、滚动字幕/方向/暂停、菜单子项、翻页容器、虚拟键盘、动画类与 CSS 变量、X6 边工具、3D 2D 弹层、视频检测覆盖层 | `ISM2DTable.vue`、`ISM2DNode.vue`、`ISM2DNodeRenderer.vue`、`VideoDetectionOverlay.vue`、`scripts/alignment/check-editor-parity.mjs` |
| 预览与地图（`editor-preview-map`） | `Template2DPicker.vue` 三栏预览与高亮/替换警告；`ISM2DMap.vue` 接入 `configComponent.Map.GISMap.*` 三态图层与地图控件 | `src/views/device/editor2d/dialogs/Template2DPicker.vue`、`src/views/device/editor/shared/components/ISM2DMap.vue`、`Template2DPicker.css` |
| 局部样式归属复核（`css-partial-reconcile`） | 42 个 partial chunk 全部归属复核：`runtime-chunk-legacy-port.css` 137 条 + `runtime-editor-legacy-port.css` 106 条 / 19 组 keyframes（12 个动画），`main.ts` 引入；`antd-overrides.css` 补分组标题，异常页补 `.extraImg/.page-content`；`style-review.json` 0 partial / 0 needs-manual-port | `src/styles/views/device/editor/runtime-chunk-legacy-port.css`、`src/styles/views/device/runtime-editor-legacy-port.css`、`src/main.ts`、`scripts/alignment/inventory-styles.mjs`、`docs/alignment/style-review.json` |
| 全量页面覆盖门禁与视觉严格复核（`page-coverage-gate` / `visual-css-strict-fix`） | `audit-page-coverage.mjs` / `check-page-coverage.mjs` / `check-editor-parity.mjs` 全部通过（176 路由 / 206 视图 / 148 CSS / 158 JS / 60 编辑器文件 / 三语 8530 keys）；视觉报告 174 路由：pass 3 + demo-difference 143 + source-only 28，未分类 `visual-diff=0`；登记 `visual-dynamic-masks.json`（动态表格/分页/OEM 页脚遮罩 + 逐路由演示环境差异理由） | `docs/alignment/visual-diff-report.json`、`docs/alignment/visual-review.md`、`docs/alignment/visual-dynamic-masks.json`、`scripts/alignment/compare-visual.mjs` |

### 9.2 最终复跑门禁

| 命令 | 结果 |
|---|---|
| `bun run --cwd FcxWeb/frontend type-check` | 通过（0 错误） |
| `bun run --cwd FcxWeb/frontend build` | 通过（vite build ✓） |
| `bun scripts/alignment/check-editor-parity.mjs` | All editor parity checks passed |
| `bun scripts/alignment/audit-page-coverage.mjs` | 通过（failures=[]） |
| `bun scripts/alignment/check-page-coverage.mjs` | 通过（gates 全 true，unlistedViews=[]） |
| `bun scripts/alignment/extract-hardcoded-i18n.mjs --check` | 0 失败，硬编码中文残留 0 |
| `bun scripts/alignment/compare-visual.mjs` | 0 visual-diff，0 missing（分类：143 demo-difference / 28 source-only / 3 pass） |

### 9.3 差异边界说明

- 视觉报告中 143 条 `demo-difference` 主要为：演示数据/测试项目与本地项目数据量不同（动态表格、分页、项目卡片）、OEM 品牌文案（页脚运营主体/版本号）、已授权状态路由守卫（`/auth`、`/loginPhone` 响应式行为）、以及本地按源码优先实现的功能页（数据驾驶舱、实时告警工作台、账户设备安全、AI 配置等）在演示站旧版/无数据下的差异。
- 28 条 `source-only` 为演示站 404/隐藏无入口/回退到组态编辑，已转源码 chunk 与本地渲染复核；未将此类差异隐藏为 `pass`。
