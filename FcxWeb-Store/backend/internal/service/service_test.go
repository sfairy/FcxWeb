package service_test

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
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
		DataDir:      t.TempDir(),
		DatabasePath: ":memory:",
		SetupToken:   "setup-secret-token",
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

func setupAdmin(t *testing.T, svc *service.Service) (*service.Service, string) {
	t.Helper()
	_, token, err := svc.SetupAdmin("setup-secret-token", "root", "root@example.com", "AdminPass123", "127.0.0.1", "test")
	if err != nil {
		t.Fatalf("setup admin: %v", err)
	}
	return svc, token
}

func TestSetupAdminAndSessions(t *testing.T) {
	svc := newTestService(t)
	if has, err := svc.HasAdmin(); err != nil || has {
		t.Fatalf("new db must not have admin: has=%v err=%v", has, err)
	}
	if _, _, err := svc.SetupAdmin("wrong", "root", "root@example.com", "AdminPass123", "127.0.0.1", "test"); !errors.Is(err, service.ErrInvalidSetupToken) {
		t.Fatalf("expected invalid setup token, got %v", err)
	}
	admin, token, err := svc.SetupAdmin("setup-secret-token", "root", "root@example.com", "AdminPass123", "127.0.0.1", "test")
	if err != nil {
		t.Fatalf("setup admin: %v", err)
	}
	if !admin.IsAdmin || token == "" {
		t.Fatalf("unexpected admin: %+v token=%q", admin, token)
	}
	if _, _, err := svc.SetupAdmin("setup-secret-token", "root2", "root2@example.com", "AdminPass123", "127.0.0.1", "test"); !errors.Is(err, service.ErrAlreadyInitialized) {
		t.Fatalf("expected already initialized, got %v", err)
	}
	u, sess, err := svc.AdminSessionUser(token, "127.0.0.1", "test")
	if err != nil || u.Uuid != admin.Uuid || !sess.IsAdminSession {
		t.Fatalf("admin session invalid: %v", err)
	}
	if _, _, err := svc.Login("root", "wrong-password", "127.0.0.1", "test"); !errors.Is(err, service.ErrInvalidCredentials) {
		t.Fatalf("expected invalid credentials, got %v", err)
	}
	loginUser, loginToken, err := svc.Login("root", "AdminPass123", "127.0.0.1", "test")
	if err != nil || loginUser.Uuid != admin.Uuid || loginToken == "" {
		t.Fatalf("login failed: %v", err)
	}
	if err := svc.Logout(loginToken, "127.0.0.1"); err != nil {
		t.Fatalf("logout: %v", err)
	}
	if _, _, err := svc.SessionUser(loginToken, "127.0.0.1", "test"); !errors.Is(err, service.ErrUnauthorized) {
		t.Fatalf("logged out token must be rejected, got %v", err)
	}
}

