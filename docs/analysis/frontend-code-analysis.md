# Frontend 全量代码级分析报告

> 自动生成：`node tools/reverse/analyze_frontend.js --markdown docs/analysis/frontend-code-analysis.md`

## 概览

- 扫描代码/配置文件：**286**（Vue 177 / JS 104 / JSON 5）
- 总行数：**132668**；模板 4298 / 脚本 85447 / 样式 9889
- 模板编译错误：131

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
| views/protocol | 62 | 22475 | 62 | 0 | 440 | 0 | 0 |
| api/services | 38 | 18818 | 38 | 5 | 487 | 6 | 8 |
| utils/modules | 38 | 8215 | 38 | 10 | 1135 | 8 | 2 |
| views/ops | 26 | 16542 | 26 | 0 | 687 | 0 | 0 |
| views/device | 22 | 12430 | 22 | 0 | 281 | 0 | 0 |
| components/common | 13 | 2725 | 0 | 1 | 65 | 1 | 0 |
| views/system | 13 | 4863 | 13 | 0 | 117 | 0 | 0 |
| views/reporting | 12 | 8879 | 12 | 0 | 495 | 0 | 0 |
| components/device | 5 | 5592 | 2 | 0 | 202 | 0 | 0 |
| store/modules | 5 | 370 | 5 | 3 | 0 | 17 | 0 |
| views/auth | 5 | 1125 | 5 | 0 | 31 | 0 | 0 |
| views/video | 5 | 1822 | 5 | 0 | 48 | 0 | 0 |
| components/report | 4 | 2625 | 0 | 0 | 104 | 0 | 0 |
| (root) | 2 | 53 | 1 | 0 | 0 | 0 | 0 |
| components/video | 2 | 1632 | 0 | 3 | 78 | 0 | 0 |
| views/ai | 2 | 2221 | 2 | 0 | 186 | 0 | 0 |
| api/index.js | 1 | 79 | 1 | 0 | 0 | 0 | 0 |
| api/user.js | 1 | 49 | 1 | 0 | 0 | 0 | 0 |
| components/ChartPanel.vue | 1 | 57 | 0 | 0 | 0 | 0 | 0 |
| components/LuckysheetPanel.vue | 1 | 78 | 0 | 1 | 0 | 1 | 0 |
| components/MenuTree.vue | 1 | 61 | 0 | 1 | 0 | 1 | 0 |
| components/ThreeViewer.vue | 1 | 75 | 0 | 0 | 0 | 0 | 0 |
| components/VideoPlayer.vue | 1 | 136 | 0 | 2 | 0 | 0 | 0 |
| components/registry.js | 1 | 50 | 1 | 0 | 1 | 0 | 0 |
| config/MenuConfig.json | 1 | 443 | 0 | 0 | 0 | 0 | 0 |
| config/OptMenuConfig.json | 1 | 425 | 0 | 0 | 0 | 0 | 0 |
| config/UserMenuConfig.json | 1 | 99 | 0 | 0 | 0 | 0 | 0 |
| config/menu-titles.json | 1 | 139 | 1 | 0 | 0 | 0 | 0 |
| config/ui-routes.json | 1 | 12229 | 1 | 0 | 0 | 0 | 0 |
| constants/routes.js | 1 | 516 | 1 | 0 | 0 | 0 | 0 |
| directives/dragModal.js | 1 | 48 | 1 | 0 | 0 | 1 | 0 |
| directives/fullscreen.js | 1 | 18 | 1 | 0 | 0 | 1 | 0 |
| directives/permission.js | 1 | 23 | 1 | 0 | 0 | 1 | 0 |
| layouts/BasicLayout.vue | 1 | 262 | 0 | 2 | 0 | 1 | 0 |
| layouts/BlankLayout.vue | 1 | 16 | 0 | 0 | 0 | 0 | 0 |
| locales/cronEditorI18n.js | 1 | 93 | 1 | 0 | 0 | 0 | 0 |
| locales/en.js | 1 | 3220 | 1 | 0 | 0 | 0 | 0 |
| locales/index.js | 1 | 18 | 1 | 0 | 0 | 0 | 0 |
| locales/localizationMessages.js | 1 | 8 | 1 | 0 | 0 | 0 | 0 |
| locales/recipeI18n.js | 1 | 453 | 1 | 0 | 0 | 0 | 0 |
| locales/zh.js | 1 | 3220 | 1 | 0 | 0 | 0 | 0 |
| mixins/index.js | 1 | 20 | 1 | 0 | 0 | 1 | 0 |
| mixins/popupContainer.js | 1 | 48 | 1 | 0 | 2 | 0 | 0 |
| mixins/vueCropper.js | 1 | 96 | 1 | 1 | 0 | 1 | 0 |
| router/index.js | 1 | 213 | 1 | 0 | 0 | 1 | 0 |
| store/index.js | 1 | 19 | 1 | 0 | 0 | 0 | 0 |
| utils/request.js | 1 | 63 | 1 | 0 | 0 | 2 | 0 |
| utils/runtime.js | 1 | 7 | 1 | 0 | 0 | 0 | 0 |

