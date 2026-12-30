package models

import (
	"strings"
	"time"
)

// QueryScriptHistory 供脚本引擎查询本地历史数据。
// nodeID 支持 "dataUuid"、"deviceUuid" 或 "projectUuid/dataUuid" 形式。
func QueryScriptHistory(nodeID string, from, to time.Time) ([]HistoryRow, error) {
	project, key := splitScriptNodeID(nodeID)
	historyQuery2 := &historyQuery{ProjectUuid: project, Start: from, End: to}
	if key != "" {
		historyQuery2.DataUuid = key
	}
	rows, err := GetDataHistoryList(historyQuery2)
	if err != nil {
		return nil, err
	}
	if len(rows) == 0 && key != "" {
		q2 := &historyQuery{ProjectUuid: project, DeviceUuid: key, Start: from, End: to}
		if rows2, err2 := GetDataHistoryList(q2); err2 == nil {
			rows = rows2
		}
	}
	return rows, nil
}

// QueryScriptRemoteHistory 供脚本引擎查询远端历史库（influx/clickhouse/mysql/ts）。
func QueryScriptRemoteHistory(dataSource, nodeID string, from, to time.Time) ([]HistoryRow, error) {
	project, key := splitScriptNodeID(nodeID)
	historyQuery2 := &historyQuery{DataSource: strings.TrimSpace(dataSource), ProjectUuid: project, Start: from, End: to}
	if key != "" {
		historyQuery2.DataUuid = key
	}
	rows, err := GetDataHistoryList(historyQuery2)
	if err != nil {
		return nil, err
	}
	if len(rows) == 0 && key != "" {
		q2 := &historyQuery{DataSource: strings.TrimSpace(dataSource), ProjectUuid: project, DeviceUuid: key, Start: from, End: to}
		if rows2, err2 := GetDataHistoryList(q2); err2 == nil {
			rows = rows2
		}
	}
	return rows, nil
}

func splitScriptNodeID(nodeID string) (project, key string) {
	nodeID = strings.TrimSpace(nodeID)
	if nodeID == "" {
		return "", ""
	}
	if i := strings.IndexByte(nodeID, '/'); i > 0 && i < len(nodeID)-1 {
		return strings.TrimSpace(nodeID[:i]), strings.TrimSpace(nodeID[i+1:])
	}
	return "", nodeID
}
