// Package controllers —— ISMServer 逆向还原。
// 依据: analysis/symbols.json（pclntab 符号）、analysis/schema.sql（ism.db）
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
	key := memDbController.GetString("key")
	memDbMu.RLock()
	item, ok := memDbMap[key]
	memDbMu.RUnlock()
	if !ok {
		memDbController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": nil, "exists": false}
		memDbController.ServeJSON()
		return
	}
	memDbController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": item, "exists": true}
	memDbController.ServeJSON()
}

// SetMemData 写入内存数据（value 为任意 JSON 值）
func (memDbController *MemDbController) SetMemData() {
	key := memDbController.GetString("key")
	if key == "" {
		key = string(memDbController.Ctx.Input.RequestBody)
	}
	var params struct {
		Key   string          `json:"key"`
		Value json.RawMessage `json:"value"`
	}
	if err := json.Unmarshal(memDbController.Ctx.Input.RequestBody, &params); err != nil {
		memDbController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		memDbController.ServeJSON()
		return
	}
	if params.Key != "" {
		key = params.Key
	}
	if key == "" {
		memDbController.Data["json"] = map[string]interface{}{"code": 1, "msg": "key 不能为空"}
		memDbController.ServeJSON()
		return
	}
	var val interface{}
	if len(params.Value) > 0 {
		if err := json.Unmarshal(params.Value, &val); err != nil {
			memDbController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			memDbController.ServeJSON()
			return
		}
	}
	memDbMu.Lock()
	memDbMap[key] = val
	memDbMu.Unlock()
	memDbController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	memDbController.ServeJSON()
}
