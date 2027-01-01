// Package controllers —— 原程序控制器辅助方法补齐。
package controllers

import (
	"encoding/json"
	"errors"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/middleware"
)

func controllerProjectUUID(controller *web.Controller) string {
	return dispatch.ParseRequest(controller).ProjectUUID()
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

func (COMLIController *COMLIController) respond(payloadData interface{}) {
	dispatch.RespondOK(&COMLIController.Controller, payloadData)
}

func (DataRecipeController *DataRecipeController) projectUUID() string {
	return controllerProjectUUID(&DataRecipeController.Controller)
}

func (DataRecipeController *DataRecipeController) respond(payloadData interface{}) {
	dispatch.RespondOK(&DataRecipeController.Controller, payloadData)
}

func (DataRecipeController *DataRecipeController) actor() string {
	return dispatch.ParseRequest(&DataRecipeController.Controller).UserUUID()
}

func (DataRecipeController *DataRecipeController) decode(target interface{}) error {
	return controllerDecodeBody(&DataRecipeController.Controller, target)
}

// serveXlsx 输出导出的 xlsx 文件流。
func (DataRecipeController *DataRecipeController) serveXlsx(itemName string, content []byte) {
	itemName = strings.TrimSpace(itemName)
	if itemName == "" {
		itemName = "data_recipe.xlsx"
	}
	if !strings.HasSuffix(strings.ToLower(itemName), ".xlsx") {
		itemName += ".xlsx"
	}
	output := DataRecipeController.Ctx.Output
	output.Header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
	output.Header("Content-Disposition", `attachment; filename="`+sanitizeDownloadName(itemName)+`"`)
	output.Header("Content-Length", itoa(len(content)))
	_ = output.Body(content)
}

func (EthernetIPController *EthernetIPController) projectUUID() string {
	return controllerProjectUUID(&EthernetIPController.Controller)
}

func (EthernetIPController *EthernetIPController) respond(payloadData interface{}) {
	dispatch.RespondOK(&EthernetIPController.Controller, payloadData)
}

func (FinsController *FinsController) projectUUID() string {
	return controllerProjectUUID(&FinsController.Controller)
}

func (FinsController *FinsController) respond(payloadData interface{}) {
	dispatch.RespondOK(&FinsController.Controller, payloadData)
}

func (FlowController *FlowController) projectUUID() string {
	return controllerProjectUUID(&FlowController.Controller)
}

func (FlowController *FlowController) respond(payloadData interface{}) {
	dispatch.RespondOK(&FlowController.Controller, payloadData)
}

func (FlowController *FlowController) decode(target interface{}) error {
	return controllerDecodeBody(&FlowController.Controller, target)
}

func (SL651Controller *SL651Controller) projectUUID() string {
	return controllerProjectUUID(&SL651Controller.Controller)
}

func (SL651Controller *SL651Controller) respond(payloadData interface{}) {
	dispatch.RespondOK(&SL651Controller.Controller, payloadData)
}

func (WebComponentController *WebComponentController) projectUUID() string {
	return controllerProjectUUID(&WebComponentController.Controller)
}

func (FcxWebSystem *FcxWebSystem) aiHelpRunDataQuery(answer string) string {
	return aiHelpRunDataQuery(answer)
}

func (FcxWebSystem *FcxWebSystem) aiHelpSecondPass(question string, firstAnswer string, images []string) (string, error) {
	return aiHelpSecondPass(question, firstAnswer, images)
}

func (FcxWebSystem *FcxWebSystem) checkRoleAdmin(role string) bool {
	claims := middleware.GetClaims(FcxWebSystem.Ctx.Request)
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
		for bodyKey, values := range request.URL.Query() {
			if _, exists := body[bodyKey]; !exists && len(values) > 0 {
				body[bodyKey] = values[0]
			}
		}
	}
	return body
}

func (MaintenanceController *MaintenanceController) success(payloadData interface{}) {
	dispatch.RespondOK(&MaintenanceController.Controller, payloadData)
}

func (MaintenanceController *MaintenanceController) failure(message string) {
	dispatch.RespondErr(&MaintenanceController.Controller, message)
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

func sanitizeDownloadName(itemName string) string {
	itemName = strings.ReplaceAll(itemName, `"`, "")
	itemName = strings.ReplaceAll(itemName, "\r", "")
	itemName = strings.ReplaceAll(itemName, "\n", "")
	return itemName
}
