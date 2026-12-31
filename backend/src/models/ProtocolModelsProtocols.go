// 按业务域拆分自 ProtocolModels.go，保持全部对外符号与行为不变。
package models

import (
	"errors"
	"fmt"
	"gorm.io/gorm"
	"sort"
	"strconv"
	"strings"
)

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

// opcuaNormalize 校验并归一化 OPC UA 点位
func opcuaNormalize(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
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
	protoEnsureUUID(opcuaDevicesDataModel)
	protoTrimName(opcuaDevicesDataModel)
	return nil
}

// OpcuaModelAdd 新增 OPC UA 数据模型点位
func OpcuaModelAdd(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(opcuaDevicesDataModel).Error
}

// OpcuaModelUpdate 更新 OPC UA 数据模型点位
func OpcuaModelUpdate(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(opcuaDevicesDataModel).Error
}

// OpcuaModelDel 删除 OPC UA 点位
func OpcuaModelDel(recordID interface{}) error { return protoRowDel[OpcuaDevicesDataModel](recordID) }

// OpcuaModelList 分页查询 OPC UA 点位
func OpcuaModelList(page, size int, muid string) ([]*OpcuaDevicesDataModel, int64, error) {
	return protoMuidList[OpcuaDevicesDataModel](page, size, muid, "")
}

// OpcuaNodeAdd 新增 OPC UA 点表节点（同 NodeId 去重）
func OpcuaNodeAdd(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	if err := opcuaNormalize(opcuaDevicesDataModel); err != nil {
		return err
	}
	var count int64
	err := ensureDB().Model(&OpcuaDevicesDataModel{}).
		Where("muid = ? AND nodeid = ?", opcuaDevicesDataModel.Muid, opcuaDevicesDataModel.Nodeid).Count(&count).Error
	if err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("OPC UA: NodeId %s 已存在", opcuaDevicesDataModel.Nodeid)
	}
	return ensureDB().Create(opcuaDevicesDataModel).Error
}

// OpcuaNodeEdit 更新 OPC UA 点表节点
func OpcuaNodeEdit(opcuaDevicesDataModel *OpcuaDevicesDataModel) error {
	return OpcuaModelUpdate(opcuaDevicesDataModel)
}

// OpcuaNodeDel 删除 OPC UA 点表节点
func OpcuaNodeDel(recordID interface{}) error { return OpcuaModelDel(recordID) }

// OpcuaNodeList 分页查询 OPC UA 点表节点
func OpcuaNodeList(page, size int, muid string) ([]*OpcuaDevicesDataModel, int64, error) {
	return protoMuidList[OpcuaDevicesDataModel](page, size, muid, "")
}

// snmpNormalize 校验并归一化 SNMP 点位：OID 必须以 "." 或 "1.3.6" 开头且仅含点分数字
func snmpNormalize(snmpDevicesDataModel *SnmpDevicesDataModel) error {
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
	protoEnsureUUID(snmpDevicesDataModel)
	protoTrimName(snmpDevicesDataModel)
	return nil
}

