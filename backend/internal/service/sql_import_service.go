package service

import (
	"fmt"
	"strings"
)

// isSQLSafe 校验语句安全性：仅允许单条 DDL/DML/CSV 导入语句，
// 拒绝多语句拼接与危险操作（DROP/ATTACH/PRAGMA 等）。
func isSQLSafe(stmt string) bool {
	text := strings.ToUpper(strings.TrimSpace(stmt))
	text = strings.TrimRight(text, ";")
	if strings.Contains(text, ";") {
		return false
	}
	for _, kw := range []string{"DROP", "ATTACH", "DETACH", "PRAGMA", "VACUUM", "REINDEX"} {
		if strings.HasPrefix(text, kw+" ") || text == kw {
			return false
		}
	}
	for _, kw := range []string{"CREATE", "INSERT", "UPDATE", "DELETE", "ALTER", "REPLACE", ".IMPORT"} {
		if strings.HasPrefix(text, kw) {
			return true
		}
	}
	return false
}

// splitSQLStatements 将 SQL 文本按分号拆分为独立语句（忽略空段与首尾空白）。
func splitSQLStatements(sqlText string) []string {
	var out []string
	for _, seg := range strings.Split(sqlText, ";") {
		if text := strings.TrimSpace(seg); text != "" {
			out = append(out, text)
		}
	}
	return out
}

// BatchSQLImport 安全回放批量 SQL 文本。
func BatchSQLImport(sqlText string) (int, error) {
	stmts := splitSQLStatements(sqlText)
	number := 0
	for _, stmt := range stmts {
		stmt = strings.TrimSpace(stmt)
		if stmt == "" {
			continue
		}
		if !isSQLSafe(stmt) {
			return number, fmt.Errorf("不允许执行该语句: %s", truncateErrorText(stmt))
		}
		if err := ExecuteSQL(stmt); err != nil {
			return number, err
		}
		number++
	}
	return number, nil
}

// SqliteSQLImportCSV 回放 SQLite CSV 转储文本（逐行 SQL/IMPORT 指令）。
func SqliteSQLImportCSV(csvText string) (int, error) {
	number := 0
	for _, line := range strings.Split(csvText, "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		if err := ExecuteSQL(line); err != nil {
			return number, err
		}
		number++
	}
	return number, nil
}

func truncateErrorText(text string) string {
	if len(text) > 80 {
		return text[:80] + "..."
	}
	return text
}
