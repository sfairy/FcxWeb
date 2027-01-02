# 全仓对齐差异总表与阶段结论

更新时间：2026-01-02

## P0 外壳 / 主题 / 资源 / 路由别名

| 项 | 修复前 | 处理 | 证据/位置 |
|---|---|---|---|
| 外壳类名与结构 | `.fcxweb-layout/.fcxweb-header/.fcxweb-sider/...` | 已替换为演示的 `.admin-layout/.side-menu/.admin-header/.page-header/.footer` 及 `.assistant-fab/.assistant-panel` | `src/layouts/BasicLayout.vue`、`src/layouts/components/*.vue`、`docs/alignment/demo-shell-notes.md` |
| 主题 token | `App.vue` 硬编码 `#1890ff`；setting 默认 `#1890ff`/hideSetting/footerLinks 空 | `App.vue` 从 setting store 取主色并配置 AntD4 `components` token；默认 `#13c2c2`、`systemName=ISM 组态监控软件`、页脚默认 `2021  All rights reserved` | `src/App.vue`、`src/stores/setting.ts`、`docs/alignment/style-tokens.md` |
| 全局 CSS 与 145 chunk | 仅 6 个页面 chunk 高相似，缺失选择器多 | 12 个内联 scoped 样式抽取到 `styles/views/**`；`port-legacy-styles.mjs` 从 145 chunk（去重 96 份）补齐当前源码仍在引用的 647 条规则至 `legacy-port.css` | `src/styles/legacy-port.css`、`scripts/alignment/port-legacy-styles.mjs` |
| 旧静态资源路径 | `img` 缺 1136、`images` 原路径缺 36、`ISM` 缺 2663、`ism3d` 缺 3、`license` 缺 12、`amis` 缺 691 | 已恢复：images 2432/36 缺失 0、img 1136、ISM 2663、ism3d 3、license 12、amis 798、fonts/luckysheet/jessibuca/player/company 全部命中；`static/css` 与原 webpack `static/js` 编译产物按计划不恢复 | `docs/alignment/asset-map.json`、`public/static/**` |
| `/DeviceModel` 别名 | 包装 `protocol/ModbusModel.vue`（与 `/DeviceModel/ModbusModel` 重复） | 改为包装 `device/DeviceLibraryConfig.vue`（区域/设备树），`ModbusModel` 仅保留在 `/DeviceModel/ModbusModel` | `src/views/device/DeviceModel.vue` |
| `/Application` | 包装 `DisplayModelList.vue` | 演示实测 `/Application` 即「应用列表」卡片页，保留包装并核对 `.vue` 真实接口 | `src/views/system/Application.vue` |
| `mockData` | `DisplayModelList.vue`、`DigitalTwin.vue` 含 `mockData = []` | 已删除无用 mock 声明/setter/赋值，全仓 `mockData` 归零 | `rg mockData src/views src/features` 无结果 |
| 设备树写操作 | `DeviceLibraryConfig.vue` 的 `addZone/addDevice/removeSelected` 仅 `message.info` 占位 | 接入 `/monitorAdd`、`/monitorAllDel` 并刷新树；`/monitorDel`、`/monitorEdit` 由后端已注册能力支撑 | `src/views/device/DeviceLibraryConfig.vue` |

## 包装/短视图核对结论

| 视图/包装 | 路由 | 结论 |
|---|---|---|
| `device/DeviceModel.vue` | `/DeviceModel` | 重指向 `DeviceLibraryConfig.vue`（设备树/区域）；演示 `/DeviceModel` 仅页头「数据模型」+ 空内容，避免与 Modbus 模型列表重复 |
| `system/Application.vue` | `/Application` | 保留包装 `device/DisplayModelList.vue`；演示后台为「应用列表」卡片（创建应用/设计/运行/更多） |
| `ops/MaintenancePlan/Repair/WorkOrder/MyWorkOrder/DeviceArchive.vue`（含 5 个 hidden_*） | `/Maintenance/*` | 保留包装 `ops/Maintenance.vue`；`MaintenanceLogic.mode` 按 `$route.path`/`$route.name` 切换 plan/repair/workOrder/myWorkOrder/archive，标题、统计、列与接口不同，演示 5 条带前缀路由均有真实数据 |
| `video/VideoManager.vue` | `/VideoManager` | 保留包装 `./VideoList.vue` |
| `device/DataPush.vue` | 数据接口 | 保留包装 `./DataTemplate.vue` |
| `reporting/Reporting.vue`、`hidden_Download` | 数据报表/下载 | 保留包装 `./ReportTemplateContent.vue` |
| `protocol/Network.vue` | 网络中心 | 保留包装 `./FcxWebNetwork.vue`（演示 `/Network/FcxWebNetwork` 404，按原项目保留） |
| `system/Setting.vue` | 设置中心 | 保留包装 `./SystemParams.vue` |
| `ops/Journal.vue` | 系统日志 | 保留包装 `./RuntimeJournal.vue` |
| 协议短包装：`Dlt645ModelData/Cjt188ModelData/OpcuaNodeid/Iec61850Nodeid/BacnetNodeid/Hj212Nodeid.vue` | 各协议数据配置 | 共享 `components/protocol/ProtocolNodeIdPage.vue`；`FinsModelData.vue` 共享 `FinsModelDataPage.vue`；`Iec104ModelData.vue` 包装 `device/Iec104TemplateData.vue` |

## 4 个未直接挂路由视图归属

