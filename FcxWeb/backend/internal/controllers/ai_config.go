// Package controllers —— FcxWeb 逆向还原（AiConfig.go）。
//
// 依据 legacy/analysis/symbols.json：本文件承载 AI 配置（conf/ai.conf）读写、
// 系统信息辅助（磁盘/主机/网络）、授权机器码、文件工具（复制/压缩/下载）
// 与 LVGL 运行时部署等杂项包级函数。
// 原实现为 go:embed/内嵌资源处（builtInSkillPrompt、skillPromptCandidates），
// 现降级为读 conf/skill/ 下文件。
package controllers

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"

	"gopkg.in/ini.v1"

	"fcxweb/backend/internal/config"
	common "fcxweb/backend/internal/protocol/common"
)

// skillDir 技能提示词目录（conf/skill；缺失回退上级 monorepo）。
const skillDir = "conf/skill"

// aiConfPath AI 配置文件路径。
const aiConfPath = "conf/ai.conf"

// skillDirFallback 技能提示词目录回退（monorepo 布局）。
const skillDirFallback = "../../../conf/skill"

// aiConfPathFallback AI 配置回退路径。
const aiConfPathFallback = "../../../conf/ai.conf"

// resolveSkillDir 返回首个存在的技能目录。
func resolveSkillDir() string {
	if st, err := os.Stat(skillDir); err == nil && st.IsDir() {
		return skillDir
	}
	return skillDirFallback
}

// resolveAIConfPath 返回首个存在的 ai.conf 路径。
func resolveAIConfPath() string {
	if _, err := os.Stat(aiConfPath); err == nil {
		return aiConfPath
	}
	return aiConfPathFallback
}

// flexibleInt 兼容 JSON 中整型/字符串两种写法的整数字段。
type flexibleInt int

// UnmarshalJSON 实现 json.Unmarshaler：数字或可转数字的字符串均可。
func (flexibleInt2 *flexibleInt) UnmarshalJSON(payload []byte) error {
	text := strings.Trim(strings.TrimSpace(string(payload)), `"`)
	if text == "" {
		*flexibleInt2 = 0
		return nil
	}
	number, err := strconv.Atoi(text)
	if err != nil {
		return err
	}
	*flexibleInt2 = flexibleInt(number)
	return nil
}

// stringOrSlice 兼容 JSON 中字符串/字符串数组两种写法。
type stringOrSlice []string

// UnmarshalJSON 实现 json.Unmarshaler：字符串按换行/逗号切分，数组直通。
func (currentStringOrSlice *stringOrSlice) UnmarshalJSON(payload []byte) error {
	text := strings.TrimSpace(string(payload))
	if text == "" {
		*currentStringOrSlice = nil
		return nil
	}
	if strings.HasPrefix(text, "[") {
		var valueList []string
		if err := json.Unmarshal(payload, &valueList); err != nil {
			return err
		}
		*currentStringOrSlice = valueList
		return nil
	}
	var textContent string
	if err := json.Unmarshal(payload, &textContent); err != nil {
		return err
	}
	*currentStringOrSlice = stringValueList(textContent)
	return nil
}

// stringValueList 按逗号/分号/换行切分字符串并去空项。
func stringValueList(text string) []string {
	text = strings.ReplaceAll(text, ";", ",")
	text = strings.ReplaceAll(text, "\n", ",")
	text = strings.ReplaceAll(text, "\r", ",")
	parts := strings.Split(text, ",")
	out := make([]string, 0, len(parts))
	for _, rawFieldValue := range parts {
		if rawFieldValue = strings.TrimSpace(rawFieldValue); rawFieldValue != "" {
			out = append(out, rawFieldValue)
		}
	}
	return out
}

// builtInSkillPrompt 内置技能提示词兜底（conf/skill 缺失时的最小内嵌版本）。
func builtInSkillPrompt() string {
	return "你是 FcxWeb 工业物联网平台的 AI 助手，请用简体中文简洁回答。"
}

