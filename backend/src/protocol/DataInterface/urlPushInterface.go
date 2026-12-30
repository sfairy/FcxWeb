// Package DataInterface —— ISMServer 逆向还原（urlPushInterface.go）。
package DataInterface

import (
	"bytes"
	"context"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"
)

// UrlPushCtl 为 URL 推送接口控制器。
type UrlPushCtl struct {
	mu        sync.Mutex
	Endpoints []string
	Batch     int

	URL           string
	Method        string
	Interval      time.Duration
	Headers       map[string]string
	Cookies       map[string]string
	Templates     []string
	InterfaceUUID string
	InterfaceName string
	ProjectUUID   string
}

func UrlPushInterfaceCloseChan() {
	urlPushIfMu.Lock()
	defer urlPushIfMu.Unlock()
	select {
	case <-urlPushIfCh:
	default:
		close(urlPushIfCh)
	}
}

// UrlPushInterfaceStart 读取 interface_type=2 配置并启动 HTTP 推送会话。
func UrlPushInterfaceStart() {
	for {
		urlPushIfMu.Lock()
		ch := urlPushIfCh
		urlPushIfMu.Unlock()
		if isChanClose(ch) {
			resetURLPushInterfaceChan()
			urlPushIfMu.Lock()
			ch = urlPushIfCh
			urlPushIfMu.Unlock()
		}

		rows := loadInterfaceRows(2)
		if len(rows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, row := range rows {
			var conf urlPushData
			if err := parseFlexibleStringJSON(row.InterfaceContent, &conf); err != nil {
				log.Printf("[URLPush] parse config failed: %s %v", row.InterfaceUuid, err)
				continue
			}
			method := "POST"
			switch int(conf.Method) {
			case 1:
				method = "GET"
			case 2:
				method = "POST"
			}
			headers := make(map[string]string)
			for _, value := range conf.Header {
				headerName := value.HeaderName
				headerValue := value.HeaderValue
				if headerName == "" {
					headerName = value.Name
				}
				if headerValue == "" {
					headerValue = value.Value
				}
				if headerName != "" {
					headers[headerName] = headerValue
				}
			}
			cookies := make(map[string]string)
			for _, ck := range conf.Cookie {
				cookieName := ck.CookieName
				cookieValue := ck.CookieValue
				if cookieName == "" {
					cookieName = ck.Name
				}
				if cookieValue == "" {
					cookieValue = ck.Value
				}
				if cookieName != "" {
					cookies[cookieName] = cookieValue
				}
			}
			ctl := &UrlPushCtl{
				URL:           conf.URL,
				Endpoints:     []string{conf.URL},
				Method:        method,
				Interval:      durationFromIntervalMs(int(conf.Interval)),
				Headers:       headers,
				Cookies:       cookies,
				Templates:     loadTemplates(splitCSV(row.InterfaceDataUuid)),
				InterfaceUUID: row.InterfaceUuid,
				InterfaceName: row.InterfaceName,
				ProjectUUID:   row.ProjectUuid,
			}
			log.Printf("[URLPush] interface %s start url=%s method=%s interval=%v tpl=%d", row.InterfaceName, conf.URL, method, ctl.Interval, len(ctl.Templates))
			wg.Add(1)
			go func() {
				defer wg.Done()
				_ = ctl.UrlPushPthread(ctx)
			}()
		}

		select {
		case <-ch:
			cancel()
			wg.Wait()
			return
		}
	}
}

func resetURLPushInterfaceChan() {
	urlPushIfMu.Lock()
	defer urlPushIfMu.Unlock()
	urlPushIfCh = make(chan struct{})
}

var urlPushHTTPClient = &http.Client{Timeout: 15 * time.Second}

func postURLPush(endpoint, method, payload string, headers, cookies map[string]string) error {
	value, err := url.Parse(endpoint)
	if err != nil {
		return err
	}
	method = strings.ToUpper(strings.TrimSpace(method))
	if method == "" || method == "0" {
		method = "POST"
	}
	var body io.Reader
	if method != "GET" {
		body = bytes.NewBufferString(payload)
	} else if payload != "" {
		value2 := value.Query()
		value2.Set("data", payload)
		value.RawQuery = value2.Encode()
	}
	req, err := http.NewRequest(method, value.String(), body)
	if err != nil {
		return err
	}
	if method != "GET" {
		req.Header.Set("Content-Type", "application/json;charset=utf-8")
	}
	for key, value3 := range headers {
		req.Header.Set(key, renderTemplate(value3))
	}
	for key2, value4 := range cookies {
		req.AddCookie(&http.Cookie{Name: key2, Value: renderTemplate(value4)})
	}
	resp, err := urlPushHTTPClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	_, _ = io.Copy(io.Discard, resp.Body)
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return fmt.Errorf("url push status %d", resp.StatusCode)
	}
	return nil
}
