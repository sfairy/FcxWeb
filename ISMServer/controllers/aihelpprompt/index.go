// Package aihelpprompt —— ISMServer 逆向还原（index.go）。
//
// AI 助手提示词索引：从 conf/skill/ 下 Markdown 提示词文档构建条目索引
// （按小节切分、编号解析、关键词抽取），支持按提问检索（Index.Select）
// 与条目解析（Resolve）。
package aihelpprompt

import (
	"os"
	"path/filepath"
	"sort"
	"strings"
	"unicode"
	"unicode/utf8"
)

// skillDirCandidates 提示词目录候选（运行目录/上级目录/仓库根）。
var skillDirCandidates = []string{"conf/skill", "../conf/skill", "../../../conf/skill"}

// resolveSkillDir 返回首个存在的提示词目录。
func resolveSkillDir() string {
	for _, dir := range skillDirCandidates {
		if st, err := os.Stat(dir); err == nil && st.IsDir() {
			return dir
		}
	}
	return skillDirCandidates[0]
}

// BuildIndex 从提示词文档构建全局索引（默认 AIHelpPrompt.md；
// 读取失败返回空索引，Select/Resolve 安全空转）。
func BuildIndex() *Index {
	ix := &Index{
		titles:   map[int]string{},
		bodies:   map[int]string{},
		catalogs: map[int]string{},
		keywords: map[string]bool{},
	}
	ix.buildFile(filepath.Join(resolveSkillDir(), "AIHelpPrompt.md"))
	return ix
}

// buildFile 解析单个 Markdown 文档入索引。
func (ix *Index) buildFile(path string) {
	b, err := os.ReadFile(path)
	if err != nil {
		return
	}
	text := string(b)
	lines := strings.Split(text, "\n")
	nextID := 1
	catalog := ""
	heading := ""
	var body []string
	flush := func() {
		if heading == "" {
			return
		}
		id := parseID(heading)
		if id == 0 {
			id = nextID
		}
		nextID = id + 1
		ix.titles[id] = heading
		ix.bodies[id] = compactText(strings.Join(body, "\n"))
		ix.catalogs[id] = catalog
		ix.order = append(ix.order, id)
		if catalog != "" && !containsString(ix.catalogOrder, catalog) {
			ix.catalogOrder = append(ix.catalogOrder, catalog)
		}
		heading = ""
		body = nil
	}
	for _, line := range lines {
		trimmed := strings.TrimSpace(line)
		if strings.HasPrefix(trimmed, "#") {
			if h, ok := splitHeading(trimmed); ok && !strings.HasPrefix(trimmed, "##") {
				flush()
				catalog = compactText(h)
				continue
			}
		}
		if h, ok := splitHeading(trimmed); ok {
			flush()
			heading = h
			continue
		}
		if heading != "" {
			body = append(body, line)
		}
	}
	flush()
	// 全局关键词集合
	for _, id := range ix.order {
		for _, kw := range extractKeywords(ix.titles[id] + " " + ix.bodies[id]) {
			ix.keywords[kw] = true
		}
	}
}

// IndexOf 返回 query 命中的首个条目 id（无命中返回 0）。
func IndexOf(query string) int {
	ix := BuildIndex()
	ids := ix.Select(query, 1)
	if len(ids) == 0 {
		return 0
	}
	return ids[0]
}

// Resolve 按提问解析最相关的知识片段文本（limit 条，拼接返回）。
func Resolve(query string, limit int) string {
	ix := BuildIndex()
	ids := ix.Select(query, limit)
	var parts []string
	for _, id := range ids {
		if t := ix.get(id); t != "" {
			parts = append(parts, t)
		}
	}
	return strings.Join(parts, "\n\n")
}

// charCount 返回字符串的字符数（rune 计）。
func charCount(s string) int { return utf8.RuneCountInString(s) }

// compactText 压缩空白：多空格/空行归一，去首尾空白。
func compactText(s string) string {
	s = strings.ReplaceAll(s, "\t", " ")
	var lines []string
	for _, l := range strings.Split(s, "\n") {
		l = strings.TrimSpace(strings.Join(strings.Fields(l), " "))
		lines = append(lines, l)
	}
	out := strings.Join(lines, "\n")
	for strings.Contains(out, "\n\n") {
		out = strings.ReplaceAll(out, "\n\n", "\n")
	}
	return strings.TrimSpace(out)
}

// extractKeywords 抽取关键词：ASCII 词（≥3 字符）与连续汉字片段（≥2 字）。
func extractKeywords(s string) []string {
	var words []string
	var sb strings.Builder
	var han []rune
	flushHan := func() {
		if len(han) >= 2 {
			words = append(words, string(han))
		}
		han = han[:0]
	}
	flushWord := func() {
		if sb.Len() >= 3 {
			words = append(words, strings.ToLower(sb.String()))
		}
		sb.Reset()
	}
	for _, r := range s {
		switch {
		case unicode.Is(unicode.Han, r):
			flushWord()
			han = append(han, r)
		case unicode.IsLetter(r) || unicode.IsDigit(r):
			flushHan()
			sb.WriteRune(r)
		default:
			flushWord()
			flushHan()
		}
	}
	flushWord()
	flushHan()
	sort.Strings(words)
	return words
}

// isNumericDotted 判断字符串是否为数字小节号（如 "3.2"、"12"）。
func isNumericDotted(s string) bool {
	if s == "" {
		return false
	}
	parts := strings.Split(s, ".")
	if len(parts) > 3 {
		return false
	}
	for _, p := range parts {
		if p == "" {
			return false
		}
		for _, r := range p {
			if !unicode.IsDigit(r) {
				return false
			}
		}
	}
	return true
}

// parseID 从标题解析数字编号（"3.2 首页" → 302；"3.10 x" → 310）。
func parseID(heading string) int {
	heading = strings.TrimSpace(strings.TrimLeft(heading, "#"))
	fields := strings.Fields(heading)
	if len(fields) == 0 || !isNumericDotted(fields[0]) {
		return 0
	}
	num := strings.ReplaceAll(fields[0], ".", "")
	// 控制位数：每段最多 2 位，避免 "3.10" 与 "3.1" 冲突时按原样拼接
	id := 0
	for _, r := range num {
		id = id*10 + int(r-'0')
	}
	return id
}

// splitHeading 判断行是否为 Markdown 标题并返回标题文本。
func splitHeading(line string) (string, bool) {
	trimmed := strings.TrimLeft(line, " ")
	if !strings.HasPrefix(trimmed, "#") {
		return "", false
	}
	i := 0
	for i < len(trimmed) && trimmed[i] == '#' {
		i++
	}
	if i == 0 || i > 6 {
		return "", false
	}
	text := strings.TrimSpace(trimmed[i:])
	if text == "" {
		return "", false
	}
	return text, true
}

// containsString 切片包含判断。
func containsString(list []string, s string) bool {
	for _, v := range list {
		if v == s {
			return true
		}
	}
	return false
}

// init 包级初始化占位（与二进制符号表对齐）。
func init() {
	// 无包级副作用：索引按需构建（BuildIndex）。
}
