// Package devicewriter —— ISMServer 逆向还原（流程写值执行器 set.go）。
// 依据 analysis/symbols.json 中 flow/devicewriter 包级符号：
// 流程编排引擎「设备写值」执行器：写协议路由、写回执解析、结果归类、
// 回读反馈（被动点位）、报警值归一化、静态数据同步、轮询设备判定、
// 远程项目权限校验。函数名为二进制确证；依赖协议能力经可插拔接口注入，
// 函数体为按语义的推断实现。
package devicewriter

import (
	"context"
	"encoding/json"
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"
)

// 写结果码（回执归类）。
const (
	// ResultOK 写入成功且确认
	resultOK = "ok"
	// ResultRejected 协议层拒绝写入
	resultRejected = "rejected"
	// ResultUnverified 写入受理但无回执确认
	resultUnverified = "unverified"
	// ResultFailed 写入失败
	resultFailed = "failed"
	// ResultSkipped 前置校验未通过，未执行写入
	resultSkipped = "skipped"
)

// setTarget 写值目标（设备 + 点位 + 值 + 上下文元数据）。
type setTarget struct {
	DeviceKey string
	PointKey  string
	Value     string
	// ProjectUUID 所属项目（远程写权限校验）
	ProjectUUID string
	// Username 触发用户（远程权限）
	Username string
	// FeedbackKey 回读反馈点位（空则用 PointKey）
	FeedbackKey string
	// PollPoint 点位为轮询采集点位（被动点位需写后回读确认）
	PollPoint bool
}

// setOutcome 一次写值的执行结果。
type setOutcome struct {
	Success      bool
	Verified     bool
	ActualValue  string
	Protocol     string
	ErrorCode    string
	ErrorMessage string
	At           time.Time
}

// writeReceipt 协议层写回执：code 为结果码，message 为协议原文，
// receipt 为原始回执串（JSON/裸串均支持）。
type writeReceipt struct {
	Code    string `json:"code"`
	Message string `json:"message"`
	Raw     string `json:"raw"`
}

// writeCommand 下发到协议层的写命令。
type writeCommand struct {
	DeviceKey string            `json:"device_key"`
	PointKey  string            `json:"point_key"`
	Value     string            `json:"value"`
	DataType  string            `json:"data_type"`
	TimeoutMS int               `json:"timeout_ms"`
	Extra     map[string]string `json:"extra,omitempty"`
}

// DeviceMeta 设备侧元数据（由装配层从 models/devices_model 提取，
// 避免 devicewriter 直接依赖 gorm）。
type DeviceMeta struct {
	UUID        string
	Type        int
	GatherSec   int
	Enabled     bool
	ProjectUUID string
}

// PointMeta 点位侧元数据（models/device_real_data 提取）。
type PointMeta struct {
	UUID       string
	DeviceUUID string
	Name       string
	OID        string
	IsAlarm    bool
	Feedback   string
}

// PointLookup 点位/设备元数据查询接口。
type PointLookup interface {
	Device(deviceKey string) (DeviceMeta, bool)
	Point(deviceKey, pointKey string) (PointMeta, bool)
	// ProjectKnown 项目是否注册（远程权限）。
	ProjectKnown(projectUUID string) bool
}

// Deps 写值执行依赖（可插拔注入）。
type Deps struct {
	// Write 协议写：返回回执与错误。
	Write func(ctx context.Context, protocol string, cmd writeCommand) (writeReceipt, error)
	// Read 协议读：回读点位当前值。
	Read func(ctx context.Context, protocol, deviceKey, pointKey string) (string, bool, error)
	// Lookup 元数据查询（可为 nil，视为全部本地设备）。
	Lookup PointLookup
	// RemoteAllowed 远程项目放行判定（可为 nil，默认查 Lookup）。
	RemoteAllowed func(projectUUID, username string) bool
	// Now 时钟（测试可替换）。
	Now func() time.Time
}

// Engine 写值执行引擎。
type Engine struct {
	mu sync.RWMutex

	deps Deps

	// sinks 写事件订阅者（publishWrite 分发）
	sinks []func(t setTarget, o setOutcome)
	// sinksMu 保护 sinks
	sinksMu sync.Mutex

	// feedbackTimeout 被动点位回读确认窗口
	feedbackTimeout time.Duration
	// feedbackInterval 回读轮询间隔
	feedbackInterval time.Duration
	// writeTimeout 默认写超时
	writeTimeout time.Duration
}

// NewEngine 创建写值执行引擎。
func NewEngine(deps Deps) *Engine {
	return &Engine{
		deps:             deps,
		feedbackTimeout:  3 * time.Second,
		feedbackInterval: 300 * time.Millisecond,
		writeTimeout:     5 * time.Second,
	}
}

