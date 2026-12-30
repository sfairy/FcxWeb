# ISMServer 前后端全量对齐还原 Spec

## Why

`原项目/` 是 ISMServer（工业物联网/智能制造平台）的编译产物：`FcxServer`（247MB Go 二进制，含 pclntab/DWARF）+ `static/`（Vue2 混淆 chunk + amis 低代码运行时）。当前 `backend/src`（103,969 行 / 516 文件 / 6,495 函数）与 `frontend/src`（139,161 行 / 663 文件 / 167 路由）已完成结构性还原，`go build ./...` 与 `vue-cli-service build` 均通过，但经代码级深度核实，**语义层与契约层仍存在可证实的缺口**：后端有 15–16 条路由落到「假成功」空响应、前端有 255 处会导致运行时失效的反混淆残留、347 个模块是绕过门禁的合成垫片、测试套件因 cgo 依赖崩溃从未真正执行。用户要求「100% 源码还原」，因此需要一份可验证的还原目录清单与执行清单，把剩余缺口逐项闭合。

本 Spec 不引入新功能，只闭合「已有契约 vs 已有实现」之间的可证实差距。

## 当前基线（核实结论）

### 后端

| 维度 | 实测值 | 状态 |
|---|---|---|
| 源文件落地 | 394/394（`missing_source_files: []`） | 完整 |
| 编译 | `go build ./...` EXIT=0 | 通过 |
| 路由实现 | 545/545 路由有对应控制器方法 | 完整 |
| 路由分发 | 358 个 (controller, action) 分发对中 **16 条落假成功** | **缺口** |
| 死函数 | **47 个**已定义零引用（另有「互相调用但无入口」类未计入） | **缺口** |
| 协议覆盖 | 30 契约协议 ↔ 31 目录，无缺失无多余 | 完整 |
| 测试 | 9 包中仅 **7 包 32 Test 通过**；`controllers`/`task/triggerAlarm` cgo SIGSEGV；`protocol/opcua` vet build failed | **缺口** |
| 符号验证 | `unverified_functions 5,706`、`business_unverified 4,263` | 台账待更新 |
| 依赖 | 25 条 `replace` 由 `./third_party/*` 改用上游公开版 | 已声明限制 |

### 前端

| 维度 | 实测值 | 状态 |
|---|---|---|
| 路由/view 一致性 | 167 路由 ↔ 144 view 目录，双向零缺口 | 完整 |
| 构建 | `dist` 174 JS + 152 CSS，343MB，与源码一致 | 通过 |
| 模块恢复 | 678/678 `recovered`，`failed: 0` | 台账完整 |
| chunk CSS | 145 个全部落地并被 `<style src>` 引用 | 完整 |
| i18n | zh/en 各 2,942 key，缺失 0 | 完整 |
| API 层 | `module_52.g()` 已重映射到真实 axios 封装（`api/services/b775.js:161`） | 可运行 |
| `ref="&quot;x&quot;"` | **50 处 / 24 文件** → 编译成 `ref:"\"x\""`，`$refs` 恒 undefined | **运行时 bug** |
| `v-if="N==slotProps"` | **205 处 / 32 文件** → 对象与数字比较恒假，分支永不执行 | **功能失效** |
| `&quot;` 模板实体 | **11,546 处 / 161 文件** → 编译器容忍，但改变字符串边界语义 | **隐性风险** |
| `constants/modules/` 垫片 | 378 个中 **320 个（84.7%）** 为 `isCompatibilityModule` 合成垫片 | **静默 undefined** |
| `utils/modules/` 垫片 | 56 个中 **27 个（48.2%）** 为合成 stub | **静默 undefined** |
| 未解析 webpack 模块 | `module-destinations.json` → **7 个** unresolved | **缺口** |
| UI↔API 契约链路 | 545 后端路由仅 1 条挂 `frontend_chunks`；138 页中仅 1 页 `matched_elf_routes` 非空且为误匹配 | **台账失真** |
| 质量门禁 | `check-quality.js` 8 节全绿 —— 但**无一条**覆盖上述污染模式 | **门禁盲区** |

### 关键校正（推翻此前判断）

1. `&quot;` **不会**导致模板编译失败 —— `vue-template-compiler` 做标准 HTML 实体解码，`errors: []`。是运行时语义问题，不是编译阻塞。
2. `.concat(` 全域 987 处中 **584 处在 `<script>` 内属合法 JS**，真泄漏进模板仅 111 处，且 `"a".concat(b)` 是有效表达式，**不构成 bug**。
3. `slotProps`(921) / `slotItem`(6) 中绝大多数是**合法的 `v-slot` 具名解构**（如 `alarmHistory/index.vue:16`），只有 `v-if="N==slotProps"` 那 205 处是真 bug。
4. `Recovered_daf8_*.vue` 9 个文件**不是占位**，是功能完整的 a-textarea 字数统计包装组件。
5. 死函数是 **47 个**而非 27 个；且「出现次数==1」判据会漏掉 FinsCtl.go 那类「互相调用但无外部入口」的情形。

