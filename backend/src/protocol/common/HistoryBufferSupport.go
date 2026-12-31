// Package common —— 实时/历史数据缓冲对外辅助补齐。
package common

// TakeRealDataReadPoints 取出全部待读点并清空队列。
func TakeRealDataReadPoints() []string {
	return takeRealDataReadPoints()
}

// flushHistoryDataBuffer 立即刷新历史数据写缓冲。
func flushHistoryDataBuffer() {
	HistoryDataFlush()
}