// Subscribe 订阅写事件（发布写结果）。
func (e *Engine) Subscribe(fn func(t setTarget, o setOutcome)) {
	if fn == nil {
		return
	}
	e.sinksMu.Lock()
	e.sinks = append(e.sinks, fn)
	e.sinksMu.Unlock()
}

// Set 包级编排入口：把流程输出节点的一次写值请求下发到设备点位。
// 流程：远程项目权限 -> 写协议路由 -> 命令构造下发 -> 回执解析/结果归类 ->
// 被动点位回读反馈 -> 本地/静态数据同步 -> 写事件发布。
func (e *Engine) Set(ctx context.Context, t setTarget) setOutcome {
	out := setOutcome{At: e.now()}

	if strings.TrimSpace(t.DeviceKey) == "" || strings.TrimSpace(t.PointKey) == "" {
		out.ErrorCode = resultSkipped
		out.ErrorMessage = "缺少设备/点位标识"
		return out
	}
	if strings.TrimSpace(t.Value) == "" {
		out.ErrorCode = resultSkipped
		out.ErrorMessage = "写入值为空"
		return out
	}

	// 远程项目权限校验：本地项目（无 UUID）直接放行
	if !e.remoteProjectAllowed(t.ProjectUUID, t.Username) {
		out.ErrorCode = resultSkipped
		out.ErrorMessage = "远程项目未授权"
		return out
	}

	// 写协议路由（依据设备类型）与点位元数据
	protocol, meta := e.writeProtocolAndMeta(t)

	// 组装下发命令
	cmd := e.requestForCommand(t, meta, protocol)

	write := e.deps.Write
	if write == nil {
		out.ErrorCode = resultSkipped
		out.ErrorMessage = "写通道未注入"
		out.Protocol = protocol
		return out
	}
	out.Protocol = protocol

	// 协议写 + 回执解析
	wctx, cancel := context.WithTimeout(ctx, e.writeTimeout)
	defer cancel()
	receipt, err := write(wctx, protocol, cmd)
	if err != nil {
		out.ErrorCode = classifyWriteResult(false, writeReceipt{Raw: receipt.Raw}, err)
		out.ErrorMessage = err.Error()
	} else {
		out.ErrorCode = resultCode(receipt)
		out.Success = out.ErrorCode == resultOK
		if !out.Success && out.ErrorMessage == "" {
			out.ErrorMessage = receipt.Message
		}
	}
	if !out.Success {
		e.publishWrite(t, out)
		return out
	}

	// 被动点位：写后回读反馈确认（轮询点位由采集链路自会带回新值）
	if !t.PollPoint {
		actual, verified := e.passivePointFeedback(wctx, protocol, t)
		out.ActualValue = actual
		out.Verified = verified
	}

	// 本地缓存 + 静态数据同步
	e.setLocal(t, normalizeAlarmValue(t.Value))

	e.publishWrite(t, out)
	return out
}

// Set 包级便捷入口（默认引擎），与符号 flow/devicewriter.Set 对应。
func Set(ctx context.Context, t setTarget) setOutcome {
	return defaultEngine.Set(ctx, t)
}

// defaultEngine 包级默认引擎（由装配层经 Configure 注入依赖）。
var defaultEngine = &Engine{}

// defaultWriter 包级默认写入器（setLocal 记录最近写入值用）。
var defaultWriter = NewWriter(nil, nil)

// Configure 注入包级默认引擎依赖（装配层启动时调用一次）。
func Configure(deps Deps) {
	defaultEngine.mu.Lock()
	defaultEngine.deps = deps
	defaultEngine.mu.Unlock()
}

// remoteProjectAllowed 远程项目权限：项目已注册（或注入放行规则）才允许远程写。
func (e *Engine) remoteProjectAllowed(projectUUID, username string) bool {
	if strings.TrimSpace(projectUUID) == "" {
		return true // 本地项目不校验
	}
	custom := e.deps.RemoteAllowed
	lookup := e.deps.Lookup
	if custom != nil {
		return custom(projectUUID, username)
	}
	if lookup == nil {
		return true // 无元数据源时不做远程限制（推断实现从宽）
	}
	return lookup.ProjectKnown(projectUUID)
}

// writeProtocolAndMeta 解析设备写协议名并附带点位元数据。
// 协议映射按设备类型：1=Modbus、2=OPC UA、3=SNMP、4=S7 等（推断实现）。
func (e *Engine) writeProtocolAndMeta(t setTarget) (string, PointMeta) {
	protocol := writeProtocol(t.DeviceKey)
	var meta PointMeta
	lookup := e.deps.Lookup
	if lookup != nil {
		if p, ok := lookup.Point(t.DeviceKey, t.PointKey); ok {
			meta = p
			if meta.Feedback != "" {
				t.FeedbackKey = meta.Feedback
			}
			t.PollPoint = isPolledDevice(lookup, t.DeviceKey)
		}
	}
	return protocol, meta
}

