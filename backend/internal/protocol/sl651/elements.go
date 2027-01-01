package sl651

// sl651ElementName 元素代码对应的水文要素名称（SL651 表 D 摘录）。
func sl651ElementName(code uint16) string {
	switch code {
	case 0x01:
		return "P"
	case 0x02:
		return "T"
	case 0x03:
		return "H"
	case 0x07:
		return "W"
	case 0x08:
		return "U"
	case 0x19:
		return "I"
	}
	return "ELE"
}

// sl651FunctionName 功能字对应报文名称。
func sl651FunctionName(callbackFunc byte) string {
	switch callbackFunc {
	case sl651FnLogin:
		return "登录/链路检测"
	case sl651FnLinkTest:
		return "链路检测"
	case sl651FnDrop:
		return "删除"
	case sl651FnReport:
		return "定时召测"
	case sl651FnReportEx:
		return "加密召测"
	case sl651FnData:
		return "报文数据"
	case sl651FnAddQuery:
		return "加报"
	case sl651FnQuery:
		return "查询"
	}
	return "未知"
}
