// Package DataInterface —— FcxWeb 逆向还原（UrlInterface.go）。
package datainterface

import (
	"context"
	"encoding/json"
	"encoding/xml"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/models"
	"fcxweb/backend/internal/protocol/common"
)

// urlIfMu / urlIfCh 为 URL 数据接收接口通道。
var (
	urlIfMu sync.Mutex
	urlIfCh = make(chan struct{})
	urlWg   sync.WaitGroup
)

func UrlInterfaceCloseChan() {
	urlIfMu.Lock()
	defer urlIfMu.Unlock()
	select {
	case <-urlIfCh:
	default:
		close(urlIfCh)
	}
}

// UrlInterfaceStart 读取 interface_type=1 配置并启动 HTTP 数据接入服务。
func UrlInterfaceStart() {
	for {
		urlIfMu.Lock()
		ch := urlIfCh
		urlIfMu.Unlock()
		if isChanClose(ch) {
			resetURLInterfaceChan()
			urlIfMu.Lock()
			ch = urlIfCh
			urlIfMu.Unlock()
		}

		urlRows := loadInterfaceRows(1)
		if len(urlRows) == 0 {
			select {
			case <-ch:
				return
			case <-time.After(time.Second):
				continue
			}
		}

		_, cancel := context.WithCancel(context.Background())
		mux := http.NewServeMux()
		mux.HandleFunc("/", func(writer http.ResponseWriter, request *http.Request) {
			handleURLIngest(writer, request, urlRows)
		})

		port := os.Getenv("FCXWEB_URL_INTERFACE_PORT")
		if port == "" {
			port = "17891"
		}
		srv := &http.Server{Addr: ":" + port, Handler: mux}
		urlWg.Add(1)
		go func() {
			defer urlWg.Done()
			log.Printf("[URL] interface ingest listening on :%s (%d configs)", port, len(urlRows))
			if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
				log.Printf("[URL] server stopped: %v", err)
			}
		}()

		select {
		case <-ch:
			cancel()
			shutdownCtx, stop := context.WithTimeout(context.Background(), 2*time.Second)
			_ = srv.Shutdown(shutdownCtx)
			stop()
			urlWg.Wait()
			return
		}
	}
}

// handleURLIngest 解析外部推送的 JSON/XML/Text 数据并写回实时总线。
func handleURLIngest(writer http.ResponseWriter, request *http.Request, queryRows []models.SystemDataInterface) {
	if request.Method != http.MethodPost && request.Method != http.MethodPut {
		http.Error(writer, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	body, err := io.ReadAll(io.LimitReader(request.Body, 1<<20))
	if err != nil {
		http.Error(writer, err.Error(), http.StatusBadRequest)
		return
	}
	values := parseIngestPayload(body, request.Header.Get("Content-Type"))
	accepted := 0
	for _, ingestRow := range queryRows {
		var conf UrlData
		if err := parseFlexibleStringJSON(ingestRow.InterfaceContent, &conf); err != nil {
			continue
		}
		for ingestKey, ingestValue := range values {
			pointKey := ingestKey
			if ingestRow.InterfaceUuid != "" {
				pointKey = ingestRow.InterfaceUuid + "/" + ingestKey
			}
			numberValue := 0.0
			if _, nerr := fmt.Sscanf(ingestValue, "%g", &numberValue); nerr != nil {
				numberValue = 0
			}
			common.SetRealPoint("", pointKey, ingestValue, numberValue, common.QualityGood, time.Now(), false, 0)
		}
		accepted++
	}
	writer.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(writer).Encode(map[string]interface{}{
		"code":     200,
		"accepted": accepted,
		"points":   len(values),
	})
}

func parseIngestPayload(body []byte, contentType string) map[string]string {
	out := map[string]string{}
	trimmed := strings.TrimSpace(string(body))
	if trimmed == "" {
		return out
	}
	if len(trimmed) > 0 && trimmed[0] == '{' {
		var raw map[string]interface{}
		if err := json.Unmarshal(body, &raw); err == nil {
			for payloadKey, payloadValue := range raw {
				out[payloadKey] = fmt.Sprintf("%v", payloadValue)
			}
			return out
		}
	}
	if strings.Contains(contentType, "xml") || (len(trimmed) > 0 && trimmed[0] == '<') {
		type kv struct {
			XMLName xml.Name
			Value   string `xml:",chardata"`
		}
		var kvList []kv
		dec := xml.NewDecoder(strings.NewReader(trimmed))
		for {
			tok, err := dec.Token()
			if err != nil {
				break
			}
			if se, ok := tok.(xml.StartElement); ok {
				var text string
				if err := dec.DecodeElement(&text, &se); err == nil {
					out[se.Name.Local] = text
				}
			}
		}
		_ = kvList
		return out
	}
	// key=value 形式或纯文本
	for _, line := range strings.Split(trimmed, "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		if payloadIndex := strings.IndexAny(line, "=:"); payloadIndex > 0 {
			out[strings.TrimSpace(line[:payloadIndex])] = strings.TrimSpace(line[payloadIndex+1:])
		} else {
			out["value"] = line
		}
	}
	return out
}

func resetURLInterfaceChan() {
	urlIfMu.Lock()
	defer urlIfMu.Unlock()
	urlIfCh = make(chan struct{})
}
