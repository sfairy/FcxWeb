// Package snmp —— ISMServer 逆向还原（snmpCtl.go）。
//
// 依据 analysis/symbols.json：SnmpCtl 提供 InitDeviceSnmpInfo/GatherSnmpOids/
// DealWithSnmpCtlAlarmData/DealWithSnmpHistoryData/SnmpSetWithFeedbackContext 等符号，
// 以及 snmpRuntimeEvent/snmpWriteLock/snmpSetAcknowledged 等私有辅助。
//
// 平台在本包中承担 SNMP 采集：
//   - InitDeviceSnmpInfo：从 snmp_devices_data_model 装载设备点位与 OID 列表；
//   - GatherSnmpOids：批量 GET 采集 OID（内置 SNMP v2c 报文构造，走 UDP/161）；
//   - DealWithSnmpCtlAlarmData：按沿触发落库报警/恢复；
//   - DealWithSnmpHistoryData：缓存历史值批量写入 device_real_data；
//   - SnmpSetWithFeedbackContext：带反馈的 SNMP SET（确认+超时重发）。
package snmp

import (
	"context"
	"errors"
	"fmt"
	"net"
	"strconv"
	"strings"
	"sync"
	"time"

	"ISMServer/global"
	"ISMServer/models"
)

// SNMP 协议缺省参数。
const (
	snmpDefaultPort    = 161
	snmpTimeout        = 2 * time.Second
	snmpRetries        = 1
	snmpReadBufferSize = 65535
	snmpCommunity      = "public"
	// snmpVersion2c v2c 版本号。
	snmpVersion2c = 1
	// PDU 类型标签。
	snmpPDUGet      = 0xA0
	snmpPDUSet      = 0xA3
	snmpPDUResponse = 0xA2
	// requestIDSet 反馈型 SET 的起始请求 ID。
	requestIDSet = 0x5A5A0000
)

// ErrSnmpNotReady 表示点表未初始化。
var ErrSnmpNotReady = errors.New("snmp: 点表未初始化")

// SnmpPoint 单个采集点位（由 snmp_devices_data_model 行派生）。
type SnmpPoint struct {
	Point       *models.SnmpDevicesDataModel // 原始点表行
	OID         string                       // 归一化后的 OID
	AuthCode    int                          // 权限：1 只读 / 2 只写 / 3 读写
	LastValue   string                       // 最近一次采集值
	AlarmActive bool                         // 报警沿状态
}

// SnmpCtl 为 SNMP 控制器（符号名按二进制保留）。
type SnmpCtl struct {
	mu sync.Mutex

	// DeviceAddress 设备地址（含可选端口，如 "192.168.1.10" 或 "host:1161"）。
	DeviceAddress string
	// ReadCommunity / WriteCommunity v2c 团体名。
	ReadCommunity  string
	WriteCommunity string

	points  []*SnmpPoint        // 点表（按采集顺序）
	byOID   map[string]int      // OID → points 下标
	history map[string][]string // OID → 待落库历史值
	nextReq uint32              // SET 请求 ID 游标
}

