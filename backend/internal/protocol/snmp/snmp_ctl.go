// Package snmp —— ISMServer 逆向还原（SnmpCtl.go）。
//
// 依据 legacy/analysis/symbols.json：SnmpCtl 提供 InitDeviceSnmpInfo/GatherSnmpOids/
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

	"fcxweb/backend/internal/global"
	"fcxweb/backend/internal/models"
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
func (snmpCtl *SnmpCtl) InitDeviceSnmpInfo(deviceAddr string) error {
	if snmpCtl == nil {
		return ErrSnmpNotReady
	}
	snmpCtl.mu.Lock()
	defer snmpCtl.mu.Unlock()
	snmpCtl.DeviceAddress = deviceAddr
	snmpCtl.points = nil
	snmpCtl.byOID = map[string]int{}
	snmpCtl.history = map[string][]string{}

	db := models.DB
	if db == nil {
		return nil
	}
	var snmpRows []*models.SnmpDevicesDataModel
	if err := db.Find(&snmpRows).Error; err != nil {
		return err
	}
	for _, snmpRow := range snmpRows {
		if snmpRow == nil {
			continue
		}
		oid := normalizedSNMPOID(snmpRow.OID)
		if oid == "" {
			continue
		}
		if _, dup := snmpCtl.byOID[oid]; dup {
			continue
		}
		snmpCtl.byOID[oid] = len(snmpCtl.points)
		snmpCtl.points = append(snmpCtl.points, &SnmpPoint{
			Point:    snmpRow,
			OID:      oid,
			AuthCode: snmpAuthCode(snmpRow.Auth),
		})
	}
	prioritizeSNMPOIDs(snmpCtl.points)
	snmpRuntimeEvent("init", deviceAddr, len(snmpCtl.points))
	return nil
}

// GatherSnmpOids 对点表全部 OID 执行批量 GET 采集，返回值写入点表 LastValue，
// 需要历史记录（IsRecord=1）的点位追加进历史缓存；单个 OID 失败不中断整轮。
func (snmpCtl *SnmpCtl) GatherSnmpOids(ctx context.Context) error {
	if snmpCtl == nil {
		return ErrSnmpNotReady
	}
	snmpCtl.mu.Lock()
	addr := snmpCtl.DeviceAddress
	comm := snmpCtl.ReadCommunity
	if comm == "" {
		comm = snmpCommunity
	}
	oids := make([]string, 0, len(snmpCtl.points))
	for _, oidsValue := range snmpCtl.points {
		oids = append(oids, oidsValue.OID)
	}
	snmpCtl.mu.Unlock()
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

	snmpCtl.mu.Lock()
	defer snmpCtl.mu.Unlock()
	for _, currentOidsValue := range snmpCtl.points {
		oidsItem, ok := values[currentOidsValue.OID]
		if !ok || oidsItem == "" {
			continue
		}
		currentOidsValue.LastValue = oidsItem
		if currentOidsValue.Point != nil && currentOidsValue.Point.IsRecord == 1 {
			if snmpCtl.history == nil {
				snmpCtl.history = map[string][]string{}
			}
			snmpCtl.history[currentOidsValue.OID] = append(snmpCtl.history[currentOidsValue.OID], oidsItem)
		}
	}
	return nil
}

// DealWithSnmpCtlAlarmData 处理报警：对 IsAlarm=1 的点位按采集值沿触发落库
// （触发写 AlarmMessage，恢复写 AlarmClearMessage 并记录 ClearTime）。
func (snmpCtl *SnmpCtl) DealWithSnmpCtlAlarmData() error {
	if snmpCtl == nil {
		return ErrSnmpNotReady
	}
	db := models.DB
	if db == nil {
		return nil
	}
	snmpCtl.mu.Lock()
	defer snmpCtl.mu.Unlock()
	now := time.Now()
	for _, alarmValue := range snmpCtl.points {
		if alarmValue.Point == nil || alarmValue.Point.IsAlarm != 1 {
			continue
		}
		active := snmpValueActive(alarmValue.LastValue)
		if alarmValue.AlarmActive == active {
			continue
		}
		alarmValue.AlarmActive = active
		alarmRecord := models.DevicesAlarmList{
			AlarmName:  alarmValue.Point.Name,
			DeviceUuid: alarmValue.Point.Uuid,
			DeviceName: alarmValue.Point.Name,
			DataUuid:   alarmValue.Point.Uuid,
			HappenTime: now,
			AlarmLevel: alarmValue.Point.AlarmLevel,
		}
		if active {
			alarmRecord.AlarmMessage = snmpAlarmText(alarmValue.Point.AlarmMessage, alarmValue.Point.Name, alarmValue.LastValue)
		} else {
			alarmRecord.ClearTime = now
			alarmRecord.AlarmClearMessage = snmpAlarmText(alarmValue.Point.AlarmClearMessage, alarmValue.Point.Name, alarmValue.LastValue)
		}
		_ = db.Create(&alarmRecord).Error
	}
	return nil
}

