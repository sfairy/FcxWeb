// Package controllers —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号）、legacy/analysis/schema.sql（ism.db）
package controllers

import (
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/beego/beego/v2/server/web"
	"gopkg.in/ini.v1"

	"fcxweb/backend/internal/config"
	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/service"
)

type DbOptController struct {
	web.Controller
}

// dbBackUpDir 数据库备份文件目录
const dbBackUpDir = "data/db/backup"

// dbBackupFile 生成备份文件名：ism_backup_yyyyMMddHHmmss.db
func dbBackupFile() string {
	return service.BackupFileName()
}

// appFile 重新加载 app.conf（SetDbConfig 写回用）
var appFile = func() *ini.File {
	closureValue, err := ini.Load(filepath.Join("conf", "app.conf"))
	if err != nil {
		return nil
	}
	return closureValue
}()

// getDbPath 返回当前 SQLite 数据库文件路径（未初始化时回退默认路径）
func getDbPath() string {
	if models.DB != nil {
		if sqlDB, err := models.DB.DB(); err == nil {
			var pathName string
			if err := sqlDB.QueryRow("PRAGMA database_list").Scan(new(int), &pathName, new(int)); err == nil && pathName != "" {
				return pathName
			}
		}
	}
	return models.DefaultDBPath()
}

// DbBackUp 备份当前数据库到 data/db/backup
func (dbOptController *DbOptController) DbBackUp() {
	src := getDbPath()
	if _, err := os.Stat(src); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	if err := os.MkdirAll(dbBackUpDir, 0o755); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	dst := dbBackupFile()
	in, err := os.Open(src)
	if err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	defer in.Close()
	out, err := os.Create(dst)
	if err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	defer out.Close()
	if _, err = out.ReadFrom(in); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	if err = out.Sync(); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	dbOptController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": filepath.Base(dst)}
	dbOptController.ServeJSON()
}

// DbDown 下载指定备份文件（name 为空时下载最新备份）
func (dbOptController *DbOptController) DbDown() {
	downName := dbOptController.GetString("name")
	entries, err := os.ReadDir(dbBackUpDir)
	if err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	var files []string
	for _, downValue := range entries {
		if !downValue.IsDir() && strings.HasSuffix(downValue.Name(), ".db") {
			files = append(files, downValue.Name())
		}
	}
	sort.Sort(sort.Reverse(sort.StringSlice(files)))
	if downName == "" {
		if len(files) == 0 {
			dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": "无可用备份文件"}
			dbOptController.ServeJSON()
			return
		}
		downName = files[0]
	}
	if strings.Contains(downName, "/") || strings.Contains(downName, "\\") || downName != filepath.Base(downName) {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": "非法备份文件名"}
		dbOptController.ServeJSON()
		return
	}
	path := filepath.Join(dbBackUpDir, downName)
	if _, err := os.Stat(path); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	dbOptController.Ctx.Output.Header("Content-Disposition", "attachment; filename="+downName)
	dbOptController.Ctx.Output.Header("Content-Type", "application/octet-stream")
	dbOptController.Ctx.Output.Download(downName, path)
}

