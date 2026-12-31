// Package service —— ISMServer 业务编排层。
//
// Task 6 数据访问收口：把控制器分发链里的纯 SQLite 表结构辅助（不含 HTTP 语义）
// 下沉到本包；调用点语义保持逐行一致（移动而非复制）。
package service

import (
	"strings"
	"sync"

	"ISMServer/models"
)

// columnCache 表结构列名缓存（table -> lower(col) -> 原列名），进程级共享。
var columnCache = map[string]map[string]string{}
var columnCacheMu sync.Mutex

// TableColumns 返回 SQLite 表的列映射（lower(列名) -> 原列名），带进程级缓存。
func TableColumns(table string) map[string]string {
	columnCacheMu.Lock()
	defer columnCacheMu.Unlock()
	if cols, ok := columnCache[table]; ok {
		return cols
	}
	cols := map[string]string{}
	db := models.EnsureDB()
	if db == nil {
		columnCache[table] = cols
		return cols
	}
	rows, err := db.Raw("PRAGMA table_info(`" + table + "`)").Rows()
	if err != nil {
		columnCache[table] = cols
		return cols
	}
	defer rows.Close()
	for rows.Next() {
		var cid int
		var name, ctype string
		var notnull, pk int
		var dflt interface{}
		if err := rows.Scan(&cid, &name, &ctype, &notnull, &dflt, &pk); err == nil {
			cols[strings.ToLower(name)] = name
		}
	}
	columnCache[table] = cols
	return cols
}

// HasColumn 判断表是否含指定列（大小写不敏感）。
func HasColumn(table, col string) bool {
	_, ok := TableColumns(table)[strings.ToLower(col)]
	return ok
}
