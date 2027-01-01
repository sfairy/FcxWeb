package controllers

import (
	"encoding/base64"
	"io"
	"net/http"
	"strings"

	shared "fcxweb/license"
)

func oemFromMap(values map[string]interface{}) shared.OEMLicense {
	get := func(keys ...string) string {
		value, ok := lookupCI(values, keys...)
		if !ok {
			return ""
		}
		return strings.TrimSpace(asString(value))
	}
	return shared.OEMLicense{
		AuthSecretContent: get("AuthSecretContent", "authSecretContent"),
		AuthSecretKey:     get("AuthSecretKey", "authSecretKey"),
		AuthCode:          get("AuthCode", "authCode"),
		SystemName:        get("systemName", "SystemName"),
		SystemUrl:         get("systemUrl", "SystemUrl"),
		SystemDynamicUrl:  get("SystemDynamicUrl", "systemDynamicUrl"),
		SystemAPPName:     get("SystemAPPName", "systemAPPName"),
		SystemCompany:     get("systemCompany", "SystemCompany", "company"),
		Copyright:         get("copyright", "Copyright"),
		SystemLogo:        get("SystemLogo", "systemLogo"),
		SystemLoginBg:     get("systemLoginBg", "SystemLoginBg"),
		SystemBg:          get("systemBg", "SystemBg"),
	}
}

// LicenseController 处理 OEM 品牌配置与 license.lic 生成/上传。
type LicenseController struct {
	baseController
}

// GetCompanyLicense 返回当前 OEM 品牌/授权配置（GET/POST 兼容）。
func (c *LicenseController) GetCompanyLicense() {
	if _, ok := c.currentUser(); !ok {
		return
	}
	oem, err := Svc.GetCompanyLicense()
	if err != nil {
		c.writeJSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{
		"code":           0,
		"list":           oem,
		"data":           oem,
		"LicenseFileUrl": "/static/company/license.lic",
	})
}

// SaveCompanyLicense 保存 JSON 形式的 OEM 品牌/授权配置。
func (c *LicenseController) SaveCompanyLicense() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	body, err := c.bodyMap()
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	source := nestedMap(body, "Data", "data", "Oem", "oem", "list")
	if source == nil {
		source = body
	}
	oem := oemFromMap(source)
	if err := Svc.SaveCompanyLicense(user.Uuid, oem); err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": 400, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{"code": 0, "msg": "OEM 品牌配置已保存", "list": oem, "data": oem})
}

// UploadCompanyLicense 接收 multipart 上传或 Base64 JSON 的 license.lic 并保存。
func (c *LicenseController) UploadCompanyLicense() {
	user, ok := c.currentUser()
	if !ok {
		return
	}
	var data []byte
	req := c.Ctx.Request
	if req != nil {
		contentType := strings.ToLower(req.Header.Get("Content-Type"))
		if strings.Contains(contentType, "multipart/form-data") {
			_ = req.ParseMultipartForm(16 << 20)
			for _, field := range []string{"file", "license", "lic", "upload"} {
				file, _, err := req.FormFile(field)
				if err == nil && file != nil {
					raw, readErr := io.ReadAll(io.LimitReader(file, 4<<20))
					_ = file.Close()
					if readErr == nil && len(raw) > 0 {
						data = raw
						break
					}
				}
			}
		}
	}
	if len(data) == 0 {
		raw := strings.TrimSpace(string(c.rawBody()))
		if raw != "" {
			if strings.HasPrefix(raw, "{") {
				body, _ := c.bodyMap()
				source := nestedMap(body, "Data", "data")
				if source == nil {
					source = body
				}
				for _, key := range []string{"content", "Content", "data", "Data", "license", "License", "file", "File"} {
					if value, exists := lookupCI(source, key); exists {
						text := strings.TrimSpace(asString(value))
						if text != "" {
							data = []byte(text)
							break
						}
					}
				}
			} else {
				data = []byte(raw)
			}
		}
	}
	if len(data) == 0 {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": -2, "Code": -2, "Oem": false, "msg": "缺少上传的 license.lic 文件或内容"})
		return
	}
	// 支持 data URL / 纯 Base64 内容。
	textData := strings.TrimSpace(string(data))
	if strings.HasPrefix(textData, "data:") {
		if idx := strings.Index(textData, "base64,"); idx >= 0 {
			if decoded, err := base64.StdEncoding.DecodeString(textData[idx+len("base64,"):]); err == nil {
				data = decoded
			}
		}
	}
	oem, err := Svc.UploadCompanyLicense(user.Uuid, data)
	if err != nil {
		c.writeJSON(http.StatusOK, map[string]interface{}{"code": -2, "Code": -2, "Oem": false, "msg": err.Error()})
		return
	}
	c.writeJSON(http.StatusOK, map[string]interface{}{
		"code": 0,
		"Code": 0,
		"Oem":  true,
		"msg":  "OEM 授权文件已更新",
		"list": oem,
		"data": oem,
	})
}

// StaticLicense 公开提供 /static/company/license.lic。
func (c *LicenseController) StaticLicense() {
	data, _, err := Svc.LicenseFile()
	if err != nil {
		c.writeJSON(http.StatusInternalServerError, map[string]interface{}{"code": 500, "msg": err.Error()})
		return
	}
	c.Ctx.Output.SetStatus(http.StatusOK)
	c.Ctx.Output.Header("Content-Type", "application/octet-stream")
	c.Ctx.Output.Header("Content-Disposition", `inline; filename="license.lic"`)
	c.Ctx.Output.Header("Cache-Control", "no-store")
	_ = c.Ctx.Output.Body(data)
}
