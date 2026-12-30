// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"github.com/beego/beego/v2/server/web"

	"ISMServer/models"
	"ISMServer/native"
)

type CustomDataController struct {
	web.Controller
}

// AddCustomData 新增自定义数据
func (c *CustomDataController) AddCustomData() {
	var d models.CustomData
	if err := native.SonicUnmarshal(c.Ctx.Input.RequestBody, &d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	d.ID = 0
	if d.Uuid == "" {
		d.Uuid = models.RandString(16)
	}
	if err := models.CustomDataAdd(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// DelCustomData 删除自定义数据
func (c *CustomDataController) DelCustomData() {
	id, _ := c.GetInt("id")
	if id <= 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.CustomDataDel(uint(id)); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// EditCustomData 编辑自定义数据
func (c *CustomDataController) EditCustomData() {
	var d models.CustomData
	if err := native.SonicUnmarshal(c.Ctx.Input.RequestBody, &d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if d.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.CustomDataEdit(&d); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": d}
	c.ServeJSON()
}

// GetCustomDataList 分页查询自定义数据列表
func (c *CustomDataController) GetCustomDataList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.CustomDataList(page, size, c.GetString("project_uuid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}
