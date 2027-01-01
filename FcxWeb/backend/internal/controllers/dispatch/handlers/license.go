package handlers

import (
	"encoding/base64"
	"io"
	"net/http"
	"strings"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/license"
)

// handleLicenseAction 拦截授权相关动作，避免落入通用字符串包含分支。
func handleLicenseAction(currentActionRequest *dispatch.Request) bool {
	switch strings.ToLower(currentActionRequest.Action) {
	case "getphysicalidcheck":
		state := license.State()
		code := -1
		if state.Licensed {
			code = 0
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code":                     code,
			"id":                       state.MachineCode,
			"ProtectedID":              state.MachineCode,
			"IsLicense":                state.IsLicense,
			"IsOEM":                    state.IsOEM,
			"IsBatch":                  state.IsBatch,
			"IsAuthLimit":              state.IsAuthLimit,
			"IsAuthTimeLimit":          state.IsAuthTimeLimit,
			"AuthorizationDays":        state.AuthorizationDays,
			"AuthRemainingTimeDays":    state.RemainingDays,
			"AuthRemainingTimeHours":   state.RemainingHours,
			"AuthRemainingTimeMinutes": state.RemainingMinutes,
			"Message":                  state.Message,
		})
		return true
	case "witephysicalid", "writephysicalid":
		authCode := currentActionRequest.Str("authCode", "AuthCode", "license", "code")
		if authCode == "" {
			authCode = extractAuthCodeFromBody(currentActionRequest)
		}
		resultCode, err := license.WriteActiveCode(authCode)
		if resultCode != 0 {
			message := "授权码无效"
			if err != nil {
				message = err.Error()
			}
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
				"code": resultCode, "msg": message,
			})
			return true
		}
		state := license.State()
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 0, "msg": "ok", "id": state.MachineCode, "IsLicense": state.IsLicense,
		})
		return true
	case "getauthlicenseinfo":
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"Code": 0,
			"list": license.AuthLicenseInfoView(),
		})
		return true
	case "authupload":
		handleAuthUpload(currentActionRequest)
		return true
	}
	return false
}

func extractAuthCodeFromBody(req *dispatch.Request) string {
	body := req.Controller.Ctx.Input.RequestBody
	if len(body) == 0 {
		return ""
	}
	trimmed := strings.TrimSpace(string(body))
	trimmed = strings.Trim(trimmed, `"`)
	return trimmed
}

func handleAuthUpload(req *dispatch.Request) {
	if req.Controller.Ctx.Request != nil {
		_ = req.Controller.Ctx.Request.ParseMultipartForm(8 << 20)
	}
	var data []byte
	var filename string
	for _, field := range []string{"file", "upload", "license", "lic"} {
		file, header, err := req.Controller.GetFile(field)
		if err == nil && file != nil {
			defer file.Close()
			raw, readErr := io.ReadAll(io.LimitReader(file, 4<<20))
			if readErr != nil {
				dispatch.RespondJSON(req.Controller, http.StatusOK, map[string]interface{}{
					"Code": -2, "Oem": false, "msg": "读取上传文件失败: " + readErr.Error(),
				})
				return
			}
			data = raw
			if header != nil {
				filename = header.Filename
			}
			break
		}
	}
	if len(data) == 0 {
		for _, key := range []string{"license", "lic", "file", "content", "data"} {
			if raw := strings.TrimSpace(req.Str(key)); raw != "" {
				if strings.HasPrefix(raw, "data:") {
					if idx := strings.Index(raw, "base64,"); idx >= 0 {
						if decoded, err := base64.StdEncoding.DecodeString(raw[idx+len("base64,"):]); err == nil {
							raw = string(decoded)
						}
					}
				}
				data = []byte(raw)
				break
			}
		}
	}
	if len(data) == 0 {
		dispatch.RespondJSON(req.Controller, http.StatusOK, map[string]interface{}{
			"Code": -2, "Oem": false, "msg": "缺少上传文件字段 file",
		})
		return
	}
	oem, resultCode, err := license.SaveOEMLicense(data)
	if resultCode != 0 {
		message := "授权文件无效"
		if err != nil {
			message = err.Error()
		}
		dispatch.RespondJSON(req.Controller, http.StatusOK, map[string]interface{}{
			"Code": resultCode, "Oem": false, "msg": message,
		})
		return
	}
	dispatch.RespondJSON(req.Controller, http.StatusOK, map[string]interface{}{
		"Code": 0, "Oem": true, "SystemName": oem.SystemName, "file": filename, "msg": "ok",
	})
}