// DbRestore 用指定备份文件覆盖当前数据库（name 为空时还原最新备份）
func (dbOptController *DbOptController) DbRestore() {
	restoreName := dbOptController.GetString("name")
	if restoreName == "" {
		entries, err := os.ReadDir(dbBackUpDir)
		if err != nil || len(entries) == 0 {
			dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": "无可用备份文件"}
			dbOptController.ServeJSON()
			return
		}
		var files []string
		for _, restoreValue := range entries {
			if !restoreValue.IsDir() && strings.HasSuffix(restoreValue.Name(), ".db") {
				files = append(files, restoreValue.Name())
			}
		}
		sort.Sort(sort.Reverse(sort.StringSlice(files)))
		restoreName = files[0]
	}
	if strings.Contains(restoreName, "/") || strings.Contains(restoreName, "\\") || restoreName != filepath.Base(restoreName) {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": "非法备份文件名"}
		dbOptController.ServeJSON()
		return
	}
	src := filepath.Join(dbBackUpDir, restoreName)
	if _, err := os.Stat(src); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	// 覆盖前先把当前库另存为还原前备份，避免误操作不可恢复
	dst := getDbPath()
	if err := os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	if err := os.MkdirAll(dbBackUpDir, 0o755); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	snapshot := filepath.Join(dbBackUpDir,
		fmt.Sprintf("ism_pre_restore_%s.db", time.Now().Format("20060102150405")))
	if in, err := os.Open(dst); err == nil {
		if out, restoreError := os.Create(snapshot); restoreError == nil {
			_, _ = out.ReadFrom(in)
			_ = out.Close()
		}
		_ = in.Close()
	}
	in, err := os.Open(src)
	if err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	defer in.Close()
	out, err := os.Create(dst)
	if err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	defer out.Close()
	if _, err = out.ReadFrom(in); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	if err = out.Sync(); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	dbOptController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": restoreName}
	dbOptController.ServeJSON()
}

// GetBackUpList 列出全部备份文件（按时间倒序）
func (dbOptController *DbOptController) GetBackUpList() {
	type backupItem struct {
		Name    string    `json:"name"`
		Size    int64     `json:"size"`
		ModTime time.Time `json:"mod_time"`
	}
	upList := make([]backupItem, 0)
	if entries, err := os.ReadDir(dbBackUpDir); err == nil {
		for _, upValue := range entries {
			if upValue.IsDir() || !strings.HasSuffix(upValue.Name(), ".db") {
				continue
			}
			if upInfo, err := upValue.Info(); err == nil {
				upList = append(upList, backupItem{Name: upValue.Name(), Size: upInfo.Size(), ModTime: upInfo.ModTime()})
			}
		}
	}
	sort.Slice(upList, func(i, count int) bool { return upList[i].ModTime.After(upList[count].ModTime) })
	dbOptController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": upList}
	dbOptController.ServeJSON()
}

// GetDbConfig 返回当前数据库配置（app.conf dbtype 及 mysql 参数）
func (dbOptController *DbOptController) GetDbConfig() {
	configValue := config.AppData()
	dbOptController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok", "data": map[string]interface{}{
		"dbtype":      configValue.Dbtype,
		"mysqlhost":   configValue.MysqlHost,
		"mysqlport":   configValue.MysqlPort,
		"mysqluser":   configValue.MysqlUser,
		"mysqldbname": configValue.MysqlDbName,
	}}
	dbOptController.ServeJSON()
}

// SetDbConfig 保存数据库配置到 app.conf
func (dbOptController *DbOptController) SetDbConfig() {
	var configParams struct {
		Dbtype      int    `json:"dbtype"`
		MysqlHost   string `json:"mysqlhost"`
		MysqlPort   int    `json:"mysqlport"`
		MysqlUser   string `json:"mysqluser"`
		MysqlPwd    string `json:"mysqlpwd"`
		MysqlDbName string `json:"mysqldbname"`
	}
	if err := json.Unmarshal(dbOptController.Ctx.Input.RequestBody, &configParams); err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	if configParams.Dbtype != 1 && configParams.Dbtype != 2 {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": "dbtype 非法（1=sqlite 2=mysql）"}
		dbOptController.ServeJSON()
		return
	}
	setKey := func(lookupKey, textValue string) {
		if appFile == nil {
			return
		}
		appFile.Section("").Key(lookupKey).SetValue(textValue)
	}
	setKey("dbtype", strconv.Itoa(configParams.Dbtype))
	if configParams.Dbtype == 2 {
		setKey("mysqlhost", configParams.MysqlHost)
		setKey("mysqlport", strconv.Itoa(configParams.MysqlPort))
		setKey("mysqluser", configParams.MysqlUser)
		setKey("mysqlpwd", configParams.MysqlPwd)
		setKey("mysqldbname", configParams.MysqlDbName)
	}
	if appFile != nil {
		if err := appFile.SaveTo(filepath.Join("conf", "app.conf")); err != nil {
			dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
			dbOptController.ServeJSON()
			return
		}
	}
	dbOptController.Data["json"] = map[string]interface{}{"code": 0, "msg": "ok"}
	dbOptController.ServeJSON()
}

