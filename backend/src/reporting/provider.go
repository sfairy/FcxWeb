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
func (r *DatasetRegistry) RegisterDatasetProvider(name, desc string, p datasetProvider) {
	if r == nil || p == nil {
		return
	}
	name = strings.TrimSpace(name)
	if name == "" {
		return
	}
	r.mu.Lock()
	defer r.mu.Unlock()
	if r.items == nil {
		r.items = map[string]datasetItem{}
	}
	r.items[name] = datasetItem{p: p, desc: desc}
}

// Datasets 返回全部已注册数据集名称（升序）。
func (r *DatasetRegistry) Datasets() []string {
	if r == nil {
		return nil
	}
	r.mu.RLock()
	defer r.mu.RUnlock()
	out := make([]string, 0, len(r.items))
	for name := range r.items {
		out = append(out, name)
	}
	sortStrings(out)
	return out
}

// DatasetDescriptor 返回 (名称 → 描述) 目录（Catalog 的函数式入口）。
func (r *DatasetRegistry) DatasetDescriptor() map[string]string {
	return r.Catalog()
}

// DatasetProvider 按名称返回 provider 是否存在（存在性检查 + 描述）。
func (r *DatasetRegistry) DatasetProvider(name string) (datasetProvider, string) {
	if r == nil {
		return nil, ""
	}
	r.mu.RLock()
	defer r.mu.RUnlock()
	it, ok := r.items[name]
	if !ok {
		return nil, ""
	}
	return it.p, it.desc
}

// Fields 返回数据集字段清单：query 里带 fields 时透传，否则返回缺省历史字段。
func (r *DatasetRegistry) Fields(query map[string]any) []string {
	if fields, ok := stringSliceOption(query, KeyFields); ok && len(fields) > 0 {
		return fields
	}
	return []string{"record_time", "device_uuid", "data_uuid", "value"}
}

// NormalizeQuery 归一化查询条件：时间解析、分页/上限收敛、缺省补齐。
func (r *DatasetRegistry) NormalizeQuery(query map[string]any) map[string]any {
	q := cloneMap(query)
	q[KeyStart] = normalizeQueryTime(q[KeyStart])
	q[KeyEnd] = normalizeQueryTime(q[KeyEnd])
	q[KeyLimit] = clampLimitOption(intOption(q, KeyLimit))
	if _, ok := q[KeyPageSize]; !ok {
		q[KeyPageSize] = 200
	}
	return q
}

