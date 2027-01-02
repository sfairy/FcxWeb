package controllers

import (
	"errors"
	"net/http"
	"strconv"
	"strings"

	"fcxweb/store/internal/service"
)

func pageParams(c *baseController) (int, int) {
	page := 1
	size := 20
	if c.Ctx != nil && c.Ctx.Request != nil {
		q := c.Ctx.Request.URL.Query()
		if parsed, err := strconv.Atoi(q.Get("page")); err == nil && parsed > 0 {
			page = parsed
		}
		if parsed, err := strconv.Atoi(q.Get("pageSize")); err == nil && parsed > 0 {
			size = parsed
		} else if parsed, err := strconv.Atoi(q.Get("page_size")); err == nil && parsed > 0 {
			size = parsed
		}
	}
	if size > 100 {
		size = 100
	}
	return page, size
}

func queryValue(c *baseController, keys ...string) string {
	if c.Ctx == nil || c.Ctx.Request == nil {
		return ""
	}
	q := c.Ctx.Request.URL.Query()
	for _, key := range keys {
		if v := strings.TrimSpace(q.Get(key)); v != "" {
			return v
		}
	}
	return ""
}

func targetUUIDParam(c *baseController, name string) string {
	if c.Ctx == nil {
		return ""
	}
	if c.Ctx.Input != nil {
		if v := strings.TrimSpace(c.Ctx.Input.Param(":" + name)); v != "" {
			return v
		}
	}
	return queryValue(c, name, "userUuid", "user_uuid")
}

// AdminOverviewController 管理员概览：GET /store-admin/v1/overview。
type AdminOverviewController struct {
	baseController
}

// Overview GET /store-admin/v1/overview
func (c *AdminOverviewController) Overview() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	overview, err := Svc.Overview()
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(overview)
}

// AdminAccountsController 管理员账号管理：/store-admin/v1/accounts*。
type AdminAccountsController struct {
	baseController
}

// List GET /store-admin/v1/accounts
func (c *AdminAccountsController) List() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	page, size := pageParams(&c.baseController)
	items, total, err := Svc.ListAccounts(
		queryValue(&c.baseController, "search", "q"),
		queryValue(&c.baseController, "role"),
		queryValue(&c.baseController, "status"),
		page,
		size,
	)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"items": items, "total": total, "page": page, "pageSize": size})
}

// Create POST /store-admin/v1/accounts
func (c *AdminAccountsController) Create() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	nameVal, _ := lookupCI(body, "username", "name", "user")
	emailVal, _ := lookupCI(body, "email", "Email")
	passwordVal, _ := lookupCI(body, "password", "passwd", "pwd")
	isAdmin := false
	if v, ok := lookupCI(body, "isAdmin", "is_admin", "admin"); ok {
		isAdmin = asBool(v, false)
	} else if v, ok := lookupCI(body, "role"); ok {
		isAdmin = strings.EqualFold(strings.TrimSpace(asString(v)), "admin")
	}
	user, err := Svc.CreateAccount(actor.Uuid, asString(nameVal), asString(emailVal), asString(passwordVal), isAdmin, c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"user": user}, "账号已创建")
}

// Update PATCH/PUT /store-admin/v1/accounts/:uuid
func (c *AdminAccountsController) Update() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少账号 UUID")
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	patch := service.AccountPatch{}
	if v, ok := lookupCI(body, "name", "username"); ok {
		s := asString(v)
		patch.Name = &s
	}
	if v, ok := lookupCI(body, "email", "Email"); ok {
		s := asString(v)
		patch.Email = &s
	}
	if v, ok := lookupCI(body, "isAdmin", "is_admin", "admin"); ok {
		b := asBool(v, false)
		patch.IsAdmin = &b
	}
	if v, ok := lookupCI(body, "isActive", "is_active", "active"); ok {
		b := asBool(v, true)
		patch.IsActive = &b
	}
	user, err := Svc.UpdateAccount(actor.Uuid, target, patch, c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"user": user}, "账号已更新")
}

// Activate POST /store-admin/v1/accounts/:uuid/activate
func (c *AdminAccountsController) Activate() {
	c.setActive(true)
}

