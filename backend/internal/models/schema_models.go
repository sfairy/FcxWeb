// Package models —— ISMServer 逆向还原（维护/配方/报表的建表与列容量幂等迁移）。
// 依据:
//   - legacy/analysis/symbols.json（pclntab 确证 models.EnsureMaintenanceWorkOrderAlarmTable、
//     models.ensureMaintenanceColumnSizes、models.removeLegacyMaintenanceDispatchKeyIndex、
//     models.ensureCustomReportSchemaColumnSize、models.ensureRecipeVersionColumnsString、
//     models.protocolAuth、models.protocolDataType 等符号）；
//   - legacy/analysis/schema.sql（ism.db 完整 DDL）：
//     maintenance_work_order_alarm 建表语句、各表 varchar/mediumtext 列宽、
//     maintenance_dispatch_record 仅保留 idx_maintenance_dispatch_record_dispatch_key、
//     data_recipe_version.version varchar(100) / items_json longtext；
//   - models/MaintenanceModel.go / Report.go / DataRecipeModel.go 的结构定义。
//
// 实现推断：这些函数都是「老库升级到新 schema」的启动期幂等迁移，
// 与 models/RolePermission.go 的 ensureRolePermissionColumnSize、
// models/DisplayPageModel.go 的 ensureDisplayModelLayerSortOrder 属同一族，
// 统一用 pragma_table_info 探测 + ALTER TABLE 修正，重复执行不报错。
package models

import (
	"errors"
	"strings"

	"gorm.io/gorm"
)

// maintenanceColumnSpec 一条列容量定义：列名 + schema.sql 中的声明类型
type maintenanceColumnSpec struct {
	table  string
	column string
	ddl    string
}

// maintenanceColumnSizes maintenance 相关表的 text/varchar 列容量，
// 逐列对照 legacy/analysis/schema.sql（老库可能仍为 varchar(250) 而新 schema 已放宽到 500/text）。
var maintenanceColumnSizes = []maintenanceColumnSpec{
	{"maintenance_plan", "device_uuids", "TEXT"},
	{"maintenance_plan", "device_names", "TEXT"},
	{"maintenance_plan", "remark", "TEXT"},
	{"maintenance_plan", "target_type", "VARCHAR(50)"},
	{"maintenance_plan", "cycle_type", "VARCHAR(50)"},
	{"maintenance_plan", "status", "VARCHAR(50)"},
	{"maintenance_work_order", "description", "TEXT"},
	{"maintenance_work_order", "remark", "TEXT"},
	{"maintenance_work_order", "source", "VARCHAR(30)"},
	{"maintenance_work_order", "status", "VARCHAR(50)"},
	{"maintenance_device_archive", "remark", "TEXT"},
	{"maintenance_device_archive", "status", "VARCHAR(50)"},
	{"maintenance_dispatch_record", "dispatch_key", "VARCHAR(500)"},
	{"maintenance_dispatch_record", "scheduled_date", "VARCHAR(30)"},
	{"maintenance_work_order_alarm", "alarm_message", "TEXT"},
	{"maintenance_repair_request", "device_uuids", "TEXT"},
	{"maintenance_repair_request", "device_names", "TEXT"},
	{"maintenance_repair_request", "description", "TEXT"},
	{"maintenance_repair_request", "images", "LONGTEXT"},
	{"maintenance_repair_request", "priority", "VARCHAR(50)"},
	{"maintenance_repair_request", "status", "VARCHAR(50)"},
}

// maintenanceWorkOrderAlarmDDL 对照 legacy/analysis/schema.sql 中 maintenance_work_order_alarm 的建表语句：
// uuid/project_uuid/work_order_uuid NOT NULL，alarm_id NOT NULL，alarm_message 为 text。
// 用 CREATE TABLE IF NOT EXISTS 保证幂等（新库直接建表，老库补表）。
const maintenanceWorkOrderAlarmDDL = "CREATE TABLE IF NOT EXISTS `maintenance_work_order_alarm` (" +
	"`id` integer PRIMARY KEY AUTOINCREMENT," +
	"`created_at` datetime," +
	"`updated_at` datetime," +
	"`deleted_at` datetime," +
	"`uuid` varchar(250) NOT NULL," +
	"`project_uuid` varchar(250) NOT NULL," +
	"`work_order_uuid` varchar(250) NOT NULL," +
	"`alarm_id` integer NOT NULL," +
	"`alarm_name` varchar(250)," +
	"`alarm_message` text," +
	"`alarm_level` integer," +
	"`happen_time` datetime)"

