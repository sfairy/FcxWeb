// Package controllers —— ISMServer 逆向还原（SqlReportTemplateCtl.go）。
package controllers

import (
	"encoding/csv"
	"errors"
	"fmt"
	"strconv"
	"strings"

	"fcxweb/backend/internal/models"
)

type batchSQLImporter struct{}

// Exec 执行单条 SQL 语句（非查询语句直接 Exec）
func (currentBatchSQLImporter *batchSQLImporter) Exec(stmt string) error {
	stmt = strings.TrimSpace(stmt)
	if stmt == "" {
		return nil
	}
	if !isSQLSafe(stmt) {
		return fmt.Errorf("不允许执行该语句: %s", truncateForErr(stmt))
	}
	if models.DB == nil {
		return errors.New("数据库未初始化")
	}
	if err := models.DB.Exec(stmt).Error; err != nil {
		return err
	}
	return currentBatchSQLImporter.Flush()
}

// Flush 等待待写数据落盘（gorm 同步 Exec 下为空操作，保留接口）
func (currentBatchSQLImporter *batchSQLImporter) Flush() error { return nil }

// execDirect 不走安全校验直接执行 SQL（内部迁移/还原场景用）
func (currentBatchSQLImporter *batchSQLImporter) execDirect(stmt string) error {
	stmt = strings.TrimSpace(stmt)
	if stmt == "" {
		return nil
	}
	if models.DB == nil {
		return errors.New("数据库未初始化")
	}
	return models.DB.Exec(stmt).Error
}

// truncateForErr 截断过长语句用于错误信息
func truncateForErr(text string) string {
	if len(text) > 80 {
		return text[:80] + "..."
	}
	return text
}

// sqlDumpDir SQL 转储文件目录
const sqlDumpDir = "data/db/dump"

// BatchSQLImport 批量 SQL 导入：逐条执行 SQL 文本（安全校验后回放）
func BatchSQLImport(sqlText string) (int, error) {
	stmts := splitSQLStatement(sqlText)
	imp := &batchSQLImporter{}
	number := 0
	for _, stmt := range stmts {
		if err := imp.Exec(stmt); err != nil {
			return number, err
		}
		number++
	}
	return number, nil
}

// MysqlSQLDump MySQL 数据转储：逐表导出为 INSERT 语句文本
func MysqlSQLDump() (string, error) {
	var builder strings.Builder
	names, err := dbTableNames()
	if err != nil {
		return "", err
	}
	for _, dumpName := range names {
		builder.WriteString("-- table: " + dumpName + "\n")
		dumpRows, err := models.DB.Raw("SELECT * FROM " + strconv.Quote(dumpName)).Rows()
		if err != nil {
			return "", fmt.Errorf("导出表 %s 失败: %w", dumpName, err)
		}
		colNames, _ := dumpRows.Columns()
		for dumpRows.Next() {
			vals := make([]interface{}, len(colNames))
			ptrs := make([]interface{}, len(colNames))
			for i := range vals {
				ptrs[i] = &vals[i]
			}
			if err := dumpRows.Scan(ptrs...); err != nil {
				dumpRows.Close()
				return "", err
			}
			parts := make([]string, 0, len(colNames))
			for _, dumpValue := range vals {
				parts = append(parts, "'"+strings.ReplaceAll(dbValueToString(dumpValue), "'", "''")+"'")
			}
			builder.WriteString("INSERT INTO " + strconv.Quote(dumpName) + " VALUES(" + strings.Join(parts, ",") + ");\n")
		}
		dumpRows.Close()
	}
	return builder.String(), nil
}

// MysqlSQLImport MySQL 数据导入：回放转储文本中的语句
func MysqlSQLImport(sqlText string) (int, error) {
	return BatchSQLImport(sqlText)
}

// SqliteSQLDump SQLite 全库转储为 .db CSV 转储文本
func SqliteSQLDump() (string, error) {
	var payloadBuffer strings.Builder
	dumpValue := csv.NewWriter(&payloadBuffer)
	if err := DbExport(dumpValue); err != nil {
		return "", err
	}
	dumpValue.Flush()
	return payloadBuffer.String(), dumpValue.Error()
}

// SqliteSQLImport SQLite 转储导入：将 .db CSV 文本转为 .IMPORT 指令逐条回放
func SqliteSQLImport(csvText string) (int, error) {
	imp := &batchSQLImporter{}
	number := 0
	for _, line := range strings.Split(csvText, "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		if err := imp.execDirect(line); err != nil {
			return number, err
		}
		number++
	}
	return number, nil
}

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

// splitSQLStatement 将 SQL 文本按分号拆分为独立语句（忽略空段与首尾空白）
func splitSQLStatement(sqlText string) []string {
	var out []string
	for _, seg := range strings.Split(sqlText, ";") {
		if text := strings.TrimSpace(seg); text != "" {
			out = append(out, text)
		}
	}
	return out
}
