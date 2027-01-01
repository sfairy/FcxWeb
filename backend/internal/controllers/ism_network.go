// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"fcxweb/backend/internal/service"
	"os"
	"path/filepath"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/models"
)

type ISMNetworkController struct {
	web.Controller
}

// AddOutConnect 新增外联
func (iSMNetworkController *ISMNetworkController) AddOutConnect() {
	var conn models.OutConnectList
	if err := json.Unmarshal(iSMNetworkController.Ctx.Input.RequestBody, &conn); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	if conn.OutConnectName == "" || conn.IpAddress == "" {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "外联名称与目标地址不能为空"}
		iSMNetworkController.ServeJSON()
		return
	}
	if conn.Uuid == "" {
		conn.Uuid = service.RandString(16)
	}
	if err := service.AddConnect(&conn); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	iSMNetworkController.ServeJSON()
}

// DelOutConnect 删除外联
func (iSMNetworkController *ISMNetworkController) DelOutConnect() {
	recordID, _ := iSMNetworkController.GetInt("id")
	if recordID <= 0 {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		iSMNetworkController.ServeJSON()
		return
	}
	if err := service.DelConnectOut(uint(recordID)); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iSMNetworkController.ServeJSON()
}

// EditOutConnect 编辑外联
func (iSMNetworkController *ISMNetworkController) EditOutConnect() {
	var conn models.OutConnectList
	if err := json.Unmarshal(iSMNetworkController.Ctx.Input.RequestBody, &conn); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	if conn.ID == 0 {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		iSMNetworkController.ServeJSON()
		return
	}
	if err := service.EditConnect(&conn); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	iSMNetworkController.ServeJSON()
}

// GetConnectOut 按主键查询单条外联
func (iSMNetworkController *ISMNetworkController) GetConnectOut() {
	recordID, _ := iSMNetworkController.GetInt("id")
	if recordID <= 0 {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		iSMNetworkController.ServeJSON()
		return
	}
	conn, err := service.FindOutConnectListByID(recordID)
	if err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": conn}
	iSMNetworkController.ServeJSON()
}

// GetInConnectList 分页查询外联列表（入向连接清单）
func (iSMNetworkController *ISMNetworkController) GetInConnectList() {
	page, _ := iSMNetworkController.GetInt("page", 1)
	size, _ := iSMNetworkController.GetInt("size", 20)
	connectList, total, err := service.GetConnectOutList(page, size, iSMNetworkController.GetString("project_uuid"))
	if err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": connectList, "total": total}
	iSMNetworkController.ServeJSON()
}

// OptOutConnect 启用/停用外联
func (iSMNetworkController *ISMNetworkController) OptOutConnect() {
	recordID, _ := iSMNetworkController.GetInt("id")
	if recordID <= 0 {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": "id 不能为空"}
		iSMNetworkController.ServeJSON()
		return
	}
	isEnable, _ := iSMNetworkController.GetInt("is_enable")
	if err := service.EditConnectStatus(uint(recordID), isEnable == 1); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iSMNetworkController.ServeJSON()
}

// nodeConfigFile 节点配置文件路径
const nodeConfigFile = "conf/nodeconfig.json"

// GetNodeConfig 读取节点配置（conf/nodeconfig.json）
func (iSMNetworkController *ISMNetworkController) GetNodeConfig() {
	content, err := os.ReadFile(nodeConfigFile)
	if err != nil {
		if os.IsNotExist(err) {
			iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{}}
			iSMNetworkController.ServeJSON()
			return
		}
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	var cfg map[string]interface{}
	if err := json.Unmarshal(content, &cfg); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": cfg}
	iSMNetworkController.ServeJSON()
}

// SetNodeConfig 保存节点配置到 conf/nodeconfig.json（原子写回）
func (iSMNetworkController *ISMNetworkController) SetNodeConfig() {
	var cfg map[string]interface{}
	if err := json.Unmarshal(iSMNetworkController.Ctx.Input.RequestBody, &cfg); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	payload, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	if err := os.MkdirAll(filepath.Dir(nodeConfigFile), 0o755); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	scratchValue := nodeConfigFile + ".tmp"
	if err := os.WriteFile(scratchValue, payload, 0o644); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	if err := os.Rename(scratchValue, nodeConfigFile); err != nil {
		iSMNetworkController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		iSMNetworkController.ServeJSON()
		return
	}
	iSMNetworkController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	iSMNetworkController.ServeJSON()
}
