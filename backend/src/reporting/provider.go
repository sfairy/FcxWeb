// Package reporting —— ISMServer 逆向还原（provider.go）。
//
// 报表数据集注册表：数据集 provider 按名称注册（sqlite/history/alarm/realtime/
// influx/external 等由 data/external 包挂载），运行时按模板 schema 路由查询。
package reporting

import (
	"context"
	"encoding/json"
	"strings"
	"time"
)

// 数据集查询的通用键名（query map 约定）。
const (
	KeyDataset   = "dataset"
	KeyProject   = "project_uuid"
	KeyDevice    = "device_uuid"
	KeyData      = "data_uuid"
	KeyStart     = "start"
	KeyEnd       = "end"
	KeyLimit     = "limit"
	KeyPage      = "page"
	KeyPageSize  = "page_size"
	KeyFields    = "fields"
	KeyAgg       = "aggregation"
	KeySample    = "sampling"
	KeyGroupSize = "group_size"
)

// NewDatasetRegistry 创建空数据集注册表。
func NewDatasetRegistry() *DatasetRegistry {
	return &DatasetRegistry{items: map[string]datasetItem{}}
}

// RegisterDatasetProvider 注册数据集 provider（重复注册覆盖）。
func (datasetRegistry *DatasetRegistry) RegisterDatasetProvider(name, desc string, datasetProvider2 datasetProvider) {
	if datasetRegistry == nil || datasetProvider2 == nil {
		return
	}
	name = strings.TrimSpace(name)
	if name == "" {
		return
	}
	datasetRegistry.mu.Lock()
	defer datasetRegistry.mu.Unlock()
	if datasetRegistry.items == nil {
		datasetRegistry.items = map[string]datasetItem{}
	}
	datasetRegistry.items[name] = datasetItem{p: datasetProvider2, desc: desc}
}

