package routers

import (
	"strings"
	"testing"
)

func TestEveryRouteHasExplicitOperation(t *testing.T) {
	if len(originalRoutes) == 0 {
		t.Fatal("no routes loaded")
	}
	missing := []string{}
	for _, entry := range originalRoutes {
		for _, mapping := range strings.Split(entry.Mapping, ";") {
			parts := strings.SplitN(strings.TrimSpace(mapping), ":", 2)
			if len(parts) != 2 {
				t.Fatalf("invalid mapping %q on %s", entry.Mapping, entry.Path)
			}
			action := strings.TrimSpace(parts[1])
			if strings.TrimSpace(parts[0]) == "" {
				t.Fatalf("missing method in mapping %q on %s", entry.Mapping, entry.Path)
			}
			op := routeOperationFor(entry.Controller, action, entry.Path)
			switch op {
			case "view", "add", "edit", "delete", "execute", "approve":
			default:
				missing = append(missing, entry.Controller+"|"+action+" -> "+entry.Path)
			}
		}
	}
	if len(missing) > 0 {
		t.Fatalf("%d route mappings lack explicit op:\n%s", len(missing), strings.Join(missing, "\n"))
	}
}

func TestUnknownActionFailsClosed(t *testing.T) {
	if op := routeOperationFor("Unknown", "NoSuchAction", "/none"); op != "" {
		t.Fatalf("unknown action must map to empty op, got %q", op)
	}
}

func TestPublicWhitelistIsExact(t *testing.T) {
	if isPublicRoute("/SomeRandomAdminAction", "POST") {
		t.Fatal("unknown route must not be public")
	}
	if !isPublicRoute("/login", "POST") {
		t.Fatal("POST /login must be public")
	}
	if isPublicRoute("/login", "GET") {
		t.Fatal("GET /login must not be treated as API login")
	}
	// 原版公开系统信息接口映射为 "*"：匿名 GET/POST 均放行且响应不含敏感字段。
	if !isPublicRoute("/GetSystemParams", "POST") {
		t.Fatal("public system info route must allow anonymous POST per original contract")
	}
	if !isPublicRoute("/GetSystemNetworkInfo", "POST") || !isPublicRoute("/GetSystemDeviceInfo", "GET") {
		t.Fatal("public system info routes must allow anonymous GET/POST")
	}
}
