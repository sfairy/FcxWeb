// Package media —— ISMServer 逆向还原（hls.go）。
//
// HLS 管理器：按流维护 hlsWriter，周期 flush 分片，清理过期分片，
// 并提供 /hls/{id}/index.m3u8 与 /hls/{id}/seg-N.ts 的 HTTP 服务。
package media

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

// HLSManager 管理多路 HLS 输出。
type HLSManager struct {
	mu      sync.Mutex
	drivers map[string]*hlsWriter
	dir     string
	segDur  time.Duration
	idle    time.Duration
	lastAct map[string]time.Time
	stopCh  chan struct{}
	once    sync.Once
	wg      sync.WaitGroup
}

// NewHLSManager 创建 HLS 管理器：segDur 分片时长。
func NewHLSManager(segDur time.Duration) *HLSManager {
	hLSManager := &HLSManager{
		drivers: map[string]*hlsWriter{},
		dir:     filepath.Join(os.TempDir(), "ism-hls"),
		segDur:  segDur,
		idle:    10 * time.Minute,
		lastAct: map[string]time.Time{},
		stopCh:  make(chan struct{}),
	}
	_ = os.MkdirAll(hLSManager.dir, 0o755)
	return hLSManager
}

// writer 返回流对应的 hlsWriter，不存在则创建。
func (hLSManager *HLSManager) writer(id string) *hlsWriter {
	hLSManager.mu.Lock()
	defer hLSManager.mu.Unlock()
	hLSManager.lastAct[id] = time.Now()
	item, ok := hLSManager.drivers[id]
	if !ok {
		item = newHLSWriter(filepath.Join(hLSManager.dir, sanitizeKey(id)), hLSManager.segDur)
		hLSManager.drivers[id] = item
	}
	return item
}

// touch 更新流的活跃时间。
func (hLSManager *HLSManager) touch(id string) {
	hLSManager.mu.Lock()
	hLSManager.lastAct[id] = time.Now()
	hLSManager.mu.Unlock()
}

// WriteFrame 将帧复用为 TS 追加到流当前分片缓冲。
func (hLSManager *HLSManager) WriteFrame(id string, pSFrame PSFrame, pts90 uint64) error {
	value := hLSManager.writer(id)
	value.mu.Lock()
	defer value.mu.Unlock()
	if value.mux == nil {
		value.mux = NewTSMuxer(0x100, 0x101)
	}
	if err := value.mux.WriteFrame(pSFrame, pts90); err != nil {
		return err
	}
	out, err := value.flush()
	if err != nil {
		return err
	}
	value.curTS = append(value.curTS, out...)
	return nil
}

// Start 启动后台周期任务：分片 flush 与过期流回收。
func (hLSManager *HLSManager) Start() {
	hLSManager.wg.Add(1)
	go func() {
		defer hLSManager.wg.Done()
		hLSManager.idleLoop()
	}()
	hLSManager.wg.Add(1)
	go func() {
		defer hLSManager.wg.Done()
		hLSManager.writeLoop()
	}()
}

func (hLSManager *HLSManager) idleLoop() {
	value := time.NewTicker(30 * time.Second)
	defer value.Stop()
	for {
		select {
		case <-hLSManager.stopCh:
			return
		case <-value.C:
			now := time.Now()
			hLSManager.mu.Lock()
			for id, act := range hLSManager.lastAct {
				if now.Sub(act) > hLSManager.idle {
					delete(hLSManager.lastAct, id)
					delete(hLSManager.drivers, id)
					os.RemoveAll(filepath.Join(hLSManager.dir, sanitizeKey(id)))
				}
			}
			hLSManager.mu.Unlock()
		}
	}
}

func (hLSManager *HLSManager) writeLoop() {
	value := time.NewTicker(hLSManager.segDur)
	defer value.Stop()
	for {
		select {
		case <-hLSManager.stopCh:
			return
		case <-value.C:
			hLSManager.mu.Lock()
			ws := make([]*hlsWriter, 0, len(hLSManager.drivers))
			for _, value2 := range hLSManager.drivers {
				ws = append(ws, value2)
			}
			hLSManager.mu.Unlock()
			for _, value3 := range ws {
				value3.mu.Lock()
				_ = value3.flushLocked()
				value3.mu.Unlock()
			}
		}
	}
}

// Stop 停止后台任务。
func (hLSManager *HLSManager) Stop() {
	hLSManager.once.Do(func() { close(hLSManager.stopCh) })
	hLSManager.wg.Wait()
}

// StopAll 停止并清空全部分片。
func (hLSManager *HLSManager) StopAll() {
	hLSManager.Stop()
	hLSManager.mu.Lock()
	for id := range hLSManager.drivers {
		os.RemoveAll(filepath.Join(hLSManager.dir, sanitizeKey(id)))
	}
	hLSManager.drivers = map[string]*hlsWriter{}
	hLSManager.mu.Unlock()
}

// WaitReady 等待目录就绪。
func (hLSManager *HLSManager) WaitReady(timeout time.Duration) error {
	deadline := time.Now().Add(timeout)
	for time.Now().Before(deadline) {
		if err := os.MkdirAll(hLSManager.dir, 0o755); err == nil {
			return nil
		}
		time.Sleep(10 * time.Millisecond)
	}
	return fmt.Errorf("media: hls dir not ready: %s", hLSManager.dir)
}

// ServeHTTP 提供 HLS 播放：/hls/{id}/index.m3u8 与 /hls/{id}/seg-N.ts。
func (hLSManager *HLSManager) ServeHTTP(writer http.ResponseWriter, request *http.Request) {
	rest := strings.TrimPrefix(request.URL.Path, "/hls/")
	idx := strings.Index(rest, "/")
	if idx <= 0 {
		http.NotFound(writer, request)
		return
	}
	id, sub := rest[:idx], rest[idx+1:]
	hLSManager.touch(id)
	path := filepath.Join(hLSManager.dir, sanitizeKey(id), filepath.Clean("/"+sub))
	if !strings.HasPrefix(path, filepath.Clean(hLSManager.dir)+string(os.PathSeparator)) {
		http.Error(writer, "bad path", http.StatusBadRequest)
		return
	}
	if strings.HasSuffix(sub, ".m3u8") {
		writer.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	} else {
		writer.Header().Set("Content-Type", "video/mp2t")
	}
	http.ServeFile(writer, request, path)
}

// sanitizeKey 将流 ID 安全化为目录名。
func sanitizeKey(id string) string {
	var builder strings.Builder
	for _, value := range id {
		switch {
		case value >= 'a' && value <= 'z', value >= 'A' && value <= 'Z', value >= '0' && value <= '9', value == '-', value == '_':
			builder.WriteRune(value)
		default:
			builder.WriteByte('_')
		}
	}
	if builder.Len() == 0 {
		return "stream"
	}
	return builder.String()
}

// sanitize 去除路径穿越与不可见字符。
func sanitize(text string) string {
	text = strings.ReplaceAll(text, "..", "")
	text = strings.Map(func(data rune) rune {
		if data < 0x20 || data == 0x7F {
			return -1
		}
		return data
	}, text)
	return text
}