// Datasets 返回全部已注册数据集名称（升序）。
func (datasetRegistry *DatasetRegistry) Datasets() []string {
	if datasetRegistry == nil {
		return nil
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	out := make([]string, 0, len(datasetRegistry.items))
	for name := range datasetRegistry.items {
		out = append(out, name)
	}
	sortStrings(out)
	return out
}

// DatasetDescriptor 返回 (名称 → 描述) 目录（Catalog 的函数式入口）。
func (datasetRegistry *DatasetRegistry) DatasetDescriptor() map[string]string {
	return datasetRegistry.Catalog()
}

// DatasetProvider 按名称返回 provider 是否存在（存在性检查 + 描述）。
func (datasetRegistry *DatasetRegistry) DatasetProvider(name string) (datasetProvider, string) {
	if datasetRegistry == nil {
		return nil, ""
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	it, ok := datasetRegistry.items[name]
	if !ok {
		return nil, ""
	}
	return it.p, it.desc
}

// Fields 返回数据集字段清单：query 里带 fields 时透传，否则返回缺省历史字段。
func (datasetRegistry *DatasetRegistry) Fields(query map[string]any) []string {
	if fields, ok := stringSliceOption(query, KeyFields); ok && len(fields) > 0 {
		return fields
	}
	return []string{"record_time", "device_uuid", "data_uuid", "value"}
}

// NormalizeQuery 归一化查询条件：时间解析、分页/上限收敛、缺省补齐。
func (datasetRegistry *DatasetRegistry) NormalizeQuery(query map[string]any) map[string]any {
	value := cloneMap(query)
	value[KeyStart] = normalizeQueryTime(value[KeyStart])
	value[KeyEnd] = normalizeQueryTime(value[KeyEnd])
	value[KeyLimit] = clampLimitOption(intOption(value, KeyLimit))
	if _, ok := value[KeyPageSize]; !ok {
		value[KeyPageSize] = 200
	}
	return value
}

// ValidateAggregation 校验聚合参数：aggregation 允许
// none/min/max/avg/sum/count/first/last + group_size 正整数。
func (datasetRegistry *DatasetRegistry) ValidateAggregation(query map[string]any) error {
	agg := strings.ToLower(firstNonEmptyString(query, KeyAgg, "aggregation"))
	switch agg {
	case "", "none":
		return nil
	case "min", "max", "avg", "sum", "count", "first", "last":
	default:
		return errInvalidQuery("reporting: 不支持的聚合方式 " + agg)
	}
	if gs := intOption(query, KeyGroupSize); gs < 0 {
		return errInvalidQuery("reporting: group_size 不能为负")
	}
	return nil
}

// ValidateSampling 校验采样参数：sampling 允许 none/interval/extract，
// interval 需配正 group_size。
func (datasetRegistry *DatasetRegistry) ValidateSampling(query map[string]any) error {
	mode := strings.ToLower(firstNonEmptyString(query, KeySample, "sampling"))
	switch mode {
	case "", "none":
		return nil
	case "interval", "extract":
		if gs := intOption(query, KeyGroupSize); mode == "interval" && gs < 1 {
			return errInvalidQuery("reporting: interval 采样需要正 group_size")
		}
		return nil
	default:
		return errInvalidQuery("reporting: 不支持的采样方式 " + mode)
	}
}

// Query 按查询上下文路由到数据集 provider 执行查询；
// 数据集未注册返回错误，聚合/采样参数非法直接拒绝。
func (datasetRegistry *DatasetRegistry) Query(ctx context.Context, query map[string]any) (map[string]any, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	name := strings.TrimSpace(stringOption(query, KeyDataset))
	if name == "" {
		return nil, errInvalidQuery("reporting: 查询缺少 dataset")
	}
	if err := datasetRegistry.ValidateAggregation(query); err != nil {
		return nil, err
	}
	if err := datasetRegistry.ValidateSampling(query); err != nil {
		return nil, err
	}
	value := datasetRegistry.provider(name)
	if value == nil {
		return nil, errInvalidQuery("reporting: 数据集未注册 " + name)
	}
	value2 := datasetRegistry.NormalizeQuery(query)
	return value.Query(ctx, value2)
}

// NormalizeDataset 归一化数据集声明（schema.dataset 字符串或对象 → 查询 map）。
func (datasetRegistry *DatasetRegistry) NormalizeDataset(dataset any) map[string]any {
	mapping := map[string]any{}
	switch value := dataset.(type) {
	case string:
		if text := strings.TrimSpace(value); text != "" {
			mapping[KeyDataset] = text
		}
	case map[string]any:
		for key, value2 := range value {
			mapping[strings.ToLower(strings.TrimSpace(key))] = value2
		}
	}
	return mapping
}

// Preview 数据集预览：强制 limit（缺省 20）后执行查询。
func (datasetRegistry *DatasetRegistry) Preview(ctx context.Context, query map[string]any) (map[string]any, error) {
	value := datasetRegistry.NormalizeDataset(query[KeyDataset])
	for key, value2 := range query {
		if _, exists := value[key]; !exists {
			value[key] = value2
		}
	}
	lim := intOption(value, KeyLimit)
	if lim < 1 || lim > 100 {
		lim = 20
	}
	value[KeyLimit] = lim
	return datasetRegistry.Query(ctx, value)
}

// globalRegistry 进程级默认注册表（init 挂载内置数据集 provider）。
var globalRegistry = NewDatasetRegistry()

// DefaultRegistry 返回进程级默认注册表。
func DefaultRegistry() *DatasetRegistry { return globalRegistry }

func init() {
	// 内置数据集 provider 由 reporting/data 包在自身 init 中注册到默认注册表；
	// 此处确保默认注册表完成初始化。
	if globalRegistry == nil {
		globalRegistry = NewDatasetRegistry()
	}
}

// errInvalidQuery 查询参数非法。
type errInvalidQuery string

// Error 实现 error。
func (errInvalidQuery2 errInvalidQuery) Error() string { return string(errInvalidQuery2) }

// normalizeQueryTime 时间值归一化：支持 time.Time / RFC3339 / "2006-01-02 15:04:05" / 秒毫秒时间戳。
func normalizeQueryTime(value any) time.Time {
	switch value2 := value.(type) {
	case time.Time:
		return value2
	case string:
		return parseQueryTimeAt(value2)
	case int64:
		return timeFromUnix(value2)
	case float64:
		return timeFromUnix(int64(value2))
	}
	return time.Time{}
}

// parseQueryTimeAt 解析时间字符串（多格式兜底）。
func parseQueryTimeAt(text string) time.Time {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
		if timestamp, err := time.ParseInLocation(layout, text, time.Local); err == nil {
			return timestamp
		}
	}
	return time.Time{}
}

// timeFromUnix 秒/毫秒时间戳 → 时间。
func timeFromUnix(count int64) time.Time {
	if count <= 0 {
		return time.Time{}
	}
	if count > 1e12 { // 毫秒
		return time.UnixMilli(count)
	}
	return time.Unix(count, 0)
}

// clampLimitOption 查询上限收敛（1..10000，缺省 1000）。
func clampLimitOption(count int) int {
	if count < 1 {
		return 1000
	}
	if count > 10000 {
		return 10000
	}
	return count
}

// intOption 从 map 取整型选项。
func intOption(mapping map[string]any, key string) int {
	switch value := mapping[key].(type) {
	case int:
		return value
	case int32:
		return int(value)
	case int64:
		return int(value)
	case float64:
		return int(value)
	case string:
		number := 0
		for _, value2 := range value {
			if value2 < '0' || value2 > '9' {
				return 0
			}
			number = number*10 + int(value2-'0')
		}
		return number
	}
	return 0
}

// stringOption 从 map 取字符串选项。
func stringOption(mapping map[string]any, key string) string {
	if text, ok := mapping[key].(string); ok {
		return text
	}
	return ""
}

// firstNonEmptyString 依次取键，返回首个非空字符串。
func firstNonEmptyString(mapping map[string]any, keys ...string) string {
	for _, value := range keys {
		if text := strings.TrimSpace(stringOption(mapping, value)); text != "" {
			return text
		}
	}
	return ""
}

// stringSliceOption 从 map 取字符串数组选项。
func stringSliceOption(mapping map[string]any, key string) ([]string, bool) {
	switch value := mapping[key].(type) {
	case []string:
		return value, true
	case []any:
		out := make([]string, 0, len(value))
		for _, item := range value {
			if text, ok := item.(string); ok {
				out = append(out, text)
			}
		}
		return out, true
	}
	return nil, false
}

// cloneMap 浅拷贝查询 map。
func cloneMap(mapping map[string]any) map[string]any {
	out := make(map[string]any, len(mapping)+2)
	for key, value := range mapping {
		out[key] = value
	}
	return out
}

// sortStrings 升序排序（避免引入 sort 依赖点，手写插入排序即可满足小数据集）。
func sortStrings(items []string) {
	for i := 1; i < len(items); i++ {
		for value := i; value > 0 && items[value] < items[value-1]; value-- {
			items[value], items[value-1] = items[value-1], items[value]
		}
	}
}

// decodeSchema 解码 schema JSON 为通用 map；失败返回 nil。
func decodeSchema(raw []byte) map[string]any {
	var doc map[string]any
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil
	}
	return doc
}
