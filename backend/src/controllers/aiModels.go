// Package controllers —— ISMServer 逆向还原（aiModels.go）。
//
// 依据 analysis/symbols.json：Ai2D/Ai3D 生成入口、AI 帮助助手（提示词构建、
// 数据查询执行、动作提取、名称/时间归一化）等包级函数。
// AI 服务调用统一走 conf/ai.conf（OpenAI 兼容接口，net/http + encoding/json）；
// 无凭证/未启用时返回错误码，不 panic。
package controllers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"sort"
	"strings"
	"time"

	"ISMServer/config"
	"ISMServer/models"
)

// errAINotConfigured AI 未配置/未启用的错误标记。
var errAINotConfigured = fmt.Errorf("AI 服务未配置或未启用（conf/ai.conf）")

// CallAi2DGenerateAPIWithMeta 2D 大屏生成入口：优先命中人工精修模板
// （不调 LLM），未命中再调 LLM 生成并打分，返回页面 JSON 与质量元数据。
func CallAi2DGenerateAPIWithMeta(prompt string, canvasW, canvasH int) (map[string]interface{}, *ai2DPageQuality, error) {
	if strings.TrimSpace(prompt) == "" {
		return nil, nil, fmt.Errorf("需求描述为空")
	}
	// 模板命中：直接渲染，不调 LLM
	if value := matchAi2DTemplate(prompt); value != nil && value.template != nil {
		page := renderAi2DTemplate(value.template, prompt, canvasW, canvasH)
		return page, scoreAi2DPage(page), nil
	}
	if _, err := resolveAIEndpoint(); err != nil {
		return nil, nil, err
	}
	system := loadSkillPrompt("ai_2d_system.md")
	if gen, err := osReadSkill("ai_2d_generate.md"); err == nil && gen != "" {
		system += "\n\n" + gen
	}
	user := buildAi2DUserContent(prompt, canvasW, canvasH)
	body, err := callAIJSONService(system, user)
	if err != nil {
		return nil, nil, err
	}
	page, _ := body["page"].(map[string]interface{})
	if page == nil {
		page = body
	}
	value2 := scoreAi2DPage(page)
	fillAi2DQualityMeta(page, value2)
	return page, value2, nil
}

// CallAi3DGenerateAPI 3D 孪生场景生成入口（调 LLM，返回场景 JSON）。
func CallAi3DGenerateAPI(prompt string) (map[string]interface{}, error) {
	if strings.TrimSpace(prompt) == "" {
		return nil, fmt.Errorf("需求描述为空")
	}
	if _, err := resolveAIEndpoint(); err != nil {
		return nil, err
	}
	system := loadSkillPrompt("ai_3d_system.md")
	if gen, err := osReadSkill("ai_3d_generate.md"); err == nil && gen != "" {
		system += "\n\n" + gen
	}
	body, err := callAIJSONService(system, prompt)
	if err != nil {
		return nil, err
	}
	if scene, ok := body["scene"].(map[string]interface{}); ok {
		return scene, nil
	}
	return body, nil
}

// osReadSkill 读取技能提示词文件（缺失返回空串）。
func osReadSkill(name string) (string, error) {
	content, err := os.ReadFile(resolveSkillDir() + "/" + name)
	if err != nil {
		return "", err
	}
	return string(content), nil
}

// resolveAIEndpoint 校验 AI 配置：启用 + 有 baseurl + 有 apikey。
func resolveAIEndpoint() (config.AIConfig, error) {
	cfg, err := loadAIConfig()
	if err != nil {
		return cfg, errAINotConfigured
	}
	if !cfg.Enabled || strings.TrimSpace(cfg.BaseUrl) == "" || strings.TrimSpace(cfg.ApiKey) == "" {
		return cfg, errAINotConfigured
	}
	return cfg, nil
}

// callAIModel 调 OpenAI 兼容 chat/completions，返回助手文本。
func callAIModel(system, user string, images []string) (string, error) {
	cfg, err := resolveAIEndpoint()
	if err != nil {
		return "", err
	}
	var messages []map[string]interface{}
	if strings.TrimSpace(system) != "" {
		messages = append(messages, buildAIHelpMessage("system", system))
	}
	messages = append(messages, buildAIHelpMessage("user", user, normalizeAIHelpImages(images)...))
	req := buildAIMessagesRequest(cfg.Model, messages)
	text, _, err := callAIModelWithMeta(cfg, req)
	return text, err
}