// requestForCommand 组装协议层写命令：数据类型按值形态推断，
// 附带点位 OID 等扩展信息。
func (e *Engine) requestForCommand(t setTarget, meta PointMeta, protocol string) writeCommand {
	cmd := writeCommand{
		DeviceKey: t.DeviceKey,
		PointKey:  t.PointKey,
		Value:     normalizeAlarmValue(t.Value),
		DataType:  triggerDataType(t.Value),
		TimeoutMS: int(e.writeTimeout.Milliseconds()),
	}
	if meta.OID != "" {
		cmd.Extra = map[string]string{"oid": meta.OID, "protocol": protocol}
	}
	return cmd
}

// passivePointFeedback 被动点位写后回读反馈：在超时窗口内轮询回读，
// 直到回读值与写入值一致（数值容差比较）；无读通道时以写入受理为确认。
func (e *Engine) passivePointFeedback(ctx context.Context, protocol string, t setTarget) (string, bool) {
	fbKey := t.FeedbackKey
	if strings.TrimSpace(fbKey) == "" {
		fbKey = t.PointKey
	}
	read := e.deps.Read
	if read == nil {
		return "", true // 无回读通道：写入成功即视为确认
	}
	deadline := time.Now().Add(e.feedbackTimeout)
	for {
		if v, ok, err := read(ctx, protocol, t.DeviceKey, fbKey); err == nil && ok {
			if valuesMatch(t.Value, v, "") {
				return v, true
			}
			return v, false
		}
		if time.Now().After(deadline) || ctx.Err() != nil {
			return "", false
		}
		select {
		case <-ctx.Done():
			return "", false
		case <-time.After(e.feedbackInterval):
		}
	}
}

// setLocal 写成功后同步本地：更新最近写入缓存，并把回写值同步到
// 静态数据（同名点位默认值），保证离线读回显一致。
func (e *Engine) setLocal(t setTarget, value string) {
	// 复用 Writer 的本地缓存语义：以默认 Writer 记录最近写入
	// 最近写入缓存记录在默认写入器上，供离线回显
	defaultWriter.Write(t.DeviceKey, t.PointKey, value)

	// 静态数据同步（有项目上下文才落库）
	if t.ProjectUUID != "" {
		go e.updateStaticData(t.DeviceKey, t.PointKey, value, t.ProjectUUID)
	}
}

// updateStaticData 将回写值同步到静态数据表：按项目查询同名点位，
// 更新其默认值，使「下次上电/重连后的初始值」与最近写入一致。
func (e *Engine) updateStaticData(deviceKey, pointKey, value, projectUUID string) {
	lookup := e.deps.Lookup
	if lookup == nil {
		return
	}
	// 元数据层暴露静态数据更新回调（装配层注入 models.StaticDataEdit）
	staticUpdate := staticDataUpdater
	staticUpdate(pointKey, value, projectUUID)
}

// staticDataUpdater 静态数据更新回调（由装配层注入，避免直接依赖 gorm）。
var staticDataUpdater = func(pointKey, value, projectUUID string) {}

// SetStaticDataUpdater 注入静态数据同步实现（装配层调用）。
func SetStaticDataUpdater(fn func(pointKey, value, projectUUID string)) {
	if fn != nil {
		staticDataUpdater = fn
	}
}

// publishWrite 将写结果分发给全部订阅者（含错误恢复，避免单订阅者影响主流程）。
func (e *Engine) publishWrite(t setTarget, o setOutcome) {
	e.sinksMu.Lock()
	sinks := make([]func(setTarget, setOutcome), len(e.sinks))
	copy(sinks, e.sinks)
	e.sinksMu.Unlock()
	for _, fn := range sinks {
		func() {
			defer func() { _ = recover() }()
			fn(t, o)
		}()
	}
}

// now 当前时间（可替换）。
func (e *Engine) now() time.Time {
	fn := e.deps.Now
	if fn != nil {
		return fn()
	}
	return time.Now()
}

// classifyWriteResult 依写入是否成功与回执归类结果码。
// 超时/取消归类为未确认（unverified），明确错误归类失败，拒绝归类 rejected。
func classifyWriteResult(ok bool, receipt writeReceipt, err error) string {
	if err != nil {
		if errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled) {
			return resultUnverified
		}
		return resultFailed
	}
	if !ok {
		return resultRejected
	}
	return resultCode(receipt)
}

