// Package controllers —— ISMServer 逆向还原（aiReportCtl.go）。
//
// 依据 analysis/symbols.json：AI 报表生成入口 CallAiReportGenerateAPI
// 与自定义报表（customReport*）辅助函数。报表生成走 conf/skill/AiReportPrompt.md
// 提示词 + OpenAI 兼容接口；customReport* 为报表方案/数据源/权限的纯辅助逻辑。
package controllers

import (
	"encoding/json"
	"fmt"
	"path"
	"path/filepath"
	"strings"
	"time"

	"ISMServer/models"
)

// CallAiReportGenerateAPI AI 报表生成：读取 AiReportPrompt.md 系统提示词，
// 调模型生成报表配置 JSON，抽取后返回。
func CallAiReportGenerateAPI(prompt string, fields []map[string]interface{}) (map[string]interface{}, error) {
	if strings.TrimSpace(prompt) == "" {
		return nil, fmt.Errorf("需求描述为空")
	}
	if _, err := resolveAIEndpoint(); err != nil {
		return nil, err
	}
	system := loadSkillPrompt("AiReportPrompt.md")
	user := prompt
	if len(fields) > 0 {
		b, _ := json.Marshal(fields)
		user += "\n\n可用字段清单:\n" + string(b)
	}
	body, err := callAIJSONService(system, user)
	if err != nil {
		return nil, err
	}
	if plan, ok := body["plan"].(map[string]interface{}); ok {
		return plan, nil
	}
	return body, nil
}

// extractReportPlanJSON 从模型响应文本中抽取报表 plan JSON。
func extractReportPlanJSON(text string) map[string]interface{} {
	obj := extractAIJSONText(text)
	if obj == nil {
		return nil
	}
	if plan, ok := obj["plan"].(map[string]interface{}); ok {
		return plan
	}
	return obj
}

// customReportAuth 报表访问权限描述。
type customReportAuth struct {
	// canView 可查看
	canView bool
	// canEdit 可编辑
	canEdit bool
	// isAdmin 管理员
	isAdmin bool
}

// getCustomReportAuth 依据角色与所有者计算报表访问权限。
func getCustomReportAuth(role string, userUUID, ownerUUID string) customReportAuth {
	isAdmin := strings.EqualFold(role, "Admin")
	owner := userUUID != "" && userUUID == ownerUUID
	return customReportAuth{
		canView: true,
		canEdit: isAdmin || owner,
		isAdmin: isAdmin,
	}
}

// customReportOwnerAllowed 判断用户对报表的所有权/管理权。
func customReportOwnerAllowed(auth customReportAuth, userUUID, ownerUUID string) bool {
	if auth.isAdmin {
		return true
	}
	return userUUID != "" && userUUID == ownerUUID
}

// customReportEventOwner 报表事件的操作者标识（uuid 优先，回退用户名）。
func customReportEventOwner(userUUID, userName string) string {
	if strings.TrimSpace(userUUID) != "" {
		return userUUID
	}
	return userName
}

// customReportRunOwner 运行实例归属者（同 eventOwner 语义）。
func customReportRunOwner(userUUID, userName string) string {
	return customReportEventOwner(userUUID, userName)
}

// customReportDataSourceConfig 数据源配置摘要（名称/类型/地址脱敏）。
func customReportDataSourceConfig(m map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	for _, k := range []string{"name", "type", "projectUuid"} {
		if v, ok := m[k]; ok {
			out[k] = v
		}
	}
	if v, ok := m["url"].(string); ok {
		out["url"] = maskAISecret(v)
	}
	return out
}

// customReportDataSourceModel 数据源模型描述（表名/字段清单）。
func customReportDataSourceModel(m map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	if t, ok := m["table"].(string); ok {
		out["table"] = t
	}
	if f, ok := m["fields"]; ok {
		out["fields"] = f
	}
	return out
}

// customReportDataSourceViewOf 取数据源视图定义（viewOf 字段）。
func customReportDataSourceViewOf(m map[string]interface{}) string {
	if v, ok := m["viewOf"].(string); ok {
		return v
	}
	return ""
}

// customReportFieldsForDataset 从数据源提取报表可用字段清单。
func customReportFieldsForDataset(m map[string]interface{}) []string {
	f, _ := m["fields"].([]interface{})
	out := make([]string, 0, len(f))
	for _, v := range f {
		if s, ok := v.(string); ok {
			out = append(out, s)
		}
	}
	return out
}

// customReportGroupContains 判断分组 ID 列表是否包含指定项。
func customReportGroupContains(groups []string, id string) bool {
	for _, g := range groups {
		if g == id {
			return true
		}
	}
	return false
}

// customReportRootGroup 返回根分组 ID（首个元素；空列表返回空串）。
func customReportRootGroup(groups []string) string {
	if len(groups) == 0 {
		return ""
	}
	return groups[0]
}

// customReportPublicationService 报表发布服务描述（名称/版本）。
func customReportPublicationService(m map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"name":    m["name"],
		"version": m["version"],
	}
}