| 视图 | 归属 |
|---|---|
| `views/device/Display2DCellView.vue` | `DisplayEditor.vue`、`Display2DScene.vue` 的子组件 |
| `views/device/Display2DScene.vue` | `Display2DPreview.vue` 的子组件 |
| `views/device/DisplayModelList.vue` | `/Application` 包装目标 |
| `views/reporting/ReportTemplateContent.vue` | `/Reporting`、`hidden_Download` 包装目标 |

## 逐领域页面与验收结论（2026-01-02 收口）

| 批次 | 范围 | 结论 | 子清单 |
|---|---|---|---|
| A | 认证/授权/错误页 | aligned | `docs/alignment/batches/batch-A-auth-errors.md` |
| B | 运维/告警/日志/维护/流程 | aligned（21 条演示 404 路径 confirmed-no-change） | `docs/alignment/batches/batch-B-ops.md` |
| C | 系统管理 13 页 | aligned | `docs/alignment/batches/batch-C-system.md` |
| D | 设备/2D/3D 组态 29 页 | aligned | `docs/alignment/batches/batch-D-device.md` |
| E | 协议模块 62 页 | aligned | `docs/alignment/batches/batch-E-protocol.md` |
| F | 报表/历史数据/数据仓库 | aligned | `docs/alignment/batches/batch-F-reporting.md` |
| G | 视频 6 页 + 播放器 | aligned | `docs/alignment/batches/batch-G-video.md` |
| H | AI 2 页 + features | aligned | `docs/alignment/batches/batch-H-ai.md` |

- `route-matrix.json`：176 条路由，154 `aligned` + 22 `confirmed-no-change`，`pending` 0。
- 结构债：`slotScope`、`__state/__refs/componentInstance`、`mockData`、内联 `<style>` 块全部归零；`DynamicValue/DynamicRecord` 保留为迁移期类型别名并在 `tech-debt.json.exemptions` 记录。
- 样式：148 个 legacy chunk 归类为 144 high-similarity / 3 global / 1 confirmed-no-change（`style-review.json`）/ 0 partial / 0 needs-manual-port；42 个 partial chunk 已通过 `runtime-chunk-legacy-port.css`（137 条）与 `runtime-editor-legacy-port.css`（106 条 + 19 组 keyframes）回收。
- 接口：`api-matrix.json` 显示 `missingInBackend=0`、`unresolvedRequestCalls=0`。
- 验收门禁：`type-check`、`vite build`、`go test ./...` 全部通过；详见 `docs/alignment/final-report.md`。

## 遗留与豁免

- `DynamicValue` / `DynamicRecord` 类型收窄为渐进项，不影响行为与构建。
- 旧 `static/css` 与原 webpack `static/js` 编译产物按计划不恢复（`asset-map.json` 中 css/js 缺失为预期项）。

## 终验收口（2027-01-02 最终复跑）

- **Spin 容器盒模型**：表格/数据视图 `a-spin` 的 `u-padding-1px` 改为 `wrapper-class-name`（50 个视图、60 处，旧写法 0），`.ant-spin-nested-loading` padding 与演示站一致。
- **工具栏与字体**：全局 `.operator { margin-bottom:18px; }`；AntD `theme.token.fontFamily`、`.ant-layout` 与 body 恢复 `PingFang SC` 字体栈，下拉菜单 portal 字体度量对齐演示站。
- **顶部下拉菜单**：语言下拉选中/悬停配色与宽度对齐；用户菜单对齐为「个人中心 / 项目列表 / 退出」，补齐 `/Setting/Account`、`/Project` 锚点与登出流程，分割线 `#f0f0f0`、菜单项 `list-item` 与链接行高 22px。
- **移动端与编辑器细节**：移除 `.is-mobile .side-menu` 固定定位冲突，侧栏离屏收起保持；`Template2DPicker` 内联样式抽离到 `src/styles/views/device/editor2d/Template2DPicker.css`，内联样式债 0。
- **交互态基线**：`visual-interactions.json` 最新汇总 `total=9 / pass=3 / visualDiff=0 / demoDifference=6 / fail=0`；语言下拉 `0.00144`、用户菜单 `0.00206`、移动端 Header `0.00401` 均通过。
- **最终门禁**：`type-check`、`vite build`、`check-editor-parity`、`audit-page-coverage`、`check-page-coverage`、`scan-decompiled` 全部通过；`scan-decompiled` 中 `state/refs/componentInstance/slotScope/mockData` 为 0、`inlineStyleWithoutCss=[]`。


## 剩余 5 项计划任务收口（2027-01-02 最终收尾）

- **编辑器三语**：42 个编辑器/预览/分享/运行时组件硬编码中文全部抽取为 `editor.auto.*`；Zh/En/Hk 各 8530 keys 1:1 对齐，`extract-hardcoded-i18n.mjs --check` 0 失败。
- **运行时组件**：补齐 chunk-2db0cdaa 表格分页/文档查看、滚动字幕、菜单子项、翻页容器、虚拟键盘、动画类、X6 边工具、3D 2D 弹层、视频检测覆盖层；`check-editor-parity.mjs` 全通过。
- **预览与地图**：`Template2DPicker.vue` 三栏预览/highlight/替换警告；`ISM2DMap.vue` 接入 `configComponent.Map.GISMap.*` 三态图层与控件。
- **局部样式归属**：42 个 partial chunk 复核完成，新增运行时样式移植文件并由 `main.ts` 引入；`style-review.json` 0 partial / 0 needs-manual-port。
- **门禁与视觉**：`audit-page-coverage.mjs` / `check-page-coverage.mjs` / `check-editor-parity.mjs` 全部通过；视觉报告 174 路由 `visual-diff=0`（3 pass / 143 demo-difference / 28 source-only），动态遮罩与逐路由差异理由登记于 `visual-dynamic-masks.json` 与 `visual-review.md`。
