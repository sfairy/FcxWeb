package bacnet

// BACnetSetData 写入指定 BACnet 点位值。
func (bacnetCtl *BacnetCtl) BACnetSetData(name, key string, count float64) error {
	return bacnetCtl.BACnetSetDataWithFeedback(name, key, count)
}