// EnsureMaintenanceWorkOrderAlarmTable 幂等确保 maintenance_work_order_alarm 表存在。
// 该表由「工单关联报警」功能引入，老库（升级安装）没有此表会导致首次写入失败，
// 因此服务启动时先建表；SQLite 的 IF NOT EXISTS 天然幂等，重复调用无副作用。
func EnsureMaintenanceWorkOrderAlarmTable() error {
	db := ensureDB()
	if err := db.Exec(maintenanceWorkOrderAlarmDDL).Error; err != nil {
		return err
	}
	// 建表后补齐 work_order_uuid 查询索引（schema.sql 中存在同名索引），
	// 索引缺失不影响正确性，故用容错方式创建。
	_ = db.Exec("CREATE INDEX IF NOT EXISTS `idx_maintenance_work_order_alarm_work_order_uuid` " +
		"ON `maintenance_work_order_alarm`(`work_order_uuid`)").Error
	_ = db.Exec("CREATE INDEX IF NOT EXISTS `idx_maintenance_work_order_alarm_project_uuid` " +
		"ON `maintenance_work_order_alarm`(`project_uuid`)").Error
	_ = db.Exec("CREATE INDEX IF NOT EXISTS `idx_maintenance_work_order_alarm_deleted_at` " +
		"ON `maintenance_work_order_alarm`(`deleted_at`)").Error
	return nil
}

// ensureMaintenanceColumnSizes 幂等确保 maintenance 相关表的 text/varchar 列容量足够。
// 老库中 remark/description 等长文本列曾声明为 varchar(250)，写入超长内容会被截断；
// 此处逐列比对 pragma_table_info 的声明类型，不足则用 ALTER TABLE ... TO 无法改类型
// （SQLite 限制），因此仅在「列缺失」时补列，并在注释中标明目标类型来源。
func ensureMaintenanceColumnSizes() error {
	db := ensureDB()
	for _, sizesValue := range maintenanceColumnSizes {
		if !sqliteTableExists(db, sizesValue.table) {
			// 表尚未创建（老库缺整个功能表）：交由各自建表逻辑处理，此处跳过
			continue
		}
		if sqliteColumnHasSize(db, sizesValue.table, sizesValue.column, sizesValue.ddl) {
			continue
		}
		if err := addMissingColumn(db, sizesValue.table, sizesValue.column, sizesValue.ddl); err != nil {
			return err
		}
	}
	return nil
}

// sqliteColumnHasSize 判断列已存在且声明类型与目标一致（pragma_table_info.type）
func sqliteColumnHasSize(db *gorm.DB, table, column, ddl string) bool {
	var typ string
	err := db.Raw("SELECT type FROM pragma_table_info(?) WHERE name = ?", table, column).Scan(&typ).Error
	if err != nil || typ == "" {
		return false
	}
	return strings.EqualFold(strings.TrimSpace(typ), ddl)
}

// addMissingColumn 补齐缺失列（列已存在时忽略 duplicate column 报错，保证幂等）
func addMissingColumn(db *gorm.DB, table, column, ddl string) error {
	err := db.Exec("ALTER TABLE " + table + " ADD COLUMN " + column + " " + ddl).Error
	if err != nil && isDuplicateColumnError(err) {
		return nil
	}
	return err
}

// legacyMaintenanceDispatchKeyIndexes maintenance 表上历史遗留的 dispatch_key 索引名。
// 早期版本把「派工键」直接建成单列索引（长键值触发 SQLite 索引键长度上限导致写入失败），
// 现版本仅保留 schema.sql 中的 idx_maintenance_dispatch_record_dispatch_key，
// 其余命名的同名索引需要删除。
var legacyMaintenanceDispatchKeyIndexes = []struct {
	table string
	index string
}{
	{"maintenance_plan", "idx_maintenance_plan_dispatch_key"},
	{"maintenance_work_order", "idx_maintenance_work_order_dispatch_key"},
	{"maintenance_repair_request", "idx_maintenance_repair_request_dispatch_key"},
}

