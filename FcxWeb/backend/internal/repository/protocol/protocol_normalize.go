// protocol 协议点位归一化实现（由 models 迁入）。
package protocol

import (
	"errors"
	"fmt"
	"strconv"
	"strings"

	"fcxweb/backend/internal/models"
)

func validateFinsData(finsDevicesDataModel *models.FinsDevicesDataModel) error {
	if finsDevicesDataModel == nil {
		return errors.New("Fins: 点位为空")
	}
	switch strings.ToUpper(finsDevicesDataModel.Area) {
	case "CIO", "W", "H", "D", "EM", "E", "A", "B":
	default:
		return fmt.Errorf("Fins: 未知存储区 %q", finsDevicesDataModel.Area)
	}
	if finsDevicesDataModel.Address < 0 {
		return errors.New("Fins: address 不能为负")
	}
	if finsDevicesDataModel.EmBank < 0 {
		return errors.New("Fins: em_bank 不能为负")
	}
	if finsDevicesDataModel.Bit < 0 || finsDevicesDataModel.Bit > 15 {
		return fmt.Errorf("Fins: bit 越界 %d（合法 0..15）", finsDevicesDataModel.Bit)
	}
	if err := validateFinsConversion(finsDevicesDataModel.ConversionExpression); err != nil {
		return err
	}
	finsName, code, _, err := protoRealDataType(cfgFins, finsDevicesDataModel.Type)
	if err != nil {
		return err
	}
	finsDevicesDataModel.Type = finsName
	switch code {
	case realTypeString:
		if finsDevicesDataModel.StringMaxLength <= 0 {
			return errors.New("Fins: 字符串类型必须指定 string_max_length")
		}
		if finsDevicesDataModel.WordCount <= 0 {
			finsDevicesDataModel.WordCount = (finsDevicesDataModel.StringMaxLength + 1) / 2
		}
	case realTypeBool:
		if finsDevicesDataModel.WordCount <= 0 {
			finsDevicesDataModel.WordCount = 1
		}
	default:
		need := (realDataTypeWidth(code) + 15) / 16
		if finsDevicesDataModel.WordCount == 0 {
			finsDevicesDataModel.WordCount = need
		} else if finsDevicesDataModel.WordCount < need {
			return fmt.Errorf("Fins: word_count %d 小于数据类型 %s 所需 %d", finsDevicesDataModel.WordCount, finsName, need)
		}
	}
	if finsDevicesDataModel.IsHaveUnsigned < 0 || finsDevicesDataModel.IsHaveUnsigned > 1 {
		finsDevicesDataModel.IsHaveUnsigned = 0
	}
	return nil
}

// NormalizeAndValidateFinsModel 归一化并校验单个 Fins 点位
func NormalizeAndValidateFinsModel(finsDevicesDataModel *models.FinsDevicesDataModel) error {
	if err := normalizeFinsData(finsDevicesDataModel); err != nil {
		return err
	}
	if _, err := finsPointWordCount(finsDevicesDataModel.Type, finsDevicesDataModel.StringMaxLength, finsDevicesDataModel.IsHaveUnsigned); err != nil {
		return err
	}
	return nil
}

// iec104PointAddress 组装 IEC104 点地址：公共地址（data_category）<< 16 | 信息体地址（data_point），
// ASDU 类型标识由 data_category 的高字节决定
func iec104PointAddress(dataCategory, dataPoint int) (uint32, byte, error) {
	if dataCategory < 0 || dataCategory > 0xFFFF {
		return 0, 0, fmt.Errorf("IEC104: 公共地址越界 %d", dataCategory)
	}
	if dataPoint < 0 || dataPoint > 0xFFFF {
		return 0, 0, fmt.Errorf("IEC104: 信息体地址越界 %d", dataPoint)
	}
	typ := byte(dataCategory >> 8)
	switch typ {
	case 1, 9, 11, 13, 30, 36, 45, 46, 50, 100, 101, 103:
	default:
		return 0, 0, fmt.Errorf("IEC104: 不支持的 ASDU 类型标识 %d", typ)
	}
	return uint32(dataCategory&0xFF)<<16 | uint32(dataPoint), typ, nil
}

