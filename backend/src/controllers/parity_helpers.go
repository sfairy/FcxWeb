// Package controllers —— 原程序控制器辅助方法补齐。
package controllers

import (
	"encoding/json"
	"errors"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/middleware"
)

func controllerProjectUUID(controller *web.Controller) string {
	return (&actionRequest{c: controller}).projectUUID()
}

func controllerDecodeBody(controller *web.Controller, target interface{}) error {
	if controller == nil || controller.Ctx == nil {
		return errors.New("controllers: controller context unavailable")
	}
	if target == nil {
		return nil
	}
	body := controller.Ctx.Input.RequestBody
	if len(body) == 0 {
		return nil
	}
	return json.Unmarshal(body, target)
}

func (COMLIController *COMLIController) projectUUID() string {
	return controllerProjectUUID(&COMLIController.Controller)
}

func (COMLIController *COMLIController) respond(data interface{}) {
	respondOK(&COMLIController.Controller, data)
}

func (DataRecipeController *DataRecipeController) projectUUID() string {
	return controllerProjectUUID(&DataRecipeController.Controller)
}

func (DataRecipeController *DataRecipeController) respond(data interface{}) {
	respondOK(&DataRecipeController.Controller, data)
}

func (DataRecipeController *DataRecipeController) actor() string {
	return (&actionRequest{c: &DataRecipeController.Controller}).userUUID()
}

func (DataRecipeController *DataRecipeController) decode(target interface{}) error {
	return controllerDecodeBody(&DataRecipeController.Controller, target)
}

// serveXlsx 输出导出的 xlsx 文件流。
func (DataRecipeController *DataRecipeController) serveXlsx(name string, content []byte) {
	name = strings.TrimSpace(name)
	if name == "" {
		name = "data_recipe.xlsx"
	}
	if !strings.HasSuffix(strings.ToLower(name), ".xlsx") {
		name += ".xlsx"
	}
	output := DataRecipeController.Ctx.Output
	output.Header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
	output.Header("Content-Disposition", `attachment; filename="`+sanitizeDownloadName(name)+`"`)
	output.Header("Content-Length", itoa(len(content)))
	_ = output.Body(content)
}

func (EthernetIPController *EthernetIPController) projectUUID() string {
	return controllerProjectUUID(&EthernetIPController.Controller)
}

func (EthernetIPController *EthernetIPController) respond(data interface{}) {
	respondOK(&EthernetIPController.Controller, data)
}

func (FinsController *FinsController) projectUUID() string {
	return controllerProjectUUID(&FinsController.Controller)
}

func (FinsController *FinsController) respond(data interface{}) {
	respondOK(&FinsController.Controller, data)
}

func (FlowController *FlowController) projectUUID() string {
	return controllerProjectUUID(&FlowController.Controller)
}

func (FlowController *FlowController) respond(data interface{}) {
	respondOK(&FlowController.Controller, data)
}

func (FlowController *FlowController) decode(target interface{}) error {
	return controllerDecodeBody(&FlowController.Controller, target)
}

func (SL651Controller *SL651Controller) projectUUID() string {
	return controllerProjectUUID(&SL651Controller.Controller)
}

func (SL651Controller *SL651Controller) respond(data interface{}) {
	respondOK(&SL651Controller.Controller, data)
}

func (WebComponentController *WebComponentController) projectUUID() string {
	return controllerProjectUUID(&WebComponentController.Controller)
}

func (ISMSystem *ISMSystem) aiHelpRunDataQuery(answer string) string {
	return aiHelpRunDataQuery(answer)
}

func (ISMSystem *ISMSystem) aiHelpSecondPass(question string, firstAnswer string, images []string) (string, error) {
	return aiHelpSecondPass(question, firstAnswer, images)
}

func (ISMSystem *ISMSystem) checkRoleAdmin(role string) bool {
	claims := middleware.GetClaims(ISMSystem.Ctx.Request)
	if claims != nil {
		return claims.Admin || strings.EqualFold(claims.Role, "admin") || strings.EqualFold(role, "admin")
	}
	return strings.EqualFold(role, "admin")
}

func (MaintenanceController *MaintenanceController) auth() bool {
	claims := middleware.GetClaims(MaintenanceController.Ctx.Request)
	return claims != nil
}

func (MaintenanceController *MaintenanceController) body() map[string]interface{} {
	body := map[string]interface{}{}
	_ = controllerDecodeBody(&MaintenanceController.Controller, &body)
	if body == nil {
		body = map[string]interface{}{}
	}
	if request := MaintenanceController.Ctx.Request; request != nil {
		for key, values := range request.URL.Query() {
			if _, exists := body[key]; !exists && len(values) > 0 {
				body[key] = values[0]
			}
		}
	}
	return body
}

func (MaintenanceController *MaintenanceController) success(data interface{}) {
	respondOK(&MaintenanceController.Controller, data)
}

func (MaintenanceController *MaintenanceController) failure(message string) {
	respondErr(&MaintenanceController.Controller, message)
}

// finsPackageRealDataType 将 FINS 点位数据类型归一化为对外类型名。
func finsPackageRealDataType(dataType string) string {
	switch strings.ToLower(strings.TrimSpace(dataType)) {
	case "bool", "bit", "位":
		return "bool"
	case "short", "int16", "int", "word", "uint16", "dint", "dword", "int32", "uint32":
		return "int"
	case "float", "real":
		return "float"
	case "double", "lreal":
		return "double"
	case "string", "text", "字符串":
		return "string"
	default:
		return strings.ToLower(strings.TrimSpace(dataType))
	}
}

func sanitizeDownloadName(name string) string {
	name = strings.ReplaceAll(name, `"`, "")
	name = strings.ReplaceAll(name, "\r", "")
	name = strings.ReplaceAll(name, "\n", "")
	return name
}