// SnmpModelAdd 新增 SNMP 数据模型点位
func SnmpModelAdd(snmpDevicesDataModel *SnmpDevicesDataModel) error {
	if err := snmpNormalize(snmpDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(snmpDevicesDataModel).Error
}

// SnmpModelUpdate 更新 SNMP 数据模型点位
func SnmpModelUpdate(snmpDevicesDataModel *SnmpDevicesDataModel) error {
	if err := snmpNormalize(snmpDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(snmpDevicesDataModel).Error
}

// SnmpModelDel 删除 SNMP 点位
func SnmpModelDel(recordID interface{}) error { return protoRowDel[SnmpDevicesDataModel](recordID) }

// SnmpModelGet 按主键查询 SNMP 点位
func SnmpModelGet(recordID interface{}) (*SnmpDevicesDataModel, error) {
	return FindSnmpDevicesDataModelByID(recordID)
}

// SnmpModelList 分页查询 SNMP 点位
func SnmpModelList(page, size int, muid string) ([]*SnmpDevicesDataModel, int64, error) {
	return protoMuidList[SnmpDevicesDataModel](page, size, muid, "")
}

// ==================== SNMP MIB ====================

// snmpMibEntry MIB 表行（snmp_devices_data_model.oid_type 承载 MIB 名称，
// 此处用轻量投影避免引入新表模型）
type snmpMibEntry struct {
	Name    string `gorm:"column:name"`
	OID     string `gorm:"column:oid"`
	OidType string `gorm:"column:oid_type"`
}

// SnmpModelMibsGet 查询某设备模型下的 MIB 条目（按 oid_type 归组，仅返回带 MIB 归属的点位）
func SnmpModelMibsGet(muid string) ([]*snmpMibEntry, error) {
	var snmpMibEntryList []*snmpMibEntry
	err := ensureDB().Model(&SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type <> ''", muid).
		Order("oid asc").
		Find(&snmpMibEntryList).Error
	return snmpMibEntryList, err
}

// SnmpModelMibsDel 删除指定 MIB 名称下的全部点位
func SnmpModelMibsDel(muid, mibName string) error {
	if muid == "" || mibName == "" {
		return errors.New("SNMP: muid 与 mib 名称均不能为空")
	}
	var uuids []string
	err := ensureDB().Model(&SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type = ?", muid, mibName).
		Pluck("uuid", &uuids).Error
	if err != nil {
		return err
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		return tx.Where("muid = ? AND oid_type = ?", muid, mibName).Delete(&SnmpDevicesDataModel{}).Error
	})
}

// SnmpModelMibSave 批量保存 MIB 条目（覆盖式：先删同名 MIB 下点位再写入）
func SnmpModelMibSave(snmpDevicesDataModelList []*SnmpDevicesDataModel) error {
	if len(snmpDevicesDataModelList) == 0 {
		return errors.New("SNMP: MIB 条目为空")
	}
	muid, mib := "", ""
	for _, mibValue := range snmpDevicesDataModelList {
		if err := snmpNormalize(mibValue); err != nil {
			return err
		}
		if mibValue.OidType == "" {
			return errors.New("SNMP: oid_type（MIB 名称）不能为空")
		}
		if muid == "" {
			muid, mib = mibValue.Muid, mibValue.OidType
		} else if mibValue.Muid != muid || mibValue.OidType != mib {
			return errors.New("SNMP: 单次仅能保存一个设备模型的同一 MIB")
		}
	}
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		var uuids []string
		if err := tx.Model(&SnmpDevicesDataModel{}).
			Where("muid = ? AND oid_type = ?", muid, mib).Pluck("uuid", &uuids).Error; err != nil {
			return err
		}
		if len(uuids) > 0 {
			if err := tx.Where("model_data_uuid IN ?", uuids).Delete(&DeviceRealData{}).Error; err != nil {
				return err
			}
		}
		if err := tx.Where("muid = ? AND oid_type = ?", muid, mib).Delete(&SnmpDevicesDataModel{}).Error; err != nil {
			return err
		}
		return tx.Create(snmpDevicesDataModelList).Error
	})
}

// SnmpModelHistoryMibsGet 查询历史（devices_history_data_list 侧）引用过的 MIB 名称
func SnmpModelHistoryMibsGet(muid string) ([]string, error) {
	var names []string
	err := ensureDB().Model(&SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type <> ''", muid).
		Distinct().Pluck("oid_type", &names).Error
	sortStrings(names)
	return names, err
}

// ==================== SimS7（西门子 S7） ====================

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

// simS7Normalize 校验并归一化 SimS7 点位：DB 区必须带 db_index，偏移非负
func simS7Normalize(simS7DataModel *SimS7DataModel) error {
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
	// db_offset 为字符串形式的字节偏移（允许 "0"、" 4 " 与 "0x10" 两种写法）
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
	protoEnsureUUID(simS7DataModel)
	protoTrimName(simS7DataModel)
	return nil
}

// SimS7ModelAdd 新增 SimS7 数据模型点位
func SimS7ModelAdd(simS7DataModel *SimS7DataModel) error {
	if err := simS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return ensureDB().Create(simS7DataModel).Error
}

// SimS7ModelUpdate 更新 SimS7 数据模型点位
func SimS7ModelUpdate(simS7DataModel *SimS7DataModel) error {
	if err := simS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return ensureDB().Save(simS7DataModel).Error
}

// SimS7ModelDel 删除 SimS7 点位
func SimS7ModelDel(recordID interface{}) error { return protoRowDel[SimS7DataModel](recordID) }

// SimS7ModelList 分页查询 SimS7 点位
func SimS7ModelList(page, size int, muid string) ([]*SimS7DataModel, int64, error) {
	return protoMuidList[SimS7DataModel](page, size, muid, "")
}

// SimS7ModelDataAdd 批量新增 SimS7 点位（同区/偏移去重）
func SimS7ModelDataAdd(simS7DataModelList []*SimS7DataModel) error {
	if len(simS7DataModelList) == 0 {
		return errors.New("SimS7: 数据模型无点位")
	}
	for _, modelValue := range simS7DataModelList {
		if err := simS7Normalize(modelValue); err != nil {
			return err
		}
		var count int64
		err := ensureDB().Model(&SimS7DataModel{}).
			Where("muid = ? AND db_index = ? AND db_offset = ?", modelValue.Muid, modelValue.DbIndex, modelValue.DbOffset).
			Count(&count).Error
		if err != nil {
			return err
		}
		if count > 0 {
			return fmt.Errorf("SimS7: DB%d 偏移 %s 已占用", modelValue.DbIndex, modelValue.DbOffset)
		}
	}
	return ensureDB().Create(simS7DataModelList).Error
}

// SimS7ModelDataEdit 更新 SimS7 点位
func SimS7ModelDataEdit(recordID interface{}, simS7DataModel *SimS7DataModel) error {
	if err := simS7Normalize(simS7DataModel); err != nil {
		return err
	}
	return protoRowEdit(recordID, simS7DataModel, cfgSimS7)
}

// SimS7ModelDataDel 删除 SimS7 点位
func SimS7ModelDataDel(recordID interface{}) error { return protoRowDel[SimS7DataModel](recordID) }

// SimS7ModelDataList 按设备模型 uuid 分页查询 SimS7 点位
func SimS7ModelDataList(page, size int, muid string) ([]*SimS7DataModel, int64, error) {
	return protoMuidList[SimS7DataModel](page, size, muid, "")
}

// ==================== COMLI ====================

// COMLIModelAdd 新增 COMLI 点位
func COMLIModelAdd(comliDevicesDataModel *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(comliDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(comliDevicesDataModel).Error
}

// COMLIModelUpdate 更新 COMLI 点位
func COMLIModelUpdate(comliDevicesDataModel *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(comliDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(comliDevicesDataModel).Error
}

// COMLIModelDel 删除 COMLI 点位
func COMLIModelDel(recordID interface{}) error { return protoRowDel[ComliDevicesDataModel](recordID) }

// COMLIModelList 分页查询 COMLI 点位（站.区.地址 排序）
func COMLIModelList(page, size int, muid string) ([]*ComliDevicesDataModel, int64, error) {
	var comliDevicesDataModelList []*ComliDevicesDataModel
	var total int64
	tx := ensureDB().Model(&ComliDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("station asc, area asc, address asc")
	if err := listPage(tx, page, size, &comliDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return comliDevicesDataModelList, total, nil
}

// COMLIModelDataAdd 批量新增 COMLI 点位（同站/区/地址去重）
func COMLIModelDataAdd(comliDevicesDataModelList []*ComliDevicesDataModel) error {
	if len(comliDevicesDataModelList) == 0 {
		return errors.New("COMLI: 数据模型无点位")
	}
	for _, modelValue := range comliDevicesDataModelList {
		if err := normalizeCOMLIModel(modelValue); err != nil {
			return err
		}
		var count int64
		err := ensureDB().Model(&ComliDevicesDataModel{}).
			Where("muid = ? AND station = ? AND area = ? AND address = ?", modelValue.Muid, modelValue.Station, modelValue.Area, modelValue.Address).
			Count(&count).Error
		if err != nil {
			return err
		}
		if count > 0 {
			return fmt.Errorf("COMLI: 站%d 区%d 地址%d 已占用", modelValue.Station, modelValue.Area, modelValue.Address)
		}
	}
	return ensureDB().Create(comliDevicesDataModelList).Error
}

// COMLIModelDataEdit 更新 COMLI 点位
func COMLIModelDataEdit(recordID interface{}, comliDevicesDataModel *ComliDevicesDataModel) error {
	if err := normalizeCOMLIModel(comliDevicesDataModel); err != nil {
		return err
	}
	return protoRowEdit(recordID, comliDevicesDataModel, cfgComli)
}

// COMLIModelDataDel 删除 COMLI 点位
func COMLIModelDataDel(recordID interface{}) error {
	return protoRowDel[ComliDevicesDataModel](recordID)
}

// COMLIModelDataList 按设备模型 uuid 分页查询 COMLI 点位
func COMLIModelDataList(page, size int, muid string) ([]*ComliDevicesDataModel, int64, error) {
	return protoMuidList[ComliDevicesDataModel](page, size, muid, "")
}

// ==================== Fins ====================

// finsAddressKey 生成 Fins 点位唯一键（区+体号+地址+bit），用于重复检测
func finsAddressKey(finsDevicesDataModel *FinsDevicesDataModel) string {
	return fmt.Sprintf("%s|%d|%d|%d", strings.ToUpper(finsDevicesDataModel.Area), finsDevicesDataModel.EmBank, finsDevicesDataModel.Address, finsDevicesDataModel.Bit)
}

// FinsModelAdd 新增 Fins 点位
func FinsModelAdd(finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(finsDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(finsDevicesDataModel).Error
}

// FinsModelUpdate 更新 Fins 点位
func FinsModelUpdate(finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(finsDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(finsDevicesDataModel).Error
}

// FinsModelDel 删除 Fins 点位（结构化点位被引用时拒绝，避免缓冲区错位）
func FinsModelDel(recordID interface{}) error {
	var finsDevicesDataModel FinsDevicesDataModel
	if err := ensureDB().Where("id = ?", recordID).First(&finsDevicesDataModel).Error; err != nil {
		return err
	}
	if finsDevicesDataModel.Type == protoDataTypeName(realTypeString) {
		operationSucceeded, err := finsStructuredDataReferenced(finsDevicesDataModel.Uuid, finsDevicesDataModel.StringMaxLength)
		if err != nil {
			return err
		}
		if operationSucceeded {
			return fmt.Errorf("Fins: 字符串点位 %s 正被实时数据引用", finsDevicesDataModel.Uuid)
		}
	}
	return protoRowDel[FinsDevicesDataModel](recordID)
}

// FinsModelList 分页查询 Fins 点位
func FinsModelList(page, size int, muid string) ([]*FinsDevicesDataModel, int64, error) {
	return protoMuidList[FinsDevicesDataModel](page, size, muid, "")
}

// FinsModelDataAdd 批量新增 Fins 点位（同存储区/地址/bit 去重）
func FinsModelDataAdd(finsDevicesDataModelList []*FinsDevicesDataModel) error {
	if len(finsDevicesDataModelList) == 0 {
		return errors.New("Fins: 数据模型无点位")
	}
	seen := map[string]bool{}
	for _, modelValue := range finsDevicesDataModelList {
		if err := NormalizeAndValidateFinsModel(modelValue); err != nil {
			return err
		}
		currentModelValue := finsAddressKey(modelValue)
		if seen[currentModelValue] {
			return fmt.Errorf("Fins: 地址 %s 在点表内重复", currentModelValue)
		}
		seen[currentModelValue] = true
	}
	return ensureDB().Create(finsDevicesDataModelList).Error
}

// FinsModelDataEdit 更新 Fins 点位
func FinsModelDataEdit(recordID interface{}, finsDevicesDataModel *FinsDevicesDataModel) error {
	if err := NormalizeAndValidateFinsModel(finsDevicesDataModel); err != nil {
		return err
	}
	return protoRowEdit(recordID, finsDevicesDataModel, cfgFins)
}

// FinsModelDataDel 删除 Fins 点位
func FinsModelDataDel(recordID interface{}) error { return FinsModelDel(recordID) }

// FinsModelDataList 按设备模型 uuid 分页查询 Fins 点位
func FinsModelDataList(page, size int, muid string) ([]*FinsDevicesDataModel, int64, error) {
	return protoMuidList[FinsDevicesDataModel](page, size, muid, "")
}

// ImportFinsModelData 导入 Fins 点表（事务：整表校验通过后覆盖写入，并清理失效实时数据）
func ImportFinsModelData(muid string, finsDevicesDataModelList []*FinsDevicesDataModel) error {
	if muid == "" {
		return errors.New("Fins: muid 不能为空")
	}
	if len(finsDevicesDataModelList) == 0 {
		return errors.New("Fins: 导入点表为空")
	}
	for _, modelValue := range finsDevicesDataModelList {
		if modelValue == nil {
			return errors.New("Fins: 导入点表含空点位")
		}
		if err := NormalizeAndValidateFinsModel(modelValue); err != nil {
			return err
		}
		modelValue.Muid = muid
		protoEnsureUUID(modelValue)
	}
	var old []string
	return ensureDB().Transaction(func(tx *gorm.DB) error {
		if err := tx.Model(&FinsDevicesDataModel{}).Where("muid = ?", muid).Pluck("uuid", &old).Error; err != nil {
			return err
		}
		if err := tx.Where("muid = ?", muid).Delete(&FinsDevicesDataModel{}).Error; err != nil {
			return err
		}
		if err := tx.Create(finsDevicesDataModelList).Error; err != nil {
			return err
		}
		if len(old) == 0 {
			return nil
		}
		// 保留导入后仍存在的点位，清理已消失的实时数据
		keep := make([]string, 0, len(finsDevicesDataModelList))
		for _, currentModelValue := range finsDevicesDataModelList {
			keep = append(keep, currentModelValue.Uuid)
		}
		return tx.Where("model_data_uuid = ? AND model_data_uuid NOT IN ?", old, keep).
			Delete(&DeviceRealData{}).Error
	})
}

// ==================== EtherNet/IP ====================

// EthernetIPModelAdd 新增 EtherNet/IP 点位
func EthernetIPModelAdd(ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Create(ethernetipDevicesDataModel).Error
}

// EthernetIPModelUpdate 更新 EtherNet/IP 点位
func EthernetIPModelUpdate(ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel); err != nil {
		return err
	}
	return ensureDB().Save(ethernetipDevicesDataModel).Error
}

// EthernetIPModelDel 删除 EtherNet/IP 点位
func EthernetIPModelDel(recordID interface{}) error {
	return protoRowDel[EthernetipDevicesDataModel](recordID)
}

// EthernetIPModelList 分页查询 EtherNet/IP 点位（按标签名排序）
func EthernetIPModelList(page, size int, muid string) ([]*EthernetipDevicesDataModel, int64, error) {
	var ethernetipDevicesDataModelList []*EthernetipDevicesDataModel
	var total int64
	tx := ensureDB().Model(&EthernetipDevicesDataModel{})
	if muid != "" {
		tx = tx.Where("muid = ?", muid)
	}
	tx = tx.Order("tag_name asc")
	if err := listPage(tx, page, size, &ethernetipDevicesDataModelList, &total); err != nil {
		return nil, 0, err
	}
	return ethernetipDevicesDataModelList, total, nil
}

// EthernetIPModelDataAdd 批量新增 EtherNet/IP 点位（标签名去重）
func EthernetIPModelDataAdd(ethernetipDevicesDataModelList []*EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPDataModel(ethernetipDevicesDataModelList); err != nil {
		return err
	}
	return ensureDB().Create(ethernetipDevicesDataModelList).Error
}

// EthernetIPModelDataEdit 更新 EtherNet/IP 点位
func EthernetIPModelDataEdit(recordID interface{}, ethernetipDevicesDataModel *EthernetipDevicesDataModel) error {
	if err := NormalizeAndValidateEthernetIPModel(ethernetipDevicesDataModel); err != nil {
		return err
	}
	return protoRowEdit(recordID, ethernetipDevicesDataModel, cfgEthernetIP)
}

// EthernetIPModelDataDel 删除 EtherNet/IP 点位
func EthernetIPModelDataDel(recordID interface{}) error {
	return protoRowDel[EthernetipDevicesDataModel](recordID)
}

// EthernetIPModelDataList 按设备模型 uuid 分页查询 EtherNet/IP 点位
func EthernetIPModelDataList(page, size int, muid string) ([]*EthernetipDevicesDataModel, int64, error) {
	return protoMuidList[EthernetipDevicesDataModel](page, size, muid, "")
}

// ==================== RESTFul ====================

// restFulNormalize 校验并归一化 RESTFul 点位：nodeid 为 JSON 路径（$ 开头或 a.b.c）
func restFulNormalize(restFulDataModel *RestFulDataModel) error {
	if restFulDataModel == nil {
		return errors.New("RESTFul: 点位为空")
	}
	text := strings.TrimSpace(restFulDataModel.Nodeid)
	if text == "" {
		return errors.New("RESTFul: nodeid（JSON 路径）不能为空")
	}
	if text != "$" {
		if !strings.HasPrefix(text, "$.") && !strings.HasPrefix(text, "$[") && !strings.HasPrefix(text, "/") {
			text = "$." + strings.TrimPrefix(text, ".")
		}
	}
	restFulDataModel.Nodeid = text
	if _, ok := protoTypeCode(restFulDataModel.Type); !ok {
		return fmt.Errorf("RESTFul: 非法数据类型 %q", restFulDataModel.Type)
	}
	if err := protoValidateConversion(restFulDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("RESTFul: %w", err)
	}
	protoEnsureUUID(restFulDataModel)
	protoTrimName(restFulDataModel)
	return nil
}

// RESTFulModelAdd 新增 RESTFul 数据模型
func RESTFulModelAdd(restFulDataModel *RestFulDataModel) error {
	if err := restFulNormalize(restFulDataModel); err != nil {
		return err
	}
	return ensureDB().Create(restFulDataModel).Error
}

// RESTFulModelUpdate 更新 RESTFul 数据模型
func RESTFulModelUpdate(restFulDataModel *RestFulDataModel) error {
	if err := restFulNormalize(restFulDataModel); err != nil {
		return err
	}
	return ensureDB().Save(restFulDataModel).Error
}

// RESTFulModelDel 删除 RESTFul 数据模型
func RESTFulModelDel(recordID interface{}) error { return protoRowDel[RestFulDataModel](recordID) }

// RESTFulModelList 分页查询 RESTFul 数据模型
func RESTFulModelList(page, size int, muid string) ([]*RestFulDataModel, int64, error) {
	return protoMuidList[RestFulDataModel](page, size, muid, "")
}

// RESTFulDataAdd 新增 RESTFul 数据点位
func RESTFulDataAdd(restFulDataModel *RestFulDataModel) error {
	return RESTFulModelAdd(restFulDataModel)
}

// RESTFulDataEdit 更新 RESTFul 数据点位
func RESTFulDataEdit(restFulDataModel *RestFulDataModel) error {
	return RESTFulModelUpdate(restFulDataModel)
}

// RESTFulDataDel 删除 RESTFul 数据点位
func RESTFulDataDel(recordID interface{}) error { return protoRowDel[RestFulDataModel](recordID) }

// RESTFulDataList 分页查询 RESTFul 数据点位
func RESTFulDataList(page, size int, muid string) ([]*RestFulDataModel, int64, error) {
	return RESTFulModelList(page, size, muid)
}

// RESTFulDataDealWith 处理 RESTFul 返回报文：按各点位 JSON 路径抽取字段、
// 依数据类型转换并写入实时数据（抽取失败的路径跳过，不影响其余点位）
func RESTFulDataDealWith(muid string, body map[string]interface{}) (int, error) {
	if muid == "" {
		return 0, errors.New("RESTFul: muid 不能为空")
	}
	if len(body) == 0 {
		return 0, errors.New("RESTFul: 报文为空")
	}
	var restFulDataModelList []*RestFulDataModel
	if err := ensureDB().Where("muid = ?", muid).Find(&restFulDataModelList).Error; err != nil {
		return 0, err
	}
	dealt := 0
	for _, dealValue := range restFulDataModelList {
		if dealValue == nil {
			continue
		}
		currentDealValue, ok := jsonPathLookup(body, dealValue.Nodeid)
		if !ok {
			continue
		}
		text := fmt.Sprint(currentDealValue)
		if text == "" {
			continue
		}
		if err := ensureDB().Model(&DeviceRealData{}).
			Where("model_data_uuid = ?", dealValue.Uuid).
			Update("value", text).Error; err != nil {
			return dealt, err
		}
		dealt++
	}
	return dealt, nil
}

// jsonPathLookup 按简化 JSON 路径（$.a.b / a.b[0]）取值
func jsonPathLookup(body map[string]interface{}, path string) (interface{}, bool) {
	cur := interface{}(body)
	for _, seg := range strings.FieldsFunc(path, func(payloadData rune) bool {
		return payloadData == '.' || payloadData == '$' || payloadData == '[' || payloadData == ']'
	}) {
		if seg == "" {
			continue
		}
		mapping, ok := cur.(map[string]interface{})
		if !ok {
			return nil, false
		}
		cur, ok = mapping[seg]
		if !ok {
			return nil, false
		}
	}
	return cur, true
}

// ==================== VirtualDevice ====================

// virtualNormalize 校验并归一化虚拟设备点位（nodeid 为表达式/上游点引用）
func virtualNormalize(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	if virtualDeviceDataModel == nil {
		return errors.New("VirtualDevice: 点位为空")
	}
	if strings.TrimSpace(virtualDeviceDataModel.Nodeid) == "" {
		return errors.New("VirtualDevice: nodeid 不能为空")
	}
	if _, ok := protoTypeCode(virtualDeviceDataModel.Type); !ok {
		return fmt.Errorf("VirtualDevice: 非法数据类型 %q", virtualDeviceDataModel.Type)
	}
	if err := protoValidateConversion(virtualDeviceDataModel.ConversionExpression); err != nil {
		return fmt.Errorf("VirtualDevice: %w", err)
	}
	protoEnsureUUID(virtualDeviceDataModel)
	protoTrimName(virtualDeviceDataModel)
	return nil
}

// VirtualDeviceModelAdd 新增虚拟设备数据模型
func VirtualDeviceModelAdd(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	if err := virtualNormalize(virtualDeviceDataModel); err != nil {
		return err
	}
	return ensureDB().Create(virtualDeviceDataModel).Error
}

// VirtualDeviceModelUpdate 更新虚拟设备数据模型
func VirtualDeviceModelUpdate(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	if err := virtualNormalize(virtualDeviceDataModel); err != nil {
		return err
	}
	return ensureDB().Save(virtualDeviceDataModel).Error
}

// VirtualDeviceModelDel 删除虚拟设备数据模型
func VirtualDeviceModelDel(recordID interface{}) error {
	return protoRowDel[VirtualDeviceDataModel](recordID)
}

// VirtualDeviceModelList 分页查询虚拟设备数据模型
func VirtualDeviceModelList(page, size int, muid string) ([]*VirtualDeviceDataModel, int64, error) {
	return protoMuidList[VirtualDeviceDataModel](page, size, muid, "")
}

// VirtualDeviceDataAdd 新增虚拟设备数据点位
func VirtualDeviceDataAdd(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	return VirtualDeviceModelAdd(virtualDeviceDataModel)
}

// VirtualDeviceDataEdit 更新虚拟设备数据点位
func VirtualDeviceDataEdit(virtualDeviceDataModel *VirtualDeviceDataModel) error {
	return VirtualDeviceModelUpdate(virtualDeviceDataModel)
}

// VirtualDeviceDataDel 删除虚拟设备数据点位
func VirtualDeviceDataDel(recordID interface{}) error {
	return protoRowDel[VirtualDeviceDataModel](recordID)
}

// VirtualDeviceDataList 分页查询虚拟设备数据点位
func VirtualDeviceDataList(page, size int, muid string) ([]*VirtualDeviceDataModel, int64, error) {
	return VirtualDeviceModelList(page, size, muid)
}

// ==================== 项目（ProjectLists） ====================

// ProjectModelAdd 新增项目：自动分配 uuid，创建者取创建人名称
func ProjectModelAdd(projectLists *ProjectLists) error {
	if projectLists == nil {
		return errors.New("project: 项目为空")
	}
	if strings.TrimSpace(projectLists.Name) == "" {
		return errors.New("project: 项目名称不能为空")
	}
	projectLists.Name = strings.Join(strings.Fields(projectLists.Name), " ")
	if projectLists.Uuid == "" {
		projectLists.Uuid = RandString(16)
	}
	var count int64
	if err := ensureDB().Model(&ProjectLists{}).Where("uuid = ?", projectLists.Uuid).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return fmt.Errorf("project: 项目 uuid %s 已存在", projectLists.Uuid)
	}
	return ensureDB().Create(projectLists).Error
}

// ProjectModelUpdate 更新项目（uuid 不可变更）
func ProjectModelUpdate(projectLists *ProjectLists) error {
	if projectLists == nil {
		return errors.New("project: 项目为空")
	}
	var old ProjectLists
	if err := ensureDB().Where("uuid = ?", projectLists.Uuid).First(&old).Error; err != nil {
		return err
	}
	if strings.TrimSpace(projectLists.Name) == "" {
		return errors.New("project: 项目名称不能为空")
	}
	projectLists.Name = strings.Join(strings.Fields(projectLists.Name), " ")
	projectLists.Creator = old.Creator
	projectLists.CreatorUuid = old.CreatorUuid
	projectLists.SourceUuid = old.SourceUuid
	return ensureDB().Save(projectLists).Error
}

// ProjectModelDel 删除项目（事务：级联清理项目下设备与其实时数据）
func ProjectModelDel(recordID interface{}) error {
	var projectLists ProjectLists
	db := ensureDB()
	if err := db.Where("id = ?", recordID).First(&projectLists).Error; err != nil {
		return err
	}
	return db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("project_uuid = ?", projectLists.Uuid).Delete(&DeviceRealData{}).Error; err != nil {
			return err
		}
		if err := tx.Where("uuid = ?", projectLists.Uuid).Delete(&ProjectLists{}).Error; err != nil {
			return err
		}
		return tx.Where("project_uuid = ?", projectLists.Uuid).Delete(&MonitorList{}).Error
	})
}

// ProjectModelList 分页查询项目列表（按创建时间倒序）
func ProjectModelList(page, size int, filters map[string]interface{}) ([]*ProjectLists, int64, error) {
	var projectListsList []*ProjectLists
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectLists{}), filters).Order("created_at desc")
	if err := listPage(tx, page, size, &projectListsList, &total); err != nil {
		return nil, 0, err
	}
	return projectListsList, total, nil
}

// ==================== 设备树（monitTree / ModuleTrees / TreeList / DeviceModelData） ====================

// ProtoNodeData 设备树 / 点位描述的通用视图（协议无关投影）
type ProtoNodeData struct {
	ProjectUuid         string
	Name                string
	Uuid                string
	NodeType            string // project / device / model / point
	DeviceUuid          string
	Muid                string
	ModelDataUuid       string
	ModelDataType       int
	ModelDataAuth       int
	ModelDataUnit       string
	ModelDataValue      string
	ModelDataConversion string
	ModelDataDeviceType int
	ConfigurationUid    string
	PageUuid            string
	DeviceType          int
	PointCount          int64
	Order               int64
}

// monitTree 为监控页构建设备树：项目 → 设备（monitor_list） → 点位分组（按数据模型 muid）。
// 返回的节点按层级 order 稳定排序，便于前端直接渲染。
func monitTree(projectUuid string) ([]*ProtoNodeData, error) {
	devs, err := GetAllDevices(projectUuid)
	if err != nil {
		return nil, err
	}
	roots := make([]*ProtoNodeData, 0, len(devs))
	for _, treeValue := range devs {
		if treeValue == nil {
			continue
		}
		roots = append(roots, &ProtoNodeData{
			ProjectUuid:      projectUuid,
			Name:             treeValue.Name,
			Uuid:             treeValue.Uuid,
			NodeType:         "device",
			DeviceUuid:       treeValue.Uuid,
			ConfigurationUid: treeValue.ConfigurationUid,
			PageUuid:         treeValue.PageUuid,
			DeviceType:       devTypeCode(treeValue),
			Order:            int64(len(roots)),
		})
	}
	sort.SliceStable(roots, func(i, count int) bool { return roots[i].Order < roots[count].Order })
	return roots, nil
}

// ModuleTrees 查询项目下全部监控模块树（含设备与其点位统计）
