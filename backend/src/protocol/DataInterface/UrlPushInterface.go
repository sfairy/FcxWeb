// Package DataInterface —— ISMServer 逆向还原（UrlPushInterface.go）。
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

		pushRows := loadInterfaceRows(2)
		if len(pushRows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		ctx, cancel := context.WithCancel(context.Background())
		var wg sync.WaitGroup
		for _, pushRow := range pushRows {
			var conf urlPushData
			if err := parseFlexibleStringJSON(pushRow.InterfaceContent, &conf); err != nil {
				log.Printf("[URLPush] parse config failed: %s %v", pushRow.InterfaceUuid, err)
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
			for _, pushValue := range conf.Header {
				headerName := pushValue.HeaderName
				headerValue := pushValue.HeaderValue
				if headerName == "" {
					headerName = pushValue.Name
				}
				if headerValue == "" {
					headerValue = pushValue.Value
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
				Templates:     loadTemplates(splitCSV(pushRow.InterfaceDataUuid)),
				InterfaceUUID: pushRow.InterfaceUuid,
				InterfaceName: pushRow.InterfaceName,
				ProjectUUID:   pushRow.ProjectUuid,
			}
			log.Printf("[URLPush] interface %s start url=%s method=%s interval=%v tpl=%d", pushRow.InterfaceName, conf.URL, method, ctl.Interval, len(ctl.Templates))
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
	pushValue, err := url.Parse(endpoint)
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
		currentPushValue := pushValue.Query()
		currentPushValue.Set("data", payload)
		pushValue.RawQuery = currentPushValue.Encode()
	}
	req, err := http.NewRequest(method, pushValue.String(), body)
	if err != nil {
		return err
	}
	if method != "GET" {
		req.Header.Set("Content-Type", "application/json;charset=utf-8")
	}
	for pushKey, previousPushValue := range headers {
		req.Header.Set(pushKey, renderTemplate(previousPushValue))
	}
	for currentPushKey, nextPushValue := range cookies {
		req.AddCookie(&http.Cookie{Name: currentPushKey, Value: renderTemplate(nextPushValue)})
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
