package historydata

import (
	"errors"

	"gorm.io/gorm"

	"fcxweb/backend/internal/protocol/common"
)

// ensurePgHistoryTable 确保 PostgreSQL 历史数据表存在（无连接时返回错误）。
func ensurePgHistoryTable(db *gorm.DB) error {
	if db == nil {
		return errors.New("historydata: 未配置 PostgreSQL 连接")
	}
	if db.Dialector == nil {
		return errors.New("historydata: 数据库方言为空")
	}
	return db.Table("devices_history_data_list").AutoMigrate(&common.HistoryDataRecord{})
}