func opcuaNormalizeNodeId(nodeid string) (string, error) {
	text := strings.TrimSpace(nodeid)
	if !strings.Contains(text, ";") {
		return "", fmt.Errorf("OPC UA: NodeId 缺少命名空间 %q", nodeid)
	}
	head, ident := text[:strings.Index(text, ";")], text[strings.Index(text, ";")+1:]
	if !strings.HasPrefix(head, "ns=") {
		return "", fmt.Errorf("OPC UA: NodeId 首段应为 ns=<n>，实际 %q", head)
	}
	nodeIndex, err := strconv.Atoi(strings.TrimSpace(head[3:]))
	if err != nil || nodeIndex < 0 {
		return "", fmt.Errorf("OPC UA: 命名空间索引非法 %q", head)
	}
	if len(ident) < 3 {
		return "", fmt.Errorf("OPC UA: NodeId 标识段非法 %q", ident)
	}
	switch ident[0] {
	case 's', 'i', 'g', 'b':
	default:
		return "", fmt.Errorf("OPC UA: 标识类型 %q 非法（s/i/g/b）", string(ident[0]))
	}
	return "ns=" + strconv.Itoa(nodeIndex) + ";" + ident, nil
}

// OpcuaNormalize 校验并归一化 OPC UA 点位
func OpcuaNormalize(opcuaDevicesDataModel *models.OpcuaDevicesDataModel) error {
	if opcuaDevicesDataModel == nil {
		return errors.New("OPC UA: 点位为空")
	}
	recordID, err := opcuaNormalizeNodeId(opcuaDevicesDataModel.Nodeid)
	if err != nil {
		return err
	}
	opcuaDevicesDataModel.Nodeid = recordID
	if _, ok := protoTypeCode(opcuaDevicesDataModel.Type); !ok {
		return fmt.Errorf("OPC UA: 非法数据类型 %q", opcuaDevicesDataModel.Type)
	}
	if err := protoValidateConversion(opcuaDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("OPC UA: %w", err)
	}
	ProtoEnsureUUID(opcuaDevicesDataModel)
	ProtoTrimName(opcuaDevicesDataModel)
	return nil
}

// SnmpNormalize 校验并归一化 SNMP 点位：OID 必须以 "." 或 "1.3.6" 开头且仅含点分数字
func SnmpNormalize(snmpDevicesDataModel *models.SnmpDevicesDataModel) error {
	if snmpDevicesDataModel == nil {
		return errors.New("SNMP: 点位为空")
	}
	oid := strings.TrimSpace(snmpDevicesDataModel.OID)
	if oid == "" {
		return errors.New("SNMP: OID 不能为空")
	}
	oid = strings.TrimPrefix(oid, ".")
	for _, seg := range strings.Split(oid, ".") {
		if seg == "" {
			return fmt.Errorf("SNMP: OID %q 含空段", snmpDevicesDataModel.OID)
		}
		for i := 0; i < len(seg); i++ {
			if seg[i] < '0' || seg[i] > '9' {
				return fmt.Errorf("SNMP: OID %q 含非数字字符", snmpDevicesDataModel.OID)
			}
		}
	}
	snmpDevicesDataModel.OID = oid
	snmpDevicesDataModel.OidType = strings.TrimSpace(snmpDevicesDataModel.OidType)
	if err := protoValidateConversion(snmpDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("SNMP: %w", err)
	}
	ProtoEnsureUUID(snmpDevicesDataModel)
	ProtoTrimName(snmpDevicesDataModel)
	return nil
}

// simS7DataFromType SimS7 数据来源区：1=MB/M区 2=DB 3=I/Q 区
func simS7DataFromType(count int) (string, error) {
	switch count {
	case 1:
		return "M", nil
	case 2:
		return "DB", nil
	case 3:
		return "I", nil
	}
	return "", fmt.Errorf("SimS7: 非法数据来源类型 %d（1=M 2=DB 3=I/Q）", count)
}

// SimS7Normalize 校验并归一化 SimS7 点位：DB 区必须带 db_index，偏移非负
func SimS7Normalize(simS7DataModel *models.SimS7DataModel) error {
	if simS7DataModel == nil {
		return errors.New("SimS7: 点位为空")
	}
	region, err := simS7DataFromType(simS7DataModel.DataFromType)
	if err != nil {
		return err
	}
	if region == "DB" && simS7DataModel.DbIndex < 0 {
		return fmt.Errorf("SimS7: DB 区必须指定 db_index（当前 %d）", simS7DataModel.DbIndex)
	}

	offset, err := strconv.Atoi(protoNormalizeID(simS7DataModel.DbOffset))
	if err != nil || offset < 0 {
		return fmt.Errorf("SimS7: 偏移非法 %q", simS7DataModel.DbOffset)
	}
	simS7DataModel.DbOffset = strconv.Itoa(offset)
	if _, ok := protoTypeCode(simS7DataModel.Type); !ok {
		return fmt.Errorf("SimS7: 非法数据类型 %q", simS7DataModel.Type)
	}
	if _, err := sims7RegisterCount(simS7DataModel.Type, simS7DataModel.StringMaxLength); err != nil {
		return err
	}
	if err := protoValidateConversion(simS7DataModel.ConversionExpression); err != nil {
		return fmt.Errorf("SimS7: %w", err)
	}
	ProtoEnsureUUID(simS7DataModel)
	ProtoTrimName(simS7DataModel)
	return nil
}

