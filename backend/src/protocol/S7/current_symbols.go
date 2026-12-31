package S7

// SimS7DeviceSetData 写入指定设备点位值。
func (simS7Ctl *SimS7Ctl) SimS7DeviceSetData(name, key string, count float64) error {
	return simS7Ctl.SimS7DeviceSetDataContextWithTypedReadback(name, key, count)
}

// SimS7DeviceSetDataWithTypedReadback 写入点位并按类型回读校验。
func (simS7Ctl *SimS7Ctl) SimS7DeviceSetDataWithTypedReadback(name, key string, count float64) error {
	return simS7Ctl.SimS7DeviceSetDataContextWithTypedReadback(name, key, count)
}