// DealWithSnmpHistoryData 把历史缓存批量写入 device_real_data 后清空缓存。
func (snmpCtl *SnmpCtl) DealWithSnmpHistoryData() error {
	if snmpCtl == nil {
		return ErrSnmpNotReady
	}
	db := models.DB
	if db == nil {
		return nil
	}
	snmpCtl.mu.Lock()
	pending := snmpCtl.history
	snmpCtl.history = map[string][]string{}
	points := make([]*SnmpPoint, 0, len(pending))
	for _, historyValue := range snmpCtl.points {
		if _, ok := pending[historyValue.OID]; ok {
			points = append(points, historyValue)
		}
	}
	snmpCtl.mu.Unlock()
	if len(pending) == 0 {
		return nil
	}
	for _, currentHistoryValue := range points {
		values := pending[currentHistoryValue.OID]
		if currentHistoryValue.Point == nil {
			continue
		}
		for _, previousHistoryValue := range values {
			historyRecord := models.DeviceRealData{
				Name:          currentHistoryValue.Point.Name,
				DeviceName:    currentHistoryValue.Point.Name,
				OID:           currentHistoryValue.OID,
				Uuid:          currentHistoryValue.Point.Uuid,
				ModelDataUuid: currentHistoryValue.Point.Uuid,
				Value:         previousHistoryValue,
				DeviceUuid:    currentHistoryValue.Point.Uuid,
				DataUnit:      currentHistoryValue.Point.DataUnit,
				UpdatedAt:     time.Now(),
			}
			_ = db.Create(&historyRecord).Error
		}
	}
	return nil
}

// SnmpSetWithFeedbackContext 带反馈的 SNMP SET：发送 SET-PDU 并等待响应确认，
// 超时按重试次数重发；ctx 取消或全部尝试失败返回错误。
func (snmpCtl *SnmpCtl) SnmpSetWithFeedbackContext(ctx context.Context, oid, textContent string) error {
	if snmpCtl == nil {
		return ErrSnmpNotReady
	}
	if len(splitTrim(oid, ".")) < 2 {
		return fmt.Errorf("snmp: 非法 OID %q", oid)
	}
	snmpCtl.mu.Lock()
	addr := snmpCtl.DeviceAddress
	comm := snmpCtl.WriteCommunity
	if comm == "" {
		comm = snmpCommunity
	}
	snmpCtl.nextReq++
	reqID := requestIDSet + snmpCtl.nextReq
	snmpCtl.mu.Unlock()
	if addr == "" {
		return ErrSnmpNotReady
	}

	setPDU, err := snmpBuildSetPDU(community(comm), reqID, oid, textContent)
	if err != nil {
		return err
	}

	conn, err := net.DialTimeout("udp", snmpEndpoint(addr), snmpTimeout)
	if err != nil {
		return err
	}
	defer func() { _ = conn.Close() }()

	payloadBytes := make([]byte, snmpReadBufferSize)
	for attempt := 0; attempt <= snmpRetries; attempt++ {
		if err := ctx.Err(); err != nil {
			return err
		}
		_ = conn.SetDeadline(time.Now().Add(snmpTimeout))
		if _, err := conn.Write(setPDU); err != nil {
			return err
		}
		contextValue, err := conn.Read(payloadBytes)
		if err != nil {
			if attempt < snmpRetries && ctx.Err() == nil {
				continue
			}
			return err
		}
		gotID, err := snmpParseResponse(payloadBytes[:contextValue], reqID)
		if err != nil {
			return err
		}
		if gotID == reqID {
			snmpSetAcknowledged(oid, textContent)
			return nil
		}
	}
	return errors.New("snmp: SET 无反馈确认")
}

// pushStaticDeviceOffline 推送一次静态离线：把点位值清零并复位报警沿。
func (snmpCtl *SnmpCtl) pushStaticDeviceOffline(oid string) {
	if snmpCtl == nil {
		return
	}
	snmpCtl.mu.Lock()
	defer snmpCtl.mu.Unlock()
	i, ok := snmpCtl.byOID[normalizedSNMPOID(oid)]
	if !ok {
		return
	}
	offlineItem := snmpCtl.points[i]
	offlineItem.LastValue = "0"
	offlineItem.AlarmActive = false
}

