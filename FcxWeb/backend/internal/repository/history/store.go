package history

import (
	"errors"
	"strings"
	"time"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"

	"gorm.io/gorm"
)

// ==================== 存储接口 ====================

// historyStore 历史数据后端统一接口。四套后端各自实现，
// 导出符号按名字前缀（Influx / ClickHouse / Mysql / Ts）路由到对应实现。
type historyStore interface {
	Name() string
	// QuerySeries 按时间范围取原始点
	QuerySeries(q *historyQuery) ([]HistoryRow, error)
	// QueryHourly 按小时桶聚合（末值）
	QueryHourly(q *historyQuery) ([]HourDataBucket, error)
	// QueryTrend 按桶统计 min/max/avg
	QueryTrend(q *historyQuery) ([]TrendChartPoint, error)
	// QueryDifference 按自然周/月/年分桶，桶内首末值作差
	QueryDifference(q *differenceQuery) (HistoryDifferenceResult, error)
}

// historyLocalStore 本地时序后端（内置 TS / MySQL / ClickHouse 以本地表回退实现）。
// 三者共用 devices_history_data_list 的读取语义，仅后端名与远端方言不同，
// 因此以同一实现挂载，避免三份复制粘贴。
type historyLocalStore struct {
	backend string
	// dialect 远端方言标识（"clickhouse" / "mysql"），"ts" 表示内置库
	dialect string
}

// Name 返回后端名
func (currentHistoryLocalStore *historyLocalStore) Name() string {
	return currentHistoryLocalStore.backend
}

// errHistoryNoDB 数据库未初始化
var errHistoryNoDB = errors.New("models: 数据库未初始化")

// historyDB 取可用 DB
func historyDB() (*gorm.DB, error) {
	db := models.EnsureDB()
	if db == nil {
		return nil, errHistoryNoDB
	}
	return db, nil
}

// historySeriesRow 原始点扫描目标
type historySeriesRow struct {
	RecordTime    time.Time
	RecordTimeRaw string `gorm:"column:record_time"`
	DataValue     string
	DeviceUUID    string
	DataUUID      string
	ProjectUUID   string
	DeviceName    string
	DataName      string
	DataUnit      string
}

// querySeries 通用原始点查询
func (currentHistoryLocalStore *historyLocalStore) querySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	where, args := historyFilterClause(currentHistoryQuery, nil)
	var historyRows []historySeriesRow
	tx := db.Table("devices_history_data_list").
		Where(where, args...).
		Order("record_time ASC").
		Limit(currentHistoryQuery.Limit)
	if err := tx.Find(&historyRows).Error; err != nil {
		return nil, err
	}
	out := make([]HistoryRow, 0, len(historyRows))
	for _, seriesValue := range historyRows {
		out = append(out, HistoryRow{
			DeviceUUID:  seriesValue.DeviceUUID,
			DataUUID:    seriesValue.DataUUID,
			ProjectUUID: seriesValue.ProjectUUID,
			DeviceName:  seriesValue.DeviceName,
			DataName:    seriesValue.DataName,
			Unit:        seriesValue.DataUnit,
			Timestamp:   seriesValue.RecordTime,
			Value:       seriesValue.DataValue,
		})
	}
	return out, nil
}

// QuerySeries 实现 historyStore
func (currentHistoryLocalStore *historyLocalStore) QuerySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return currentHistoryLocalStore.querySeries(currentHistoryQuery)
}

