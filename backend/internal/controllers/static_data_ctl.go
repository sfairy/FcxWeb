// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/models"
)

type StaticDataController struct {
	web.Controller
}

// AddStaticData 新增静态数据
func (staticDataController *StaticDataController) AddStaticData() {
	var staticData models.StaticData
	if err := json.Unmarshal(staticDataController.Ctx.Input.RequestBody, &staticData); err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticData.ID = 0
	if staticData.Uuid == "" {
		staticData.Uuid = service.RandString(16)
	}
	if err := service.StaticDataAdd(&staticData); err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": staticData}
	staticDataController.ServeJSON()
}

// DelStaticData 删除静态数据
func (staticDataController *StaticDataController) DelStaticData() {
	recordID, _ := staticDataController.GetInt("id")
	if recordID <= 0 {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		staticDataController.ServeJSON()
		return
	}
	if err := service.StaticDataDel(uint(recordID)); err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	staticDataController.ServeJSON()
}

// EditStaticData 编辑静态数据
func (staticDataController *StaticDataController) EditStaticData() {
	var staticData models.StaticData
	if err := json.Unmarshal(staticDataController.Ctx.Input.RequestBody, &staticData); err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	if staticData.ID == 0 {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		staticDataController.ServeJSON()
		return
	}
	if err := service.StaticDataEdit(&staticData); err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": staticData}
	staticDataController.ServeJSON()
}

// StaticDataList 分页查询静态数据列表
func (staticDataController *StaticDataController) StaticDataList() {
	page, _ := staticDataController.GetInt("page", 1)
	size, _ := staticDataController.GetInt("size", 20)
	staticList, total, err := service.StaticDataList(page, size, staticDataController.GetString("project_uuid"))
	if err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": staticList, "total": total}
	staticDataController.ServeJSON()
}