// Deactivate POST /store-admin/v1/accounts/:uuid/deactivate
func (c *AdminAccountsController) Deactivate() {
	c.setActive(false)
}

func (c *AdminAccountsController) setActive(active bool) {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少账号 UUID")
		return
	}
	user, err := Svc.SetAccountActive(actor.Uuid, target, active, c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	msg := "账号已启用"
	if !active {
		msg = "账号已停用并吊销全会话"
	}
	c.respondOK(map[string]interface{}{"user": user}, msg)
}

// ResetPassword POST /store-admin/v1/accounts/:uuid/reset-password
func (c *AdminAccountsController) ResetPassword() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少账号 UUID")
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	pwdVal, _ := lookupCI(body, "newPassword", "new_password", "password")
	if err := Svc.ResetAccountPassword(actor.Uuid, target, asString(pwdVal), c.clientIP()); err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"reset": true}, "密码已重置，目标账号会话已吊销且需下次登录改密")
}

// Delete DELETE /store-admin/v1/accounts/:uuid?force=1
func (c *AdminAccountsController) Delete() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少账号 UUID")
		return
	}
	force := false
	if v := queryValue(&c.baseController, "force"); v == "1" || strings.EqualFold(v, "true") {
		force = true
	}
	if err := Svc.DeleteAccount(actor.Uuid, target, force, c.clientIP()); err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"deleted": true, "force": force}, "账号已删除")
}

// AdminAuthCodesController 管理员授权码管理：/store-admin/v1/authcodes*。
type AdminAuthCodesController struct {
	baseController
}

// List GET /store-admin/v1/authcodes?user_uuid=
func (c *AdminAuthCodesController) List() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	target := queryValue(&c.baseController, "user_uuid", "userUuid")
	items, err := Svc.ListAllAuthCodes(target)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"items": items, "total": len(items)})
}

// Create POST /store-admin/v1/authcodes
func (c *AdminAuthCodesController) Create() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	targetVal, _ := lookupCI(body, "userUuid", "user_uuid")
	target := strings.TrimSpace(asString(targetVal))
	if target == "" {
		c.respondError(http.StatusBadRequest, "管理员代建授权码必须指定 user_uuid")
		return
	}
	machineVal, _ := lookupCI(body, "machineCode", "machine_code", "code")
	projectVal, _ := lookupCI(body, "project", "Project")
	limitVal, _ := lookupCI(body, "isAuthLimit", "is_auth_limit", "limit")
	daysVal, _ := lookupCI(body, "authorizationDays", "authorization_days", "days")
	record, err := Svc.CreateAuthCodeWithAudit(
		actor.Uuid,
		target,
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
	c.respondOK(map[string]interface{}{"authCode": record}, "授权码已创建")
}

// Update PATCH /store-admin/v1/authcodes/:id
func (c *AdminAuthCodesController) Update() {
	actor, _, ok := c.adminUser()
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
	record, err := Svc.FindAuthCodeByID(id)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	updated, err := Svc.EditAuthCodeWithAudit(actor.Uuid, record.UserUuid, id, parseUpdateAuthCode(body), c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"authCode": updated}, "授权码已更新")
}

// Delete DELETE /store-admin/v1/authcodes/:id
func (c *AdminAuthCodesController) Delete() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	id, okID := c.paramUint("id")
	if !okID {
		c.respondError(http.StatusBadRequest, "无效的授权码 ID")
		return
	}
	record, err := Svc.FindAuthCodeByID(id)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	if err := Svc.DeleteAuthCodeWithAudit(actor.Uuid, record.UserUuid, id, c.clientIP()); err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"deleted": true}, "授权码已删除")
}

// AdminCompanyLicensesController 管理员跨用户 OEM 管理（全程审计）。
type AdminCompanyLicensesController struct {
	baseController
}

// List GET /store-admin/v1/company-licenses
func (c *AdminCompanyLicensesController) List() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	items, err := Svc.ListCompanyLicenses()
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"items": items, "total": len(items)})
}

// Get GET /store-admin/v1/company-licenses/:user_uuid
func (c *AdminCompanyLicensesController) Get() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "user_uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少 user_uuid")
		return
	}
	targetUser, err := Svc.GetAccount(target)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	payload, err := licensePayload(target)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	payload["user"] = targetUser
	c.respondOK(payload)
}