// Iec104Normalize 校验并归一化 IEC104 点位：公共地址、信息体地址、遥控/遥调类型、遥调归一化系数
func Iec104Normalize(iec104DevicesDataModel *models.Iec104DevicesDataModel) error {
	if iec104DevicesDataModel == nil {
		return errors.New("IEC104: 点位为空")
	}
	if _, _, err := iec104PointAddress(iec104DevicesDataModel.DataCategory, iec104DevicesDataModel.DataPoint); err != nil {
		return err
	}
	if _, ok := protoTypeCode(iec104DevicesDataModel.Type); !ok {
		return fmt.Errorf("IEC104: 非法数据类型 %q", iec104DevicesDataModel.Type)
	}
	if err := protoValidateConversion(iec104DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("IEC104: %w", err)
	}

	if iec104DevicesDataModel.DataCategoryYaoTiaoGuiYiEd < 0 {
		return fmt.Errorf("IEC104: 遥调归一化系数非法 %d", iec104DevicesDataModel.DataCategoryYaoTiaoGuiYiEd)
	}
	ProtoEnsureUUID(iec104DevicesDataModel)
	ProtoTrimName(iec104DevicesDataModel)
	return nil
}

// iec61850SplitNodeid 拆解 IEC61850 NodeID 为 LD / LN / DO 三段（支持带命名空间前缀）
func iec61850SplitNodeid(nodeid string) (ld, ln, do string, err error) {
	text := strings.TrimSpace(nodeid)
	if i := strings.Index(text, ":"); i >= 0 {
		text = text[i+1:]
	}
	if i := strings.Index(text, "."); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少数据对象段 %q", nodeid)
	} else {
		do = strings.TrimSpace(text[i+1:])
		text = text[:i]
	}
	if i := strings.Index(text, "/"); i < 0 {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 缺少逻辑设备段 %q", nodeid)
	} else {
		ln = strings.TrimSpace(text[i+1:])
		ld = strings.TrimSpace(text[:i])
	}
	if ld == "" || ln == "" || do == "" {
		return "", "", "", fmt.Errorf("IEC61850: NodeID 层级不完整 %q", nodeid)
	}
	return ld, ln, do, nil
}

// Iec61850Normalize 校验并归一化 IEC61850 点位：NodeID 三层命名 + FunType 合法
func Iec61850Normalize(iec61850DevicesDataModel *models.Iec61850DevicesDataModel) error {
	if iec61850DevicesDataModel == nil {
		return errors.New("IEC61850: 点位为空")
	}
	ld, ln, do, err := iec61850SplitNodeid(iec61850DevicesDataModel.Nodeid)
	if err != nil {
		return err
	}
	iec61850DevicesDataModel.Nodeid = ld + "/" + ln + "." + do

	if strings.TrimSpace(iec61850DevicesDataModel.FunType) != "" {
		switch strings.ToUpper(strings.TrimSpace(iec61850DevicesDataModel.FunType)) {
		case "ST", "MX", "SG", "SP", "SV", "CF", "CO", "DC", "EX", "BR", "SR", "US", "BLK":
			iec61850DevicesDataModel.FunType = strings.ToUpper(strings.TrimSpace(iec61850DevicesDataModel.FunType))
		default:
			return fmt.Errorf("IEC61850: 非法功能约束 %q", iec61850DevicesDataModel.FunType)
		}
	}
	if _, ok := protoTypeCode(iec61850DevicesDataModel.Type); !ok {
		return fmt.Errorf("IEC61850: 非法数据类型 %q", iec61850DevicesDataModel.Type)
	}
	if err := protoValidateConversion(iec61850DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("IEC61850: %w", err)
	}
	ProtoEnsureUUID(iec61850DevicesDataModel)
	ProtoTrimName(iec61850DevicesDataModel)
	return nil
}

