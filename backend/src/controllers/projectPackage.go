// Package controllers —— ISMServer 逆向还原（projectPackage.go）。
// 项目包（project package）导出收集、导入改写与资产恢复辅助函数。
// 包格式：base64(JSON rows)，rows 为 {table, rows:[{col:val,...}]} 列表。
package controllers

import (
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"ISMServer/models"
)

// projectPackageRow 项目包中单表数据行
type projectPackageRow struct {
	Table string                   `json:"table"`
	Rows  []map[string]interface{} `json:"rows"`
}

// projectPackageDoc 项目包顶层文档
type projectPackageDoc struct {
	Version int                    `json:"version"`
	Project map[string]interface{} `json:"project"`
	Tables  []projectPackageRow    `json:"tables"`
	Assets  []string               `json:"assets"`
}

// projectPackageDir 项目包存放目录
const projectPackageDir = "data/project_packages"

// addProjectPackageWarning 向 warnings 切片追加一条告警（去空白）
func addProjectPackageWarning(warnings *[]string, format string, args ...interface{}) {
	msg := fmt.Sprintf(format, args...)
	msg = strings.TrimSpace(msg)
	if msg != "" {
		*warnings = append(*warnings, msg)
	}
}

// collectAssetPathsFromProjectPackageText 从项目包编码文本中收集引用的资产路径（assets/ 与 static/ 前缀）
func collectAssetPathsFromProjectPackageText(text string) []string {
	re := regexp.MustCompile(`(?:assets|static)/[A-Za-z0-9_./\u4e00-\u9fa5-]+`)
	hits := re.FindAllString(text, -1)
	return maintenanceUniqueStrings(hits)
}

// collectProjectPackage 收集项目导出数据：项目主记录 + 关联表行 + 资产路径清单
func collectProjectPackage(projectUuid string) (*projectPackageDoc, error) {
	if projectUuid == "" {
		return nil, errors.New("project_uuid 不能为空")
	}
	db := models.EnsureDB()
	var project models.ProjectLists
	if err := db.Where("uuid = ?", projectUuid).First(&project).Error; err != nil {
		return nil, fmt.Errorf("项目不存在: %w", err)
	}
	doc := &projectPackageDoc{
		Version: 1,
		Project: map[string]interface{}{
			"uuid": project.Uuid, "name": project.Name,
			"description": project.Description, "industry": project.Industry,
		},
	}
	// 随项目导出的业务表
	for _, table := range []string{
		"devices_model", "system_journal", "flow_definition", "task_plan_list",
		"report_templete", "sql_report_templete", "system_data_templete",
		"system_data_interface", "data_recipe", "data_recipe_version",
		"project_menu_config", "roles_list", "display_models", "display_model_layer",
		"maintenance_plan", "maintenance_work_order", "maintenance_repair_request",
	} {
		rows := loadProjectPackageRows(table, projectUuid)
		if len(rows) > 0 {
			doc.Tables = append(doc.Tables, projectPackageRow{Table: table, Rows: rows})
		}
	}
	doc.Assets = collectAssetPathsFromProjectPackageText("")
	return doc, nil
}

// loadProjectPackageRows 按项目 uuid 过滤加载单表数据行（无 project_uuid 列的表返回空）
func loadProjectPackageRows(table, projectUuid string) []map[string]interface{} {
	db := models.EnsureDB()
	// 仅导出含 project_uuid 列的表
	var colCount int64
	db.Raw("SELECT COUNT(*) FROM pragma_table_info(?) WHERE name = 'project_uuid'", table).Scan(&colCount)
	if colCount == 0 {
		return nil
	}
	rows, err := db.Raw("SELECT * FROM "+quoteSQLiteIdent(table)+" WHERE project_uuid = ? AND deleted_at IS NULL", projectUuid).Rows()
	if err != nil {
		return nil
	}
	defer rows.Close()
	cols, _ := rows.Columns()
	out := make([]map[string]interface{}, 0)
	for rows.Next() {
		vals := make([]interface{}, len(cols))
		ptrs := make([]interface{}, len(cols))
		for i := range vals {
			ptrs[i] = &vals[i]
		}
		if err := rows.Scan(ptrs...); err != nil {
			continue
		}
		row := make(map[string]interface{}, len(cols))
		for i, value := range cols {
			row[value] = dbValueToString(vals[i])
		}
		out = append(out, row)
	}
	return out
}

// quoteSQLiteIdent 包裹 SQLite 标识符防注入
func quoteSQLiteIdent(name string) string {
	return `"` + strings.ReplaceAll(name, `"`, ``) + `"`
}

