package localcamera

// platformListDevices 枚举当前平台可用的本地采集设备节点。
func platformListDevices() []string {
	return platformListDevicesImpl()
}
