// Package projectpackage 实现项目包导出/导入：固定表白名单、列白名单、UUID 重映射、
// 全量事务导入、受控资产恢复与大小/路径校验。
package projectpackage

import (
	"archive/zip"
	"bytes"
	"crypto/rand"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/safepath"
	"gorm.io/gorm"
)

const (
	// MaxZipBytes 上传项目包最大压缩字节数。
	MaxZipBytes = 64 << 20
	// MaxUncompressedBytes 解压后总大小上限。
	MaxUncompressedBytes = 128 << 20
	// MaxFiles zip 条目上限。
	MaxFiles = 512
	// MaxJSONBytes 单表 JSON 大小上限。
	MaxJSONBytes = 8 << 20
	// MaxAssetBytes 单个资产大小上限。
	MaxAssetBytes = 16 << 20
)

// projectTableWhitelist 固定允许导出/导入的项目域表白名单（排除用户/权限/运行态历史缓存表）。
var projectTableWhitelist = map[string]bool{
	"project_menu_config": true, "project_video_list": true, "monitor_list": true,
	"devices_model": true, "devices_support_list": true,
	"bacnet_devices_data_model": true, "cjt188_devices_data_model": true, "comli_devices_data_model": true,
	"dlt645_devices_data_model": true, "dnp3_devices_data_model": true, "ethernetip_devices_data_model": true,
	"fins_devices_data_model": true, "hj212_devices_data_model": true, "iec104_devices_data_model": true,
	"iec104_data_push_model": true, "iec61850_devices_data_model": true, "modbus_devices_data_model": true,
	"modbus_devices_register_group": true, "modbus_tcp_data_push_model": true, "mqtt_devices_data_model": true,
	"opcua_devices_data_model": true, "rest_ful_data_model": true, "sim_s7_data_model": true,
	"sl651_devices_data_model": true, "snmp_devices_data_model": true, "virtual_device_data_model": true,
	"system_data_model": true, "system_data_templete": true, "system_data_interface": true,
	"custom_data": true, "static_data": true, "out_connect_list": true,
	"alarm_trigger": true, "alarm_notice": true,
	"report_query_scheme": true, "report_templete": true, "sql_report_templete": true,
	"task_plan_list": true, "fcxweb_script": true, "flow_definition": true,
	"display_models": true, "display_model_layer": true, "display_models_user_list": true,
	"maintenance_plan": true, "maintenance_work_order": true, "maintenance_repair_request": true,
	"maintenance_device_archive": true, "maintenance_dispatch_record": true, "maintenance_work_order_alarm": true,
	"data_recipe": true, "data_recipe_version": true, "data_recipe_schedule": true,
	"data_recipe_runtime": true, "data_recipe_approval": true,
	"custom_report_template": true, "custom_report_template_version": true, "custom_report_data_source": true,
	"custom_report_event": true, "custom_report_group": true, "custom_report_retention": true,
	"system_imge": true, "system_journal": true,
	"gb28181_channel_analysis": true, "gb28181_position": true, "gb28181_ptz_position": true,
}

// sensitiveColumns 永不导出/导入的列（防止凭据/密钥泄露）。
var sensitiveColumns = map[string]bool{
	"password": true, "token_hash": true, "access_token": true, "secret": true,
	"auth_secret_key": true, "auth_secret_content": true, "device_cert_fingerprint": true,
	"device_cert_serial": true,
}

// EntryTables 解析出的表数据。
type EntryTables struct {
	Table string
	Rows  []map[string]interface{}
}

// ExportResult 导出结果。
type ExportResult struct {
	Zip     []byte
	Files   []string
	Tables  map[string]int
	Project string
}

// ImportResult 导入结果。
type ImportResult struct {
	ProjectUUID string      `json:"projectUuid"`
	Imported    int         `json:"imported"`
	Tables      map[string]int `json:"tables"`
	Assets      int         `json:"assets"`
	Warnings    []string    `json:"warnings"`
}

// AssetRoot 返回项目资产静态根目录。
func AssetRoot() string {
	if dir := strings.TrimSpace(os.Getenv("FCXWEB_STATIC_DIR")); dir != "" {
		return dir
	}
	for _, candidate := range []string{"static", "../frontend/public/static"} {
		if info, err := os.Stat(candidate); err == nil && info.IsDir() {
			abs, _ := filepath.Abs(candidate)
			return abs
		}
	}
	abs, _ := filepath.Abs("static")
	return abs
}

