package protocol

// HJ212 报文常量定义（依据 HJ 212-2017 通信协议）。
const (
	// hj212FieldSep 字段分隔符
	hj212FieldSep = ";"
	// hj212SegSep 头/数据段分隔符
	hj212SegSep = '\n'
	// hj212CRCStart 校验码起始符
	hj212CRCStart = '['
	// hj212CRCEnd 校验码结束符
	hj212CRCEnd = ']'
	// hj212TailSep 帧结束符
	hj212TailSep = '\r'
)

// HJ212 数据类型（QN）常量。
const (
	QNRealTimeData   = "2011"
	QNDeviceStatus   = "2021"
	QNHistoryData    = "2051"
	QNEquipmentState = "2061"
	QNDataRequest    = "9014"
)

// HJ212 常用命令编号（CN）常量。
const (
	CNUploadRealTime   = "2011"
	CNHistoryQuery     = "2051"
	CNHistoryReply     = "2052"
	CNEquipmentState   = "2061"
	CNDataRequest      = "9014"
	CNDataRequestReply = "9015"
)

// HJ212 标志位（Flag）常量：bit0 应答标志，bit1 分包标志。
const (
	FlagNeedAck      = 'A'
	FlagNoAck        = 'N'
	FlagPacketFirst  = '1'
	FlagPacketMiddle = '2'
	FlagPacketLast   = '3'
)

var (
	// qnDescriptions QN 数据类型说明表（初始化时注册）。
	qnDescriptions = map[string]string{
		QNRealTimeData:   "实时数据",
		QNDeviceStatus:   "设备状态",
		QNHistoryData:    "历史数据",
		QNEquipmentState: "设备工况",
		QNDataRequest:    "数据请求",
	}
	// cnDescriptions CN 命令编号说明表（初始化时注册）。
	cnDescriptions = map[string]string{
		CNUploadRealTime:   "上传实时数据",
		CNHistoryQuery:     "历史数据查询",
		CNHistoryReply:     "历史数据应答",
		CNEquipmentState:   "上传设备工况",
		CNDataRequest:      "数据请求",
		CNDataRequestReply: "数据请求应答",
	}
)
