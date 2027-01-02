package controllers

import (
	"net/http"

	"fcxweb/store/internal/service"
)

// StoreAuthCodeController 处理用户后台授权码接口：/store/v1/authcodes*。
type StoreAuthCodeController struct {
	baseController
}

// List GET /store/v1/authcodes
func (c *StoreAuthCodeController) List() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	items, err := Svc.ListAuthCodes(user.Uuid)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"items": items, "total": len(items)})
}

// Create POST /store/v1/authcodes
func (c *StoreAuthCodeController) Create() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	machineVal, _ := lookupCI(body, "machineCode", "machine_code", "code")
	projectVal, _ := lookupCI(body, "project", "Project")
	limitVal, _ := lookupCI(body, "isAuthLimit", "is_auth_limit", "limit")
	daysVal, _ := lookupCI(body, "authorizationDays", "authorization_days", "days")
	record, err := Svc.CreateAuthCodeWithAudit(
		user.Uuid,
		user.Uuid,
		asString(machineVal),
		asString(projectVal),
		asInt(limitVal, 0),
		asInt(daysVal, 365),
		c.clientIP(),
	)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"authCode": record}, "创建成功")
}

// Update PUT/PATCH /store/v1/authcodes/:id
func (c *StoreAuthCodeController) Update() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	id, okID := c.paramUint("id")
	if !okID {
		c.respondError(http.StatusBadRequest, "无效的授权码 ID")
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	input := parseUpdateAuthCode(body)
	record, err := Svc.EditAuthCodeWithAudit(user.Uuid, user.Uuid, id, input, c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"authCode": record}, "更新成功")
}

// Delete DELETE /store/v1/authcodes/:id
func (c *StoreAuthCodeController) Delete() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	id, okID := c.paramUint("id")
	if !okID {
		c.respondError(http.StatusBadRequest, "无效的授权码 ID")
		return
	}
	if err := Svc.DeleteAuthCodeWithAudit(user.Uuid, user.Uuid, id, c.clientIP()); err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"deleted": true}, "删除成功")
}

func parseUpdateAuthCode(body map[string]interface{}) service.UpdateAuthCodeInput {
	input := service.UpdateAuthCodeInput{}
	if v, ok := lookupCI(body, "code", "machineCode", "machine_code"); ok {
		s := asString(v)
		input.Code = &s
	}
	if v, ok := lookupCI(body, "project", "Project"); ok {
		s := asString(v)
		input.Project = &s
	}
	if v, ok := lookupCI(body, "isAuthLimit", "is_auth_limit", "authLimit"); ok {
		n := asInt(v, 0)
		input.IsAuthLimit = &n
	}
	if v, ok := lookupCI(body, "authorizationDays", "authorization_days", "days"); ok {
		n := asInt(v, 365)
		input.AuthorizationDays = &n
	}
	if v, ok := lookupCI(body, "authCode", "auth_code"); ok {
		s := asString(v)
		input.AuthCode = &s
	}
	return input
}
