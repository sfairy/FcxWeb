# 重构前基线记录

记录时间：重构开始前（工作区已存在 25 个后端未提交修改文件，全部保留）。

## 前端基线

- `npm run check`：通过（check-pages 138 路由；check-quality errorCount=0；check-api-layer ok）。
- `node tools/reverse/analyze_frontend.js`：扫描代码/配置文件 286（Vue 177 / JS 104 / JSON 5），总行数 132,668。
  - 非 PascalCase 文件 253、单字母绑定、编号合成标识符、通名 Vue data key/methods/props、压缩默认导出映射均记录于 `docs/analysis/frontend-code-analysis-pre-refactor.json`。

## 后端基线

- `go test ./gates`：通过。
- `go run backend/tools/analyze_backend/main.go`：扫描 634 文件（Go 627 / 测试 23 / C-H 5 / SQL 2），总行数 121,062，包目录 109。
  - 明细分项记录于 `docs/analysis/backend-code-analysis-pre-refactor.json`。

## 工作树说明

- 重构基于当前工作树进行，不执行 `git stash`/`reset`/`checkout`。
- `原项目/**` 全程只读。