// GetTablesList 返回当前数据库全部表名
func (dbOptController *DbOptController) GetTablesList() {
	names, err := dbTableNames()
	if err != nil {
		dbOptController.Data["json"] = map[string]interface{}{"code": 1, "msg": err.Error()}
		dbOptController.ServeJSON()
		return
	}
	// 原程序返回 {"code":null,"list":[...]}（历史契约 code 字段为空）
	dbOptController.Data["json"] = map[string]interface{}{"code": nil, "list": names}
	dbOptController.ServeJSON()
}

// dbTableNames 读取全部表名（导出 SQL 用）
func dbTableNames() ([]string, error) {
	db := models.DB
	if db == nil {
		return nil, errors.New("数据库未初始化")
	}
	names, err := db.Migrator().GetTables()
	if err != nil {
		return nil, err
	}
	sort.Strings(names)
	return names, nil
}

// DbExport 将全部表数据按 SQLite CSV 转储格式导出到 writer。
// 表名行形如 `.db,"table_name","col1","col2",...`，其后每行为一条记录（列序与表名行一致）。
func DbExport(writer *csv.Writer) error {
	names, err := dbTableNames()
	if err != nil {
		return err
	}
	for _, exportName := range names {
		// 列定义取自 sqlite_master.sql 中的列名（gorm Query 不可用，走 Raw SQL）
		var createSQL string
		if err := models.DB.Raw(
			"SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?", exportName,
		).Scan(&createSQL).Error; err != nil {
			return fmt.Errorf("读取表 %s 定义失败: %w", exportName, err)
		}
		cols := sqliteColumnNames(createSQL)
		if len(cols) == 0 {
			continue
		}
		if err := writer.Write(append([]string{".db", exportName}, cols...)); err != nil {
			return err
		}
		exportRows, err := models.DB.Raw("SELECT * FROM " + strconv.Quote(exportName)).Rows()
		if err != nil {
			return fmt.Errorf("导出表 %s 失败: %w", exportName, err)
		}
		for exportRows.Next() {
			vals := make([]interface{}, len(cols))
			ptrs := make([]interface{}, len(cols))
			for i := range vals {
				ptrs[i] = &vals[i]
			}
			if err := exportRows.Scan(ptrs...); err != nil {
				exportRows.Close()
				return err
			}
			rec := make([]string, len(cols))
			for i, exportValue := range vals {
				rec[i] = dbValueToString(exportValue)
			}
			if err := writer.Write(rec); err != nil {
				exportRows.Close()
				return err
			}
		}
		exportRows.Close()
	}
	return nil
}

// sqliteColumnNames 从建表 SQL 首行提取列名（`.db` CSV 表头行用）
func sqliteColumnNames(createSQL string) []string {
	return service.SQLiteColumnNames(createSQL)
}

// dbValueToString 将查询结果值转为字符串
func dbValueToString(valueItem interface{}) string {
	switch dbValue := valueItem.(type) {
	case nil:
		return ""
	case []byte:
		return string(dbValue)
	case string:
		return dbValue
	case int64:
		return strconv.FormatInt(dbValue, 10)
	case float64:
		return strconv.FormatFloat(dbValue, 'f', -1, 64)
	case bool:
		return strconv.FormatBool(dbValue)
	case time.Time:
		return dbValue.Format("2006-01-02 15:04:05")
	default:
		payload, _ := json.Marshal(dbValue)
		return string(payload)
	}
}