// QueryHourly 实现 historyStore：按小时桶取末值
func (currentHistoryLocalStore *historyLocalStore) QueryHourly(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	historyRows, err := currentHistoryLocalStore.querySeries(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(historyRows, currentHistoryQuery.Granularity), nil
}

// QueryTrend 实现 historyStore：按桶统计 min/max/avg
func (currentHistoryLocalStore *historyLocalStore) QueryTrend(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	historyRows, err := currentHistoryLocalStore.querySeries(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(historyRows, currentHistoryQuery.Granularity), nil
}

// QueryDifference 实现 historyStore：按桶铺桶后作差
func (currentHistoryLocalStore *historyLocalStore) QueryDifference(currentDifferenceQuery *differenceQuery) (HistoryDifferenceResult, error) {
	historyRows, err := currentHistoryLocalStore.querySeries(&currentDifferenceQuery.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(currentDifferenceQuery.historyQuery.Start, currentDifferenceQuery.historyQuery.End, currentDifferenceQuery.Granularity, currentDifferenceQuery.Buckets)
	return buildHistoryDifferenceData(historyRows, buckets, currentHistoryLocalStore.differenceUnit(historyRows)), nil
}

// differenceUnit 取结果中首个非空单位
func (currentHistoryLocalStore *historyLocalStore) differenceUnit(queryRows []HistoryRow) string {
	for _, unitValue := range queryRows {
		if unitValue.Unit != "" {
			return unitValue.Unit
		}
	}
	return ""
}

// ==================== InfluxDB 后端 ====================

// influxHistoryStore InfluxDB 后端：查询语句由 Flux / InfluxQL 构造，
// 执行通过 historyRemote 注入（本工程不引入第三方 influx 客户端）。
type influxHistoryStore struct {
	version string
	remote  historyRemote
}

// historyRemote 远端时序库执行接口（由调用方注入实现）
type historyRemote interface {
	// Query 执行远端查询，返回 (时间戳, 值) 序列
	Query(query string) ([]HistoryRow, error)
}

// Name 返回后端名
func (currentInfluxHistoryStore *influxHistoryStore) Name() string { return "influx" }

// querySeries 经远端执行 Flux/InfluxQL 查询
func (currentInfluxHistoryStore *influxHistoryStore) querySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	currentHistoryQuery = currentHistoryQuery.normalize()
	if currentInfluxHistoryStore.remote == nil {
		currentInfluxHistoryStore.remote = newInfluxRemote()
	}
	if currentInfluxHistoryStore.remote == nil {
		return nil, errHistoryRemoteConfig
	}
	if hr, ok := currentInfluxHistoryStore.remote.(interface {
		queryHistory(*historyQuery) ([]HistoryRow, error)
	}); ok {
		historyRows, err := hr.queryHistory(currentHistoryQuery)
		if err != nil {
			return nil, err
		}
		return fillInfluxHistoryNames(historyRows, currentHistoryQuery), nil
	}
	stmt := buildInfluxHistoryQuery(currentHistoryQuery)
	currentHistoryRows, err := currentInfluxHistoryStore.remote.Query(stmt)
	if err != nil {
		return nil, err
	}
	return fillInfluxHistoryNames(currentHistoryRows, currentHistoryQuery), nil
}

// newInfluxHistoryStore 构造带真实远端客户端的 InfluxDB 历史后端。
func newInfluxHistoryStore() historyStore {
	return &influxHistoryStore{version: "v2", remote: newInfluxRemote()}
}

// fillInfluxHistoryNames 远端行缺少设备/点名时用查询条件回填。
func fillInfluxHistoryNames(queryRows []HistoryRow, currentHistoryQuery *historyQuery) []HistoryRow {
	for i := range queryRows {
		if queryRows[i].DeviceName == "" && currentHistoryQuery.DeviceUuid != "" {
			queryRows[i].DeviceName = currentHistoryQuery.DeviceUuid
		}
		if queryRows[i].DataName == "" && currentHistoryQuery.DataUuid != "" {
			queryRows[i].DataName = currentHistoryQuery.DataUuid
		}
	}
	return queryRows
}

// QuerySeries 实现 historyStore
func (currentInfluxHistoryStore *influxHistoryStore) QuerySeries(currentHistoryQuery *historyQuery) ([]HistoryRow, error) {
	return currentInfluxHistoryStore.querySeries(currentHistoryQuery)
}

// QueryHourly 实现 historyStore
func (currentInfluxHistoryStore *influxHistoryStore) QueryHourly(currentHistoryQuery *historyQuery) ([]HourDataBucket, error) {
	historyRows, err := currentInfluxHistoryStore.querySeries(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return aggregateHourBuckets(historyRows, currentHistoryQuery.Granularity), nil
}

// QueryTrend 实现 historyStore
func (currentInfluxHistoryStore *influxHistoryStore) QueryTrend(currentHistoryQuery *historyQuery) ([]TrendChartPoint, error) {
	historyRows, err := currentInfluxHistoryStore.querySeries(currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return aggregateTrendBuckets(historyRows, currentHistoryQuery.Granularity), nil
}

// QueryDifference 实现 historyStore
func (currentInfluxHistoryStore *influxHistoryStore) QueryDifference(currentDifferenceQuery *differenceQuery) (HistoryDifferenceResult, error) {
	historyRows, err := currentInfluxHistoryStore.querySeries(&currentDifferenceQuery.historyQuery)
	if err != nil {
		return HistoryDifferenceResult{}, err
	}
	buckets := differenceBuckets(currentDifferenceQuery.historyQuery.Start, currentDifferenceQuery.historyQuery.End, currentDifferenceQuery.Granularity, currentDifferenceQuery.Buckets)
	return buildHistoryDifferenceData(historyRows, buckets, ""), nil
}

// ==================== 后端路由 ====================

// newHistoryStore 按数据源名构造后端
func newHistoryStore(dataSource string) historyStore {
	switch strings.ToLower(strings.TrimSpace(dataSource)) {
	case "influx", "influxdb":
		return newInfluxHistoryStore()
	case "clickhouse", "ck":
		return newClickHouseHistoryStore()
	case "mysql", "mysqldb":
		return newMysqlHistoryStore()
	case "tdengine", "td":
		return newTDengineHistoryStore()
	default:
		return &historyLocalStore{backend: "ts", dialect: "ts"}
	}
}

// configuredHistoryDataSource 读取当前 historyData.conf 配置的后端名；
// 1=sqlite/ts（返回空串表示本地默认），2=tdengine，3=influx，4=clickhouse。
func configuredHistoryDataSource() string {
	cfg, err := config.HistoryData()
	if err != nil {
		return ""
	}
	switch cfg.HistoryRecordDbType {
	case 2:
		return "tdengine"
	case 3:
		return "influx"
	case 4:
		return "clickhouse"
	default:
		return ""
	}
}

// defaultHistoryStore 返回当前配置启用的历史查询后端（默认内置 sqlite）。
func defaultHistoryStore() historyStore {
	return newHistoryStore(configuredHistoryDataSource())
}

// historyStoreOrDefault 未显式指定 dataSource 时使用当前配置后端。
func historyStoreOrDefault(dataSource string) historyStore {
	if strings.TrimSpace(dataSource) != "" {
		return newHistoryStore(dataSource)
	}
	return defaultHistoryStore()
}

// historyStoreFor 按 dataUuid 定位所属设备的数据源，再构造后端。
// 未显式指定数据源时统一走当前配置的历史后端（Influx/TDengine/ClickHouse/SQLite）。
func historyStoreFor(projectUuid, dataUuid, dataSource string) historyStore {
	if strings.TrimSpace(dataSource) != "" {
		return newHistoryStore(dataSource)
	}
	if configured := configuredHistoryDataSource(); configured != "" {
		return newHistoryStore(configured)
	}
	if dataUuid != "" {
		if ds, ok := historySourceOfData(projectUuid, dataUuid); ok {
			return newHistoryStore(ds)
		}
	}
	return newHistoryStore("")
}

// ReportHistoryQuery 报表/查询统一条件（通过当前配置后端执行）。
type ReportHistoryQuery struct {
	ProjectUUID string
	DeviceUUID  string
	DataUUID    string
	Start       time.Time
	End         time.Time
	Limit       int
	DataSource  string
}

// QueryReportHistoryRows 统一历史查询入口：按当前配置后端查询原始历史行。
func QueryReportHistoryRows(filter ReportHistoryQuery) ([]HistoryRow, error) {
	q := &historyQuery{
		ProjectUuid: filter.ProjectUUID,
		DeviceUuid:  filter.DeviceUUID,
		DataUuid:    filter.DataUUID,
		DataSource:  filter.DataSource,
		Start:       filter.Start,
		End:         filter.End,
		Limit:       filter.Limit,
	}
	store := historyStoreFor(filter.ProjectUUID, filter.DataUUID, filter.DataSource)
	if strings.TrimSpace(filter.DataSource) == "" && configuredHistoryDataSource() != "" {
		store = defaultHistoryStore()
	}
	return historyRowsOf(store, q)
}

// QueryHistoryRows 兼容便捷入口（当前配置后端）。
func QueryHistoryRows(projectUUID, deviceUUID, dataUUID string, start, end time.Time, limit int) ([]HistoryRow, error) {
	return QueryReportHistoryRows(ReportHistoryQuery{
		ProjectUUID: projectUUID,
		DeviceUUID:  deviceUUID,
		DataUUID:    dataUUID,
		Start:       start,
		End:         end,
		Limit:       limit,
	})
}

// historySourceOfData 查点所属数据源：先查自定义点（custom_data.data_from_name），
// 再按 device_real_data 的 device_type 推断协议族。
func historySourceOfData(projectUuid, dataUuid string) (string, bool) {
	db, err := historyDB()
	if err != nil {
		return "", false
	}
	var from string
	if err := db.Table("custom_data").
		Select("data_from_name").
		Where("uuid = ? AND project_uuid = ?", dataUuid, projectUuid).
		Scan(&from).Error; err == nil && from != "" {
		return from, true
	}
	var deviceUuid string
	if err := db.Table("device_real_data").
		Select("device_uuid").
		Where("model_data_uuid = ?", dataUuid).
		Scan(&deviceUuid).Error; err == nil && deviceUuid != "" {
		return newHistoryStore("").Name(), true
	}
	return "", false
}
