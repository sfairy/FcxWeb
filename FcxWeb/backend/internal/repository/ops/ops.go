// ops 域仓储实现（查询实现由 models 迁入）。
package ops

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/utils/passwordutil"
	"fcxweb/backend/internal/utils/randutil"
)

// GetCurrentAlarmList 查询当前未解除的报警列表
func GetCurrentAlarmList(projectUuid string) ([]*models.DevicesAlarmList, error) {
	var devicesAlarmListList []*models.DevicesAlarmList
	tx := ensureDB().Model(&models.DevicesAlarmList{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	err := tx.Find(&devicesAlarmListList).Error
	return devicesAlarmListList, err
}

// RandString 生成指定长度的随机小写字母数字串（用于生成 uuid 等）
func RandString(count int) string {
	return randutil.RandString(count)
}

// ScryptPw 生成真实 scrypt v2 PHC 格式口令摘要（随机盐）。
func ScryptPw(password string) (string, error) {
	return passwordutil.HashPassword(password)
}

// WriteJournalModel 写入一条系统日志
func WriteJournalModel(systemJournal *models.SystemJournal) error {
	return ensureDB().Create(systemJournal).Error
}

// UpdateRepairStatus 按维修单 uuid 更新工单关联维修单状态。
func UpdateRepairStatus(uuid, status string) error {
	return ensureDB().Model(&models.MaintenanceRepairRequest{}).
		Where("uuid = ?", uuid).Update("status", status).Error
}