// decodeProjectPackageText 解码项目包文本（base64(JSON) 或裸 JSON）为文档
func decodeProjectPackageText(text string) (*projectPackageDoc, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return nil, errors.New("项目包为空")
	}
	if raw, err := base64.StdEncoding.DecodeString(text); err == nil {
		text = string(raw)
	}
	var doc projectPackageDoc
	if err := json.Unmarshal([]byte(text), &doc); err != nil {
		return nil, fmt.Errorf("项目包解析失败: %w", err)
	}
	if doc.Version == 0 {
		doc.Version = 1
	}
	return &doc, nil
}

// ensureProjectPackageRoles 导入时确保角色存在：同名角色复用，否则创建
func ensureProjectPackageRoles(rows []map[string]interface{}, warnings *[]string) map[string]string {
	mapping := make(map[string]string)
	for _, row := range rows {
		roleName, _ := row["role_name"].(string)
		roleID, _ := row["role_id"].(string)
		if roleName == "" {
			continue
		}
		var existing models.RolesList
		err := models.EnsureDB().Where("role_name = ?", roleName).First(&existing).Error
		if err == nil {
			mapping[roleID] = existing.RoleId
			continue
		}
		newID := models.RandString(16)
		role := models.RolesList{
			RoleName: roleName, RoleId: newID,
			Permission: fmt.Sprint(row["permission"]), Description: fmt.Sprint(row["description"]),
		}
		if err := models.CreateSystemRole(&role); err != nil {
			addProjectPackageWarning(warnings, "角色 %s 导入失败: %v", roleName, err)
			continue
		}
		mapping[roleID] = newID
	}
	return mapping
}

// getProjectPackageImportSourceUuid 返回导入项目的 source_uuid（指向源项目包标识）
func getProjectPackageImportSourceUuid(sourceUuid string) string {
	if sourceUuid == "" {
		return ""
	}
	return "pkg:" + sourceUuid
}

// getProjectPackageSourceUuid 解析项目记录 source_uuid 中的源项目包标识（去掉 pkg: 前缀）
func getProjectPackageSourceUuid(sourceUuid string) string {
	return strings.TrimPrefix(sourceUuid, "pkg:")
}

// importProjectPackage 导入项目包：校验文档、重建项目、按表落库、恢复资产与角色
func importProjectPackage(doc *projectPackageDoc) (string, []string, error) {
	warnings := make([]string, 0)
	if doc == nil || len(doc.Project) == 0 {
		return "", warnings, errors.New("项目包缺少项目信息")
	}
	newUuid := models.RandString(16)
	name := fmt.Sprint(doc.Project["name"])
	if name == "" {
		name = "导入项目"
	}
	project := models.ProjectLists{
		Name: name, Description: fmt.Sprint(doc.Project["description"]),
		Uuid: newUuid, Creator: "import", CreatorUuid: "import",
		SourceUuid: getProjectPackageImportSourceUuid(getProjectPackageSourceUuid(fmt.Sprint(doc.Project["uuid"]))),
	}
	if ind, ok := doc.Project["industry"].(float64); ok {
		project.Industry = int(ind)
	}
	db := models.EnsureDB()
	if err := db.Create(&project).Error; err != nil {
		return "", warnings, fmt.Errorf("创建项目失败: %w", err)
	}
	// 角色先行（业务行引用角色 id）
	for _, value := range doc.Tables {
		if value.Table == "roles_list" {
			ensureProjectPackageRoles(value.Rows, &warnings)
		}
	}
	for _, value2 := range doc.Tables {
		if value2.Table == "roles_list" || value2.Table == "project_lists" {
			continue
		}
		imported := 0
		for _, src := range value2.Rows {
			for _, row := range rewriteProjectPackageForImport(src, newUuid) {
				if err := db.Table(value2.Table).Create(&row).Error; err != nil {
					addProjectPackageWarning(&warnings, "表 %s 行导入失败: %v", value2.Table, err)
					continue
				}
				imported++
			}
		}
		if imported == 0 && len(value2.Rows) > 0 {
			addProjectPackageWarning(&warnings, "表 %s 无成功导入行", value2.Table)
		}
	}
	restoreProjectPackageAssets(doc)
	return newUuid, warnings, nil
}

// importProjectPackageGlobalUsers 导入全局用户：同名跳过，冲突时追加告警
func importProjectPackageGlobalUsers(rows []map[string]interface{}, warnings *[]string) int {
	number := 0
	for _, row := range rows {
		username := fmt.Sprint(row["username"])
		if username == "" || username == "<nil>" {
			continue
		}
		var count int64
		models.EnsureDB().Model(&models.User{}).Where("username = ?", username).Count(&count)
		if count > 0 {
			addProjectPackageWarning(warnings, "全局用户 %s 已存在，跳过", username)
			continue
		}
		user := models.User{
			Username: username, Password: fmt.Sprint(row["password"]),
			Name: fmt.Sprint(row["name"]), Role: "user", Uuid: models.RandString(16),
		}
		if err := models.CreateUser(&user); err != nil {
			addProjectPackageWarning(warnings, "用户 %s 导入失败: %v", username, err)
			continue
		}
		number++
	}
	return number
}

