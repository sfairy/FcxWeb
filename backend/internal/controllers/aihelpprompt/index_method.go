// Package aihelpprompt —— ISMServer 逆向还原（IndexMethod.go）。
//
// 二进制确证名（legacy/analysis/symbols.json，pclntab 点号子包 `controllers/aihelpprompt.Index.*`）：
//
//	Select / allIDs / assemble / catalog / idsInOrder / score（另有 get）
//
// 说明：`Index` 在二进制中既不是包名也不是被误判的类型——它是 AI 助手提示词索引结构体，
// Go 不允许包级函数与类型同名，因此其方法组以点号子包 `controllers/aihelpprompt.Index` 出现。
// Index.go 中已声明 BuildIndex/IndexOf/Resolve 等包级函数，本文件补齐 *Index 的方法组。
// 语义：从 Markdown 提示词文档构建倒排/顺序索引，检索时按关键词召回并加权打分，
// 结果按 catalog 顺序组装，保证与原文档结构一致的输出顺序。
// 依据：Index.go 既有函数（extractKeywords/compactText/splitHeading/parseID/charCount）、
// legacy/analysis/symbols.json 的 Index.Select（含闭包）与 Index.score（含闭包）。
package aihelpprompt

import (
	"sort"
	"strings"
	"unicode/utf8"
)

// entry 一条提示词条目（由 Markdown 小节派生）。
type entry struct {
	// id 条目数字编号（parseID 的产物）
	recordID int
	// heading 小节标题（splitHeading 的产物）
	heading string
	// body 小节正文（已 compactText 压缩空白）
	body string
	// catalog 所属目录名（文档一级标题）
	catalog string
	// text 参与检索的合并文本（heading + body + catalog）
	text string
	// keywords 该条目召回的关键词
	keywords []string
}

// Index AI 助手提示词索引。零值可用。
type Index struct {
	// titles 条目 id → 标题（catalog 顺序无关）
	titles map[int]string
	// bodies 条目 id → 正文
	bodies map[int]string
	// catalogs 条目 id → 所属目录
	catalogs map[int]string
	// catalogOrder 目录出现顺序（用于 assemble 保序）
	catalogOrder []string
	// order 条目在原文中的出现顺序（用于 idsInOrder 保序）
	order []int
	// keywords 全局关键词集合
	keywords map[string]bool
}

// get 取条目文本；不存在返回空串（已确证名，本文件补齐）。
func (ix *Index) get(recordID int) string {
	if ix == nil || ix.bodies == nil {
		return ""
	}
	if title, ok := ix.titles[recordID]; ok {
		return title + "\n" + ix.bodies[recordID]
	}
	return ix.bodies[recordID]
}

// catalog 返回 id 所属目录名；未知 id 返回空串。
func (ix *Index) catalog(recordID int) string {
	if ix == nil || ix.catalogs == nil {
		return ""
	}
	return ix.catalogs[recordID]
}

// allIDs 返回索引中全部条目 id（按原文出现顺序）。
func (ix *Index) allIDs() []int {
	if ix == nil {
		return nil
	}
	out := make([]int, len(ix.order))
	copy(out, ix.order)
	return out
}

// idsInOrder 从候选集中筛出存在于索引且保持原文顺序的 id 列表。
func (ix *Index) idsInOrder(ids map[int]bool) []int {
	if ix == nil || len(ids) == 0 {
		return nil
	}
	out := make([]int, 0, len(ids))
	for _, recordID := range ix.order {
		if ids[recordID] {
			out = append(out, recordID)
		}
	}
	return out
}

