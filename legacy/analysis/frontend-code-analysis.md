# Frontend 全量代码级分析报告

> 自动生成：`node tools/reverse/analyze_frontend.js --markdown docs/analysis/frontend-code-analysis.md`

## 概览

- 扫描代码/配置文件：**286**（Vue 177 / JS 104 / JSON 5）
- 总行数：**140562**；模板 23574 / 脚本 93341 / 样式 9889
- 模板编译错误：0

## 架构数据流

```mermaid
flowchart LR
  Entry[Main.js] --> App[App.vue]
  App --> Router[Router/Index.js]
  Router --> Layout[BasicLayout / BlankLayout]
  Router --> Views[views/* 业务页面]
  Layout --> Store[Store 模块]
  Views --> Components[components/*]
  Views --> Api[api/Index.js]
  Components --> Api
  Api --> Services[api/services/*Api.js]
  Services --> Request[api/services/Request.js]
  Request --> Backend[Backend /routes]
  Views --> Utils[utils/modules/*]
```

## 分域统计

| 业务域 | 文件数 | 行数 | 非 PascalCase 文件 | 单字母 | 编号合成名 | 通名声明 | 压缩默认导出 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| views/protocol | 62 | 22447 | 0 | 0 | 0 | 0 | 0 |
| api/services | 38 | 18817 | 0 | 0 | 0 | 0 | 0 |
| utils/modules | 38 | 8286 | 0 | 0 | 0 | 0 | 0 |
| views/ops | 26 | 16528 | 0 | 0 | 0 | 0 | 0 |
| views/device | 22 | 12431 | 0 | 0 | 0 | 0 | 0 |
| components/common | 13 | 2725 | 0 | 0 | 0 | 0 | 0 |
| views/system | 13 | 4861 | 0 | 0 | 0 | 0 | 0 |
| views/reporting | 12 | 8873 | 0 | 0 | 0 | 0 | 0 |
| components/device | 5 | 5592 | 0 | 0 | 0 | 0 | 0 |
| store/modules | 5 | 441 | 0 | 0 | 0 | 0 | 0 |
| views/auth | 5 | 1124 | 0 | 0 | 0 | 0 | 0 |
| views/video | 5 | 1818 | 0 | 0 | 0 | 0 | 0 |
| components/report | 4 | 2631 | 0 | 0 | 0 | 0 | 0 |
| (root) | 2 | 50 | 0 | 0 | 0 | 0 | 0 |
| components/video | 2 | 1673 | 0 | 0 | 0 | 0 | 0 |
| views/ai | 2 | 2219 | 0 | 0 | 0 | 0 | 0 |
| api/Index.js | 1 | 78 | 0 | 0 | 0 | 0 | 0 |
| api/User.js | 1 | 105 | 0 | 0 | 0 | 0 | 0 |
| components/ChartPanel.vue | 1 | 57 | 0 | 0 | 0 | 0 | 0 |
| components/LuckysheetPanel.vue | 1 | 78 | 0 | 0 | 0 | 0 | 0 |
| components/MenuTree.vue | 1 | 61 | 0 | 0 | 0 | 0 | 0 |
| components/Registry.js | 1 | 49 | 0 | 0 | 0 | 0 | 0 |
| components/ThreeViewer.vue | 1 | 75 | 0 | 0 | 0 | 0 | 0 |
| components/VideoPlayer.vue | 1 | 136 | 0 | 0 | 0 | 0 | 0 |
| config/MenuConfig.json | 1 | 443 | 0 | 0 | 0 | 0 | 0 |
| config/MenuTitles.json | 1 | 139 | 0 | 0 | 0 | 0 | 0 |
| config/OptMenuConfig.json | 1 | 425 | 0 | 0 | 0 | 0 | 0 |
| config/UiRoutes.json | 1 | 12229 | 0 | 0 | 0 | 0 | 0 |
| config/UserMenuConfig.json | 1 | 99 | 0 | 0 | 0 | 0 | 0 |
| constants/Routes.js | 1 | 1028 | 0 | 0 | 0 | 0 | 0 |
| directives/DragModal.js | 1 | 48 | 0 | 0 | 0 | 0 | 0 |
| directives/Fullscreen.js | 1 | 17 | 0 | 0 | 0 | 0 | 0 |
| directives/Permission.js | 1 | 21 | 0 | 0 | 0 | 0 | 0 |
| layouts/BasicLayout.vue | 1 | 262 | 0 | 0 | 0 | 0 | 0 |
| layouts/BlankLayout.vue | 1 | 16 | 0 | 0 | 0 | 0 | 0 |
| locales/CronEditorI18n.js | 1 | 93 | 0 | 0 | 0 | 0 | 0 |
| locales/En.js | 1 | 3220 | 0 | 0 | 0 | 0 | 0 |
| locales/Index.js | 1 | 19 | 0 | 0 | 0 | 0 | 0 |
| locales/LocalizationMessages.js | 1 | 5705 | 0 | 0 | 0 | 0 | 0 |
| locales/RecipeI18n.js | 1 | 453 | 0 | 0 | 0 | 0 | 0 |
| locales/Zh.js | 1 | 3220 | 0 | 0 | 0 | 0 | 0 |
| mixins/Index.js | 1 | 23 | 0 | 0 | 0 | 0 | 0 |
| mixins/PopupContainer.js | 1 | 48 | 0 | 0 | 0 | 0 | 0 |
| mixins/VueCropper.js | 1 | 132 | 0 | 0 | 0 | 0 | 0 |
| router/Index.js | 1 | 1680 | 0 | 0 | 0 | 0 | 0 |
| store/Index.js | 1 | 23 | 0 | 0 | 0 | 0 | 0 |
| utils/Request.js | 1 | 55 | 0 | 0 | 0 | 0 | 0 |
| utils/Runtime.js | 1 | 9 | 0 | 0 | 0 | 0 | 0 |

