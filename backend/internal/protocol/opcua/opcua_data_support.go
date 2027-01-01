package opcua

// OPcuaDeviceSetData 写入指定节点值并等待反馈。
func (opcuaCtl *OpcuaCtl) OPcuaDeviceSetData(itemName, lookupKey string, count float64) error {
	return opcuaCtl.OPcuaDeviceSetDataWithFeedback(itemName, lookupKey, count)
}