// hj212NormalizeEncodeID 校验并归一化 HJ212 数据项编码：
// 形如 "PN001-Rtd,WN001-Rtd" 的分号/逗号列表，每项为 PQ32 数据标识 + "-" + 因子（Rtd/Min/Max/Avg/Flag）
func hj212NormalizeEncodeID(recordID string) (string, error) {
	raw := strings.TrimSpace(recordID)
	if raw == "" {
		return "", errors.New("HJ212: 数据项编码不能为空")
	}
	parts := strings.FieldsFunc(raw, func(payloadData rune) bool { return payloadData == ';' || payloadData == ',' })
	out := make([]string, 0, len(parts))
	for _, normalizeValue := range parts {
		normalizeValue = strings.TrimSpace(normalizeValue)
		if normalizeValue == "" {
			continue
		}
		i := strings.Index(normalizeValue, "-")
		if i <= 0 || i == len(normalizeValue)-1 {
			return "", fmt.Errorf("HJ212: 数据项 %q 格式非法（应为 数据标识-统计因子）", normalizeValue)
		}
		dataID := strings.TrimSpace(normalizeValue[:i])
		factor := strings.TrimSpace(normalizeValue[i+1:])
		if len(dataID) != 5 || dataID[0] != 'W' && dataID[0] != 'P' {
			return "", fmt.Errorf("HJ212: 数据标识 %q 非法（应为 W/PQ + 3 位序号）", dataID)
		}
		switch factor {
		case "Rtd", "Min", "Max", "Avg", "Flag":
		default:
			return "", fmt.Errorf("HJ212: 统计因子 %q 非法（Rtd/Min/Max/Avg/Flag）", factor)
		}
		out = append(out, dataID+"-"+factor)
	}
	if len(out) == 0 {
		return "", errors.New("HJ212: 无有效数据项")
	}
	SortStrings(out)
	return strings.Join(out, ";"), nil
}

// SortStrings 原地字典序排序（避免额外分配，供编码归一化去重使用）
func SortStrings(itemList []string) {
	for i := 1; i < len(itemList); i++ {
		for stringsValue := i; stringsValue > 0 && itemList[stringsValue] < itemList[stringsValue-1]; stringsValue-- {
			itemList[stringsValue], itemList[stringsValue-1] = itemList[stringsValue-1], itemList[stringsValue]
		}
	}
}

// Hj212Normalize 校验并归一化 HJ212 点位
func Hj212Normalize(hj212DevicesDataModel *models.Hj212DevicesDataModel) error {
	if hj212DevicesDataModel == nil {
		return errors.New("HJ212: 点位为空")
	}
	recordID, err := hj212NormalizeEncodeID(hj212DevicesDataModel.EncodeId)
	if err != nil {
		return err
	}
	hj212DevicesDataModel.EncodeId = recordID
	if _, ok := protoTypeCode(hj212DevicesDataModel.Type); !ok {
		return fmt.Errorf("HJ212: 非法数据类型 %q", hj212DevicesDataModel.Type)
	}
	if err := protoValidateConversion(hj212DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("HJ212: %w", err)
	}
	ProtoEnsureUUID(hj212DevicesDataModel)
	ProtoTrimName(hj212DevicesDataModel)
	return nil
}