## 分域职责与数据流分析

- **入口装配与路由**：`Main.js` 显式挂载 `App.vue`、Vuex `Store/Index.js`、Vue Router `Router/Index.js`、i18n 与权限/全屏指令；路由表由 `config/UiRoutes.json` 与 `Router/Index.js` 共同描述，按业务域懒加载 `views/<domain>/*.vue`，通过 `BasicLayout`/`BlankLayout` 承载。
- **认证与权限（views/auth、store/modules、api/User.js）**：登录页经 `api/services/AuthApi.js` 或 `api/User.js` 获取令牌，`Request.js` 统一写入 Cookie/Authorization，`authMode` 控制鉴权头；路由守卫与 `directives/Permission.js` 做菜单/按钮级权限校验。
- **设备域（views/device、components/device、api/services/CustomDataApi.js）**：`DataTemplate.vue` 作为自定义数据模板入口，`DataPush.vue`/`DeviceModel.vue`/`DeviceCustomData.vue` 等薄包装视图复用模板；`IsmDeviceConfig.vue`（3,064 行）承载设备配置树、点位映射与表单联动，是设备域最高复杂度节点；`Gb28181Device.vue` 负责国标设备管理入口。
- **协议域（views/protocol、api/services/*ProtocolApi.js）**：按协议族分为 Modbus、BACnet、MQTT、OPC UA、IEC104、IEC61850、HJ212、CJT188、DLT645、FINS、SL651、SNMP、S7/EthernetIP/DataInterface 等建模页，均复用“列表 Model → 新增/编辑 Add/Data → 详情 Detail → NodeId 点位”的分层交互；`Gb28181DeviceManager.vue` 处理国标设备/通道/录像控制；大量 140–200 行 CRUD 服务存在模式重复，后续可抽象协议公共表单策略。
- **运维域（views/ops、api/services/FlowApi.js、MaintenanceApi.js、RuntimeLogApi.js）**：`FlowManager.vue`（流程编排，原编号合成标识符 586 处）包含画布节点、属性面板、流程保存/调试状态机；`Maintenance*.vue` 由 `Maintenance.vue` 按路由模式复用（计划/报修/工单/档案）并以薄包装视图承接；`RuntimeJournal.vue`/`OperationJournal.vue` 负责运行日志与操作审计，`PluginManager.vue`/`TaskPlan.vue`/`IsmScripts.vue` 管理插件、任务计划与脚本。
- **报表域（views/reporting、utils/modules/UniverReportEditor.js、CustomReportApi.js）**：`CustomReportDesigner.vue`（3,539 行）与 `CustomReportPreview.vue` 组合电子表格设计器与预览渲染，依赖 `UniverReportEditor.js`（8k+ 行）、`SpreadsheetFormulaEngine.js`（9k+ 行）、`FormulaParser.js`（7k+ 行）完成公式解析/计算与导入导出；为全站行数与计算密度最高区域，重构时需避免重命名公共工作簿接口，关注主线程公式计算与大数据集渲染性能。
- **系统管理域（views/system、views/auth、api/services/SystemApi.js）**：用户、角色、项目、菜单、系统参数、系统数据与网络配置页面；`SystemParams.vue`/`RoleManager.vue`/`Project.vue` 以表单抽屉 + 表格 CRUD 为主，权限点与菜单配置联动。
- **视频与 AI 域（views/video、views/ai、components/video/EasyPlayer.js）**：视频列表/分析/告警/分屏与 `VideoScreen.vue` 播放承载；`EasyPlayer.js` 承接播放器生命周期；`AiGenerate.vue`/`AiHelp.vue` 聚合 AI 模型配置、流式会话与模板生成，依赖 `AiApi.js` 长超时请求。
- **共享层（components/common、layouts、directives、mixins、utils、store）**：`components/common/*` 提供通用编辑器/查询控件/图标/弹窗等基础件，`Registry.js` 统一注册；`layouts/*` 承担侧边菜单与面包屑；`utils/modules/*` 含日期/加密/公式/文件/导出等纯函数；`store/modules/*` 管理账号、权限、菜单与字典状态。
- **API 层（api/services/*、utils/Request.js）**：38 个服务模块按业务域划分，统一经 `Request.js` 的 axios 实例发送请求并处理响应结构/错误提示；`api/Index.js` 汇总导出。

## 重点复杂文件人工复核

| 文件 | 职责 | 关键依赖 | 命名与重构影响 |
| --- | --- | --- | --- |
| `views/ops/FlowManager.vue` | 可视化流程编排、节点属性与运行调试 | `flowApi`、`FlowComponentCatalog.js`、`FlowComponentMeta.js` | 原 586 处编号合成标识符，重构后节点/回调状态均语义化；保留流程 DTO 外部字段与节点类型字符串，需回归画布保存/调试 |
| `components/device/IsmDeviceConfig.vue` | 设备配置树、采集参数与点位绑定 | `customDataApi`/设备 API、树组件 | 3,064 行单文件，表单/树状态密集；重命名后统一局部语义名，保留后端字段与设备协议键 |
| `views/reporting/CustomReportDesigner.vue` | 自定义报表设计器、布局与数据集绑定 | `UniverReportEditor.js`、`customReportApi`、`SpreadsheetFormulaEngine.js` | 3,539 行、原 183 处编号名；保留报表模板 JSON 契约，按设计器/预览共享接口回归 |
| `utils/modules/UniverReportEditor.js` | Univer 工作簿封装、导入导出与事件桥接 | Univer/Luckysheet 第三方 API、`SpreadsheetFormulaEngine.js` | 8k+ 行；只重命名自有绑定，第三方 API/模板公式字段保持原样 |
| `utils/modules/FormulaParser.js` | 报表公式词法/语法解析与求值 | `SpreadsheetFormulaEngine.js` | 7k+ 行、原 220 处编号名；函数名/操作符表与外部公式语法保持兼容 |
| `utils/modules/SpreadsheetFormulaEngine.js` | 表格公式引擎、引用计算与缓存 | `FormulaParser.js`、`UniverReportEditor.js` | 9k+ 行；保留公式函数注册名与单元格引用格式，重命名内部状态/缓存辅助变量 |
| `components/video/Gb28181DeviceManager.vue` | GB28181 设备/通道/录像与推流控制 | `gb28181` 相关 API、视频播放组件 | 1,603 行；保留签约/推流协议字段与路由名，统一设备/通道语义变量 |
| `views/ai/AiGenerate.vue` | AI 生成会话、模型选择与流式结果展示 | `AiApi.js`、`aiStore`/本地状态 | 原 241 处编号名；保留模型/提示词接口字段，重构后按会话/消息/流式回调语义命名 |

## 逐文件清单（100% 覆盖）

| 文件 | 行数 | 主要 Vue 选项 | 导入 | 命名问题 | 职责摘要 |
| --- | ---: | --- | --- | --- | --- |
| `App.vue` | 19 | - | 0 | 无 | 模块/配置 |
| `Main.js` | 31 | - | 10 | 无 | 模块/配置 |
| `api/Index.js` | 78 | - | 39 | 无 | API 服务封装 |
| `api/User.js` | 105 | data | 1 | 无 | API 服务封装 |
| `api/services/AiApi.js` | 71 | - | 2 | 无 | API 服务封装 |
| `api/services/AlarmApi.js` | 40 | - | 2 | 无 | API 服务封装 |
| `api/services/BacnetApi.js` | 142 | - | 4 | 无 | API 服务封装 |
| `api/services/ComliApi.js` | 36 | - | 2 | 无 | API 服务封装 |
| `api/services/CustomDataApi.js` | 74 | - | 4 | 无 | API 服务封装 |
| `api/services/CustomReportApi.js` | 203 | - | 3 | 无 | API 服务封装 |
| `api/services/DataHistoryApi.js` | 342 | - | 4 | 无 | API 服务封装 |
| `api/services/DataRecipeApi.js` | 152 | - | 2 | 无 | API 服务封装 |
| `api/services/DataTemplateApi.js` | 74 | - | 4 | 无 | API 服务封装 |
| `api/services/DisplayModelApi.js` | 113 | - | 2 | 无 | API 服务封装 |
| `api/services/EthernetIpApi.js` | 36 | - | 2 | 无 | API 服务封装 |
| `api/services/FinsApi.js` | 43 | - | 3 | 无 | API 服务封装 |
| `api/services/FlowApi.js` | 711 | - | 10 | 无 | API 服务封装 |
| `api/services/FlowComponentCatalog.js` | 8119 | - | 0 | 无 | API 服务封装 |
| `api/services/FlowComponentMeta.js` | 5418 | - | 2 | 无 | API 服务封装 |
| `api/services/Hj212Api.js` | 159 | - | 4 | 无 | API 服务封装 |
| `api/services/Iec61850Api.js` | 142 | - | 4 | 无 | API 服务封装 |
| `api/services/MaintenanceApi.js` | 64 | - | 2 | 无 | API 服务封装 |
| `api/services/ModbusApi.js` | 227 | - | 4 | 无 | API 服务封装 |
| `api/services/MonitorApi.js` | 156 | data | 2 | 无 | API 服务封装 |
| `api/services/MqttApi.js` | 142 | - | 4 | 无 | API 服务封装 |
| `api/services/OpcuaApi.js` | 142 | - | 4 | 无 | API 服务封装 |
| `api/services/ProjectApi.js` | 37 | - | 2 | 无 | API 服务封装 |
| `api/services/ReportTemplateApi.js` | 120 | - | 4 | 无 | API 服务封装 |
| `api/services/Request.js` | 218 | - | 1 | 无 | API 服务封装 |
| `api/services/RestfulApi.js` | 142 | - | 4 | 无 | API 服务封装 |
| `api/services/RuntimeLogApi.js` | 91 | - | 4 | 无 | API 服务封装 |
| `api/services/S7Api.js` | 142 | - | 4 | 无 | API 服务封装 |
| `api/services/ScriptApi.js` | 91 | - | 4 | 无 | API 服务封装 |
| `api/services/Sl651Api.js` | 36 | - | 2 | 无 | API 服务封装 |
| `api/services/SnmpApi.js` | 195 | - | 4 | 无 | API 服务封装 |
| `api/services/SqlReportApi.js` | 120 | - | 4 | 无 | API 服务封装 |
| `api/services/StaticDataApi.js` | 74 | - | 4 | 无 | API 服务封装 |
| `api/services/SystemApi.js` | 329 | - | 2 | 无 | API 服务封装 |
| `api/services/SystemImageApi.js` | 40 | - | 4 | 无 | API 服务封装 |
| `api/services/UserAuthApi.js` | 88 | - | 2 | 无 | API 服务封装 |
| `api/services/VideoApi.js` | 346 | - | 4 | 无 | API 服务封装 |
| `api/services/VirtualDeviceApi.js` | 142 | - | 4 | 无 | API 服务封装 |
| `components/ChartPanel.vue` | 57 | methods, props, watch | 1 | 无 | 共享组件 |
| `components/LuckysheetPanel.vue` | 78 | data, methods, props, watch | 0 | 无 | 共享组件 |
| `components/MenuTree.vue` | 61 | computed, methods, props | 2 | 无 | 共享组件 |
| `components/Registry.js` | 49 | - | 22 | 无 | 共享组件 |
| `components/ThreeViewer.vue` | 75 | methods, props | 1 | 无 | 共享组件 |
| `components/VideoPlayer.vue` | 136 | computed, methods, props, watch | 2 | 无 | 共享组件 |
| `components/common/AmisEditor.vue` | 154 | components, created, data | 1 | 无 | 共享组件 |
| `components/common/CommonEditor.vue` | 140 | computed, data, methods, mounted, props, watch | 2 | 无 | 共享组件 |
| `components/common/CommonLayout.vue` | 25 | components, computed | 4 | 无 | 共享组件 |
| `components/common/ExceptionPage.vue` | 55 | data, methods, props | 1 | 无 | 共享组件 |
| `components/common/Exp500.vue` | 24 | components, computed | 4 | 无 | 共享组件 |
| `components/common/FlowHelp.vue` | 712 | components, computed, data, methods, mounted | 8 | 无 | 共享组件 |
| `components/common/Iec104ModelNodeId.vue` | 862 | computed, created, data, methods, mounted | 8 | 无 | 共享组件 |
| `components/common/LoginPage.vue` | 127 | components, computed, created, data, methods, mounted | 4 | 无 | 共享组件 |
| `components/common/PageToggleTransition.js` | 20 | props | 0 | 无 | 共享组件 |
| `components/common/PageView.vue` | 196 | components, computed, created, data, methods, mounted, props, watch | 5 | 无 | 共享组件 |
| `components/common/ProjectLayout.vue` | 347 | components, computed, created, data, methods, props, watch | 11 | 无 | 共享组件 |
| `components/common/TextareaWithCount.vue` | 41 | computed, methods, props | 1 | 无 | 共享组件 |
| `components/common/VueHoverMask.vue` | 22 | methods | 1 | 无 | 共享组件 |
| `components/device/DeviceDataModel.vue` | 399 | data, methods, mounted, props | 4 | 无 | 共享组件 |
| `components/device/DeviceTree.vue` | 304 | data, methods, mounted | 2 | 无 | 共享组件 |
| `components/device/DiyDataHistory.vue` | 922 | components, created, data, methods, mounted | 15 | 无 | 共享组件 |
| `components/device/DiyDataHistoryData.vue` | 903 | components, data, methods, mounted | 13 | 无 | 共享组件 |
| `components/device/IsmDeviceConfig.vue` | 3064 | components, data, methods, mounted | 11 | 无 | 共享组件 |
| `components/report/CustomReportDataSourceManager.vue` | 491 | computed, data, methods | 5 | 无 | 共享组件 |
| `components/report/CustomReportExternalControls.vue` | 859 | computed, data, methods, mounted, props, watch | 7 | 无 | 共享组件 |
| `components/report/CustomReportList.vue` | 851 | components, computed, data, methods, mounted | 8 | 无 | 共享组件 |
| `components/report/ReportQueryControls.vue` | 430 | computed, data, methods, mounted, props, watch | 8 | 无 | 共享组件 |
| `components/video/EasyPlayer.js` | 70 | - | 0 | 无 | 共享组件 |
| `components/video/Gb28181DeviceManager.vue` | 1603 | components, computed, created, data, methods, mounted, props, watch | 7 | 无 | 共享组件 |
| `config/MenuConfig.json` | 443 | - | 0 | 无 | 菜单/路由配置 |
| `config/MenuTitles.json` | 139 | - | 0 | 无 | 菜单/路由配置 |
| `config/OptMenuConfig.json` | 425 | - | 0 | 无 | 菜单/路由配置 |
| `config/UiRoutes.json` | 12229 | - | 0 | 无 | 菜单/路由配置 |
| `config/UserMenuConfig.json` | 99 | - | 0 | 无 | 菜单/路由配置 |
| `constants/Routes.js` | 1028 | - | 0 | 无 | 模块/配置 |
| `directives/DragModal.js` | 48 | - | 1 | 无 | 模块/配置 |
| `directives/Fullscreen.js` | 17 | - | 1 | 无 | 模块/配置 |
| `directives/Permission.js` | 21 | - | 2 | 无 | 模块/配置 |
| `layouts/BasicLayout.vue` | 262 | components, computed, methods, watch | 4 | 无 | 布局组件 |
| `layouts/BlankLayout.vue` | 16 | - | 0 | 无 | 布局组件 |
| `locales/CronEditorI18n.js` | 93 | - | 0 | 无 | 国际化资源 |
| `locales/En.js` | 3220 | - | 0 | 无 | 国际化资源 |
| `locales/Index.js` | 19 | - | 4 | 无 | 国际化资源 |
| `locales/LocalizationMessages.js` | 5705 | - | 0 | 无 | 国际化资源 |
| `locales/RecipeI18n.js` | 453 | - | 0 | 无 | 国际化资源 |
| `locales/Zh.js` | 3220 | - | 0 | 无 | 国际化资源 |
| `mixins/Index.js` | 23 | methods | 0 | 无 | 模块/配置 |
| `mixins/PopupContainer.js` | 48 | data, methods | 1 | 无 | 模块/配置 |
| `mixins/VueCropper.js` | 132 | methods, props, watch | 1 | 无 | 模块/配置 |
| `router/Index.js` | 1680 | - | 180 | 无 | 路由表 |
| `store/Index.js` | 23 | - | 7 | 无 | Vuex 状态模块 |
| `store/modules/Account.js` | 71 | - | 0 | 无 | Vuex 状态模块 |
| `store/modules/Permission.js` | 153 | - | 5 | 无 | Vuex 状态模块 |
| `store/modules/Project.js` | 49 | - | 1 | 无 | Vuex 状态模块 |
| `store/modules/Setting.js` | 104 | - | 0 | 无 | Vuex 状态模块 |
| `store/modules/User.js` | 64 | - | 1 | 无 | Vuex 状态模块 |
| `utils/Request.js` | 55 | - | 2 | 无 | 工具模块 |
| `utils/Runtime.js` | 9 | - | 0 | 无 | 工具模块 |
| `utils/modules/AlarmCardAggregator.js` | 79 | - | 0 | 无 | 工具模块 |
| `utils/modules/BindingExpressionResolver.js` | 162 | - | 1 | 无 | 工具模块 |
| `utils/modules/ChartRangeOptions.js` | 200 | - | 4 | 无 | 工具模块 |
| `utils/modules/ChartRenderer.js` | 491 | data | 3 | 无 | 工具模块 |
| `utils/modules/ComponentNormalizer.js` | 18 | - | 0 | 无 | 工具模块 |
| `utils/modules/DateFormat.js` | 12 | - | 1 | 无 | 工具模块 |
| `utils/modules/DateRangeUtils.js` | 35 | - | 2 | 无 | 工具模块 |
| `utils/modules/DateTime.js` | 36 | - | 1 | 无 | 工具模块 |
| `utils/modules/DeviceSecret.js` | 10 | - | 0 | 无 | 工具模块 |
| `utils/modules/EndpointI18nMessages.js` | 995 | data | 0 | 无 | 工具模块 |
| `utils/modules/EndpointLabels.js` | 366 | - | 1 | 无 | 工具模块 |
| `utils/modules/ExcelExportUtils.js` | 111 | - | 2 | 无 | 工具模块 |
| `utils/modules/ExcelTemplateImporter.js` | 334 | - | 6 | 无 | 工具模块 |
| `utils/modules/ExcelToLucky.js` | 16 | - | 0 | 无 | 工具模块 |
| `utils/modules/ExcelWorkbookExporter.js` | 280 | - | 3 | 无 | 工具模块 |
| `utils/modules/ExternalAssetLoader.js` | 105 | - | 3 | 无 | 工具模块 |
| `utils/modules/FilePathUtils.js` | 15 | - | 0 | 无 | 工具模块 |
| `utils/modules/FormulaParser.js` | 824 | - | 3 | 无 | 工具模块 |
| `utils/modules/HeaderAvatar.js` | 42 | computed, props | 0 | 无 | 工具模块 |
| `utils/modules/HistoryDataSeries.js` | 116 | - | 3 | 无 | 工具模块 |
| `utils/modules/I18nMessageUtils.js` | 16 | - | 0 | 无 | 工具模块 |
| `utils/modules/IMenu.js` | 110 | computed, methods, props | 2 | 无 | 工具模块 |
| `utils/modules/MenuStorage.js` | 19 | - | 0 | 无 | 工具模块 |
| `utils/modules/PageFooter.js` | 54 | props | 0 | 无 | 工具模块 |
| `utils/modules/PasswordPolicy.js` | 6 | - | 0 | 无 | 工具模块 |
| `utils/modules/ReportBindingUtils.js` | 342 | - | 3 | 无 | 工具模块 |
| `utils/modules/ReportExcelExporter.js` | 801 | - | 9 | 无 | 工具模块 |
| `utils/modules/ReportTemplateWorkbook.js` | 147 | - | 3 | 无 | 工具模块 |
| `utils/modules/SceneDefaults.js` | 12 | - | 0 | 无 | 工具模块 |
| `utils/modules/SceneEnvironmentPresets.js` | 136 | - | 0 | 无 | 工具模块 |
| `utils/modules/ScreenSizeUtils.js` | 108 | - | 1 | 无 | 工具模块 |
| `utils/modules/Sm4Crypto.js` | 54 | - | 1 | 无 | 工具模块 |
| `utils/modules/SpreadsheetFormulaEngine.js` | 660 | - | 7 | 无 | 工具模块 |
| `utils/modules/SpreadsheetFormulaFunctions.js` | 143 | - | 0 | 无 | 工具模块 |
| `utils/modules/UniverReportEditor.js` | 1362 | - | 13 | 无 | 工具模块 |
| `utils/modules/UpgradeAlert.js` | 18 | - | 1 | 无 | 工具模块 |
| `utils/modules/UuidGenerator.js` | 12 | - | 1 | 无 | 工具模块 |
| `utils/modules/WebrtcStreamUtils.js` | 39 | - | 0 | 无 | 工具模块 |
| `views/ai/AiConfig.vue` | 336 | data, methods, mounted, watch | 4 | 无 | 业务视图页面 |
| `views/ai/AiGenerate.vue` | 1883 | components, computed, data, methods, mounted, props, watch | 16 | 无 | 业务视图页面 |
| `views/auth/AccessToken.vue` | 141 | created, data, methods | 3 | 无 | 业务视图页面 |
| `views/auth/AuthPage.vue` | 18 | components | 1 | 无 | 业务视图页面 |
| `views/auth/Login.vue` | 231 | components, computed, created, data, methods, mounted | 9 | 无 | 业务视图页面 |
| `views/auth/LoginPhone.vue` | 520 | components, computed, created, data, methods | 9 | 无 | 业务视图页面 |
| `views/auth/SystemAuth.vue` | 214 | components, computed, created, data, methods | 6 | 无 | 业务视图页面 |
| `views/device/AmisEditor.vue` | 18 | components | 1 | 无 | 业务视图页面 |
| `views/device/DataPush.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/device/DataRecipe.vue` | 2063 | components, computed, data, methods, mounted, props, watch | 10 | 无 | 业务视图页面 |
| `views/device/DataTemplate.vue` | 243 | components, created, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/device/DeviceCustomData.vue` | 702 | components, created, data, methods, mounted | 5 | 无 | 业务视图页面 |
| `views/device/DeviceLibraryConfig.vue` | 1022 | data, methods, props | 2 | 无 | 业务视图页面 |
| `views/device/DeviceModel.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/device/DigitalTwin.vue` | 372 | components, created, data, methods | 5 | 无 | 业务视图页面 |
| `views/device/DisplayModelList.vue` | 836 | components, created, data, methods, mounted | 5 | 无 | 业务视图页面 |
| `views/device/Gb28181Device.vue` | 605 | computed, created, data, methods, mounted, props | 7 | 无 | 业务视图页面 |
| `views/device/Iec104DataTemplate.vue` | 227 | components, created, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/device/Iec104TemplateData.vue` | 649 | components, computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/device/ModbusDataTemplate.vue` | 227 | components, created, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/device/ModbusRegister.vue` | 1377 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/device/ModbusTemplateData.vue` | 770 | components, computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/device/RestfulData.vue` | 1092 | computed, created, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/device/RestfulModel.vue` | 347 | components, created, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/device/StaticDataAdd.vue` | 300 | components, computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/device/StaticDataDetail.vue` | 146 | components, computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/device/UserDisplayModelList.vue` | 93 | components, computed, created, data, methods, mounted, watch | 7 | 无 | 业务视图页面 |
| `views/device/VirtualDevice.vue` | 347 | components, created, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/device/VirtualDeviceData.vue` | 967 | created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/ops/AlarmHistory.vue` | 661 | components, created, data, methods, mounted | 10 | 无 | 业务视图页面 |
| `views/ops/AlarmRestoreMask.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/AlarmStrategy.vue` | 288 | components, created, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/ops/AlarmTipsSetting.vue` | 898 | components, created, data, methods | 6 | 无 | 业务视图页面 |
| `views/ops/Dashboard.vue` | 2294 | computed, created, data, methods, mounted, watch | 9 | 无 | 业务视图页面 |
| `views/ops/Error403.vue` | 24 | components, computed | 4 | 无 | 业务视图页面 |
| `views/ops/Error404.vue` | 186 | components, computed | 4 | 无 | 业务视图页面 |
| `views/ops/Error500.vue` | 18 | components | 1 | 无 | 业务视图页面 |
| `views/ops/FlowHelp.vue` | 18 | components | 1 | 无 | 业务视图页面 |
| `views/ops/FlowManager.vue` | 4482 | components, computed, data, methods, mounted, watch | 15 | 无 | 业务视图页面 |
| `views/ops/HistoryManager.vue` | 292 | components, data, methods, mounted, watch | 2 | 无 | 业务视图页面 |
| `views/ops/IsmScripts.vue` | 707 | components, created, data, methods, mounted | 5 | 无 | 业务视图页面 |
| `views/ops/Journal.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/Maintenance.vue` | 1272 | computed, created, data, methods, watch | 7 | 无 | 业务视图页面 |
| `views/ops/MaintenanceDeviceArchive.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/MaintenanceMyWorkOrder.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/MaintenancePlan.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/MaintenanceRepair.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/MaintenanceWorkOrder.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/ops/ModelTrigger.vue` | 611 | created, data, methods, mounted | 5 | 无 | 业务视图页面 |
| `views/ops/OperationJournal.vue` | 355 | components, created, data, methods, mounted, props, watch | 8 | 无 | 业务视图页面 |
| `views/ops/PluginManager.vue` | 435 | computed, data, methods, mounted | 5 | 无 | 业务视图页面 |
| `views/ops/RealTimeAlarm.vue` | 1915 | components, computed, created, data, methods, mounted, watch | 8 | 无 | 业务视图页面 |
| `views/ops/Redundancy.vue` | 405 | created, data, methods | 5 | 无 | 业务视图页面 |
| `views/ops/RuntimeJournal.vue` | 799 | computed, created, data, methods | 11 | 无 | 业务视图页面 |
| `views/ops/TaskPlan.vue` | 770 | components, created, data, methods, mounted | 11 | 无 | 业务视图页面 |
| `views/protocol/BacnetAdd.vue` | 153 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/BacnetDetail.vue` | 172 | components, computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/BacnetModel.vue` | 509 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/BacnetNodeid.vue` | 837 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/Cjt188Model.vue` | 172 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/Cjt188ModelAdd.vue` | 440 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/Cjt188ModelData.vue` | 844 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/Cjt188ModelDetail.vue` | 292 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/ComliModel.vue` | 142 | computed, created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/ComliModelAdd.vue` | 91 | data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/ComliModelData.vue` | 561 | computed, created, data, methods | 6 | 无 | 业务视图页面 |
| `views/protocol/ComliModelDetail.vue` | 140 | created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/DataInterface.vue` | 948 | components, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/Dlt645Model.vue` | 172 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/Dlt645ModelAdd.vue` | 440 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/Dlt645ModelData.vue` | 783 | computed, created, data, methods, mounted | 6 | 无 | 业务视图页面 |
| `views/protocol/Dlt645ModelDetail.vue` | 292 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/EthernetIpModel.vue` | 180 | computed, created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/EthernetIpModelAdd.vue` | 95 | data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/EthernetIpModelData.vue` | 508 | computed, created, data, methods | 6 | 无 | 业务视图页面 |
| `views/protocol/EthernetIpModelDetail.vue` | 146 | created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/FinsModel.vue` | 155 | computed, created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/FinsModelAdd.vue` | 103 | data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/FinsModelData.vue` | 791 | computed, created, data, methods | 7 | 无 | 业务视图页面 |
| `views/protocol/FinsModelDetail.vue` | 146 | created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/Gb28181Server.vue` | 583 | computed, created, data, methods | 2 | 无 | 业务视图页面 |
| `views/protocol/Hj212Add.vue` | 153 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/Hj212Detail.vue` | 174 | components, computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/Hj212Model.vue` | 156 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/Hj212Nodeid.vue` | 990 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/Iec104Model.vue` | 318 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/Iec104ModelAdd.vue` | 150 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/Iec104ModelData.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/protocol/Iec104ModelDetail.vue` | 176 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/Iec61850Add.vue` | 153 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/Iec61850Detail.vue` | 181 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/Iec61850Model.vue` | 509 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/Iec61850Nodeid.vue` | 833 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/IsmNetwork.vue` | 679 | components, created, data, methods | 6 | 无 | 业务视图页面 |
| `views/protocol/ModbusAdd.vue` | 314 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/ModbusDetail.vue` | 330 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/ModbusModel.vue` | 172 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/MqttAdd.vue` | 153 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/MqttDetail.vue` | 194 | components, computed, data, methods, mounted | 5 | 无 | 业务视图页面 |
| `views/protocol/MqttModel.vue` | 619 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/MqttNodeid.vue` | 738 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/Network.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/protocol/OpcuaAdd.vue` | 412 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/OpcuaDetail.vue` | 279 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/OpcuaModel.vue` | 206 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/OpcuaNodeid.vue` | 842 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/S7DataList.vue` | 1047 | computed, created, data, methods, mounted | 8 | 无 | 业务视图页面 |
| `views/protocol/SiemensS7Model.vue` | 158 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/protocol/SimS7Add.vue` | 157 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/SimS7Detail.vue` | 350 | computed, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/protocol/Sl651Model.vue` | 142 | computed, created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/Sl651ModelAdd.vue` | 104 | data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/Sl651ModelData.vue` | 334 | computed, created, data, methods | 5 | 无 | 业务视图页面 |
| `views/protocol/Sl651ModelDetail.vue` | 154 | created, data, methods | 4 | 无 | 业务视图页面 |
| `views/protocol/SnmpAdd.vue` | 417 | computed, data, methods, mounted | 3 | 无 | 业务视图页面 |
| `views/protocol/SnmpDetail.vue` | 925 | computed, data, methods, mounted | 7 | 无 | 业务视图页面 |
| `views/protocol/SnmpModel.vue` | 205 | created, data, methods, mounted | 2 | 无 | 业务视图页面 |
| `views/reporting/CustomReport.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/reporting/CustomReportDesigner.vue` | 3539 | components, computed, data, methods, mounted, watch | 19 | 无 | 业务视图页面 |
| `views/reporting/CustomReportPreview.vue` | 1414 | components, computed, data, methods, mounted, watch | 15 | 无 | 业务视图页面 |
| `views/reporting/DataHistory.vue` | 515 | components, created, data, methods, mounted | 11 | 无 | 业务视图页面 |
| `views/reporting/DataHistoryReport.vue` | 515 | components, computed, created, data, methods, mounted, props, watch | 13 | 无 | 业务视图页面 |
| `views/reporting/DataWarehouse.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/reporting/Database.vue` | 451 | components, data, methods, mounted, watch | 5 | 无 | 业务视图页面 |
| `views/reporting/DiyReport.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/reporting/DiyReportTemplate.vue` | 365 | components, created, data, methods, mounted, watch | 5 | 无 | 业务视图页面 |
| `views/reporting/ReportTemplateContent.vue` | 1702 | computed, data, methods | 8 | 无 | 业务视图页面 |
| `views/reporting/Reporting.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/reporting/SqlReportTemplate.vue` | 316 | components, created, data, methods, mounted, watch | 6 | 无 | 业务视图页面 |
| `views/system/AboutSystem.vue` | 122 | components, computed, created, data, methods | 5 | 无 | 业务视图页面 |
| `views/system/Account.vue` | 490 | components, computed, created, data, methods, mounted, watch | 11 | 无 | 业务视图页面 |
| `views/system/Application.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/system/Help.vue` | 34 | data, methods, mounted | 1 | 无 | 业务视图页面 |
| `views/system/MenuManager.vue` | 302 | computed, created, data, methods | 6 | 无 | 业务视图页面 |
| `views/system/Project.vue` | 516 | components, computed, created, data, methods | 9 | 无 | 业务视图页面 |
| `views/system/RoleManager.vue` | 1032 | created, data, methods, watch | 8 | 无 | 业务视图页面 |
| `views/system/Setting.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/system/SystemData.vue` | 663 | components, created, data, methods, mounted | 4 | 无 | 业务视图页面 |
| `views/system/SystemNetwork.vue` | 226 | components, data, methods, mounted, watch | 2 | 无 | 业务视图页面 |
| `views/system/SystemParams.vue` | 990 | components, created, data, methods | 4 | 无 | 业务视图页面 |
| `views/system/UserAdd.vue` | 282 | created, data, methods | 2 | 无 | 业务视图页面 |
| `views/system/UserManager.vue` | 176 | computed, created, data, methods | 7 | 无 | 业务视图页面 |
| `views/video/VideoAlarms.vue` | 204 | computed, created, data, methods | 7 | 无 | 业务视图页面 |
| `views/video/VideoAnalysis.vue` | 464 | computed, created, data, methods | 4 | 无 | 业务视图页面 |
| `views/video/VideoList.vue` | 885 | components, computed, created, data, methods, mounted, watch | 8 | 无 | 业务视图页面 |
| `views/video/VideoManager.vue` | 14 | components | 1 | 无 | 业务视图页面 |
| `views/video/VideoScreen.vue` | 251 | components, computed, created, data, methods, mounted, watch | 7 | 无 | 业务视图页面 |

## 命名审计结论

- 非 PascalCase 文件名：0
- 单字母绑定：0
- 编号合成标识符：0
- Vue data key 过泛：0
- Vue methods 过泛：0
- Vue props 过泛：0
- 压缩默认导出映射：0

完整 JSON 明细见 `docs/analysis/frontend-code-analysis.json`，重命名旧名→新名映射见 `docs/analysis/frontend-naming-ledger.json`。
