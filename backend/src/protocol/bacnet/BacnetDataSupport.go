package bacnet

// BACnetSetData 写入指定 BACnet 点位值。
func (bacnetCtl *BacnetCtl) BACnetSetData(itemName, lookupKey string, count float64) error {
	return bacnetCtl.BACnetSetDataWithFeedback(itemName, lookupKey, count)
}
