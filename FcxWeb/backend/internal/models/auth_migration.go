package models

import (
	"crypto/sha256"
	"encoding/hex"
	"strings"
	"time"

	"gorm.io/gorm"
)

// EnsureAuthSchema 幂等创建会话/审计/令牌安全字段，迁移旧账号与旧令牌，
// 并在去重后建立大小写归一化唯一索引。
func EnsureAuthSchema(db *gorm.DB) error {
	if db == nil {
		return nil
	}
	// 新表与令牌扩展列。
	if err := db.AutoMigrate(&UserSession{}, &AuthAuditLog{}, &UserApiAccessToken{}); err != nil {
		return err
	}
	// user 表新增认证加固列（老库缺列时逐列 ALTER，避免 AutoMigrate 重建表）。
	userColumns := []struct {
		name string
		ddl  string
	}{
		{"credential_version", "ALTER TABLE `user` ADD COLUMN credential_version integer NOT NULL DEFAULT 1"},
		{"must_change_password", "ALTER TABLE `user` ADD COLUMN must_change_password numeric NOT NULL DEFAULT 0"},
		{"disabled", "ALTER TABLE `user` ADD COLUMN disabled numeric NOT NULL DEFAULT 0"},
		{"failed_login_count", "ALTER TABLE `user` ADD COLUMN failed_login_count integer NOT NULL DEFAULT 0"},
		{"locked_until", "ALTER TABLE `user` ADD COLUMN locked_until datetime"},
		{"last_login_at", "ALTER TABLE `user` ADD COLUMN last_login_at datetime"},
	}
	for _, col := range userColumns {
		if !db.Migrator().HasColumn(&User{}, col.name) {
			_ = db.Exec(col.ddl).Error
		}
	}
	// 存量账号标记为 v1（旧口令格式，首次登录在线迁移）；新写入由服务层显式写 2。
	_ = db.Exec("UPDATE `user` SET credential_version = 1 WHERE credential_version IS NULL OR credential_version = 0").Error

	// 旧明文访问令牌迁移为只存哈希（保留旧令牌可用性，但不再明文落库/回显）。
	migrateLegacyAccessTokens(db)

	// 去重后建立用户名/角色/成员/令牌唯一索引（大小写归一化）。
	dedupeAuthIdentifiers(db)
	indexStatements := []string{
		"CREATE UNIQUE INDEX IF NOT EXISTS idx_user_username_lower_unique ON `user`(LOWER(username)) WHERE deleted_at IS NULL",
		"CREATE UNIQUE INDEX IF NOT EXISTS idx_roles_role_id_lower_unique ON roles_list(LOWER(role_id)) WHERE deleted_at IS NULL",
		"CREATE UNIQUE INDEX IF NOT EXISTS idx_project_user_uuid_unique ON project_user(uuid) WHERE uuid IS NOT NULL AND uuid <> '' AND deleted_at IS NULL",
		"CREATE UNIQUE INDEX IF NOT EXISTS idx_user_api_token_hash_unique ON user_api_access_token(token_hash) WHERE token_hash IS NOT NULL AND token_hash <> '' AND deleted_at IS NULL",
	}
	for _, stmt := range indexStatements {
		_ = db.Exec(stmt).Error
	}
	// 清理过期会话（失败不阻断启动）。
	_ = db.Where("expires_at < ?", time.Now().Add(-24*time.Hour)).Delete(&UserSession{}).Error
	return nil
}

func migrateLegacyAccessTokens(db *gorm.DB) {
	type legacyToken struct {
		ID          uint
		AccessToken string
		TokenHash   string
	}
	var rows []legacyToken
	if err := db.Table("user_api_access_token").
		Select("id, access_token, token_hash").
		Where("(access_token IS NOT NULL AND access_token <> '') OR (token_hash IS NOT NULL AND token_hash <> '')").
		Find(&rows).Error; err != nil {
		return
	}
	for _, row := range rows {
		plain := strings.TrimSpace(row.AccessToken)
		hash := strings.TrimSpace(row.TokenHash)
		if plain != "" {
			sum := sha256.Sum256([]byte(plain))
			hash = hex.EncodeToString(sum[:])
		}
		updates := map[string]interface{}{}
		if hash != "" {
			updates["token_hash"] = hash
		}
		if plain != "" {
			updates["access_token"] = ""
		}
		if len(updates) > 0 {
			_ = db.Table("user_api_access_token").Where("id = ?", row.ID).Updates(updates).Error
		}
	}
}

func dedupeAuthIdentifiers(db *gorm.DB) {
	// 用户名大小写归一化去重：保留最小 id，其余追加 _dup<id>。
	_ = db.Exec(`UPDATE "user" SET username = username || '_dup' || id
		WHERE deleted_at IS NULL AND id NOT IN (
			SELECT MIN(id) FROM "user" WHERE deleted_at IS NULL GROUP BY LOWER(username)
		) AND EXISTS (
			SELECT 1 FROM "user" u2 WHERE u2.deleted_at IS NULL AND LOWER(u2.username) = LOWER("user".username) AND u2.id < "user".id
		)`).Error
	_ = db.Exec(`UPDATE roles_list SET role_id = role_id || '_dup' || id
		WHERE deleted_at IS NULL AND id NOT IN (
			SELECT MIN(id) FROM roles_list WHERE deleted_at IS NULL GROUP BY LOWER(role_id)
		) AND EXISTS (
			SELECT 1 FROM roles_list r2 WHERE r2.deleted_at IS NULL AND LOWER(r2.role_id) = LOWER(roles_list.role_id) AND r2.id < roles_list.id
		)`).Error
	_ = db.Exec(`UPDATE project_user SET uuid = uuid || '_dup' || id
		WHERE deleted_at IS NULL AND uuid <> '' AND id NOT IN (
			SELECT MIN(id) FROM project_user WHERE deleted_at IS NULL AND uuid <> '' GROUP BY uuid
		)`).Error
}
