package handlers

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"time"

	"fcxweb/backend/internal/config"
	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

func sanitizeUser(databaseRow map[string]interface{}) map[string]interface{} {
	return service.SanitizeUser(databaseRow)
}

func handleUser(currentActionRequest *dispatch.Request) bool {
	db := currentActionRequest.DB()
	cl := currentActionRequest.Claims()
	switch currentActionRequest.Action {
	case "GetUserInfo":
		if db == nil || cl == nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		var user models.User
		if err := db.Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).FirstOne(&user).Error; err != nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 404, "msg": "用户不存在"})
			return true
		}
		userInfo := map[string]interface{}{
			"ID": user.ID, "CreatedAt": user.CreatedAt, "UpdatedAt": user.UpdatedAt, "DeletedAt": nil,
			"Username": user.Username, "name": user.Name, "avatar": user.Avatar, "phone": user.Phone,
			"email": user.Email, "job": user.Job, "role": user.Role, "profile": user.Profile, "uuid": user.Uuid,
			"device_bind_enabled": user.DeviceBindEnabled,
		}
		// 原契约：{"code":200,"info":{...}}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 200, "info": userInfo})
		return true
	case "SetUserInfo":
		if db == nil || cl == nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 401, "msg": "未登录"})
			return true
		}
		upd := map[string]interface{}{}
		for _, textContent := range []string{"name", "phone", "email", "avatar", "job", "profile"} {
			if userValue, ok := dispatch.LookupParam(currentActionRequest.Params, textContent); ok {
				upd[textContent] = userValue
			}
		}
		if len(upd) > 0 {
			if err := db.Object(&models.User{}).Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).Modify(upd).Error; err != nil {
				dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "更新失败: " + err.Error()})
				return true
			}
		}
		var currentUser models.User
		_ = db.Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).FirstOne(&currentUser).Error
		expireMinutes := 720
		if numberValue := config.AppInt("tokenexpirestime", 720); numberValue > 0 {
			expireMinutes = numberValue
		}
		token, err := middleware.SetToken(currentUser.Username, currentUser.Uuid, currentUser.Role, cl.ProjectUUID, cl.Admin)
		if err != nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": -1, "msg": "令牌签发失败"})
			return true
		}
		userObj := map[string]interface{}{
			"Job": "", "ProjectUUID": cl.ProjectUUID, "Role": currentUser.Role, "Username": currentUser.Username,
			"Uuid": currentUser.Uuid, "avatar": currentUser.Avatar, "name": currentUser.Name,
		}
		// 原契约：{"code":200,"expireAt":..,"token":"..","user":{...}}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 200, "expireAt": time.Now().Add(time.Duration(expireMinutes) * time.Minute).Unix(),
			"token": token, "user": userObj,
		})
		return true
	case "SetUserPassword":
		if db == nil || cl == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "未登录")
			return true
		}
		oldPw := currentActionRequest.Str("oldPassword", "old_password", "oldPwd", "OldPassword")
		newPw := currentActionRequest.Str("newPassword", "new_password", "password", "Password", "NewPassword")
		if newPw == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "新密码不能为空")
			return true
		}
		if oldPw != "" {
			if _, err := service.CheckPassword(cl.Username, oldPw); err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, "原密码错误")
				return true
			}
		}
		hashed, err := service.ScryptPw(newPw)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "密码加密失败")
			return true
		}
		if err := db.Object(&models.User{}).Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).Change("password", hashed).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "密码修改失败: "+err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": true})
		return true
	case "SystemUserList":
		listTable(currentActionRequest, "user", nil)
		return true
	case "SystemDisplayUserList":
		listTable(currentActionRequest, "project_user", nil)
		return true
	case "SystemUserAdd":
		userRow := sanitizeRow(currentActionRequest, "user", currentActionRequest.Params, true)
		pw := currentActionRequest.Str("password", "Password", "PWD")
		if pw == "" {
			pw = "123456"
		}
		hashed, _ := service.ScryptPw(pw)
		if _, has := userRow["password"]; !has || userRow["password"] == "" {
			userRow["password"] = hashed
		}
		if _, has := userRow["username"]; !has || userRow["username"] == "" {
			userRow["username"] = currentActionRequest.Str("Username", "login_name", "name")
		}
		if userRow["username"] == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "用户名不能为空")
			return true
		}
		if _, has := userRow["role"]; !has || userRow["role"] == "" {
			userRow["role"] = currentActionRequest.Str("role", "Role")
		}
		if _, has := userRow["uuid"]; !has || userRow["uuid"] == "" {
			userRow["uuid"] = newUUID()
		}
		if err := db.From("user").Insert(userRow).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "新增用户失败: "+err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, sanitizeUser(userRow))
		return true
	case "SystemUserDel":
		deleteTable(currentActionRequest, "user")
		return true
	case "SystemUserDeviceBinding":
		uuid := currentActionRequest.Str("uuid", "user_uuid", "userUuid")
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少用户标识")
			return true
		}
		upd := map[string]interface{}{}
		for _, observedTextValue := range []string{"device_bind_enabled", "device_cert_fingerprint", "device_cert_serial"} {
			if currentUserValue, ok := dispatch.LookupParam(currentActionRequest.Params, observedTextValue); ok {
				upd[observedTextValue] = currentUserValue
			}
		}
		if err := db.From("user").Filter("uuid = ?", uuid).Modify(upd).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "设备绑定更新失败: "+err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, upd)
		return true
	case "UserUnlock":
		_ = os.Remove(filepath.Join("data", "admin_password_reset.lock"))
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"unlocked": true})
		return true
	case "UploadAvatar":
		file, header, err := currentActionRequest.Controller.GetFile("file")
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "未选择文件")
			return true
		}
		defer file.Close()
		dir := filepath.Join("static", "upload", "avatar")
		_ = os.MkdirAll(dir, 0o755)
		userName := fmt.Sprintf("%d_%s", time.Now().Unix(), filepath.Base(header.Filename))
		path := filepath.Join(dir, userName)
		if err := currentActionRequest.Controller.SaveToFile(header.Filename, path); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "保存失败: "+err.Error())
			return true
		}
		url := "/static/upload/avatar/" + userName
		if cl != nil && db != nil {
			_ = db.Object(&models.User{}).Filter("uuid = ? OR username = ?", cl.UUID, cl.Username).Change("avatar", url).Error
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"url": url, "avatar": url})
		return true
	case "GetAccessTokenList":
		listTable(currentActionRequest, "user_api_access_token", nil)
		return true
	case "CreateAccessToken":
		currentUserRow := sanitizeRow(currentActionRequest, "user_api_access_token", currentActionRequest.Params, true)
		if text, _ := currentUserRow["access_token"].(string); text == "" {
			userList := make([]byte, 24)
			_, _ = rand.Read(userList)
			currentUserRow["access_token"] = hex.EncodeToString(userList)
		}
		if cl != nil {
			if observedText, _ := currentUserRow["admin_uuid"].(string); observedText == "" {
				currentUserRow["admin_uuid"] = cl.UUID
			}
		}
		if previousText, _ := currentUserRow["uuid"].(string); previousText == "" {
			currentUserRow["uuid"] = newUUID()
		}
		if err := db.From("user_api_access_token").Insert(currentUserRow).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "创建失败: "+err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, currentUserRow)
		return true
	case "DelAccessToken":
		deleteTable(currentActionRequest, "user_api_access_token")
		return true
	}
	return false
}

func init() {
	dispatch.RegisterFallbackHandler("User", handleUser)
}
