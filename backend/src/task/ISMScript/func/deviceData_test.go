package ismfunc

import (
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
	"time"

	"ISMServer/protocol/common"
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
		items := make([]byte, 64)
		value, _ := request.Body.Read(items)
		writer.WriteHeader(200)
		_, _ = writer.Write([]byte("ok:" + string(items[:value])))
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
	case value := <-ch:
		if !strings.Contains(value.Payload, "/monitor") || value.Source != "ism-script" {
			t.Fatalf("bad notice %+v", value)
		}
	case <-time.After(time.Second):
		t.Fatal("timeout waiting app_page notice")
	}
	cancel2, ch2 := common.SubscribeControlNotice("speaker")
	defer cancel2()
	if err := ISMSpeeker("alarm text"); err != nil {
		t.Fatal(err)
	}
	select {
	case value2 := <-ch2:
		if !strings.Contains(value2.Payload, "alarm text") {
			t.Fatalf("bad notice %+v", value2)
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
