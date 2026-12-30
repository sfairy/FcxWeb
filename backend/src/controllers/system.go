// Package controllers —— ISMServer 逆向还原（system.go）。
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/middleware"
	"ISMServer/models"
)

// WriteSystemJournal 写系统级日志（journal_type=1 系统）
func WriteSystemJournal(operator, content string) {
	systemJournal := &models.SystemJournal{
		Content:     content,
		Time:        time.Now(),
		JournalType: 1,
		Operator:    operator,
		UserName:    operator,
	}
	_ = models.WriteJournalModel(systemJournal)
}

// extractImageURL 从文本中提取第一个图片 URL（http(s) 图片链接）
func extractImageURL(text string) string {
	start := -1
	for i := 0; i+len("http://") <= len(text); i++ {
		if strings.HasPrefix(text[i:], "http://") || strings.HasPrefix(text[i:], "https://") {
			start = i
			break
		}
	}
	if start < 0 {
		return ""
	}
	end := strings.IndexAny(text[start:], " \n\r\"'<>")
	if end < 0 {
		return text[start:]
	}
	return text[start : start+end]
}

// loadHelpSystemPrompt 加载帮助系统提示词（conf/skill/ 目录，缺省内置）
func loadHelpSystemPrompt() string {
	if value := readHelpSystemPrompt(); value != "" {
		return value
	}
	return systemSkillPrompt("help")
}

// loadReportSystemPrompt 加载报告系统提示词（conf/skill/ 目录，缺省内置）
func loadReportSystemPrompt() string {
	if content, err := os.ReadFile(filepath.Join("conf", "skill", "report_prompt.txt")); err == nil {
		return strings.TrimSpace(string(content))
	}
	return systemSkillPrompt("report")
}

// readHelpSystemPrompt 读取用户自定义帮助提示词文件（无则返回空串）
func readHelpSystemPrompt() string {
	if content, err := os.ReadFile(filepath.Join("conf", "skill", "help_prompt.txt")); err == nil {
		return strings.TrimSpace(string(content))
	}
	return ""
}

// builtInSkillPrompt 返回内置技能提示词（help/report/2d/3d/flow/script）
func systemSkillPrompt(kind string) string {
	switch kind {
	case "report":
		return "你是工业监控平台的报表分析助手，请基于提供的数据生成结构化中文报告。"
	case "2d":
		return "你是组态页面生成助手，请输出合法的 2D 组态画布 JSON。"
	case "3d":
		return "你是 3D 场景生成助手，请输出合法的 3D 场景描述 JSON。"
	case "flow":
		return "你是流程编排助手，请输出合法的流程 DSL JSON。"
	case "script":
		return "你是脚本生成助手，请生成安全的 ISM 数据脚本。"
	default:
		return "你是工业监控平台（ISM）的智能助手，请简洁、准确地用中文回答平台使用问题。"
	}
}

// itoa 整型转字符串（避免额外引入 strconv 到本文件既有导入冲突时的小工具）
func itoa(count int) string {
	if count == 0 {
		return "0"
	}
	neg := count < 0
	if neg {
		count = -count
	}
	var buf [20]byte
	i := len(buf)
	for count > 0 {
		i--
		buf[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		buf[i] = '-'
	}
	return string(buf[i:])
}

type ISMSystem struct {
	web.Controller
}

func (ISMSystem *ISMSystem) Ai2DGenerate() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "Ai2DGenerate")
}

func (ISMSystem *ISMSystem) Ai3DGenerate() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "Ai3DGenerate")
}

func (ISMSystem *ISMSystem) AiFlowGenerate() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AiFlowGenerate")
}

func (ISMSystem *ISMSystem) AiHelpChat() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AiHelpChat")
}

func (ISMSystem *ISMSystem) AiReportGenerate() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AiReportGenerate")
}

func (ISMSystem *ISMSystem) AiScriptDataSources() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AiScriptDataSources")
}

func (ISMSystem *ISMSystem) AiScriptGenerate() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AiScriptGenerate")
}

func (ISMSystem *ISMSystem) AiScriptRun() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AiScriptRun")
}

func (ISMSystem *ISMSystem) AuthUpload() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "AuthUpload")
}

func (ISMSystem *ISMSystem) BackupUpload() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "BackupUpload")
}

func (ISMSystem *ISMSystem) BeginUpgrade() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "BeginUpgrade")
}

func (ISMSystem *ISMSystem) DiyUpload() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "DiyUpload")
}

func (ISMSystem *ISMSystem) ExecSysScript() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "ExecSysScript")
}

func (ISMSystem *ISMSystem) GetAIConfig() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetAIConfig")
}

func (ISMSystem *ISMSystem) GetAIModels() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetAIModels")
}

func (ISMSystem *ISMSystem) GetAuthLicenseInfo() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetAuthLicenseInfo")
}

func (ISMSystem *ISMSystem) GetCustomPel() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetCustomPel")
}

func (ISMSystem *ISMSystem) GetPhysicalIDCheck() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetPhysicalIDCheck")
}

func (ISMSystem *ISMSystem) GetSystemAnalysis() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemAnalysis")
}

func (ISMSystem *ISMSystem) GetSystemData() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemData")
}

func (ISMSystem *ISMSystem) GetSystemDeviceInfo() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemDeviceInfo")
}

func (ISMSystem *ISMSystem) GetSystemFonts() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemFonts")
}

func (ISMSystem *ISMSystem) GetSystemNetworkInfo() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemNetworkInfo")
}