func TestRegisterSettingsAndIsolation(t *testing.T) {
	svc, _ := setupAdmin(t, newTestService(t))
	if _, err := svc.Register("alice", "AlicePass123", "alice@example.com", "CODE", "127.0.0.1"); !errors.Is(err, service.ErrRegistrationClosed) {
		t.Fatalf("default registration must be closed, got %v", err)
	}
	if _, err := svc.UpdateSettings("root", true, "", "127.0.0.1"); err != nil {
		t.Fatalf("update settings: %v", err)
	}
	if _, err := svc.Register("alice", "AlicePass123", "alice@example.com", "", "127.0.0.1"); !errors.Is(err, service.ErrInvalidWelcomeCode) {
		t.Fatalf("empty welcome code must reject registration, got %v", err)
	}
	if _, err := svc.UpdateSettings("root", true, "WELCOME-1", "127.0.0.1"); err != nil {
		t.Fatalf("update settings: %v", err)
	}
	a, err := svc.Register("alice", "AlicePass123", "alice@example.com", "welcome-1", "127.0.0.1")
	if err != nil {
		t.Fatalf("register alice: %v", err)
	}
	b, err := svc.Register("bob", "BobPass123", "bob@example.com", "WELCOME-1", "127.0.0.1")
	if err != nil {
		t.Fatalf("register bob: %v", err)
	}
	if _, err := svc.Register("ALICE", "AlicePass123", "alice2@example.com", "WELCOME-1", "127.0.0.1"); !errors.Is(err, service.ErrUserExists) {
		t.Fatalf("case-insensitive duplicate must fail, got %v", err)
	}
	// 用户 A/B OEM 隔离与 static/company/license.lic 静态文件。
	if err := svc.SaveCompanyLicense(a.Uuid, shared.OEMLicense{
		AuthSecretContent: "secret-a", AuthSecretKey: "key-a", AuthCode: "A-CODE",
		SystemName: "A系统", SystemCompany: "A公司", SystemAPPName: "OA",
	}); err != nil {
		t.Fatalf("save alice oem: %v", err)
	}
	if err := svc.SaveCompanyLicense(b.Uuid, shared.OEMLicense{
		AuthSecretContent: "secret-b", AuthSecretKey: "key-b", AuthCode: "B-CODE",
		SystemName: "B系统", SystemCompany: "B公司", SystemAPPName: "OB",
	}); err != nil {
		t.Fatalf("save bob oem: %v", err)
	}
	oemA, err := svc.GetCompanyLicense(a.Uuid)
	if err != nil || oemA.SystemName != "A系统" || oemA.SystemCompany != "A公司" {
		t.Fatalf("alice oem mismatch: %+v %v", oemA, err)
	}
	oemB, err := svc.GetCompanyLicense(b.Uuid)
	if err != nil || oemB.SystemName != "B系统" {
		t.Fatalf("bob oem mismatch: %+v %v", oemB, err)
	}
	// 保存 OEM 不再自动覆盖共享 static/company/license.lic；按租户下载隔离且带签名。
	staticPath := filepath.Join(svc.Config.DataDir, "static", "company", "license.lic")
	if _, err := os.Stat(staticPath); !os.IsNotExist(err) {
		t.Fatalf("shared static license must not be auto-written on save, stat err=%v", err)
	}
	dataA, _, err := svc.LicenseFileForUser(a.Uuid)
	if err != nil {
		t.Fatalf("alice license file: %v", err)
	}
	dataB, _, err := svc.LicenseFileForUser(b.Uuid)
	if err != nil {
		t.Fatalf("bob license file: %v", err)
	}
	if !strings.HasPrefix(string(dataA), shared.EnvelopePrefix+".") || !strings.HasPrefix(string(dataB), shared.EnvelopePrefix+".") {
		t.Fatalf("license.lic must be signed envelope")
	}
	decodedA, err := shared.DecryptOEMLicenseBytesPolicy(dataA, svc.TrustedPublicKeys())
	if err != nil || decodedA.SystemName != "A系统" {
		t.Fatalf("alice license decode failed: %+v %v", decodedA, err)
	}
	decodedB, err := shared.DecryptOEMLicenseBytesPolicy(dataB, svc.TrustedPublicKeys())
	if err != nil || decodedB.SystemName != "B系统" {
		t.Fatalf("bob license decode failed: %+v %v", decodedB, err)
	}
	if _, err := shared.DecryptOEMLicenseBytesPolicy(dataA, svc.TrustedPublicKeys()); err != nil || decodedA.SystemName == decodedB.SystemName {
		t.Fatalf("tenant licenses must not be mixed")
	}
}

