// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"ISMServer/models"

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
	if err := models.SimS7ModelAdd(&simS7DataModel); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": simS7DataModel}
	simS7Controller.ServeJSON()
}

// AddS7Model 新增 S7 设备模型下的批量数据点位（同区/偏移去重）
func (simS7Controller *SimS7Controller) AddS7Model() {
	var list []*models.SimS7DataModel
	if err := simS7Controller.BindJSON(&list); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	if len(list) == 0 {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "数据模型无点位"}
		simS7Controller.ServeJSON()
		return
	}
	if err := models.SimS7ModelDataAdd(list); err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list}
	simS7Controller.ServeJSON()
}

// DelS7Data 删除 S7 数据点位
func (simS7Controller *SimS7Controller) DelS7Data() {
	id := simS7Controller.GetString("id")
	if id == "" {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		simS7Controller.ServeJSON()
		return
	}
	if err := models.SimS7ModelDataDel(id); err != nil {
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
	list, _, err := models.SimS7ModelList(0, 0, muid)
	if err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	for _, value := range list {
		if err := models.SimS7ModelDataDel(value.ID); err != nil {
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
	if err := models.SimS7ModelDataEdit(simS7DataModel.ID, &simS7DataModel); err != nil {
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
	if err := models.SimS7ModelUpdate(&simS7DataModel); err != nil {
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
	list, total, err := models.SimS7ModelDataList(page, size, simS7Controller.GetString("muid"))
	if err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	simS7Controller.ServeJSON()
}

// S7ModelList 分页查询 S7 设备模型点位列表
func (simS7Controller *SimS7Controller) S7ModelList() {
	page, _ := simS7Controller.GetInt("page", 1)
	size, _ := simS7Controller.GetInt("size", 20)
	list, total, err := models.SimS7ModelList(page, size, simS7Controller.GetString("muid"))
	if err != nil {
		simS7Controller.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		simS7Controller.ServeJSON()
		return
	}
	simS7Controller.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	simS7Controller.ServeJSON()
}
