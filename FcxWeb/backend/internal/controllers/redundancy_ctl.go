// Package controllers —— FcxWeb 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（fcxweb.db）
package controllers

import (
	"encoding/json"
	"strings"
	"time"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/backend/internal/lifecycle"
	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/protocol"
	"fcxweb/backend/internal/redundancy"
	"fcxweb/backend/internal/task"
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

// ProtocolStatus 返回全部协议实例运行状态快照（供运维/诊断查询）。
func (redundancyController *RedundancyController) ProtocolStatus() {
	redundancyController.Data["json"] = map[string]interface{}{
		"code": 0,
		"data": protocol.ProtocolStatuses(),
	}
	redundancyController.ServeJSON()
}

// TaskStatus 返回全部后台任务运行态快照（管理员运维查询）。
func (redundancyController *RedundancyController) TaskStatus() {
	if !redundancyController.isAdmin() {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": "无权限"}
		redundancyController.ServeJSON()
		return
	}
	statuses := task.TaskStatuses()
	running := 0
	stopped := 0
	panics := 0
	for _, item := range statuses {
		if item.Running {
			running++
		}
		if item.Stopped {
			stopped++
		}
		panics += item.Panics
	}
	redundancyController.Data["json"] = map[string]interface{}{
		"code": 0,
		"data": map[string]interface{}{
			"total": len(statuses), "running": running, "stopped": stopped, "panics": panics,
			"tasks": statuses,
		},
	}
	redundancyController.ServeJSON()
}

// ProtocolControl 运维控制协议实例：action=start|stop|reload，可指定 name（为空表示全部）。
func (redundancyController *RedundancyController) ProtocolControl() {
	if !redundancyController.isAdmin() {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": "无权限"}
		redundancyController.ServeJSON()
		return
	}
	var req struct {
		Name   string `json:"name"`
		Action string `json:"action"`
	}
	if err := json.Unmarshal(redundancyController.Ctx.Input.RequestBody, &req); err != nil {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		redundancyController.ServeJSON()
		return
	}
	name := strings.TrimSpace(req.Name)
	action := strings.ToLower(strings.TrimSpace(req.Action))
	manager := protocol.Lifecycle()
	var err error
	switch action {
	case "start":
		if name == "" {
			err = manager.Start()
		} else {
			err = manager.StartOne(name)
		}
	case "stop":
		if name == "" {
			err = manager.Stop()
		} else {
			err = manager.StopOne(name)
		}
	case "reload":
		err = manager.Reload(name)
	default:
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": "不支持的操作: " + req.Action}
		redundancyController.ServeJSON()
		return
	}
	if err != nil {
		redundancyController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error(), "data": manager.Statuses()}
		redundancyController.ServeJSON()
		return
	}
	redundancyController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": manager.Statuses()}
	redundancyController.ServeJSON()
}

// isAdmin 判断当前请求者是否管理员（JWT 声明 Admin 或 Role=admin）
func (redundancyController *RedundancyController) isAdmin() bool {
	claims := middleware.GetClaims(redundancyController.Ctx.Request)
	return claims != nil && (claims.Admin || claims.Role == "admin")
}
