// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"
	"os"
	"path/filepath"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/models"
)

type FcxWebNetworkController struct {
	web.Controller
}

// AddOutConnect 新增外联
func (fcxwebNetworkController *FcxWebNetworkController) AddOutConnect() {
	var conn models.OutConnectList
	if err := json.Unmarshal(fcxwebNetworkController.Ctx.Input.RequestBody, &conn); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if conn.OutConnectName == "" || conn.IpAddress == "" {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "外联名称与目标地址不能为空"}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if conn.Uuid == "" {
		conn.Uuid = service.RandString(16)
	}
	if err := service.AddConnect(&conn); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	fcxwebNetworkController.ServeJSON()
}

// DelOutConnect 删除外联
func (fcxwebNetworkController *FcxWebNetworkController) DelOutConnect() {
	recordID, _ := fcxwebNetworkController.GetInt("id")
	if recordID <= 0 {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if err := service.DelConnectOut(uint(recordID)); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	fcxwebNetworkController.ServeJSON()
}

// EditOutConnect 编辑外联
func (fcxwebNetworkController *FcxWebNetworkController) EditOutConnect() {
	var conn models.OutConnectList
	if err := json.Unmarshal(fcxwebNetworkController.Ctx.Input.RequestBody, &conn); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if conn.ID == 0 {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if err := service.EditConnect(&conn); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	fcxwebNetworkController.ServeJSON()
}

// GetConnectOut 按主键查询单条外联
func (fcxwebNetworkController *FcxWebNetworkController) GetConnectOut() {
	recordID, _ := fcxwebNetworkController.GetInt("id")
	if recordID <= 0 {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		fcxwebNetworkController.ServeJSON()
		return
	}
	conn, err := service.FindOutConnectListByID(recordID)
	if err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	fcxwebNetworkController.ServeJSON()
}

// GetInConnectList 分页查询外联列表（入向连接清单）
func (fcxwebNetworkController *FcxWebNetworkController) GetInConnectList() {
	page, _ := fcxwebNetworkController.GetInt("page", 1)
	size, _ := fcxwebNetworkController.GetInt("size", 20)
	connectList, total, err := service.GetConnectOutList(page, size, fcxwebNetworkController.GetString("project_uuid"))
	if err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": connectList, "total": total}
	fcxwebNetworkController.ServeJSON()
}

// OptOutConnect 启用/停用外联
func (fcxwebNetworkController *FcxWebNetworkController) OptOutConnect() {
	recordID, _ := fcxwebNetworkController.GetInt("id")
	if recordID <= 0 {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		fcxwebNetworkController.ServeJSON()
		return
	}
	isEnable, _ := fcxwebNetworkController.GetInt("is_enable")
	if err := service.EditConnectStatus(uint(recordID), isEnable == 1); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	fcxwebNetworkController.ServeJSON()
}

// nodeConfigFile 节点配置文件路径
const nodeConfigFile = "conf/nodeconfig.json"

// GetNodeConfig 读取节点配置（conf/nodeconfig.json）
func (fcxwebNetworkController *FcxWebNetworkController) GetNodeConfig() {
	content, err := os.ReadFile(nodeConfigFile)
	if err != nil {
		if os.IsNotExist(err) {
			fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{}}
			fcxwebNetworkController.ServeJSON()
			return
		}
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	var cfg map[string]interface{}
	if err := json.Unmarshal(content, &cfg); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cfg}
	fcxwebNetworkController.ServeJSON()
}

// SetNodeConfig 保存节点配置到 conf/nodeconfig.json（原子写回）
func (fcxwebNetworkController *FcxWebNetworkController) SetNodeConfig() {
	var cfg map[string]interface{}
	if err := json.Unmarshal(fcxwebNetworkController.Ctx.Input.RequestBody, &cfg); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	payload, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if err := os.MkdirAll(filepath.Dir(nodeConfigFile), 0o755); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	scratchValue := nodeConfigFile + ".tmp"
	if err := os.WriteFile(scratchValue, payload, 0o644); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	if err := os.Rename(scratchValue, nodeConfigFile); err != nil {
		fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		fcxwebNetworkController.ServeJSON()
		return
	}
	fcxwebNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	fcxwebNetworkController.ServeJSON()
}