// ValidateAggregation 校验聚合参数：aggregation 允许
// none/min/max/avg/sum/count/first/last + group_size 正整数。
func (r *DatasetRegistry) ValidateAggregation(query map[string]any) error {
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
func (r *DatasetRegistry) ValidateSampling(query map[string]any) error {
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
func (r *DatasetRegistry) Query(ctx context.Context, query map[string]any) (map[string]any, error) {
	if ctx == nil {
		ctx = context.Background()
	}
	name := strings.TrimSpace(stringOption(query, KeyDataset))
	if name == "" {
		return nil, errInvalidQuery("reporting: 查询缺少 dataset")
	}
	if err := r.ValidateAggregation(query); err != nil {
		return nil, err
	}
	if err := r.ValidateSampling(query); err != nil {
		return nil, err
	}
	p := r.provider(name)
	if p == nil {
		return nil, errInvalidQuery("reporting: 数据集未注册 " + name)
	}
	q := r.NormalizeQuery(query)
	return p.Query(ctx, q)
}

// NormalizeDataset 归一化数据集声明（schema.dataset 字符串或对象 → 查询 map）。
func (r *DatasetRegistry) NormalizeDataset(dataset any) map[string]any {
	q := map[string]any{}
	switch d := dataset.(type) {
	case string:
		if s := strings.TrimSpace(d); s != "" {
			q[KeyDataset] = s
		}
	case map[string]any:
		for k, v := range d {
			q[strings.ToLower(strings.TrimSpace(k))] = v
		}
	}
	return q
}

// Preview 数据集预览：强制 limit（缺省 20）后执行查询。
func (r *DatasetRegistry) Preview(ctx context.Context, query map[string]any) (map[string]any, error) {
	q := r.NormalizeDataset(query[KeyDataset])
	for k, v := range query {
		if _, exists := q[k]; !exists {
			q[k] = v
		}
	}
	lim := intOption(q, KeyLimit)
	if lim < 1 || lim > 100 {
		lim = 20
	}
	q[KeyLimit] = lim
	return r.Query(ctx, q)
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
func (e errInvalidQuery) Error() string { return string(e) }

// normalizeQueryTime 时间值归一化：支持 time.Time / RFC3339 / "2006-01-02 15:04:05" / 秒毫秒时间戳。
func normalizeQueryTime(v any) time.Time {
	switch t := v.(type) {
	case time.Time:
		return t
	case string:
		return parseQueryTimeAt(t)
	case int64:
		return timeFromUnix(t)
	case float64:
		return timeFromUnix(int64(t))
	}
	return time.Time{}
}

// parseQueryTimeAt 解析时间字符串（多格式兜底）。
func parseQueryTimeAt(s string) time.Time {
	s = strings.TrimSpace(s)
	if s == "" {
		return time.Time{}
	}
	for _, layout := range []string{time.RFC3339, "2006-01-02 15:04:05", "2006-01-02"} {
		if t, err := time.ParseInLocation(layout, s, time.Local); err == nil {
			return t
		}
	}
	return time.Time{}
}

// timeFromUnix 秒/毫秒时间戳 → 时间。
func timeFromUnix(n int64) time.Time {
	if n <= 0 {
		return time.Time{}
	}
	if n > 1e12 { // 毫秒
		return time.UnixMilli(n)
	}
	return time.Unix(n, 0)
}

// clampLimitOption 查询上限收敛（1..10000，缺省 1000）。
func clampLimitOption(n int) int {
	if n < 1 {
		return 1000
	}
	if n > 10000 {
		return 10000
	}
	return n
}

// intOption 从 map 取整型选项。
func intOption(m map[string]any, key string) int {
	switch v := m[key].(type) {
	case int:
		return v
	case int32:
		return int(v)
	case int64:
		return int(v)
	case float64:
		return int(v)
	case string:
		n := 0
		for _, c := range v {
			if c < '0' || c > '9' {
				return 0
			}
			n = n*10 + int(c-'0')
		}
		return n
	}
	return 0
}

// stringOption 从 map 取字符串选项。
func stringOption(m map[string]any, key string) string {
	if s, ok := m[key].(string); ok {
		return s
	}
	return ""
}

// firstNonEmptyString 依次取键，返回首个非空字符串。
func firstNonEmptyString(m map[string]any, keys ...string) string {
	for _, k := range keys {
		if s := strings.TrimSpace(stringOption(m, k)); s != "" {
			return s
		}
	}
	return ""
}

// stringSliceOption 从 map 取字符串数组选项。
func stringSliceOption(m map[string]any, key string) ([]string, bool) {
	switch v := m[key].(type) {
	case []string:
		return v, true
	case []any:
		out := make([]string, 0, len(v))
		for _, item := range v {
			if s, ok := item.(string); ok {
				out = append(out, s)
			}
		}
		return out, true
	}
	return nil, false
}

// cloneMap 浅拷贝查询 map。
func cloneMap(m map[string]any) map[string]any {
	out := make(map[string]any, len(m)+2)
	for k, v := range m {
		out[k] = v
	}
	return out
}

// sortStrings 升序排序（避免引入 sort 依赖点，手写插入排序即可满足小数据集）。
func sortStrings(s []string) {
	for i := 1; i < len(s); i++ {
		for j := i; j > 0 && s[j] < s[j-1]; j-- {
			s[j], s[j-1] = s[j-1], s[j]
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
