package controllers

import (
	"encoding/base64"
	"errors"
	"io"
	"net/http"
	"strings"

	shared "fcxweb/license"
	"fcxweb/store/internal/service"
)

const (
	// maxOEMBodyBytes 限制 OEM 配置 JSON/上传请求体（含 Base64 图片）的大小。
	maxOEMBodyBytes = 16 << 20
	// maxLicenseUploadBytes 限制单个 license.lic 上传或 Base64 载荷的大小。
	maxLicenseUploadBytes = 12 << 20
)

// StoreLicenseController 处理用户后台 OEM / license.lic 接口。
type StoreLicenseController struct {
	baseController
}

func licensePayload(userUUID string) (map[string]interface{}, error) {
	oem, err := Svc.GetCompanyLicense(userUUID)
	if err != nil {
		return nil, err
	}
	oemView := map[string]interface{}{
		"authSecretContent": oem.AuthSecretContent,
		"authSecretKey":     oem.AuthSecretKey,
		"authCode":          oem.AuthCode,
		"systemName":        oem.SystemName,
		"systemUrl":         oem.SystemUrl,
		"systemDynamicUrl":  oem.SystemDynamicUrl,
		"systemAPPName":     oem.SystemAPPName,
		"systemCompany":     oem.SystemCompany,
		"copyright":         oem.Copyright,
		"systemLogo":        oem.SystemLogo,
		"systemLoginBg":     oem.SystemLoginBg,
		"systemBg":          oem.SystemBg,
	}
	return map[string]interface{}{
		"oem":        oemView,
		"license":    oemView,
		"licenseUrl": service.StaticLicenseURL,
	}, nil
}

// Get GET /store/v1/license
func (c *StoreLicenseController) Get() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	payload, err := licensePayload(user.Uuid)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(payload)
}


// Download GET /store/v1/license/download 与 /store/v1/company-license/download
// 仅返回当前登录用户自己的、由当前签名私钥签名的 license.lic，按租户隔离。
func (c *StoreLicenseController) Download() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	data, _, err := Svc.LicenseFileForUser(user.Uuid)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", "text/plain; charset=utf-8")
	c.Ctx.Output.Header("Content-Disposition", `attachment; filename="license.lic"`)
	c.Ctx.Output.Header("Cache-Control", "no-store")
	c.Ctx.Output.Header("X-Content-Type-Options", "nosniff")
	_ = c.Ctx.Output.Body(data)
}

