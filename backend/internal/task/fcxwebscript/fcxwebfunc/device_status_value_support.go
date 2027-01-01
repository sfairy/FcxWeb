package fcxwebfunc

import (
	"fmt"

	"fcxweb/backend/internal/protocol/common"
)

// scopedDeviceStatusValue 读取作用域设备状态值（在线返回 "1"，离线返回 "0"）。
func scopedDeviceStatusValue(lookupKey string) (string, error) {
	response := common.RealDataDeviceResponse(lookupKey)
	if response <= 0 {
		return "0", nil
	}
	if common.RealDataDeviceFailureCurrent(lookupKey) > 0 {
		return "0", nil
	}
	return "1", nil
}

var _ = fmt.Sprintf
