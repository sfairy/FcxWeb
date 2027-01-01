// Package controllers —— FcxWeb 逆向还原（System.go）。
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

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
	if promptValue := readHelpSystemPrompt(); promptValue != "" {
		return promptValue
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
		return "你是脚本生成助手，请生成安全的 FcxWeb 数据脚本。"
	default:
		return "你是工业监控平台（FcxWeb）的智能助手，请简洁、准确地用中文回答平台使用问题。"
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
	var payloadBytes [20]byte
	i := len(payloadBytes)
	for count > 0 {
		i--
		payloadBytes[i] = byte('0' + count%10)
		count /= 10
	}
	if neg {
		i--
		payloadBytes[i] = '-'
	}
	return string(payloadBytes[i:])
}

type FcxWebSystem struct {
	web.Controller
}

func (FcxWebSystem *FcxWebSystem) Ai2DGenerate() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "Ai2DGenerate")
}

func (FcxWebSystem *FcxWebSystem) Ai3DGenerate() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "Ai3DGenerate")
}

func (FcxWebSystem *FcxWebSystem) AiFlowGenerate() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AiFlowGenerate")
}

func (FcxWebSystem *FcxWebSystem) AiHelpChat() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AiHelpChat")
}

func (FcxWebSystem *FcxWebSystem) AiReportGenerate() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AiReportGenerate")
}

func (FcxWebSystem *FcxWebSystem) AiScriptDataSources() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AiScriptDataSources")
}

func (FcxWebSystem *FcxWebSystem) AiScriptGenerate() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AiScriptGenerate")
}

func (FcxWebSystem *FcxWebSystem) AiScriptRun() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AiScriptRun")
}

func (FcxWebSystem *FcxWebSystem) AuthUpload() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "AuthUpload")
}

func (FcxWebSystem *FcxWebSystem) BackupUpload() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "BackupUpload")
}

func (FcxWebSystem *FcxWebSystem) BeginUpgrade() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "BeginUpgrade")
}

func (FcxWebSystem *FcxWebSystem) DiyUpload() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "DiyUpload")
}

func (FcxWebSystem *FcxWebSystem) ExecSysScript() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "ExecSysScript")
}

func (FcxWebSystem *FcxWebSystem) GetAIConfig() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetAIConfig")
}

func (FcxWebSystem *FcxWebSystem) GetAIModels() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetAIModels")
}

func (FcxWebSystem *FcxWebSystem) GetAuthLicenseInfo() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetAuthLicenseInfo")
}

func (FcxWebSystem *FcxWebSystem) GetCustomPel() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetCustomPel")
}

func (FcxWebSystem *FcxWebSystem) GetPhysicalIDCheck() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetPhysicalIDCheck")
}

func (FcxWebSystem *FcxWebSystem) GetSystemAnalysis() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemAnalysis")
}

func (FcxWebSystem *FcxWebSystem) GetSystemData() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemData")
}

func (FcxWebSystem *FcxWebSystem) GetSystemDeviceInfo() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemDeviceInfo")
}

func (FcxWebSystem *FcxWebSystem) GetSystemFonts() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemFonts")
}

func (FcxWebSystem *FcxWebSystem) GetSystemNetworkInfo() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemNetworkInfo")
}

func (FcxWebSystem *FcxWebSystem) GetSystemParams() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemParams")
}

func (FcxWebSystem *FcxWebSystem) GetSystemParamsList() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "GetSystemParamsList")
}

func (FcxWebSystem *FcxWebSystem) LocalUpgrade() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "LocalUpgrade")
}

func (FcxWebSystem *FcxWebSystem) OnlineCheckUpgrade() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "OnlineCheckUpgrade")
}

// ProjectMenuGet 读取项目菜单配置：project_menu_config.menus 存菜单树 JSON，
// 未配置时回退全局菜单目录（conf/MenuConfig.json）。
func (FcxWebSystem *FcxWebSystem) ProjectMenuGet() {
	project := FcxWebSystem.Ctx.Input.Query("project_uuid")
	cfg, err := service.LoadProjectMenuConfig(project)
	if err == nil && strings.TrimSpace(cfg.Menus) != "" {
		FcxWebSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": json.RawMessage(cfg.Menus)}
		FcxWebSystem.ServeJSON()
		return
	}
	FcxWebSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": readMenuCatalog()}
	FcxWebSystem.ServeJSON()
}

