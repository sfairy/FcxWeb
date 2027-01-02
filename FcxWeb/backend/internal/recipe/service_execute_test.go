package recipe

import (
	"context"
	"strings"
	"sync"
	"testing"

	"fcxweb/backend/internal/models"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

type fakeDevice struct {
	mu     sync.Mutex
	values map[string]string
	fail   bool
	writes int
}

func (f *fakeDevice) Write(deviceKey, pointKey, value string) (bool, error) {
	f.mu.Lock()
	defer f.mu.Unlock()
	f.writes++
	if f.fail {
		return false, nil
	}
	f.values[deviceKey+"::"+pointKey] = value
	return true, nil
}

func (f *fakeDevice) ReadCurrentValue(deviceKey, pointKey string) (string, bool, error) {
	f.mu.Lock()
	defer f.mu.Unlock()
	v, ok := f.values[deviceKey+"::"+pointKey]
	return v, ok, nil
}

func setupRecipeDB(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(t.TempDir()+"/recipe.db"), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	if err := db.AutoMigrate(&models.DataRecipe{}, &models.DataRecipeVersion{}, &models.DataRecipeApproval{}, &models.DataRecipeSchedule{}, &models.DataRecipeExecution{}, &models.DataRecipeExecutionItem{}); err != nil {
		t.Fatal(err)
	}
	models.DB = db
	return db
}

func TestServiceExecuteRealPathAndAuditChain(t *testing.T) {
	setupRecipeDB(t)
	device := &fakeDevice{values: map[string]string{}}
	svc := NewService()
	svc.Executor = NewDeviceExecutor(device, device)
	def := &Definition{
		RecipeUUID:  "recipe-1",
		RecipeNo:    "RCP-001",
		ProjectUUID: "proj-1",
		Name:        "配方A",
		Items:       []Item{{DeviceKey: "dev-1", PointKey: "pt-1", Value: "42", Verify: true}},
	}
	if _, err := svc.SaveDefinition(def); err != nil {
		t.Fatalf("save: %v", err)
	}
	if _, err := svc.PublishDefinition("recipe-1", "V1", "tester", true, def.Items); err != nil {
		t.Fatalf("publish: %v", err)
	}
	res, err := svc.Execute(context.Background(), ExecuteRequest{RecipeUUID: "recipe-1", ProjectUUID: "proj-1"})
	if err != nil {
		t.Fatalf("execute: %v", err)
	}
	if !res.Success || res.Execution.Succeeded != 1 || res.Execution.Failed != 0 {
		t.Fatalf("unexpected result: %+v", res)
	}
	if device.writes != 1 || device.values["dev-1::pt-1"] != "42" {
		t.Fatalf("device not written: %+v", device)
	}
	if res.Execution.PrevHash != GenesisHash {
		t.Fatalf("genesis prev_hash mismatch: %s", res.Execution.PrevHash)
	}
	res2, err := svc.Execute(context.Background(), ExecuteRequest{RecipeUUID: "recipe-1", ProjectUUID: "proj-1"})
	if err != nil {
		t.Fatalf("execute2: %v", err)
	}
	if res2.Execution.PrevHash != res.Execution.Hash {
		t.Fatalf("hash chain broken: %s != %s", res2.Execution.PrevHash, res.Execution.Hash)
	}
	if bad, err := VerifyAuditChain("recipe-1"); err != nil || bad != "" {
		t.Fatalf("verify chain failed: %q %v", bad, err)
	}
	// 篡改第一条执行记录的哈希，链校验必须失败。
	models.DB.Model(&models.DataRecipeExecution{}).Where("execution_uuid = ?", res.Execution.ExecutionUUID).Update("hash", strings.Repeat("f", 64))
	if bad, err := VerifyAuditChain("recipe-1"); err == nil || bad == "" {
		t.Fatalf("tampered chain not detected")
	}
}

func TestServiceExecuteFailsWhenDeviceChannelUnavailable(t *testing.T) {
	setupRecipeDB(t)
	svc := NewService()
	svc.Executor = NewDeviceExecutor(nil, nil)
	def := &Definition{
		RecipeUUID:  "recipe-nil",
		RecipeNo:    "RCP-002",
		ProjectUUID: "proj-1",
		Name:        "配方B",
		Items:       []Item{{DeviceKey: "dev-1", PointKey: "pt-1", Value: "1", Verify: true}},
	}
	if _, err := svc.SaveDefinition(def); err != nil {
		t.Fatalf("save: %v", err)
	}
	if _, err := svc.PublishDefinition("recipe-nil", "V1", "tester", true, def.Items); err != nil {
		t.Fatalf("publish: %v", err)
	}
	res, err := svc.Execute(context.Background(), ExecuteRequest{RecipeUUID: "recipe-nil", ProjectUUID: "proj-1"})
	if err != nil {
		t.Fatalf("execute error: %v", err)
	}
	if res.Success || res.Execution.Failed != 1 {
		t.Fatalf("expected failure without device channel, got %+v", res)
	}
}

func TestServiceExecuteRejectsCrossProjectAndUnpublished(t *testing.T) {
	setupRecipeDB(t)
	svc := NewService()
	def := &Definition{
		RecipeUUID:  "recipe-x",
		RecipeNo:    "RCP-003",
		ProjectUUID: "proj-a",
		Name:        "配方C",
		Items:       []Item{{DeviceKey: "dev-1", PointKey: "pt-1", Value: "1"}},
	}
	if _, err := svc.SaveDefinition(def); err != nil {
		t.Fatalf("save: %v", err)
	}
	if _, err := svc.PublishDefinition("recipe-x", "V1", "tester", true, def.Items); err != nil {
		t.Fatalf("publish: %v", err)
	}
	if _, err := svc.Execute(context.Background(), ExecuteRequest{RecipeUUID: "recipe-x", ProjectUUID: "proj-b"}); err == nil {
		t.Fatalf("cross-project execute must fail")
	}
	if _, err := svc.SaveDefinition(&Definition{RecipeUUID: "recipe-draft", RecipeNo: "RCP-004", ProjectUUID: "proj-a", Name: "D", Items: []Item{{DeviceKey: "d", PointKey: "p", Value: "1"}}}); err != nil {
		t.Fatalf("save draft: %v", err)
	}
	if _, err := svc.Execute(context.Background(), ExecuteRequest{RecipeUUID: "recipe-draft", ProjectUUID: "proj-a"}); err == nil {
		t.Fatalf("unpublished execute must fail")
	}
}
