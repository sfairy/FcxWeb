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
	tablesRows, err := RunSQL(tablesQuery(driver), nil)
	if err != nil {
		return nil, err
	}
	out := make([]string, 0, len(tablesRows))
	seen := map[string]bool{}
	for _, tablesRow := range tablesRows {
		tablesName := firstRowValue(tablesRow)
		if tablesName != "" && !seen[tablesName] {
			seen[tablesName] = true
			out = append(out, tablesName)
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
	columnsRows, err := RunSQL(columnsQuery(driver, table), nil)
	if err != nil {
		return nil, err
	}
	out := make([]string, 0, len(columnsRows))
	seen := map[string]bool{}
	for _, columnsRow := range columnsRows {
		columnsName := firstRowValue(columnsRow)
		if columnsName != "" && !seen[columnsName] {
			seen[columnsName] = true
			out = append(out, columnsName)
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
	queryRows, err := RunSQL(query, nil)
	if err != nil {
		return nil, err
	}
	out := make([]string, 0, len(queryRows))
	seen := map[string]bool{}
	for _, databaseRow := range queryRows {
		textValue := stringValue(databaseRow[field])
		if textValue == "" {
			for _, itemValue := range databaseRow {
				textValue = stringValue(itemValue)
				break
			}
		}
		if textValue != "" && !seen[textValue] {
			seen[textValue] = true
			out = append(out, textValue)
		}
	}
	return out, nil
}

func firstRowValue(databaseRow map[string]any) string {
	if len(databaseRow) == 1 {
		for _, firstValue := range databaseRow {
			return strings.TrimSpace(stringValue(firstValue))
		}
	}
	for _, firstKey := range []string{"name", "TABLE_NAME", "COLUMN_NAME", "field", "fieldKey"} {
		if currentFirstValue, ok := databaseRow[firstKey]; ok {
			return strings.TrimSpace(stringValue(currentFirstValue))
		}
	}
	for _, previousFirstValue := range databaseRow {
		return strings.TrimSpace(stringValue(previousFirstValue))
	}
	return ""
}