// cjt188NormalizeDI 校验并归一化 CJT188（CJ/T 188 水表）数据标识：6 位十六进制 DI，
// 高 2 位为符号位（V/电/流量分组），低位为数据类型
func cjt188NormalizeDI(di string) (string, error) {
	textContent := protoNormalizeHexID(di)
	if len(textContent) != 6 {
		return "", fmt.Errorf("CJT188: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(textContent) {
		return "", fmt.Errorf("CJT188: 数据标识 %q 含非十六进制字符", di)
	}
	switch textContent[0] {
	case '0', '1', '2', '3':
	default:
		return "", fmt.Errorf("CJT188: 数据标识首段 %q 非法（流量/温度类为 0001xx，累计量为 0002xx）", textContent[:2])
	}
	return textContent, nil
}

// Cjt188Normalize 校验并归一化 CJT188 点位
func Cjt188Normalize(cjt188DevicesDataModel *models.Cjt188DevicesDataModel) error {
	if cjt188DevicesDataModel == nil {
		return errors.New("CJT188: 点位为空")
	}
	di, err := cjt188NormalizeDI(cjt188DevicesDataModel.DataIdentification)
	if err != nil {
		return err
	}
	cjt188DevicesDataModel.DataIdentification = di
	if _, ok := protoTypeCode(cjt188DevicesDataModel.Type); !ok {
		return fmt.Errorf("CJT188: 非法数据类型 %q", cjt188DevicesDataModel.Type)
	}
	if err := protoValidateConversion(cjt188DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("CJT188: %w", err)
	}
	ProtoEnsureUUID(cjt188DevicesDataModel)
	ProtoTrimName(cjt188DevicesDataModel)
	return nil
}

// dlt645NormalizeDI 校验并归一化 DLT645（DL/T 645 电表）数据标识：3 字节 DI，
// 低字节在前传输、配置侧按 6 位十六进制（大端）存储
func dlt645NormalizeDI(di string) (string, error) {
	textContent := protoNormalizeHexID(di)
	if len(textContent) != 6 {
		return "", fmt.Errorf("DLT645: 数据标识 %q 应为 6 位十六进制", di)
	}
	if !protoIsHex(textContent) {
		return "", fmt.Errorf("DLT645: 数据标识 %q 含非十六进制字符", di)
	}

	if textContent == "FFFFFF" {
		return "", errors.New("DLT645: 数据标识不能为广播值 FFFFFF")
	}
	return textContent, nil
}

// Dlt645Normalize 校验并归一化 DLT645 点位
func Dlt645Normalize(dlt645DevicesDataModel *models.Dlt645DevicesDataModel) error {
	if dlt645DevicesDataModel == nil {
		return errors.New("DLT645: 点位为空")
	}
	di, err := dlt645NormalizeDI(dlt645DevicesDataModel.DataIdentification)
	if err != nil {
		return err
	}
	dlt645DevicesDataModel.DataIdentification = di
	if _, ok := protoTypeCode(dlt645DevicesDataModel.Type); !ok {
		return fmt.Errorf("DLT645: 非法数据类型 %q", dlt645DevicesDataModel.Type)
	}
	if err := protoValidateConversion(dlt645DevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("DLT645: %w", err)
	}
	ProtoEnsureUUID(dlt645DevicesDataModel)
	ProtoTrimName(dlt645DevicesDataModel)
	return nil
}

var bacnetObjectTypes = map[int]string{
	0: "analog_input", 1: "analog_output", 2: "analog_value", 3: "binary_input",
	4: "binary_output", 5: "binary_value", 19: "multi_state_input", 20: "multi_state_output",
	21: "multistate_value", 13: "file", 23: "active_value",
}

// BACnetObjectTypeName 返回 BACnet 对象类型编码对应的规范名
func BACnetObjectTypeName(code int) (string, bool) {
	typeItem, ok := bacnetObjectTypes[code]
	return typeItem, ok
}

// BacnetNormalize 校验并归一化 BACnet 点位：
// bacnet_zone 为 Object_Type 编码（0=AI/1=AO/2=AV/…），bacnet_address 为 Instance，
// 采集属性固定 Present_Value
func BacnetNormalize(bacnetDevicesDataModel *models.BacnetDevicesDataModel) error {
	if bacnetDevicesDataModel == nil {
		return errors.New("BACnet: 点位为空")
	}
	if _, ok := BACnetObjectTypeName(bacnetDevicesDataModel.BacnetZone); !ok {
		return fmt.Errorf("BACnet: 非法对象类型编码 %d（合法 %d..%d）", bacnetDevicesDataModel.BacnetZone, 0, 23)
	}
	if bacnetDevicesDataModel.BacnetAddress < 0 || bacnetDevicesDataModel.BacnetAddress > 4194302 {
		return fmt.Errorf("BACnet: 对象实例越界 %d（上限 4194302）", bacnetDevicesDataModel.BacnetAddress)
	}
	if _, ok := protoTypeCode(bacnetDevicesDataModel.Type); !ok {
		return fmt.Errorf("BACnet: 非法数据类型 %q", bacnetDevicesDataModel.Type)
	}
	if err := protoValidateConversion(bacnetDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("BACnet: %w", err)
	}
	ProtoEnsureUUID(bacnetDevicesDataModel)
	ProtoTrimName(bacnetDevicesDataModel)
	return nil
}

// MqttNormalize 校验并归一化 MQTT 点位：identifier 为 topic（不允许通配符）
func MqttNormalize(mqttDevicesDataModel *models.MqttDevicesDataModel) error {
	if mqttDevicesDataModel == nil {
		return errors.New("MQTT: 点位为空")
	}
	topic := strings.TrimSpace(mqttDevicesDataModel.Identifier)
	if topic == "" {
		return errors.New("MQTT: topic 不能为空")
	}
	if strings.Contains(topic, "#") || strings.Contains(topic, "+") {
		return fmt.Errorf("MQTT: topic 不允许通配符 %q", topic)
	}
	if _, ok := protoTypeCode(mqttDevicesDataModel.Type); !ok {
		return fmt.Errorf("MQTT: 非法数据类型 %q", mqttDevicesDataModel.Type)
	}
	if err := protoValidateConversion(mqttDevicesDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("MQTT: %w", err)
	}
	mqttDevicesDataModel.Identifier = topic
	ProtoEnsureUUID(mqttDevicesDataModel)
	ProtoTrimName(mqttDevicesDataModel)
	return nil
}
