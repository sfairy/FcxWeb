package redundancy

// takeover_blocked_unconfirmedunsupported 兼容符号名入口（与 takeoverBlockedUnconfirmedUnsupported 语义一致）。
func takeover_blocked_unconfirmedunsupported(config *Config) bool {
	return takeoverBlockedUnconfirmedUnsupported(config)
}
