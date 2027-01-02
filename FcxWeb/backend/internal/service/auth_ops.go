package service

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"strings"
	"time"

	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/utils/passwordutil"
)

// ChangePassword 用户修改自己的密码：校验旧密码与策略，更新为 v2 并吊销全部会话。
func ChangePassword(userUUID, oldPassword, newPassword, ip string) error {
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	if err := passwordutil.ValidatePasswordPolicy(newPassword); err != nil {
		return ErrWeakPassword
	}
	if oldPassword == newPassword {
		return ErrSamePassword
	}
	var user models.User
	if err := db.Where("uuid = ?", userUUID).First(&user).Error; err != nil {
		return ErrTargetNotFound
	}
	ok := passwordutil.ComparePasswords(user.Password, oldPassword)
	if !ok && (!passwordutil.IsV2Hash(user.Password) || user.CredentialVersion < 2) {
		ok = passwordutil.VerifyLegacyPassword(user.Password, oldPassword)
	}
	if !ok {
		WriteAuthAudit(user.Uuid, "auth.change_password.failed", user.Uuid, "reason=old_password", ip)
		return ErrOldPasswordWrong
	}
	hash, err := passwordutil.HashPassword(newPassword)
	if err != nil {
		return err
	}
	if err := db.Model(&models.User{}).Where("id = ?", user.ID).Updates(map[string]interface{}{
		"password":             hash,
		"credential_version":   2,
		"must_change_password": false,
		"failed_login_count":   0,
		"locked_until":         nil,
	}).Error; err != nil {
		return err
	}
	_ = RevokeUserSessions(user.Uuid, "password_changed", ip)
	WriteAuthAudit(user.Uuid, "auth.change_password", user.Uuid, "", ip)
	return nil
}

