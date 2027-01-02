package handlers

import (
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"gorm.io/gorm"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
	"fcxweb/backend/internal/utils/passwordutil"
)

func sanitizeUser(databaseRow map[string]interface{}) map[string]interface{} {
	return service.SanitizeUser(databaseRow)
}

func userView(user *models.User) map[string]interface{} {
	return map[string]interface{}{
		"id": user.ID, "ID": user.ID,
		"uuid": user.Uuid, "Uuid": user.Uuid,
		"username": user.Username, "Username": user.Username,
		"name": user.Name, "phone": user.Phone, "email": user.Email, "avatar": user.Avatar,
		"job": user.Job, "profile": user.Profile, "role": user.Role, "Role": user.Role,
		"device_bind_enabled": user.DeviceBindEnabled,
		"disabled":            user.Disabled, "must_change_password": user.MustChangePassword,
		"credential_version": user.CredentialVersion,
		"failed_login_count": user.FailedLoginCount, "locked_until": user.LockedUntil,
		"last_login_at": user.LastLoginAt, "created_at": user.CreatedAt, "updated_at": user.UpdatedAt,
	}
}

func handleUser(currentActionRequest *dispatch.Request) bool {
	db := models.EnsureDB()
	cl := currentActionRequest.Claims()
	if cl == nil {
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusUnauthorized, map[string]interface{}{"code": 401, "msg": "未登录或会话已失效"})
		return true
	}
	switch currentActionRequest.Action {
	case "GetUserInfo":
		var user models.User
		if db == nil || db.Where("uuid = ?", cl.UUID).First(&user).Error != nil {
			dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 404, "msg": "用户不存在"})
			return true
		}
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 200, "info": userView(&user)})
		return true
	case "SetUserInfo":
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return true
		}
		upd := map[string]interface{}{}
		for _, textContent := range []string{"name", "phone", "email", "avatar", "job", "profile"} {
			if userValue, ok := dispatch.LookupParam(currentActionRequest.Params, textContent); ok {
				if text, ok := userValue.(string); ok && len(text) <= 1000 {
					upd[textContent] = text
				}
			}
		}
		if len(upd) > 0 {
			upd["updated_at"] = time.Now()
			if err := db.Model(&models.User{}).Where("uuid = ?", cl.UUID).Updates(upd).Error; err != nil {
				dispatch.RespondErr(currentActionRequest.Controller, "更新失败")
				return true
			}
		}
		var currentUser models.User
		_ = db.Where("uuid = ?", cl.UUID).First(&currentUser).Error
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{
			"code": 200, "msg": "ok", "user": userView(&currentUser),
		})
		return true
	case "SetUserPassword":
		oldPw := currentActionRequest.Str("oldPassword", "old_password", "oldPwd", "OldPassword", "oldpwd")
		newPw := currentActionRequest.Str("newPassword", "new_password", "password", "Password", "NewPassword")
		if oldPw == "" || newPw == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "原密码和新密码不能为空")
			return true
		}
		if err := service.ChangePassword(cl.UUID, oldPw, newPw, ""); err != nil {
			switch {
			case errors.Is(err, service.ErrWeakPassword):
				dispatch.RespondErr(currentActionRequest.Controller, passwordutil.ErrWeakPassword.Error())
			case errors.Is(err, service.ErrOldPasswordWrong):
				dispatch.RespondErr(currentActionRequest.Controller, "原密码错误")
			case errors.Is(err, service.ErrSamePassword):
				dispatch.RespondErr(currentActionRequest.Controller, "新密码不能与原密码相同")
			default:
				dispatch.RespondErr(currentActionRequest.Controller, "密码修改失败")
			}
			return true
		}
		middleware.ClearSessionCookie(currentActionRequest.Controller.Ctx)
		middleware.RotateXSRFCookie(currentActionRequest.Controller.Ctx)
		dispatch.RespondJSON(currentActionRequest.Controller, http.StatusOK, map[string]interface{}{"code": 200, "msg": "密码已修改，请重新登录", "updated": true, "relogin": true})
		return true
	case "SystemUserList", "SystemDisplayUserList":
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return true
		}
		listQuery := currentActionRequest.ListQuery()
		if currentActionRequest.Action == "SystemUserList" {
			q := db.Model(&models.User{})
			var total int64
			q.Count(&total)
			var users []models.User
			q.Order("id ASC").Offset((listQuery.Page - 1) * listQuery.PageSize).Limit(listQuery.PageSize).Find(&users)
			items := make([]map[string]interface{}, 0, len(users))
			for i := range users {
				items = append(items, userView(&users[i]))
			}
			dispatch.RespondJSON(currentActionRequest.Controller, 200, map[string]interface{}{
				"code": 1000, "msg": "ok", "total": total,
				"data": map[string]interface{}{"items": items, "list": items, "rows": items, "total": total, "page": listQuery.Page, "page_size": listQuery.PageSize},
			})
			return true
		}
		q := db.Model(&models.ProjectUser{})
		if project := strings.TrimSpace(currentActionRequest.ProjectUUID()); project != "" {
			q = q.Where("project_uuid = ?", project)
		}
		var total int64
		q.Count(&total)
		var members []models.ProjectUser
		q.Order("id ASC").Offset((listQuery.Page - 1) * listQuery.PageSize).Limit(listQuery.PageSize).Find(&members)
		items := make([]map[string]interface{}, 0, len(members))
		for i := range members {
			m := members[i]
			items = append(items, map[string]interface{}{
				"id": m.ID, "uuid": m.Uuid, "username": m.Username, "name": m.Name,
				"phone": m.Phone, "email": m.Email, "avatar": m.Avatar, "job": m.Job,
				"profile": m.Profile, "role": m.Role, "project_uuid": m.ProjectUuid,
				"admin_uuid": m.AdminUuid, "device_bind_enabled": m.DeviceBindEnabled,
				"created_at": m.CreatedAt, "updated_at": m.UpdatedAt,
			})
		}
		dispatch.RespondJSON(currentActionRequest.Controller, 200, map[string]interface{}{
			"code": 1000, "msg": "ok", "total": total,
			"data": map[string]interface{}{"items": items, "list": items, "rows": items, "total": total, "page": listQuery.Page, "page_size": listQuery.PageSize},
		})
		return true
	case "SystemUserAdd":
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return true
		}
		username := strings.TrimSpace(currentActionRequest.Str("username", "Username", "login_name"))
		if username == "" || len(username) > 100 {
			dispatch.RespondErr(currentActionRequest.Controller, "用户名不能为空且长度不超过 100")
			return true
		}
		pw := currentActionRequest.Str("password", "Password", "PWD")
		if pw == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "必须显式提供密码")
			return true
		}
		if err := passwordutil.ValidatePasswordPolicy(pw); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, passwordutil.ErrWeakPassword.Error())
			return true
		}
		var count int64
		db.Model(&models.User{}).Where("LOWER(username) = LOWER(?)", username).Count(&count)
		if count > 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "用户名已存在")
			return true
		}
		roleName := strings.TrimSpace(currentActionRequest.Str("role", "Role"))
		var role models.RolesList
		if roleName == "" || db.Where("(LOWER(role_id) = LOWER(?) OR LOWER(role_name) = LOWER(?))", roleName, roleName).First(&role).Error != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "角色不存在")
			return true
		}
		hash, err := passwordutil.HashPassword(pw)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "密码加密失败")
			return true
		}
		now := time.Now()
		user := models.User{
			Username: username, Password: hash, Name: currentActionRequest.Str("name", "Name"),
			Phone: currentActionRequest.Str("phone", "Phone"), Email: currentActionRequest.Str("email", "Email"),
			Job: currentActionRequest.Str("job", "Job"), Avatar: currentActionRequest.Str("avatar", "Avatar"),
			Role: role.RoleId, Uuid: newUUID(), CredentialVersion: 2,
			MustChangePassword: currentActionRequest.IntVal(0, "must_change_password", "mustChangePassword") == 1,
			CreatedAt:          now, UpdatedAt: now,
		}
		if err := db.Create(&user).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "新增用户失败")
			return true
		}
		service.WriteAuthAudit(cl.UUID, "user.create", user.Uuid, "username="+user.Username, "")
		dispatch.RespondOK(currentActionRequest.Controller, userView(&user))
		return true
	case "SystemUserDel":
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return true
		}
		rawIDs := []string{currentActionRequest.Str("uuid", "Uuid", "id", "ID")}
		if list, ok := dispatch.LookupParam(currentActionRequest.Params, "uuids"); ok {
			rawIDs = strings.Split(strings.TrimSpace(toString(list)), ",")
		}
		deleted := int64(0)
		for _, raw := range rawIDs {
			raw = strings.TrimSpace(raw)
			if raw == "" {
				continue
			}
			var target models.User
			q := db.Where("uuid = ?", raw)
			if _, err := time.Parse("2006-01-02", raw); err != nil {
				q = q.Where("uuid = ?", raw)
			}
			if err := q.First(&target).Error; err != nil {
				if err2 := db.Where("id = ?", raw).First(&target).Error; err2 != nil {
					continue
				}
			}
			if target.Uuid == cl.UUID || strings.EqualFold(target.Username, cl.Username) {
				dispatch.RespondErr(currentActionRequest.Controller, "不能删除当前登录用户")
				return true
			}
			if strings.EqualFold(target.Role, "admin") || strings.EqualFold(target.Role, "Admin") {
				var admins int64
				db.Model(&models.User{}).Where("(LOWER(role) = 'admin') AND disabled = 0").Count(&admins)
				if admins <= 1 {
					dispatch.RespondErr(currentActionRequest.Controller, "不能删除最后一个管理员")
					return true
				}
			}
			now := time.Now()
			tx := db.Model(&models.User{}).Where("id = ?", target.ID).Updates(map[string]interface{}{"deleted_at": &now})
			if tx.Error == nil {
				deleted += tx.RowsAffected
				_ = service.RevokeUserSessions(target.Uuid, "user_deleted", "")
				service.WriteAuthAudit(cl.UUID, "user.delete", target.Uuid, "", "")
			}
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": deleted})
		return true
	case "SystemUserDeviceBinding":
		if db == nil {
			dispatch.RespondErr(currentActionRequest.Controller, "数据库未初始化")
			return true
		}
		uuid := currentActionRequest.Str("uuid", "user_uuid", "userUuid")
		if uuid == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少用户标识")
			return true
		}
		upd := map[string]interface{}{}
		for _, field := range []string{"device_bind_enabled", "device_cert_fingerprint", "device_cert_serial"} {
			if v, ok := dispatch.LookupParam(currentActionRequest.Params, field); ok {
				if field == "device_bind_enabled" {
					upd[field] = service.Bool(v)
				} else if text, ok := v.(string); ok && len(text) <= 255 {
					upd[field] = text
				}
			}
		}
		if len(upd) == 0 {
			dispatch.RespondErr(currentActionRequest.Controller, "无有效更新字段")
			return true
		}
		if err := db.Model(&models.User{}).Where("uuid = ?", uuid).Updates(upd).Error; err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "设备绑定更新失败")
			return true
		}
		service.WriteAuthAudit(cl.UUID, "user.device_binding", uuid, "", "")
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"updated": true})
		return true
	case "AdminResetPassword":
		target := currentActionRequest.Str("uuid", "user_uuid", "userUuid", "username", "Username")
		if target == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少用户标识")
			return true
		}
		newPw := currentActionRequest.Str("newPassword", "new_password", "password", "Password")
		if newPw == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "必须提供新密码")
			return true
		}
		if err := service.AdminResetPassword(cl.UUID, target, newPw, ""); err != nil {
			switch {
			case errors.Is(err, service.ErrWeakPassword):
				dispatch.RespondErr(currentActionRequest.Controller, passwordutil.ErrWeakPassword.Error())
			case errors.Is(err, service.ErrTargetNotFound):
				dispatch.RespondErr(currentActionRequest.Controller, "目标用户不存在")
			default:
				dispatch.RespondErr(currentActionRequest.Controller, "重置密码失败")
			}
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"reset": true, "mustChangePassword": true})
		return true
	case "UserUnlock":
		target := currentActionRequest.Str("uuid", "user_uuid", "username", "Username")
		if target == "" {
			dispatch.RespondErr(currentActionRequest.Controller, "缺少用户标识")
			return true
		}
		if err := service.UnlockUser(cl.UUID, target, ""); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"unlocked": true})
		return true
	case "UploadAvatar":
		file, header, err := currentActionRequest.Controller.GetFile("file")
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "未选择文件")
			return true
		}
		defer file.Close()
		if header.Size <= 0 || header.Size > 2<<20 {
			dispatch.RespondErr(currentActionRequest.Controller, "头像大小需在 2MB 以内")
			return true
		}
		data, err := io.ReadAll(io.LimitReader(file, 2<<20+1))
		if err != nil || len(data) == 0 || len(data) > 2<<20 {
			dispatch.RespondErr(currentActionRequest.Controller, "头像读取失败")
			return true
		}
		contentType := http.DetectContentType(data)
		ext := ""
		switch contentType {
		case "image/jpeg":
			ext = ".jpg"
		case "image/png":
			ext = ".png"
		case "image/gif":
			ext = ".gif"
		case "image/webp":
			ext = ".webp"
		default:
			dispatch.RespondErr(currentActionRequest.Controller, "仅支持 jpg/png/gif/webp 图片")
			return true
		}
		filename := newUUID() + ext
		dir := filepath.Join("static", "upload", "avatar")
		if err := os.MkdirAll(dir, 0o755); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "保存失败")
			return true
		}
		if err := os.WriteFile(filepath.Join(dir, filename), data, 0o644); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, "保存失败")
			return true
		}
		url := "/static/upload/avatar/" + filename
		if db != nil {
			_ = db.Model(&models.User{}).Where("uuid = ?", cl.UUID).Update("avatar", url).Error
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"url": url, "avatar": url})
		return true
	case "GetAccessTokenList":
		items, err := service.ListAccessTokens(cl)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondJSON(currentActionRequest.Controller, 200, map[string]interface{}{
			"code": 1000, "msg": "ok", "total": len(items),
			"data": map[string]interface{}{"items": items, "list": items, "rows": items, "total": len(items)},
		})
		return true
	case "CreateAccessToken":
		name := currentActionRequest.Str("name", "Name")
		scopes := currentActionRequest.Str("scopes", "Scopes")
		owner := currentActionRequest.Str("admin_uuid", "owner_uuid", "user_uuid")
		var expiresAt *time.Time
		if raw := currentActionRequest.Str("expires_at", "expiresAt"); raw != "" {
			for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
				if t, err := time.Parse(layout, raw); err == nil {
					expiresAt = &t
					break
				}
			}
		}
		result, err := service.CreateAccessToken(cl, name, scopes, expiresAt, owner)
		if err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"token": result.TempToken, "record": result.Record})
		return true
	case "DelAccessToken":
		id := currentActionRequest.Str("uuid", "id", "ID", "token_uuid")
		if err := service.DeleteAccessToken(cl, id); err != nil {
			dispatch.RespondErr(currentActionRequest.Controller, err.Error())
			return true
		}
		dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"deleted": 1})
		return true
	}
	return false
}

func toString(v interface{}) string {
	switch t := v.(type) {
	case string:
		return t
	case []interface{}:
		parts := make([]string, 0, len(t))
		for _, item := range t {
			parts = append(parts, strings.TrimSpace(strings.Trim(fmt.Sprint(item), `"`)))
		}
		return strings.Join(parts, ",")
	default:
		return strings.TrimSpace(strings.Trim(fmt.Sprint(v), `"[]`))
	}
}

func init() {
	dispatch.RegisterFallbackHandler("User", handleUser)
}

var _ = gorm.ErrRecordNotFound
