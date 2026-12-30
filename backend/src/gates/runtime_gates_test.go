// Package gates contains runtime acceptance probes for protocol listeners,
// data interface delivery, history queries and script APIs.
package gates

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"ISMServer/protocol/DataInterface"
	"ISMServer/protocol/HJ212"
	"ISMServer/protocol/cjt188"
	"ISMServer/protocol/common"
	"ISMServer/protocol/dlt645"
	"ISMServer/protocol/dnp3"
	"ISMServer/protocol/iec104"
	"ISMServer/protocol/mqtt"
	ismfunc "ISMServer/task/ISMScript/func"
)

func freeTCPAddr(t *testing.T) string {
	t.Helper()
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	addr := ln.Addr().String()
	_ = ln.Close()
	return addr
}

func waitDial(t *testing.T, addr string) net.Conn {
	t.Helper()
	deadline := time.Now().Add(3 * time.Second)
	var lastErr error
	for time.Now().Before(deadline) {
		value, err := net.DialTimeout("tcp", addr, 200*time.Millisecond)
		if err == nil {
			return value
		}
		lastErr = err
		time.Sleep(30 * time.Millisecond)
	}
	t.Fatalf("listener %s not reachable: %v", addr, lastErr)
	return nil
}

func TestHJ212ListenerProbe(t *testing.T) {
	addr := freeTCPAddr(t)
	if err := HJ212.HJ212TcpServer(addr); err != nil {
		t.Fatalf("start HJ212 server: %v", err)
	}
	t.Cleanup(HJ212.HJ212TcpServerStop)
	value := waitDial(t, addr)
	_ = value.Close()
}

func TestCJT188ListenerProbe(t *testing.T) {
	addr := freeTCPAddr(t)
	if err := cjt188.Cjt188TcpServer(addr); err != nil {
		t.Fatalf("start CJT188 server: %v", err)
	}
	t.Cleanup(cjt188.Cjt188TcpServerStop)
	value := waitDial(t, addr)
	_ = value.Close()
}

func TestDLT645ListenerProbe(t *testing.T) {
	addr := freeTCPAddr(t)
	if err := dlt645.Dlt645TcpServer(addr); err != nil {
		t.Fatalf("start DLT645 server: %v", err)
	}
	t.Cleanup(dlt645.DLT645CloseChan)
	value := waitDial(t, addr)
	_ = value.Close()
}

func TestIEC104ListenerProbe(t *testing.T) {
	addr := freeTCPAddr(t)
	t.Setenv("IEC104_LISTEN", addr)
	iec104.Iec104GatherStart()
	t.Cleanup(iec104.IEC104CloseChan)
	value := waitDial(t, addr)
	_ = value.Close()
}

func TestDNP3ListenerProbe(t *testing.T) {
	addr := freeTCPAddr(t)
	t.Setenv("DNP3_LISTEN", addr)
	dnp3.DNP3GatherStart()
	t.Cleanup(dnp3.DNP3CloseChan)
	value := waitDial(t, addr)
	_ = value.Close()
}

func TestMQTTBrokerHandshakeProbe(t *testing.T) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatal(err)
	}
	defer ln.Close()
	gotConnect := make(chan bool, 1)
	go func() {
		value, err := ln.Accept()
		if err != nil {
			return
		}
		defer value.Close()
		head := make([]byte, 2)
		if _, err := io.ReadFull(value, head); err == nil && head[0]>>4 == 1 {
			body := make([]byte, int(head[1]))
			if _, err := io.ReadFull(value, body); err == nil {
				gotConnect <- true
			}
		}
		_, _ = value.Write([]byte{0x20, 0x02, 0x00, 0x00})
		time.Sleep(100 * time.Millisecond)
	}()
	conn, err := mqtt.MqttClientConnect(ln.Addr().String(), fmt.Sprintf("gate-%d", time.Now().UnixNano()))
	if err != nil {
		t.Fatalf("mqtt connect: %v", err)
	}
	defer conn.Close()
	select {
	case <-gotConnect:
	case <-time.After(2 * time.Second):
		t.Fatal("broker did not receive CONNECT")
	}
}

func TestDataInterfaceURLPushDelivers(t *testing.T) {
	received := make(chan string, 1)
	srv := httptest.NewServer(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		if request.Header.Get("X-Gate") != "1" || request.Header.Get("Cookie") == "" {
			http.Error(writer, "missing headers", http.StatusBadRequest)
			return
		}
		items := make([]byte, 512)
		value, _ := request.Body.Read(items)
		received <- string(items[:value])
		writer.WriteHeader(http.StatusOK)
		_, _ = writer.Write([]byte("ok"))
	}))
	defer srv.Close()
	common.SetRealPoint("", "gate_point", "42", 42, common.QualityGood, time.Now(), false, 0)
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	ctl := &DataInterface.UrlPushCtl{
		URL:       srv.URL,
		Method:    "POST",
		Interval:  50 * time.Millisecond,
		Headers:   map[string]string{"X-Gate": "1"},
		Cookies:   map[string]string{"sid": "gate"},
		Templates: []string{`{"value":{{gate_point}}}`},
	}
	go func() { _ = ctl.UrlPushPthread(ctx) }()
	select {
	case body := <-received:
		var mapping map[string]any
		if err := json.Unmarshal([]byte(body), &mapping); err != nil {
			t.Fatalf("payload not rendered JSON: %q", body)
		}
		if mapping["value"] != float64(42) {
			t.Fatalf("unexpected rendered value: %q", body)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("data interface URL push delivered no payload")
	}
}

func TestScriptAPIRuntimeProbe(t *testing.T) {
	out, err := ismfunc.ExecCommand("echo gate-script-ok")
	if err != nil || strings.TrimSpace(out) != "gate-script-ok" {
		t.Fatalf("ExecCommand: %q %v", out, err)
	}
	got := make(chan struct{}, 1)
	srv := httptest.NewServer(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		_, _ = writer.Write([]byte("rest-ok"))
		select {
		case got <- struct{}{}:
		default:
		}
	}))
	defer srv.Close()
	resp, err := ismfunc.RequestRESTApi("GET", srv.URL, "")
	if err != nil || resp != "rest-ok" {
		t.Fatalf("RequestRESTApi: %q %v", resp, err)
	}
	<-got
	cancel, ch := common.SubscribeControlNotice("speaker")
	defer cancel()
	if err := ismfunc.ISMSpeeker("gate-alarm"); err != nil {
		t.Fatal(err)
	}
	select {
	case value := <-ch:
		if !strings.Contains(value.Payload, "gate-alarm") {
			t.Fatalf("bad speaker notice: %+v", value)
		}
	case <-time.After(time.Second):
		t.Fatal("speaker notice timeout")
	}
}
