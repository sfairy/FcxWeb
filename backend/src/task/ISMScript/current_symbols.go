package ISMScript

// Run 在当前协程脚本线程上下文中执行指定脚本。
func (pthread *ISMScriptPthread) Run(projectUUID, script string, extra map[string]interface{}) ScriptResult {
	return ExecuteScript(projectUUID, script, extra)
}
