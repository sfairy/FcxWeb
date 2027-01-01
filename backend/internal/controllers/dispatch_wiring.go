package controllers

import "fcxweb/backend/internal/controllers/dispatch/handlers"

// init 将控制器层既有的 AI/提示词/菜单/日志实现接入 dispatch 处理器包，
// 避免 handlers 反向依赖 controllers 造成循环依赖。
func init() {
	handlers.CallAIService = callAIService
	handlers.LoadHelpSystemPrompt = loadHelpSystemPrompt
	handlers.SystemSkillPrompt = systemSkillPrompt
	handlers.ReadMenuCatalog = func() interface{} { return readMenuCatalog() }
	handlers.ExecuteFcxWebScript = ExecuteFcxWebScript
	handlers.CallAi2DGenerateAPIWithMeta = func(prompt string, canvasW, canvasH int) (map[string]interface{}, interface{}, error) {
		result, meta, err := CallAi2DGenerateAPIWithMeta(prompt, canvasW, canvasH)
		return result, meta, err
	}
	handlers.CallAi3DGenerateAPI = CallAi3DGenerateAPI
	handlers.CallAiFlowGenerateAPI = CallAiFlowGenerateAPI
	handlers.CallAiReportGenerateAPI = CallAiReportGenerateAPI
}

// WriteSystemJournal 写系统级日志（journal_type=1 系统），委托 dispatch 处理器实现。
func WriteSystemJournal(operator, content string) {
	handlers.WriteSystemJournal(operator, content)
}