// score 对候选条目按提问文本打分：
// 命中关键词计基础分，标题命中加权，目录命中加权，文本长度做轻微衰减，
// 结果按分数降序、id 升序稳定排序。
func (ix *Index) score(query string, candidates []int) []int {
	if ix == nil || len(candidates) == 0 {
		return nil
	}
	words := extractWords(query)
	type scored struct {
		recordID    int
		scoredValue int
	}
	out := make([]scored, 0, len(candidates))
	for _, recordID := range candidates {
		title := ix.titles[recordID]
		text := ix.textOf(recordID)
		numberValue := 0
		for _, scoreValue := range words {
			if !strings.Contains(text, scoreValue) {
				continue
			}
			numberValue += utf8.RuneCountInString(scoreValue)
			if strings.Contains(strings.ToLower(title), scoreValue) {
				numberValue += utf8.RuneCountInString(scoreValue) * 2
			}
			if cat := ix.catalog(recordID); cat != "" && strings.Contains(strings.ToLower(cat), scoreValue) {
				numberValue += utf8.RuneCountInString(scoreValue)
			}
		}
		// 轻微长度衰减：过长条目排序靠后
		numberValue -= len(text) / 1000
		out = append(out, scored{recordID: recordID, scoredValue: numberValue})
	}
	sort.SliceStable(out, func(count, currentCount int) bool {
		if out[count].scoredValue != out[currentCount].scoredValue {
			return out[count].scoredValue > out[currentCount].scoredValue
		}
		return out[count].recordID < out[currentCount].recordID
	})
	ids := make([]int, 0, len(out))
	for _, currentScoreValue := range out {
		ids = append(ids, currentScoreValue.recordID)
	}
	return ids
}

// assemble 按 catalog 顺序组装条目 id 列表：目录内保持原文顺序，目录按首次出现顺序。
func (ix *Index) assemble(ids []int) []int {
	if ix == nil || len(ids) == 0 {
		return nil
	}
	keep := make(map[int]bool, len(ids))
	for _, recordID := range ids {
		keep[recordID] = true
	}
	out := make([]int, 0, len(ids))
	for _, cat := range ix.catalogOrder {
		for _, currentRecordID := range ix.order {
			if !keep[currentRecordID] {
				continue
			}
			if ix.catalog(currentRecordID) == cat {
				out = append(out, currentRecordID)
				delete(keep, currentRecordID)
			}
		}
	}
	// 无目录归属的条目按原文顺序追加
	for _, previousRecordID := range ix.order {
		if keep[previousRecordID] {
			out = append(out, previousRecordID)
			delete(keep, previousRecordID)
		}
	}
	return out
}

// Select 检索入口：按提问文本召回候选条目，打分后按 catalog 顺序组装。
// limit <= 0 表示不截断。
func (ix *Index) Select(query string, limit int) []int {
	if ix == nil || strings.TrimSpace(query) == "" {
		return nil
	}
	candidates := ix.allIDs()
	// 关键词预筛：至少命中一个关键词，或全部条目参与打分
	words := extractWords(query)
	if len(words) > 0 {
		hits := make(map[int]bool, len(candidates))
		for _, recordID := range candidates {
			text := ix.textOf(recordID)
			for _, selectValue := range words {
				if strings.Contains(text, selectValue) {
					hits[recordID] = true
					break
				}
			}
		}
		candidates = ix.idsInOrder(hits)
	}
	ids := ix.score(query, candidates)
	ids = ix.assemble(ids)
	if limit > 0 && len(ids) > limit {
		ids = ids[:limit]
	}
	return ids
}

// textOf 返回条目的检索文本（标题 + 正文）。
func (ix *Index) textOf(recordID int) string {
	return ix.titles[recordID] + "\n" + ix.bodies[recordID]
}

// Get 返回 id 条目的完整文本（标题 + 正文）；跨包调用入口。
func (ix *Index) Get(recordID int) string { return ix.get(recordID) }

// extractWords 从提问文本提取参与检索的词元：
// 连续的 ASCII 字母数字段与小节号（如 "3.2"），并做小写归一。
func extractWords(query string) []string {
	compact := strings.Join(strings.Fields(query), "")
	var words []string
	var sb strings.Builder
	flush := func() {
		if sb.Len() > 0 {
			words = append(words, strings.ToLower(sb.String()))
			sb.Reset()
		}
	}
	runes := []rune(compact)
	for i := 0; i < len(runes); i++ {
		wordsItem := runes[i]
		if (wordsItem >= 'a' && wordsItem <= 'z') || (wordsItem >= 'A' && wordsItem <= 'Z') || (wordsItem >= '0' && wordsItem <= '9') {
			sb.WriteRune(wordsItem)
			continue
		}
		if wordsItem == '.' && sb.Len() > 0 {
			// 数字小节号（如 3.2）保留小数点
			wordsValue := i + 1
			if wordsValue < len(runes) && runes[wordsValue] >= '0' && runes[wordsValue] <= '9' {
				sb.WriteRune(wordsItem)
				sb.WriteRune(runes[wordsValue])
				i = wordsValue
				continue
			}
		}
		flush()
	}
	flush()
	return words
}
