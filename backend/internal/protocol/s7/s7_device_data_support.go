package s7

// SimS7DeviceSetData 写入指定设备点位值。
func (simS7Ctl *SimS7Ctl) SimS7DeviceSetData(itemName, lookupKey string, count float64) error {
	return simS7Ctl.SimS7DeviceSetDataContextWithTypedReadback(itemName, lookupKey, count)
}

// SimS7DeviceSetDataWithTypedReadback 写入点位并按类型回读校验。
func (simS7Ctl *SimS7Ctl) SimS7DeviceSetDataWithTypedReadback(itemName, lookupKey string, count float64) error {
	return simS7Ctl.SimS7DeviceSetDataContextWithTypedReadback(itemName, lookupKey, count)
}