func TestAdminAuthCodeCrossUserAndEdit(t *testing.T) {
	svc, adminToken := setupAdmin(t, newTestService(t))
	admin, _, err := svc.SessionUser(adminToken, "127.0.0.1", "test")
	if err != nil {
		t.Fatalf("session: %v", err)
	}
	bob, err := svc.CreateAccount(admin.Uuid, "bob", "bob@example.com", "BobPass123", false, "127.0.0.1")
	if err != nil {
		t.Fatalf("create bob: %v", err)
	}
	record, err := svc.CreateAuthCodeWithAudit(admin.Uuid, bob.Uuid, "19FE77F079693247", "FcxWeb", 1, 30, "127.0.0.1")
	if err != nil {
		t.Fatalf("admin create auth code for bob: %v", err)
	}
	if record.UserUuid != bob.Uuid {
		t.Fatalf("record owner = %q, want %q", record.UserUuid, bob.Uuid)
	}
	if !strings.HasPrefix(record.AuthCode, shared.EnvelopePrefix+".") {
		t.Fatalf("store generated auth code must be signed envelope: %s", record.AuthCode)
	}
	original, err := shared.DecryptActiveCodePolicy(record.AuthCode, svc.TrustedPublicKeys())
	if err != nil {
		t.Fatalf("decode original auth code: %v", err)
	}
	bobCodes, err := svc.ListAuthCodes(bob.Uuid)
	if err != nil || len(bobCodes) != 1 || bobCodes[0].ID != record.ID {
		t.Fatalf("bob auth codes mismatch: %+v %v", bobCodes, err)
	}
	if codes, err := svc.ListAuthCodes(admin.Uuid); err != nil || len(codes) != 0 {
		t.Fatalf("admin must not see bob code in own list: %+v %v", codes, err)
	}
	audits, _, err := svc.ListAudits("authcode.create", admin.Uuid, bob.Uuid, 1, 20)
	if err != nil || len(audits) == 0 {
		t.Fatalf("missing admin create audit: %+v %v", audits, err)
	}

	newCode := "A1B2C3D4E5F60718"
	newDays := 90
	newLimit := 1
	updated, err := svc.EditAuthCodeWithAudit(admin.Uuid, bob.Uuid, record.ID, service.UpdateAuthCodeInput{
		Code:              &newCode,
		AuthorizationDays: &newDays,
		IsAuthLimit:       &newLimit,
	}, "127.0.0.1")
	if err != nil {
		t.Fatalf("admin edit auth code: %v", err)
	}
	if updated.Code != newCode || updated.AuthorizationDays != 90 || updated.IsAuthLimit != 1 {
		t.Fatalf("updated record mismatch: %+v", updated)
	}
	if !strings.HasPrefix(updated.AuthCode, shared.EnvelopePrefix+".") {
		t.Fatalf("edited auth code must be signed envelope")
	}
	decoded, err := shared.DecryptActiveCodePolicy(updated.AuthCode, svc.TrustedPublicKeys())
	if err != nil {
		t.Fatalf("decode edited auth code: %v", err)
	}
	if decoded.ISMProtectedID != newCode || decoded.AuthorizationDays != 90 {
		t.Fatalf("decoded edited payload mismatch: %+v", decoded)
	}
	if decoded.CreateDate != original.CreateDate {
		t.Fatalf("edit must preserve create date: got %q want %q", decoded.CreateDate, original.CreateDate)
	}

	zeroDays := 0
	if _, err := svc.EditAuthCodeWithAudit(admin.Uuid, bob.Uuid, record.ID, service.UpdateAuthCodeInput{
		AuthorizationDays: &zeroDays,
		IsAuthLimit:       &newLimit,
	}, "127.0.0.1"); err == nil {
		t.Fatal("limited auth code with zero days must be rejected")
	}
	if _, err := svc.CreateAuthCodeWithAudit(admin.Uuid, bob.Uuid, "B2C451737492755E", "FcxWeb", 1, 0, "127.0.0.1"); err == nil {
		t.Fatal("limited create with zero days must be rejected")
	}

	if err := svc.DeleteAuthCodeWithAudit(admin.Uuid, bob.Uuid, record.ID, "127.0.0.1"); err != nil {
		t.Fatalf("admin delete auth code: %v", err)
	}
	if codes, err := svc.ListAuthCodes(bob.Uuid); err != nil || len(codes) != 0 {
		t.Fatalf("bob codes after delete: %+v %v", codes, err)
	}
	bobAfter, err := svc.GetAccount(bob.Uuid)
	if err != nil || bobAfter.CodeCount != 0 {
		t.Fatalf("bob code count after delete: %+v %v", bobAfter, err)
	}
}