func newUUID() string {
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		return fmt.Sprintf("%x", buf)
	}
	buf[6] = (buf[6] & 0x0f) | 0x40
	buf[8] = (buf[8] & 0x3f) | 0x80
	h := hex.EncodeToString(buf)
	return h[0:8] + "-" + h[8:12] + "-" + h[12:16] + "-" + h[16:20] + "-" + h[20:]
}

func tableColumns(db *gorm.DB, table string) ([]string, error) {
	var names []string
	if err := db.Raw("SELECT name FROM pragma_table_info(?)", table).Scan(&names).Error; err != nil {
		return nil, err
	}
	if len(names) == 0 {
		return nil, fmt.Errorf("数据表 %s 不存在", table)
	}
	return names, nil
}

func tableExists(db *gorm.DB, table string) bool {
	cols, err := tableColumns(db, table)
	return err == nil && len(cols) > 0
}

func normalizeValue(v interface{}) interface{} {
	switch t := v.(type) {
	case nil:
		return nil
	case []byte:
		return string(t)
	case string, int64, int, float64, bool:
		return t
	default:
		b, err := json.Marshal(t)
		if err != nil {
			return fmt.Sprint(t)
		}
		return string(b)
	}
}

func queryRows(db *gorm.DB, table, projectUUID string) ([]map[string]interface{}, error) {
	cols, err := tableColumns(db, table)
	if err != nil {
		return nil, err
	}
	hasDeleted := false
	hasProject := false
	for _, c := range cols {
		if c == "deleted_at" {
			hasDeleted = true
		}
		if c == "project_uuid" {
			hasProject = true
		}
	}
	query := "SELECT * FROM \"" + strings.ReplaceAll(table, "\"", "") + "\" WHERE "
	args := []interface{}{}
	if table == "project_lists" {
		query += "uuid = ?"
		args = append(args, projectUUID)
	} else if hasProject {
		query += "project_uuid = ?"
		args = append(args, projectUUID)
	} else {
		return nil, nil
	}
	if hasDeleted {
		query += " AND deleted_at IS NULL"
	}
	query += " ORDER BY rowid ASC"
	sqlRows, err := db.Raw(query, args...).Rows()
	if err != nil {
		return nil, err
	}
	defer sqlRows.Close()
	colNames, err := sqlRows.Columns()
	if err != nil {
		return nil, err
	}
	out := make([]map[string]interface{}, 0)
	for sqlRows.Next() {
		vals := make([]interface{}, len(colNames))
		ptrs := make([]interface{}, len(colNames))
		for i := range vals {
			ptrs[i] = &vals[i]
		}
		if err := sqlRows.Scan(ptrs...); err != nil {
			return nil, err
		}
		row := make(map[string]interface{}, len(colNames))
		for i, col := range colNames {
			if sensitiveColumns[strings.ToLower(col)] {
				continue
			}
			row[col] = normalizeValue(vals[i])
		}
		out = append(out, row)
	}
	return out, sqlRows.Err()
}

var staticAssetPattern = regexp.MustCompile(`/static/([A-Za-z0-9_./\p{Han}-]+)`)

