package dispatch

import (
	"github.com/beego/beego/v2/server/web"
)

func RespondJSON(controller *web.Controller, status int, rawFieldValue interface{}) {
	if status > 0 {
		controller.Ctx.Output.SetStatus(status)
	}
	controller.Data["json"] = rawFieldValue
	_ = controller.ServeJSON()
}

func RespondOK(controller *web.Controller, payloadData interface{}) {
	payload := map[string]interface{}{"code": 1000, "msg": "ok", "data": payloadData}
	if mapping, ok := payloadData.(map[string]interface{}); ok {
		if respondItem, ok := mapping["total"]; ok {
			payload["total"] = respondItem
		}
	}
	RespondJSON(controller, 200, payload)
}

func RespondList(controller *web.Controller, queryRows interface{}, total int64) {
	RespondJSON(controller, 200, map[string]interface{}{
		"code": 1000, "msg": "ok", "total": total,
		"data": map[string]interface{}{
			"items": queryRows, "list": queryRows, "total": total,
		},
	})
}

func RespondErr(controller *web.Controller, messageText string) {
	RespondJSON(controller, 200, map[string]interface{}{"code": -1, "msg": messageText})
}

// Code1010ProjectID 原程序在缺少/无效项目 ID 时返回的业务码 1010
// （见 ResponseTemplates.go 的 /GetFinsDataList、/GetCOMLIDataList、/monitorCopy 等基线响应）。
const Code1010ProjectID = 1010

func RespondErrCode(controller *web.Controller, code int, messageText string) {
	RespondJSON(controller, 200, map[string]interface{}{"code": code, "msg": messageText})
}