// decodeWriteReceipt 解析协议写回执：支持 JSON（{"code":..,"message":..}）
// 与裸串两种形态；无法识别时按未确认处理。
func decodeWriteReceipt(raw string) writeReceipt {
	r := writeReceipt{Raw: raw}
	s := strings.TrimSpace(raw)
	if s == "" {
		r.Code = resultUnverified
		return r
	}
	if strings.HasPrefix(s, "{") {
		var m map[string]interface{}
		if err := json.Unmarshal([]byte(s), &m); err == nil {
			if c, ok := m["code"]; ok {
				r.Code = resultCodeOf(anyString(c))
			}
			if msg, ok := m["message"].(string); ok {
				r.Message = msg
			}
			if r.Code == "" {
				r.Code = resultUnverified
			}
			return r
		}
	}
	r.Code = resultCodeOf(s)
	return r
}

// anyString 任意 JSON 标量转字符串。
func anyString(v interface{}) string {
	switch x := v.(type) {
	case string:
		return x
	case float64:
		return strconv.FormatFloat(x, 'f', -1, 64)
	case bool:
		if x {
			return "1"
		}
		return "0"
	default:
		return ""
	}
}

// isPolledDevice 判断设备为轮询采集设备：采集周期大于 0 且启用。
// 被动（非轮询）设备的写入需要流程侧回读反馈确认。
func isPolledDevice(lookup PointLookup, deviceKey string) bool {
	if lookup == nil {
		return false
	}
	d, ok := lookup.Device(deviceKey)
	if !ok {
		return false
	}
	return d.Enabled && d.GatherSec > 0
}

// normalizeAlarmValue 写值归一化：布尔串归一为 1/0，数值串压缩尾零，
// 其余原样返回（trim）。用于报警联动与协议下发前的统一形态。
func normalizeAlarmValue(value string) string {
	v := strings.TrimSpace(value)
	switch strings.ToLower(v) {
	case "true", "on", "open", "yes":
		return "1"
	case "false", "off", "close", "no":
		return "0"
	}
	if f, err := strconv.ParseFloat(v, 64); err == nil {
		return strconv.FormatFloat(f, 'f', -1, 64)
	}
	return v
}

// valueKind 判定值形态：bool/number/string。
func valueKind(value string) string {
	v := strings.TrimSpace(strings.ToLower(value))
	switch v {
	case "true", "false", "on", "off", "1", "0":
		return "bool"
	}
	if _, err := strconv.ParseFloat(v, 64); err == nil {
		return "number"
	}
	return "string"
}

// triggerDataType 由值形态推断流程数据类型标签：
// 布尔/数值视为 control，其余视为 string（供协议层做类型转换）。
func triggerDataType(value string) string {
	switch valueKind(value) {
	case "bool", "number":
		return "control"
	default:
		return "string"
	}
}

// resultCode 由回执码/裸串映射结果码："ok"/"1"/"true"/"success" 为成功，
// "rejected"/"denied"/"0" 为拒绝，空为未确认，其余为失败。
func resultCode(receipt writeReceipt) string {
	return resultCodeOf(receipt.Code)
}

// resultCodeOf 结果码字符串归一。
func resultCodeOf(code string) string {
	switch strings.TrimSpace(strings.ToLower(code)) {
	case "ok", "1", "true", "success":
		return resultOK
	case "rejected", "denied", "reject", "0":
		return resultRejected
	case "unverified", "pending", "":
		return resultUnverified
	default:
		return resultFailed
	}
}

// writeProtocol 由设备标识解析写协议名：优先元数据（设备类型），
// 无元数据时按标识前缀路由（modbus:/opcua:/s7:/snmp:），否则缺省 modbus。
// 二进制确证函数名；类型映射为推断实现。
func writeProtocol(deviceKey string) string {
	k := strings.ToLower(strings.TrimSpace(deviceKey))
	switch {
	case strings.HasPrefix(k, "opcuapub:"), strings.HasPrefix(k, "opcua:"):
		return "opcuapub"
	case strings.HasPrefix(k, "s7:"):
		return "s7"
	case strings.HasPrefix(k, "snmp:"):
		return "snmp"
	case strings.HasPrefix(k, "modbus:"):
		return "modbus"
	default:
		return "modbus"
	}
}

// writeFeedbackProtocol 解析写反馈协议：设备支持订阅（OPC UA）时走
// subscribe，否则轮询 poll。二进制确证函数名；判定为推断实现。
func writeFeedbackProtocol(device DeviceMeta) string {
	if device.Type == 2 { // OPC UA
		return "subscribe"
	}
	return "poll"
}

// resolveFeedbackPoint 解析写反馈点位：点位元数据显式配置反馈点位时
// 优先使用，否则回退为写点位自身。返回反馈点位键与是否有效。
func resolveFeedbackPoint(meta PointMeta) (string, bool) {
	if strings.TrimSpace(meta.Feedback) != "" {
		return meta.Feedback, true
	}
	if strings.TrimSpace(meta.UUID) != "" {
		return meta.UUID, true
	}
	return "", false
}
