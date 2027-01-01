package ismfunc

import (
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
	"time"

	"fcxweb/backend/internal/protocol/common"
)

func TestExecCommandWhitelist(t *testing.T) {
	out, err := ExecCommand("echo hello-script")
	if err != nil {
		t.Fatalf("echo failed: %v", err)
	}
	if strings.TrimSpace(out) != "hello-script" {
		t.Fatalf("unexpected output %q", out)
	}
	if _, err := ExecCommand("rm -rf /tmp/x"); err == nil {
		t.Fatal("expected whitelist rejection")
	}
	if _, err := ExecCommand("echo hi; id"); err == nil {
		t.Fatal("expected metachar rejection")
	}
	if _, err := ExecCommand(""); err == nil {
		t.Fatal("expected empty command error")
	}
}

func TestSplitCommandArgs(t *testing.T) {
	got, err := splitCommandArgs(`ffmpeg -i "a b.mp4" 'c d'`)
	if err != nil {
		t.Fatal(err)
	}
	want := []string{"ffmpeg", "-i", "a b.mp4", "c d"}
	if !reflect.DeepEqual(got, want) {
		t.Fatalf("got %v want %v", got, want)
	}
}

func TestRequestRESTApi(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		if request.Method != http.MethodPost {
			t.Errorf("method=%s", request.Method)
		}
		apiList := make([]byte, 64)
		apiValue, _ := request.Body.Read(apiList)
		writer.WriteHeader(200)
		_, _ = writer.Write([]byte("ok:" + string(apiList[:apiValue])))
	}))
	defer srv.Close()
	got, err := RequestRESTApi("post", srv.URL, "ping")
	if err != nil {
		t.Fatal(err)
	}
	if got != "ok:ping" {
		t.Fatalf("got %q", got)
	}
	if _, err := RequestRESTApi("GET", "ftp://example.com", ""); err == nil {
		t.Fatal("expected scheme rejection")
	}
	if _, err := RequestRESTApi("TRACE", srv.URL, ""); err == nil {
		t.Fatal("expected method rejection")
	}
}

func TestControlNoticeActions(t *testing.T) {
	cancel, ch := common.SubscribeControlNotice("app_page")
	defer cancel()
	if err := ISMGoAppPage("/monitor"); err != nil {
		t.Fatal(err)
	}
	select {
	case actionsValue := <-ch:
		if !strings.Contains(actionsValue.Payload, "/monitor") || actionsValue.Source != "ism-script" {
			t.Fatalf("bad notice %+v", actionsValue)
		}
	case <-time.After(time.Second):
		t.Fatal("timeout waiting app_page notice")
	}
	currentCancel, currentCh := common.SubscribeControlNotice("speaker")
	defer currentCancel()
	if err := ISMSpeeker("alarm text"); err != nil {
		t.Fatal(err)
	}
	select {
	case currentActionsValue := <-currentCh:
		if !strings.Contains(currentActionsValue.Payload, "alarm text") {
			t.Fatalf("bad notice %+v", currentActionsValue)
		}
	case <-time.After(time.Second):
		t.Fatal("timeout waiting speaker notice")
	}
	if err := ISMGoAppPage(" "); err == nil {
		t.Fatal("expected empty page error")
	}
	if err := ISMSpeeker(""); err == nil {
		t.Fatal("expected empty text error")
	}
}