## What Changes

### 后端（backend/src）

- 为 16 条「假成功」路由补齐真实 handler，消除 `respondOK({handled:true})` 空响应
- 修复 `protocol/opcua/upstream_opcua.go:76` 的 `r.Value == nil`（函数值与 nil 比较，恒 false），解除 `go test` build failed
- 隔离 `github.com/shoenig/go-m1cpu` cgo 依赖链，使 `controllers`/`task/triggerAlarm` 测试二进制可运行
- 清理/接线 47 个零引用死函数，重点恢复 `FinsCtl.go` 整条 CSV 导入链路与 `sl651Ctl.go`
- 更新 `backend/analysis/quality.json`（159 stub 清单已过期，行号与判定失效）

### 前端（frontend/src）

- 修复 50 处 `ref="&quot;…&quot;"` 与 205 处 `v-if="N==slotProps"`
- 归一化 11,546 处模板内 `&quot;` 实体
- 将 `constants/modules/` 320 个 + `utils/modules/` 27 个合成垫片按 `analysis/deobf/*.js` 原始 chunk 重新提取真实实现；确无导出的才保留垫片并在门禁中显式登记
- 解析 `module-destinations.json` 中 7 个 unresolved webpack 模块
- 为 `scripts/check-quality.js` 增补第 9 节，把上述污染模式与 `isCompatibilityModule` 纳入门禁
- 清理 `src/dashboard/` 10 个零引用 `tpl-*.json` 孤儿产物

### 契约与台账（contracts/ docs/analysis/）

- 用 `frontend/src/constants/routes.js`（512 条真实 API 常量）重建 UI↔API 映射，替换 `ui_routes.json` 中误存前端路由路径的 `apis` 字段
- 回填 `routes.json` 的 `frontend_chunks`（当前 1/545）
- 以本 Spec 的验证结果更新 `coverage-ledger.json` 的 `verified` 字段与 `gaps` 段

### 不做（明确排除）

- 不改 `原项目/` 任何文件（只读基准）
- 不试图做指令级 1:1 还原：二进制已 stripped、pclntab magic 被重定位，函数签名由语义设计（`backend/analysis/EVIDENCE.md` 已声明）
- 不还原 25 条 `replace` 的私有 `third_party/*` 源码（源码缺失，已改用上游公开版）
- 不为「命名不美观」项（`param25`/`vm15`/`local19`/`module_52`）做全量重命名 —— 无语义、无碰撞、不影响运行，收益低于风险
- 不重写已验证可用的 API 层与 i18n 层

## Impact

- Affected specs: 后端路由契约（545）、协议栈（30）、前端页面契约（138）、质量门禁、运行时基线
- Affected code:
  - `backend/src/controllers/action_dispatcher.go`、`action_dispatcher_domains.go`、`FinsCtl.go`、`sl651Ctl.go`、`ModbusDataPushCtl.go`
  - `backend/src/protocol/opcua/upstream_opcua.go`
  - `backend/analysis/quality.json`
  - `frontend/src/views/**`、`frontend/src/components/**`、`frontend/src/constants/modules/**`、`frontend/src/utils/modules/**`
  - `frontend/scripts/check-quality.js`
  - `contracts/ui_routes.json`、`contracts/routes.json`、`docs/analysis/coverage-ledger.json`
- 不受影响：`原项目/`（只读）、`原项目/static` 静态资产、`frontend/dist` 构建流程、`原项目/conf` 配置

## ADDED Requirements

### Requirement: 后端假成功路由清零

系统 SHALL 使 `contracts/routes.json` 中全部 545 条路由在被调用时产生可观测的真实副作用或真实数据响应，不存在「返回 `{handled:true}` 但无 DB/文件/协议副作用」的路径。

#### Scenario: 协议列表路由返回真实数据

- **WHEN** 以已认证请求调用 `/GetFinsModelList`
- **THEN** 响应体包含 `fins_devices_data_model` 表的分页数据，且 `handled` 字段不出现在业务响应中
- **AND** 对 `/GetCOMLIModelList`、`/GetCOMLIDataList`、`/GetEthernetIPModelList`、`/GetEthernetIPDataList`、`/GetFinsDataList`、`/GetSL651ModelList`、`/GetSL651DataList`、`/GetVirtualDeviceModelList`、`/GetVirtualDeviceDataList` 同样成立

