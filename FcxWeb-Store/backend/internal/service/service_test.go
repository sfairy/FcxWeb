package service_test

import (
	"errors"
	"testing"
	"time"

	shared "fcxweb/license"
	"fcxweb/store/internal/config"
	"fcxweb/store/internal/repository"
	"fcxweb/store/internal/service"
)

func newTestService(t *testing.T) *service.Service {
	t.Helper()
	cfg := config.Config{
		DatabasePath:  ":memory:",
		JWTSecret:     "test-secret",
		TokenTTLHours: 24,
		AdminUsername: "sfairy",
		AdminPassword: "fcx6041246",
		AdminEmail:    "sfairy@fcxweb.local",
		WelcomeCode:   "fcxweb",
	}
	repo, err := repository.Open(cfg.DatabasePath)
	if err != nil {
		t.Fatalf("open repository: %v", err)
	}
	svc, err := service.New(cfg, repo)
	if err != nil {
		t.Fatalf("new service: %v", err)
	}
	return svc
}

func TestSeedAdminLoginAndToken(t *testing.T) {
	svc := newTestService(t)
	user, token, err := svc.Login("sfairy", "fcx6041246")
	if err != nil {
		t.Fatalf("seed admin login failed: %v", err)
	}
	if user.Name != "sfairy" || user.CodeCount != 0 || user.LicenseCount != 0 {
		t.Fatalf("unexpected seed user: %+v", user)
	}
	if token == "" {
		t.Fatal("expected non-empty token")
	}
	parsed, err := svc.ParseToken(token)
	if err != nil || parsed.Uuid != user.Uuid {
		t.Fatalf("parse token failed: %v", err)
	}
	if _, _, err := svc.Login("sfairy", "wrong-password"); !errors.Is(err, service.ErrInvalidCredentials) {
		t.Fatalf("expected invalid credentials, got %v", err)
	}
}

func TestRegisterAndWelcomeCode(t *testing.T) {
	svc := newTestService(t)
	if _, err := svc.Register("alice", "alice-pass", "alice@example.com", "bad-code"); !errors.Is(err, service.ErrInvalidWelcomeCode) {
		t.Fatalf("expected invalid welcome code, got %v", err)
	}
	user, err := svc.Register("alice", "alice-pass", "alice@example.com", "FCXWEB")
	if err != nil {
		t.Fatalf("register failed: %v", err)
	}
	if user.Name != "alice" || user.CodeCount != 0 {
		t.Fatalf("unexpected registered user: %+v", user)
	}
	if _, err := svc.Register("alice", "alice-pass", "alice@example.com", "fcxweb"); !errors.Is(err, service.ErrUserExists) {
		t.Fatalf("expected user exists, got %v", err)
	}
	loginUser, token, err := svc.Login("alice", "alice-pass")
	if err != nil || loginUser.Uuid != user.Uuid || token == "" {
		t.Fatalf("new user login failed: %v", err)
	}
}

func TestAuthCodeLifecycleMatchesSharedProtocol(t *testing.T) {
	svc := newTestService(t)
	admin, _, err := svc.Login("sfairy", "fcx6041246")
	if err != nil {
		t.Fatalf("login admin: %v", err)
	}
	machineCode := "B2C451737492755E"
	record, err := svc.CreateAuthCode(admin.Uuid, machineCode, "FcxWeb", 1, 30)
	if err != nil {
		t.Fatalf("create auth code: %v", err)
	}
	if record.ID == 0 || record.AuthCode == "" {
		t.Fatalf("unexpected created record: %+v", record)
	}
	decoded, err := shared.DecryptActiveCode(record.AuthCode)
	if err != nil {
		t.Fatalf("decrypt generated auth code: %v", err)
	}
	if decoded.ISMProtectedID != machineCode || decoded.IsAuthLimit != 1 || decoded.AuthorizationDays != 30 || decoded.IsBatch != 0 {
		t.Fatalf("decoded fields mismatch: %+v", decoded)
	}
	if state := shared.Evaluate(&decoded, machineCode, decodedTime(t, decoded.CreateDate)); !state.Licensed {
		t.Fatalf("generated code should be licensed: %+v", state)
	}
	if state := shared.Evaluate(&decoded, "910A58D4D5B86BDD", decodedTime(t, decoded.CreateDate)); state.Licensed {
		t.Fatalf("generated code must be bound to machine code: %+v", state)
	}

	list, err := svc.ListAuthCodes(admin.Uuid)
	if err != nil || len(list) != 1 {
		t.Fatalf("list auth codes: %v len=%d", err, len(list))
	}
	updatedUser, err := svc.Repo.FindUserByUUID(admin.Uuid)
	if err != nil || updatedUser.CodeCount != 1 {
		t.Fatalf("expected CodeCount=1, got %+v err=%v", updatedUser, err)
	}

	newCode := "910A58D4D5B86BDD"
	newLimit := 1
	newDays := 90
	updated, err := svc.EditAuthCode(admin.Uuid, record.ID, service.UpdateAuthCodeInput{
		Code:              &newCode,
		IsAuthLimit:       &newLimit,
		AuthorizationDays: &newDays,
	})
	if err != nil {
		t.Fatalf("edit auth code: %v", err)
	}
	decodedUpdated, err := shared.DecryptActiveCode(updated.AuthCode)
	if err != nil {
		t.Fatalf("decrypt edited auth code: %v", err)
	}
	if decodedUpdated.ISMProtectedID != newCode || decodedUpdated.AuthorizationDays != 90 || decodedUpdated.IsAuthLimit != 1 {
		t.Fatalf("edited fields mismatch: %+v", decodedUpdated)
	}

	if err := svc.DeleteAuthCode(admin.Uuid, record.ID); err != nil {
		t.Fatalf("delete auth code: %v", err)
	}
	list, err = svc.ListAuthCodes(admin.Uuid)
	if err != nil || len(list) != 0 {
		t.Fatalf("expected empty list after delete: len=%d err=%v", len(list), err)
	}
	updatedUser, err = svc.Repo.FindUserByUUID(admin.Uuid)
	if err != nil || updatedUser.CodeCount != 0 {
		t.Fatalf("expected CodeCount=0 after delete, got %+v err=%v", updatedUser, err)
	}
}

