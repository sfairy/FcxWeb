// Package controllers —— ISMServer 逆向还原（DeviceRestFul.go）。
// RESTful/OPC UA 还原辅助：还原 SQL 归一化。
package controllers

import (
	"strings"
)

// normalizeRestoreSQL 归一化还原 SQL：去注释、压缩空白、补分号
func normalizeRestoreSQL(sqlText string) string {
	// 去行注释
	lines := strings.Split(sqlText, "\n")
	kept := make([]string, 0, len(lines))
	for _, sqlValue := range lines {
		if sqlIndex := strings.Index(sqlValue, "--"); sqlIndex >= 0 {
			sqlValue = sqlValue[:sqlIndex]
		}
		sqlValue = strings.TrimSpace(sqlValue)
		if sqlValue != "" {
			kept = append(kept, sqlValue)
		}
	}
	joined := strings.Join(kept, " ")
	joined = strings.Join(strings.Fields(joined), " ")
	if joined != "" && !strings.HasSuffix(joined, ";") {
		joined += ";"
	}
	return joined
}