#### Scenario: 脚本与 SQL 执行路由真实生效

- **WHEN** 调用 `/ExecSysScript`、`/GetSystemData`、`/UpdateDataModel/:muid`、`/SystemExecSQLQuery`
- **THEN** 分别产生脚本执行记录、真实系统数据读取、模型数据落库、SQL 查询结果
- **AND** 不再由 `handleGenericAction` 的 `controllerTable == ""` 分支提前返回

#### Scenario: 假成功兜底不可达

- **WHEN** 静态扫描 358 个 (controller, action) 分发对
- **THEN** 落到 `handleGenericAction` 且 `controllerTable` 为空的对数为 **0**

### Requirement: 后端测试套件可执行

系统 SHALL 使 `backend/src` 全部 9 个测试包在 `go test ./...` 下完成编译并执行，不因第三方 cgo 依赖或 vet 告警中断。

#### Scenario: cgo 依赖不再阻断测试

- **WHEN** 执行 `cd backend/src && go test ./...`
- **THEN** `controllers`（9 Test）与 `task/triggerAlarm`（2 Test）不再出现 `SIGSEGV: signal arrived during cgo execution ... shoenig/go-m1cpu`
- **AND** 全部 9 包 exit 0

#### Scenario: vet 告警清零

- **WHEN** 执行 `go vet ./...`
- **THEN** `protocol/opcua/upstream_opcua.go:76` 的 `comparison of function Value == nil is always false` 不再出现

### Requirement: 后端死函数清零或接线

系统 SHALL 使 `backend/src` 中不存在「已定义、无外部调用入口」的函数；确有业务语义的必须接入分发链，确无业务语义的必须删除。

#### Scenario: Fins 导入链路接通

- **WHEN** 调用 `/ImportFinsData/:muid` 并上传合法 CSV
- **THEN** `FinsCtl.go` 的 `readFinsImport` → `parseFinsImportRow` → `validateFinsPackageRealData` 链路被执行
- **AND** `models.ImportFinsModelData` 事务被调用，数据落库

#### Scenario: 零引用符号归零

- **WHEN** 全仓扫描「定义处外零引用」的函数符号
- **THEN** 数量为 **0**
- **AND** 「互相调用但无外部入口」的闭环簇（如 `FinsCtl.go` 10 函数、`sl651Ctl.go` 1 函数）同样为 0

### Requirement: 前端运行时语义还原

系统 SHALL 使 `frontend/src` 中不存在因反混淆直译而产生的、导致运行时失效的模板表达式。

#### Scenario: 具名 ref 可访问

- **WHEN** 渲染 `dashboard/index.vue` 等 24 个受影响组件
- **THEN** `this.$refs.onlineDonut` 等取到真实 DOM 节点，非 `undefined`
- **AND** 全仓 `ref="&quot;` 出现次数为 0

#### Scenario: 插槽条件分支可成立

- **WHEN** 渲染 `snmpModel/index.vue` 等 32 个受影响组件的版本列
- **THEN** `v-if` 比较的是插槽作用域中的真实字段（如 `slotProps.record.version`）而非插槽对象本身
- **AND** 全仓 `v-if="\d+==slotProps"` 形式出现次数为 0

#### Scenario: 模板实体归一化

- **WHEN** 静态扫描 `frontend/src` 全部 `.vue`
- **THEN** `<template>` 区内 `&quot;` 出现次数为 **0**

### Requirement: 前端模块垫片替换为真实实现

系统 SHALL 使 `frontend/src/constants/modules/` 与 `frontend/src/utils/modules/` 中的模块导出真实业务值，合成垫片仅允许用于原始 chunk 确无可调用导出的模块，且必须在门禁中显式登记。

#### Scenario: constants 垫片比例下降

- **WHEN** 统计 `constants/modules/` 中导出 `isCompatibilityModule` 的文件数
- **THEN** 数量显著低于基线 320，且每个保留项在门禁白名单中有对应 moduleId 与「原 chunk 无导出」证据

#### Scenario: 垫片不再静默返回 undefined

- **WHEN** 任一路径引用垫片模块并读取其常量导出
- **THEN** 门禁第 9 节报出该引用点，不允许静默通过

#### Scenario: unresolved 模块解析完成

- **WHEN** 读取 `docs/analysis/module-destinations.json` 的 `unresolved`
- **THEN** 数组长度为 **0**（7 个 moduleId 全部解析到落盘文件）

### Requirement: 质量门禁覆盖反混淆残留

系统 SHALL 使 `frontend/scripts/check-quality.js` 对已识别的反混淆残留模式执行拦截，防止回退。

#### Scenario: 新增第 9 节生效