// importProjectPackageProjectUsers 导入项目用户：同项目同用户名跳过
func importProjectPackageProjectUsers(projectUuid string, rows []map[string]interface{}, warnings *[]string) int {
	number := 0
	for _, row := range rows {
		username := fmt.Sprint(row["username"])
		if username == "" || username == "<nil>" {
			continue
		}
		ok, err := models.CheckProjectUsername(username, projectUuid)
		if err == nil && ok {
			addProjectPackageWarning(warnings, "项目用户 %s 已存在，跳过", username)
			continue
		}
		projectUser := models.ProjectUser{
			Username: username, Password: fmt.Sprint(row["password"]),
			Name: fmt.Sprint(row["name"]), Role: "user", Uuid: models.RandString(16),
			ProjectUuid: projectUuid,
		}
		if err := models.EnsureDB().Create(&projectUser).Error; err != nil {
			addProjectPackageWarning(warnings, "项目用户 %s 导入失败: %v", username, err)
			continue
		}
		number++
	}
	return number
}

// replaceProjectPackageDisplayUserName 将显示模型 JSON 文本中的旧项目用户名替换为新用户名
func replaceProjectPackageDisplayUserName(text, oldName, newName string) string {
	if oldName == "" || oldName == newName {
		return text
	}
	return strings.ReplaceAll(text, `"`+oldName+`"`, `"`+newName+`"`)
}

// restoreProjectPackageAssets 将项目包 assets 清单中的文件从包目录复制回项目资产目录
func restoreProjectPackageAssets(doc *projectPackageDoc) {
	if doc == nil {
		return
	}
	for _, asset := range doc.Assets {
		src := filepath.Join(projectPackageDir, "assets", filepath.Clean(asset))
		dst := filepath.Clean(asset)
		if content, err := os.ReadFile(src); err == nil {
			_ = os.MkdirAll(filepath.Dir(dst), 0o755)
			_ = os.WriteFile(dst, content, 0o644)
		}
	}
}

// rewriteProjectPackageDisplayUserName 改写导出行中 display_model_layer 的用户名字段引用
func rewriteProjectPackageDisplayUserName(rows []map[string]interface{}, mapping map[string]string) []map[string]interface{} {
	if len(mapping) == 0 {
		return rows
	}
	out := make([]map[string]interface{}, 0, len(rows))
	for _, row := range rows {
		row = copyPackageRow(row)
		for _, key := range []string{"layer", "components"} {
			if text, ok := row[key].(string); ok && text != "" {
				row[key] = rewriteProjectPackageDisplayUserNameText(text, mapping)
			}
		}
		out = append(out, row)
	}
	return out
}

// rewriteProjectPackageDisplayUserNameText 按映射表替换文本中的用户名 JSON 引用
func rewriteProjectPackageDisplayUserNameText(text string, mapping map[string]string) string {
	for oldName, newName := range mapping {
		text = replaceProjectPackageDisplayUserName(text, oldName, newName)
	}
	return text
}

// copyPackageRow 浅拷贝行 map（避免改写时污染原文档）
func copyPackageRow(row map[string]interface{}) map[string]interface{} {
	out := make(map[string]interface{}, len(row))
	for key, value := range row {
		out[key] = value
	}
	return out
}

// rewriteProjectPackageForImport 导入前改写行：重挂 project_uuid、去除主键、映射角色 id
func rewriteProjectPackageForImport(row map[string]interface{}, newProjectUuid string) []map[string]interface{} {
	value := copyPackageRow(row)
	value["project_uuid"] = newProjectUuid
	delete(value, "id")
	delete(value, "created_at")
	delete(value, "updated_at")
	delete(value, "deleted_at")
	return []map[string]interface{}{value}
}

// sameProjectPackageRole 判断两个角色行是否指向同一角色（按 role_name）
func sameProjectPackageRole(mapping, mapping2 map[string]interface{}) bool {
	an := fmt.Sprint(mapping["role_name"])
	bn := fmt.Sprint(mapping2["role_name"])
	return an != "" && an == bn
}

// saveUploadedProjectPackage 保存上传的项目包文件到包目录，返回保存路径
func saveUploadedProjectPackage(filename string, data []byte) (string, error) {
	if len(data) == 0 {
		return "", errors.New("上传内容为空")
	}
	base := filepath.Base(filename)
	if base == "" || base == "." || base == string(filepath.Separator) {
		base = "package_" + models.RandString(8) + ".ismpkg"
	}
	if err := os.MkdirAll(projectPackageDir, 0o755); err != nil {
		return "", err
	}
	name := fmt.Sprintf("%s_%s", strings.TrimSuffix(base, filepath.Ext(base)), models.RandString(6))
	path := filepath.Join(projectPackageDir, name+filepath.Ext(base))
	if err := os.WriteFile(path, data, 0o644); err != nil {
		return "", err
	}
	return path, nil
}