## 逐文件清单（100% 覆盖）

| 文件 | 行数 | 主要 Vue 选项 | 导入 | 命名问题 | 职责摘要 |
| --- | ---: | --- | --- | --- | --- |
| `App.vue` | 19 | - | 0 | 无 | 模块/配置 |
| `api/index.js` | 79 | - | 39 | 文件非Pascal | API 服务封装 |
| `api/services/aiApi.js` | 71 | - | 2 | 文件非Pascal; 压缩导出:acdegihbjf | API 服务封装 |
| `api/services/alarmApi.js` | 40 | - | 2 | 文件非Pascal; 压缩导出:acbdegf | API 服务封装 |
| `api/services/bacnetApi.js` | 142 | - | 4 | 文件非Pascal; 编号:16 | API 服务封装 |
| `api/services/comliApi.js` | 36 | - | 2 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/customDataApi.js` | 74 | - | 4 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/customReportApi.js` | 203 | - | 3 | 文件非Pascal; 编号:46 | API 服务封装 |
| `api/services/dataHistoryApi.js` | 342 | - | 4 | 文件非Pascal; 编号:36 | API 服务封装 |
| `api/services/dataRecipeApi.js` | 152 | - | 2 | 文件非Pascal; 编号:22 | API 服务封装 |
| `api/services/dataTemplateApi.js` | 74 | - | 4 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/displayModelApi.js` | 113 | - | 2 | 文件非Pascal; 压缩导出:mopnjarqstdfgihelbck | API 服务封装 |
| `api/services/ethernetIpApi.js` | 36 | - | 2 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/finsApi.js` | 43 | - | 3 | 文件非Pascal; 编号:9 | API 服务封装 |
| `api/services/flowApi.js` | 712 | - | 10 | 文件非Pascal; 编号:72 | API 服务封装 |
| `api/services/flowComponentCatalog.js` | 8119 | - | 0 | 文件非Pascal | API 服务封装 |
| `api/services/flowComponentMeta.js` | 5421 | - | 2 | 文件非Pascal; 编号:4 | API 服务封装 |
| `api/services/hj212Api.js` | 159 | - | 4 | 文件非Pascal; 编号:9 | API 服务封装 |
| `api/services/iec61850Api.js` | 142 | - | 4 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/maintenanceApi.js` | 64 | - | 2 | 文件非Pascal; 编号:1 | API 服务封装 |
| `api/services/modbusApi.js` | 227 | - | 4 | 文件非Pascal; 编号:26 | API 服务封装 |
| `api/services/monitorApi.js` | 153 | data | 2 | 文件非Pascal; 单字母:k,l,o; 通名:res,key; 压缩导出:abcdefghijklmno | API 服务封装 |
| `api/services/mqttApi.js` | 142 | - | 4 | 文件非Pascal; 编号:16 | API 服务封装 |
| `api/services/opcuaApi.js` | 142 | - | 4 | 文件非Pascal; 编号:16 | API 服务封装 |
| `api/services/projectApi.js` | 37 | - | 2 | 文件非Pascal; 压缩导出:abcdef | API 服务封装 |
| `api/services/reportTemplateApi.js` | 120 | - | 4 | 文件非Pascal; 编号:12 | API 服务封装 |
| `api/services/request.js` | 218 | - | 1 | 文件非Pascal; 单字母:d,m; 通名:idx,data,res,params; 压缩导出:abcdefgh | API 服务封装 |
| `api/services/restfulApi.js` | 142 | - | 4 | 文件非Pascal; 编号:16 | API 服务封装 |
| `api/services/runtimeLogApi.js` | 91 | - | 4 | 文件非Pascal; 编号:10 | API 服务封装 |
| `api/services/s7Api.js` | 142 | - | 4 | 文件非Pascal; 编号:16 | API 服务封装 |
| `api/services/scriptApi.js` | 91 | - | 4 | 文件非Pascal; 编号:10 | API 服务封装 |
| `api/services/sl651Api.js` | 36 | - | 2 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/snmpApi.js` | 195 | - | 4 | 文件非Pascal; 编号:22 | API 服务封装 |
| `api/services/sqlReportApi.js` | 120 | - | 4 | 文件非Pascal; 编号:12 | API 服务封装 |
| `api/services/staticDataApi.js` | 74 | - | 4 | 文件非Pascal; 编号:8 | API 服务封装 |
| `api/services/systemApi.js` | 329 | - | 2 | 文件非Pascal; 压缩导出:vxkIamcbFluDwBLREUKAQzPyOGTYCSoMtqNsrZHnpXgjhiVWJefd | API 服务封装 |
| `api/services/systemImageApi.js` | 40 | - | 4 | 文件非Pascal; 编号:4 | API 服务封装 |
| `api/services/userAuthApi.js` | 88 | - | 2 | 文件非Pascal; 压缩导出:mnefgaikjhdbcl | API 服务封装 |
| `api/services/videoApi.js` | 346 | - | 4 | 文件非Pascal; 编号:40 | API 服务封装 |
| `api/services/virtualDeviceApi.js` | 142 | - | 4 | 文件非Pascal; 编号:16 | API 服务封装 |
| `api/user.js` | 49 | data | 1 | 文件非Pascal | API 服务封装 |
| `components/ChartPanel.vue` | 57 | methods, props, watch | 1 | 无 | 共享组件 |
| `components/LuckysheetPanel.vue` | 78 | data, methods, props, watch | 0 | 单字母:e; 通名:el | 共享组件 |
| `components/MenuTree.vue` | 61 | computed, methods, props | 2 | 单字母:n; 通名:name | 共享组件 |
| `components/ThreeViewer.vue` | 75 | methods, props | 1 | 无 | 共享组件 |
| `components/VideoPlayer.vue` | 136 | computed, methods, props, watch | 2 | 单字母:s,e | 共享组件 |
| `components/common/AmisEditor.vue` | 154 | components, created, data | 1 | 无 | 共享组件 |
| `components/common/CommonEditor.vue` | 140 | computed, data, methods, mounted, props, watch | 2 | 编号:6 | 共享组件 |
| `components/common/CommonLayout.vue` | 25 | components, computed | 4 | 无 | 共享组件 |
| `components/common/ExceptionPage.vue` | 55 | data, methods, props | 1 | 无 | 共享组件 |
| `components/common/Exp500.vue` | 24 | components, computed | 4 | 无 | 共享组件 |
| `components/common/FlowHelp.vue` | 712 | components, computed, data, methods, mounted | 8 | 编号:10 | 共享组件 |
| `components/common/IEC104ModelNodeID.vue` | 862 | computed, created, data, methods, mounted | 8 | 编号:20 | 共享组件 |
| `components/common/LoginPage.vue` | 127 | components, computed, created, data, methods, mounted | 4 | 无 | 共享组件 |
| `components/common/PageToggleTransition.js` | 20 | props | 0 | 单字母:h; 通名:data | 共享组件 |
| `components/common/PageView.vue` | 196 | components, computed, created, data, methods, mounted, props, watch | 5 | 编号:9 | 共享组件 |
| `components/common/ProjectLayout.vue` | 347 | components, computed, created, data, methods, props, watch | 11 | 编号:20 | 共享组件 |
| `components/common/TextareaWithCount.vue` | 41 | computed, methods, props | 1 | 无 | 共享组件 |
| `components/common/VueHoverMask.vue` | 22 | methods | 1 | 无 | 共享组件 |
| `components/device/DiyDataHistory.vue` | 922 | components, created, data, methods, mounted | 15 | 编号:13 | 共享组件 |
| `components/device/DiyDataHistoryData.vue` | 903 | components, data, methods, mounted | 13 | 编号:36 | 共享组件 |
| `components/device/ISMDeviceConfig.vue` | 3064 | components, data, methods, mounted | 11 | 编号:117 | 共享组件 |
| `components/device/deviceDataModel.vue` | 399 | data, methods, mounted, props | 4 | 文件非Pascal; 编号:23 | 共享组件 |
| `components/device/deviceTree.vue` | 304 | data, methods, mounted | 2 | 文件非Pascal; 编号:13 | 共享组件 |
| `components/registry.js` | 50 | - | 22 | 文件非Pascal; 编号:1 | 共享组件 |
| `components/report/CustomReportDataSourceManager.vue` | 491 | computed, data, methods | 5 | 编号:14 | 共享组件 |
| `components/report/CustomReportExternalControls.vue` | 855 | computed, data, methods, mounted, props, watch | 7 | 编号:40 | 共享组件 |
| `components/report/CustomReportList.vue` | 853 | components, computed, data, methods, mounted | 8 | 编号:30 | 共享组件 |
| `components/report/ReportQueryControls.vue` | 426 | computed, data, methods, mounted, props, watch | 8 | 编号:20 | 共享组件 |
| `components/video/EasyPlayer.js` | 63 | - | 0 | 单字母:a,h | 共享组件 |
| `components/video/GB28181DeviceManager.vue` | 1569 | components, computed, created, data, methods, mounted, props, watch | 7 | 单字母:e; 编号:78 | 共享组件 |
| `config/MenuConfig.json` | 443 | - | 0 | 无 | 菜单/路由配置 |
| `config/OptMenuConfig.json` | 425 | - | 0 | 无 | 菜单/路由配置 |
| `config/UserMenuConfig.json` | 99 | - | 0 | 无 | 菜单/路由配置 |
| `config/menu-titles.json` | 139 | - | 0 | 文件非Pascal | 菜单/路由配置 |
| `config/ui-routes.json` | 12229 | - | 0 | 文件非Pascal | 菜单/路由配置 |
| `constants/routes.js` | 516 | - | 0 | 文件非Pascal | 模块/配置 |
| `directives/dragModal.js` | 48 | - | 1 | 文件非Pascal; 通名:value | 模块/配置 |
| `directives/fullscreen.js` | 18 | - | 1 | 文件非Pascal; 通名:el | 模块/配置 |
| `directives/permission.js` | 23 | - | 2 | 文件非Pascal; 通名:el | 模块/配置 |
| `layouts/BasicLayout.vue` | 262 | components, computed, methods, watch | 4 | 单字母:b,p; 通名:key | 布局组件 |
| `layouts/BlankLayout.vue` | 16 | - | 0 | 无 | 布局组件 |
| `locales/cronEditorI18n.js` | 93 | - | 0 | 文件非Pascal | 国际化资源 |
| `locales/en.js` | 3220 | - | 0 | 文件非Pascal | 国际化资源 |
| `locales/index.js` | 18 | - | 4 | 文件非Pascal | 国际化资源 |
| `locales/localizationMessages.js` | 8 | - | 0 | 文件非Pascal | 国际化资源 |
| `locales/recipeI18n.js` | 453 | - | 0 | 文件非Pascal | 国际化资源 |
| `locales/zh.js` | 3220 | - | 0 | 文件非Pascal | 国际化资源 |
| `main.js` | 34 | - | 10 | 文件非Pascal | 模块/配置 |
| `mixins/index.js` | 20 | methods | 0 | 文件非Pascal; 通名:msg | 模块/配置 |
| `mixins/popupContainer.js` | 48 | data, methods | 1 | 文件非Pascal; 编号:2 | 模块/配置 |
| `mixins/vueCropper.js` | 96 | methods, props, watch | 1 | 文件非Pascal; 单字母:h; 通名:value | 模块/配置 |
| `router/index.js` | 213 | - | 180 | 文件非Pascal; 通名:name | 路由表 |
| `store/index.js` | 19 | - | 7 | 文件非Pascal | Vuex 状态模块 |
| `store/modules/account.js` | 47 | - | 0 | 文件非Pascal; 通名:state | Vuex 状态模块 |
| `store/modules/permission.js` | 140 | - | 5 | 文件非Pascal; 单字母:v,e,v; 通名:key,state | Vuex 状态模块 |
| `store/modules/project.js` | 40 | - | 1 | 文件非Pascal; 通名:state,list | Vuex 状态模块 |
| `store/modules/setting.js` | 83 | - | 0 | 文件非Pascal; 通名:state,info | Vuex 状态模块 |
| `store/modules/user.js` | 60 | - | 1 | 文件非Pascal; 通名:state,data,info | Vuex 状态模块 |
| `utils/modules/alarmCardAggregator.js` | 79 | - | 0 | 文件非Pascal; 单字母:t; 通名:key | 工具模块 |
| `utils/modules/bindingExpressionResolver.js` | 162 | - | 1 | 文件非Pascal; 编号:29 | 工具模块 |
| `utils/modules/chartRangeOptions.js` | 200 | - | 4 | 文件非Pascal; 编号:40 | 工具模块 |
| `utils/modules/chartRenderer.js` | 491 | data | 3 | 文件非Pascal; 编号:49 | 工具模块 |
| `utils/modules/componentNormalizer.js` | 20 | - | 0 | 文件非Pascal; 单字母:a | 工具模块 |
| `utils/modules/dateFormat.js` | 12 | - | 1 | 文件非Pascal; 单字母:m,f | 工具模块 |
| `utils/modules/dateRangeUtils.js` | 35 | - | 2 | 文件非Pascal; 编号:9 | 工具模块 |
| `utils/modules/dateTime.js` | 36 | - | 1 | 文件非Pascal; 单字母:m,z; 压缩导出:eabcf | 工具模块 |
| `utils/modules/deviceSecret.js` | 7 | - | 0 | 文件非Pascal | 工具模块 |
| `utils/modules/endpointI18nMessages.js` | 995 | data | 0 | 文件非Pascal; 编号:4 | 工具模块 |
| `utils/modules/endpointLabels.js` | 366 | - | 1 | 文件非Pascal; 编号:2 | 工具模块 |
| `utils/modules/excelExportUtils.js` | 98 | - | 2 | 文件非Pascal; 通名:list,data,value | 工具模块 |
| `utils/modules/excelTemplateImporter.js` | 334 | - | 6 | 文件非Pascal; 编号:38 | 工具模块 |
| `utils/modules/excelToLucky.js` | 16 | - | 0 | 文件非Pascal | 工具模块 |
| `utils/modules/excelWorkbookExporter.js` | 280 | - | 3 | 文件非Pascal; 编号:49 | 工具模块 |
| `utils/modules/externalAssetLoader.js` | 105 | - | 3 | 文件非Pascal; 编号:5 | 工具模块 |
| `utils/modules/filePathUtils.js` | 15 | - | 0 | 文件非Pascal; 编号:1 | 工具模块 |
| `utils/modules/formulaParser.js` | 824 | - | 3 | 文件非Pascal; 编号:157 | 工具模块 |
| `utils/modules/headerAvatar.js` | 38 | computed, props | 0 | 文件非Pascal; 单字母:u,h | 工具模块 |
| `utils/modules/historyDataSeries.js` | 116 | - | 3 | 文件非Pascal; 编号:17 | 工具模块 |
| `utils/modules/i18nMessageUtils.js` | 11 | - | 0 | 文件非Pascal | 工具模块 |
| `utils/modules/iMenu.js` | 93 | computed, methods, props | 2 | 文件非Pascal; 单字母:h; 通名:name,key,items | 工具模块 |
| `utils/modules/menuStorage.js` | 11 | - | 0 | 文件非Pascal | 工具模块 |
| `utils/modules/pageFooter.js` | 40 | props | 0 | 文件非Pascal; 单字母:h; 通名:items | 工具模块 |
| `utils/modules/passwordPolicy.js` | 6 | - | 0 | 文件非Pascal | 工具模块 |
| `utils/modules/reportBindingUtils.js` | 342 | - | 3 | 文件非Pascal; 编号:59 | 工具模块 |
| `utils/modules/reportExcelExporter.js` | 801 | - | 9 | 文件非Pascal; 编号:138 | 工具模块 |
| `utils/modules/reportTemplateWorkbook.js` | 147 | - | 3 | 文件非Pascal; 编号:23 | 工具模块 |
| `utils/modules/sceneDefaults.js` | 5 | - | 0 | 文件非Pascal | 工具模块 |
| `utils/modules/sceneEnvironmentPresets.js` | 136 | - | 0 | 文件非Pascal; 编号:11 | 工具模块 |
| `utils/modules/screenSizeUtils.js` | 108 | - | 1 | 文件非Pascal; 编号:31 | 工具模块 |
| `utils/modules/sm4Crypto.js` | 54 | - | 1 | 文件非Pascal; 编号:3; 压缩导出:ab | 工具模块 |
| `utils/modules/spreadsheetFormulaEngine.js` | 660 | - | 7 | 文件非Pascal; 编号:182 | 工具模块 |
| `utils/modules/spreadsheetFormulaFunctions.js` | 143 | - | 0 | 文件非Pascal; 编号:31 | 工具模块 |
| `utils/modules/univerReportEditor.js` | 1362 | - | 13 | 文件非Pascal; 编号:252 | 工具模块 |
| `utils/modules/upgradeAlert.js` | 16 | - | 1 | 文件非Pascal | 工具模块 |
| `utils/modules/uuidGenerator.js` | 12 | - | 1 | 文件非Pascal | 工具模块 |
| `utils/modules/webrtcStreamUtils.js` | 39 | - | 0 | 文件非Pascal; 编号:5 | 工具模块 |
| `utils/request.js` | 63 | - | 2 | 文件非Pascal; 通名:res,msg | 工具模块 |
| `utils/runtime.js` | 7 | - | 0 | 文件非Pascal | 工具模块 |
| `views/ai/aiConfig.vue` | 338 | data, methods, mounted, watch | 4 | 文件非Pascal; 编号:14 | 业务视图页面 |
| `views/ai/aiGenerate.vue` | 1883 | components, computed, data, methods, mounted, props, watch | 16 | 文件非Pascal; 编号:172 | 业务视图页面 |
| `views/auth/accessToken.vue` | 141 | created, data, methods | 3 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/auth/authPage.vue` | 19 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/auth/login.vue` | 231 | components, computed, created, data, methods, mounted | 9 | 文件非Pascal; 编号:17 | 业务视图页面 |
| `views/auth/loginPhone.vue` | 520 | components, computed, created, data, methods | 9 | 文件非Pascal; 编号:10 | 业务视图页面 |
| `views/auth/systemAuth.vue` | 214 | components, computed, created, data, methods | 6 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/device/amisEditor.vue` | 19 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/device/dataPush.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/device/dataRecipe.vue` | 2061 | components, computed, data, methods, mounted, props, watch | 10 | 文件非Pascal; 编号:62 | 业务视图页面 |
| `views/device/dataTemplate.vue` | 243 | components, created, data, methods, mounted | 4 | 文件非Pascal; 编号:4 | 业务视图页面 |
| `views/device/deviceCustomData.vue` | 702 | components, created, data, methods, mounted | 5 | 文件非Pascal; 编号:10 | 业务视图页面 |
| `views/device/deviceLibraryConfig.vue` | 1022 | data, methods, props | 2 | 文件非Pascal; 编号:13 | 业务视图页面 |
| `views/device/deviceModel.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/device/digitalTwin.vue` | 372 | components, created, data, methods | 5 | 文件非Pascal; 编号:21 | 业务视图页面 |
| `views/device/displayModelList.vue` | 836 | components, created, data, methods, mounted | 5 | 文件非Pascal; 编号:27 | 业务视图页面 |
| `views/device/gb28181Device.vue` | 605 | computed, created, data, methods, mounted, props | 7 | 文件非Pascal; 编号:26 | 业务视图页面 |
| `views/device/iec104DataTemplate.vue` | 227 | components, created, data, methods, mounted | 3 | 文件非Pascal; 编号:4 | 业务视图页面 |
| `views/device/iec104TemplateData.vue` | 649 | components, computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:17 | 业务视图页面 |
| `views/device/modbusDataTemplate.vue` | 227 | components, created, data, methods, mounted | 3 | 文件非Pascal; 编号:4 | 业务视图页面 |
| `views/device/modbusRegister.vue` | 1377 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:30 | 业务视图页面 |
| `views/device/modbusTemplateData.vue` | 770 | components, computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:15 | 业务视图页面 |
| `views/device/restfulData.vue` | 1092 | computed, created, data, methods, mounted | 3 | 文件非Pascal; 编号:9 | 业务视图页面 |
| `views/device/restfulModel.vue` | 347 | components, created, data, methods, mounted | 4 | 文件非Pascal; 编号:11 | 业务视图页面 |
| `views/device/staticDataAdd.vue` | 300 | components, computed, data, methods, mounted | 4 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/device/staticDataDetail.vue` | 146 | components, computed, data, methods, mounted | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/device/userDisplayModelList.vue` | 93 | components, computed, created, data, methods, mounted, watch | 7 | 文件非Pascal | 业务视图页面 |
| `views/device/virtualDevice.vue` | 347 | components, created, data, methods, mounted | 4 | 文件非Pascal; 编号:11 | 业务视图页面 |
| `views/device/virtualDeviceData.vue` | 967 | created, data, methods, mounted | 8 | 文件非Pascal; 编号:14 | 业务视图页面 |
| `views/ops/alarmHistory.vue` | 663 | components, created, data, methods, mounted | 10 | 文件非Pascal; 编号:16 | 业务视图页面 |
| `views/ops/alarmRestoreMask.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/alarmStrategy.vue` | 288 | components, created, data, methods, mounted | 4 | 文件非Pascal; 编号:6 | 业务视图页面 |
| `views/ops/alarmTipsSetting.vue` | 900 | components, created, data, methods | 6 | 文件非Pascal; 编号:34 | 业务视图页面 |
| `views/ops/dashboard.vue` | 2294 | computed, created, data, methods, mounted, watch | 9 | 文件非Pascal; 编号:20 | 业务视图页面 |
| `views/ops/error403.vue` | 24 | components, computed | 4 | 文件非Pascal | 业务视图页面 |
| `views/ops/error404.vue` | 186 | components, computed | 4 | 文件非Pascal | 业务视图页面 |
| `views/ops/error500.vue` | 19 | components | 1 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/ops/flowHelp.vue` | 19 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/flowManager.vue` | 4482 | components, computed, data, methods, mounted, watch | 15 | 文件非Pascal; 编号:401 | 业务视图页面 |
| `views/ops/historyManager.vue` | 292 | components, data, methods, mounted, watch | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/ops/ismScripts.vue` | 707 | components, created, data, methods, mounted | 5 | 文件非Pascal; 编号:10 | 业务视图页面 |
| `views/ops/journal.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/maintenance.vue` | 1272 | computed, created, data, methods, watch | 7 | 文件非Pascal; 编号:54 | 业务视图页面 |
| `views/ops/maintenanceDeviceArchive.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/maintenanceMyWorkOrder.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/maintenancePlan.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/maintenanceRepair.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/maintenanceWorkOrder.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/ops/modelTrigger.vue` | 611 | created, data, methods, mounted | 5 | 文件非Pascal; 编号:11 | 业务视图页面 |
| `views/ops/operationJournal.vue` | 357 | components, created, data, methods, mounted, props, watch | 8 | 文件非Pascal; 编号:9 | 业务视图页面 |
| `views/ops/pluginManager.vue` | 437 | computed, data, methods, mounted | 5 | 文件非Pascal; 编号:17 | 业务视图页面 |
| `views/ops/realTimeAlarm.vue` | 1917 | components, computed, created, data, methods, mounted, watch | 8 | 文件非Pascal; 编号:21 | 业务视图页面 |
| `views/ops/redundancy.vue` | 407 | created, data, methods | 5 | 文件非Pascal; 编号:13 | 业务视图页面 |
| `views/ops/runtimeJournal.vue` | 799 | computed, created, data, methods | 11 | 文件非Pascal; 编号:45 | 业务视图页面 |
| `views/ops/taskPlan.vue` | 770 | components, created, data, methods, mounted | 11 | 文件非Pascal; 编号:28 | 业务视图页面 |
| `views/protocol/bacnetAdd.vue` | 153 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/bacnetDetail.vue` | 172 | components, computed, data, methods, mounted | 4 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/bacnetModel.vue` | 509 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/bacnetNodeid.vue` | 837 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:14 | 业务视图页面 |
| `views/protocol/cjt188Model.vue` | 172 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/cjt188ModelAdd.vue` | 440 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:6 | 业务视图页面 |
| `views/protocol/cjt188ModelData.vue` | 844 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:20 | 业务视图页面 |
| `views/protocol/cjt188ModelDetail.vue` | 292 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:8 | 业务视图页面 |
| `views/protocol/comliModel.vue` | 144 | computed, created, data, methods | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/protocol/comliModelAdd.vue` | 93 | data, methods | 4 | 文件非Pascal | 业务视图页面 |
| `views/protocol/comliModelData.vue` | 561 | computed, created, data, methods | 6 | 文件非Pascal; 编号:9 | 业务视图页面 |
| `views/protocol/comliModelDetail.vue` | 142 | created, data, methods | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/protocol/dataInterface.vue` | 948 | components, created, data, methods, mounted | 8 | 文件非Pascal; 编号:25 | 业务视图页面 |
| `views/protocol/dlt645Model.vue` | 172 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/dlt645ModelAdd.vue` | 440 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:6 | 业务视图页面 |
| `views/protocol/dlt645ModelData.vue` | 783 | computed, created, data, methods, mounted | 6 | 文件非Pascal; 编号:16 | 业务视图页面 |
| `views/protocol/dlt645ModelDetail.vue` | 292 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:8 | 业务视图页面 |
| `views/protocol/ethernetIpModel.vue` | 182 | computed, created, data, methods | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/protocol/ethernetIpModelAdd.vue` | 97 | data, methods | 4 | 文件非Pascal | 业务视图页面 |
| `views/protocol/ethernetIpModelData.vue` | 508 | computed, created, data, methods | 6 | 文件非Pascal; 编号:12 | 业务视图页面 |
| `views/protocol/ethernetIpModelDetail.vue` | 148 | created, data, methods | 4 | 文件非Pascal; 编号:3 | 业务视图页面 |
| `views/protocol/finsModel.vue` | 157 | computed, created, data, methods | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/protocol/finsModelAdd.vue` | 105 | data, methods | 4 | 文件非Pascal | 业务视图页面 |
| `views/protocol/finsModelData.vue` | 791 | computed, created, data, methods | 7 | 文件非Pascal; 编号:22 | 业务视图页面 |
| `views/protocol/finsModelDetail.vue` | 148 | created, data, methods | 4 | 文件非Pascal; 编号:3 | 业务视图页面 |
| `views/protocol/gb28181Server.vue` | 583 | computed, created, data, methods | 2 | 文件非Pascal; 编号:11 | 业务视图页面 |
| `views/protocol/hj212Add.vue` | 153 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/hj212Detail.vue` | 174 | components, computed, data, methods, mounted | 4 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/hj212Model.vue` | 156 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/hj212Nodeid.vue` | 990 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:20 | 业务视图页面 |
| `views/protocol/iec104Model.vue` | 318 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/iec104ModelAdd.vue` | 150 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/iec104ModelData.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/protocol/iec104ModelDetail.vue` | 176 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/iec61850Add.vue` | 153 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/iec61850Detail.vue` | 181 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/iec61850Model.vue` | 509 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/iec61850Nodeid.vue` | 833 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:16 | 业务视图页面 |
| `views/protocol/ismNetwork.vue` | 681 | components, created, data, methods | 6 | 文件非Pascal; 编号:28 | 业务视图页面 |
| `views/protocol/modbusAdd.vue` | 314 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:6 | 业务视图页面 |
| `views/protocol/modbusDetail.vue` | 330 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:8 | 业务视图页面 |
| `views/protocol/modbusModel.vue` | 172 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/mqttAdd.vue` | 153 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/mqttDetail.vue` | 194 | components, computed, data, methods, mounted | 5 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/mqttModel.vue` | 619 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/mqttNodeid.vue` | 738 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:14 | 业务视图页面 |
| `views/protocol/network.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/protocol/opcuaAdd.vue` | 412 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/opcuaDetail.vue` | 279 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/opcuaModel.vue` | 206 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/opcuaNodeid.vue` | 842 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:16 | 业务视图页面 |
| `views/protocol/s7DataList.vue` | 1047 | computed, created, data, methods, mounted | 8 | 文件非Pascal; 编号:14 | 业务视图页面 |
| `views/protocol/siemensS7Model.vue` | 158 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/protocol/simS7Add.vue` | 157 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:5 | 业务视图页面 |
| `views/protocol/simS7Detail.vue` | 350 | computed, data, methods, mounted | 4 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/sl651Model.vue` | 144 | computed, created, data, methods | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/protocol/sl651ModelAdd.vue` | 106 | data, methods | 4 | 文件非Pascal | 业务视图页面 |
| `views/protocol/sl651ModelData.vue` | 336 | computed, created, data, methods | 5 | 文件非Pascal; 编号:7 | 业务视图页面 |
| `views/protocol/sl651ModelDetail.vue` | 156 | created, data, methods | 4 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/protocol/snmpAdd.vue` | 417 | computed, data, methods, mounted | 3 | 文件非Pascal; 编号:4 | 业务视图页面 |
| `views/protocol/snmpDetail.vue` | 925 | computed, data, methods, mounted | 7 | 文件非Pascal; 编号:36 | 业务视图页面 |
| `views/protocol/snmpModel.vue` | 205 | created, data, methods, mounted | 2 | 文件非Pascal; 编号:2 | 业务视图页面 |
| `views/reporting/customReport.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/reporting/customReportDesigner.vue` | 3539 | components, computed, data, methods, mounted, watch | 19 | 文件非Pascal; 编号:183 | 业务视图页面 |
| `views/reporting/customReportPreview.vue` | 1414 | components, computed, data, methods, mounted, watch | 15 | 文件非Pascal; 编号:161 | 业务视图页面 |
| `views/reporting/dataHistory.vue` | 517 | components, created, data, methods, mounted | 11 | 文件非Pascal; 编号:15 | 业务视图页面 |
| `views/reporting/dataHistoryReport.vue` | 517 | components, computed, created, data, methods, mounted, props, watch | 13 | 文件非Pascal; 编号:21 | 业务视图页面 |
| `views/reporting/dataWarehouse.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/reporting/database.vue` | 453 | components, data, methods, mounted, watch | 5 | 文件非Pascal; 编号:20 | 业务视图页面 |
| `views/reporting/diyReport.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/reporting/diyReportTemplate.vue` | 365 | components, created, data, methods, mounted, watch | 5 | 文件非Pascal; 编号:10 | 业务视图页面 |
| `views/reporting/reportTemplateContent.vue` | 1702 | computed, data, methods | 8 | 文件非Pascal; 编号:74 | 业务视图页面 |
| `views/reporting/reporting.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/reporting/sqlReportTemplate.vue` | 316 | components, created, data, methods, mounted, watch | 6 | 文件非Pascal; 编号:11 | 业务视图页面 |
| `views/system/aboutSystem.vue` | 122 | components, computed, created, data, methods | 5 | 文件非Pascal; 编号:1 | 业务视图页面 |
| `views/system/account.vue` | 490 | components, computed, created, data, methods, mounted, watch | 11 | 文件非Pascal; 编号:12 | 业务视图页面 |
| `views/system/application.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/system/help.vue` | 34 | data, methods, mounted | 1 | 文件非Pascal | 业务视图页面 |
| `views/system/menuManager.vue` | 302 | computed, created, data, methods | 6 | 文件非Pascal; 编号:15 | 业务视图页面 |
| `views/system/project.vue` | 518 | components, computed, created, data, methods | 9 | 文件非Pascal; 编号:16 | 业务视图页面 |
| `views/system/roleManager.vue` | 1032 | created, data, methods, watch | 8 | 文件非Pascal; 编号:32 | 业务视图页面 |
| `views/system/setting.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/system/systemData.vue` | 663 | components, created, data, methods, mounted | 4 | 文件非Pascal; 编号:10 | 业务视图页面 |
| `views/system/systemNetwork.vue` | 226 | components, data, methods, mounted, watch | 2 | 文件非Pascal; 编号:4 | 业务视图页面 |
| `views/system/systemParams.vue` | 990 | components, created, data, methods | 4 | 文件非Pascal; 编号:21 | 业务视图页面 |
| `views/system/userAdd.vue` | 282 | created, data, methods | 2 | 文件非Pascal; 编号:3 | 业务视图页面 |
| `views/system/userManager.vue` | 176 | computed, created, data, methods | 7 | 文件非Pascal; 编号:3 | 业务视图页面 |
| `views/video/videoAlarms.vue` | 204 | computed, created, data, methods | 7 | 文件非Pascal; 编号:4 | 业务视图页面 |
| `views/video/videoAnalysis.vue` | 466 | computed, created, data, methods | 4 | 文件非Pascal; 编号:10 | 业务视图页面 |
| `views/video/videoList.vue` | 887 | components, computed, created, data, methods, mounted, watch | 8 | 文件非Pascal; 编号:30 | 业务视图页面 |
| `views/video/videoManager.vue` | 14 | components | 1 | 文件非Pascal | 业务视图页面 |
| `views/video/videoScreen.vue` | 251 | components, computed, created, data, methods, mounted, watch | 7 | 文件非Pascal; 编号:4 | 业务视图页面 |

## 命名审计结论

- 非 PascalCase 文件名：253
- 单字母绑定：29
- 编号合成标识符：4359
- Vue data key 过泛：44
- Vue methods 过泛：0
- Vue props 过泛：7
- 压缩默认导出映射：139

完整 JSON 明细见 `docs/analysis/frontend-code-analysis.json`，重命名旧名→新名映射见 `docs/analysis/frontend-naming-ledger.json`。
