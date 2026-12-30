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
func (c *StaticDataController) AddStaticData() {
	var d models.StaticData
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	d.ID = 0
	if d.Uuid == "" {
		d.Uuid = models.RandString(16)
	}
	if err := models.StaticDataAdd(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// DelStaticData 删除静态数据
func (c *StaticDataController) DelStaticData() {
	id, _ := c.GetInt("id")
	if id <= 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.StaticDataDel(uint(id)); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// EditStaticData 编辑静态数据
func (c *StaticDataController) EditStaticData() {
	var d models.StaticData
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if d.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.StaticDataEdit(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// StaticDataList 分页查询静态数据列表
func (c *StaticDataController) StaticDataList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.StaticDataList(page, size, c.GetString("project_uuid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}
