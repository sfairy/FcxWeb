package models

import (
	"reflect"
	"testing"
)

func TestParseRoleOperationPermissionLegacyComma(t *testing.T) {
	got := ParseRoleOperationPermission("add,edit,delete,view")
	want := map[string][]string{"*": {"add", "edit", "delete", "view"}}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("legacy comma parse mismatch: %#v", got)
	}
}

func TestParseRoleOperationPermissionJSON(t *testing.T) {
	raw := `{"\/Application":["view"],"\/DataRecipe":["view","create","execute","approve"],"\/AlarmStrategy\/ModelTrigger":["update"]}`
	got := ParseRoleOperationPermission(raw)
	if !reflect.DeepEqual(got["/Application"], []string{"view"}) {
		t.Fatalf("/Application mismatch: %#v", got)
	}
	if !reflect.DeepEqual(got["/DataRecipe"], []string{"view", "add", "execute", "approve"}) {
		t.Fatalf("/DataRecipe mismatch: %#v", got["/DataRecipe"])
	}
	if !reflect.DeepEqual(got["/AlarmStrategy/ModelTrigger"], []string{"edit"}) {
		t.Fatalf("alias update→edit mismatch: %#v", got["/AlarmStrategy/ModelTrigger"])
	}
}

func TestParseRoleOperationPermissionDropsUnsupportedOps(t *testing.T) {
	got := ParseRoleOperationPermission(`{"*":["view","export","import","execute"]}`)
	want := map[string][]string{"*": {"view", "execute"}}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("unsupported ops must be dropped: %#v", got)
	}
}

func TestParseRoleMenuPermission(t *testing.T) {
	got := ParseRoleMenuPermission(`["\/Application","\/Reporting\/DataHistory"]`)
	if !reflect.DeepEqual(got, []string{"/Application", "/Reporting/DataHistory"}) {
		t.Fatalf("menu parse mismatch: %#v", got)
	}
	if got := ParseRoleMenuPermission("*"); !reflect.DeepEqual(got, []string{"*"}) {
		t.Fatalf("wildcard menu mismatch: %#v", got)
	}
}

func TestParseRoleDevicePermission(t *testing.T) {
	perm := ParseRoleDevicePermission(`{"device_ids":["DevA","devb"],"all":false}`)
	if !perm.DeviceIds["deva"] || !perm.DeviceIds["devb"] || perm.All {
		t.Fatalf("device permission parse mismatch: %#v", perm)
	}
	all := ParseRoleDevicePermission("*")
	if !all.All {
		t.Fatal("wildcard device permission must set All")
	}
}

func TestFlattenOperationPermissionStable(t *testing.T) {
	got := FlattenOperationPermission(map[string][]string{
		"/DataRecipe": {"execute", "view"},
		"*":           {"edit", "add"},
	})
	want := []string{"*:add", "*:edit", "/DataRecipe:execute", "/DataRecipe:view"}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("flatten mismatch: %#v", got)
	}
}