// ProjectMenuGetPool 返回全局菜单池：角色可勾选的菜单目录（按角色 menu_permission 过滤）。
func (FcxWebSystem *FcxWebSystem) ProjectMenuGetPool() {
	catalog := readMenuCatalog()
	claims := middleware.GetClaims(FcxWebSystem.Ctx.Request)
	if claims != nil && claims.Role != "" && claims.Role != "admin" {
		if role, err := service.LoadRoleByName(claims.Role); err == nil {
			allowed := make(map[string]bool)
			for _, poolValue := range maintenanceJSONList(role.MenuPermission) {
				allowed[poolValue] = true
			}
			catalog = filterRoleMenu(catalog, allowed)
		}
	}
	FcxWebSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": catalog}
	FcxWebSystem.ServeJSON()
}

// ProjectMenuSave 保存项目菜单配置：按全局菜单池过滤后落库 project_menu_config。
func (FcxWebSystem *FcxWebSystem) ProjectMenuSave() {
	var menuParams struct {
		ProjectUuid string          `json:"project_uuid"`
		Menus       json.RawMessage `json:"menus"`
	}
	if err := json.Unmarshal(FcxWebSystem.Ctx.Input.RequestBody, &menuParams); err != nil {
		FcxWebSystem.Data["json"] = map[string]interface{}{"code": 1, "msg": "请求参数解析失败"}
		FcxWebSystem.ServeJSON()
		return
	}
	if strings.TrimSpace(menuParams.ProjectUuid) == "" {
		FcxWebSystem.Data["json"] = map[string]interface{}{"code": 1, "msg": "缺少项目标识"}
		FcxWebSystem.ServeJSON()
		return
	}
	menusText := filterMenuByGlobalPool(string(menuParams.Menus))
	cfg, err := service.LoadProjectMenuConfig(menuParams.ProjectUuid)
	if err != nil {
		cfg = models.ProjectMenuConfig{ProjectUuid: menuParams.ProjectUuid, Enabled: true}
	}
	cfg.Menus = menusText
	updateUser := ""
	if claims := middleware.GetClaims(FcxWebSystem.Ctx.Request); claims != nil {
		updateUser = claims.Username
	}
	err = service.SaveProjectMenuConfig(cfg, updateUser)
	if err != nil {
		FcxWebSystem.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		FcxWebSystem.ServeJSON()
		return
	}
	FcxWebSystem.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	FcxWebSystem.ServeJSON()
}

func (FcxWebSystem *FcxWebSystem) RebootFcxWebSystem() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RebootFcxWebSystem")
}

func (FcxWebSystem *FcxWebSystem) RebootSystem() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RebootSystem")
}

func (FcxWebSystem *FcxWebSystem) RoleAdd() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RoleAdd")
}

func (FcxWebSystem *FcxWebSystem) RoleDel() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RoleDel")
}

func (FcxWebSystem *FcxWebSystem) RoleEdit() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RoleEdit")
}

func (FcxWebSystem *FcxWebSystem) RolePermissions() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RolePermissions")
}

func (FcxWebSystem *FcxWebSystem) RoleUpdateDevicePermissions() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RoleUpdateDevicePermissions")
}

func (FcxWebSystem *FcxWebSystem) RoleUpdatePermissions() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RoleUpdatePermissions")
}

func (FcxWebSystem *FcxWebSystem) RolesList() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "RolesList")
}

func (FcxWebSystem *FcxWebSystem) SaveAIConfig() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "SaveAIConfig")
}

func (FcxWebSystem *FcxWebSystem) SaveSystemNetworkInfo() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "SaveSystemNetworkInfo")
}

func (FcxWebSystem *FcxWebSystem) SetDebug() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "SetDebug")
}

func (FcxWebSystem *FcxWebSystem) UpdateDataModel() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "UpdateDataModel")
}

func (FcxWebSystem *FcxWebSystem) WitePhysicalID() {
	dispatchControllerAction(&FcxWebSystem.Controller, "FcxWebSystem", "WitePhysicalID")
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
