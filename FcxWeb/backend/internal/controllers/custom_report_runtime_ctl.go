package controllers

import (
	"encoding/json"
	"fmt"
	"path"
	"path/filepath"
	"strings"

	"fcxweb/backend/internal/controllers/dispatch"
)

func (CustomReportController *CustomReportController) ArchiveDirs() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "ArchiveDirs")
}

func (customReportController *CustomReportController) CreateEvent() {
	customReportController.saveEvent()
}

func (CustomReportController *CustomReportController) CreateGroup() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "CreateGroup")
}

func (CustomReportController *CustomReportController) DeleteEvent() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DeleteEvent")
}

func (CustomReportController *CustomReportController) DeleteGroup() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DeleteGroup")
}

func (CustomReportController *CustomReportController) DeleteScheme() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DeleteScheme")
}

func (CustomReportController *CustomReportController) DownloadRun() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DownloadRun")
}

func (CustomReportController *CustomReportController) Events() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Events")
}

func (customReportController *CustomReportController) ExecuteReport() {
	customReportController.executeReport()
}

func (CustomReportController *CustomReportController) Groups() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Groups")
}

func (CustomReportController *CustomReportController) Retention() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "RetentionGet")
}

func (CustomReportController *CustomReportController) RetentionSet() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "RetentionSet")
}

func (CustomReportController *CustomReportController) RetryRun() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "RetryRun")
}

func (CustomReportController *CustomReportController) Runs() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Runs")
}

func (CustomReportController *CustomReportController) SaveScheme() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "SaveScheme")
}

func (CustomReportController *CustomReportController) Schemes() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Schemes")
}

func (customReportController *CustomReportController) UpdateEvent() {
	customReportController.saveEvent()
}

func (CustomReportController *CustomReportController) UpdateGroup() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "UpdateGroup")
}

// customReportEventOwner 报表事件的操作者标识（uuid 优先，回退用户名）。
func customReportEventOwner(userUUID, userName string) string {
	if strings.TrimSpace(userUUID) != "" {
		return userUUID
	}
	return userName
}

// customReportGroupContains 判断分组 ID 列表是否包含指定项。
func customReportGroupContains(groups []string, recordID string) bool {
	for _, containsValue := range groups {
		if containsValue == recordID {
			return true
		}
	}
	return false
}

// customReportOwnerAllowed 判断用户对报表的所有权/管理权。
func customReportOwnerAllowed(auth customReportAuth, userUUID, ownerUUID string) bool {
	if auth.isAdmin {
		return true
	}
	return userUUID != "" && userUUID == ownerUUID
}

// customReportRootGroup 返回根分组 ID（首个元素；空列表返回空串）。
func customReportRootGroup(groups []string) string {
	if len(groups) == 0 {
		return ""
	}
	return groups[0]
}

// customReportRunOwner 运行实例归属者（同 eventOwner 语义）。
func customReportRunOwner(userUUID, userName string) string {
	return customReportEventOwner(userUUID, userName)
}

// customReportSchemeValues 提取方案参数值映射。
func customReportSchemeValues(mapping map[string]interface{}) map[string]string {
	out := map[string]string{}
	schemeParams, _ := mapping["parameters"].([]interface{})
	for _, schemeValue := range schemeParams {
		pm, ok := schemeValue.(map[string]interface{})
		if !ok {
			continue
		}
		schemeKey, _ := pm["key"].(string)
		if schemeKey != "" {
			out[schemeKey] = fmt.Sprint(pm["value"])
		}
	}
	return out
}

// customReportSchemeView 方案视图摘要（类型 + 列数）。
func customReportSchemeView(mapping map[string]interface{}) map[string]interface{} {
	cols, _ := mapping["columns"].([]interface{})
	return map[string]interface{}{
		"type":      customReportSchemeType(mapping),
		"columnNum": len(cols),
	}
}

// managedCustomReportArchivePath 托管报表归档路径。
func managedCustomReportArchivePath(uuid, ext string) string {
	return filepath.Join("data", "customReport", "archive", safeCustomReportProjectPath(uuid)+ext)
}

// managedCustomReportDownloadPath 托管报表下载路径。
func managedCustomReportDownloadPath(uuid, ext string) string {
	return filepath.Join("data", "customReport", "download", safeCustomReportProjectPath(uuid)+ext)
}

// parseSchemeStringList 解析 scheme 字符串列表（JSON 数组或分隔字符串）。
func parseSchemeStringList(rawFieldValue interface{}) []string {
	switch schemeValue := rawFieldValue.(type) {
	case []string:
		return schemeValue
	case []interface{}:
		return AutoAlignToSlice(schemeValue)
	case string:
		text := strings.TrimSpace(schemeValue)
		if strings.HasPrefix(text, "[") {
			var valueList []string
			if json.Unmarshal([]byte(text), &valueList) == nil {
				return valueList
			}
		}
		return stringValueList(text)
	default:
		return nil
	}
}

// safeCustomReportProjectPath 清洗项目/报表路径段（防目录穿越）。
func safeCustomReportProjectPath(text string) string {
	text = strings.TrimSpace(text)
	text = path.Base(strings.ReplaceAll(text, "\\", "/"))
	if text == "" || text == "." || text == ".." {
		return "default"
	}
	return text
}

// saveEvent 创建/更新定时报表事件：校验模板存在并规范化默认字段。
func (customReportController *CustomReportController) saveEvent() {
	defer func() {
		if eventValue := recover(); eventValue != nil {
			dispatch.RespondJSON(&customReportController.Controller, 200, map[string]interface{}{"code": -1, "msg": fmt.Sprintf("保存事件失败: %v", eventValue)})
		}
	}()
	dispatchControllerAction(&customReportController.Controller, "CustomReport", "EventCreate")
}

// executeReport 立即执行报表模板并生成运行记录（返回运行结果与预览数据）。
func (customReportController *CustomReportController) executeReport() {
	defer func() {
		if reportValue := recover(); reportValue != nil {
			dispatch.RespondJSON(&customReportController.Controller, 200, map[string]interface{}{"code": -1, "msg": fmt.Sprintf("执行报表失败: %v", reportValue)})
		}
	}()
	dispatchControllerAction(&customReportController.Controller, "CustomReport", "TemplateRun")
}