// callAIModelWithMeta 调模型并返回响应元数据（finish_reason 等）。
func callAIModelWithMeta(cfg config.AIConfig, req map[string]interface{}) (string, map[string]interface{}, error) {
	payload, _ := json.Marshal(req)
	timeout := time.Duration(cfg.TimeoutSeconds) * time.Second
	if timeout <= 0 {
		timeout = 120 * time.Second
	}
	client := &http.Client{Timeout: timeout}
	httpReq, err := http.NewRequest(http.MethodPost, cfg.BaseUrl, bytes.NewReader(payload))
	if err != nil {
		return "", nil, err
	}
	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("Authorization", "Bearer "+cfg.ApiKey)
	resp, err := client.Do(httpReq)
	if err != nil {
		return "", nil, fmt.Errorf("AI 服务请求失败: %w", err)
	}
	defer resp.Body.Close()
	body, err := readResponse(resp, 32<<20)
	if err != nil {
		return "", nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return "", nil, fmt.Errorf("AI 服务返回 HTTP %d: %s", resp.StatusCode, aiHelpTruncateText(string(body), 200))
	}
	var out struct {
		Choices []struct {
			FinishReason string `json:"finish_reason"`
			Message      struct {
				Content string `json:"content"`
			} `json:"message"`
		} `json:"choices"`
		Usage map[string]interface{} `json:"usage"`
		Error *struct {
			Message string `json:"message"`
		} `json:"error"`
	}
	if err = json.Unmarshal(body, &out); err != nil {
		return "", nil, fmt.Errorf("AI 响应解析失败: %w", err)
	}
	if out.Error != nil {
		return "", nil, fmt.Errorf("AI 服务错误: %s", out.Error.Message)
	}
	if len(out.Choices) == 0 {
		return "", nil, fmt.Errorf("AI 响应无内容")
	}
	meta := map[string]interface{}{"finishReason": out.Choices[0].FinishReason, "usage": out.Usage}
	return out.Choices[0].Message.Content, meta, nil
}

// callAIService 通用文本生成（system + user → 文本）。
func callAIService(system, user string) (string, error) {
	return callAIModel(system, user, nil)
}

// callAIJSONService 通用 JSON 生成：调模型并抽取 JSON 对象。
func callAIJSONService(system, user string) (map[string]interface{}, error) {
	text, err := callAIModel(system, user, nil)
	if err != nil {
		return nil, err
	}
	obj := extractAIJSONText(text)
	if obj == nil {
		return nil, fmt.Errorf("AI 响应不含合法 JSON")
	}
	return obj, nil
}

// callAIHelpMessages 以消息数组调用 AI 帮助模型。
func callAIHelpMessages(messages []map[string]interface{}) (string, error) {
	cfg, err := resolveAIEndpoint()
	if err != nil {
		return "", err
	}
	req := buildAIMessagesRequest(cfg.Model, messages)
	text, _, err := callAIModelWithMeta(cfg, req)
	return text, err
}

// buildAIHelpMessage 构建单条聊天消息（可附多模态图片 parts）。
func buildAIHelpMessage(role, content string, images ...map[string]interface{}) map[string]interface{} {
	msg := map[string]interface{}{"role": role, "content": content}
	if len(images) > 0 {
		parts := make([]interface{}, 0, len(images)+1)
		parts = append(parts, map[string]interface{}{"type": "text", "text": content})
		for _, im := range images {
			parts = append(parts, im)
		}
		msg["content"] = convertMultimodalParts(parts)
	}
	return msg
}

// buildAIHelpMessages 组装帮助聊天消息数组：system（知识预算裁剪）+ 历史 + 当前提问。
func buildAIHelpMessages(systemPrompt string, history []map[string]string, question string, images []string) []map[string]interface{} {
	messages := make([]map[string]interface{}, 0, len(history)+2)
	sys := strings.TrimSpace(systemPrompt)
	if sys != "" {
		messages = append(messages, buildAIHelpMessage("system", sys))
	}
	for _, value := range history {
		if role := strings.TrimSpace(value["role"]); role == "user" || role == "assistant" {
			messages = append(messages, buildAIHelpMessage(role, value["content"]))
		}
	}
	messages = append(messages, buildAIHelpMessage("user", question, normalizeAIHelpImages(images)...))
	return messages
}

