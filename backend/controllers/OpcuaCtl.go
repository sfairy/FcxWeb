// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"path/filepath"
	"strconv"
	"strings"

	"ISMServer/config"
	"ISMServer/models"

	"github.com/beego/beego/v2/server/web"
	"gopkg.in/ini.v1"
)

type OPCUAController struct {
	web.Controller
}

// ModelDataAdd 新增 OPC UA 点位数据
func (c *OPCUAController) ModelDataAdd() {
	var m models.OpcuaDevicesDataModel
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

// ModelDataDel 删除 OPC UA 点位数据
func (c *OPCUAController) ModelDataDel() {
	id := c.GetString("id")
	if id == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id required"}
		c.ServeJSON()
		return
	}
	m, err := models.FindOpcuaDevicesDataModelByID(id)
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

// ModelDataEdit 编辑 OPC UA 点位数据
func (c *OPCUAController) ModelDataEdit() {
	var m models.OpcuaDevicesDataModel
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &m); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	old, err := models.FindOpcuaDevicesDataModelByID(c.GetString("id"))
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

// ModelDataList 分页查询 OPC UA 点位数据列表
func (c *OPCUAController) ModelDataList() {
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
	list, total, err := models.ListOpcuaDevicesDataModel(page, size, filters)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// NodeIDImport 导入 OPC UA NodeID 点位（批量）
func (c *OPCUAController) NodeIDImport() {
	var items []models.OpcuaDevicesDataModel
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

// SetOpcuaServerConfig 保存 OPC UA 服务端发布配置（conf/opcuaserver.conf，opcua_publish_* 键）
func (c *OPCUAController) SetOpcuaServerConfig() {
	var body map[string]interface{}
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &body); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	f := ini.Empty()
	s, err := f.NewSection("")
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	for k, v := range body {
		if !strings.HasPrefix(k, "opcua_publish_") {
			continue
		}
		var sVal string
		switch val := v.(type) {
		case string:
			sVal = val
		case bool:
			if val {
				sVal = "true"
			} else {
				sVal = "false"
			}
		case float64:
			sVal = strings.TrimRight(strings.TrimRight(strconv.FormatFloat(val, 'f', -1, 64), "0"), ".")
		default:
			continue
		}
		_, _ = s.NewKey(k, sVal)
	}
	if err := f.SaveTo(filepath.Join("conf", "opcuaserver.conf")); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// GetOpcuaServerConfig 读取 OPC UA 服务端发布配置
func (c *OPCUAController) GetOpcuaServerConfig() {
	cfg, err := config.OpcuaServer()
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cfg}
	c.ServeJSON()
}