// clearModelBase 清除视频分析模型基线字段。
func clearModelBase(mapping map[string]interface{}) {
	delete(mapping, "base")
	delete(mapping, "baseline")
}

// defaultAIConfigContent 生成缺省 ai.conf 内容（无配置文件时落盘用）。
func defaultAIConfigContent() string {
	return `enabled=false
baseurl=https://api.siliconflow.cn/v1/chat/completions
helppromptbudget=0
mcpurl=
timeoutseconds=600
apikey=
models=
model=
mcptoolargs={}
mcptoolname=
mcpapikey=
`
}

// ensureOneTicketParam 保证 ticket 参数只出现一次（查询串规整）。
func ensureOneTicketParam(query string) string {
	parts := strings.Split(query, "&")
	out := make([]string, 0, len(parts))
	seen := false
	for _, paramValue := range parts {
		if strings.HasPrefix(paramValue, "ticket=") {
			if seen {
				continue
			}
			seen = true
		}
		out = append(out, paramValue)
	}
	return strings.Join(out, "&")
}

// extractDirective 从 AI 响应文本提取 <!--DIRECTIVE:...--> 指令块。
func extractDirective(text string) map[string]string {
	out := map[string]string{}
	for {
		i := strings.Index(text, "<!--DIRECTIVE:")
		if i < 0 {
			break
		}
		numberValue := strings.Index(text[i:], "-->")
		if numberValue < 0 {
			break
		}
		body := text[i+len("<!--DIRECTIVE:") : i+numberValue]
		text = text[i+numberValue+3:]
		currentNumberValue := strings.Index(body, "=")
		if currentNumberValue > 0 {
			out[strings.TrimSpace(body[:currentNumberValue])] = strings.TrimSpace(body[currentNumberValue+1:])
		}
	}
	return out
}

// formatDataSourceList 把数据源配置列表格式化为「名称(类型)」摘要。
func formatDataSourceList(resultList []map[string]interface{}) []string {
	out := make([]string, 0, len(resultList))
	for _, sourceValue := range resultList {
		sourceName, _ := sourceValue["name"].(string)
		typ, _ := sourceValue["type"].(string)
		if typ == "" {
			out = append(out, sourceName)
			continue
		}
		out = append(out, fmt.Sprintf("%s(%s)", sourceName, typ))
	}
	return out
}

// getTicket 从请求查询串提取 ticket（供 SSO 跳转）。
func getTicket(query string) string {
	for _, ticketValue := range strings.Split(query, "&") {
		if strings.HasPrefix(ticketValue, "ticket=") {
			return strings.TrimPrefix(ticketValue, "ticket=")
		}
	}
	return ""
}

// hasTicket 判断查询串是否携带 ticket。
func hasTicket(query string) bool { return getTicket(query) != "" }

// validateTicket 校验 ticket 非空且未过期（简化：非空即通过，过期由调用方会话层判断）。
func validateTicket(ticket string) bool { return strings.TrimSpace(ticket) != "" }

// hasAnalysisModelReference 判断视频分析配置文本是否引用了模型。
func hasAnalysisModelReference(analysisModels string) bool {
	return strings.TrimSpace(analysisModels) != "" && analysisModels != "[]" && analysisModels != "{}"
}

// hasGBChannelAnalysisModelReference 判断国标通道分析配置是否引用模型。
func hasGBChannelAnalysisModelReference(text string) bool { return hasAnalysisModelReference(text) }

// init 包级初始化：预热 AI 配置缓存（失败静默，运行期按需重读）。
func init() {
	go func() {
		if _, err := loadAIConfig(); err != nil {
			logf("ai.conf 预加载失败: %v", err)
		}
	}()
}

// isUploadedModel 判断上传的模型文件是否有效（后缀 + 非空）。
func isUploadedModel(itemName string, size int64) bool {
	if size <= 0 {
		return false
	}
	switch strings.ToLower(filepath.Ext(itemName)) {
	case ".rknn", ".onnx", ".pt", ".tflite":
		return true
	default:
		return false
	}
}

