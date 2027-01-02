package models

import "time"

// UserSession 对应表 user_sessions：JWT 会话服务端状态（支持注销/改密/禁用即时吊销）。
type UserSession struct {
	ID         uint       `gorm:"primaryKey;column:id;type:integer"`
	Jti        string     `gorm:"column:jti;type:varchar(128);not null;uniqueIndex:idx_user_sessions_jti"`
	UserUuid   string     `gorm:"column:user_uuid;type:varchar(128);not null;index:idx_user_sessions_user_uuid"`
	ExpiresAt  time.Time  `gorm:"column:expires_at;type:datetime;not null;index"`
	RevokedAt  *time.Time `gorm:"column:revoked_at;type:datetime"`
	IP         string     `gorm:"column:ip;type:varchar(128)"`
	UserAgent  string     `gorm:"column:user_agent;type:varchar(500)"`
	LastSeenAt time.Time  `gorm:"column:last_seen_at;type:datetime"`
	CreatedAt  time.Time  `gorm:"column:created_at;type:datetime"`
}

// TableName 返回表名
func (UserSession) TableName() string { return "user_sessions" }

// AuthAuditLog 对应表 auth_audit_logs：登录/锁定/注销/改密/角色与权限/许可证变更审计。
type AuthAuditLog struct {
	ID         uint      `gorm:"primaryKey;column:id;type:integer"`
	ActorUuid  string    `gorm:"column:actor_uuid;type:varchar(128);index"`
	Action     string    `gorm:"column:action;type:varchar(128);not null;index"`
	TargetUuid string    `gorm:"column:target_uuid;type:varchar(128);index"`
	Detail     string    `gorm:"column:detail;type:text"`
	IP         string    `gorm:"column:ip;type:varchar(128)"`
	CreatedAt  time.Time `gorm:"column:created_at;type:datetime;index"`
}

// TableName 返回表名
func (AuthAuditLog) TableName() string { return "auth_audit_logs" }
