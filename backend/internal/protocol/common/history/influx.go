package history

// Package history —— ISMServer 逆向还原（InfluxHistory.go）。

import (
	"bytes"
	"context"
	"encoding/csv"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"sort"
	"strconv"
	"strings"
	"time"

	influxdb2 "github.com/influxdata/influxdb-client-go/v2"
	influxapi "github.com/influxdata/influxdb-client-go/v2/api"

	"fcxweb/backend/internal/config"
)

// InfluxHistoryClient InfluxDB v2 历史库访问配置
type InfluxHistoryClient struct {
	Endpoint  string // 服务地址，如 http://127.0.0.1:8086
	Org       string // 组织
	Token     string // 访问令牌
	Database  string // 默认数据库
	Precision string // 写入精度（ns/us/ms/s），空则默认 ns
	Client    *http.Client
	api       influxapi.WriteAPIBlocking
}

// InfluxHistoryResult 查询结果集，支持逐行迭代（Next/Record/Err）
type InfluxHistoryResult struct {
	columns     []string
	historyRows [][]string
	pos         int
	err         error
}

// NewInfluxHistoryClient 按配置构造 InfluxDB v2 客户端（配置为空时用零值客户端）
func NewInfluxHistoryClient(cfg config.InfluxdbConfig) *InfluxHistoryClient {
	influxHistoryClient := &InfluxHistoryClient{
		Endpoint:  cfg.Url,
		Org:       cfg.Org,
		Token:     cfg.Token,
		Database:  cfg.Bucket,
		Precision: "ns",
		Client:    &http.Client{Timeout: 10 * time.Second},
	}
	if strings.TrimSpace(cfg.Url) != "" {
		cli := influxdb2.NewClient(cfg.Url, cfg.Token)
		influxHistoryClient.api = cli.WriteAPIBlocking(cfg.Org, cfg.Bucket)
	}
	return influxHistoryClient
}

// mapToAny 将字符串字段转为 Influx 点字段值（数值优先解析）。
func mapToAny(in map[string]string) map[string]interface{} {
	out := make(map[string]interface{}, len(in))
	for mapKey, mapValue := range in {
		if number, err := strconv.ParseFloat(strings.TrimSpace(mapValue), 64); err == nil {
			out[mapKey] = number
		} else if booleanFlag, err := strconv.ParseBool(strings.TrimSpace(mapValue)); err == nil {
			out[mapKey] = booleanFlag
		} else {
			out[mapKey] = mapValue
		}
	}
	return out
}

// Close 释放客户端资源（当前无长连接池，空实现）
func (influxHistoryClient *InfluxHistoryClient) Close() error { return nil }

// Close 释放结果集资源（当前无底层流，空实现）
func (influxHistoryResult *InfluxHistoryResult) Close() error { return nil }

// Query 在默认数据库上执行 InfluxQL/Flux 查询，返回可逐行迭代的结果集
func (influxHistoryClient *InfluxHistoryClient) Query(statement string) (*InfluxHistoryResult, error) {
	return influxHistoryClient.QueryVersioned(statement, influxHistoryClient.Database, "")
}

// QueryVersioned 以版本覆盖执行查询；database/queryType 为空时回退到客户端默认值
func (influxHistoryClient *InfluxHistoryClient) QueryVersioned(statement string, database, queryType string) (*InfluxHistoryResult, error) {
	if database == "" {
		database = influxHistoryClient.Database
	}
	if queryType == "" {
		queryType = "flux"
	}
	if strings.TrimSpace(statement) == "" {
		return nil, errors.New("common: empty influx query statement")
	}
	endpoint := strings.TrimSuffix(strings.TrimSpace(influxHistoryClient.Endpoint), "/")
	if endpoint == "" {
		return nil, errors.New("common: influx endpoint not configured")
	}
	target, err := url.Parse(endpoint + "/api/v2/query")
	if err != nil {
		return nil, err
	}
	queryParams := target.Query()
	queryParams.Set("org", influxHistoryClient.Org)
	queryParams.Set("db", database)
	queryParams.Set("epoch", "ns")
	target.RawQuery = queryParams.Encode()

	req, err := http.NewRequest(http.MethodPost, target.String(), strings.NewReader(statement))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "text/csv")
	if influxHistoryClient.Token != "" {
		req.Header.Set("Authorization", "Token "+influxHistoryClient.Token)
	}

	client := influxHistoryClient.Client
	if client == nil {
		client = http.DefaultClient
	}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("influx query failed (%s): %s", queryType, strings.TrimSpace(string(body)))
	}

	versionedRecords, err := csv.NewReader(bytes.NewReader(body)).ReadAll()
	if err != nil {
		return nil, err
	}
	if len(versionedRecords) == 0 {
		return &InfluxHistoryResult{pos: -1}, nil
	}
	return &InfluxHistoryResult{columns: versionedRecords[0], historyRows: versionedRecords[1:], pos: -1}, nil
}

