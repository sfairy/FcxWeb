// Package repository —— 告警、日志与运行态域。
//
// Task 4 分层骨架：把控制器的 models.<Fn> 调用收敛为按业务域分组的 repository 门面。
// 门面逐符号 1:1 委托 models 包（移动调用点，不复制实现），models 仍是 GORM 实体与
// schema 的唯一归属。分层范式参照 internal/recipe（domain / service / gorm_repository）。
package repository

import (
	"fcxweb/backend/internal/models"
)

// GetCurrentAlarmList 委托 models.GetCurrentAlarmList（签名保持一致）。
func GetCurrentAlarmList(projectUuid string) ([]*models.DevicesAlarmList, error) {
	return models.GetCurrentAlarmList(projectUuid)
}

// RandString 委托 models.RandString（签名保持一致）。
func RandString(count int) string {
	return models.RandString(count)
}

// ScryptPw 委托 models.ScryptPw（签名保持一致）。
func ScryptPw(password string) (string, error) {
	return models.ScryptPw(password)
}

// WriteJournalModel 委托 models.WriteJournalModel（签名保持一致）。
func WriteJournalModel(systemJournal *models.SystemJournal) error {
	return models.WriteJournalModel(systemJournal)
}
