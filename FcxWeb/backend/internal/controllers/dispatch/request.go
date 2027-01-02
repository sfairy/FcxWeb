package dispatch

import (
	"bytes"
	"encoding/json"
	"fmt"
	"strconv"
	"strings"

	"fcxweb/backend/internal/middleware"
	"fcxweb/backend/internal/service"
	"github.com/beego/beego/v2/server/web"
)

type Request struct {
	Controller     *web.Controller
	ControllerName string
	Action         string
	Params         map[string]interface{}
}

func (currentActionRequest *Request) Str(keys ...string) string {
	for _, requestValue := range keys {
		if currentRequestValue, ok := LookupParam(currentActionRequest.Params, requestValue); ok {
			switch previousRequestValue := currentRequestValue.(type) {
			case string:
				if strings.TrimSpace(previousRequestValue) != "" {
					return strings.TrimSpace(previousRequestValue)
				}
			case float64:
				return strconv.FormatInt(int64(previousRequestValue), 10)
			case int:
				return strconv.Itoa(previousRequestValue)
			case []interface{}:
				if len(previousRequestValue) > 0 {
					return fmt.Sprint(previousRequestValue[0])
				}
			}
		}
	}
	return ""
}

func (currentActionRequest *Request) Val(keys ...string) (interface{}, bool) {
	for _, requestValue := range keys {
		if currentRequestValue, ok := LookupParam(currentActionRequest.Params, requestValue); ok {
			return currentRequestValue, true
		}
	}
	return nil, false
}

func (currentActionRequest *Request) IntVal(def int, keys ...string) int {
	requestValue := currentActionRequest.Str(keys...)
	if requestValue == "" {
		return def
	}
	number, err := strconv.Atoi(requestValue)
	if err != nil {
		return def
	}
	return number
}

func (currentActionRequest *Request) DB() *service.DispatchDB { return service.OpenDispatchDB() }

func (currentActionRequest *Request) Claims() *middleware.MyClaims {
	if claimsValue := middleware.GetClaims(currentActionRequest.Controller.Ctx.Request); claimsValue != nil {
		return claimsValue
	}
	if tok := middleware.JwtToken(currentActionRequest.Controller.Ctx); tok != "" {
		if currentClaimsValue, err := middleware.ParseToken(tok); err == nil {
			return currentClaimsValue
		}
	}
	return nil
}

func (currentActionRequest *Request) ProjectUUID() string {
	if uuidValue := currentActionRequest.Str("project_uuid", "projectUuid", "ProjectUUID", "projectid", "project_id"); uuidValue != "" {
		return uuidValue
	}
	if currentActionRequest.Controller != nil && currentActionRequest.Controller.Ctx != nil && currentActionRequest.Controller.Ctx.Request != nil {
		for _, header := range []string{"ProjectUuid", "Project-Uuid", "X-Project-Uuid", "ProjectUUID"} {
			if uuidValue := strings.TrimSpace(currentActionRequest.Controller.Ctx.Request.Header.Get(header)); uuidValue != "" {
				return uuidValue
			}
		}
	}
	if cl := currentActionRequest.Claims(); cl != nil && cl.ProjectUUID != "" {
		return cl.ProjectUUID
	}
	return currentActionRequest.Str("project")
}

func (currentActionRequest *Request) UserUUID() string {
	if cl := currentActionRequest.Claims(); cl != nil {
		return cl.UUID
	}
	return currentActionRequest.Str("user_uuid", "owner_uuid", "userUuid")
}

