package realdata

import (
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// buildProjectRealDataBatchUpdate 按项目作用域批量更新实时数据值。
func buildProjectRealDataBatchUpdate(projectUUID string, values map[string]string, now time.Time) error {
	db := models.EnsureDB()
	if db == nil || len(values) == 0 {
		return nil
	}
	for uuid, batchValue := range values {
		if err := db.Exec("UPDATE device_real_data SET value = ?, updated_at = ? WHERE uuid = ? AND project_uuid = ?", batchValue, now, uuid, projectUUID).Error; err != nil {
			return err
		}
	}
	return nil
}

// collectLegacyRealDataSnapshot 收集旧版实时数据全量快照。
func collectLegacyRealDataSnapshot() map[string]common.PointValue {
	return common.RealDataSnapshot()
}

// collectPendingRealDataSnapshot 收集待落库的实时数据快照。
func collectPendingRealDataSnapshot() map[string]common.PointValue {
	return common.RealDataForDelivery(0)
}
