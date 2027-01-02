package handlers

import "testing"

func TestValidateSystemParamUpdates(t *testing.T) {
	if err := validateSystemParamUpdates("web", map[string]interface{}{"httpport": "70000"}); err == nil {
		t.Fatal("out-of-range port must fail validation")
	}
	if err := validateSystemParamUpdates("web", map[string]interface{}{"httpport": "8081"}); err != nil {
		t.Fatalf("valid port rejected: %v", err)
	}
	if err := validateSystemParamUpdates("web", map[string]interface{}{"enablehttps": "maybe"}); err == nil {
		t.Fatal("invalid bool must fail validation")
	}
	if err := validateSystemParamUpdates("time", map[string]interface{}{"timezone": "Not/AZone"}); err == nil {
		t.Fatal("invalid timezone must fail validation")
	}
	if err := validateSystemParamUpdates("time", map[string]interface{}{"timezone": "Asia/Shanghai"}); err != nil {
		t.Fatalf("valid timezone rejected: %v", err)
	}
	if err := validateSystemParamUpdates("history", map[string]interface{}{"HistoryRecordDbType": 9}); err == nil {
		t.Fatal("invalid history db type must fail validation")
	}
	if err := validateSystemParamUpdates("web", map[string]interface{}{"enablehttps": true}); err == nil {
		t.Fatal("https without cert/key must fail validation")
	}
}