func TestListCompanyLicensesCoversAllUsersAndIsolates(t *testing.T) {
	svc, adminToken := setupAdmin(t, newTestService(t))
	admin, _, err := svc.SessionUser(adminToken, "127.0.0.1", "test")
	if err != nil {
		t.Fatalf("session: %v", err)
	}
	bob, err := svc.CreateAccount(admin.Uuid, "bob", "bob@example.com", "BobPass123", false, "127.0.0.1")
	if err != nil {
		t.Fatalf("create bob: %v", err)
	}
	// 模拟存量用户没有 OEM 行：管理员列表仍应覆盖并补建默认配置。
	if err := svc.Repo.DeleteCompanyLicense(bob.Uuid); err != nil {
		t.Fatalf("delete bob license: %v", err)
	}
	rows, err := svc.ListCompanyLicenses()
	if err != nil {
		t.Fatalf("list company licenses: %v", err)
	}
	if len(rows) != 2 {
		t.Fatalf("expected 2 rows for all users, got %d: %+v", len(rows), rows)
	}
	found := map[string]map[string]interface{}{}
	for _, row := range rows {
		found[row["userUuid"].(string)] = row
	}
	if found[bob.Uuid] == nil || found[bob.Uuid]["userName"] != "bob" {
		t.Fatalf("missing bob row with user name: %+v", found[bob.Uuid])
	}
	// 默认 OEM 配置不再包含旧版授权参数（授权码/密钥/密文）。
	if found[bob.Uuid]["authSecretKey"] != "" || found[bob.Uuid]["authSecretContent"] != "" || found[bob.Uuid]["authCode"] != "" {
		t.Fatalf("default oem must not carry legacy auth fields: %+v", found[bob.Uuid])
	}
	adminOemBefore, err := svc.GetCompanyLicense(admin.Uuid)
	if err != nil {
		t.Fatalf("get admin oem: %v", err)
	}

	logo := "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAFgwJ/lQnS7wAAAABJRU5ErkJggg=="
	bobOem := shared.OEMLicense{
		AuthSecretContent: "secret-b", AuthSecretKey: "key-b", AuthCode: "B-CODE",
		SystemName: "B系统", SystemCompany: "B公司", SystemAPPName: "OB",
		SystemUrl: "https://b.example.com", SystemDynamicUrl: "https://b.example.com/dyn",
		Copyright: "B Copyright", SystemLogo: logo,
	}
	if err := svc.SaveCompanyLicenseWithAudit(admin.Uuid, bob.Uuid, bobOem, "127.0.0.1"); err != nil {
		t.Fatalf("admin save bob oem: %v", err)
	}
	gotBob, err := svc.GetCompanyLicense(bob.Uuid)
	if err != nil || gotBob.SystemName != "B系统" || gotBob.SystemLogo != logo || gotBob.SystemDynamicUrl != "https://b.example.com/dyn" {
		t.Fatalf("bob oem mismatch: %+v %v", gotBob, err)
	}
	// 存量数据中若仍存在旧版敏感字段，管理员列表必须脱敏展示。
	rowsAfterSave, err := svc.ListCompanyLicenses()
	if err != nil {
		t.Fatalf("list company licenses after save: %v", err)
	}
	for _, row := range rowsAfterSave {
		if row["userUuid"] == bob.Uuid &&
			(row["authSecretKey"] != "******" || row["authSecretContent"] != "******") {
			t.Fatalf("sensitive fields must be masked in admin list: %+v", row)
		}
	}
	adminOemAfter, err := svc.GetCompanyLicense(admin.Uuid)
	if err != nil || adminOemAfter.SystemName != adminOemBefore.SystemName || adminOemAfter.AuthCode != adminOemBefore.AuthCode {
		t.Fatalf("admin oem must not be changed by editing bob: before=%+v after=%+v err=%v", adminOemBefore, adminOemAfter, err)
	}
	audits, _, err := svc.ListAudits("oem.save", admin.Uuid, bob.Uuid, 1, 20)
	if err != nil || len(audits) == 0 {
		t.Fatalf("missing admin oem save audit: %+v %v", audits, err)
	}

	// 生成的 license.lic 可重新导入（兼容无签名旧格式与签名信封）。
	data, ownerData, err := svc.LicenseFileForUser(bob.Uuid)
	if err != nil || ownerData.SystemName != "B系统" {
		t.Fatalf("license file for bob: %+v %v", ownerData, err)
	}
	uploaded, err := svc.UploadCompanyLicenseWithAudit(admin.Uuid, admin.Uuid, data, "127.0.0.1")
	if err != nil || uploaded.SystemLogo != logo {
		t.Fatalf("upload signed license to admin: %+v %v", uploaded, err)
	}
	if _, err := svc.UploadCompanyLicenseWithAudit(admin.Uuid, bob.Uuid, []byte("not-a-signed-license"), "127.0.0.1"); err == nil {
		t.Fatal("unsigned uploaded license must be rejected")
	}

	// 校验图片字段协议与体积上限。
	badOem := bobOem
	badOem.SystemLogo = "data:text/html;base64,PHNjcmlwdD4="
	if err := svc.SaveCompanyLicenseWithAudit(admin.Uuid, bob.Uuid, badOem, "127.0.0.1"); err == nil {
		t.Fatal("non-image data URL must be rejected")
	}
	tooBig := bobOem
	tooBig.SystemLoginBg = "data:image/png;base64," + strings.Repeat("A", 4<<20)
	if err := svc.SaveCompanyLicenseWithAudit(admin.Uuid, bob.Uuid, tooBig, "127.0.0.1"); err == nil {
		t.Fatal("oversized background image must be rejected")
	}
}

