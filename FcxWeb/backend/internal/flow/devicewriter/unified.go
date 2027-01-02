package devicewriter

import (
	"context"
	"errors"
	"strconv"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// ErrNoProtocolChannel 表示未配置协议写通道（禁止假成功）。
var ErrNoProtocolChannel = errors.New("设备协议写入通道未就绪")

// WriteResult 统一设备写值结果：失败时保留明确错误与回执值。
type WriteResult struct {
	Success      bool
	Verified     bool
	ActualValue  string
	Quality      string
	Source       string
	ErrorMessage string
	At           time.Time
}

// ProtocolWriteFunc 协议写适配器。
type ProtocolWriteFunc func(ctx context.Context, projectUUID, deviceUUID, pointUUID, value string) (bool, error)

// ProtocolReadFunc 协议读适配器。
type ProtocolReadFunc func(ctx context.Context, projectUUID, deviceUUID, pointUUID string) (string, bool, error)

var (
	unifiedHookMu sync.RWMutex
	unifiedWrite  ProtocolWriteFunc
	unifiedRead   ProtocolReadFunc
	// WriteVerifyTimeout 写后回读确认窗口（测试可调整）。
	WriteVerifyTimeout = 3 * time.Second
	// WriteVerifyInterval 回读轮询间隔。
	WriteVerifyInterval = 150 * time.Millisecond
)

// SetProtocolHooks 注入统一协议读写适配器（装配点或测试使用）。
func SetProtocolHooks(write ProtocolWriteFunc, read ProtocolReadFunc) {
	unifiedHookMu.Lock()
	unifiedWrite = write
	unifiedRead = read
	unifiedHookMu.Unlock()
}

// ResetProtocolHooks 清空注入的协议钩子（测试清理）。
func ResetProtocolHooks() { SetProtocolHooks(nil, nil) }

// HasProtocolHooks 返回是否已配置写通道。
func HasProtocolHooks() bool {
	unifiedHookMu.RLock()
	defer unifiedHookMu.RUnlock()
	return unifiedWrite != nil
}

// WritePoint 全仓统一写值入口：
// 项目/设备/点位作用域校验 → 协议写 → 写后回读确认 → 实时总线与数据库同步。
func WritePoint(ctx context.Context, projectUUID, deviceUUID, pointUUID, value, source string) (WriteResult, error) {
	result := WriteResult{Source: source, Quality: "good", At: time.Now()}
	projectUUID = strings.TrimSpace(projectUUID)
	deviceUUID = strings.TrimSpace(deviceUUID)
	pointUUID = strings.TrimSpace(pointUUID)
	if deviceUUID == "" || pointUUID == "" {
		result.Quality = "bad"
		result.ErrorMessage = "缺少设备或点位标识"
		return result, errors.New(result.ErrorMessage)
	}
	if projectUUID == "" {
		result.Quality = "bad"
		result.ErrorMessage = "缺少项目标识"
		return result, errors.New(result.ErrorMessage)
	}
	if ctx == nil {
		ctx = context.Background()
	}
	if err := ctx.Err(); err != nil {
		result.Quality = "bad"
		result.ErrorMessage = err.Error()
		return result, err
	}

	if db := models.EnsureDB(); db != nil {
		// 设备/点位归属与跨项目写入校验（表不存在时跳过，方便纯单元测试）。
		if db.Migrator().HasTable("monitor_list") {
			var row struct {
				ProjectUuid string
			}
			err := db.Table("monitor_list").
				Select("project_uuid").
				Where("uuid = ? AND deleted_at IS NULL", deviceUUID).
				Take(&row).Error
			if err == nil {
				if strings.TrimSpace(row.ProjectUuid) != "" && row.ProjectUuid != projectUUID {
					result.Quality = "bad"
					result.ErrorMessage = "设备不属于当前项目"
					return result, errors.New(result.ErrorMessage)
				}
			} else if db.Migrator().HasTable("devices_model") {
				var modelRow struct{ ProjectUuid string }
				if merr := db.Table("devices_model").
					Select("project_uuid").
					Where("uuid = ? AND deleted_at IS NULL", deviceUUID).
					Take(&modelRow).Error; merr == nil {
					if strings.TrimSpace(modelRow.ProjectUuid) != "" && modelRow.ProjectUuid != projectUUID {
						result.Quality = "bad"
						result.ErrorMessage = "设备不属于当前项目"
						return result, errors.New(result.ErrorMessage)
					}
				}
			}
		}
		if db.Migrator().HasTable("device_real_data") {
			var pointRow struct {
				ProjectUuid string
				DeviceUuid  string
			}
			err := db.Table("device_real_data").
				Select("project_uuid, device_uuid").
				Where("uuid = ? AND deleted_at IS NULL", pointUUID).
				Take(&pointRow).Error
			if err == nil {
				if strings.TrimSpace(pointRow.ProjectUuid) != "" && pointRow.ProjectUuid != projectUUID {
					result.Quality = "bad"
					result.ErrorMessage = "点位不属于当前项目"
					return result, errors.New(result.ErrorMessage)
				}
				if strings.TrimSpace(pointRow.DeviceUuid) != "" && pointRow.DeviceUuid != deviceUUID {
					result.Quality = "bad"
					result.ErrorMessage = "点位不属于指定设备"
					return result, errors.New(result.ErrorMessage)
				}
			}
		}
	}

	unifiedHookMu.RLock()
	write := unifiedWrite
	read := unifiedRead
	unifiedHookMu.RUnlock()
	if write == nil {
		result.Quality = "bad"
		result.ErrorMessage = ErrNoProtocolChannel.Error()
		return result, ErrNoProtocolChannel
	}
	operationOK, err := write(ctx, projectUUID, deviceUUID, pointUUID, value)
	if err != nil {
		result.Quality = "bad"
		result.ErrorMessage = err.Error()
		return result, err
	}
	if !operationOK {
		result.Quality = "bad"
		result.ErrorMessage = "协议层拒绝写入"
		return result, errors.New(result.ErrorMessage)
	}
	result.Success = true

	// 写后回读确认：协议回读优先，其次实时总线快照。
	actual := ""
	haveActual := false
	if read != nil {
		deadline := time.Now().Add(WriteVerifyTimeout)
		for {
			if valueText, ok, rerr := read(ctx, projectUUID, deviceUUID, pointUUID); rerr == nil && ok {
				actual = valueText
				haveActual = true
				if valuesMatch(value, actual, "") {
					break
				}
			}
			if time.Now().After(deadline) || ctx.Err() != nil {
				break
			}
			select {
			case <-ctx.Done():
			case <-time.After(WriteVerifyInterval):
			}
		}
	} else if pv, ok := common.GetRealPoint(deviceUUID, pointUUID); ok {
		actual = pv.Value
		haveActual = true
	}
	if haveActual && !valuesMatch(value, actual, "") {
		result.ActualValue = actual
		result.Quality = "bad"
		result.Verified = false
		result.ErrorMessage = "写后回读值与期望不一致: " + actual
		return result, errors.New(result.ErrorMessage)
	}
	if haveActual {
		result.ActualValue = actual
	} else {
		result.ActualValue = value
	}

	// 更新实时总线（点位值、质量戳、时间戳），并按点位配置决定是否记录历史。
	numeric, _ := strconv.ParseFloat(strings.TrimSpace(value), 64)
	saveHistory := false
	if db := models.EnsureDB(); db != nil && db.Migrator().HasTable("device_real_data") {
		var rec struct{ IsRecord int }
		if derr := db.Table("device_real_data").Select("is_record").
			Where("uuid = ? AND project_uuid = ?", pointUUID, projectUUID).Take(&rec).Error; derr == nil && rec.IsRecord > 0 {
			saveHistory = true
		}
	}
	now := time.Now()
	common.SetRealPoint(deviceUUID, pointUUID, value, numeric, common.QualityGood, now, saveHistory, 0)
	common.CommitVersionedRealData()
	if db := models.EnsureDB(); db != nil && db.Migrator().HasTable("device_real_data") {
		_ = db.Table("device_real_data").
			Where("uuid = ? AND project_uuid = ?", pointUUID, projectUUID).
			Updates(map[string]interface{}{"value": value, "updated_at": now}).Error
	}
	result.Verified = true
	result.At = now
	return result, nil
}

// ReadPoint 统一点位读取入口：协议回读优先，回退实时总线。
func ReadPoint(ctx context.Context, projectUUID, deviceUUID, pointUUID string) (string, bool, error) {
	unifiedHookMu.RLock()
	read := unifiedRead
	unifiedHookMu.RUnlock()
	if read != nil {
		if value, ok, err := read(ctx, projectUUID, deviceUUID, pointUUID); ok || err != nil {
			return value, ok, err
		}
	}
	if pv, ok := common.GetRealPoint(deviceUUID, pointUUID); ok {
		return pv.Value, true, nil
	}
	return "", false, nil
}