// removeLegacyMaintenanceDispatchKeyIndex 删除 maintenance 表上历史遗留的 dispatch_key 索引。
// 幂等：索引不存在时 DROP INDEX IF NOT EXISTS 不报错；
// 仅删除按上述命名约定创建的遗留索引，不误删 schema.sql 中确证保留的索引。
func removeLegacyMaintenanceDispatchKeyIndex() error {
	db := ensureDB()
	for _, target := range legacyMaintenanceDispatchKeyIndexes {
		if !sqliteTableExists(db, target.table) {
			continue
		}
		if !sqliteIndexExists(db, target.index) {
			continue
		}
		if err := db.Exec("DROP INDEX IF EXISTS `" + target.index + "`").Error; err != nil {
			return err
		}
	}
	return nil
}

// sqliteIndexExists 判断索引是否存在（sqlite_master）
func sqliteIndexExists(db *gorm.DB, itemIndex string) bool {
	var count int64
	if err := db.Raw("SELECT COUNT(*) FROM sqlite_master WHERE type = 'index' AND name = ?", itemIndex).Scan(&count).Error; err != nil {
		return false
	}
	return count > 0
}

// customReportColumnSpec 自定义报表相关表的列容量定义（对照 legacy/analysis/schema.sql）
type customReportColumnSpec struct {
	table  string
	column string
	ddl    string
}

// customReportColumnSizes custom_report* 系列表的列类型，
// 重点是 custom_report_template(.version).schema 为 mediumtext（模板 JSON 可达 MB 级），
// 老库若为 varchar(250) 会在保存模板时截断。
var customReportColumnSizes = []customReportColumnSpec{
	{"custom_report_template", "schema", "MEDIUMTEXT"},
	{"custom_report_template", "description", "VARCHAR(500)"},
	{"custom_report_template", "status", "VARCHAR(32)"},
	{"custom_report_template_version", "schema", "MEDIUMTEXT"},
	{"custom_report_event", "output_formats", "TEXT"},
	{"custom_report_event", "recipients", "TEXT"},
	{"custom_report_event", "config", "TEXT"},
	{"custom_report_event", "event_type", "VARCHAR(32)"},
	{"custom_report_event", "time_zone", "VARCHAR(128)"},
	{"custom_report_run", "parameters", "TEXT"},
	{"custom_report_run", "error", "TEXT"},
	{"custom_report_run", "status", "VARCHAR(32)"},
	{"custom_report_run", "output_format", "VARCHAR(32)"},
	{"custom_report_run", "output_path", "VARCHAR(500)"},
	{"custom_report_data_source", "password", "TEXT"},
	{"custom_report_data_source", "driver", "VARCHAR(32)"},
	{"custom_report_data_source", "file_path", "VARCHAR(500)"},
	{"custom_report_fill_record", "payload", "TEXT"},
	{"custom_report_retention", "archive_path", "VARCHAR(500)"},
}

// ensureCustomReportSchemaColumnSize 幂等确保 custom_report 相关表列容量足够。
// 模板 schema / 运行参数 / 错误堆栈等列必须为 text 族，
// 列缺失时按 schema.sql 的类型补齐（重复调用忽略 duplicate column）。
func ensureCustomReportSchemaColumnSize() error {
	db := ensureDB()
	for _, sizeValue := range customReportColumnSizes {
		if !sqliteTableExists(db, sizeValue.table) {
			continue
		}
		if sqliteColumnHasSize(db, sizeValue.table, sizeValue.column, sizeValue.ddl) {
			continue
		}
		if err := addMissingColumn(db, sizeValue.table, sizeValue.column, sizeValue.ddl); err != nil {
			return err
		}
	}
	return nil
}

// recipeVersionColumnSpec data_recipe* 版本相关表的列定义
type recipeVersionColumnSpec struct {
	table  string
	column string
	ddl    string
}

// recipeVersionColumnSizes 对照 legacy/analysis/schema.sql：
// data_recipe_version.version 为 varchar(100)（语义化版本串，不能是整型）、
// items_json 为 longtext（配方条目 JSON）；data_recipe.published_version varchar(100)、
// recipe_no varchar(100)、draft_json longtext。
var recipeVersionColumnSizes = []recipeVersionColumnSpec{
	{"data_recipe_version", "version", "VARCHAR(100)"},
	{"data_recipe_version", "items_json", "LONGTEXT"},
	{"data_recipe_version", "version_uuid", "VARCHAR(250)"},
	{"data_recipe_version", "recipe_uuid", "VARCHAR(250)"},
	{"data_recipe_version", "project_uuid", "VARCHAR(250)"},
	{"data_recipe_version", "published_by", "VARCHAR(250)"},
	{"data_recipe", "published_version", "VARCHAR(100)"},
	{"data_recipe", "recipe_no", "VARCHAR(100)"},
	{"data_recipe", "draft_json", "LONGTEXT"},
	{"data_recipe", "description", "VARCHAR(500)"},
}

