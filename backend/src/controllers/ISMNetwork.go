// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"os"
	"path/filepath"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/models"
)

type ISMNetworkController struct {
	web.Controller
}

// AddOutConnect 新增外联
func (c *ISMNetworkController) AddOutConnect() {
	var conn models.OutConnectList
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &conn); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if conn.OutConnectName == "" || conn.IpAddress == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "外联名称与目标地址不能为空"}
		c.ServeJSON()
		return
	}
	if conn.Uuid == "" {
		conn.Uuid = models.RandString(16)
	}
	if err := models.AddConnect(&conn); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	c.ServeJSON()
}

// DelOutConnect 删除外联
func (c *ISMNetworkController) DelOutConnect() {
	id, _ := c.GetInt("id")
	if id <= 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.DelConnectOut(uint(id)); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// EditOutConnect 编辑外联
func (c *ISMNetworkController) EditOutConnect() {
	var conn models.OutConnectList
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &conn); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if conn.ID == 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	if err := models.EditConnect(&conn); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	c.ServeJSON()
}

// GetConnectOut 按主键查询单条外联
func (c *ISMNetworkController) GetConnectOut() {
	id, _ := c.GetInt("id")
	if id <= 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	conn, err := models.FindOutConnectListByID(id)
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	c.ServeJSON()
}

// GetInConnectList 分页查询外联列表（入向连接清单）
func (c *ISMNetworkController) GetInConnectList() {
	page, _ := c.GetInt("page", 1)
	size, _ := c.GetInt("size", 20)
	list, total, err := models.GetConnectOutList(page, size, c.GetString("project_uuid"))
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": list, "total": total}
	c.ServeJSON()
}

// OptOutConnect 启用/停用外联
func (c *ISMNetworkController) OptOutConnect() {
	id, _ := c.GetInt("id")
	if id <= 0 {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		c.ServeJSON()
		return
	}
	isEnable, _ := c.GetInt("is_enable")
	if err := models.EditConnectStatus(uint(id), isEnable == 1); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// nodeConfigFile 节点配置文件路径
const nodeConfigFile = "conf/nodeconfig.json"

// GetNodeConfig 读取节点配置（conf/nodeconfig.json）
func (c *ISMNetworkController) GetNodeConfig() {
	b, err := os.ReadFile(nodeConfigFile)
	if err != nil {
		if os.IsNotExist(err) {
			c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{}}
			c.ServeJSON()
			return
		}
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	var cfg map[string]interface{}
	if err := json.Unmarshal(b, &cfg); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cfg}
	c.ServeJSON()
}

// SetNodeConfig 保存节点配置到 conf/nodeconfig.json（原子写回）
func (c *ISMNetworkController) SetNodeConfig() {
	var cfg map[string]interface{}
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &cfg); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	b, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := os.MkdirAll(filepath.Dir(nodeConfigFile), 0o755); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	tmp := nodeConfigFile + ".tmp"
	if err := os.WriteFile(tmp, b, 0o644); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := os.Rename(tmp, nodeConfigFile); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}