func ParseRequest(controller *web.Controller) *Request {
	mapping := map[string]interface{}{}
	if controller.Ctx.Request != nil {
		_ = controller.Ctx.Request.ParseForm()
		for requestKey, vs := range controller.Ctx.Request.URL.Query() {
			if len(vs) > 0 {
				mapping[requestKey] = vs[0]
			}
		}
		if controller.Ctx.Request.MultipartForm != nil {
			for currentRequestKey, vs := range controller.Ctx.Request.MultipartForm.Value {
				if len(vs) > 0 {
					mapping[currentRequestKey] = vs[0]
				}
			}
		}
		for previousRequestKey, vs := range controller.Ctx.Request.PostForm {
			if len(vs) > 0 {
				if _, exists := mapping[previousRequestKey]; !exists {
					mapping[previousRequestKey] = vs[0]
				}
			}
		}
		body := controller.Ctx.Input.RequestBody
		if len(bytes.TrimSpace(body)) > 0 {
			var doc interface{}
			if json.Unmarshal(body, &doc) == nil {
				if currentMapping, ok := doc.(map[string]interface{}); ok {
					for nextRequestKey, requestValue := range currentMapping {
						mapping[nextRequestKey] = requestValue
					}
				}
			}
		}
	}
	for _, requestName := range []string{":uuid", ":id", ":muid", ":suuid", ":versionUuid", ":stream", ":device", ":file", ":version", ":runUuid"} {
		if currentRequestValue := controller.Ctx.Input.Param(requestName); currentRequestValue != "" {
			selectedRequestKey := strings.TrimPrefix(requestName, ":")
			if _, exists := mapping[selectedRequestKey]; !exists {
				mapping[selectedRequestKey] = currentRequestValue
			}
		}
	}
	if _, ok := mapping["project_uuid"]; !ok {
		if requestItem := mapping["projectUuid"]; requestItem != nil {
			mapping["project_uuid"] = requestItem
		}
	}
	return &Request{Controller: controller, Params: mapping}
}

// requestHasNoBusinessInput 判断请求是否未携带任何业务查询/表单参数（路径参数与静态路由除外）。
func RequestHasNoBusinessInput(controller *web.Controller) bool {
	if controller.Ctx == nil || controller.Ctx.Request == nil {
		return true
	}
	if len(bytes.TrimSpace(controller.Ctx.Input.RequestBody)) > 0 {
		return false
	}
	for inputKey := range controller.Ctx.Request.URL.Query() {
		if inputKey != "controller" && inputKey != "action" {
			return false
		}
	}
	_ = controller.Ctx.Request.ParseForm()
	if len(controller.Ctx.Request.PostForm) > 0 {
		return false
	}
	if controller.Ctx.Request.MultipartForm != nil && len(controller.Ctx.Request.MultipartForm.Value) > 0 {
		return false
	}
	return true
}

func LookupParam(mapping map[string]interface{}, lookupKey string) (interface{}, bool) {
	return service.LookupParam(mapping, lookupKey)
}

// ---------- 类型化请求 DTO 与统一校验 ----------

// ScopeDTO 请求作用域（项目/用户身份）。
type ScopeDTO struct {
	ProjectUUID string `json:"project_uuid"`
	UserUUID    string `json:"user_uuid"`
}

// ListQueryDTO 列表分页与搜索参数。
type ListQueryDTO struct {
	Page     int
	PageSize int
	Search   string
}

// Scope 解析类型化作用域。
func (r *Request) Scope() ScopeDTO {
	return ScopeDTO{ProjectUUID: r.ProjectUUID(), UserUUID: r.UserUUID()}
}

// ListQuery 按统一别名规则解析分页/搜索参数。
func (r *Request) ListQuery() ListQueryDTO {
	page := r.IntVal(1, "page", "pageNo", "current")
	if page < 1 {
		page = 1
	}
	size := r.IntVal(50, "page_size", "pageSize", "limit", "size")
	if size <= 0 {
		size = 50
	}
	if size > 2000 {
		size = 2000
	}
	return ListQueryDTO{
		Page:     page,
		PageSize: size,
		Search:   r.Str("search", "keyword", "key", "name"),
	}
}

// Decode 将请求参数按 JSON 标签解析到类型化 DTO。
func (r *Request) Decode(target interface{}) error {
	if target == nil {
		return nil
	}
	payload, err := json.Marshal(r.Params)
	if err != nil {
		return err
	}
	return json.Unmarshal(payload, target)
}

// Require 校验必填参数，缺失时写入统一错误响应并返回 false。
func (r *Request) Require(message string, keys ...string) bool {
	if r.Str(keys...) == "" {
		RespondErr(r.Controller, message)
		return false
	}
	return true
}