// Save PUT /store-admin/v1/company-licenses/:user_uuid
func (c *AdminCompanyLicensesController) Save() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "user_uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少 user_uuid")
		return
	}
	if len(c.rawBody()) > maxOEMBodyBytes {
		c.respondError(http.StatusRequestEntityTooLarge, "OEM 配置请求体过大")
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	if err := Svc.SaveCompanyLicenseWithAudit(actor.Uuid, target, parseOEM(body), c.clientIP()); err != nil {
		c.respondServiceError(err)
		return
	}
	payload, err := licensePayload(target)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(payload, "已代用户保存 OEM 配置")
}

// Upload POST /store-admin/v1/company-licenses/:user_uuid/upload
func (c *AdminCompanyLicensesController) Upload() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "user_uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少 user_uuid")
		return
	}
	uploader := StoreLicenseController{baseController: c.baseController}
	data, err := uploader.readUploadedLicense()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	oem, err := Svc.UploadCompanyLicenseWithAudit(actor.Uuid, target, data, c.clientIP())
	if err != nil {
		c.respondError(http.StatusBadRequest, "license.lic 校验失败："+err.Error())
		return
	}
	payload, err := licensePayload(target)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	payload["uploaded"] = oemMapForAPI(oem)
	c.respondOK(payload, "已代用户导入 license.lic")
}

// Download GET /store-admin/v1/company-licenses/:user_uuid/download
// 管理员下载指定用户的 license.lic（按当前签名私钥生成）并审计。
func (c *AdminCompanyLicensesController) Download() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	target := targetUUIDParam(&c.baseController, "user_uuid")
	if target == "" {
		c.respondError(http.StatusBadRequest, "缺少 user_uuid")
		return
	}
	data, _, err := Svc.LicenseFileForUser(target)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	Svc.Audit(actor.Uuid, "oem.download", target, "", c.clientIP())
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", "text/plain; charset=utf-8")
	c.Ctx.Output.Header("Content-Disposition", `attachment; filename="license.lic"`)
	c.Ctx.Output.Header("Cache-Control", "no-store")
	c.Ctx.Output.Header("X-Content-Type-Options", "nosniff")
	_ = c.Ctx.Output.Body(data)
}

// AdminAuditsController 管理员审计日志查询：GET /store-admin/v1/audits。
type AdminAuditsController struct {
	baseController
}

// List GET /store-admin/v1/audits
func (c *AdminAuditsController) List() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	page, size := pageParams(&c.baseController)
	items, total, err := Svc.ListAudits(
		queryValue(&c.baseController, "action"),
		queryValue(&c.baseController, "actor"),
		queryValue(&c.baseController, "target"),
		page,
		size,
	)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(map[string]interface{}{"items": items, "total": total, "page": page, "pageSize": size})
}

// AdminSettingsController 管理员设置：/store-admin/v1/settings。
type AdminSettingsController struct {
	baseController
}

// Get GET /store-admin/v1/settings
func (c *AdminSettingsController) Get() {
	if _, _, ok := c.adminUser(); !ok {
		return
	}
	settings, err := Svc.GetSettings()
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(settings)
}

// Update PUT /store-admin/v1/settings
func (c *AdminSettingsController) Update() {
	actor, _, ok := c.adminUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	current, err := Svc.GetSettings()
	if err != nil {
		c.respondServiceError(err)
		return
	}
	registrationOpen := current.RegistrationOpen
	welcomeCode := current.WelcomeCode
	if v, ok := lookupCI(body, "registrationOpen", "registration_open"); ok {
		registrationOpen = asBool(v, registrationOpen)
	}
	if v, ok := lookupCI(body, "welcomeCode", "welcome_code"); ok {
		welcomeCode = asString(v)
	}
	updated, err := Svc.UpdateSettings(actor.Uuid, registrationOpen, welcomeCode, c.clientIP())
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(updated, "设置已更新")
}

// 防止未使用导入导致编译失败（errors 用于未来扩展错误映射）。
var _ = errors.Is
