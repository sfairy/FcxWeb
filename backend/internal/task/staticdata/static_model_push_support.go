package staticdata

import "fcxweb/backend/internal/models"

// PushStaticModelUpdate 将静态模型更新推入全局快照。
func PushStaticModelUpdate(databaseRow models.StaticData) {
	if staticSnapshot == nil {
		return
	}
	staticSnapshot.mu.Lock()
	defer staticSnapshot.mu.Unlock()
	for i := range staticSnapshot.snapshotRows {
		if staticSnapshot.snapshotRows[i].Uuid == databaseRow.Uuid {
			staticSnapshot.snapshotRows[i] = databaseRow
			staticSnapshot.version++
			return
		}
	}
	staticSnapshot.snapshotRows = append(staticSnapshot.snapshotRows, databaseRow)
	staticSnapshot.version++
}
