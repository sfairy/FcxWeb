package ismfunc

import (
	"fmt"

	"ISMServer/protocol/common"
)

// scopedDeviceStatusValue 读取作用域设备状态值（在线返回 "1"，离线返回 "0"）。
func scopedDeviceStatusValue(key string) (string, error) {
	response := common.RealDataDeviceResponse(key)
	if response <= 0 {
		return "0", nil
	}
	if common.RealDataDeviceFailureCurrent(key) > 0 {
		return "0", nil
	}
	return "1", nil
}

var _ = fmt.Sprintf