// AdminResetPassword 管理员重置指定用户口令：写 v2 哈希、要求下次登录改密、吊销全部会话。
func AdminResetPassword(actorUUID, targetUUID, newPassword, ip string) error {
	if err := passwordutil.ValidatePasswordPolicy(newPassword); err != nil {
		return ErrWeakPassword
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	var target models.User
	if err := db.Where("uuid = ? OR username = ?", targetUUID, targetUUID).First(&target).Error; err != nil {
		return ErrTargetNotFound
	}
	hash, err := passwordutil.HashPassword(newPassword)
	if err != nil {
		return err
	}
	if err := db.Model(&models.User{}).Where("id = ?", target.ID).Updates(map[string]interface{}{
		"password":             hash,
		"credential_version":   2,
		"must_change_password": true,
		"failed_login_count":   0,
		"locked_until":         nil,
	}).Error; err != nil {
		return err
	}
	_ = RevokeUserSessions(target.Uuid, "admin_reset_password", ip)
	WriteAuthAudit(actorUUID, "auth.admin_reset_password", target.Uuid, "sessions_revoked=true", ip)
	return nil
}

// UnlockUser 管理员解除账号登录失败计数与锁定时间。
func UnlockUser(actorUUID, targetUUID, ip string) error {
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	var target models.User
	if err := db.Where("uuid = ? OR username = ?", targetUUID, targetUUID).First(&target).Error; err != nil {
		return ErrTargetNotFound
	}
	if err := db.Model(&models.User{}).Where("id = ?", target.ID).Updates(map[string]interface{}{
		"failed_login_count": 0,
		"locked_until":       nil,
	}).Error; err != nil {
		return err
	}
	loginAttemptMu.Lock()
	loginAttempts = map[string][]time.Time{}
	loginAttemptMu.Unlock()
	WriteAuthAudit(actorUUID, "auth.unlock", target.Uuid, "failed_login_count_reset", ip)
	return nil
}

// RefreshClaimsUser 加载当前用户的最新资料。
func RefreshClaimsUser(claims *middleware.MyClaims) (*models.User, error) {
	if claims == nil {
		return nil, ErrTargetNotFound
	}
	db := models.EnsureDB()
	var user models.User
	if err := db.Where("uuid = ?", claims.UUID).First(&user).Error; err != nil {
		return nil, ErrTargetNotFound
	}
	return &user, nil
}

// CreateAccessTokenResult 令牌创建结果（raw token 仅此一次返回）。
type CreateAccessTokenResult struct {
	Record    map[string]interface{} `json:"record"`
	TempToken string                 `json:"token"`
}

// CreateAccessToken 为当前用户（或管理员指定的用户）创建 API 访问令牌。
func CreateAccessToken(claims *middleware.MyClaims, name, scopes string, expiresAt *time.Time, targetOwnerUUID string) (*CreateAccessTokenResult, error) {
	if claims == nil {
		return nil, ErrForbidden
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	ownerUUID := strings.TrimSpace(claims.UUID)
	if strings.TrimSpace(targetOwnerUUID) != "" && strings.TrimSpace(targetOwnerUUID) != ownerUUID {
		if !claims.Admin {
			return nil, ErrForbidden
		}
		var owner models.User
		if err := db.Where("uuid = ?", targetOwnerUUID).First(&owner).Error; err != nil {
			return nil, ErrTargetNotFound
		}
		ownerUUID = owner.Uuid
	}
	name = strings.TrimSpace(name)
	if name == "" {
		name = "API Token"
	}
	if len(name) > 100 {
		name = name[:100]
	}
	scopes = strings.TrimSpace(scopes)
	if scopes == "" {
		scopes = "device:push"
	}
	if len(scopes) > 500 {
		return nil, errors.New("作用域过长")
	}
	rawBytes := make([]byte, 32)
	if _, err := rand.Read(rawBytes); err != nil {
		return nil, err
	}
	rawToken := "fcx_" + hex.EncodeToString(rawBytes)
	now := time.Now()
	record := &models.UserApiAccessToken{
		Uuid:        newUUIDString(),
		TokenHash:   middleware.HashAPIToken(rawToken),
		AccessToken: "",
		Name:        name,
		Scopes:      scopes,
		ExpiresAt:   expiresAt,
		AdminUuid:   ownerUUID,
		CreatedAt:   now,
		UpdatedAt:   now,
	}
	if err := db.Create(record).Error; err != nil {
		return nil, err
	}
	WriteAuthAudit(claims.UUID, "access_token.create", ownerUUID, "uuid="+record.Uuid+" scopes="+scopes, "")
	return &CreateAccessTokenResult{
		Record:    accessTokenView(record),
		TempToken: rawToken,
	}, nil
}

// ListAccessTokens 按当前用户归属列出令牌元数据（管理员可查看全部），绝不返回明文或哈希。
func ListAccessTokens(claims *middleware.MyClaims) ([]map[string]interface{}, error) {
	if claims == nil {
		return nil, ErrForbidden
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	var records []models.UserApiAccessToken
	query := db.Where("deleted_at IS NULL")
	if !claims.Admin {
		query = query.Where("admin_uuid = ?", claims.UUID)
	}
	if err := query.Order("id DESC").Find(&records).Error; err != nil {
		return nil, err
	}
	out := make([]map[string]interface{}, 0, len(records))
	for i := range records {
		out = append(out, accessTokenView(&records[i]))
	}
	return out, nil
}

func accessTokenView(record *models.UserApiAccessToken) map[string]interface{} {
	return map[string]interface{}{
		"id":           record.ID,
		"ID":           record.ID,
		"uuid":         record.Uuid,
		"name":         record.Name,
		"scopes":       record.Scopes,
		"admin_uuid":   record.AdminUuid,
		"owner_uuid":   record.AdminUuid,
		"expires_at":   record.ExpiresAt,
		"revoked_at":   record.RevokedAt,
		"last_used_at": record.LastUsedAt,
		"created_at":   record.CreatedAt,
		"updated_at":   record.UpdatedAt,
	}
}

// DeleteAccessToken 删除/吊销访问令牌：非管理员只能删除自己的令牌。
func DeleteAccessToken(claims *middleware.MyClaims, idOrUUID string) error {
	if claims == nil {
		return ErrForbidden
	}
	db := models.EnsureDB()
	if db == nil {
		return errors.New("数据库未初始化")
	}
	idOrUUID = strings.TrimSpace(idOrUUID)
	if idOrUUID == "" {
		return errors.New("缺少令牌标识")
	}
	query := db.Where("deleted_at IS NULL")
	if !claims.Admin {
		query = query.Where("admin_uuid = ?", claims.UUID)
	}
	var record models.UserApiAccessToken
	if err := query.Where("uuid = ?", idOrUUID).First(&record).Error; err != nil {
		query2 := db.Where("deleted_at IS NULL")
		if !claims.Admin {
			query2 = query2.Where("admin_uuid = ?", claims.UUID)
		}
		if err2 := query2.Where("id = ?", idOrUUID).First(&record).Error; err2 != nil {
			return ErrTargetNotFound
		}
	}
	now := time.Now()
	if err := db.Model(&record).Updates(map[string]interface{}{"revoked_at": &now, "deleted_at": &now}).Error; err != nil {
		return err
	}
	WriteAuthAudit(claims.UUID, "access_token.delete", record.AdminUuid, "uuid="+record.Uuid, "")
	return nil
}

func newUUIDString() string {
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		return hex.EncodeToString([]byte(time.Now().Format("20060102150405")))
	}
	buf[6] = (buf[6] & 0x0f) | 0x40
	buf[8] = (buf[8] & 0x3f) | 0x80
	return hex.EncodeToString(buf)
}