// splitArray 按 sep 切分字符串并去除空白段（保留符号，语义同 splitTrim）。
func (snmpCtl *SnmpCtl) splitArray(text, sep string) []string {
	return splitTrim(text, sep)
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
		for dsValue := i; dsValue > 0 && snmpPointLess(points[dsValue], points[dsValue-1]); dsValue-- {
			points[dsValue], points[dsValue-1] = points[dsValue-1], points[dsValue]
		}
	}
}

// snmpPointLess a 的报警等级是否高于 b。
func snmpPointLess(snmpPoint, snmpPoint2 *SnmpPoint) bool {
	al, bl := 0, 0
	if snmpPoint.Point != nil {
		al = snmpPoint.Point.AlarmLevel
	}
	if snmpPoint2.Point != nil {
		bl = snmpPoint2.Point.AlarmLevel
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
		if number, err := strconv.Atoi(strings.TrimSpace(auth)); err == nil && number > 0 {
			return number
		}
		return 1
	}
}

// snmpValueActive 判断采集值是否处于报警态：非零数值视为触发。
func snmpValueActive(text string) bool {
	text = strings.TrimSpace(text)
	if text == "" {
		return false
	}
	if number, err := strconv.ParseFloat(text, 64); err == nil {
		return number != 0
	}
	return strings.EqualFold(text, "true") || text == "1"
}

// snmpAlarmText 报警文案：配置文案优先，占位符 %s 依次替换为点位名/当前值。
func snmpAlarmText(text, itemName, textContent string) string {
	if strings.TrimSpace(text) == "" {
		return fmt.Sprintf("%s 当前值 %s", itemName, textContent)
	}
	return fmt.Sprintf(text+" %s %s", itemName, textContent)
}

// snmpRuntimeEvent 采集运行时事件日志。
func snmpRuntimeEvent(stage, addr string, count int) {
	snmpWriteLock()
	global.GetLogger().Infof("snmp %s device=%s points=%d", stage, addr, count)
	snmpWriteUnlock()
}

