package controllers

import (
	"ISMServer/models"
	"encoding/hex"
	"fmt"
	"strings"
	"time"

	"github.com/beego/beego/v2/server/web"
)

type CustomReportController struct {
	web.Controller
}

func (CustomReportController *CustomReportController) Create() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Create")
}

func (CustomReportController *CustomReportController) CreateDataSource() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "CreateDataSource")
}

func (CustomReportController *CustomReportController) DataSourceColumns() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DataSourceColumns")
}

func (CustomReportController *CustomReportController) DataSourceSQLPreview() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DataSourceSQLPreview")
}

func (CustomReportController *CustomReportController) DataSourceTables() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DataSourceTables")
}

func (CustomReportController *CustomReportController) DataSourceValues() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DataSourceValues")
}

func (CustomReportController *CustomReportController) DataSources() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DataSources")
}

func (CustomReportController *CustomReportController) Datasets() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Datasets")
}

func (customReportController *CustomReportController) Delete() {
	dispatchControllerAction(&customReportController.Controller, "CustomReport", "TemplateDel")
}

func (CustomReportController *CustomReportController) DeleteDataSource() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "DeleteDataSource")
}

func (CustomReportController *CustomReportController) Fields() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Fields")
}

func (customReportController *CustomReportController) Get() {
	dispatchControllerAction(&customReportController.Controller, "CustomReport", "TemplateGet")
}

func (CustomReportController *CustomReportController) List() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "List")
}

func (CustomReportController *CustomReportController) PreviewDataset() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "PreviewDataset")
}

func (CustomReportController *CustomReportController) Publish() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Publish")
}

func (CustomReportController *CustomReportController) PublishedVersion() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "PublishedVersion")
}

func (CustomReportController *CustomReportController) TestDataSource() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "TestDataSource")
}

func (CustomReportController *CustomReportController) Update() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Update")
}

func (CustomReportController *CustomReportController) UpdateDataSource() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "UpdateDataSource")
}

func (CustomReportController *CustomReportController) Version() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Version")
}

func (CustomReportController *CustomReportController) Versions() {
	dispatchControllerAction(&CustomReportController.Controller, "CustomReport", "Versions")
}

// customReportDataSourceConfig 数据源配置摘要（名称/类型/地址脱敏）。
func customReportDataSourceConfig(mapping map[string]interface{}) map[string]interface{} {
	out := map[string]interface{}{}
	for _, value := range []string{"name", "type", "projectUuid"} {
		if item, ok := mapping[value]; ok {
			out[value] = item
		}
	}
	if text, ok := mapping["url"].(string); ok {
		out["url"] = maskAISecret(text)
	}
	return out
}

// customReportFieldsForDataset 从数据源提取报表可用字段清单。
func customReportFieldsForDataset(mapping map[string]interface{}) []string {
	items, _ := mapping["fields"].([]interface{})
	out := make([]string, 0, len(items))
	for _, value := range items {
		if text, ok := value.(string); ok {
			out = append(out, text)
		}
	}
	return out
}

// customReportTemplateError 模板错误描述。
func customReportTemplateError(err error) map[string]interface{} {
	if err == nil {
		return map[string]interface{}{"code": 0}
	}
	return map[string]interface{}{"code": 1, "msg": err.Error()}
}

// customReportTemplateService 模板服务描述（名称/路径）。
func customReportTemplateService(mapping map[string]interface{}) map[string]interface{} {
	return map[string]interface{}{"name": mapping["name"], "path": mapping["path"]}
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
			for _, value := range list {
				name := value.Name
				if name == "" {
					name = value.Username
				}
				names[value.Uuid] = name
			}
		}
	}
	for _, value2 := range uuids {
		if item, ok := names[value2]; ok && item != "" {
			out = append(out, item)
			continue
		}
		out = append(out, value2)
	}
	return out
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

// newUUID 生成去横线 UUID v4。
func newUUID() string {
	items := make([]byte, 16)
	if _, err := cryptoRandRead(items); err != nil {
		return fmt.Sprintf("%d", time.Now().UnixNano())
	}
	items[6] = (items[6] & 0x0f) | 0x40
	items[8] = (items[8] & 0x3f) | 0x80
	return hex.EncodeToString(items)
}

// parseCustomReportTimeAt 多格式解析报表时间参数。
func parseCustomReportTimeAt(text string) time.Time {
	return parseRuntimeLogTime(text)
}

// validateCustomReportGroup 校验分组结构：ID 非空且不重复。
func validateCustomReportGroup(groups []map[string]interface{}) error {
	seen := map[string]bool{}
	for i, value := range groups {
		id, _ := value["id"].(string)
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
