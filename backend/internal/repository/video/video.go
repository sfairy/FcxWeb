// video 域仓储实现（查询实现由 models 迁入）。
package video

import (
	"fcxweb/backend/internal/models"
)

// GetAllVideoList 查询项目下全部视频通道
func GetAllVideoList(projectUuid string) ([]*models.ProjectVideoList, error) {
	var projectVideoListList []*models.ProjectVideoList
	tx := ensureDB().Model(&models.ProjectVideoList{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	err := tx.Find(&projectVideoListList).Error
	return projectVideoListList, err
}

// GetProjectVideoList 按主键查询视频通道
func GetProjectVideoList(recordID uint) (*models.ProjectVideoList, error) {
	var projectVideoList models.ProjectVideoList
	err := ensureDB().Where("id = ?", recordID).First(&projectVideoList).Error
	return &projectVideoList, err
}

// VideoAdd 新增视频通道
func VideoAdd(projectVideoList *models.ProjectVideoList) error {
	return ensureDB().Create(projectVideoList).Error
}

// VideoDel 按主键删除视频通道
func VideoDel(recordID uint) error {
	return ensureDB().Delete(&models.ProjectVideoList{}, recordID).Error
}

// VideoUpdate 更新视频通道
func VideoUpdate(projectVideoList *models.ProjectVideoList) error {
	return ensureDB().Save(projectVideoList).Error
}

// VideoAlarmRecordAdd 新增视频分析告警记录。
func VideoAlarmRecordAdd(record *models.VideoAlarmRecords) error {
	return ensureDB().Create(record).Error
}

// Gb28181AlarmEventAdd 新增国标告警事件记录。
func Gb28181AlarmEventAdd(event *models.Gb28181AlarmEvent) error {
	return ensureDB().Create(event).Error
}
