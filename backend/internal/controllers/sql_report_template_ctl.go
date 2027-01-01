// Package controllers —— ISMServer 逆向还原（SqlReportTemplateCtl.go）。
package controllers

import (
	"encoding/csv"
	"fcxweb/backend/internal/service"
	"strings"
)

// sqlDumpDir SQL 转储文件目录
const sqlDumpDir = "data/db/dump"

// BatchSQLImport 批量 SQL 导入：逐条执行 SQL 文本（安全校验在 service 层完成）
func BatchSQLImport(sqlText string) (int, error) {
	return service.BatchSQLImport(sqlText)
}

// MysqlSQLDump MySQL 数据转储：逐表导出为 INSERT 语句文本
func MysqlSQLDump() (string, error) {
	return service.MysqlSQLDumpText()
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
	return service.SqliteSQLImportCSV(csvText)
}
