# Frontend 命名规范（PascalCase 文件规范）

本规范适用于 `frontend/src/**` 下的 Vue SFC、JS 模块与配置 JSON，由 `frontend/scripts/check-quality.js` 与 `tools/reverse/analyze_frontend.js --verify` 强制检查。

## 1. 文件命名（PascalCase）

- `frontend/src/**` 下全部 `.vue`、`.js` 与 `.json` 配置文件使用 **PascalCase**：`^[A-Z][A-Za-z0-9]*$`。
- 去分隔符、单词首字母大写、缩写按单词规范化：
  - `main.js` → `Main.js`、`index.js` → `Index.js`、`components/registry.js` → `Registry.js`
  - `login.vue` → `Login.vue`、`flowManager.vue` → `FlowManager.vue`
  - `IEC104ModelNodeID.vue` → `Iec104ModelNodeId.vue`、`GB28181DeviceManager.vue` → `Gb28181DeviceManager.vue`
  - `menu-titles.json` → `MenuTitles.json`、`ui-routes.json` → `UiRoutes.json`
- 目录名、业务域目录（`views/auth`、`api/services`、`styles/pages` 等）保持不动。
- CSS/SCSS 分片文件仅纳入分析，不作为代码文件强制改名。
- 入口与桶文件改为 PascalCase 后：
  - `vue.config.js` 显式配置 `pages.index.entry = "src/Main.js"`；
  - 所有桶导入使用显式 `@/api/Index`、`@/store/Index`、`@/router/Index`、`@/locales/Index`、`@/mixins/Index` 路径。

## 2. 标识符命名（遵循 JS/Vue 语言惯例）

- 变量、参数、catch 变量、函数/方法、Vue `data` key、`props`、`methods`、`computed`、`watch` key、对象内部 key、导入名：**camelCase**。
- 模块级不可变常量：`UPPER_SNAKE_CASE`（现有路由常量/协议常量保持）。
- SFC `name`、全局注册组件名/模板标签：PascalCase（缩写规范化，如 `Iec104ModelNodeId`、`Gb28181DeviceManager`、`IsmDeviceConfig`）。
- 禁止：
  - 单字母绑定（`_` 除外；模板 `$event` 等 Vue 内置名除外）；
  - 末尾数字编号合成名（`localValue18`、`componentInstance24`、`prevValue6`、`selectedValue45`、`response2`、`item28`、`$tValue` 等）；
  - 压缩导出的单字母默认映射对象（`export default { e:..., a:... }`）；
  - 无语境通名：`data`、`value`、`item`、`items`、`record`、`res`、`result`、`obj`、`val`、`tmp`、`temp`、`info`、`list`、`row`、`rows`、`params`、`msg`、`flag`、`state`、`arr`、`str`、`num`、`index`、`idx`、`fn`、`cb`、`buf`、`ptr`、`name`、`id`、`key`、`that`、`self`、`vm`、`el`（Vue data key / methods / props / 普通局部绑定）；
  - `$tValue`、`$optionsValue`、`$routeValue`、`$elValue`、`$createElementValue`、`_auchCRCHiRecord` 等反混淆残留。
- 允许的领域缩写：`api`、`id`、`url`、`uuid`、`iec104`、`gb28181`、`iec61850`、`hj212`、`cjt188`、`dlt645`、`sl651`、`s7`、`modbus`、`bacnet`、`mqtt`、`opcua`、`snmp`、`fins`、`sm4`、`v4l2`、`h264`、`h265`、`vp8` 等协议/格式名。

## 3. 保留不改的契约

- 后端接口字段（`HappenTime`、`ProjectUuid`、`WriteOutcome`、`realData` 等）与请求/响应载荷 key。
- 路由路径、路由名、`meta`、i18n key、CSS 类名、cookie/localStorage key、后端菜单键。
- Vue/Vuex/第三方库生命周期名称及内部字段（`$route`、`$refs`、`$emit`、`$nextTick` 等）。
- 字符串字面量中的外部协议字段与 URL。

## 4. 命名台账

- `docs/analysis/frontend-naming-ledger.json` 记录每个文件与标识符的旧名→新名、种类、位置与语义依据。
- `tools/reverse/verify_template_parity.js` 使用该 ledger 对新名→原名反向映射后与原始 webpack chunk 做 AST 对拍。
