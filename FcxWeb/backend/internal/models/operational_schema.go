package models

import (
	"sync"

	"gorm.io/gorm"
)

var operationalSchemaOnce sync.Map

// EnsureOperationalSchema 幂等创建运行时新增表与旧库缺失列（报警通知 outbox、
// 任务计划执行/租约、脚本执行记录、视频报警处理标记等）。
func EnsureOperationalSchema(db *gorm.DB) error {
	if db == nil {
		return nil
	}
	if _, loaded := operationalSchemaOnce.LoadOrStore(db, struct{}{}); loaded {
		return nil
	}
	if err := db.AutoMigrate(
		&TaskPlanRun{},
		&TaskPlanLease{},
		&AlarmNotifyOutbox{},
		&ScriptRun{},
		&FlowRun{},
		&FlowRunLog{},
	); err != nil {
		operationalSchemaOnce.Delete(db)
		return err
	}
	if db.Migrator().HasTable("display_models") {
		// 2D 应用（1）与 3D 数字孪生（2）严格按 display_type 隔离；
		// 历史库缺失该列或存在 NULL 时统一补齐并归入 2D 应用。
		if !db.Migrator().HasColumn("display_models", "display_type") {
			if err := db.Exec("ALTER TABLE `display_models` ADD COLUMN `display_type` integer DEFAULT 1").Error; err != nil {
				operationalSchemaOnce.Delete(db)
				return err
			}
		}
		_ = db.Exec("UPDATE `display_models` SET `display_type` = 1 WHERE `display_type` IS NULL OR `display_type` NOT IN (1, 2)").Error
	}
	if db.Migrator().HasTable("display_model_layer") {
		layerColumns := []struct {
			name string
			ddl  string
		}{
			{"is_login", "ALTER TABLE `display_model_layer` ADD COLUMN `is_login` integer DEFAULT 0"},
			{"sort_order", "ALTER TABLE `display_model_layer` ADD COLUMN `sort_order` integer NOT NULL DEFAULT 0"},
		}
		for _, col := range layerColumns {
			if !db.Migrator().HasColumn("display_model_layer", col.name) {
				_ = db.Exec(col.ddl).Error
			}
		}
	}
	if db.Migrator().HasTable(&Gb28181AlarmEvent{}) {
		columns := []struct {
			name string
			ddl  string
		}{
			{"processed", "ALTER TABLE `gb28181_alarm_event` ADD COLUMN processed integer NOT NULL DEFAULT 0"},
			{"processed_at", "ALTER TABLE `gb28181_alarm_event` ADD COLUMN processed_at datetime"},
			{"notify_status", "ALTER TABLE `gb28181_alarm_event` ADD COLUMN notify_status varchar(60) DEFAULT ''"},
		}
		for _, col := range columns {
			if !db.Migrator().HasColumn(&Gb28181AlarmEvent{}, col.name) {
				_ = db.Exec(col.ddl).Error
			}
		}
	}
	return nil
}