// snmpSetAcknowledged SET 确认后记录日志（保留符号）。
func snmpSetAcknowledged(oid, textContent string) {
	snmpRuntimeEvent("set", oid, 0)
	_ = textContent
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
func splitTrim(text, sep string) []string {
	var out []string
	for _, trimValue := range strings.Split(text, sep) {
		if observedText := strings.TrimSpace(trimValue); observedText != "" {
			out = append(out, observedText)
		}
	}
	return out
}

// ---------------- SNMP v2c 报文编码 ----------------

// asn1TLV 编码 tag-length-value。
func asn1TLV(tag byte, body []byte) []byte {
	var head []byte
	count := len(body)
	if count < 0x80 {
		head = []byte{byte(count)}
	} else {
		var payloadBytes []byte
		for tlvValue := count; tlvValue > 0; tlvValue >>= 8 {
			payloadBytes = append([]byte{byte(tlvValue)}, payloadBytes...)
		}
		head = append([]byte{0x80 | byte(len(payloadBytes))}, payloadBytes...)
	}
	return append(append([]byte{tag}, head...), body...)
}

// asn1Integer 编码 INTEGER。
func asn1Integer(count int64) []byte {
	var payload []byte
	switch {
	case count == 0:
		payload = []byte{0}
	case count > 0:
		for integerValue := count; integerValue > 0; integerValue >>= 8 {
			payload = append([]byte{byte(integerValue)}, payload...)
		}
		if payload[0]&0x80 != 0 {
			payload = append([]byte{0}, payload...)
		}
	default:
		for currentIntegerValue := count; currentIntegerValue < -1; currentIntegerValue >>= 8 {
			payload = append([]byte{byte(currentIntegerValue)}, payload...)
		}
	}
	return asn1TLV(0x02, payload)
}

// asn1OID 编码 OBJECT IDENTIFIER（点分十进制）。
func asn1OID(oid string) ([]byte, error) {
	parts := splitTrim(oid, ".")
	if len(parts) < 2 {
		return nil, fmt.Errorf("snmp: 非法 OID %q", oid)
	}
	vals := make([]int64, 0, len(parts))
	for _, oidValue := range parts {
		number, err := strconv.ParseInt(oidValue, 10, 64)
		if err != nil || number < 0 {
			return nil, fmt.Errorf("snmp: OID 段非法 %q", oidValue)
		}
		vals = append(vals, number)
	}
	var body []byte
	switch {
	case vals[0] < 40:
		body = append(body, byte(vals[0]*40+vals[1]))
	default:
		body = append(body, byte(40+vals[1]))
	}
	for _, currentOidValue := range vals[2:] {
		if currentOidValue < 0x80 {
			body = append(body, byte(currentOidValue))
			continue
		}
		var payloadBytes []byte
		for previousOidValue := currentOidValue; ; previousOidValue >>= 7 {
			numberValue := byte(previousOidValue & 0x7F)
			if previousOidValue > 0x7F {
				numberValue |= 0x80
			}
			payloadBytes = append([]byte{numberValue}, payloadBytes...)
			if previousOidValue <= 0x7F {
				break
			}
		}
		body = append(body, payloadBytes...)
	}
	return asn1TLV(0x06, body), nil
}

// asn1Varbind 编码 OID=值 绑定（值支持整数与字符串，空值用于 GET）。
func asn1Varbind(oid, textContent string) ([]byte, error) {
	oidBytes, err := asn1OID(oid)
	if err != nil {
		return nil, err
	}
	var payloadBytes []byte
	switch {
	case textContent == "":
		payloadBytes = asn1TLV(0x05, nil) // NULL
	case isIntegerText(textContent):
		number, _ := strconv.ParseInt(strings.TrimSpace(textContent), 10, 64)
		payloadBytes = asn1Integer(number)
	default:
		payloadBytes = asn1TLV(0x04, []byte(textContent))
	}
	return asn1TLV(0x30, append(oidBytes, payloadBytes...)), nil
}

// isIntegerText 判断文本为纯十进制整数。
func isIntegerText(text string) bool {
	text = strings.TrimSpace(text)
	if text == "" {
		return false
	}
	for i, ch := range text {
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
func snmpBuildSetPDU(community string, reqID uint32, oid, textContent string) ([]byte, error) {
	vb, err := asn1Varbind(oid, textContent)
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
	manyMessage, err := snmpBuildGetPDU(community(comm), reqID, oids)
	if err != nil {
		return nil, err
	}
	conn, err := net.DialTimeout("udp", snmpEndpoint(addr), snmpTimeout)
	if err != nil {
		return nil, err
	}
	defer func() { _ = conn.Close() }()

	payloadBytes := make([]byte, snmpReadBufferSize)
	var lastErr error
	for attempt := 0; attempt <= snmpRetries; attempt++ {
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		_ = conn.SetDeadline(time.Now().Add(snmpTimeout))
		if _, err := conn.Write(manyMessage); err != nil {
			lastErr = err
			continue
		}
		manyValue, err := conn.Read(payloadBytes)
		if err != nil {
			lastErr = err
			continue
		}
		return snmpParseGetResponse(payloadBytes[:manyValue], reqID)
	}
	return nil, lastErr
}

// snmpParseResponse 解析响应报文，校验请求 ID 后返回。
func snmpParseResponse(payloadBytes []byte, wantReqID uint32) (uint32, error) {
	recordID, _, err := asn1ReadRequestID(payloadBytes)
	if err != nil {
		return 0, err
	}
	if recordID != wantReqID {
		return 0, fmt.Errorf("snmp: 响应请求 ID 不匹配 %d != %d", recordID, wantReqID)
	}
	return recordID, nil
}

// snmpParseGetResponse 解析 GET 响应中的 varbind 值为 OID→文本。
func snmpParseGetResponse(payloadBytes []byte, wantReqID uint32) (map[string]string, error) {
	recordID, pduRest, err := asn1ReadRequestID(payloadBytes)
	if err != nil {
		return nil, err
	}
	if recordID != wantReqID {
		return nil, fmt.Errorf("snmp: 响应请求 ID 不匹配 %d != %d", recordID, wantReqID)
	}
	// 跳过 error-status / error-index
	for i := 0; i < 2; i++ {
		if len(pduRest) < 2 || pduRest[0] != 0x02 {
			return nil, errors.New("snmp: PDU 错误域缺失")
		}
		numberValue, rest, err := asn1Length(pduRest[1:])
		if err != nil || uint64(len(rest)) < numberValue {
			return nil, errors.New("snmp: 错误域不完整")
		}
		pduRest = rest[numberValue:]
	}
	return asn1ReadVarbinds(pduRest)
}

// ---------------- BER 解码 ----------------

// asn1Length 解析长度域，返回长度与剩余字节。
func asn1Length(payload []byte) (uint64, []byte, error) {
	if len(payload) == 0 {
		return 0, nil, errors.New("snmp: 缺少长度域")
	}
	if payload[0] < 0x80 {
		return uint64(payload[0]), payload[1:], nil
	}
	numberValue := int(payload[0] & 0x7F)
	if numberValue == 0 || numberValue > 4 || len(payload) < 1+numberValue {
		return 0, nil, errors.New("snmp: 长度域非法")
	}
	var count uint64
	for _, ch := range payload[1 : 1+numberValue] {
		count = count<<8 | uint64(ch)
	}
	return count, payload[1+numberValue:], nil
}

// asn1ReadRequestID 依次跳过 version/community，读取 PDU 内 request-id，
// 返回 request-id 与 PDU 剩余内容。
func asn1ReadRequestID(payloadBytes []byte) (uint32, []byte, error) {
	if len(payloadBytes) == 0 || payloadBytes[0] != 0x30 {
		return 0, nil, errors.New("snmp: 非 SEQUENCE 报文")
	}
	_, rest, err := asn1Length(payloadBytes[1:])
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
	var recordID uint32
	for _, ch := range idrest[:idl] {
		recordID = recordID<<8 | uint32(ch)
	}
	return recordID, rest, nil
}

// asn1ReadVarbinds 解析 varbind 列表（PDU 体剩余部分），返回 OID→值文本。
func asn1ReadVarbinds(payload []byte) (map[string]string, error) {
	if len(payload) < 2 || payload[0] != 0x30 {
		return nil, errors.New("snmp: 缺少 varbind 列表")
	}
	vl, vrest, err := asn1Length(payload[1:])
	if err != nil || uint64(len(vrest)) < vl {
		return nil, errors.New("snmp: varbind 列表不完整")
	}
	varbindsList := vrest[:vl]
	out := map[string]string{}
	for len(varbindsList) > 1 {
		if varbindsList[0] != 0x30 {
			return nil, errors.New("snmp: 非法 varbind")
		}
		numberValue, rest, err := asn1Length(varbindsList[1:])
		if err != nil || uint64(len(rest)) < numberValue {
			return nil, errors.New("snmp: varbind 不完整")
		}
		vb := rest[:numberValue]
		varbindsList = rest[numberValue:]
		if len(vb) < 4 || vb[0] != 0x06 {
			continue
		}
		ol, orest, err := asn1Length(vb[1:])
		if err != nil || uint64(len(orest)) < ol {
			continue
		}
		oid := decodeOID(orest[:ol])
		textContent := decodeValueText(orest[ol:])
		if oid != "" {
			out[oid] = textContent
		}
	}
	return out, nil
}

// decodeOID 解码 BER OBJECT IDENTIFIER 为点分十进制。
func decodeOID(payload []byte) string {
	if len(payload) == 0 {
		return ""
	}
	first := payload[0]
	var parts []string
	if first < 40 {
		parts = append(parts, "0", strconv.Itoa(int(first)))
	} else if first < 80 {
		parts = append(parts, "1", strconv.Itoa(int(first-40)))
	} else {
		parts = append(parts, "2", strconv.Itoa(int(first-40)))
	}
	var count int64
	for _, ch := range payload[1:] {
		count = count<<7 | int64(ch&0x7F)
		if ch&0x80 == 0 {
			parts = append(parts, strconv.FormatInt(count, 10))
			count = 0
		}
	}
	return strings.Join(parts, ".")
}

// decodeValueText 解码 varbind 值为文本（INTEGER 转十进制，字符串/计数按原文）。
func decodeValueText(payload []byte) string {
	if len(payload) < 2 {
		return ""
	}
	switch payload[0] {
	case 0x02: // INTEGER
		numberValue, rest, err := asn1Length(payload[1:])
		if err != nil || numberValue == 0 || uint64(len(rest)) < numberValue {
			return ""
		}
		var count int64
		raw := rest[:numberValue]
		if raw[0]&0x80 != 0 { // 负数：符号扩展
			count = -1
		}
		for _, ch := range raw {
			count = count<<8 | int64(ch)
		}
		return strconv.FormatInt(count, 10)
	case 0x04, 0x40, 0x41, 0x42, 0x43: // OctetString / Counter / Gauge
		currentNumberValue, rest, err := asn1Length(payload[1:])
		if err != nil || uint64(len(rest)) < currentNumberValue {
			return ""
		}
		raw := rest[:currentNumberValue]
		if len(raw) == 8 && payload[0] == 0x40 { // Counter32/64 直接转数值
			var currentCount uint64
			for _, ch := range raw {
				currentCount = currentCount<<8 | uint64(ch)
			}
			return strconv.FormatUint(currentCount, 10)
		}
		return strings.TrimRight(string(raw), "\x00")
	default:
		return ""
	}
}
