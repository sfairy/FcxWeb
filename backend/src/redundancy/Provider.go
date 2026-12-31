// Package redundancy —— ISMServer 逆向还原（Provider.go）。
package redundancy

// StatusProvider 冗余状态提供者：由冗余管理器注册，供采集/调度侧查询当前是否活动。
type StatusProvider func() bool

var (
	// statusProvider 当前状态提供者；未注册时按“活动”处理，避免单机部署下采集停摆。
	statusProvider StatusProvider
)

// SetStatusProvider 注册冗余状态提供者。传 nil 表示清除注册。
func SetStatusProvider(currentStatusProvider StatusProvider) {
	statusProvider = currentStatusProvider
}

// CurrentStatusProvider 返回当前节点是否处于活动状态。
// 未注册提供者时默认返回 true（单机/未启用冗余场景）。
func CurrentStatusProvider() bool {
	if statusProvider == nil {
		return true
	}
	return statusProvider()
}
