package repository

import (
	"fmt"

	"fcxweb/backend/internal/models"
)

// ProjectHistoryTables 返回当前数据库中实际存在的项目历史导出表清单。
// 传入候选清单，返回存在（或回退候选清单）的表名。
func ProjectHistoryTables(candidates []string) []string {
	raw := models.EnsureDB()
	if raw == nil {
		return append([]string(nil), candidates...)
	}
	migrator := raw.Migrator()
	tables := make([]string, 0, len(candidates))
	for _, table := range candidates {
		if migrator.HasTable(table) {
			tables = append(tables, table)
		}
	}
	if len(tables) == 0 {
		return append([]string(nil), candidates...)
	}
	return tables
}

// LoadProjectRows 按项目 uuid 过滤加载单表数据行（无 project_uuid 列的表返回空）。
func LoadProjectRows(table, projectUUID string) []map[string]interface{} {
	raw := models.EnsureDB()
	if raw == nil {
		return nil
	}
	var colCount int64
	if err := raw.Raw("SELECT COUNT(*) FROM pragma_table_info(?) WHERE name = 'project_uuid'", table).Scan(&colCount).Error; err != nil || colCount == 0 {
		return nil
	}
	rows, err := raw.Raw("SELECT * FROM "+quoteSQLite(table)+" WHERE project_uuid = ? AND deleted_at IS NULL", projectUUID).Rows()
	if err != nil {
		return nil
	}
	defer rows.Close()
	cols, _ := rows.Columns()
	out := make([]map[string]interface{}, 0)
	for rows.Next() {
		vals := make([]interface{}, len(cols))
		ptrs := make([]interface{}, len(cols))
		for i := range vals {
			ptrs[i] = &vals[i]
		}
		if err := rows.Scan(ptrs...); err != nil {
			continue
		}
		row := make(map[string]interface{}, len(cols))
		for i, col := range cols {
			row[col] = DBValueToString(vals[i])
		}
		out = append(out, row)
	}
	return out
}

// InsertTableRow 向指定表插入一行数据。
func InsertTableRow(table string, row map[string]interface{}) error {
	raw := models.EnsureDB()
	if raw == nil {
		return fmt.Errorf("数据库未初始化")
	}
	return raw.Table(table).Create(row).Error
}

// CountRowsWhere 统计满足条件的行数。
func CountRowsWhere(table, query string, args ...interface{}) int64 {
	raw := models.EnsureDB()
	if raw == nil {
		return 0
	}
	var count int64
	raw.Table(table).Where(query, args...).Count(&count)
	return count
}

// TableExists reports whether a table exists in sqlite_master.
func TableExists(table string) bool {
	raw := models.EnsureDB()
	if raw == nil {
		return false
	}
	var exists int64
	raw.Raw("SELECT COUNT(*) FROM sqlite_master WHERE type='table' AND name=?", table).Scan(&exists)
	return exists > 0
}

// quoteSQLite 安全包裹 SQLite 标识符。
func quoteSQLite(name string) string {
	out := `"`
	for _, ch := range name {
		if ch == '"' {
			continue
		}
		out += string(ch)
	}
	return out + `"`
}

// DBValueToString 将数据库查询值转换为字符串。
func DBValueToString(rawFieldValue interface{}) string {
	switch value := rawFieldValue.(type) {
	case nil:
		return ""
	case []byte:
		return string(value)
	case string:
		return value
	case int64:
		return fmt.Sprintf("%d", value)
	case float64:
		return fmt.Sprintf("%v", value)
	case bool:
		if value {
			return "true"
		}
		return "false"
	default:
		return fmt.Sprintf("%v", value)
	}
}

// FindProjectByUUID 按项目 uuid 查询项目主记录。
func FindProjectByUUID(projectUUID string) (*models.ProjectLists, error) {
	var project models.ProjectLists
	if err := models.EnsureDB().Where("uuid = ?", projectUUID).First(&project).Error; err != nil {
		return nil, err
	}
	return &project, nil
}
