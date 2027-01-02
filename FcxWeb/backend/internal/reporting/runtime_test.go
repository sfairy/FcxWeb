package reporting

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"fcxweb/backend/internal/models"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func setupReportDB(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(filepath.Join(t.TempDir(), "report.db")), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	if err := db.AutoMigrate(
		&models.CustomReportTemplate{},
		&models.CustomReportTemplateVersion{},
		&models.CustomReportEvent{},
		&models.CustomReportRun{},
		&models.CustomReportFillRecord{},
		&models.CustomReportRetention{},
	); err != nil {
		t.Fatal(err)
	}
	models.DB = db
	return db
}

func TestCronTimezoneAndValidation(t *testing.T) {
	cron, err := ParseCron("0 9 * * *", "Asia/Shanghai")
	if err != nil {
		t.Fatalf("parse cron: %v", err)
	}
	from := time.Date(2027, 1, 2, 0, 0, 0, 0, time.UTC)
	next := cron.Next(from)
	want := time.Date(2027, 1, 2, 1, 0, 0, 0, time.UTC)
	if !next.Equal(want) {
		t.Fatalf("next = %v, want %v", next.UTC(), want)
	}
	every, err := ParseCron("@every 2s", "")
	if err != nil {
		t.Fatalf("parse every: %v", err)
	}
	if got := every.Next(from); !got.Equal(from.Add(2 * time.Second)) {
		t.Fatalf("every next = %v", got)
	}
	if _, err := ParseCron("invalid", "UTC"); err == nil {
		t.Fatalf("invalid cron accepted")
	}
	if _, err := ParseCron("0 9 * * *", "Not/AZone"); err == nil {
		t.Fatalf("invalid timezone accepted")
	}
	ev := &models.CustomReportEvent{Name: "e", TemplateUuid: "t", CronExpression: "0 9 * * *", TimeZone: "Asia/Shanghai", OutputFormats: "pdf"}
	if err := ValidateEvent(ev); err == nil {
		t.Fatalf("invalid output format accepted")
	}
	ev.OutputFormats = "csv,json"
	if err := ValidateEvent(ev); err != nil {
		t.Fatalf("valid event rejected: %v", err)
	}
}

func TestExecuteReportProducesRealFilesAndIsolation(t *testing.T) {
	db := setupReportDB(t)
	t.Setenv("FCXWEB_REPORT_ROOT", t.TempDir())
	Stop()
	defer Stop()
	if err := db.Exec(`CREATE TABLE devices_history_data_list (id INTEGER PRIMARY KEY, project_uuid TEXT, device_uuid TEXT, data_uuid TEXT, data_value REAL, record_time DATETIME)`).Error; err != nil {
		t.Fatal(err)
	}
	now := time.Now()
	db.Exec(`INSERT INTO devices_history_data_list (project_uuid, device_uuid, data_uuid, data_value, record_time) VALUES (?,?,?,?,?)`, "proj-a", "dev1", "pt1", 10, now)
	db.Exec(`INSERT INTO devices_history_data_list (project_uuid, device_uuid, data_uuid, data_value, record_time) VALUES (?,?,?,?,?)`, "proj-a", "dev1", "pt1", 30, now)
	db.Exec(`INSERT INTO devices_history_data_list (project_uuid, device_uuid, data_uuid, data_value, record_time) VALUES (?,?,?,?,?)`, "proj-b", "dev2", "pt2", 99, now)
	tpl := &models.CustomReportTemplate{
		Uuid: "tpl-1", ProjectUuid: "proj-a", Name: "历史报表", Status: "published", Version: 1, PublishedVersion: 1,
		Schema: `{"table":"devices_history_data_list","columns":[{"field":"device_uuid","label":"设备"},{"field":"data_value","label":"值"}],"aggregations":[{"function":"sum","field":"data_value","alias":"合计"}]}`,
	}
	if err := db.Create(tpl).Error; err != nil {
		t.Fatal(err)
	}
	run, rows, err := ExecuteReport("tpl-1", "1", "csv", `{}`, "manual", "u-1", "")
	if err != nil {
		t.Fatalf("execute: %v", err)
	}
	if run.Status != "success" || run.Rows != 1 || len(rows) != 1 {
		t.Fatalf("unexpected run: %+v rows=%v", run, rows)
	}
	if rows[0]["合计"] != float64(40) {
		t.Fatalf("aggregate mismatch: %v", rows[0])
	}
	filePath, err := ResolveRunOutput(run)
	if err != nil {
		t.Fatalf("resolve output: %v", err)
	}
	data, err := os.ReadFile(filePath)
	if err != nil {
		t.Fatalf("read output: %v", err)
	}
	if !strings.Contains(string(data), "合计") || !strings.Contains(string(data), "40") {
		t.Fatalf("csv content mismatch: %s", data)
	}
	var fillCount int64
	db.Model(&models.CustomReportFillRecord{}).Where("run_uuid = ?", run.Uuid).Count(&fillCount)
	if fillCount != 1 {
		t.Fatalf("fill records = %d", fillCount)
	}
	// JSON 与 XLSX 输出
	for _, format := range []string{"json", "xlsx"} {
		runFormat, _, err := ExecuteReport("tpl-1", "", format, `{}`, "manual", "u-1", "")
		if err != nil || runFormat.Status != "success" {
			t.Fatalf("format %s failed: %v %+v", format, err, runFormat)
		}
		path, err := ResolveRunOutput(runFormat)
		if err != nil {
			t.Fatalf("resolve %s: %v", format, err)
		}
		info, err := os.Stat(path)
		if err != nil || info.Size() == 0 {
			t.Fatalf("format %s output invalid: %v", format, err)
		}
	}
	if _, _, err := ExecuteReport("tpl-1", "", "../../x", `{}`, "manual", "u-1", ""); err == nil {
		t.Fatalf("illegal format accepted")
	}
	if _, err := GetRun(run.Uuid, "proj-b"); err == nil {
		t.Fatalf("cross-project run access allowed")
	}
	if _, err := ResolveArchiveFile("proj-a", "../x"); err == nil {
		t.Fatalf("archive traversal accepted")
	}
	// 重试生成新记录
	retried, err := RetryRun(run.Uuid, "u-2")
	if err != nil || retried.Status != "success" || retried.Uuid == run.Uuid {
		t.Fatalf("retry failed: %v %+v", err, retried)
	}
}

