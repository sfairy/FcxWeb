package routers

import (
	"strings"
	"testing"
)

func TestLegacyCommaOperatorPermissions(t *testing.T) {
	perm := parseRolePermission("add,edit,delete,view")
	ops := perm["*"]
	if len(ops) != 4 {
		t.Fatalf("legacy comma string must expand to wildcard ops, got %#v", perm)
	}
	// Operator 拥有基础四操作：DataRecipe 的 Import→edit、Export→view 放行；
	// Execute→execute、Approve→approve 不在旧权限内，必须拒绝。
	cases := []struct {
		controller, action, path string
		want                     bool
	}{
		{"DataRecipe", "List", "/DataRecipe/List", true},
		{"DataRecipe", "ImportExcel", "/DataRecipe/Import", true},
		{"DataRecipe", "ExportExcel", "/DataRecipe/Export", true},
		{"DataRecipe", "Execute", "/DataRecipe/Execute", false},
		{"DataRecipe", "Approve", "/DataRecipe/Approve", false},
		{"DeviceLibrary", "GetRealData", "/getRealData", true},
	}
	for _, c := range cases {
		if got := hasAPIOperationPermission(perm, c.controller, c.action, c.path); got != c.want {
			t.Errorf("%s/%s want %v got %v", c.controller, c.action, c.want, got)
		}
	}
}

func TestMenuPathPermissionModel(t *testing.T) {
	perm := parseRolePermission(`{"\/Application":["view"]}`)
	if !hasAPIOperationPermission(perm, "DisplayModel", "ModelList", "/displayModelList") {
		t.Fatal("User with /Application:view should access DisplayModel list mapped to /Application")
	}
	if hasAPIOperationPermission(perm, "DataRecipe", "List", "/DataRecipe/List") {
		t.Fatal("User must not access DataRecipe")
	}
	if hasAPIOperationPermission(perm, "DeviceLibrary", "GetRealData", "/getRealData") {
		t.Fatal("User must not access DeviceLibrary")
	}
	if hasAPIOperationPermission(perm, "DisplayModel", "ModelEdit", "/displayModelEdit") {
		t.Fatal("view permission must not allow edit")
	}
}

func TestGuestMultiMenuViewPermissions(t *testing.T) {
	perm := parseRolePermission(`{"\/AlarmStrategy":["view"],"\/AlarmStrategy\/ModelTrigger":["view"]}`)
	if !hasAPIOperationPermission(perm, "Alarm", "GetAlarmTriggerList", "/GetAlarmTriggerList") {
		t.Fatal("guest should view alarm strategy")
	}
	if hasAPIOperationPermission(perm, "Alarm", "AlarmTriggerEdit", "/AlarmTriggerEdit") {
		t.Fatal("guest view must not allow edit")
	}
	if hasAPIOperationPermission(perm, "DataRecipe", "List", "/DataRecipe/List") {
		t.Fatal("guest must not access unassigned menu")
	}
}

func TestAdminWildcardDefault(t *testing.T) {
	perm := defaultAdminPermission()
	for _, action := range []string{"add", "edit", "delete", "view"} {
		if !hasAPIOperationPermission(perm, "DeviceLibrary", "MonitorTree", "/monitortree") {
			t.Fatalf("admin wildcard should pass %s", action)
			break
		}
	}
	if hasAPIOperationPermission(perm, "DataRecipe", "Execute", "/DataRecipe/Execute") {
		t.Fatal("legacy admin four-op wildcard must not grant execute")
	}
}

func TestEveryRouteResolvesMenuOrExempt(t *testing.T) {
	count := 0
	for _, entry := range originalRoutes {
		for _, mapping := range strings.Split(entry.Mapping, ";") {
			parts := strings.SplitN(strings.TrimSpace(mapping), ":", 2)
			if len(parts) != 2 {
				continue
			}
			action := strings.TrimSpace(parts[1])
			menu, op := lookupAPIPermission(entry.Controller, action, entry.Path)
			switch op {
			case "view", "add", "edit", "delete", "execute", "approve":
			default:
				t.Fatalf("route %s/%s has invalid op %q", entry.Controller, action, op)
			}
			if menu == "" && !permissionExemptRoute(entry.Controller, action, entry.Path) {
				t.Fatalf("route %s/%s not exempt and has no menu path", entry.Controller, action)
			}
			count++
		}
	}
	if count < 500 {
		t.Fatalf("expected full route coverage, got %d", count)
	}
}