// loadAIConfig 加载并缓存 conf/ai.conf（config.AI 的进程内缓存入口）。
func loadAIConfig() (config.AIConfig, error) {
	return config.AI()
}

// openAIConfig 打开 ai.conf 的可写 ini 句柄（保存配置用；失败返回 nil）。
func openAIConfig() *ini.File {
	configValue, err := ini.Load(resolveAIConfPath())
	if err != nil {
		return nil
	}
	return configValue
}

// saveAIConfig 保存 AI 配置到 conf/ai.conf（enabled/baseurl/apikey/model/models 等）。
func saveAIConfig(cfg map[string]string) error {
	configValue := openAIConfig()
	if configValue == nil {
		configValue = ini.Empty()
	}
	sec := configValue.Section("")
	for configKey, currentConfigValue := range cfg {
		sec.Key(configKey).SetValue(currentConfigValue)
	}
	return configValue.SaveTo(resolveAIConfPath())
}

// loadMCPContext 组装 MCP 工具上下文（ai.conf mcptoolargs/mcpurl 缺省时返回空）。
func loadMCPContext() map[string]interface{} {
	cfg, err := loadAIConfig()
	if err != nil || !cfg.McpEnabled || strings.TrimSpace(cfg.McpUrl) == "" {
		return nil
	}
	out := map[string]interface{}{"url": cfg.McpUrl, "tool": cfg.McpToolName}
	var args map[string]interface{}
	if json.Unmarshal([]byte(cfg.McpToolArgs), &args) == nil {
		out["args"] = args
	}
	return out
}

// loadSkillPrompt 加载指定技能提示词（conf/skill/<name>；缺失回退内置兜底）。
func loadSkillPrompt(itemName string) string {
	path := filepath.Join(resolveSkillDir(), itemName)
	if content, err := os.ReadFile(path); err == nil && len(content) > 0 {
		return string(content)
	}
	return builtInSkillPrompt()
}

// skillPromptCandidates 返回技能提示词候选路径列表（conf/skill 下全部 .md）。
func skillPromptCandidates() []string {
	entries, err := os.ReadDir(resolveSkillDir())
	if err != nil {
		return nil
	}
	var out []string
	for _, candidatesValue := range entries {
		if !candidatesValue.IsDir() && strings.HasSuffix(candidatesValue.Name(), ".md") {
			out = append(out, filepath.Join(skillDir, candidatesValue.Name()))
		}
	}
	sort.Strings(out)
	return out
}

// modelInfo 汇总模型文件信息（路径/大小/芯片推断/MD5）。
func modelInfo(path string) map[string]interface{} {
	currentModelInfo := GetFileInfo(path)
	currentModelInfo["chip"] = inferRKNNChipFromName(path)
	currentModelInfo["uploaded"] = isUploadedModel(path, currentModelInfo["size"].(int64))
	return currentModelInfo
}

// parseClassNamesForm 解析类名表单（逗号/换行分隔字符串 → 去重切片）。
func parseClassNamesForm(text string) []string {
	src := stringValueList(text)
	seen := map[string]bool{}
	out := make([]string, 0, len(src))
	for _, formValue := range src {
		if !seen[formValue] {
			seen[formValue] = true
			out = append(out, formValue)
		}
	}
	return out
}

