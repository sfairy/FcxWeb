package handlers

import (
	"strings"

	dispatch "fcxweb/backend/internal/controllers/dispatch"
)

// handleGenericAction 兜底：根据控制器映射主表与动作前缀执行真实 CRUD。
func handleGenericAction(currentActionRequest *dispatch.Request) {
	table := controllerTable(currentActionRequest.ControllerName)
	if table != "" && hasColumn(currentActionRequest.DB(), table, "id") {
		text := strings.ToLower(currentActionRequest.Action)
		switch {
		case strings.Contains(text, "list") || strings.Contains(text, "tree"):
			listTable(currentActionRequest, table, nil)
		case strings.Contains(text, "add") || strings.Contains(text, "create") || strings.Contains(text, "save"):
			createTable(currentActionRequest, table)
		case strings.Contains(text, "edit") || strings.Contains(text, "update"):
			updateTable(currentActionRequest, table)
		case strings.Contains(text, "del") || strings.Contains(text, "remove"):
			deleteTable(currentActionRequest, table)
		case strings.Contains(text, "get") || strings.Contains(text, "detail"):
			getTable(currentActionRequest, table)
		default:
			dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"action": currentActionRequest.Action, "controller": currentActionRequest.ControllerName, "handled": true})
		}
		return
	}
	dispatch.RespondOK(currentActionRequest.Controller, map[string]interface{}{"action": currentActionRequest.Action, "controller": currentActionRequest.ControllerName, "handled": true})
}

func controllerTable(ctrl string) string {
	switch ctrl {
	case "TaskPlan":
		return "task_plan_list"
	case "FcxWebJournal":
		return "system_journal"
	case "SystemImage":
		return "system_imge"
	case "Alarm":
		return "alarm_trigger"
	case "AlarmNotice":
		return "alarm_notice"
	case "SSE":
		return "runtime_log_event"
	}
	return ""
}

func init() {
	dispatch.SetProtocolHandler(handleProtocolCRUD)
	dispatch.SetGenericHandler(handleGenericAction)
}
