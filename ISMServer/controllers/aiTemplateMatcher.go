// Package controllers —— ISMServer 逆向还原（aiTemplateMatcher.go）。
//
// 依据 analysis/symbols.json：matchAi2DTemplate / deriveAi2DTemplateTitle /
// aiTextSimilarity。语义：按用户需求文本与模板关键词匹配打分，
// 命中阈值即采用模板（不调 LLM），并派生页面标题。
package controllers

import (
	"sort"
	"strings"
	"unicode"
)

// ai2DTemplateMatch 模板匹配结果。
type ai2DTemplateMatch struct {
	// template 命中的模板（nil 表示未命中）
	template map[string]interface{}
	// score 匹配得分
	score float64
	// keywords 命中的关键词
	keywords []string
}

// ai2DTemplateMatchThreshold 命中阈值（关键词加权分）。
const ai2DTemplateMatchThreshold = 2.0

// matchAi2DTemplate 按需求文本匹配最优模板：
// 关键词硬命中计 weight*2 分，description 词面命中计 1 分，
// 取最高分且超过阈值者；全部未达阈值返回 nil。
func matchAi2DTemplate(query string) *ai2DTemplateMatch {
	q := strings.ToLower(strings.TrimSpace(query))
	if q == "" {
		return nil
	}
	var best *ai2DTemplateMatch
	for _, t := range loadAi2DTemplates() {
		weight := 1.0
		if w, ok := t["weight"].(float64); ok && w > 0 {
			weight = w
		}
		matched := false
		var hits []string
		for _, kw := range templateKeywordsOf(t) {
			k := strings.ToLower(strings.TrimSpace(kw))
			if k != "" && strings.Contains(q, k) {
				matched = true
				hits = append(hits, kw)
			}
		}
		score := 0.0
		if matched {
			score += weight * float64(len(hits)) * 2
		}
		desc, _ := t["description"].(string)
		score += aiTextSimilarity(q, strings.ToLower(desc)) * weight
		name, _ := t["templateName"].(string)
		score += aiTextSimilarity(q, strings.ToLower(name)) * weight
		if best == nil || score > best.score {
			best = &ai2DTemplateMatch{template: t, score: score, keywords: hits}
		}
	}
	if best == nil || best.score < ai2DTemplateMatchThreshold {
		return nil
	}
	return best
}

// templateKeywordsOf 安全提取模板 keywords。
func templateKeywordsOf(t map[string]interface{}) []string {
	if arr, ok := t["keywords"].([]interface{}); ok {
		out := make([]string, 0, len(arr))
		for _, v := range arr {
			if s, ok := v.(string); ok {
				out = append(out, s)
			}
		}
		return out
	}
	return nil
}

// deriveAi2DTemplateTitle 从用户需求派生页面标题：
// 提取需求中的引号片段或前 12 个汉字，回退模板名。
func deriveAi2DTemplateTitle(query string, fallback string) string {
	q := strings.TrimSpace(query)
	for _, pair := range [][2]string{{"「", "」"}, {"“", "”"}, {"\"", "\""}, {"《", "》"}} {
		if i := strings.Index(q, pair[0]); i >= 0 {
			if j := strings.Index(q[i+len(pair[0]):], pair[1]); j >= 0 {
				if title := strings.TrimSpace(q[i+len(pair[0]) : i+len(pair[0])+j]); title != "" {
					return title
				}
			}
		}
	}
	runes := []rune(q)
	if len(runes) > 12 {
		runes = runes[:12]
	}
	if title := strings.TrimSpace(string(runes)); title != "" {
		return title
	}
	return fallback
}

// aiTextSimilarity 词面相似度（0~1）：按字符 bigram Jaccard。
func aiTextSimilarity(a, b string) float64 {
	a = normalizeSimilarityText(a)
	b = normalizeSimilarityText(b)
	if a == "" || b == "" {
		return 0
	}
	if a == b {
		return 1
	}
	as := bigrams(a)
	bs := bigrams(b)
	if len(as) == 0 || len(bs) == 0 {
		return 0
	}
	inter := 0
	seen := map[string]bool{}
	for k := range as {
		seen[k] = true
	}
	for k := range bs {
		if seen[k] {
			inter++
		}
	}
	union := len(as) + len(bs) - inter
	if union == 0 {
		return 0
	}
	return float64(inter) / float64(union)
}

// normalizeSimilarityText 归一：仅保留汉字/字母/数字并小写。
func normalizeSimilarityText(s string) string {
	var sb strings.Builder
	for _, r := range strings.ToLower(s) {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			sb.WriteRune(r)
		}
	}
	return sb.String()
}

// bigrams 字符 bigram 集合。
func bigrams(s string) map[string]bool {
	out := map[string]bool{}
	runes := []rune(s)
	if len(runes) == 1 {
		out[s] = true
		return out
	}
	for i := 0; i+1 < len(runes); i++ {
		out[string(runes[i:i+2])] = true
	}
	return out
}

// sortAi2DTemplateMatches 按得分降序排序（内部辅助，保持输出稳定）。
func sortAi2DTemplateMatches(matches []*ai2DTemplateMatch) {
	sort.SliceStable(matches, func(i, j int) bool { return matches[i].score > matches[j].score })
}
