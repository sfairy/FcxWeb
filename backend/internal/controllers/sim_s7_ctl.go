// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"

	"github.com/beego/beego/v2/server/web"
)

type SimS7Controller struct {
	web.Controller
}

// AddS7Data 新增 S7 数据点位
func (simS7Controller *SimS7Controller) AddS7Data() {
	var simS7DataModel models.SimS7DataModel
	if err := simS7Controller.BindJSON(&simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	if err := service.SimS7ModelAdd(&simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": simS7DataModel}
	simS7Controller.ServeJSON()
}

// AddS7Model 新增 S7 设备模型下的批量数据点位（同区/偏移去重）
func (simS7Controller *SimS7Controller) AddS7Model() {
	var simS7DataModelList []*models.SimS7DataModel
	if err := simS7Controller.BindJSON(&simS7DataModelList); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	if len(simS7DataModelList) == 0 {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "数据模型无点位"}
		simS7Controller.ServeJSON()
		return
	}
	if err := service.SimS7ModelDataAdd(simS7DataModelList); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": simS7DataModelList}
	simS7Controller.ServeJSON()
}

// DelS7Data 删除 S7 数据点位
func (simS7Controller *SimS7Controller) DelS7Data() {
	delID := simS7Controller.GetString("id")
	if delID == "" {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		simS7Controller.ServeJSON()
		return
	}
	if err := service.SimS7ModelDataDel(delID); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	simS7Controller.ServeJSON()
}

// DelS7Model 删除 S7 设备模型下全部数据点位
func (simS7Controller *SimS7Controller) DelS7Model() {
	muid := simS7Controller.GetString("muid")
	if muid == "" {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "muid 不能为空"}
		simS7Controller.ServeJSON()
		return
	}
	modelList, _, err := service.SimS7ModelList(0, 0, muid)
	if err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	for _, modelValue := range modelList {
		if err := service.SimS7ModelDataDel(modelValue.ID); err != nil {
			simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			simS7Controller.ServeJSON()
			return
		}
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	simS7Controller.ServeJSON()
}

// EditS7Data 更新 S7 数据点位
func (simS7Controller *SimS7Controller) EditS7Data() {
	var simS7DataModel models.SimS7DataModel
	if err := simS7Controller.BindJSON(&simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	if simS7DataModel.ID == 0 {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		simS7Controller.ServeJSON()
		return
	}
	if err := service.SimS7ModelDataEdit(simS7DataModel.ID, &simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": simS7DataModel}
	simS7Controller.ServeJSON()
}

// EditS7Model 更新 S7 设备模型点位（按主键）
func (simS7Controller *SimS7Controller) EditS7Model() {
	var simS7DataModel models.SimS7DataModel
	if err := simS7Controller.BindJSON(&simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	if simS7DataModel.ID == 0 {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		simS7Controller.ServeJSON()
		return
	}
	if err := service.SimS7ModelUpdate(&simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": simS7DataModel}
	simS7Controller.ServeJSON()
}

// S7DataList 分页查询 S7 数据点位列表
func (simS7Controller *SimS7Controller) S7DataList() {
	page, _ := simS7Controller.GetInt("page", 1)
	size, _ := simS7Controller.GetInt("size", 20)
	controllerList, total, err := service.SimS7ModelDataList(page, size, simS7Controller.GetString("muid"))
	if err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": controllerList, "total": total}
	simS7Controller.ServeJSON()
}

// S7ModelList 分页查询 S7 设备模型点位列表
func (simS7Controller *SimS7Controller) S7ModelList() {
	page, _ := simS7Controller.GetInt("page", 1)
	size, _ := simS7Controller.GetInt("size", 20)
	modelList, total, err := service.SimS7ModelList(page, size, simS7Controller.GetString("muid"))
	if err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": modelList, "total": total}
	simS7Controller.ServeJSON()
}
