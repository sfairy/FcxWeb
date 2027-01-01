// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"fcxweb/backend/internal/service"
	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/native"
)

type CustomDataController struct {
	web.Controller
}

// AddCustomData 新增自定义数据
func (customDataController *CustomDataController) AddCustomData() {
	var customData models.CustomData
	if err := native.SonicUnmarshal(customDataController.Ctx.Input.RequestBody, &customData); err != nil {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		customDataController.ServeJSON()
		return
	}
	customData.ID = 0
	if customData.Uuid == "" {
		customData.Uuid = service.RandString(16)
	}
	if err := service.CustomDataAdd(&customData); err != nil {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		customDataController.ServeJSON()
		return
	}
	customDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": customData}
	customDataController.ServeJSON()
}

// DelCustomData 删除自定义数据
func (customDataController *CustomDataController) DelCustomData() {
	recordID, _ := customDataController.GetInt("id")
	if recordID <= 0 {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		customDataController.ServeJSON()
		return
	}
	if err := service.CustomDataDel(uint(recordID)); err != nil {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		customDataController.ServeJSON()
		return
	}
	customDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	customDataController.ServeJSON()
}

// EditCustomData 编辑自定义数据
func (customDataController *CustomDataController) EditCustomData() {
	var customData models.CustomData
	if err := native.SonicUnmarshal(customDataController.Ctx.Input.RequestBody, &customData); err != nil {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		customDataController.ServeJSON()
		return
	}
	if customData.ID == 0 {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		customDataController.ServeJSON()
		return
	}
	if err := service.CustomDataEdit(&customData); err != nil {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		customDataController.ServeJSON()
		return
	}
	customDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": customData}
	customDataController.ServeJSON()
}

// GetCustomDataList 分页查询自定义数据列表
func (customDataController *CustomDataController) GetCustomDataList() {
	page, _ := customDataController.GetInt("page", 1)
	size, _ := customDataController.GetInt("size", 20)
	customList, total, err := service.CustomDataList(page, size, customDataController.GetString("project_uuid"))
	if err != nil {
		customDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		customDataController.ServeJSON()
		return
	}
	customDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": customList, "total": total}
	customDataController.ServeJSON()
}
