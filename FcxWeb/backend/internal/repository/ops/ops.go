// ops 域仓储实现（查询实现由 models 迁入）。
package ops

import (
	"crypto/rand"
	"encoding/hex"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/utils/passwordutil"
	"fcxweb/backend/internal/utils/randutil"
	"fmt"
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

// ScryptPw 生成 scrypt 格式口令摘要：$scrypt$N$r$p$盐(hex)$派生密钥(hex)。
// 盐由 crypto/rand 产生（16 字节），因此同一明文每次结果不同，校验必须走 ComparePasswords。
func ScryptPw(password string) (string, error) {
	salt := make([]byte, 16)
	if _, err := rand.Read(salt); err != nil {
		return "", err
	}
	pwKey, err := passwordutil.ScryptRaw([]byte(password), salt, passwordutil.ScryptN, passwordutil.ScryptR, passwordutil.ScryptP, passwordutil.ScryptKeyBytes)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("%s%d%d%d$%s$%s", passwordutil.ScryptPrefix, passwordutil.ScryptN, passwordutil.ScryptR, passwordutil.ScryptP,
		hex.EncodeToString(salt), hex.EncodeToString(pwKey)), nil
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
