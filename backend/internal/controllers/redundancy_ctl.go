// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"time"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/redundancy"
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

// Live 心跳上报接口：返回原程序的扁平 {"active","mode","status","time"} 结构。
func (redundancyController *RedundancyController) Live() {
	mode := redundancy.LoadConfig().PreferredRole
	if mode == "" {
		mode = redundancy.RolePrimary
	}
	status := "running"
	if !lifecycle.IsActive() {
		status = "standby"
	}
	redundancyController.Data["json"] = map[string]interface{}{
		"active": lifecycle.IsActive(),
		"mode":   mode,
		"status": status,
		"time":   time.Now().Format(time.RFC3339Nano),
	}
	redundancyController.ServeJSON()
}

// Ready 就绪探测：原契约返回 {"active","status"} 扁平结构。
func (redundancyController *RedundancyController) Ready() {
	cfg := redundancy.LoadConfig()
	ready := !cfg.Enabled || lifecycle.IsActive()
	status := "ready"
	if !ready {
		status = "not_ready"
	}
	redundancyController.Data["json"] = map[string]interface{}{
		"active": lifecycle.IsActive(),
		"status": status,
	}
	redundancyController.ServeJSON()
}

// SaveConfig 保存冗余配置并即时应用到管理器
func (redundancyController *RedundancyController) SaveConfig() {
	var cfg redundancy.Config
	if err := json.Unmarshal(redundancyController.Ctx.Input.RequestBody, &cfg); err != nil {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		redundancyController.ServeJSON()
		return
	}
	if err := redundancy.SaveConfig(cfg); err != nil {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		redundancyController.ServeJSON()
		return
	}
	if err := getRedundancyMgr().ApplyConfig(cfg); err != nil {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		redundancyController.ServeJSON()
		return
	}
	redundancyController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	redundancyController.ServeJSON()
}

// Status 返回当前冗余状态快照（原程序为扁平字段结构）。
func (redundancyController *RedundancyController) Status() {
	st := getRedundancyMgr().Snapshot()
	cfg := redundancy.LoadConfig()
	status := "Running"
	if !st.Active {
		status = "Standby"
	}
	peerStatus := "Disconnected"
	if st.PeerAlive {
		peerStatus = "Connected"
	}
	mode := cfg.PreferredRole
	if mode == "" {
		mode = redundancy.RolePrimary
	}
	cfgView := map[string]interface{}{
		"enabled":                    cfg.Enabled,
		"mode":                       mode,
		"level":                      "cold",
		"failover_timeout_ms":        cfg.HeartbeatTimeoutMs,
		"connection_wait_ms":         cfg.TakeoverDelayMs,
		"recovery_mode":              "auto",
		"primary_address":            cfg.PeerAddr,
		"primary_port":               8081,
		"heartbeat_interval_ms":      cfg.HeartbeatIntervalMs,
		"heartbeat_timeout_ms":       cfg.HeartbeatTimeoutMs,
		"heartbeat_failure_limit":    3,
		"http_connection_timeout_ms": 10000,
		"websocket_timeout_ms":       0,
	}
	redundancyController.Data["json"] = map[string]interface{}{
		"config":                cfgView,
		"current_node_status":   status,
		"redundant_node_status": peerStatus,
		"runtime_active":        st.Active,
		"primary_confirmed":     st.Active,
		"consecutive_failures":  0,
		"heartbeat_target":      "http://" + cfg.PeerAddr + "/redundancy/health",
		"last_heartbeat_at":     st.PeerLastBeat,
	}
	redundancyController.ServeJSON()
}

// Switchover 主备手动切换：force 为 true 时忽略防抖直接切主
func (redundancyController *RedundancyController) Switchover() {
	if !redundancyController.isAdmin() {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": "无权限"}
		redundancyController.ServeJSON()
		return
	}
	role := redundancyController.GetString("role")
	if role == "" {
		role = redundancy.RolePrimary
	}
	if err := getRedundancyMgr().Switch(role, true); err != nil {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		redundancyController.ServeJSON()
		return
	}
	redundancyController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": getRedundancyMgr().Snapshot()}
	redundancyController.ServeJSON()
}

// isAdmin 判断当前请求者是否管理员（JWT 声明 Admin 或 Role=admin）
func (redundancyController *RedundancyController) isAdmin() bool {
	claims := middleware.GetClaims(redundancyController.Ctx.Request)
	return claims != nil && (claims.Admin || claims.Role == "admin")
}
