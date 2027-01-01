// Package models —— ISMServer 逆向还原（组态页面组 display_model_layer）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.DisplayModelPageAdd / DisplayModelPageEdit /
// DisplayModelPageDel / DisplayModelPageSetHome / DisplayModelPageSort、
// nextDisplayModelPageSortOrder、ensureDisplayModelLayerSortOrder），
// legacy/analysis/schema.sql（display_model_layer 含 page_id / page_name / is_home / page_type /
// sort_order / is_login 列）。
package models

// displayModelPageHomeYes / displayModelPageHomeNo —— is_home 取值：1 为默认首页页签
const (
	displayModelPageHomeYes = 1
	displayModelPageHomeNo  = 0
)

// ensureDisplayModelLayerSortOrder 幂等补齐 display_model_layer.sort_order 列。
// 早期库无该列（页签顺序仅靠 created_at 推断），此处用 ALTER TABLE 补默认 0。

// nextDisplayModelPageSortOrder 计算组态模型下一个页签的排序号：
// 取该模型现有页签 sort_order 最大值 +1（无页签时从 0 开始）。

// DisplayModelPageAdd 在指定组态模型下新增页签（图层）：
// 补齐 page_id / sort_order，未指定 page_id 时用随机串；首页标志置 0。

// DisplayModelPageEdit 更新组态页签：按主键定位，仅允许改名称/图层/组件/登录可见位，
// 页签归属（model_id）与首页标志不在此改动（首页走 DisplayModelPageSetHome）。

// DisplayModelPageDel 删除组态页签（事务）：删除自身；若删的是首页页签，
// 则把剩余页签中的第一个顺延为首页，避免出现无首页的组态。

// 组态已无页签：无需指定首页

// DisplayModelPageSetHome 设置默认首页页签（事务）：同一模型下先全部清零，再把目标页签置 1，
// 保证 is_home 在模型内唯一。

// DisplayModelPageSortPage 页签排序项（前端拖拽后的顺序）
type DisplayModelPageSortPage struct {
	PageId    string
	SortOrder int
}

// DisplayModelPageSort 批量保存页签顺序（事务）：按传入顺序重写 sort_order，
// 保证与前端拖拽结果一致。

// DisplayModelPageList 按组态模型查询页签列表（按 sort_order 升序）
