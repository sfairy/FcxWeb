package projectpackage

import (
	"archive/zip"
	"bytes"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"fcxweb/backend/internal/models"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func setupDB(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(filepath.Join(t.TempDir(), "test.db")), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	stmts := []string{
		`CREATE TABLE project_lists (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at DATETIME, updated_at DATETIME, deleted_at DATETIME, name TEXT, description TEXT, industry INTEGER, uuid TEXT, creator TEXT, creator_uuid TEXT, source_uuid TEXT)`,
		`CREATE TABLE devices_model (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at DATETIME, updated_at DATETIME, deleted_at DATETIME, uuid TEXT, project_uuid TEXT, name TEXT, muid TEXT)`,
		`CREATE TABLE display_models (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at DATETIME, updated_at DATETIME, deleted_at DATETIME, uuid TEXT, project_uuid TEXT, name TEXT, layer TEXT)`,
	}
	for _, stmt := range stmts {
		if err := db.Exec(stmt).Error; err != nil {
			t.Fatal(err)
		}
	}
	models.DB = db
	return db
}

func TestExportImportRoundTripAndIsolation(t *testing.T) {
	db := setupDB(t)
	staticRoot := t.TempDir()
	t.Setenv("FCXWEB_STATIC_DIR", staticRoot)
	if err := os.MkdirAll(filepath.Join(staticRoot, "upload"), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(staticRoot, "upload", "logo.png"), []byte("PNGDATA"), 0o644); err != nil {
		t.Fatal(err)
	}
	oldProject := "11111111-1111-4111-8111-111111111111"
	oldDevice := "22222222-2222-4222-8222-222222222222"
	oldDisplay := "33333333-3333-4333-8333-333333333333"
	if err := db.Exec(`INSERT INTO project_lists (uuid,name,description,industry,creator,creator_uuid,source_uuid) VALUES (?,?,?,?,?,?,?)`, oldProject, "源项目", "desc", 1, "alice", "u-alice", "").Error; err != nil {
		t.Fatal(err)
	}
	if err := db.Exec(`INSERT INTO devices_model (uuid,project_uuid,name,muid) VALUES (?,?,?,?)`, oldDevice, oldProject, "设备A", "m1").Error; err != nil {
		t.Fatal(err)
	}
	if err := db.Exec(`INSERT INTO display_models (uuid,project_uuid,name,layer) VALUES (?,?,?,?)`, oldDisplay, oldProject, "应用", `{"device":"`+oldDevice+`","logo":"/static/upload/logo.png"}`).Error; err != nil {
		t.Fatal(err)
	}
	exported, err := Export(oldProject)
	if err != nil {
		t.Fatalf("export: %v", err)
	}
	if len(exported.Files) != 1 || exported.Files[0] != "upload/logo.png" {
		t.Fatalf("assets mismatch: %+v", exported.Files)
	}
	result, err := Import(exported.Zip, "bob", "u-bob")
	if err != nil {
		t.Fatalf("import: %v", err)
	}
	if result.ProjectUUID == oldProject || result.Imported < 3 || result.Assets != 1 {
		t.Fatalf("unexpected import result: %+v", result)
	}
	var count int64
	db.Table("devices_model").Where("project_uuid = ?", result.ProjectUUID).Count(&count)
	if count != 1 {
		t.Fatalf("device rows = %d", count)
	}
	var layer string
	db.Table("display_models").Where("project_uuid = ?", result.ProjectUUID).Pluck("layer", &layer)
	if strings.Contains(layer, oldDevice) || strings.Contains(layer, "/static/upload/logo.png") {
		t.Fatalf("references not remapped: %s", layer)
	}
	if !strings.Contains(layer, "/static/project-assets/"+result.ProjectUUID+"/upload/logo.png") {
		t.Fatalf("asset path not rewritten: %s", layer)
	}
	var creator, creatorUUID string
	db.Raw(`SELECT creator, creator_uuid FROM project_lists WHERE uuid = ?`, result.ProjectUUID).Row().Scan(&creator, &creatorUUID)
	if creator != "bob" || creatorUUID != "u-bob" {
		t.Fatalf("creator not rewritten: %s %s", creator, creatorUUID)
	}
	restored, err := os.ReadFile(filepath.Join(staticRoot, "project-assets", result.ProjectUUID, "upload", "logo.png"))
	if err != nil || string(restored) != "PNGDATA" {
		t.Fatalf("asset not restored: %v %q", err, string(restored))
	}
}

func TestImportRejectsMaliciousPackagesWithoutPartialWrites(t *testing.T) {
	db := setupDB(t)
	cases := []struct {
		name  string
		files map[string][]byte
	}{
		{"unknown table", map[string][]byte{"evil.json": []byte(`[{"x":1}]`)}},
		{"unknown column", map[string][]byte{"project_lists.json": mustJSON([]map[string]interface{}{{"uuid": "p1", "name": "n", "evil": "x"}})}},
		{"traversal asset", map[string][]byte{"project_lists.json": mustJSON([]map[string]interface{}{{"uuid": "p1", "name": "n"}}), "assets/../../etc/passwd": []byte("x")}},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			var buf bytes.Buffer
			zw := zip.NewWriter(&buf)
			for name, content := range tc.files {
				w, _ := zw.Create(name)
				_, _ = w.Write(content)
			}
			_ = zw.Close()
			before := int64(0)
			db.Table("project_lists").Count(&before)
			if _, err := Import(buf.Bytes(), "bob", "u-bob"); err == nil {
				t.Fatal("malicious package must be rejected")
			}
			after := int64(0)
			db.Table("project_lists").Count(&after)
			if after != before {
				t.Fatalf("partial writes detected: before=%d after=%d", before, after)
			}
		})
	}
	// 行级失败应整体回滚（device 缺少 NOT NULL name 导致插入失败）。
	var bad bytes.Buffer
	zw := zip.NewWriter(&bad)
	w, _ := zw.Create("project_lists.json")
	_, _ = w.Write(mustJSON([]map[string]interface{}{{"uuid": "p1", "name": "good"}}))
	w2, _ := zw.Create("devices_model.json")
	_, _ = w2.Write(mustJSON([]map[string]interface{}{{"uuid": "d1", "muid": "x"}}))
	_ = zw.Close()
	db.Exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_test_devices_name ON devices_model(name)`)
	// name 列并非 NOT NULL，用唯一冲突注入失败。
	db.Exec(`INSERT INTO devices_model (uuid,project_uuid,name,muid) VALUES ('dup','p','dupname','m')`)
	db.Exec(`DELETE FROM devices_model`)
	db.Exec(`CREATE TRIGGER fail_insert BEFORE INSERT ON devices_model WHEN NEW.name = '坏行' BEGIN SELECT RAISE(ABORT, 'boom'); END`)
	w3 := func() *bytes.Buffer {
		var b bytes.Buffer
		z := zip.NewWriter(&b)
		f1, _ := z.Create("project_lists.json")
		_, _ = f1.Write(mustJSON([]map[string]interface{}{{"uuid": "p2", "name": "rollback-proj"}}))
		f2, _ := z.Create("devices_model.json")
		_, _ = f2.Write(mustJSON([]map[string]interface{}{{"uuid": "d1", "muid": "x", "name": "坏行"}}))
		_ = z.Close()
		return &b
	}()
	before := int64(0)
	db.Table("project_lists").Count(&before)
	if _, err := Import(w3.Bytes(), "bob", "u-bob"); err == nil {
		t.Fatal("trigger failure must abort import")
	}
	after := int64(0)
	db.Table("project_lists").Count(&after)
	if after != before {
		t.Fatalf("transaction not rolled back: before=%d after=%d", before, after)
	}
}

func mustJSON(v interface{}) []byte {
	b, _ := json.Marshal(v)
	return b
}
