// Package external —— 外部数据源元数据枚举与 Flux 查询辅助补齐。
package external

import (
	"fmt"
	"strings"
)

// SupportedDrivers 返回支持的外部数据源驱动清单。
func SupportedDrivers() []string {
	return driversSupported()
}

// RunFlux 执行 InfluxDB 2.x Flux 只读查询。
func RunFlux(client any, flux string) ([][]any, error) {
	if strings.TrimSpace(flux) == "" {
		return nil, fmt.Errorf("datasource: flux 必填")
	}
	if err := ValidateReadOnlySQL(flux); err != nil {
		return nil, err
	}
	return queryInflux3(client, flux)
}

// ListTables 枚举外部数据源表/测量清单。
func ListTables(client any, driver string) ([]string, error) {
	driver = strings.ToLower(strings.TrimSpace(driver))
	if driver == DriverInfluxDB || client != nil {
		if names, err := listInfluxMeasurements(client); err == nil {
			return names, nil
		} else if driver == DriverInfluxDB {
			return nil, err
		}
	}
	rows, err := RunSQL(tablesQuery(driver), nil)
	if err != nil {
		return nil, err
	}
	out := make([]string, 0, len(rows))
	seen := map[string]bool{}
	for _, row := range rows {
		name := firstRowValue(row)
		if name != "" && !seen[name] {
			seen[name] = true
			out = append(out, name)
		}
	}
	return out, nil
}

// ListColumns 枚举指定表/measurement 的列/field 清单。
func ListColumns(client any, driver, table string) ([]string, error) {
	driver = strings.ToLower(strings.TrimSpace(driver))
	if strings.TrimSpace(table) == "" {
		return nil, fmt.Errorf("datasource: 表名必填")
	}
	if driver == DriverInfluxDB || client != nil {
		if names, err := listInfluxColumns(client, table); err == nil {
			return names, nil
		} else if driver == DriverInfluxDB {
			return nil, err
		}
	}
	rows, err := RunSQL(columnsQuery(driver, table), nil)
	if err != nil {
		return nil, err
	}
	out := make([]string, 0, len(rows))
	seen := map[string]bool{}
	for _, row := range rows {
		name := firstRowValue(row)
		if name != "" && !seen[name] {
			seen[name] = true
			out = append(out, name)
		}
	}
	return out, nil
}

// ListValues 枚举指定表/measurement 字段的去重值。
func ListValues(client any, driver, table, field string) ([]string, error) {
	driver = strings.ToLower(strings.TrimSpace(driver))
	if strings.TrimSpace(table) == "" || strings.TrimSpace(field) == "" {
		return nil, fmt.Errorf("datasource: 表名与字段名必填")
	}
	if driver == DriverInfluxDB || client != nil {
		if names, err := listInfluxValues(client, table, field); err == nil {
			return names, nil
		} else if driver == DriverInfluxDB {
			return nil, err
		}
	}
	query := fmt.Sprintf("SELECT DISTINCT %s FROM %s LIMIT 1000", quoteIdentifier(field), quoteIdentifier(table))
	rows, err := RunSQL(query, nil)
	if err != nil {
		return nil, err
	}
	out := make([]string, 0, len(rows))
	seen := map[string]bool{}
	for _, row := range rows {
		value := stringValue(row[field])
		if value == "" {
			for _, itemValue := range row {
				value = stringValue(itemValue)
				break
			}
		}
		if value != "" && !seen[value] {
			seen[value] = true
			out = append(out, value)
		}
	}
	return out, nil
}

func firstRowValue(row map[string]any) string {
	if len(row) == 1 {
		for _, value := range row {
			return strings.TrimSpace(stringValue(value))
		}
	}
	for _, key := range []string{"name", "TABLE_NAME", "COLUMN_NAME", "field", "fieldKey"} {
		if value, ok := row[key]; ok {
			return strings.TrimSpace(stringValue(value))
		}
	}
	for _, value := range row {
		return strings.TrimSpace(stringValue(value))
	}
	return ""
}
