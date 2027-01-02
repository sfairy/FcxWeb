package repository

import (
	"path/filepath"
	"testing"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"fcxweb/store/internal/models"
)

func TestOpenMigratesLegacySingleTenantSchema(t *testing.T) {
	dbPath := filepath.Join(t.TempDir(), "legacy-store.db")
	legacy, err := gorm.Open(sqlite.Open(dbPath), &gorm.Config{})
	if err != nil {
		t.Fatalf("open legacy db: %v", err)
	}
	legacyDDL := []string{
		"CREATE TABLE `users` (`uuid` text PRIMARY KEY, `name` text NOT NULL, `email` text, `password_hash` text NOT NULL, `code_count` integer NOT NULL DEFAULT 0, `license_count` integer NOT NULL DEFAULT 0, `created_at` datetime, `updated_at` datetime)",
		"INSERT INTO `users` (`uuid`, `name`, `email`, `password_hash`, `code_count`, `license_count`) VALUES ('legacy-user-uuid', 'legacy', 'legacy@example.com', 'hash', 0, 0)",
		"CREATE TABLE `company_licenses` (`id` integer PRIMARY KEY AUTOINCREMENT, `auth_secret_content` text, `auth_secret_key` text, `auth_code` text, `system_name` text, `system_url` text, `system_dynamic_url` text, `system_app_name` text, `system_company` text, `copyright` text, `system_logo` text, `system_login_bg` text, `system_bg` text, `created_at` datetime, `updated_at` datetime)",
		"INSERT INTO `company_licenses` (`auth_code`, `system_name`) VALUES ('LEGACY-OEM', 'Legacy OEM')",
	}
	for _, stmt := range legacyDDL {
		if err := legacy.Exec(stmt).Error; err != nil {
			t.Fatalf("seed legacy schema: %v", err)
		}
	}
	sqlDB, err := legacy.DB()
	if err != nil {
		t.Fatalf("legacy db handle: %v", err)
	}
	_ = sqlDB.Close()

	repo, err := Open(dbPath)
	if err != nil {
		t.Fatalf("Open legacy db failed: %v", err)
	}
	if err := repo.RunMigrations("admin"); err != nil {
		t.Fatalf("RunMigrations failed: %v", err)
	}

	var user models.User
	if err := repo.DB.Where("uuid = ?", "legacy-user-uuid").First(&user).Error; err != nil {
		t.Fatalf("load legacy user: %v", err)
	}
	if !user.IsAdmin {
		t.Fatal("legacy user with no admin should be promoted to admin")
	}
	var license models.CompanyLicense
	if err := repo.DB.Where("id = ?", 1).First(&license).Error; err != nil {
		t.Fatalf("load legacy license: %v", err)
	}
	if license.UserUUID != "legacy-user-uuid" {
		t.Fatalf("legacy license user_uuid = %q, want legacy-user-uuid", license.UserUUID)
	}
	for _, table := range []string{"user_sessions", "system_auth_codes", "audit_logs", "store_settings"} {
		if !repo.DB.Migrator().HasTable(table) {
			t.Fatalf("expected migrated table %s", table)
		}
	}
}
