// Package data —— ISMServer 逆向还原（fill.go）。
//
// 逆向还原依据：analysis/symbols.json 的 FillFields / FillRows / parseFillTimeAt
// 与 models.CustomReportFillRecord（custom_report_fill_record 表）。
//
// 语义：报表模板字段填充——按填充记录（fill record）的时间与载荷回填模板占位符。
package data

import (
	"errors"
	"strings"
	"time"

	"ISMServer/models"
)

// errFillTime 填充时间无法解析
var errFillTime = errors.New("data: 无法解析的填充时间")

// FillFields 按字段名列表从行数据里取值，组装模板字段映射
func FillFields(fields []string, row dataRow) map[string]interface{} {
	out := make(map[string]interface{}, len(fields))
	for _, f := range fields {
		key := strings.TrimSpace(f)
		if key == "" {
			continue
		}
		if v, ok := row[key]; ok {
			out[key] = v
			continue
		}
		out[key] = ""
	}
	return out
}

// FillRows 批量填充：对每行取字段映射，返回与行序一致的结果
func FillRows(fields []string, rows []dataRow) []map[string]interface{} {
	out := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		out = append(out, FillFields(fields, row))
	}
	return out
}

// parseFillTimeAt 解析填充时间：支持 RFC3339 / "2006-01-02 15:04:05" / 秒级时间戳；
// 解析失败时返回零值时间
func parseFillTimeAt(s string) time.Time {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}
	}
	if t, err := time.Parse(time.RFC3339, s); err == nil {
		return t
	}
	if t, err := time.ParseInLocation("2006-01-02 15:04:05", s, time.Local); err == nil {
		return t
	}
	if t, err := time.Parse("2006-01-02", s); err == nil {
		return t
	}
	if n, err := parseInt64(s); err == nil && n > 0 {
		return time.Unix(n, 0)
	}
	return time.Time{}
}

// parseInt64 十进制解析（避免额外引入格式化路径）
func parseInt64(s string) (int64, error) {
	var n int64
	var neg bool
	i := 0
	if len(s) > 0 && (s[0] == '-' || s[0] == '+') {
		neg = s[0] == '-'
		i++
	}
	if i >= len(s) {
		return 0, errFillTime
	}
	for ; i < len(s); i++ {
		if s[i] < '0' || s[i] > '9' {
			return 0, errFillTime
		}
		n = n*10 + int64(s[i]-'0')
	}
	if neg {
		n = -n
	}
	return n, nil
}

// fillRecordsOf 取某事件下的填充记录（按 record_time 升序）
func fillRecordsOf(eventUUID string) ([]*models.CustomReportFillRecord, error) {
	db, err := dataDB()
	if err != nil {
		return nil, err
	}
	var list []*models.CustomReportFillRecord
	if err := db.Where("event_uuid = ?", eventUUID).
		Order("record_time asc").Find(&list).Error; err != nil {
		return nil, err
	}
	return list, nil
}
