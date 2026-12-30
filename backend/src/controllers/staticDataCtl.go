// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/models"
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
		staticData.Uuid = models.RandString(16)
	}
	if err := models.StaticDataAdd(&staticData); err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": staticData}
	staticDataController.ServeJSON()
}

// DelStaticData 删除静态数据
func (staticDataController *StaticDataController) DelStaticData() {
	id, _ := staticDataController.GetInt("id")
	if id <= 0 {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		staticDataController.ServeJSON()
		return
	}
	if err := models.StaticDataDel(uint(id)); err != nil {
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
	if err := models.StaticDataEdit(&staticData); err != nil {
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
	list, total, err := models.StaticDataList(page, size, staticDataController.GetString("project_uuid"))
	if err != nil {
		staticDataController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		staticDataController.ServeJSON()
		return
	}
	staticDataController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	staticDataController.ServeJSON()
}
