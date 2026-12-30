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
	m := &HLSManager{
		drivers: map[string]*hlsWriter{},
		dir:     filepath.Join(os.TempDir(), "ism-hls"),
		segDur:  segDur,
		idle:    10 * time.Minute,
		lastAct: map[string]time.Time{},
		stopCh:  make(chan struct{}),
	}
	_ = os.MkdirAll(m.dir, 0o755)
	return m
}

// writer 返回流对应的 hlsWriter，不存在则创建。
func (m *HLSManager) writer(id string) *hlsWriter {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.lastAct[id] = time.Now()
	w, ok := m.drivers[id]
	if !ok {
		w = newHLSWriter(filepath.Join(m.dir, sanitizeKey(id)), m.segDur)
		m.drivers[id] = w
	}
	return w
}

// touch 更新流的活跃时间。
func (m *HLSManager) touch(id string) {
	m.mu.Lock()
	m.lastAct[id] = time.Now()
	m.mu.Unlock()
}

// WriteFrame 将帧复用为 TS 追加到流当前分片缓冲。
func (m *HLSManager) WriteFrame(id string, f PSFrame, pts90 uint64) error {
	w := m.writer(id)
	w.mu.Lock()
	defer w.mu.Unlock()
	if w.mux == nil {
		w.mux = NewTSMuxer(0x100, 0x101)
	}
	if err := w.mux.WriteFrame(f, pts90); err != nil {
		return err
	}
	out, err := w.flush()
	if err != nil {
		return err
	}
	w.curTS = append(w.curTS, out...)
	return nil
}

// Start 启动后台周期任务：分片 flush 与过期流回收。
func (m *HLSManager) Start() {
	m.wg.Add(1)
	go func() {
		defer m.wg.Done()
		m.idleLoop()
	}()
	m.wg.Add(1)
	go func() {
		defer m.wg.Done()
		m.writeLoop()
	}()
}

func (m *HLSManager) idleLoop() {
	t := time.NewTicker(30 * time.Second)
	defer t.Stop()
	for {
		select {
		case <-m.stopCh:
			return
		case <-t.C:
			now := time.Now()
			m.mu.Lock()
			for id, act := range m.lastAct {
				if now.Sub(act) > m.idle {
					delete(m.lastAct, id)
					delete(m.drivers, id)
					os.RemoveAll(filepath.Join(m.dir, sanitizeKey(id)))
				}
			}
			m.mu.Unlock()
		}
	}
}

func (m *HLSManager) writeLoop() {
	t := time.NewTicker(m.segDur)
	defer t.Stop()
	for {
		select {
		case <-m.stopCh:
			return
		case <-t.C:
			m.mu.Lock()
			ws := make([]*hlsWriter, 0, len(m.drivers))
			for _, w := range m.drivers {
				ws = append(ws, w)
			}
			m.mu.Unlock()
			for _, w := range ws {
				w.mu.Lock()
				_ = w.flushLocked()
				w.mu.Unlock()
			}
		}
	}
}

// Stop 停止后台任务。
func (m *HLSManager) Stop() {
	m.once.Do(func() { close(m.stopCh) })
	m.wg.Wait()
}

// StopAll 停止并清空全部分片。
func (m *HLSManager) StopAll() {
	m.Stop()
	m.mu.Lock()
	for id := range m.drivers {
		os.RemoveAll(filepath.Join(m.dir, sanitizeKey(id)))
	}
	m.drivers = map[string]*hlsWriter{}
	m.mu.Unlock()
}

// WaitReady 等待目录就绪。
func (m *HLSManager) WaitReady(timeout time.Duration) error {
	deadline := time.Now().Add(timeout)
	for time.Now().Before(deadline) {
		if err := os.MkdirAll(m.dir, 0o755); err == nil {
			return nil
		}
		time.Sleep(10 * time.Millisecond)
	}
	return fmt.Errorf("media: hls dir not ready: %s", m.dir)
}

// ServeHTTP 提供 HLS 播放：/hls/{id}/index.m3u8 与 /hls/{id}/seg-N.ts。
func (m *HLSManager) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rest := strings.TrimPrefix(r.URL.Path, "/hls/")
	idx := strings.Index(rest, "/")
	if idx <= 0 {
		http.NotFound(w, r)
		return
	}
	id, sub := rest[:idx], rest[idx+1:]
	m.touch(id)
	path := filepath.Join(m.dir, sanitizeKey(id), filepath.Clean("/"+sub))
	if !strings.HasPrefix(path, filepath.Clean(m.dir)+string(os.PathSeparator)) {
		http.Error(w, "bad path", http.StatusBadRequest)
		return
	}
	if strings.HasSuffix(sub, ".m3u8") {
		w.Header().Set("Content-Type", "application/vnd.apple.mpegurl")
	} else {
		w.Header().Set("Content-Type", "video/mp2t")
	}
	http.ServeFile(w, r, path)
}

// sanitizeKey 将流 ID 安全化为目录名。
func sanitizeKey(id string) string {
	var b strings.Builder
	for _, r := range id {
		switch {
		case r >= 'a' && r <= 'z', r >= 'A' && r <= 'Z', r >= '0' && r <= '9', r == '-', r == '_':
			b.WriteRune(r)
		default:
			b.WriteByte('_')
		}
	}
	if b.Len() == 0 {
		return "stream"
	}
	return b.String()
}

// sanitize 去除路径穿越与不可见字符。
func sanitize(s string) string {
	s = strings.ReplaceAll(s, "..", "")
	s = strings.Map(func(r rune) rune {
		if r < 0x20 || r == 0x7F {
			return -1
		}
		return r
	}, s)
	return s
}
