package models

// SnmpMibEntry 描述 SNMP 模型关联 MIB 条目的解析结果。
type SnmpMibEntry struct {
	Name    string `gorm:"column:name"`
	OID     string `gorm:"column:oid"`
	OidType string `gorm:"column:oid_type"`
}

// ProtoNodeData 设备树 / 点位描述的通用视图（协议无关投影）。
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
