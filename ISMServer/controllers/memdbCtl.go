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
func (c *MemDbController) GetMemData() {
	key := c.GetString("key")
	memDbMu.RLock()
	v, ok := memDbMap[key]
	memDbMu.RUnlock()
	if !ok {
		c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": nil, "exists": false}
		c.ServeJSON()
		return
	}
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": v, "exists": true}
	c.ServeJSON()
}

// SetMemData 写入内存数据（value 为任意 JSON 值）
func (c *MemDbController) SetMemData() {
	key := c.GetString("key")
	if key == "" {
		key = string(c.Ctx.Input.RequestBody)
	}
	var params struct {
		Key   string          `json:"key"`
		Value json.RawMessage `json:"value"`
	}
	if err := json.Unmarshal(c.Ctx.Input.RequestBody, &params); err != nil {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		c.ServeJSON()
		return
	}
	if params.Key != "" {
		key = params.Key
	}
	if key == "" {
		c.Data["json"] = map[string]interface{}{"code": 1, "msg": "key 不能为空"}
		c.ServeJSON()
		return
	}
	var val interface{}
	if len(params.Value) > 0 {
		if err := json.Unmarshal(params.Value, &val); err != nil {
			c.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			c.ServeJSON()
			return
		}
	}
	memDbMu.Lock()
	memDbMap[key] = val
	memDbMu.Unlock()
	c.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	c.ServeJSON()
}
