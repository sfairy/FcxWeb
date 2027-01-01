// Package controllers 实现 FcxWeb-Store 的全部 HTTP 接口与 SPA 托管。
package controllers

import (
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/beego/beego/v2/server/web"

	"fcxweb/store/internal/middleware"
	"fcxweb/store/internal/models"
	"fcxweb/store/internal/service"
)

var (
	// Svc 由 app.Main 初始化后注入控制器。
	Svc *service.Service
)

// Init 注入全局业务服务。
func Init(svc *service.Service) { Svc = svc }

type baseController struct {
	web.Controller
}

func (c *baseController) writeJSON(status int, payload interface{}) {
	raw, err := json.Marshal(payload)
	if err != nil {
		raw = []byte(`{"code":-500,"msg":"响应序列化失败"}`)
		status = http.StatusInternalServerError
	}
	c.Ctx.Output.SetStatus(status)
	c.Ctx.Output.Header("Content-Type", "application/json; charset=utf-8")
	c.Ctx.Output.Header("Cache-Control", "no-store")
	_ = c.Ctx.Output.Body(raw)
}

func (c *baseController) rawBody() []byte {
	if c.Ctx.Input != nil && len(c.Ctx.Input.RequestBody) > 0 {
		return c.Ctx.Input.RequestBody
	}
	if c.Ctx.Request == nil || c.Ctx.Request.Body == nil {
		return nil
	}
	raw, err := io.ReadAll(io.LimitReader(c.Ctx.Request.Body, 8<<20))
	if err != nil {
		return nil
	}
	c.Ctx.Input.RequestBody = raw
	return raw
}

func (c *baseController) bodyMap() (map[string]interface{}, error) {
	raw := strings.TrimSpace(string(c.rawBody()))
	if raw == "" {
		return map[string]interface{}{}, nil
	}
	var out map[string]interface{}
	if err := json.Unmarshal([]byte(raw), &out); err != nil {
		return nil, errors.New("请求体不是合法 JSON 对象")
	}
	if out == nil {
		out = map[string]interface{}{}
	}
	return out, nil
}

func (c *baseController) currentUser() (*models.User, bool) {
	if Svc == nil {
		c.writeJSON(http.StatusInternalServerError, map[string]interface{}{"code": -500, "msg": "服务未初始化"})
		return nil, false
	}
	req := c.Ctx.Request
	token := ""
	if req != nil {
		token = middleware.ExtractToken(req)
	}
	user, err := Svc.ParseToken(token)
	if err != nil {
		c.writeJSON(http.StatusUnauthorized, map[string]interface{}{"code": 401, "msg": "未登录或登录已过期"})
		return nil, false
	}
	return user, true
}

func lookupCI(values map[string]interface{}, keys ...string) (interface{}, bool) {
	if values == nil {
		return nil, false
	}
	for _, key := range keys {
		if v, ok := values[key]; ok {
			return v, true
		}
	}
	for existing, v := range values {
		for _, key := range keys {
			if strings.EqualFold(existing, key) {
				return v, true
			}
		}
	}
	return nil, false
}

func asString(value interface{}) string {
	switch typed := value.(type) {
	case nil:
		return ""
	case string:
		return typed
	case float64:
		if typed == float64(int64(typed)) {
			return strconv.FormatInt(int64(typed), 10)
		}
		return strconv.FormatFloat(typed, 'f', -1, 64)
	case bool:
		if typed {
			return "true"
		}
		return "false"
	default:
		raw, _ := json.Marshal(typed)
		return string(raw)
	}
}

func asInt(value interface{}, fallback int) int {
	switch typed := value.(type) {
	case nil:
		return fallback
	case bool:
		if typed {
			return 1
		}
		return 0
	case float64:
		return int(typed)
	case int:
		return typed
	case int64:
		return int(typed)
	case json.Number:
		if parsed, err := typed.Int64(); err == nil {
			return int(parsed)
		}
	case string:
		text := strings.TrimSpace(typed)
		if strings.EqualFold(text, "true") {
			return 1
		}
		if strings.EqualFold(text, "false") || text == "" {
			return 0
		}
		if parsed, err := strconv.Atoi(text); err == nil {
			return parsed
		}
	}
	return fallback
}

func asUint(value interface{}, fallback uint) uint {
	n := asInt(value, int(fallback))
	if n < 0 {
		return fallback
	}
	return uint(n)
}

func nestedMap(values map[string]interface{}, keys ...string) map[string]interface{} {
	value, ok := lookupCI(values, keys...)
	if !ok {
		return nil
	}
	if m, ok := value.(map[string]interface{}); ok {
		return m
	}
	return nil
}
