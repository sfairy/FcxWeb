// Package common —— ISMServer 逆向还原（influx_history.go）。
package common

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

	"ISMServer/config"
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
	columns []string
	rows    [][]string
	pos     int
	err     error
}

// NewInfluxHistoryClient 按配置构造 InfluxDB v2 客户端（配置为空时用零值客户端）
func NewInfluxHistoryClient(cfg config.InfluxdbConfig) *InfluxHistoryClient {
	c := &InfluxHistoryClient{
		Endpoint:  cfg.Url,
		Org:       cfg.Org,
		Token:     cfg.Token,
		Database:  cfg.Bucket,
		Precision: "ns",
		Client:    &http.Client{Timeout: 10 * time.Second},
	}
	if strings.TrimSpace(cfg.Url) != "" {
		cli := influxdb2.NewClient(cfg.Url, cfg.Token)
		c.api = cli.WriteAPIBlocking(cfg.Org, cfg.Bucket)
	}
	return c
}

// mapToAny 将字符串字段转为 Influx 点字段值（数值优先解析）。
func mapToAny(in map[string]string) map[string]interface{} {
	out := make(map[string]interface{}, len(in))
	for k, v := range in {
		if f, err := strconv.ParseFloat(strings.TrimSpace(v), 64); err == nil {
			out[k] = f
		} else if b, err := strconv.ParseBool(strings.TrimSpace(v)); err == nil {
			out[k] = b
		} else {
			out[k] = v
		}
	}
	return out
}

// Close 释放客户端资源（当前无长连接池，空实现）
func (c *InfluxHistoryClient) Close() error { return nil }

// Close 释放结果集资源（当前无底层流，空实现）
func (r *InfluxHistoryResult) Close() error { return nil }

// Query 在默认数据库上执行 InfluxQL/Flux 查询，返回可逐行迭代的结果集
func (c *InfluxHistoryClient) Query(statement string) (*InfluxHistoryResult, error) {
	return c.QueryVersioned(statement, c.Database, "")
}

// QueryVersioned 以版本覆盖执行查询；database/queryType 为空时回退到客户端默认值
func (c *InfluxHistoryClient) QueryVersioned(statement string, database, queryType string) (*InfluxHistoryResult, error) {
	if database == "" {
		database = c.Database
	}
	if queryType == "" {
		queryType = "flux"
	}
	if strings.TrimSpace(statement) == "" {
		return nil, errors.New("common: empty influx query statement")
	}
	endpoint := strings.TrimSuffix(strings.TrimSpace(c.Endpoint), "/")
	if endpoint == "" {
		return nil, errors.New("common: influx endpoint not configured")
	}
	target, err := url.Parse(endpoint + "/api/v2/query")
	if err != nil {
		return nil, err
	}
	params := target.Query()
	params.Set("org", c.Org)
	params.Set("db", database)
	params.Set("epoch", "ns")
	target.RawQuery = params.Encode()

	req, err := http.NewRequest(http.MethodPost, target.String(), strings.NewReader(statement))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "text/csv")
	if c.Token != "" {
		req.Header.Set("Authorization", "Token "+c.Token)
	}

	client := c.Client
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

	records, err := csv.NewReader(bytes.NewReader(body)).ReadAll()
	if err != nil {
		return nil, err
	}
	if len(records) == 0 {
		return &InfluxHistoryResult{pos: -1}, nil
	}
	return &InfluxHistoryResult{columns: records[0], rows: records[1:], pos: -1}, nil
}

// Err 返回查询终态错误（无错误时为 nil）
func (r *InfluxHistoryResult) Err() error {
	if r == nil {
		return nil
	}
	return r.err
}

// Next 推进游标到下一行，结果耗尽时返回 false
func (r *InfluxHistoryResult) Next() bool {
	if r == nil {
		return false
	}
	r.pos++
	return r.pos < len(r.rows)
}

// Record 返回当前游标行的列名到值的映射
func (r *InfluxHistoryResult) Record() map[string]string {
	if r == nil || r.pos < 0 || r.pos >= len(r.rows) {
		return nil
	}
	row := r.rows[r.pos]
	record := make(map[string]string, len(r.columns))
	for i, column := range r.columns {
		if i < len(row) {
			record[column] = row[i]
		}
	}
	return record
}

// WritePoint 以 line protocol 形式向配置的数据库写入单个数据点
func (c *InfluxHistoryClient) WritePoint(measurement string, tags, fields map[string]string, ts time.Time) error {
	if strings.TrimSpace(measurement) == "" {
		return errors.New("common: influx write requires measurement")
	}
	if len(fields) == 0 {
		return errors.New("common: influx write requires at least one field")
	}
	endpoint := strings.TrimSuffix(strings.TrimSpace(c.Endpoint), "/")
	if endpoint == "" {
		return errors.New("common: influx endpoint not configured")
	}
	if c.api != nil {
		pt := influxdb2.NewPoint(measurement, tags, mapToAny(fields), ts)
		if err := c.api.WritePoint(context.Background(), pt); err == nil {
			return nil
		}
	}

	escape := strings.NewReplacer(`\`, `\\`, ",", `\,`, " ", `\ `, "=", `\=`)
	var b strings.Builder
	b.WriteString(escape.Replace(measurement))

	tagKeys := make([]string, 0, len(tags))
	for k := range tags {
		if strings.TrimSpace(k) != "" {
			tagKeys = append(tagKeys, k)
		}
	}
	sort.Strings(tagKeys)
	for _, k := range tagKeys {
		b.WriteByte(',')
		b.WriteString(escape.Replace(k))
		b.WriteByte('=')
		b.WriteString(escape.Replace(tags[k]))
	}

	fieldKeys := make([]string, 0, len(fields))
	for k := range fields {
		fieldKeys = append(fieldKeys, k)
	}
	sort.Strings(fieldKeys)
	for i, k := range fieldKeys {
		if i > 0 {
			b.WriteByte(',')
		}
		b.WriteString(escape.Replace(k))
		b.WriteByte('=')
		b.WriteString(fields[k])
	}
	if !ts.IsZero() {
		b.WriteByte(' ')
		b.WriteString(fmt.Sprintf("%d", ts.UnixNano()))
	}

	target, err := url.Parse(endpoint + "/api/v2/write")
	if err != nil {
		return err
	}
	params := target.Query()
	params.Set("org", c.Org)
	params.Set("db", c.Database)
	precision := strings.TrimSpace(c.Precision)
	if precision == "" {
		precision = "ns"
	}
	params.Set("precision", precision)
	target.RawQuery = params.Encode()

	req, err := http.NewRequest(http.MethodPost, target.String(), strings.NewReader(b.String()))
	if err != nil {
		return err
	}
	if c.Token != "" {
		req.Header.Set("Authorization", "Token "+c.Token)
	}

	client := c.Client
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
