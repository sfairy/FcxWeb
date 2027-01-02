package middleware

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestStoreClientIPIgnoresSpoofedHeader(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/store/v1/setup/admin", nil)
	req.RemoteAddr = "203.0.113.10:5555"
	req.Header.Set("X-Forwarded-For", "127.0.0.1")
	if got := ClientIP(req, ""); got != "203.0.113.10" {
		t.Fatalf("expected direct peer IP, got %q", got)
	}
	if got := DirectIP(req); got != "203.0.113.10" {
		t.Fatalf("direct IP mismatch: %q", got)
	}
}

func TestStoreClientIPWithTrustedProxy(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "10.0.0.2:443"
	req.Header.Set("X-Forwarded-For", "198.51.100.7")
	if got := ClientIP(req, "10.0.0.0/8"); got != "198.51.100.7" {
		t.Fatalf("expected forwarded IP via trusted proxy, got %q", got)
	}
	if got := ClientIP(req, ""); got != "10.0.0.2" {
		t.Fatalf("without trusted proxy must use peer, got %q", got)
	}
}