// normalizeAIHelpImages 把图片 URL/base64 列表转为多模态 image_url parts。
func normalizeAIHelpImages(images []string) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(images))
	for _, im := range images {
		im = strings.TrimSpace(im)
		if im == "" {
			continue
		}
		url := im
		if !strings.HasPrefix(im, "http") && !strings.HasPrefix(im, "data:") {
			url = "data:image/png;base64," + im
		}
		out = append(out, map[string]interface{}{"type": "image_url", "image_url": map[string]string{"url": url}})
	}
	return out
}

// buildAIMessagesRequest 组装 chat/completions 请求体。
func buildAIMessagesRequest(model string, messages []map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"model":       model,
		"messages":    messages,
		"temperature": 0.3,
		"stream":      false,
	}
}

// buildAIRequest 通用请求组装（带 maxTokens）。
func buildAIRequest(model, system, user string, maxTokens int) map[string]interface{} {
	req := buildAIMessagesRequest(model, buildAIHelpMessages(system, nil, user, nil))
	if maxTokens > 0 {
		req["max_tokens"] = maxTokens
	}
	return req
}

// extractAIText 从模型响应 JSON 字节中抽取 content 文本。
func extractAIText(body []byte) string {
	var out struct {
		Choices []struct {
			Message struct {
				Content string `json:"content"`
			} `json:"message"`
		} `json:"choices"`
	}
	if json.Unmarshal(body, &out) != nil || len(out.Choices) == 0 {
		return ""
	}
	return out.Choices[0].Message.Content
}

// extractAIContent 从消息体中抽取文本内容（兼容多模态数组 content）。
func extractAIContent(msg map[string]interface{}) string {
	switch value := msg["content"].(type) {
	case string:
		return value
	case []interface{}:
		var sb strings.Builder
		for _, value2 := range value {
			if pm, ok := value2.(map[string]interface{}); ok && pm["type"] == "text" {
				sb.WriteString(fmt.Sprint(pm["text"]))
			}
		}
		return sb.String()
	default:
		return ""
	}
}

// extractAIJSONText 从模型文本中抽取第一个 JSON 对象
// （去 ```json 围栏、截取最外层大括号）。
func extractAIJSONText(text string) map[string]interface{} {
	text = aiHelpCleanFences(text)
	start := strings.Index(text, "{")
	end := strings.LastIndex(text, "}")
	if start < 0 || end <= start {
		return nil
	}
	var obj map[string]interface{}
	if json.Unmarshal([]byte(text[start:end+1]), &obj) == nil {
		return obj
	}
	return nil
}

// aiHelpCleanFences 去除 Markdown 代码围栏。
func aiHelpCleanFences(text string) string {
	text = strings.TrimSpace(text)
	text = strings.TrimPrefix(text, "```json")
	text = strings.TrimPrefix(text, "```JSON")
	text = strings.TrimPrefix(text, "```")
	text = strings.TrimSuffix(text, "```")
	return strings.TrimSpace(text)
}

// aiResponseTruncated 判断响应是否因长度截断（finish_reason=length）。
func aiResponseTruncated(meta map[string]interface{}) bool {
	if meta == nil {
		return false
	}
	if fr, ok := meta["finishReason"].(string); ok {
		return fr == "length"
	}
	return false
}

// aiModelCandidates 返回可用模型候选（配置 models 列表 + 默认 model）。
func aiModelCandidates(cfg config.AIConfig) []string {
	seen := map[string]bool{}
	out := make([]string, 0, 4)
	for _, value := range parseAIModels(cfg.Models) {
		if !seen[value] {
			seen[value] = true
			out = append(out, value)
		}
	}
	if cfg.Model != "" && !seen[cfg.Model] {
		out = append(out, cfg.Model)
	}
	return out
}

// aiModelsURL 由 baseurl 推导模型列表接口地址（/models）。
func aiModelsURL(baseUrl string) string {
	base := strings.TrimSuffix(baseUrl, "/")
	base = strings.TrimSuffix(base, "/chat/completions")
	return base + "/models"
}

// parseAIModels 解析模型列表配置（逗号/换行分隔）。
func parseAIModels(text string) []string { return stringValueList(text) }