// Err 返回查询终态错误（无错误时为 nil）
func (influxHistoryResult *InfluxHistoryResult) Err() error {
	if influxHistoryResult == nil {
		return nil
	}
	return influxHistoryResult.err
}

// Next 推进游标到下一行，结果耗尽时返回 false
func (influxHistoryResult *InfluxHistoryResult) Next() bool {
	if influxHistoryResult == nil {
		return false
	}
	influxHistoryResult.pos++
	return influxHistoryResult.pos < len(influxHistoryResult.historyRows)
}

// Record 返回当前游标行的列名到值的映射
func (influxHistoryResult *InfluxHistoryResult) Record() map[string]string {
	if influxHistoryResult == nil || influxHistoryResult.pos < 0 || influxHistoryResult.pos >= len(influxHistoryResult.historyRows) {
		return nil
	}
	historyRow := influxHistoryResult.historyRows[influxHistoryResult.pos]
	historyRecord := make(map[string]string, len(influxHistoryResult.columns))
	for i, column := range influxHistoryResult.columns {
		if i < len(historyRow) {
			historyRecord[column] = historyRow[i]
		}
	}
	return historyRecord
}

// WritePoint 以 line protocol 形式向配置的数据库写入单个数据点
func (influxHistoryClient *InfluxHistoryClient) WritePoint(measurement string, tags, fields map[string]string, ts time.Time) error {
	if strings.TrimSpace(measurement) == "" {
		return errors.New("common: influx write requires measurement")
	}
	if len(fields) == 0 {
		return errors.New("common: influx write requires at least one field")
	}
	endpoint := strings.TrimSuffix(strings.TrimSpace(influxHistoryClient.Endpoint), "/")
	if endpoint == "" {
		return errors.New("common: influx endpoint not configured")
	}
	if influxHistoryClient.api != nil {
		pt := influxdb2.NewPoint(measurement, tags, mapToAny(fields), ts)
		if err := influxHistoryClient.api.WritePoint(context.Background(), pt); err == nil {
			return nil
		}
	}

	escape := strings.NewReplacer(`\`, `\\`, ",", `\,`, " ", `\ `, "=", `\=`)
	var builder strings.Builder
	builder.WriteString(escape.Replace(measurement))

	tagKeys := make([]string, 0, len(tags))
	for pointKey := range tags {
		if strings.TrimSpace(pointKey) != "" {
			tagKeys = append(tagKeys, pointKey)
		}
	}
	sort.Strings(tagKeys)
	for _, pointValue := range tagKeys {
		builder.WriteByte(',')
		builder.WriteString(escape.Replace(pointValue))
		builder.WriteByte('=')
		builder.WriteString(escape.Replace(tags[pointValue]))
	}

	fieldKeys := make([]string, 0, len(fields))
	for currentPointKey := range fields {
		fieldKeys = append(fieldKeys, currentPointKey)
	}
	sort.Strings(fieldKeys)
	for i, currentPointValue := range fieldKeys {
		if i > 0 {
			builder.WriteByte(',')
		}
		builder.WriteString(escape.Replace(currentPointValue))
		builder.WriteByte('=')
		builder.WriteString(fields[currentPointValue])
	}
	if !ts.IsZero() {
		builder.WriteByte(' ')
		builder.WriteString(fmt.Sprintf("%d", ts.UnixNano()))
	}

	target, err := url.Parse(endpoint + "/api/v2/write")
	if err != nil {
		return err
	}
	pointParams := target.Query()
	pointParams.Set("org", influxHistoryClient.Org)
	pointParams.Set("db", influxHistoryClient.Database)
	precision := strings.TrimSpace(influxHistoryClient.Precision)
	if precision == "" {
		precision = "ns"
	}
	pointParams.Set("precision", precision)
	target.RawQuery = pointParams.Encode()

	req, err := http.NewRequest(http.MethodPost, target.String(), strings.NewReader(builder.String()))
	if err != nil {
		return err
	}
	if influxHistoryClient.Token != "" {
		req.Header.Set("Authorization", "Token "+influxHistoryClient.Token)
	}

	client := influxHistoryClient.Client
	if client == nil {
		client = http.DefaultClient
	}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return err
	}
	if resp.StatusCode != http.StatusNoContent && resp.StatusCode != http.StatusOK {
		return fmt.Errorf("influx write failed: %s: %s", resp.Status, strings.TrimSpace(string(body)))
	}
	return nil
}
