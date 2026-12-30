package poc

// addAdvancedComponentForms 追加高级节点专属表单字段。
func addAdvancedComponentForms(forms map[string][]string) {
	forms["historyStats"] = append(forms["historyStats"], "window", "stat_funcs")
	forms["windowAggregate"] = append(forms["windowAggregate"], "window_seconds", "group_by", "funcs")
	forms["writeAndConfirm"] = append(forms["writeAndConfirm"], "confirm_timeout_ms", "tolerance", "retries")
	forms["staleDetector"] = append(forms["staleDetector"], "stale_seconds")
}