func TestOEMLicenseGenerateUploadAndStaticFile(t *testing.T) {
	svc := newTestService(t)
	admin, _, err := svc.Login("sfairy", "fcx6041246")
	if err != nil {
		t.Fatalf("login admin: %v", err)
	}
	data, oem, err := svc.LicenseFile()
	if err != nil {
		t.Fatalf("generate default license.lic: %v", err)
	}
	if len(data) == 0 || oem.AuthCode == "" || oem.SystemName == "" {
		t.Fatalf("unexpected default license: %+v", oem)
	}
	decodedDefault, err := shared.DecryptOEMLicenseBytes(data)
	if err != nil || decodedDefault.SystemName != oem.SystemName {
		t.Fatalf("default license.lic roundtrip failed: %v", err)
	}

	custom := shared.OEMLicense{
		AuthSecretContent: "custom-oem-content",
		AuthSecretKey:     "custom-key",
		AuthCode:          "OEM-TEST-001",
		SystemName:        "测试 OEM 系统",
		SystemUrl:         "https://oem.example.com",
		SystemDynamicUrl:  "https://dyn.example.com",
		SystemAPPName:     "TestOEM",
		SystemCompany:     "测试公司",
		Copyright:         "Copyright Test",
		SystemLogo:        "/static/logo.png",
		SystemLoginBg:     "/static/login-bg.png",
		SystemBg:          "/static/bg.png",
	}
	encrypted, err := shared.EncryptOEMLicense(custom)
	if err != nil {
		t.Fatalf("encrypt custom oem: %v", err)
	}
	uploaded, err := svc.UploadCompanyLicense(admin.Uuid, []byte(encrypted))
	if err != nil {
		t.Fatalf("upload oem license.lic: %v", err)
	}
	if uploaded.SystemCompany != custom.SystemCompany || uploaded.SystemName != custom.SystemName {
		t.Fatalf("uploaded oem mismatch: %+v", uploaded)
	}
	fileData, current, err := svc.LicenseFile()
	if err != nil {
		t.Fatalf("generate current license.lic: %v", err)
	}
	decoded, err := shared.DecryptOEMLicenseBytes(fileData)
	if err != nil {
		t.Fatalf("decrypt current license.lic: %v", err)
	}
	if decoded.SystemCompany != custom.SystemCompany || decoded.AuthCode != custom.AuthCode || current.AuthCode != custom.AuthCode {
		t.Fatalf("saved oem fields mismatch: %+v", decoded)
	}
	updatedUser, err := svc.Repo.FindUserByUUID(admin.Uuid)
	if err != nil || updatedUser.LicenseCount != 1 {
		t.Fatalf("expected LicenseCount=1, got %+v err=%v", updatedUser, err)
	}
	if _, err := svc.UploadCompanyLicense(admin.Uuid, []byte("not-a-license")); err == nil {
		t.Fatal("expected invalid license.lic to fail")
	}
	if err := svc.SaveCompanyLicense(admin.Uuid, shared.OEMLicense{}); err == nil {
		t.Fatal("expected empty OEM license to fail validation")
	}
}

func decodedTime(t *testing.T, createDate string) (parsedTime time.Time) {
	t.Helper()
	parsed, err := shared.ParseCreateDate(createDate)
	if err != nil {
		t.Fatalf("parse create date: %v", err)
	}
	return parsed
}
