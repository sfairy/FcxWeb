// Package S7 —— ISMServer 逆向还原（WriteGuard.go）。
// 依据: legacy/analysis/symbols.json（pclntab 符号）
package s7

// s7GuardDefaultHold 为一次写锁的默认持有上限。
const s7GuardDefaultHold = 5

// newS7ConnectionGuard 创建一个串行化写操作的连接守卫。
func newS7ConnectionGuard(owner string) *s7ConnectionGuard {
	return &s7ConnectionGuard{owner: owner, holds: 0}
}