func TestExecuteReportRejectsDangerousSQLWithoutFakeSuccess(t *testing.T) {
	db := setupReportDB(t)
	t.Setenv("FCXWEB_REPORT_ROOT", t.TempDir())
	Stop()
	defer Stop()
	tpl := &models.CustomReportTemplate{
		Uuid: "tpl-bad", ProjectUuid: "proj-a", Name: "bad", Status: "published", Version: 1, PublishedVersion: 1,
		Schema: `{"sql":"DELETE FROM users; DROP TABLE users"}`,
	}
	db.Create(tpl)
	run, _, err := ExecuteReport("tpl-bad", "", "csv", `{}`, "manual", "u-1", "")
	if err == nil {
		t.Fatalf("dangerous SQL accepted")
	}
	if run == nil || run.Status != "failed" || run.Error == "" {
		t.Fatalf("failed run not diagnosed: %+v", run)
	}
	var successCount int64
	db.Model(&models.CustomReportRun{}).Where("status = ?", "success").Count(&successCount)
	if successCount != 0 {
		t.Fatalf("fake success record inserted")
	}
}

func TestEventDynamicSchedulerAndLifecycle(t *testing.T) {
	db := setupReportDB(t)
	t.Setenv("FCXWEB_REPORT_ROOT", t.TempDir())
	Stop()
	defer Stop()
	db.Create(&models.CustomReportTemplate{
		Uuid: "tpl-sched", ProjectUuid: "proj-a", Name: "sched", Status: "published", Version: 1, PublishedVersion: 1,
		Schema: `{"sql":"SELECT 1 AS v"}`,
	})
	ev := &models.CustomReportEvent{
		Uuid: "ev-1", ProjectUuid: "proj-a", OwnerUuid: "u-1", TemplateUuid: "tpl-sched",
		Name: "每秒事件", EventType: "cron", CronExpression: "@every 1s", Enabled: true, PublishedVersion: 1, OutputFormats: "csv",
	}
	if err := db.Create(ev).Error; err != nil {
		t.Fatal(err)
	}
	// 未启动调度器时创建事件应自动启动并触发
	RegisterEvent(ev)
	deadline := time.Now().Add(5 * time.Second)
	var count int64
	for time.Now().Before(deadline) {
		db.Model(&models.CustomReportRun{}).Where("event_uuid = ?", "ev-1").Count(&count)
		if count > 0 {
			break
		}
		time.Sleep(100 * time.Millisecond)
	}
	if count == 0 {
		t.Fatalf("dynamic scheduler did not fire after registration")
	}
	if err := db.Model(&models.CustomReportEvent{}).Where("uuid = ?", "ev-1").Update("enabled", false).Error; err != nil {
		t.Fatal(err)
	}
	ev.Enabled = false
	UpdateEvent(ev)
	time.Sleep(300 * time.Millisecond)
	db.Model(&models.CustomReportRun{}).Where("event_uuid = ?", "ev-1").Count(&count)
	before := count
	time.Sleep(1500 * time.Millisecond)
	db.Model(&models.CustomReportRun{}).Where("event_uuid = ?", "ev-1").Count(&count)
	if count != before {
		t.Fatalf("disabled event still fired: before=%d after=%d", before, count)
	}
	if _, err := RunEvent("ev-1", "manual"); err == nil {
		t.Fatalf("disabled event manually ran")
	}
}
