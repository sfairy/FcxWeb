package models

import (
	"archive/zip"
	"bufio"
	"encoding/csv"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	"github.com/beego/beego/v2/core/logs"
)

// Writer 兼容日志输出适配器（实现 Printf，供旧代码注入日志组件）。
type Writer struct{}

// Printf 将格式化日志写入 beego 日志组件。
func (Writer) Printf(format string, args ...any) {
	logs.Info(fmt.Sprintf(format, args...))
}

// Decimal 将浮点数四舍五入到 2 位小数并返回解析后的数值。
func Decimal(numericValue float64) (float64, error) {
	return strconv.ParseFloat(fmt.Sprintf("%.2f", numericValue), 64)
}

// ZipFiles 将 files 中指定文件打包为 zipPath 的压缩包，
// 归档内路径通过 oldStr → newStr 做路径前缀替换，返回错误。
func ZipFiles(zipPath string, files []string, oldStr, newStr string) error {
	if strings.TrimSpace(zipPath) == "" {
		return errors.New("models: zip 输出路径为空")
	}
	output, err := os.OpenFile(zipPath, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o666)
	if err != nil {
		return err
	}
	defer output.Close()
	buffered := bufio.NewWriter(output)
	defer buffered.Flush()
	zipWriter := zip.NewWriter(buffered)
	defer zipWriter.Close()
	for _, filePath := range files {
		if strings.TrimSpace(filePath) == "" {
			continue
		}
		source, openErr := os.Open(filePath)
		if openErr != nil {
			return openErr
		}
		filesInfo, statErr := source.Stat()
		if statErr != nil {
			_ = source.Close()
			return statErr
		}
		header, headerErr := zip.FileInfoHeader(filesInfo)
		if headerErr != nil {
			_ = source.Close()
			return headerErr
		}
		header.Name = strings.Replace(filePath, oldStr, newStr, -1)
		header.Name = filepath.ToSlash(header.Name)
		header.Method = zip.Deflate
		target, createErr := zipWriter.CreateHeader(header)
		if createErr != nil {
			_ = source.Close()
			return createErr
		}
		if _, copyErr := io.Copy(target, source); copyErr != nil {
			_ = source.Close()
			return copyErr
		}
		_ = source.Close()
	}
	return nil
}

// HandExportModel 按报表模板 uuid 导出历史数据为 CSV 行并写出文件，
// 返回生成的文件路径（失败时返回错误）。
func HandExportModel(templateUUID string) (string, error) {
	db, err := historyDB()
	if err != nil {
		return "", err
	}
	var template ReportTemplete
	if err := db.Where("uuid = ?", templateUUID).First(&template).Error; err != nil {
		return "", err
	}
	modelRows, err := SQLHandExportModel(template.TempletePath, nil)
	if err != nil {
		return "", err
	}
	outputPath := filepath.Join("data", "report", fmt.Sprintf("%s_%d.csv", template.Uuid, template.ID))
	if err := os.MkdirAll(filepath.Dir(outputPath), 0o755); err != nil {
		return "", err
	}
	if err := os.WriteFile(outputPath, modelRows, 0o644); err != nil {
		return "", err
	}
	return outputPath, nil
}

// SQLCreateAndViewModel 按 SQL 报表模板 uuid 读取模板并预览查询结果行。
func SQLCreateAndViewModel(templateUUID string) (*SqlReportTemplete, []HistoryRow, error) {
	db, err := historyDB()
	if err != nil {
		return nil, nil, err
	}
	var template SqlReportTemplete
	if err := db.Where("uuid = ?", templateUUID).First(&template).Error; err != nil {
		return nil, nil, err
	}
	content, err := SQLHandExportModel(template.SqlScript, nil)
	if err != nil {
		return nil, nil, err
	}
	reader := csv.NewReader(strings.NewReader(string(content)))
	modelRecords, err := reader.ReadAll()
	if err != nil {
		return nil, nil, err
	}
	modelRows := make([]HistoryRow, 0, len(modelRecords))
	for modelIndex, modelRecord := range modelRecords {
		if modelIndex == 0 {
			continue
		}
		modelRow := HistoryRow{}
		if len(modelRecord) > 0 {
			modelRow.DeviceName = modelRecord[0]
		}
		if len(modelRecord) > 1 {
			modelRow.DataName = modelRecord[1]
		}
		if len(modelRecord) > 2 {
			modelRow.Value = modelRecord[2]
		} else if len(modelRecord) == 2 {
			modelRow.Value = modelRecord[1]
		}
		if len(modelRecord) > 3 {
			modelRow.Unit = modelRecord[3]
		}
		if len(modelRecord) > 4 {
			if parsed, parseErr := time.Parse("2006-01-02 15:04:05", modelRecord[4]); parseErr == nil {
				modelRow.Timestamp = parsed
			}
		}
		modelRows = append(modelRows, modelRow)
	}
	return &template, modelRows, nil
}
