// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/json"
	"sync"

	"github.com/beego/beego/v2/server/web"
)

type MemDbController struct {
	web.Controller
}

// memDb 进程内 KV 存储（SetMemData/GetMemData）
var (
	memDbMu  sync.RWMutex
	memDbMap = map[string]interface{}{}
)

// GetMemData 按 key 读取内存数据
func (memDbController *MemDbController) GetMemData() {
	memKey := memDbController.GetString("key")
	memDbMu.RLock()
	memItem, ok := memDbMap[memKey]
	memDbMu.RUnlock()
	if !ok {
		memDbController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": nil, "exists": false}
		memDbController.ServeJSON()
		return
	}
	memDbController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": memItem, "exists": true}
	memDbController.ServeJSON()
}

// SetMemData 写入内存数据（value 为任意 JSON 值）
func (memDbController *MemDbController) SetMemData() {
	memKey := memDbController.GetString("key")
	if memKey == "" {
		memKey = string(memDbController.Ctx.Input.RequestBody)
	}
	var memParams struct {
		Key   string          `json:"key"`
		Value json.RawMessage `json:"value"`
	}
	if err := json.Unmarshal(memDbController.Ctx.Input.RequestBody, &memParams); err != nil {
		memDbController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		memDbController.ServeJSON()
		return
	}
	if memParams.Key != "" {
		memKey = memParams.Key
	}
	if memKey == "" {
		memDbController.Data["json"] = map[string]interface{}{"code": 1, "msg": "key 不能为空"}
		memDbController.ServeJSON()
		return
	}
	var memValue interface{}
	if len(memParams.Value) > 0 {
		if err := json.Unmarshal(memParams.Value, &memValue); err != nil {
			memDbController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			memDbController.ServeJSON()
			return
		}
	}
	memDbMu.Lock()
	memDbMap[memKey] = memValue
	memDbMu.Unlock()
	memDbController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	memDbController.ServeJSON()
}
