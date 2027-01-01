package controllers

import (
	"errors"
	"net/http"
	"strings"

	"fcxweb/store/internal/models"
	"fcxweb/store/internal/service"
)

// AuthCodeController 处理授权码列表、新增、编辑与删除。
type AuthCodeController struct {
	baseController
}

// GetSystemAuthCode 返回当前用户的授权码列表（POST/GET 兼容）。
func (c *AuthCodeController) GetSystemAuthCode() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	records, err := Svc.ListAuthCodes(user.Uuid)
	if err != nil {
		c.writeJSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": "查询授权码失败: " + err.Error()})
		return
	}
	if records == nil {
		records = []models.SystemAuthCode{}
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{
		"code": 0,
		"List": records,
		"list": records,
	})
}

// AddSystemAuthCode 生成并保存授权码。
func (c *AuthCodeController) AddSystemAuthCode() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	codeVal, _ := lookupCI(body, "Code", "code", "MachineCode", "machineCode", "ProtectedID", "ISMProtectedID")
	projectVal, _ := lookupCI(body, "Project", "project")
	limitVal, _ := lookupCI(body, "IsAuthLimit", "isAuthLimit")
	daysVal, _ := lookupCI(body, "AuthorizationDays", "authorizationDays", "Days", "days")
	record, err := Svc.CreateAuthCode(
		user.Uuid,
		asString(codeVal),
		asString(projectVal),
		asInt(limitVal, 0),
		asInt(daysVal, 0),
	)
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{
		"code":     0,
		"msg":      "授权码生成成功",
		"ID":       record.ID,
		"AuthCode": record.AuthCode,
		"data":     record,
		"list":     record,
	})
}

// EditSystemAuthCode 编辑授权码。
func (c *AuthCodeController) EditSystemAuthCode() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	idVal, _ := lookupCI(body, "Id", "ID", "id")
	id := asUint(idVal, 0)
	if id == 0 {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": "缺少授权码 ID"})
		return
	}
	data := nestedMap(body, "Data", "data")
	if data == nil {
		data = body
	}
	input := service.UpdateAuthCodeInput{}
	if value, exists := lookupCI(data, "Code", "code"); exists {
		text := strings.TrimSpace(asString(value))
		input.Code = &text
	}
	if value, exists := lookupCI(data, "Project", "project"); exists {
		text := strings.TrimSpace(asString(value))
		input.Project = &text
	}
	if value, exists := lookupCI(data, "IsAuthLimit", "isAuthLimit"); exists {
		parsed := asInt(value, 0)
		input.IsAuthLimit = &parsed
	}
	if value, exists := lookupCI(data, "AuthorizationDays", "authorizationDays"); exists {
		parsed := asInt(value, 0)
		input.AuthorizationDays = &parsed
	}
	if value, exists := lookupCI(data, "AuthCode", "authCode"); exists {
		text := strings.TrimSpace(asString(value))
		input.AuthCode = &text
	}
	record, err := Svc.EditAuthCode(user.Uuid, id, input)
	if err != nil {
		code := 400
		status := http.StatusOK
		if errors.Is(err, service.ErrNotFound) {
			code = 404
			status = http.StatusOK
		}
		c.writeJSON(status, map[string]interface{}{"code": code, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{
		"code":     0,
		"msg":      "授权码更新成功",
		"ID":       record.ID,
		"AuthCode": record.AuthCode,
		"data":     record,
		"list":     record,
	})
}

// DeleteSystemAuthCode 删除授权码。
func (c *AuthCodeController) DeleteSystemAuthCode() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	idVal, _ := lookupCI(body, "Id", "ID", "id")
	if idVal == nil {
		if queryID := c.GetString("Id"); queryID != "" {
			idVal = queryID
		} else if queryID := c.GetString("id"); queryID != "" {
			idVal = queryID
		}
	}
	id := asUint(idVal, 0)
	if id == 0 {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": "缺少授权码 ID"})
		return
	}
	if err := Svc.DeleteAuthCode(user.Uuid, id); err != nil {
		code := 400
		if errors.Is(err, service.ErrNotFound) {
			code = 404
		}
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": code, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "授权码已删除"})
}