// parseAIModelList 解析 /models 接口响应体中的模型 id 列表。
func parseAIModelList(body []byte) []string {
	var out struct {
		Data []struct {
			ID string `json:"id"`
		} `json:"data"`
	}
	if json.Unmarshal(body, &out) != nil {
		return nil
	}
	ids := make([]string, 0, len(out.Data))
	for _, value := range out.Data {
		ids = append(ids, value.ID)
	}
	return ids
}

// maskAISecret 脱敏密钥：仅保留前 4 后 4。
func maskAISecret(text string) string {
	text = strings.TrimSpace(text)
	if len(text) <= 8 {
		if text == "" {
			return ""
		}
		return "****"
	}
	return text[:4] + "****" + text[len(text)-4:]
}

// normalizeAIJSON 规范化 JSON 文本（去围栏 + 校验）。
func normalizeAIJSON(text string) (string, error) {
	value := aiHelpCleanFences(text)
	var value2 interface{}
	if err := json.Unmarshal([]byte(value), &value2); err != nil {
		return "", err
	}
	return value, nil
}

// ---------- AI 帮助助手：数据查询与动作 ----------

// aiHelpTruncateText 截断文本到 max 字符（保留省略号）。
func aiHelpTruncateText(text string, max int) string {
	runes := []rune(text)
	if max <= 0 || len(runes) <= max {
		return text
	}
	return string(runes[:max]) + "…"
}

// aiHelpLimitsForBudget 按提示词预算折算查询限制（预算 0 用默认值）。
func aiHelpLimitsForBudget(budget int) aiHelpLimits {
	lim := defaultAIHelpLimits()
	if budget <= 0 {
		return lim
	}
	// 预算近似可容纳行数：每行约 20 token
	lim.maxRows = budget / 20
	if lim.maxRows < 20 {
		lim.maxRows = 20
	}
	if lim.maxRows > 1000 {
		lim.maxRows = 1000
	}
	lim.maxContextTokens = budget
	return lim
}

// aiHelpLimitRowsForContext 按上下文预算裁剪行集合并截断长文本。
func aiHelpLimitRowsForContext(rows []map[string]interface{}, lim aiHelpLimits) []map[string]interface{} {
	if lim.maxRows > 0 && len(rows) > lim.maxRows {
		rows = rows[:lim.maxRows]
	}
	for _, value := range rows {
		for key, value2 := range value {
			if text, ok := value2.(string); ok && lim.maxText > 0 {
				value[key] = aiHelpTruncateText(text, lim.maxText)
			}
		}
	}
	return rows
}

// aiHelpExtractDataQueries 从助手响应中提取数据查询指令块
// （```dataquery ... ``` 标记块内的 JSON）。
func aiHelpExtractDataQueries(text string) []map[string]interface{} {
	blocks := aiHelpFindMarkerBlocks(text, "```dataquery", "```")
	var out []map[string]interface{}
	for _, value := range blocks {
		trimmed := strings.TrimSpace(value)
		var arr []map[string]interface{}
		if json.Unmarshal([]byte(trimmed), &arr) == nil {
			out = append(out, arr...)
			continue
		}
		var one map[string]interface{}
		if json.Unmarshal([]byte(trimmed), &one) == nil {
			out = append(out, one)
		}
	}
	return out
}

// aiHelpFindMarkerBlocks 提取 open/close 标记之间的文本块。
func aiHelpFindMarkerBlocks(text, open, close string) []string {
	var out []string
	for {
		i := strings.Index(text, open)
		if i < 0 {
			break
		}
		rest := text[i+len(open):]
		value := strings.Index(rest, close)
		if value < 0 {
			break
		}
		out = append(out, rest[:value])
		text = rest[value+len(close):]
	}
	return out
}

