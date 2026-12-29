// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"ISMServer/models"

	"github.com/beego/beego/v2/server/web"
)

type IEC61850Controller struct {
	web.Controller
}

// ModelDataAdd 新增 IEC61850 点位数据
func (c *IEC61850Controller) ModelDataAdd() {
	var m models.Iec61850DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	m.ID = 0
	if err := m.Create(); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": m}
	c.ServeJSON()
}

// ModelDataDel 删除 IEC61850 点位数据
func (c *IEC61850Controller) ModelDataDel() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		c.ServeJSON()
		return
	}
	m, err := models.FindIec61850DevicesDataModelByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := m.Delete(); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelDataEdit 编辑 IEC61850 点位数据
func (c *IEC61850Controller) ModelDataEdit() {
	var m models.Iec61850DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	old, err := models.FindIec61850DevicesDataModelByID(c.GetString("id"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	m.ID = old.ID
	if err := m.Update(); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// ModelDataList 分页查询 IEC61850 点位数据列表
func (c *IEC61850Controller) ModelDataList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	filters := map[string]interface{}{}
	if v := c.GetString("name"); v != "" {
		filters["name"] = "~" + v
	}
	if v := c.GetString("uuid"); v != "" {
		filters["uuid"] = v
	}
	if v := c.GetString("muid"); v != "" {
		filters["muid"] = v
	}
	list, total, err := models.ListIec61850DevicesDataModel(page, size, filters)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// NodeIDImport 导入 IEC61850 NodeID 点位（批量）
func (c *IEC61850Controller) NodeIDImport() {
	var items []models.Iec61850DevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &items); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	fail := 0
	for i := range items {
		items[i].ID = 0
		if err := items[i].Create(); err != nil {
			fail++
		}
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "total": len(items), "fail": fail}
	c.ServeJSON()
}