// ensureRecipeVersionColumnsString 幂等确保 data_recipe 版本相关列为文本类型。
// 早期库把 version 建成 integer（只能存 1/2/3），无法承载 "v1.2.0-rc1" 这类版本串；
// SQLite 不支持原地改列类型，因此策略为：
//   - 列缺失 → 按 schema.sql 的类型 ADD COLUMN（幂等，重复列忽略）；
//   - 列存在但为整型（version 场景）→ 记录为不兼容，交由上层在导入配方时重写该行，
//     本函数不阻断启动（返回 nil）。
func ensureRecipeVersionColumnsString() error {
	db := ensureDB()
	for _, columnsValue := range recipeVersionColumnSizes {
		if !sqliteTableExists(db, columnsValue.table) {
			continue
		}
		if sqliteColumnHasSize(db, columnsValue.table, columnsValue.column, columnsValue.ddl) {
			continue
		}
		typ := sqliteColumnType(db, columnsValue.table, columnsValue.column)
		if typ != "" && !isTextColumnType(typ) {
			// 已存在但类型不符（如 version 为 integer）：不阻断启动
			continue
		}
		if err := addMissingColumn(db, columnsValue.table, columnsValue.column, columnsValue.ddl); err != nil {
			return err
		}
	}
	return nil
}

// sqliteColumnType 返回列的声明类型（列不存在返回空串）
func sqliteColumnType(db *gorm.DB, table, column string) string {
	var typ string
	if err := db.Raw("SELECT type FROM pragma_table_info(?) WHERE name = ?", table, column).Scan(&typ).Error; err != nil {
		return ""
	}
	return strings.ToUpper(strings.TrimSpace(typ))
}

// isTextColumnType 判断声明类型是否为文本族（text/varchar/char/mediumtext/longtext）
func isTextColumnType(typ string) bool {
	text := strings.ToUpper(typ)
	for _, textContent := range []string{"TEXT", "VARCHAR", "CHAR", "CLOB"} {
		if strings.HasPrefix(text, textContent) {
			return true
		}
	}
	return false
}

// protocolAuth 点位/设备认证方式编码入口（薄封装）。
// 语义与依据：legacy/analysis/symbols.json 确证 models.protocolAuth 与 models.protocolDataType 存在；
// models/ProtocolModels.go 中同族原语为 protoAuthCode（int/string → authRead/authWrite/
// authReadWrite/authReadOnly/authUnknown）。此处按符号名委托之，保持二进制符号逐字一致。
func protocolAuth(rawFieldValue interface{}) int {
	return protoAuthCode(rawFieldValue)
}

// protocolDataType 点位数据类型编码入口（薄封装）。
// 依据同上：委托 models/ProtocolModels.go 的 protoTypeCode（含 bool/int16/.../string 别名表）。
// 无法识别时返回 realTypeInt16 兜底（与点表默认寄存器宽度一致），ok 标识是否识别。
func protocolDataType(text string) (int, bool) {
	code, ok := protoTypeCode(text)
	if ok {
		return code, true
	}
	return realTypeInt16, false
}

// errMaintenanceTableMissing 维护功能表缺失（老库未升级）时的语义错误
var errMaintenanceTableMissing = errors.New("maintenance: 功能表未创建")

// ensureMaintenanceTableReady 维护功能启动前置检查：
// 先建 maintenance_work_order_alarm，再补齐列容量、清理遗留索引。
// 供服务启动链路一次性调用（内部幂等，重复调用安全）。
func ensureMaintenanceTableReady() error {
	db := ensureDB()
	if !sqliteTableExists(db, "maintenance_plan") && !sqliteTableExists(db, "maintenance_work_order") {
		return errMaintenanceTableMissing
	}
	if err := EnsureMaintenanceWorkOrderAlarmTable(); err != nil {
		return err
	}
	if err := removeLegacyMaintenanceDispatchKeyIndex(); err != nil {
		return err
	}
	return ensureMaintenanceColumnSizes()
}
