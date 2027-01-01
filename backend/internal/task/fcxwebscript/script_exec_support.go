package fcxwebscript

// ExecScript 执行项目脚本（ExecuteScript 的兼容入口）。
func ExecScript(projectUUID, script string, extra map[string]interface{}) ScriptResult {
	return ExecuteScript(projectUUID, script, extra)
}
