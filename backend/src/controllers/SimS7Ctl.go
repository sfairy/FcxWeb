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
func (c *SimS7Controller) AddS7Data() {
	var d models.SimS7DataModel
	if err := c.BindJSON(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := models.SimS7ModelAdd(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// AddS7Model 新增 S7 设备模型下的批量数据点位（同区/偏移去重）
func (c *SimS7Controller) AddS7Model() {
	var list []*models.SimS7DataModel
	if err := c.BindJSON(&list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if len(list) == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "数据模型无点位"}
		c.ServeJSON()
		return
	}
	if err := models.SimS7ModelDataAdd(list); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list}
	c.ServeJSON()
}

// DelS7Data 删除 S7 数据点位
func (c *SimS7Controller) DelS7Data() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.SimS7ModelDataDel(id); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// DelS7Model 删除 S7 设备模型下全部数据点位
func (c *SimS7Controller) DelS7Model() {
	muid := c.GetString("muid")
	if muid == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "muid 不能为空"}
		c.ServeJSON()
		return
	}
	list, _, err := models.SimS7ModelList(0, 0, muid)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	for _, d := range list {
		if err := models.SimS7ModelDataDel(d.ID); err != nil {
			c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			c.ServeJSON()
			return
		}
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// EditS7Data 更新 S7 数据点位
func (c *SimS7Controller) EditS7Data() {
	var d models.SimS7DataModel
	if err := c.BindJSON(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if d.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.SimS7ModelDataEdit(d.ID, &d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// EditS7Model 更新 S7 设备模型点位（按主键）
func (c *SimS7Controller) EditS7Model() {
	var d models.SimS7DataModel
	if err := c.BindJSON(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if d.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.SimS7ModelUpdate(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// S7DataList 分页查询 S7 数据点位列表
func (c *SimS7Controller) S7DataList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.SimS7ModelDataList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// S7ModelList 分页查询 S7 设备模型点位列表
func (c *SimS7Controller) S7ModelList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.SimS7ModelList(page, size, c.GetString("muid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}
