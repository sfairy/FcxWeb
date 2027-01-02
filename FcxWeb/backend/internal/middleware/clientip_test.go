package middleware

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestClientIPIgnoresForwardedHeadersByDefault(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "203.0.113.10:5555"
	req.Header.Set("X-Forwarded-For", "127.0.0.1")
	req.Header.Set("X-Real-IP", "127.0.0.1")
	if got := ClientIPWithTrustedProxies(req, nil); got != "203.0.113.10" {
		t.Fatalf("expected direct peer IP, got %q", got)
	}
	if got := DirectIP(req); got != "203.0.113.10" {
		t.Fatalf("direct IP mismatch: %q", got)
	}
}

func TestClientIPUntrustedPeerCannotSpoof(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/", nil)
	req.RemoteAddr = "203.0.113.10:5555"
	req.Header.Set("X-Forwarded-For", "127.0.0.1")
	if got := ClientIPWithTrustedProxies(req, []string{"10.0.0.0/8"}); got != "203.0.113.10" {
		t.Fatalf("untrusted peer must not be able to spoof, got %q", got)
	}
}

func TestClientIPResolvesChainFromTrustedProxy(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "10.0.0.5:443"
	req.Header.Set("X-Forwarded-For", "198.51.100.7, 10.0.0.9")
	if got := ClientIPWithTrustedProxies(req, []string{"10.0.0.0/8"}); got != "198.51.100.7" {
		t.Fatalf("expected first untrusted address, got %q", got)
	}
}

func TestClientIPAllTrustedChainFallsBackToPeer(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "10.0.0.5:443"
	req.Header.Set("X-Forwarded-For", "10.0.0.9")
	if got := ClientIPWithTrustedProxies(req, []string{"10.0.0.0/8"}); got != "10.0.0.5" {
		t.Fatalf("expected peer fallback, got %q", got)
	}
}

func TestTrustedProxiesFromEnv(t *testing.T) {
	t.Setenv("FCXWEB_TRUSTED_PROXIES", "127.0.0.1, 10.0.0.0/8")
	req := httptest.NewRequest(http.MethodGet, "/", nil)
	req.RemoteAddr = "127.0.0.1:8080"
	req.Header.Set("X-Forwarded-For", "203.0.113.99")
	if got := ClientIP(req); got != "203.0.113.99" {
		t.Fatalf("expected forwarded client IP via trusted local proxy, got %q", got)
	}
}
