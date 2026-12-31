package opcua

// OPcuaDeviceSetData 写入指定节点值并等待反馈。
func (opcuaCtl *OpcuaCtl) OPcuaDeviceSetData(name, key string, count float64) error {
	return opcuaCtl.OPcuaDeviceSetDataWithFeedback(name, key, count)
}
