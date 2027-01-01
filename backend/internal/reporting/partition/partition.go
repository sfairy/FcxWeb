// Package partition —— 历史数据表分区辅助（Partition.go）。
//
// 依据：原 ELF 符号 reporting/partition.HistoryTables；
// 语义：返回支持分区/按时间检索的历史数据表清单。
package partition

// HistoryTables 返回需要按时间分区的历史数据表名。
func HistoryTables() []string {
	return []string{
		"devices_history_data_list",
		"devices_alarm_list",
		"device_real_data",
	}
}