// aiHelpExecuteDataQuery 执行单条数据查询指令
// （kind=history|alarm|realtime，device/data 名称模糊匹配，hours 时间窗）。
func aiHelpExecuteDataQuery(mapping map[string]interface{}, lim aiHelpLimits) ([]map[string]interface{}, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, fmt.Errorf("数据库未初始化")
	}
	kind, _ := mapping["kind"].(string)
	deviceName, _ := mapping["device"].(string)
	dataName, _ := mapping["data"].(string)
	hours := 24
	if count, ok := mapping["hours"].(float64); ok && count > 0 {
		hours = int(count)
	}
	devices := aiHelpMatchedDevices(deviceName)
	if len(devices) == 0 {
		return nil, fmt.Errorf("未匹配到设备: %s", deviceName)
	}
	uuids := uuidSetOf(devices)
	since := time.Now().Add(-time.Duration(hours) * time.Hour)
	var rows []map[string]interface{}
	switch kind {
	case "alarm":
		var list []models.DevicesAlarmList
		tx := db.Where("device_uuid IN ?", uuids).Where("happen_time >= ?", since)
		if dataName != "" {
			tx = tx.Where("alarm_name LIKE ?", "%"+dataName+"%")
		}
		if err := tx.Order("happen_time DESC").Limit(lim.maxRows).Find(&list).Error; err != nil {
			return nil, err
		}
		for _, value := range list {
			rows = append(rows, map[string]interface{}{
				"time": value.HappenTime.Format("2006-01-02 15:04:05"), "device": value.DeviceName,
				"alarm": value.AlarmMessage, "level": value.AlarmLevel,
			})
		}
	case "realtime":
		snap := realtimeSnapshot()
		for _, value2 := range devices {
			for key, pv := range snap {
				if pv.Device == value2.Uuid {
					rows = append(rows, map[string]interface{}{
						"point": strings.TrimPrefix(key, value2.Uuid+"."), "value": pv.Value, "device": value2.Name,
					})
				}
			}
		}
	default: // history
		var list []models.DevicesHistoryDataList
		tx := db.Where("device_uuid IN ?", uuids).Where("record_time >= ?", since)
		if dataName != "" {
			tx = tx.Where("data_name LIKE ?", "%"+dataName+"%")
		}
		if err := tx.Order("record_time DESC").Limit(lim.maxRows).Find(&list).Error; err != nil {
			return nil, err
		}
		for _, value3 := range list {
			rows = append(rows, map[string]interface{}{
				"time": value3.RecordTime.Format("2006-01-02 15:04:05"), "device": value3.DeviceName,
				"data": value3.DataName, "value": value3.DataValue, "unit": value3.DataUnit,
			})
		}
	}
	return aiHelpLimitRowsForContext(rows, lim), nil
}

// uuidSetOf 提取设备 uuid 列表。
func uuidSetOf(devices []models.DevicesModel) []string {
	out := make([]string, 0, len(devices))
	for _, value := range devices {
		out = append(out, value.Uuid)
	}
	return out
}

// aiHelpMatchedDevices 按名称模糊匹配设备（最多 10 台）。
func aiHelpMatchedDevices(name string) []models.DevicesModel {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var list []models.DevicesModel
	tx := db
	if strings.TrimSpace(name) != "" {
		tx = tx.Where("name LIKE ?", "%"+name+"%")
	}
	if err := tx.Limit(10).Find(&list).Error; err != nil {
		return nil
	}
	return list
}

// aiHelpUuidsByNames 按名称批量查设备 uuid。
func aiHelpUuidsByNames(names []string) []string {
	db := models.EnsureDB()
	if db == nil || len(names) == 0 {
		return nil
	}
	var list []models.DevicesModel
	if err := db.Where("name IN ?", names).Find(&list).Error; err != nil {
		return nil
	}
	out := make([]string, 0, len(list))
	for _, value := range list {
		out = append(out, value.Uuid)
	}
	return out
}

// aiHelpLoadModelPoints 加载数据模型的点位列表（名称 + muid）。
func aiHelpLoadModelPoints(modelUuid string) []map[string]interface{} {
	db := models.EnsureDB()
	if db == nil {
		return nil
	}
	var rows []map[string]interface{}
	if err := db.Raw(
		"SELECT p.name AS name, p.muid AS muid FROM modbus_devices_data_model p WHERE p.uuid IN (SELECT uuid FROM devices_model WHERE uuid = ?) LIMIT 100",
		modelUuid).Scan(&rows).Error; err != nil {
		return nil
	}
	return rows
}

// aiHelpModelNameByMuid 按点位 muid 反查数据模型名。
func aiHelpModelNameByMuid(muid string) string {
	db := models.EnsureDB()
	if db == nil {
		return ""
	}
	var name string
	db.Raw(`SELECT m.name FROM devices_model m WHERE m.uuid = (SELECT uuid FROM modbus_devices_data_model WHERE muid = ? LIMIT 1)`, muid).Scan(&name)
	return name
}

