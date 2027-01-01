package fcxwebscript

// Run 在当前协程脚本线程上下文中执行指定脚本。
func (pthread *FcxWebScriptPthread) Run(projectUUID, script string, extra map[string]interface{}) ScriptResult {
	return ExecuteScript(projectUUID, script, extra)
}