// Save PUT /store/v1/license
func (c *StoreLicenseController) Save() {
	user, _, ok := c.currentUser()
	if !ok {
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
	oem := parseOEM(body)
	if err := Svc.SaveCompanyLicenseWithAudit(user.Uuid, user.Uuid, oem, c.clientIP()); err != nil {
		c.respondServiceError(err)
		return
	}
	payload, err := licensePayload(user.Uuid)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	c.respondOK(payload, "OEM 授权配置已保存")
}

// Upload POST /store/v1/license/upload
func (c *StoreLicenseController) Upload() {
	user, _, ok := c.currentUser()
	if !ok {
		return
	}
	data, err := c.readUploadedLicense()
	if err != nil {
		c.respondError(http.StatusBadRequest, err.Error())
		return
	}
	oem, err := Svc.UploadCompanyLicenseWithAudit(user.Uuid, user.Uuid, data, c.clientIP())
	if err != nil {
		c.respondError(http.StatusBadRequest, "license.lic 校验失败："+err.Error())
		return
	}
	payload, err := licensePayload(user.Uuid)
	if err != nil {
		c.respondServiceError(err)
		return
	}
	payload["uploaded"] = oemMapForAPI(oem)
	c.respondOK(payload, "license.lic 已导入")
}

// normalizeLicensePayload 兼容 data URL / 纯 Base64 / 原始签名信封文本。
func normalizeLicensePayload(raw []byte) ([]byte, error) {
	text := strings.TrimSpace(strings.TrimPrefix(string(raw), "\ufeff"))
	if text == "" {
		return nil, errors.New("上传内容为空")
	}
	if len(text) > maxLicenseUploadBytes {
		return nil, errors.New("license.lic 过大")
	}
	lower := strings.ToLower(text)
	if strings.HasPrefix(lower, "data:") {
		idx := strings.Index(text, ",")
		if idx < 0 || !strings.Contains(strings.ToLower(text[:idx]), ";base64") {
			return nil, errors.New("仅支持 base64 编码的 license.lic 数据")
		}
		text = strings.TrimSpace(text[idx+1:])
	}
	if strings.HasPrefix(text, shared.EnvelopePrefix+".") {
		return []byte(text), nil
	}
	// 未带签名信封前缀时尝试按 Base64 解码（支持 JSON 中传 base64 字段）。
	cleaned := strings.Map(func(r rune) rune {
		if r == '\n' || r == '\r' || r == ' ' || r == '\t' {
			return -1
		}
		return r
	}, text)
	for _, encoding := range []*base64.Encoding{base64.StdEncoding, base64.RawStdEncoding, base64.URLEncoding, base64.RawURLEncoding} {
		decoded, err := encoding.DecodeString(cleaned)
		if err != nil || len(decoded) == 0 {
			continue
		}
		if len(decoded) > maxLicenseUploadBytes {
			return nil, errors.New("license.lic 过大")
		}
		return decoded, nil
	}
	return nil, errors.New("license.lic 格式无法识别")
}

func (c *StoreLicenseController) readUploadedLicense() ([]byte, error) {
	for _, field := range []string{"file", "license", "licenseFile"} {
		file, header, err := c.GetFile(field)
		if err != nil || file == nil {
			continue
		}
		defer file.Close()
		if header != nil && header.Size > maxLicenseUploadBytes {
			return nil, errors.New("license.lic 过大")
		}
		data, err := io.ReadAll(io.LimitReader(file, maxLicenseUploadBytes+1))
		if err != nil {
			return nil, errors.New("读取上传文件失败")
		}
		if len(data) > maxLicenseUploadBytes {
			return nil, errors.New("license.lic 过大")
		}
		return normalizeLicensePayload(data)
	}
	if len(c.rawBody()) > maxLicenseUploadBytes+1024 {
		return nil, errors.New("license.lic 过大")
	}
	// 兼容 raw body 或 JSON 中的 license 文本/Base64/data URL。
	raw := strings.TrimSpace(string(c.rawBody()))
	if raw == "" {
		return nil, errors.New("请选择要上传的 license.lic 文件")
	}
	if strings.HasPrefix(raw, "{") {
		body, err := c.bodyMap()
		if err == nil {
			for _, keys := range [][]string{
				{"license", "content", "licenseText"},
				{"file", "base64", "data"},
			} {
				if v, ok := lookupCI(body, keys...); ok {
					text := strings.TrimSpace(asString(v))
					if text != "" {
						return normalizeLicensePayload([]byte(text))
					}
				}
			}
		}
	}
	return normalizeLicensePayload([]byte(raw))
}

// LicenseUploadController 兼容旧路径 /api/license/upload，统一走用户后台校验。
type LicenseUploadController struct {
	StoreLicenseController
}

// PublicLicenseController 提供 /static/company/license.lic 静态授权文件下载。
type PublicLicenseController struct {
	baseController
}

// StaticLicense GET /static/company/license.lic
func (c *PublicLicenseController) StaticLicense() {
	data, err := Svc.StaticLicenseFile()
	if err != nil {
		c.respondError(http.StatusNotFound, "license 不存在")
		return
	}
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", "text/plain; charset=utf-8")
	c.Ctx.Output.Header("Content-Disposition", `inline; filename="license.lic"`)
	c.Ctx.Output.Header("Cache-Control", "no-store")
	_ = c.Ctx.Output.Body(data)
}

func parseOEM(body map[string]interface{}) shared.OEMLicense {
	source := body
	if nested := nestedMap(body, "oem", "license"); nested != nil {
		source = nested
	}
	get := func(keys ...string) string {
		if v, ok := lookupCI(source, keys...); ok {
			return strings.TrimSpace(asString(v))
		}
		return ""
	}
	return shared.OEMLicense{
		AuthSecretContent: get("AuthSecretContent", "authSecretContent"),
		AuthSecretKey:     get("AuthSecretKey", "authSecretKey"),
		AuthCode:          get("AuthCode", "authCode"),
		SystemName:        get("SystemName", "systemName"),
		SystemUrl:         get("SystemUrl", "systemUrl"),
		SystemDynamicUrl:  get("SystemDynamicUrl", "systemDynamicUrl"),
		SystemAPPName:     get("SystemAPPName", "systemAppName"),
		SystemCompany:     get("SystemCompany", "systemCompany"),
		Copyright:         get("Copyright", "copyright"),
		SystemLogo:        get("SystemLogo", "systemLogo"),
		SystemLoginBg:     get("SystemLoginBg", "systemLoginBg"),
		SystemBg:          get("SystemBg", "systemBg"),
	}
}

// oemMapForAPI 将共享 OEMLicense 结构转换为前端约定的 camelCase 响应字段。
func oemMapForAPI(oem shared.OEMLicense) map[string]interface{} {
	return map[string]interface{}{
		"authSecretContent": oem.AuthSecretContent,
		"authSecretKey":     oem.AuthSecretKey,
		"authCode":          oem.AuthCode,
		"systemName":        oem.SystemName,
		"systemUrl":         oem.SystemUrl,
		"systemDynamicUrl":  oem.SystemDynamicUrl,
		"systemAPPName":     oem.SystemAPPName,
		"systemCompany":     oem.SystemCompany,
		"copyright":         oem.Copyright,
		"systemLogo":        oem.SystemLogo,
		"systemLoginBg":     oem.SystemLoginBg,
		"systemBg":          oem.SystemBg,
	}
}
