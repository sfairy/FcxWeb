// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"

	"github.com/beego/beego/v2/server/web"

	"ISMServer/middleware"
	"ISMServer/redundancy"
	"ISMServer/runstate"
)

type RedundancyController struct {
	web.Controller
}

// redundancyMgr 全局冗余管理器（懒初始化，与主循环共用一个实例）
var redundancyMgr *redundancy.Manager

// getRedundancyMgr 返回全局冗余管理器（首次调用时创建）
func getRedundancyMgr() *redundancy.Manager {
	if redundancyMgr == nil {
		redundancyMgr = redundancy.NewManager()
	}
	return redundancyMgr
}

// Live 心跳上报接口：对端节点探测本节点存活
func (c *RedundancyController) Live() {
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{
		"active": runstate.IsActive(),
		"state":  runstate.Active(),
	}}
	c.ServeJSON()
}

// Ready 就绪探测：本节点是否已具备接管条件（未启用冗余时恒就绪）
func (c *RedundancyController) Ready() {
	cfg := redundancy.LoadConfig()
	ready := !cfg.Enabled || runstate.IsActive()
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{
		"ready":  ready,
		"active": runstate.IsActive(),
	}}
	c.ServeJSON()
}

// SaveConfig 保存冗余配置并即时应用到管理器
func (c *RedundancyController) SaveConfig() {
	var cfg redundancy.Config
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &cfg); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := redundancy.SaveConfig(cfg); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if err := getRedundancyMgr().ApplyConfig(cfg); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}

// Status 返回当前冗余状态快照
func (c *RedundancyController) Status() {
	st := getRedundancyMgr().Snapshot()
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": st}
	c.ServeJSON()
}

// Switchover 主备手动切换：force 为 true 时忽略防抖直接切主
func (c *RedundancyController) Switchover() {
	if !c.isAdmin() {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "无权限"}
		c.ServeJSON()
		return
	}
	role := c.GetString("role")
	if role == "" {
		role = redundancy.RolePrimary
	}
	if err := getRedundancyMgr().Switch(role, true); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": getRedundancyMgr().Snapshot()}
	c.ServeJSON()
}

// isAdmin 判断当前请求者是否管理员（JWT 声明 Admin 或 Role=admin）
func (c *RedundancyController) isAdmin() bool {
	claims := middleware.GetClaims(c.Ctx.Request)
	return claims != nil && (claims.Admin || claims.Role == "admin")
}
