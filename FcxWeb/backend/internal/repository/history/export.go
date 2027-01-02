package history

import (
	"encoding/csv"
	"errors"
	"io"
	"strings"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/utils/randutil"
)

// ==================== CSV 导出 ====================

// writeHandExportCSV 把导出模型写成 CSV（encoding/csv，UTF-8 BOM 便于 Excel 打开）
func writeHandExportCSV(writer io.Writer, handExportModel *HandExportRecord) error {
	cw := csv.NewWriter(writer)
	if _, err := writer.Write([]byte{0xEF, 0xBB, 0xBF}); err != nil {
		return err
	}
	if len(handExportModel.Columns) > 0 {
		if err := cw.Write(handExportModel.Columns); err != nil {
			return err
		}
	}
	for _, csvRow := range handExportModel.Rows {
		if err := cw.Write(csvRow); err != nil {
			return err
		}
	}
	cw.Flush()
	return cw.Error()
}

// handExportModelOf 把历史行转成导出模型（列：时间/设备/数据/值/单位）
func handExportModelOf(queryRows []HistoryRow, layout string) *HandExportRecord {
	handExportModel := &HandExportRecord{Columns: []string{"时间", "设备", "数据", "值", "单位"}}
	if layout == "raw" {
		handExportModel.Columns = nil
	}
	for _, modelValue := range queryRows {
		rawFieldValue := modelValue.Value
		if currentModelValue, ok := parseHistoryValue(rawFieldValue); ok {
			rawFieldValue = formatDifferenceValue(currentModelValue)
		}
		handExportModel.Rows = append(handExportModel.Rows, []string{
			modelValue.Timestamp.In(historyLoc).Format("2006-01-02 15:04:05"),
			modelValue.DeviceName, modelValue.DataName, rawFieldValue, modelValue.Unit,
		})
	}
	return handExportModel
}

// HandTsExportModel 内置 TS 导出为 CSV
func HandTsExportModel(queryRows []HistoryRow) ([]byte, error) {
	var payloadBytes strings.Builder
	if err := writeHandExportCSV(&payloadBytes, handExportModelOf(queryRows, "")); err != nil {
		return nil, err
	}
	return []byte(payloadBytes.String()), nil
}

// HandInfluxdbExportModel InfluxDB 导出为 CSV
func HandInfluxdbExportModel(queryRows []HistoryRow) ([]byte, error) {
	return HandTsExportModel(queryRows)
}

// HandClickHouseExportModel ClickHouse 导出为 CSV
func HandClickHouseExportModel(queryRows []HistoryRow) ([]byte, error) {
	return HandTsExportModel(queryRows)
}

// HandExportModelBySource 按数据源路由导出（dataSource 决定后端）
func HandExportModelBySource(currentHistoryQuery *historyQuery) ([]byte, error) {
	sourceRows, err := historyRowsOf(historyStoreOrDefault(currentHistoryQuery.DataSource), currentHistoryQuery)
	if err != nil {
		return nil, err
	}
	return HandTsExportModel(sourceRows)
}

// SQLHandExportModel SQL 报表模板查询结果导出为 CSV
func SQLHandExportModel(sqlScript string, parameters []string) ([]byte, error) {
	stmt := strings.TrimSpace(sqlScript)
	if stmt == "" {
		return nil, errors.New("models: SQL 报表脚本为空")
	}
	db, err := historyDB()
	if err != nil {
		return nil, err
	}
	args := make([]interface{}, 0, len(parameters))
	for _, modelValue := range parameters {
		args = append(args, modelValue)
	}
	tx := db.Raw(stmt, args...)
	if tx.Error != nil {
		return nil, tx.Error
	}
	var modelRows []map[string]string
	if err := tx.Scan(&modelRows).Error; err != nil {
		return nil, err
	}
	handExportModel := &HandExportRecord{}
	for _, currentModelValue := range modelRows {
		cols := make([]string, 0, len(currentModelValue))
		vals := make([]string, 0, len(currentModelValue))
		for modelKey, previousModelValue := range currentModelValue {
			cols = append(cols, modelKey)
			vals = append(vals, previousModelValue)
		}
		if len(handExportModel.Columns) == 0 {
			handExportModel.Columns = cols
			continue
		}
		handExportModel.Rows = append(handExportModel.Rows, vals)
	}
	return HandTsExportModel(convertExportMaps(handExportModel))
}

// convertExportMaps 把带表头的导出模型摊平为行
func convertExportMaps(handExportModel *HandExportRecord) []HistoryRow {
	mapsRows := make([]HistoryRow, 0, len(handExportModel.Rows))
	for _, mapsValue := range handExportModel.Rows {
		if len(mapsValue) == 0 {
			continue
		}
		mapsRows = append(mapsRows, HistoryRow{
			DataName:  strings.Join(mapsValue, "\t"),
			Timestamp: time.Time{},
			Value:     mapsValue[0],
		})
	}
	return mapsRows
}

// CreateAndViewModel 创建/预览 SQL 报表模板：落库模板并可预览前 N 行
func CreateAndViewModel(sQLCreateAndViewModel *SQLCreateAndViewRequest) (*models.SqlReportTemplete, []HistoryRow, error) {
	if sQLCreateAndViewModel == nil {
		return nil, nil, errors.New("models: 参数为空")
	}
	db, err := historyDB()
	if err != nil {
		return nil, nil, err
	}
	sqlReportTemplete := &models.SqlReportTemplete{
		Uuid:         sQLCreateAndViewModel.Uuid,
		Name:         sQLCreateAndViewModel.Name,
		ProjectUuid:  sQLCreateAndViewModel.ProjectUuid,
		SqlScript:    sQLCreateAndViewModel.SqlScript,
		TempletePath: sQLCreateAndViewModel.TempletePath,
	}
	if sqlReportTemplete.Uuid == "" {
		sqlReportTemplete.Uuid = randutil.RandString(16)
	}
	if err := db.Save(sqlReportTemplete).Error; err != nil {
		return nil, nil, err
	}
	if !sQLCreateAndViewModel.Preview || strings.TrimSpace(sQLCreateAndViewModel.SqlScript) == "" {
		return sqlReportTemplete, nil, nil
	}
	modelRows, err := SQLHandExportModel(sQLCreateAndViewModel.SqlScript, sQLCreateAndViewModel.Parameters)
	if err != nil {
		return sqlReportTemplete, nil, err
	}
	return sqlReportTemplete, previewExportRows(modelRows), nil
}

// previewExportRows 把导出的 CSV 字节解析回预览行（跳表头，最多 500 行）
func previewExportRows(payloadBytes []byte) []HistoryRow {
	exportRows := make([]HistoryRow, 0, 32)
	exportValue := csv.NewReader(strings.NewReader(strings.TrimPrefix(string(payloadBytes), "\ufeff")))
	exportValue.FieldsPerRecord = -1
	exportRecords, err := exportValue.ReadAll()
	if err != nil || len(exportRecords) <= 1 {
		return exportRows
	}
	for i, rec := range exportRecords[1:] {
		if i >= 500 {
			break
		}
		exportRow := HistoryRow{Value: strings.Join(rec, "\t")}
		if len(rec) >= 1 {
			if ts, err := time.ParseInLocation("2006-01-02 15:04:05", rec[0], historyLoc); err == nil {
				exportRow.Timestamp = ts
			}
		}
		if len(rec) >= 2 {
			exportRow.DeviceName = rec[1]
		}
		if len(rec) >= 3 {
			exportRow.DataName = rec[2]
		}
		exportRows = append(exportRows, exportRow)
	}
	return exportRows
}