// aiHelpNameListSample 名称列表采样（最多 n 项，超出加省略计数）。
func aiHelpNameListSample(names []string, count int) []string {
	if count <= 0 || len(names) <= count {
		return names
	}
	out := append([]string{}, names[:count]...)
	return append(out, fmt.Sprintf("…等共 %d 项", len(names)))
}

// aiHelpNameMatched 名称与关键词匹配（包含/相似度双通道）。
func aiHelpNameMatched(name, keyword string) bool {
	name = strings.ToLower(strings.TrimSpace(name))
	keyword = strings.ToLower(strings.TrimSpace(keyword))
	if keyword == "" {
		return true
	}
	if strings.Contains(name, keyword) || strings.Contains(keyword, name) {
		return true
	}
	return aiTextSimilarity(name, keyword) >= 0.5
}

// aiHelpNormalizeCron 归一化 cron 表达式（中文时段 → 标准 5 段）。
func aiHelpNormalizeCron(cron string) string {
	cron = strings.TrimSpace(cron)
	repl := map[string]string{
		"每分钟": "* * * * *", "每小时": "0 * * * *", "每天": "0 0 * * *",
		"每周": "0 0 * * 1", "每月": "0 0 1 * *",
	}
	for key, value := range repl {
		if cron == key {
			return value
		}
	}
	return cron
}

// aiHelpNormalizeRows 归一化查询行为 map 切片（兼容结构体/接口切片）。
func aiHelpNormalizeRows(value interface{}) []map[string]interface{} {
	items := aiHelpToInterfaceSlice(value)
	out := make([]map[string]interface{}, 0, len(items))
	for _, it := range items {
		payload, err := json.Marshal(it)
		if err != nil {
			continue
		}
		var mapping map[string]interface{}
		if json.Unmarshal(payload, &mapping) == nil {
			out = append(out, mapping)
		}
	}
	return out
}

// aiHelpNormalizeTime 多格式时间归一化（解析失败返回零值时间）。
func aiHelpNormalizeTime(text string) (time.Time, error) {
	value := parseRuntimeLogTime(text)
	if value.IsZero() {
		return value, fmt.Errorf("无法解析时间: %s", text)
	}
	return value, nil
}

// aiHelpToInterfaceSlice 切片转 []interface{}（经 JSON 往返）。
func aiHelpToInterfaceSlice(value interface{}) []interface{} {
	if value == nil {
		return nil
	}
	if items, ok := value.([]interface{}); ok {
		return items
	}
	payload, err := json.Marshal(value)
	if err != nil {
		return nil
	}
	var out []interface{}
	if json.Unmarshal(payload, &out) != nil {
		return nil
	}
	return out
}

// ---------- AI 帮助助手：动作 ----------

// aiHelpExecuteAction 执行助手返回的动作指令
// （query_device_data / open_page 白名单动作）。
func aiHelpExecuteAction(action map[string]interface{}) (string, error) {
	typ, _ := action["type"].(string)
	switch typ {
	case "query_device_data":
		lim := aiHelpLimitsForBudget(0)
		rows, err := aiHelpExecuteDataQuery(action, lim)
		if err != nil {
			return "", err
		}
		payload, _ := json.Marshal(rows)
		return string(payload), nil
	case "open_page":
		page, _ := action["page"].(string)
		return "已为您定位到页面：" + page, nil
	default:
		return "", fmt.Errorf("不支持的动作类型: %s", typ)
	}
}

// aiHelpActionPreview 动作预览文本（供前端展示确认）。
func aiHelpActionPreview(action map[string]interface{}) string {
	typ, _ := action["type"].(string)
	switch typ {
	case "query_device_data":
		device, _ := action["device"].(string)
		data, _ := action["data"].(string)
		return fmt.Sprintf("查询数据：%s / %s", device, data)
	case "open_page":
		page, _ := action["page"].(string)
		return "打开页面：" + page
	default:
		return "执行动作：" + typ
	}
}

// extractAIHelpAction 从助手响应提取 ```action 标记块中的动作 JSON。
func extractAIHelpAction(text string) map[string]interface{} {
	for _, value := range aiHelpFindMarkerBlocks(text, "```action", "```") {
		if obj := extractAIJSONText(value); obj != nil {
			return obj
		}
	}
	return nil
}

// sortDeviceModelsByName 名称排序（内部稳定辅助）。
func sortDeviceModelsByName(list []models.DevicesModel) {
	sort.SliceStable(list, func(i, count int) bool { return list[i].Name < list[count].Name })
}
