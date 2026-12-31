# Backend 命名规范（PascalCase 文件规范）

本规范适用于 `backend/src/**` 下的 Go 源码，由 `backend/tools/analyze_backend/main.go --verify` 与 `backend/src/gates/semantic_gates_test.go` 强制检查。

## 1. 文件命名（PascalCase）

- 全部 `.go` 文件使用 **PascalCase 主体**，Go 必需后缀保留小写下划线形式：
  - 主体：`^[A-Z][A-Za-z0-9]*$`
  - 合法后缀：`_test.go`、`_linux.go`、`_windows.go`、`_darwin.go`、`_unix.go`、`_other.go`、`_stub.go`
  - 例：`action_dispatcher.go` → `ActionDispatcher.go`、`routes_table.go` → `RoutesTable.go`、`main.go` → `Main.go`、`BacnetCtl.go` 保留、`IEC61850DeviceModel.go` → `Iec61850DeviceModel.go`、`S7Protocal.go` → `S7Protocol.go`、`systemDataTempleteModel.go` → `SystemDataTemplateModel.go`、`deviceData_test.go` → `DeviceData_test.go`、`native_linux.go` → `Native_linux.go`。
- 修正拼写错误：`Templete` → `Template`、`Protocal` → `Protocol`。
- 恢复期/合成文件名必须改为领域语义名，禁止：`current_symbols*.go`、`parity_restore.go`、`parity_types.go`、`parity_helpers.go`、`*_symbols_helper.go`、`action_dispatcher_domains_part1..4.go`、`entity_crud_models_a/b.go` 等。
- 包目录、`package` 声明与 import path（如 `ISMServer/...`）保持不动，以保护 ELF 符号路由与跨包引用；大写/缩写目录（`DataInterface`、`HJ212`、`S7`、`ISMScript`、`TaskPlan`、`RecipeSchedule`、`RealData`、`SSE`、`MqttBroken`、`gb28281Server`/`gb28281Client` 等）列入显式保留名单。
- `backend/src/native/csrc/*.{c,h}` 不改 C 符号与链接契约；`backend/src/migrations/*.sql` 不改表/列名，仅纳入分析。

## 2. 标识符命名（遵循 Go MixedCaps 惯例）

- 局部变量、参数、接收者、未导出函数/方法/类型/常量/字段：小写开头语义化 camelCase（Go 惯例，如 `payloadBuffer`、`deviceConfig`、`pointSnapshot`）。
- 导出函数/方法/类型/字段：PascalCase 语义名；首字母缩写按 Go 惯例（`ID`、`URL`、`UUID`、`HTTP`、`TCP`、`IP`、`JSON`、`SSE`、`GB28181`、`IEC104`）。
- 禁止：
  - 单字母标识符（允许惯用例外：`err`、`ctx`、循环下标 `i`、测试参数 `t`/`b`、空白 `_`）；
  - 末尾数字编号合成名（`value2`、`actionRequest2`、`datasetProvider2`、`item1` 等）；
  - 无语境通名（`data`、`value`、`item`、`items`、`record`、`res`、`result`、`obj`、`val`、`tmp`、`temp`、`info`、`list`、`row`、`rows`、`params`、`msg`、`flag`、`state`、`arr`、`str`、`num`、`index`、`idx`、`fn`、`cb`、`buf`、`ptr`、`name`、`id`、`key`、`that`、`self`、`vm`、`el`、`ok`（逗号-ok 惯用除外））。
- 同一作用域冲突时使用语义角色名（`parsedValue`/`rawValue`、`currentItem`/`selectedItem` 等），不得机械追加数字。

## 3. 受保护契约

以下符号列入 `docs/analysis/backend-protected-symbols.json`，保留原名并在报告中标注：

- ELF 符号对拍命中的 4,063 个导出函数/方法/类型；
- beego `AddAuto` 反射注册的控制器导出动作方法；
- `contracts/routes.json`、`backend/src/routers/RoutesTable.go` 的路径/动作名；
- JSON/form/gorm/xml tag 中的外部字段名（tag 字符串始终不改）；
- CGO / C 导出符号与 `native/csrc` 链接契约；
- SQL 表名/列名、配置键、i18n key。

## 4. 命名台账

- `docs/analysis/backend-naming-ledger.json` 记录旧名→新名、文件、种类、作用域、语义依据与保护分类。
- ELF 符号比对（`tools/reverse/compare_backend_symbols.py`）要求 `missing_count=0`。
