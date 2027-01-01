// protocol 域仓储实现（查询实现由 models 迁入）。
package protocol

import (
	"fcxweb/backend/internal/models"
)

// SnmpModelMibsGet 查询某设备模型下的 MIB 条目（按 oid_type 归组，仅返回带 MIB 归属的点位）
func SnmpModelMibsGet(muid string) ([]*models.SnmpMibEntry, error) {
	var snmpMibEntryList []*models.SnmpMibEntry
	err := ensureDB().Model(&models.SnmpDevicesDataModel{}).
		Where("muid = ? AND oid_type <> ''", muid).
		Order("oid asc").
		Find(&snmpMibEntryList).Error
	return snmpMibEntryList, err
}