func TestUnsignedAuthCodeAndAdminGuards(t *testing.T) {
	svc, adminToken := setupAdmin(t, newTestService(t))
	admin, _, err := svc.SessionUser(adminToken, "127.0.0.1", "test")
	if err != nil {
		t.Fatalf("session: %v", err)
	}
	record, err := svc.CreateAuthCode(admin.Uuid, "B2C451737492755E", "FcxWeb", 1, 30)
	if err != nil {
		t.Fatalf("create auth code: %v", err)
	}
	if !strings.HasPrefix(record.AuthCode, shared.EnvelopePrefix+".") {
		t.Fatalf("auth code must be signed envelope, got %q", record.AuthCode)
	}
	decoded, err := shared.DecryptActiveCodePolicy(record.AuthCode, svc.TrustedPublicKeys())
	if err != nil {
		t.Fatalf("decrypt auth code: %v", err)
	}
	if decoded.ISMProtectedID != "B2C451737492755E" || decoded.AuthorizationDays != 30 {
		t.Fatalf("decoded mismatch: %+v", decoded)
	}
	create := time.Now()
	if state := shared.Evaluate(&decoded, "B2C451737492755E", create); !state.Licensed {
		t.Fatalf("valid code rejected: %+v", state)
	}
	if state := shared.Evaluate(&decoded, "910A58D4D5B86BDD", create); state.Licensed {
		t.Fatal("wrong machine code must fail")
	}
	if _, err := svc.CreateAccount(admin.Uuid, "bob", "bob@example.com", "BobPass123", false, "127.0.0.1"); err != nil {
		t.Fatalf("create account: %v", err)
	}
	if err := svc.DeleteAccount(admin.Uuid, admin.Uuid, true, "127.0.0.1"); !errors.Is(err, service.ErrSelfOperation) && !errors.Is(err, service.ErrLastAdmin) {
		t.Fatalf("admin self delete must fail, got %v", err)
	}
	if _, err := svc.SetAccountActive(admin.Uuid, admin.Uuid, false, "127.0.0.1"); !errors.Is(err, service.ErrSelfOperation) && !errors.Is(err, service.ErrLastAdmin) {
		t.Fatalf("admin self deactivate must fail, got %v", err)
	}
}