// customReportResponse 组装报表接口响应体。
func customReportResponse(code int, msg string, data interface{}) map[string]interface{} {
	return map[string]interface{}{"code": code, "msg": msg, "data": data}
}

// customReportRunView 运行视图字段（runId/status/startedAt）。
func customReportRunView(m map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{
		"runId":     m["runId"],
		"status":    m["status"],
		"startedAt": m["startedAt"],
	}
}

// customReportSchemeType 报表方案类型（rows/matrix/panel 默认 rows）。
func customReportSchemeType(m map[string]interface{}) string {
	if t, ok := m["layout"].(string); ok && t != "" {
		return t
	}
	return "rows"
}

// customReportSchemeValues 提取方案参数值映射。
func customReportSchemeValues(m map[string]interface{}) map[string]string {
	out := map[string]string{}
	params, _ := m["parameters"].([]interface{})
	for _, p := range params {
		pm, ok := p.(map[string]interface{})
		if !ok {
			continue
		}
		key, _ := pm["key"].(string)
		if key != "" {
			out[key] = fmt.Sprint(pm["value"])
		}
	}
	return out
}

// customReportSchemeView 方案视图摘要（类型 + 列数）。
func customReportSchemeView(m map[string]interface{}) map[string]interface{} {
	cols, _ := m["columns"].([]interface{})
	return map[string]interface{}{
		"type":      customReportSchemeType(m),
		"columnNum": len(cols),
	}
}

// customReportTemplateError 模板错误描述。
func customReportTemplateError(err error) map[string]interface{} {
	if err == nil {
		return map[string]interface{}{"code": 0}
	}
	return map[string]interface{}{"code": 1, "msg": err.Error()}
}

// customReportTemplateService 模板服务描述（名称/路径）。
func customReportTemplateService(m map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{"name": m["name"], "path": m["path"]}
}

// customReportUserNames 用户 ID 列表转用户名列表（查 user 表，缺失回退 uuid）。
func customReportUserNames(uuids []string) []string {
	out := make([]string, 0, len(uuids))
	if len(uuids) == 0 {
		return out
	}
	names := map[string]string{}
	if db := models.EnsureDB(); db != nil {
		var list []models.ProjectUser
		if err := db.Where("uuid IN ?", uuids).Find(&list).Error; err == nil {
			for _, u := range list {
				name := u.Name
				if name == "" {
					name = u.Username
				}
				names[u.Uuid] = name
			}
		}
	}
	for _, u := range uuids {
		if n, ok := names[u]; ok && n != "" {
			out = append(out, n)
			continue
		}
		out = append(out, u)
	}
	return out
}

// managedCustomReportArchivePath 托管报表归档路径。
func managedCustomReportArchivePath(uuid, ext string) string {
	return filepath.Join("data", "customReport", "archive", safeCustomReportProjectPath(uuid)+ext)
}

// managedCustomReportDownloadPath 托管报表下载路径。
func managedCustomReportDownloadPath(uuid, ext string) string {
	return filepath.Join("data", "customReport", "download", safeCustomReportProjectPath(uuid)+ext)
}

// safeCustomReportProjectPath 清洗项目/报表路径段（防目录穿越）。
func safeCustomReportProjectPath(p string) string {
	p = strings.TrimSpace(p)
	p = path.Base(strings.ReplaceAll(p, "\\", "/"))
	if p == "" || p == "." || p == ".." {
		return "default"
	}
	return p
}

// newCustomReportRepository 创建报表仓储句柄（当前返回通用 DB 包装）。
func newCustomReportRepository() map[string]interface{} {
	return map[string]interface{}{"db": "ism"}
}

// parseCustomReportTimeAt 多格式解析报表时间参数。
func parseCustomReportTimeAt(s string) time.Time {
	return parseRuntimeLogTime(s)
}

// intersectCustomReportDevices 设备 ID 列表求交集（保持左表顺序）。
func intersectCustomReportDevices(a, b []string) []string {
	set := make(map[string]bool, len(b))
	for _, v := range b {
		set[v] = true
	}
	out := make([]string, 0, len(a))
	for _, v := range a {
		if set[v] {
			out = append(out, v)
		}
	}
	return out
}

// stringifyReportQuerySchemeList 方案列表序列化为 JSON 字符串。
func stringifyReportQuerySchemeList(list []map[string]interface{}) string {
	b, err := json.Marshal(list)
	if err != nil {
		return "[]"
	}
	return string(b)
}

// validateCustomReportGroup 校验分组结构：ID 非空且不重复。
func validateCustomReportGroup(groups []map[string]interface{}) error {
	seen := map[string]bool{}
	for i, g := range groups {
		id, _ := g["id"].(string)
		if strings.TrimSpace(id) == "" {
			return fmt.Errorf("第 %d 个分组缺少 id", i+1)
		}
		if seen[id] {
			return fmt.Errorf("分组 id 重复: %s", id)
		}
		seen[id] = true
	}
	return nil
}