- **WHEN** 执行 `npm run check:quality`
- **THEN** 输出包含针对 `&quot;`（模板区）、`ref="&quot;"`、`v-if="N==slotProps"`、`isCompatibilityModule` 的独立计数与门禁判定
- **AND** 修复完成后上述四项计数均为 0（白名单除外），`errorCount` 为 0

#### Scenario: 人为注入可被捕获

- **WHEN** 在任一 `.vue` 模板中临时写入 `ref="&quot;test&quot;"`
- **THEN** 门禁以非零退出码失败

### Requirement: UI 与 API 契约双向可验证

系统 SHALL 使前端页面到后端路由的映射基于 `frontend/src/constants/routes.js` 的 512 条真实 API 常量建立，并写入契约台账。

#### Scenario: 页面 API 映射可匹配后端路由

- **WHEN** 读取 `contracts/ui_routes.json` 的 `pages[].apis`
- **THEN** 其中出现的字符串是后端路由路径（可在 `contracts/routes.json` 中查到），不再是前端页面路径
- **AND** 可匹配率显著高于基线「140 个中仅 1 个（且为误匹配）」

#### Scenario: 后端路由回指前端 chunk

- **WHEN** 读取 `contracts/routes.json` 的 `routes[].frontend_chunks`
- **THEN** 非空条目数显著高于基线 1/545

### Requirement: 运行时行为对等验证

系统 SHALL 以 `原项目/FcxServer` 的只读运行时基线为依据，对修复后的后端做行为对等比对。

#### Scenario: 只读探测无回退

- **WHEN** 对还原版后端重放 `docs/analysis/runtime-baseline/readonly_probe.json` 的 133 条只读探测
- **THEN** 原基线中 111 条 200 的路由在还原版上不出现新的 4xx/5xx
- **AND** 差异项通过 `tools/reverse/parity_diff.py` 逐条给出 status/ctype/keys 对比说明

#### Scenario: 登录契约不变

- **WHEN** 以 `Username/password/appid` 调用 `POST /login`
- **THEN** 响应 `code=1000` 且 `data` 含 `devicePermissions/expireAt/permissions/roles/token/user`
- **AND** 错误分支统一返回 `{"code":-1}`

## MODIFIED Requirements

### Requirement: 还原覆盖度台账

`docs/analysis/coverage-ledger.json` 的 `verified` 字段 SHALL 反映实际验证结果，而非统一的 `false`；`gaps` 段 SHALL 反映本 Spec 闭合后的真实剩余缺口。

#### Scenario: 台账更新

- **WHEN** 本 Spec 的验证阶段完成
- **THEN** `summary` 中新增可核对的验证计数（已验证路由数、已验证页面数）
- **AND** `gaps.unverified_functions` / `business_unverified` 按实际验证进展下降
- **AND** `unmatched_ui_pages` 的 44 条逐条标注「原程序亦不可达」或「已补齐还原」

### Requirement: 后端质量报告

`backend/analysis/quality.json` SHALL 与当前代码状态一致。基线的 `stubs=159`（2.12%）经抽查已失效 —— 被标记为 `comment_only` 的 `task/CustomReport/scheduler.go:8 CustomReportPthread` 实际在第 59 行为 `cronOnce.Do(...)` + `retentionLoop()` 真实实现。

#### Scenario: 重新生成质量报告

- **WHEN** 执行 `backend/tools/pclntab/quality_report.py` 重新生成
- **THEN** `stub` 判定基于当前行号与当前函数体，行号可跳转验证
- **AND** 自写脚本扫描「函数体仅有注释紧跟 `}`」的结果与报告一致（当前实测为 0 命中）

## REMOVED Requirements

### Requirement: 以 `frontend/src/dashboard/tpl-*.json` 作为仪表盘数据源

**Reason**: 10 个 `tpl-*.json` 由 `frontend/analysis/gen_dashboard.py` 生成，全仓库（`src`/`tests`/`scripts`）零引用，是分析脚本中间产物误入 `src`。
**Migration**: 移出 `frontend/src`；若后续需要仪表盘模板，改由 `frontend/analysis/` 输出到 `docs/analysis/` 或 `contracts/`，不进源码树。

### Requirement: 合成垫片作为 `constants/modules` 的默认降级

**Reason**: `isCompatibilityModule` 垫片被设计为「materialized as a named, harmless compatibility module rather than an empty object」，恰好绕过 `check-quality.js` 第 3 节的 `exportdefault{};` 空对象拦截，使 320 个静默 undefined 模块「门禁全绿」。
**Migration**: 按原始 chunk 重新提取真实实现；确无导出的保留垫片但在门禁白名单登记 moduleId 与证据，未登记的引用点直接失败。