// InitDeviceSnmpInfo 装载设备 SNMP 点表：读取 snmp_devices_data_model 全部点位，
// 归一化 OID 并建立索引；高报警等级点位优先采集。
func (c *SnmpCtl) InitDeviceSnmpInfo(deviceAddr string) error {
	if c == nil {
		return ErrSnmpNotReady
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	c.DeviceAddress = deviceAddr
	c.points = nil
	c.byOID = map[string]int{}
	c.history = map[string][]string{}

	db := models.DB
	if db == nil {
		return nil
	}
	var rows []*models.SnmpDevicesDataModel
	if err := db.Find(&rows).Error; err != nil {
		return err
	}
	for _, row := range rows {
		if row == nil {
			continue
		}
		oid := normalizedSNMPOID(row.OID)
		if oid == "" {
			continue
		}
		if _, dup := c.byOID[oid]; dup {
			continue
		}
		c.byOID[oid] = len(c.points)
		c.points = append(c.points, &SnmpPoint{
			Point:    row,
			OID:      oid,
			AuthCode: snmpAuthCode(row.Auth),
		})
	}
	prioritizeSNMPOIDs(c.points)
	snmpRuntimeEvent("init", deviceAddr, len(c.points))
	return nil
}

// GatherSnmpOids 对点表全部 OID 执行批量 GET 采集，返回值写入点表 LastValue，
// 需要历史记录（IsRecord=1）的点位追加进历史缓存；单个 OID 失败不中断整轮。
func (c *SnmpCtl) GatherSnmpOids(ctx context.Context) error {
	if c == nil {
		return ErrSnmpNotReady
	}
	c.mu.Lock()
	addr := c.DeviceAddress
	comm := c.ReadCommunity
	if comm == "" {
		comm = snmpCommunity
	}
	oids := make([]string, 0, len(c.points))
	for _, p := range c.points {
		oids = append(oids, p.OID)
	}
	c.mu.Unlock()
	if addr == "" || len(oids) == 0 {
		return ErrSnmpNotReady
	}
	if err := ctx.Err(); err != nil {
		return err
	}

	values, err := snmpGetMany(ctx, addr, comm, oids)
	if err != nil {
		return err
	}

	c.mu.Lock()
	defer c.mu.Unlock()
	for _, p := range c.points {
		v, ok := values[p.OID]
		if !ok || v == "" {
			continue
		}
		p.LastValue = v
		if p.Point != nil && p.Point.IsRecord == 1 {
			if c.history == nil {
				c.history = map[string][]string{}
			}
			c.history[p.OID] = append(c.history[p.OID], v)
		}
	}
	return nil
}

// DealWithSnmpCtlAlarmData 处理报警：对 IsAlarm=1 的点位按采集值沿触发落库
// （触发写 AlarmMessage，恢复写 AlarmClearMessage 并记录 ClearTime）。
func (c *SnmpCtl) DealWithSnmpCtlAlarmData() error {
	if c == nil {
		return ErrSnmpNotReady
	}
	db := models.DB
	if db == nil {
		return nil
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	now := time.Now()
	for _, p := range c.points {
		if p.Point == nil || p.Point.IsAlarm != 1 {
			continue
		}
		active := snmpValueActive(p.LastValue)
		if p.AlarmActive == active {
			continue
		}
		p.AlarmActive = active
		record := models.DevicesAlarmList{
			AlarmName:  p.Point.Name,
			DeviceUuid: p.Point.Uuid,
			DeviceName: p.Point.Name,
			DataUuid:   p.Point.Uuid,
			HappenTime: now,
			AlarmLevel: p.Point.AlarmLevel,
		}
		if active {
			record.AlarmMessage = snmpAlarmText(p.Point.AlarmMessage, p.Point.Name, p.LastValue)
		} else {
			record.ClearTime = now
			record.AlarmClearMessage = snmpAlarmText(p.Point.AlarmClearMessage, p.Point.Name, p.LastValue)
		}
		_ = db.Create(&record).Error
	}
	return nil
}

// DealWithSnmpHistoryData 把历史缓存批量写入 device_real_data 后清空缓存。
func (c *SnmpCtl) DealWithSnmpHistoryData() error {
	if c == nil {
		return ErrSnmpNotReady
	}
	db := models.DB
	if db == nil {
		return nil
	}
	c.mu.Lock()
	pending := c.history
	c.history = map[string][]string{}
	points := make([]*SnmpPoint, 0, len(pending))
	for _, p := range c.points {
		if _, ok := pending[p.OID]; ok {
			points = append(points, p)
		}
	}
	c.mu.Unlock()
	if len(pending) == 0 {
		return nil
	}
	for _, p := range points {
		values := pending[p.OID]
		if p.Point == nil {
			continue
		}
		for _, v := range values {
			record := models.DeviceRealData{
				Name:          p.Point.Name,
				DeviceName:    p.Point.Name,
				OID:           p.OID,
				Uuid:          p.Point.Uuid,
				ModelDataUuid: p.Point.Uuid,
				Value:         v,
				DeviceUuid:    p.Point.Uuid,
				DataUnit:      p.Point.DataUnit,
				UpdatedAt:     time.Now(),
			}
			_ = db.Create(&record).Error
		}
	}
	return nil
}

// SnmpSetWithFeedbackContext 带反馈的 SNMP SET：发送 SET-PDU 并等待响应确认，
// 超时按重试次数重发；ctx 取消或全部尝试失败返回错误。
func (c *SnmpCtl) SnmpSetWithFeedbackContext(ctx context.Context, oid, value string) error {
	if c == nil {
		return ErrSnmpNotReady
	}
	if len(splitTrim(oid, ".")) < 2 {
		return fmt.Errorf("snmp: 非法 OID %q", oid)
	}
	c.mu.Lock()
	addr := c.DeviceAddress
	comm := c.WriteCommunity
	if comm == "" {
		comm = snmpCommunity
	}
	c.nextReq++
	reqID := requestIDSet + c.nextReq
	c.mu.Unlock()
	if addr == "" {
		return ErrSnmpNotReady
	}

	setPDU, err := snmpBuildSetPDU(community(comm), reqID, oid, value)
	if err != nil {
		return err
	}

	conn, err := net.DialTimeout("udp", snmpEndpoint(addr), snmpTimeout)
	if err != nil {
		return err
	}
	defer func() { _ = conn.Close() }()

	buf := make([]byte, snmpReadBufferSize)
	for attempt := 0; attempt <= snmpRetries; attempt++ {
		if err := ctx.Err(); err != nil {
			return err
		}
		_ = conn.SetDeadline(time.Now().Add(snmpTimeout))
		if _, err := conn.Write(setPDU); err != nil {
			return err
		}
		n, err := conn.Read(buf)
		if err != nil {
			if attempt < snmpRetries && ctx.Err() == nil {
				continue
			}
			return err
		}
		gotID, err := snmpParseResponse(buf[:n], reqID)
		if err != nil {
			return err
		}
		if gotID == reqID {
			snmpSetAcknowledged(oid, value)
			return nil
		}
	}
	return errors.New("snmp: SET 无反馈确认")
}

// pushStaticDeviceOffline 推送一次静态离线：把点位值清零并复位报警沿。
func (c *SnmpCtl) pushStaticDeviceOffline(oid string) {
	if c == nil {
		return
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	i, ok := c.byOID[normalizedSNMPOID(oid)]
	if !ok {
		return
	}
	p := c.points[i]
	p.LastValue = "0"
	p.AlarmActive = false
}

// splitArray 按 sep 切分字符串并去除空白段（保留符号，语义同 splitTrim）。
func (c *SnmpCtl) splitArray(s, sep string) []string {
	return splitTrim(s, sep)
}

// community 团体名兜底。
func community(comm string) string {
	if comm == "" {
		return snmpCommunity
	}
	return comm
}

// ---------------- 辅助函数 ----------------

// normalizedSNMPOID 归一化 OID：去首尾点与空白。
func normalizedSNMPOID(oid string) string {
	oid = strings.TrimSpace(oid)
	oid = strings.TrimPrefix(oid, ".")
	return strings.TrimSuffix(oid, ".")
}

// prioritizeSNMPOIDs 将报警点位按报警等级降序排在点表前部（稳定插入排序）。
func prioritizeSNMPOIDs(points []*SnmpPoint) {
	for i := 1; i < len(points); i++ {
		for j := i; j > 0 && snmpPointLess(points[j], points[j-1]); j-- {
			points[j], points[j-1] = points[j-1], points[j]
		}
	}
}

// snmpPointLess a 的报警等级是否高于 b。
func snmpPointLess(a, b *SnmpPoint) bool {
	al, bl := 0, 0
	if a.Point != nil {
		al = a.Point.AlarmLevel
	}
	if b.Point != nil {
		bl = b.Point.AlarmLevel
	}
	return al > bl
}

// snmpAuthCode 权限编码：1 只读 / 2 只写 / 3 读写。
func snmpAuthCode(auth string) int {
	switch strings.TrimSpace(strings.ToLower(auth)) {
	case "r", "read", "0":
		return 1
	case "w", "write":
		return 2
	case "rw", "readwrite":
		return 3
	default:
		if n, err := strconv.Atoi(strings.TrimSpace(auth)); err == nil && n > 0 {
			return n
		}
		return 1
	}
}

// snmpValueActive 判断采集值是否处于报警态：非零数值视为触发。
func snmpValueActive(v string) bool {
	v = strings.TrimSpace(v)
	if v == "" {
		return false
	}
	if n, err := strconv.ParseFloat(v, 64); err == nil {
		return n != 0
	}
	return strings.EqualFold(v, "true") || v == "1"
}

// snmpAlarmText 报警文案：配置文案优先，占位符 %s 依次替换为点位名/当前值。
func snmpAlarmText(text, name, value string) string {
	if strings.TrimSpace(text) == "" {
		return fmt.Sprintf("%s 当前值 %s", name, value)
	}
	return fmt.Sprintf(text+" %s %s", name, value)
}

// snmpRuntimeEvent 采集运行时事件日志。
func snmpRuntimeEvent(stage, addr string, count int) {
	snmpWriteLock()
	global.GetLogger().Infof("snmp %s device=%s points=%d", stage, addr, count)
	snmpWriteUnlock()
}

// snmpSetAcknowledged SET 确认后记录日志（保留符号）。
func snmpSetAcknowledged(oid, value string) {
	snmpRuntimeEvent("set", oid, 0)
	_ = value
}

// snmpWriteLock 序列化运行事件输出。
var snmpWriteMu sync.Mutex

func snmpWriteLock()   { snmpWriteMu.Lock() }
func snmpWriteUnlock() { snmpWriteMu.Unlock() }

// snmpEndpoint 补全默认端口。
func snmpEndpoint(addr string) string {
	if _, _, err := net.SplitHostPort(addr); err != nil {
		return net.JoinHostPort(addr, strconv.Itoa(snmpDefaultPort))
	}
	return addr
}

// splitTrim 按分隔符切分并去除空段。
func splitTrim(s, sep string) []string {
	var out []string
	for _, p := range strings.Split(s, sep) {
		if t := strings.TrimSpace(p); t != "" {
			out = append(out, t)
		}
	}
	return out
}

// ---------------- SNMP v2c 报文编码 ----------------

// asn1TLV 编码 tag-length-value。
func asn1TLV(tag byte, body []byte) []byte {
	var head []byte
	n := len(body)
	if n < 0x80 {
		head = []byte{byte(n)}
	} else {
		var tmp []byte
		for v := n; v > 0; v >>= 8 {
			tmp = append([]byte{byte(v)}, tmp...)
		}
		head = append([]byte{0x80 | byte(len(tmp))}, tmp...)
	}
	return append(append([]byte{tag}, head...), body...)
}

// asn1Integer 编码 INTEGER。
func asn1Integer(v int64) []byte {
	var b []byte
	switch {
	case v == 0:
		b = []byte{0}
	case v > 0:
		for x := v; x > 0; x >>= 8 {
			b = append([]byte{byte(x)}, b...)
		}
		if b[0]&0x80 != 0 {
			b = append([]byte{0}, b...)
		}
	default:
		for x := v; x < -1; x >>= 8 {
			b = append([]byte{byte(x)}, b...)
		}
	}
	return asn1TLV(0x02, b)
}

// asn1OID 编码 OBJECT IDENTIFIER（点分十进制）。
func asn1OID(oid string) ([]byte, error) {
	parts := splitTrim(oid, ".")
	if len(parts) < 2 {
		return nil, fmt.Errorf("snmp: 非法 OID %q", oid)
	}
	vals := make([]int64, 0, len(parts))
	for _, p := range parts {
		v, err := strconv.ParseInt(p, 10, 64)
		if err != nil || v < 0 {
			return nil, fmt.Errorf("snmp: OID 段非法 %q", p)
		}
		vals = append(vals, v)
	}
	var body []byte
	switch {
	case vals[0] < 40:
		body = append(body, byte(vals[0]*40+vals[1]))
	default:
		body = append(body, byte(40+vals[1]))
	}
	for _, v := range vals[2:] {
		if v < 0x80 {
			body = append(body, byte(v))
			continue
		}
		var tmp []byte
		for x := v; ; x >>= 7 {
			b := byte(x & 0x7F)
			if x > 0x7F {
				b |= 0x80
			}
			tmp = append([]byte{b}, tmp...)
			if x <= 0x7F {
				break
			}
		}
		body = append(body, tmp...)
	}
	return asn1TLV(0x06, body), nil
}

// asn1Varbind 编码 OID=值 绑定（值支持整数与字符串，空值用于 GET）。
func asn1Varbind(oid, value string) ([]byte, error) {
	oidBytes, err := asn1OID(oid)
	if err != nil {
		return nil, err
	}
	var val []byte
	switch {
	case value == "":
		val = asn1TLV(0x05, nil) // NULL
	case isIntegerText(value):
		n, _ := strconv.ParseInt(strings.TrimSpace(value), 10, 64)
		val = asn1Integer(n)
	default:
		val = asn1TLV(0x04, []byte(value))
	}
	return asn1TLV(0x30, append(oidBytes, val...)), nil
}

// isIntegerText 判断文本为纯十进制整数。
func isIntegerText(v string) bool {
	v = strings.TrimSpace(v)
	if v == "" {
		return false
	}
	for i, ch := range v {
		if ch == '-' && i == 0 {
			continue
		}
		if ch < '0' || ch > '9' {
			return false
		}
	}
	return true
}

// snmpBuildMessage 组装 v2c 报文：SEQUENCE(version, community, PDU)。
func snmpBuildMessage(community string, pduTag byte, pduBody []byte) []byte {
	var body []byte
	body = append(body, asn1Integer(int64(snmpVersion2c))...)
	body = append(body, asn1TLV(0x04, []byte(community))...)
	body = append(body, asn1TLV(pduTag, pduBody)...)
	return asn1TLV(0x30, body)
}

// asn1PDUBody 组装 PDU 体：request-id/error-status/error-index/varbind-list。
func asn1PDUBody(reqID uint32, vbs []byte) []byte {
	var body []byte
	body = append(body, asn1Integer(int64(reqID))...)
	body = append(body, asn1Integer(0)...)
	body = append(body, asn1Integer(0)...)
	body = append(body, asn1TLV(0x30, vbs)...)
	return body
}

// snmpBuildSetPDU 构造带反馈 SET 报文（request-id 为真实值，用于响应匹配）。
func snmpBuildSetPDU(community string, reqID uint32, oid, value string) ([]byte, error) {
	vb, err := asn1Varbind(oid, value)
	if err != nil {
		return nil, err
	}
	return snmpBuildMessage(community, snmpPDUSet, asn1PDUBody(reqID, vb)), nil
}

// snmpBuildGetPDU 构造 GET 报文。
func snmpBuildGetPDU(community string, reqID uint32, oids []string) ([]byte, error) {
	var vbs []byte
	for _, oid := range oids {
		vb, err := asn1Varbind(oid, "")
		if err != nil {
			return nil, err
		}
		vbs = append(vbs, vb...)
	}
	return snmpBuildMessage(community, snmpPDUGet, asn1PDUBody(reqID, vbs)), nil
}

// snmpGetMany 对给定 OID 批量 GET（超时按重试次数重发）。
func snmpGetMany(ctx context.Context, addr, comm string, oids []string) (map[string]string, error) {
	reqID := uint32(time.Now().UnixNano() & 0x7FFFFFFF)
	msg, err := snmpBuildGetPDU(community(comm), reqID, oids)
	if err != nil {
		return nil, err
	}
	conn, err := net.DialTimeout("udp", snmpEndpoint(addr), snmpTimeout)
	if err != nil {
		return nil, err
	}
	defer func() { _ = conn.Close() }()

	buf := make([]byte, snmpReadBufferSize)
	var lastErr error
	for attempt := 0; attempt <= snmpRetries; attempt++ {
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		_ = conn.SetDeadline(time.Now().Add(snmpTimeout))
		if _, err := conn.Write(msg); err != nil {
			lastErr = err
			continue
		}
		n, err := conn.Read(buf)
		if err != nil {
			lastErr = err
			continue
		}
		return snmpParseGetResponse(buf[:n], reqID)
	}
	return nil, lastErr
}

// snmpParseResponse 解析响应报文，校验请求 ID 后返回。
func snmpParseResponse(data []byte, wantReqID uint32) (uint32, error) {
	id, _, err := asn1ReadRequestID(data)
	if err != nil {
		return 0, err
	}
	if id != wantReqID {
		return 0, fmt.Errorf("snmp: 响应请求 ID 不匹配 %d != %d", id, wantReqID)
	}
	return id, nil
}

// snmpParseGetResponse 解析 GET 响应中的 varbind 值为 OID→文本。
func snmpParseGetResponse(data []byte, wantReqID uint32) (map[string]string, error) {
	id, pduRest, err := asn1ReadRequestID(data)
	if err != nil {
		return nil, err
	}
	if id != wantReqID {
		return nil, fmt.Errorf("snmp: 响应请求 ID 不匹配 %d != %d", id, wantReqID)
	}
	// 跳过 error-status / error-index
	for i := 0; i < 2; i++ {
		if len(pduRest) < 2 || pduRest[0] != 0x02 {
			return nil, errors.New("snmp: PDU 错误域缺失")
		}
		l, rest, err := asn1Length(pduRest[1:])
		if err != nil || uint64(len(rest)) < l {
			return nil, errors.New("snmp: 错误域不完整")
		}
		pduRest = rest[l:]
	}
	return asn1ReadVarbinds(pduRest)
}

// ---------------- BER 解码 ----------------

// asn1Length 解析长度域，返回长度与剩余字节。
func asn1Length(b []byte) (uint64, []byte, error) {
	if len(b) == 0 {
		return 0, nil, errors.New("snmp: 缺少长度域")
	}
	if b[0] < 0x80 {
		return uint64(b[0]), b[1:], nil
	}
	n := int(b[0] & 0x7F)
	if n == 0 || n > 4 || len(b) < 1+n {
		return 0, nil, errors.New("snmp: 长度域非法")
	}
	var v uint64
	for _, ch := range b[1 : 1+n] {
		v = v<<8 | uint64(ch)
	}
	return v, b[1+n:], nil
}

// asn1ReadRequestID 依次跳过 version/community，读取 PDU 内 request-id，
// 返回 request-id 与 PDU 剩余内容。
func asn1ReadRequestID(data []byte) (uint32, []byte, error) {
	if len(data) == 0 || data[0] != 0x30 {
		return 0, nil, errors.New("snmp: 非 SEQUENCE 报文")
	}
	_, rest, err := asn1Length(data[1:])
	if err != nil {
		return 0, nil, err
	}
	// version INTEGER
	if len(rest) < 2 || rest[0] != 0x02 {
		return 0, nil, errors.New("snmp: 缺少 version")
	}
	vl, vrest, err := asn1Length(rest[1:])
	if err != nil || uint64(len(vrest)) < vl {
		return 0, nil, errors.New("snmp: version 不完整")
	}
	rest = vrest[vl:]
	// community OCTET STRING
	if len(rest) < 2 || rest[0] != 0x04 {
		return 0, nil, errors.New("snmp: 缺少 community")
	}
	cl, crest, err := asn1Length(rest[1:])
	if err != nil || uint64(len(crest)) < cl {
		return 0, nil, errors.New("snmp: community 不完整")
	}
	rest = crest[cl:]
	// PDU
	if len(rest) < 2 {
		return 0, nil, errors.New("snmp: 缺少 PDU")
	}
	pduTag := rest[0]
	if pduTag != snmpPDUResponse && pduTag != snmpPDUSet && pduTag != snmpPDUGet {
		return 0, nil, fmt.Errorf("snmp: 非预期 PDU 类型 0x%02X", pduTag)
	}
	pl, prest, err := asn1Length(rest[1:])
	if err != nil || uint64(len(prest)) < pl {
		return 0, nil, errors.New("snmp: PDU 不完整")
	}
	pdu := prest[:pl]
	rest = prest[pl:]
	// request-id INTEGER
	if len(pdu) < 2 || pdu[0] != 0x02 {
		return 0, nil, errors.New("snmp: PDU 缺少 request-id")
	}
	idl, idrest, err := asn1Length(pdu[1:])
	if err != nil || idl == 0 || idl > 4 || uint64(len(idrest)) < idl {
		return 0, nil, errors.New("snmp: request-id 不完整")
	}
	var id uint32
	for _, ch := range idrest[:idl] {
		id = id<<8 | uint32(ch)
	}
	return id, rest, nil
}

// asn1ReadVarbinds 解析 varbind 列表（PDU 体剩余部分），返回 OID→值文本。
func asn1ReadVarbinds(b []byte) (map[string]string, error) {
	if len(b) < 2 || b[0] != 0x30 {
		return nil, errors.New("snmp: 缺少 varbind 列表")
	}
	vl, vrest, err := asn1Length(b[1:])
	if err != nil || uint64(len(vrest)) < vl {
		return nil, errors.New("snmp: varbind 列表不完整")
	}
	list := vrest[:vl]
	out := map[string]string{}
	for len(list) > 1 {
		if list[0] != 0x30 {
			return nil, errors.New("snmp: 非法 varbind")
		}
		l, rest, err := asn1Length(list[1:])
		if err != nil || uint64(len(rest)) < l {
			return nil, errors.New("snmp: varbind 不完整")
		}
		vb := rest[:l]
		list = rest[l:]
		if len(vb) < 4 || vb[0] != 0x06 {
			continue
		}
		ol, orest, err := asn1Length(vb[1:])
		if err != nil || uint64(len(orest)) < ol {
			continue
		}
		oid := decodeOID(orest[:ol])
		val := decodeValueText(orest[ol:])
		if oid != "" {
			out[oid] = val
		}
	}
	return out, nil
}

// decodeOID 解码 BER OBJECT IDENTIFIER 为点分十进制。
func decodeOID(b []byte) string {
	if len(b) == 0 {
		return ""
	}
	first := b[0]
	var parts []string
	if first < 40 {
		parts = append(parts, "0", strconv.Itoa(int(first)))
	} else if first < 80 {
		parts = append(parts, "1", strconv.Itoa(int(first-40)))
	} else {
		parts = append(parts, "2", strconv.Itoa(int(first-40)))
	}
	var v int64
	for _, ch := range b[1:] {
		v = v<<7 | int64(ch&0x7F)
		if ch&0x80 == 0 {
			parts = append(parts, strconv.FormatInt(v, 10))
			v = 0
		}
	}
	return strings.Join(parts, ".")
}

// decodeValueText 解码 varbind 值为文本（INTEGER 转十进制，字符串/计数按原文）。
func decodeValueText(b []byte) string {
	if len(b) < 2 {
		return ""
	}
	switch b[0] {
	case 0x02: // INTEGER
		l, rest, err := asn1Length(b[1:])
		if err != nil || l == 0 || uint64(len(rest)) < l {
			return ""
		}
		var v int64
		raw := rest[:l]
		if raw[0]&0x80 != 0 { // 负数：符号扩展
			v = -1
		}
		for _, ch := range raw {
			v = v<<8 | int64(ch)
		}
		return strconv.FormatInt(v, 10)
	case 0x04, 0x40, 0x41, 0x42, 0x43: // OctetString / Counter / Gauge
		l, rest, err := asn1Length(b[1:])
		if err != nil || uint64(len(rest)) < l {
			return ""
		}
		raw := rest[:l]
		if len(raw) == 8 && b[0] == 0x40 { // Counter32/64 直接转数值
			var v uint64
			for _, ch := range raw {
				v = v<<8 | uint64(ch)
			}
			return strconv.FormatUint(v, 10)
		}
		return strings.TrimRight(string(raw), "\x00")
	default:
		return ""
	}
}
