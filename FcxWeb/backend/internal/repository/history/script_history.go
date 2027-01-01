package history

import (
	"strings"
	"time"
)

// QueryScriptHistory 供脚本引擎查询本地历史数据。
// nodeID 支持 "dataUuid"、"deviceUuid" 或 "projectUuid/dataUuid" 形式。
func QueryScriptHistory(nodeID string, from, to time.Time) ([]HistoryRow, error) {
	project, historyKey := splitScriptNodeID(nodeID)
	currentHistoryQuery := &historyQuery{ProjectUuid: project, Start: from, End: to}
	if historyKey != "" {
		currentHistoryQuery.DataUuid = historyKey
	}
	historyRows, err := GetDataHistoryList(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	if len(historyRows) == 0 && historyKey != "" {
		previousHistoryQuery := &historyQuery{ProjectUuid: project, DeviceUuid: historyKey, Start: from, End: to}
		if currentHistoryRows, historyError := GetDataHistoryList(previousHistoryQuery); historyError == nil {
			historyRows = currentHistoryRows
		}
	}
	return historyRows, nil
}

// QueryScriptRemoteHistory 供脚本引擎查询远端历史库（influx/clickhouse/mysql/ts）。
func QueryScriptRemoteHistory(dataSource, nodeID string, from, to time.Time) ([]HistoryRow, error) {
	project, historyKey := splitScriptNodeID(nodeID)
	currentHistoryQuery := &historyQuery{DataSource: strings.TrimSpace(dataSource), ProjectUuid: project, Start: from, End: to}
	if historyKey != "" {
		currentHistoryQuery.DataUuid = historyKey
	}
	historyRows, err := GetDataHistoryList(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	if len(historyRows) == 0 && historyKey != "" {
		previousHistoryQuery := &historyQuery{DataSource: strings.TrimSpace(dataSource), ProjectUuid: project, DeviceUuid: historyKey, Start: from, End: to}
		if currentHistoryRows, historyError := GetDataHistoryList(previousHistoryQuery); historyError == nil {
			historyRows = currentHistoryRows
		}
	}
	return historyRows, nil
}

func splitScriptNodeID(nodeID string) (project, lookupKey string) {
	nodeID = strings.TrimSpace(nodeID)
	if nodeID == "" {
		return "", ""
	}
	if i := strings.IndexByte(nodeID, '/'); i > 0 && i < len(nodeID)-1 {
		return strings.TrimSpace(nodeID[:i]), strings.TrimSpace(nodeID[i+1:])
	}
	return "", nodeID
}
