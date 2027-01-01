// Package history —— 历史记录编码辅助。
package history

import "encoding/json"

// EncodeRecordJSON 把记录编码为 JSON（落库前的中间格式，便于远端时序库写入）。
func EncodeRecordJSON(rec *HistoryDataRecord) ([]byte, error) {
	if rec == nil {
		return nil, nil
	}
	return json.Marshal(rec)
}

// ReleaseJSONEncoder 预留：JSON 编码器复用钩子（当前无池化需求）。
// 返回 nil 表示无归还动作。
func ReleaseJSONEncoder() error { return nil }