// parseRuntimeLogTime 解析运行日志时间字段（多格式回退）。
func parseRuntimeLogTime(text string) time.Time {
	layouts := []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02T15:04:05", "2006/01/02 15:04:05"}
	for _, timeValue := range layouts {
		if timestamp, err := time.ParseInLocation(timeValue, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

// realtimeSnapshot 返回实时数据快照（委托 protocol/common）。
func realtimeSnapshot() map[string]common.PointValue {
	return common.RealDataSnapshot()
}

// remoteSnapshotPoints 返回远端节点同步的实时点集合。
func remoteSnapshotPoints() map[string]common.PointValue {
	snap := common.RealDataSnapshot()
	out := make(map[string]common.PointValue, len(snap))
	for pointsKey, pointsValue := range snap {
		if pointsValue.Remote {
			out[pointsKey] = pointsValue
		}
	}
	return out
}

// replaceSkillPlaceholders 替换技能提示词中的 {{占位符}}。
func replaceSkillPlaceholders(text string, values map[string]string) string {
	for placeholdersKey, placeholdersValue := range values {
		text = strings.ReplaceAll(text, "{{"+placeholdersKey+"}}", placeholdersValue)
	}
	return text
}

// splitInsertValues 把 INSERT 语句 VALUES 部分切分为行；每行为字段原文列表。
func splitInsertValues(values string) [][]string {
	var splitRows [][]string
	var cur strings.Builder
	var fields []string
	depth := 0
	inQuote := false
	var quote rune
	flushField := func() {
		fields = append(fields, strings.TrimSpace(cur.String()))
		cur.Reset()
	}
	for _, splitValue := range values {
		switch {
		case inQuote:
			cur.WriteRune(splitValue)
			if splitValue == quote {
				inQuote = false
			}
		case splitValue == '\'' || splitValue == '"':
			inQuote = true
			quote = splitValue
			cur.WriteRune(splitValue)
		case splitValue == '(':
			depth++
			if depth > 1 {
				cur.WriteRune(splitValue)
			}
		case splitValue == ')':
			depth--
			if depth == 0 {
				flushField()
				splitRows = append(splitRows, fields)
				fields = nil
			} else {
				cur.WriteRune(splitValue)
			}
		case splitValue == ',' && depth == 1:
			flushField()
		case depth > 0:
			cur.WriteRune(splitValue)
		}
	}
	return splitRows
}

// treeNodeAllowed 判断树节点在权限映射下是否可见。
func treeNodeAllowed(nodeID string, allowed map[string]bool) bool {
	return treeNodeAllowedByMap(nodeID, allowed)
}

// treeNodeAllowedByMap 沿父链检查权限映射（nodeID 或其任一端点被授权即可见）。
func treeNodeAllowedByMap(nodeID string, allowed map[string]bool) bool {
	if len(allowed) == 0 {
		return true
	}
	if allowed[nodeID] {
		return true
	}
	// 父链（以 "_" 或 "/" 分隔的层级 ID）任一段被授权即可见
	for _, sep := range []string{"_", "/", "."} {
		parts := strings.Split(nodeID, sep)
		for i := 1; i < len(parts); i++ {
			if allowed[strings.Join(parts[:i], sep)] {
				return true
			}
		}
	}
	return false
}

// convertMultimodalParts 把多模态消息 parts（文本/图片 URL）转为 OpenAI 兼容 content 数组。
func convertMultimodalParts(parts []interface{}) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(parts))
	for _, partsValue := range parts {
		switch currentPartsValue := partsValue.(type) {
		case string:
			out = append(out, map[string]interface{}{"type": "text", "text": currentPartsValue})
		case map[string]interface{}:
			if text, ok := currentPartsValue["text"].(string); ok && currentPartsValue["image"] == nil && currentPartsValue["image_url"] == nil {
				out = append(out, map[string]interface{}{"type": "text", "text": text})
				continue
			}
			if observedText, ok := currentPartsValue["image"].(string); ok {
				out = append(out, map[string]interface{}{"type": "image_url", "image_url": map[string]string{"url": observedText}})
				continue
			}
			out = append(out, currentPartsValue)
		default:
			out = append(out, map[string]interface{}{"type": "text", "text": fmt.Sprint(partsValue)})
		}
	}
	return out
}

// logf 轻量日志（避免引入额外日志依赖）。
func logf(format string, args ...interface{}) {
	fmt.Fprintf(os.Stderr, "[FcxWeb][%s] %s\n", time.Now().Format("2006-01-02 15:04:05"), fmt.Sprintf(format, args...))
}