func (ISMSystem *ISMSystem) GetSystemParams() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemParams")
}

func (ISMSystem *ISMSystem) GetSystemParamsList() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "GetSystemParamsList")
}

func (ISMSystem *ISMSystem) LocalUpgrade() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "LocalUpgrade")
}

func (ISMSystem *ISMSystem) OnlineCheckUpgrade() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "OnlineCheckUpgrade")
}

// ProjectMenuGet 读取项目菜单配置：project_menu_config.menus 存菜单树 JSON，
// 未配置时回退全局菜单目录（conf/MenuConfig.json）。
func (ISMSystem *ISMSystem) ProjectMenuGet() {
	project := ISMSystem.Ctx.Input.Query("project_uuid")
	var cfg models.ProjectMenuConfig
	err := models.EnsureDB().Where("project_uuid = ?", project).First(&cfg).Error
	if err == nil && strings.TrimSpace(cfg.Menus) != "" {
		ISMSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": json.RawMessage(cfg.Menus)}
		ISMSystem.ServeJSON()
		return
	}
	ISMSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": readMenuCatalog()}
	ISMSystem.ServeJSON()
}

// ProjectMenuGetPool 返回全局菜单池：角色可勾选的菜单目录（按角色 menu_permission 过滤）。
func (ISMSystem *ISMSystem) ProjectMenuGetPool() {
	catalog := readMenuCatalog()
	claims := middleware.GetClaims(ISMSystem.Ctx.Request)
	if claims != nil && claims.Role != "" && claims.Role != "admin" {
		var role models.RolesList
		if err := models.EnsureDB().Where("role_name = ?", claims.Role).First(&role).Error; err == nil {
			allowed := make(map[string]bool)
			for _, value := range maintenanceJSONList(role.MenuPermission) {
				allowed[value] = true
			}
			catalog = filterRoleMenu(catalog, allowed)
		}
	}
	ISMSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": catalog}
	ISMSystem.ServeJSON()
}

// ProjectMenuSave 保存项目菜单配置：按全局菜单池过滤后落库 project_menu_config。
func (ISMSystem *ISMSystem) ProjectMenuSave() {
	var params struct {
		ProjectUuid string          `json:"project_uuid"`
		Menus       json.RawMessage `json:"menus"`
	}
	if err := json.Unmarshal(ISMSystem.Ctx.Input.RequestBody, &params); err != nil {
		ISMSystem.Data["json"] = map[string]interface{}{"code": 1, "msg": "请求参数解析失败"}
		ISMSystem.ServeJSON()
		return
	}
	if strings.TrimSpace(params.ProjectUuid) == "" {
		ISMSystem.Data["json"] = map[string]interface{}{"code": 1, "msg": "缺少项目标识"}
		ISMSystem.ServeJSON()
		return
	}
	menusText := filterMenuByGlobalPool(string(params.Menus))
	var cfg models.ProjectMenuConfig
	err := models.EnsureDB().Where("project_uuid = ?", params.ProjectUuid).First(&cfg).Error
	if err != nil {
		cfg = models.ProjectMenuConfig{ProjectUuid: params.ProjectUuid, Enabled: true}
	}
	cfg.Menus = menusText
	if claims := middleware.GetClaims(ISMSystem.Ctx.Request); claims != nil {
		cfg.UpdateUser = claims.Username
	}
	if cfg.ID == 0 {
		err = models.EnsureDB().Create(&cfg).Error
	} else {
		err = models.EnsureDB().Save(&cfg).Error
	}
	if err != nil {
		ISMSystem.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		ISMSystem.ServeJSON()
		return
	}
	ISMSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	ISMSystem.ServeJSON()
}

func (ISMSystem *ISMSystem) RebootISMSystem() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RebootISMSystem")
}

func (ISMSystem *ISMSystem) RebootSystem() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RebootSystem")
}

func (ISMSystem *ISMSystem) RoleAdd() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RoleAdd")
}

func (ISMSystem *ISMSystem) RoleDel() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RoleDel")
}

func (ISMSystem *ISMSystem) RoleEdit() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RoleEdit")
}

func (ISMSystem *ISMSystem) RolePermissions() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RolePermissions")
}

func (ISMSystem *ISMSystem) RoleUpdateDevicePermissions() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RoleUpdateDevicePermissions")
}

func (ISMSystem *ISMSystem) RoleUpdatePermissions() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RoleUpdatePermissions")
}

func (ISMSystem *ISMSystem) RolesList() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "RolesList")
}

func (ISMSystem *ISMSystem) SaveAIConfig() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "SaveAIConfig")
}

func (ISMSystem *ISMSystem) SaveSystemNetworkInfo() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "SaveSystemNetworkInfo")
}

func (ISMSystem *ISMSystem) SetDebug() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "SetDebug")
}

func (ISMSystem *ISMSystem) UpdateDataModel() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "UpdateDataModel")
}

func (ISMSystem *ISMSystem) WitePhysicalID() {
	dispatchControllerAction(&ISMSystem.Controller, "ISMSystem", "WitePhysicalID")
}

func (SystemParamsController *SystemParamsController) GB28181ChannelAnalysisDelete() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ChannelAnalysisDelete")
}

func (SystemParamsController *SystemParamsController) GB28181ChannelAnalysisList() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ChannelAnalysisList")
}

func (SystemParamsController *SystemParamsController) GB28181ChannelAnalysisSet() {
	dispatchControllerAction(&SystemParamsController.Controller, "SystemParams", "GB28181ChannelAnalysisSet")
}
