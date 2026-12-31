package staticData

import "ISMServer/models"

// PushStaticModelUpdate 将静态模型更新推入全局快照。
func PushStaticModelUpdate(row models.StaticData) {
	if staticSnapshot == nil {
		return
	}
	staticSnapshot.mu.Lock()
	defer staticSnapshot.mu.Unlock()
	for i := range staticSnapshot.rows {
		if staticSnapshot.rows[i].Uuid == row.Uuid {
			staticSnapshot.rows[i] = row
			staticSnapshot.version++
			return
		}
	}
	staticSnapshot.rows = append(staticSnapshot.rows, row)
	staticSnapshot.version++
}
