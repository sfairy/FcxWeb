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
| 样式 chunk 归类 | — | 145 个页面 chunk：89 high-similarity / 42 partial / 14 confirmed-no-change / 0 needs-manual-port | 已闭环 |
| 静态资源 | img/images 原路径缺失 | images 0 / img 0 / ISM 2663 / ism3d 3 / license 12 / amis 798 / fonts 24 / luckysheet 47 / jessibuca 3 / player 3 / company 1 全部缺失 0；`static/css`、旧 `static/js` 编译产物按计划不恢复 | 通过 |
| mockData | 2 处 | 0 | 已归零 |
| slotScope | 66 个视图 | 0 | 已归零 |
| `__state` / `__refs` / `componentInstance` | 4753 / 842 / 5595 | 0 / 0 / 0 | 已归零 |
| `DynamicValue` / `DynamicRecord` | 6644 / — | 6650 / 39（仅 `views/features/components` 统计范围） | 记录豁免（见第 4 节） |
| i18n key | — | `Zh.ts` 与 `En.ts` 5889 个 key 完全一致（差集 0） | 通过 |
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