// Export 导出指定项目为 zip 包。
func Export(projectUUID string) (*ExportResult, error) {
	projectUUID = strings.TrimSpace(projectUUID)
	if projectUUID == "" {
		return nil, errors.New("缺少项目标识")
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	projectRows, err := queryRows(db, "project_lists", projectUUID)
	if err != nil {
		return nil, err
	}
	if len(projectRows) == 0 {
		return nil, errors.New("项目不存在")
	}
	var buf bytes.Buffer
	zw := zip.NewWriter(&buf)
	tables := map[string]int{}
	assetPaths := map[string]bool{}
	allTableNames := []string{"project_lists"}
	for t := range projectTableWhitelist {
		allTableNames = append(allTableNames, t)
	}
	// 排序保证输出稳定
	sortStrings(allTableNames)
	for _, table := range allTableNames {
		if !tableExists(db, table) {
			continue
		}
		rows, err := queryRows(db, table, projectUUID)
		if err != nil {
			_ = zw.Close()
			return nil, fmt.Errorf("导出表 %s 失败: %w", table, err)
		}
		if len(rows) == 0 {
			continue
		}
		for _, row := range rows {
			for _, v := range row {
				text, ok := v.(string)
				if !ok {
					continue
				}
				for _, match := range staticAssetPattern.FindAllStringSubmatch(text, -1) {
					rel := strings.TrimSpace(match[1])
					if safepath.IsSafeRelative(rel) {
						assetPaths[rel] = true
					}
				}
			}
		}
		data, err := json.Marshal(rows)
		if err != nil {
			_ = zw.Close()
			return nil, err
		}
		w, err := zw.Create(table + ".json")
		if err != nil {
			_ = zw.Close()
			return nil, err
		}
		if _, err := w.Write(data); err != nil {
			_ = zw.Close()
			return nil, err
		}
		tables[table] = len(rows)
	}
	files := make([]string, 0, len(assetPaths))
	assetRoot := AssetRoot()
	for rel := range assetPaths {
		src, err := safepath.ResolveExisting(assetRoot, rel)
		if err != nil {
			continue
		}
		info, err := os.Stat(src)
		if err != nil || info.IsDir() || info.Size() > MaxAssetBytes {
			continue
		}
		content, err := os.ReadFile(src)
		if err != nil {
			continue
		}
		w, err := zw.Create("assets/" + rel)
		if err != nil {
			_ = zw.Close()
			return nil, err
		}
		if _, err := w.Write(content); err != nil {
			_ = zw.Close()
			return nil, err
		}
		files = append(files, rel)
	}
	if err := zw.Close(); err != nil {
		return nil, err
	}
	return &ExportResult{Zip: buf.Bytes(), Files: files, Tables: tables, Project: projectUUID}, nil
}

func sortStrings(values []string) {
	for i := 1; i < len(values); i++ {
		for j := i; j > 0 && values[j] < values[j-1]; j-- {
			values[j], values[j-1] = values[j-1], values[j]
		}
	}
}

type parsedPackage struct {
	project map[string]interface{}
	tables  map[string][]map[string]interface{}
	assets  map[string][]byte
}

func parsePackage(data []byte) (*parsedPackage, error) {
	if len(data) == 0 {
		return nil, errors.New("项目包为空")
	}
	if len(data) > MaxZipBytes {
		return nil, errors.New("项目包超过大小限制")
	}
	zr, err := zip.NewReader(bytes.NewReader(data), int64(len(data)))
	if err != nil {
		return nil, fmt.Errorf("项目包格式非法: %w", err)
	}
	if len(zr.File) > MaxFiles {
		return nil, errors.New("项目包文件数量超过限制")
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	out := &parsedPackage{tables: map[string][]map[string]interface{}{}, assets: map[string][]byte{}}
	var total int64
	for _, f := range zr.File {
		name := strings.TrimPrefix(filepath.ToSlash(f.Name), "./")
		if name == "" || strings.HasSuffix(name, "/") || f.FileInfo().IsDir() {
			continue
		}
		if strings.Contains(name, "..") || strings.HasPrefix(name, "/") || strings.Contains(name, "\\") {
			return nil, fmt.Errorf("项目包包含非法路径: %s", f.Name)
		}
		total += int64(f.UncompressedSize64)
		if total > MaxUncompressedBytes {
			return nil, errors.New("项目包解压大小超过限制")
		}
		if strings.HasPrefix(name, "assets/") {
			rel := strings.TrimPrefix(name, "assets/")
			if !safepath.IsSafeRelative(rel) {
				return nil, fmt.Errorf("资产路径非法: %s", name)
			}
			if f.UncompressedSize64 > MaxAssetBytes {
				return nil, fmt.Errorf("资产 %s 超过大小限制", rel)
			}
			rc, err := f.Open()
			if err != nil {
				return nil, err
			}
			content, err := io.ReadAll(io.LimitReader(rc, MaxAssetBytes+1))
			rc.Close()
			if err != nil {
				return nil, err
			}
			if len(content) > MaxAssetBytes {
				return nil, fmt.Errorf("资产 %s 超过大小限制", rel)
			}
			out.assets[rel] = content
			continue
		}
		if !strings.HasSuffix(name, ".json") {
			return nil, fmt.Errorf("项目包包含未知文件: %s", name)
		}
		table := strings.TrimSuffix(name, ".json")
		if table != "project_lists" && !projectTableWhitelist[table] {
			return nil, fmt.Errorf("项目包含未授权的数据表: %s", table)
		}
		if !tableExists(db, table) {
			return nil, fmt.Errorf("数据表不存在: %s", table)
		}
		cols, err := tableColumns(db, table)
		if err != nil {
			return nil, err
		}
		allowed := make(map[string]bool, len(cols))
		for _, c := range cols {
			allowed[c] = true
		}
		if f.UncompressedSize64 > MaxJSONBytes {
			return nil, fmt.Errorf("表 %s 数据超过大小限制", table)
		}
		rc, err := f.Open()
		if err != nil {
			return nil, err
		}
		raw, err := io.ReadAll(io.LimitReader(rc, MaxJSONBytes+1))
		rc.Close()
		if err != nil {
			return nil, err
		}
		if len(raw) > MaxJSONBytes {
			return nil, fmt.Errorf("表 %s 数据超过大小限制", table)
		}
		var rows []map[string]interface{}
		if err := json.Unmarshal(raw, &rows); err != nil {
			return nil, fmt.Errorf("表 %s JSON 格式非法: %w", table, err)
		}
		for _, row := range rows {
			if row == nil {
				return nil, fmt.Errorf("表 %s 包含空行", table)
			}
			for col := range row {
				if !allowed[col] {
					return nil, fmt.Errorf("表 %s 包含未授权列: %s", table, col)
				}
			}
		}
		if table == "project_lists" {
			if len(rows) > 0 {
				out.project = rows[0]
			}
			continue
		}
		out.tables[table] = rows
	}
	if out.project == nil {
		return nil, errors.New("项目包缺少项目信息")
	}
	return out, nil
}

// Import 校验并事务导入项目包，actor 为当前用户（写入 creator/creator_uuid）。
func Import(data []byte, actorName, actorUUID string) (*ImportResult, error) {
	pkg, err := parsePackage(data)
	if err != nil {
		return nil, err
	}
	db := models.EnsureDB()
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	newProjectUUID := newUUID()
	oldProjectUUID := fmt.Sprint(pkg.project["uuid"])
	name := strings.TrimSpace(fmt.Sprint(pkg.project["name"]))
	if name == "" || name == "<nil>" {
		name = "导入项目"
	}
	description := ""
	if v, ok := pkg.project["description"]; ok && v != nil {
		description = fmt.Sprint(v)
	}
	industry := 0
	if v, ok := pkg.project["industry"].(float64); ok {
		industry = int(v)
	}
	sourceUUID := ""
	if oldProjectUUID != "" && oldProjectUUID != "<nil>" {
		sourceUUID = "pkg:" + oldProjectUUID
	}
	// 收集所有旧 UUID → 新 UUID 映射（项目本身 + 各行 uuid 列）。
	uuidMap := map[string]string{oldProjectUUID: newProjectUUID}
	rowTables := make([]string, 0, len(pkg.tables))
	for table := range pkg.tables {
		rowTables = append(rowTables, table)
	}
	sortStrings(rowTables)
	for _, table := range rowTables {
		for _, row := range pkg.tables[table] {
			if uv, ok := row["uuid"].(string); ok && strings.TrimSpace(uv) != "" && uv != oldProjectUUID {
				if _, exists := uuidMap[uv]; !exists {
					uuidMap[uv] = newUUID()
				}
			}
		}
	}
	assetMap := map[string]string{}
	for rel := range pkg.assets {
		newStatic := "/static/project-assets/" + newProjectUUID + "/" + filepath.ToSlash(rel)
		assetMap["/static/"+filepath.ToSlash(rel)] = newStatic
	}
	rewriteValue := func(v interface{}) interface{} {
		text, ok := v.(string)
		if !ok {
			return v
		}
		if mapped, found := uuidMap[text]; found {
			return mapped
		}
		result := text
		for oldStatic, newStatic := range assetMap {
			if strings.Contains(result, oldStatic) {
				result = strings.ReplaceAll(result, oldStatic, newStatic)
			}
		}
		for oldUUID, newUUID := range uuidMap {
			if oldUUID != "" && strings.Contains(result, oldUUID) {
				result = strings.ReplaceAll(result, oldUUID, newUUID)
			}
		}
		return result
	}
	now := currentTimeString()
	result := &ImportResult{ProjectUUID: newProjectUUID, Tables: map[string]int{}, Warnings: make([]string, 0)}
	err = db.Transaction(func(tx *gorm.DB) error {
		projectRow := map[string]interface{}{
			"uuid": newProjectUUID, "name": name, "description": description,
			"industry": industry, "creator": actorName, "creator_uuid": actorUUID,
			"source_uuid": sourceUUID,
		}
		cols, err := tableColumns(db, "project_lists")
		if err != nil {
			return err
		}
		allowed := map[string]bool{}
		for _, c := range cols {
			allowed[c] = true
		}
		filtered := map[string]interface{}{}
		for k, v := range projectRow {
			if allowed[k] {
				filtered[k] = v
			}
		}
		if allowed["created_at"] {
			filtered["created_at"] = now
		}
		if allowed["updated_at"] {
			filtered["updated_at"] = now
		}
		if err := tx.Table("project_lists").Create(&filtered).Error; err != nil {
			return fmt.Errorf("创建项目失败: %w", err)
		}
		result.Imported++
		for _, table := range rowTables {
			cols, err := tableColumns(db, table)
			if err != nil {
				return err
			}
			allowedCols := map[string]bool{}
			hasProjectCol := false
			hasDeleted := false
			for _, c := range cols {
				allowedCols[c] = true
				if c == "project_uuid" {
					hasProjectCol = true
				}
				if c == "deleted_at" {
					hasDeleted = true
				}
			}
			for _, srcRow := range pkg.tables[table] {
				row := make(map[string]interface{}, len(srcRow))
				for k, v := range srcRow {
					if !allowedCols[k] || sensitiveColumns[strings.ToLower(k)] || k == "id" {
						continue
					}
					if k == "created_at" || k == "updated_at" {
						continue
					}
					if k == "deleted_at" {
						row[k] = nil
						continue
					}
					row[k] = rewriteValue(v)
				}
				if hasProjectCol {
					row["project_uuid"] = newProjectUUID
				}
				if allowedCols["uuid"] {
					if oldUUID, ok := srcRow["uuid"].(string); ok {
						if mapped, ok := uuidMap[oldUUID]; ok {
							row["uuid"] = mapped
						} else {
							row["uuid"] = newUUID()
						}
					} else if _, exists := row["uuid"]; !exists {
						row["uuid"] = newUUID()
					}
				}
				if hasDeleted {
					row["deleted_at"] = nil
				}
				if allowedCols["created_at"] {
					row["created_at"] = now
				}
				if allowedCols["updated_at"] {
					row["updated_at"] = now
				}
				if len(row) == 0 {
					continue
				}
				if err := tx.Table(table).Create(&row).Error; err != nil {
					return fmt.Errorf("导入表 %s 失败: %w", table, err)
				}
				result.Imported++
				result.Tables[table]++
			}
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	// 事务成功后恢复资产到新项目受控目录；路径均通过 safepath 校验。
	assetRoot := AssetRoot()
	for rel, content := range pkg.assets {
		dst, err := safepath.Resolve(assetRoot, filepath.ToSlash(filepath.Join("project-assets", newProjectUUID, rel)))
		if err != nil {
			result.Warnings = append(result.Warnings, "资产路径非法已跳过: "+rel)
			continue
		}
		if err := os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
			result.Warnings = append(result.Warnings, "资产目录创建失败: "+rel)
			continue
		}
		if err := os.WriteFile(dst, content, 0o644); err != nil {
			result.Warnings = append(result.Warnings, "资产写入失败: "+rel)
			continue
		}
		result.Assets++
	}
	return result, nil
}

func currentTimeString() string {
	return timeNow().Format("2006-01-02 15:04:05.999999999-07:00")
}
