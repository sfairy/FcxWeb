// Package controllers —— ISMServer 逆向还原（PluginCtl.go）。
// 插件管理响应辅助。
package controllers

// pluginResp 组装插件接口响应（code/msg/data 三段式）
func pluginResp(code int, messageText string, payloadData interface{}) map[string]interface{} {
	resp := map[string]interface{}{"code": code, "msg": messageText}
	if payloadData != nil {
		resp["data"] = payloadData
	}
	return resp
}
