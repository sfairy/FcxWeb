// Package reporting —— ISMServer 逆向还原（Provider.go）。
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
	return &DatasetRegistry{registryList: map[string]datasetItem{}}
}

// RegisterDatasetProvider 注册数据集 provider（重复注册覆盖）。
func (datasetRegistry *DatasetRegistry) RegisterDatasetProvider(itemName, desc string, currentDatasetProvider datasetProvider) {
	if datasetRegistry == nil || currentDatasetProvider == nil {
		return
	}
	itemName = strings.TrimSpace(itemName)
	if itemName == "" {
		return
	}
	datasetRegistry.mu.Lock()
	defer datasetRegistry.mu.Unlock()
	if datasetRegistry.registryList == nil {
		datasetRegistry.registryList = map[string]datasetItem{}
	}
	datasetRegistry.registryList[itemName] = datasetItem{pointValue: currentDatasetProvider, desc: desc}
}

// Datasets 返回全部已注册数据集名称（升序）。
func (datasetRegistry *DatasetRegistry) Datasets() []string {
	if datasetRegistry == nil {
		return nil
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	out := make([]string, 0, len(datasetRegistry.registryList))
	for datasetsName := range datasetRegistry.registryList {
		out = append(out, datasetsName)
	}
	sortStrings(out)
	return out
}

// DatasetDescriptor 返回 (名称 → 描述) 目录（Catalog 的函数式入口）。
func (datasetRegistry *DatasetRegistry) DatasetDescriptor() map[string]string {
	return datasetRegistry.Catalog()
}

// DatasetProvider 按名称返回 provider 是否存在（存在性检查 + 描述）。
func (datasetRegistry *DatasetRegistry) DatasetProvider(itemName string) (datasetProvider, string) {
	if datasetRegistry == nil {
		return nil, ""
	}
	datasetRegistry.mu.RLock()
	defer datasetRegistry.mu.RUnlock()
	it, ok := datasetRegistry.registryList[itemName]
	if !ok {
		return nil, ""
	}
	return it.pointValue, it.desc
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
	currentNormalizeValue := cloneMap(query)
	currentNormalizeValue[KeyStart] = normalizeQueryTime(currentNormalizeValue[KeyStart])
	currentNormalizeValue[KeyEnd] = normalizeQueryTime(currentNormalizeValue[KeyEnd])
	currentNormalizeValue[KeyLimit] = clampLimitOption(intOption(currentNormalizeValue, KeyLimit))
	if _, ok := currentNormalizeValue[KeyPageSize]; !ok {
		currentNormalizeValue[KeyPageSize] = 200
	}
	return currentNormalizeValue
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
	registryName := strings.TrimSpace(stringOption(query, KeyDataset))
	if registryName == "" {
		return nil, errInvalidQuery("reporting: 查询缺少 dataset")
	}
	if err := datasetRegistry.ValidateAggregation(query); err != nil {
		return nil, err
	}
	if err := datasetRegistry.ValidateSampling(query); err != nil {
		return nil, err
	}
	registryValue := datasetRegistry.provider(registryName)
	if registryValue == nil {
		return nil, errInvalidQuery("reporting: 数据集未注册 " + registryName)
	}
	currentRegistryValue := datasetRegistry.NormalizeQuery(query)
	return registryValue.Query(ctx, currentRegistryValue)
}

// NormalizeDataset 归一化数据集声明（schema.dataset 字符串或对象 → 查询 map）。
func (datasetRegistry *DatasetRegistry) NormalizeDataset(dataset any) map[string]any {
	mapping := map[string]any{}
	switch datasetValue := dataset.(type) {
	case string:
		if text := strings.TrimSpace(datasetValue); text != "" {
			mapping[KeyDataset] = text
		}
	case map[string]any:
		for datasetKey, currentDatasetValue := range datasetValue {
			mapping[strings.ToLower(strings.TrimSpace(datasetKey))] = currentDatasetValue
		}
	}
	return mapping
}

// Preview 数据集预览：强制 limit（缺省 20）后执行查询。
func (datasetRegistry *DatasetRegistry) Preview(ctx context.Context, query map[string]any) (map[string]any, error) {
	previewValue := datasetRegistry.NormalizeDataset(query[KeyDataset])
	for previewKey, currentPreviewValue := range query {
		if _, exists := previewValue[previewKey]; !exists {
			previewValue[previewKey] = currentPreviewValue
		}
	}
	lim := intOption(previewValue, KeyLimit)
	if lim < 1 || lim > 100 {
		lim = 20
	}
	previewValue[KeyLimit] = lim
	return datasetRegistry.Query(ctx, previewValue)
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
func (currentErrInvalidQuery errInvalidQuery) Error() string { return string(currentErrInvalidQuery) }

// normalizeQueryTime 时间值归一化：支持 time.Time / RFC3339 / "2006-01-02 15:04:05" / 秒毫秒时间戳。
func normalizeQueryTime(valueItem any) time.Time {
	switch timeValue := valueItem.(type) {
	case time.Time:
		return timeValue
	case string:
		return parseQueryTimeAt(timeValue)
	case int64:
		return timeFromUnix(timeValue)
	case float64:
		return timeFromUnix(int64(timeValue))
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
func intOption(mapping map[string]any, lookupKey string) int {
	switch optionValue := mapping[lookupKey].(type) {
	case int:
		return optionValue
	case int32:
		return int(optionValue)
	case int64:
		return int(optionValue)
	case float64:
		return int(optionValue)
	case string:
		number := 0
		for _, currentOptionValue := range optionValue {
			if currentOptionValue < '0' || currentOptionValue > '9' {
				return 0
			}
			number = number*10 + int(currentOptionValue-'0')
		}
		return number
	}
	return 0
}

// stringOption 从 map 取字符串选项。
func stringOption(mapping map[string]any, lookupKey string) string {
	if text, ok := mapping[lookupKey].(string); ok {
		return text
	}
	return ""
}

// firstNonEmptyString 依次取键，返回首个非空字符串。
func firstNonEmptyString(mapping map[string]any, keys ...string) string {
	for _, emptyValue := range keys {
		if text := strings.TrimSpace(stringOption(mapping, emptyValue)); text != "" {
			return text
		}
	}
	return ""
}

// stringSliceOption 从 map 取字符串数组选项。
func stringSliceOption(mapping map[string]any, lookupKey string) ([]string, bool) {
	switch optionValue := mapping[lookupKey].(type) {
	case []string:
		return optionValue, true
	case []any:
		out := make([]string, 0, len(optionValue))
		for _, optionItem := range optionValue {
			if text, ok := optionItem.(string); ok {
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
	for mapKey, mapValue := range mapping {
		out[mapKey] = mapValue
	}
	return out
}

// sortStrings 升序排序（避免引入 sort 依赖点，手写插入排序即可满足小数据集）。
func sortStrings(itemList []string) {
	for i := 1; i < len(itemList); i++ {
		for stringsValue := i; stringsValue > 0 && itemList[stringsValue] < itemList[stringsValue-1]; stringsValue-- {
			itemList[stringsValue], itemList[stringsValue-1] = itemList[stringsValue-1], itemList[stringsValue]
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
