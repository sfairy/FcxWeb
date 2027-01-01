package repository

import (
	"encoding/csv"
	"fmt"
	"sort"
	"strconv"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
)

// TableNamesSorted 返回排序后的全部表名。
func TableNamesSorted() ([]string, error) {
	raw := models.EnsureDB()
	if raw == nil {
		return nil, fmt.Errorf("数据库未初始化")
	}
	names, err := raw.Migrator().GetTables()
	if err != nil {
		return nil, err
	}
	sort.Strings(names)
	return names, nil
}

// ExportSQLiteCSV 将全部表数据按 SQLite CSV 转储格式导出到 writer。
func ExportSQLiteCSV(writer *csv.Writer) error {
	raw := models.EnsureDB()
	if raw == nil {
		return fmt.Errorf("数据库未初始化")
	}
	names, err := TableNamesSorted()
	if err != nil {
		return err
	}
	for _, name := range names {
		var createSQL string
		if err := raw.Raw("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?", name).Scan(&createSQL).Error; err != nil {
			return fmt.Errorf("读取表 %s 定义失败: %w", name, err)
		}
		cols := sqliteColumnNames(createSQL)
		if len(cols) == 0 {
			continue
		}
		if err := writer.Write(append([]string{".db", name}, cols...)); err != nil {
			return err
		}
		rows, err := raw.Raw("SELECT * FROM " + strconv.Quote(name)).Rows()
		if err != nil {
			return fmt.Errorf("导出表 %s 失败: %w", name, err)
		}
		for rows.Next() {
			vals := make([]interface{}, len(cols))
			ptrs := make([]interface{}, len(cols))
			for i := range vals {
				ptrs[i] = &vals[i]
			}
			if err := rows.Scan(ptrs...); err != nil {
				rows.Close()
				return err
			}
			rec := make([]string, len(cols))
			for i, val := range vals {
				rec[i] = dbValueString(val)
			}
			if err := writer.Write(rec); err != nil {
				rows.Close()
				return err
			}
		}
		rows.Close()
	}
	return nil
}

// sqliteColumnNames 从建表 SQL 首行提取列名。
func sqliteColumnNames(createSQL string) []string {
	firstLine := strings.SplitN(strings.TrimSpace(createSQL), "\n", 2)[0]
	start := strings.Index(firstLine, "(")
	end := strings.LastIndex(firstLine, ")")
	if start < 0 || end <= start {
		return nil
	}
	parts := splitCSVColumns(firstLine[start+1 : end])
	out := make([]string, 0, len(parts))
	for _, part := range parts {
		part = strings.TrimSpace(part)
		if part == "" {
			continue
		}
		if idx := strings.IndexAny(part, " \t"); idx > 0 {
			part = part[:idx]
		}
		if part = strings.Trim(part, "`\"[]"); part != "" {
			out = append(out, part)
		}
	}
	return out
}

func splitCSVColumns(s string) []string {
	var out []string
	depth := 0
	var cur strings.Builder
	for _, ch := range s {
		switch ch {
		case '(':
			depth++
		case ')':
			if depth > 0 {
				depth--
			}
		case ',':
			if depth == 0 {
				out = append(out, cur.String())
				cur.Reset()
				continue
			}
		}
		cur.WriteRune(ch)
	}
	if cur.Len() > 0 {
		out = append(out, cur.String())
	}
	return out
}

// dbValueString 将查询结果值转为字符串。
func dbValueString(rawFieldValue interface{}) string {
	switch v := rawFieldValue.(type) {
	case nil:
		return ""
	case []byte:
		return string(v)
	case string:
		return v
	case int64:
		return strconv.FormatInt(v, 10)
	case float64:
		return strconv.FormatFloat(v, 'f', -1, 64)
	case bool:
		return strconv.FormatBool(v)
	case time.Time:
		return v.Format("2006-01-02 15:04:05")
	default:
		return fmt.Sprintf("%v", v)
	}
}

// MysqlSQLDumpText 逐表导出为 INSERT 语句文本。
func MysqlSQLDumpText() (string, error) {
	raw := models.EnsureDB()
	if raw == nil {
		return "", fmt.Errorf("数据库未初始化")
	}
	var builder strings.Builder
	names, err := TableNamesSorted()
	if err != nil {
		return "", err
	}
	for _, name := range names {
		builder.WriteString("-- table: " + name + "\n")
		rows, err := raw.Raw("SELECT * FROM " + strconv.Quote(name)).Rows()
		if err != nil {
			return "", fmt.Errorf("导出表 %s 失败: %w", name, err)
		}
		colNames, _ := rows.Columns()
		for rows.Next() {
			vals := make([]interface{}, len(colNames))
			ptrs := make([]interface{}, len(colNames))
			for i := range vals {
				ptrs[i] = &vals[i]
			}
			if err := rows.Scan(ptrs...); err != nil {
				rows.Close()
				return "", err
			}
			parts := make([]string, 0, len(colNames))
			for _, val := range vals {
				parts = append(parts, "'"+strings.ReplaceAll(dbValueString(val), "'", "''")+"'")
			}
			builder.WriteString("INSERT INTO " + strconv.Quote(name) + " VALUES(" + strings.Join(parts, ",") + ");\n")
		}
		rows.Close()
	}
	return builder.String(), nil
}
