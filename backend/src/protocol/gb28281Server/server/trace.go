package server

import (
	"fmt"
	"os"
	"path/filepath"
	"sync"
	"time"
)

// TraceLogger SIP 信令跟踪日志器（PCAP 风格文本记录）。
type TraceLogger struct {
	mu     sync.Mutex
	f      *os.File
	dir    string
	closed bool
	seq    int
}

// NewTraceLogger 创建跟踪日志器；dir 为空则仅内存记录不写文件。
func NewTraceLogger(dir string) (*TraceLogger, error) {
	t := &TraceLogger{dir: dir}
	if dir == "" {
		return t, nil
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, err
	}
	name := filepath.Join(dir, fmt.Sprintf("sip-trace-%s.log", time.Now().Format("20060102")))
	f, err := os.OpenFile(name, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	t.f = f
	return t, nil
}

// Log 记录一条信令报文。
func (t *TraceLogger) Log(direction, peer, msg string) {
	if t == nil {
		return
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	if t.closed {
		return
	}
	t.seq++
	line := fmt.Sprintf("[%s] #%06d %s %s\n", time.Now().Format(time.RFC3339), t.seq, direction, peer)
	if t.f != nil {
		_, _ = t.f.WriteString(line)
		_, _ = t.f.WriteString(msg)
		_, _ = t.f.WriteString("\n")
	}
}

// Event 记录结构化事件（非报文）。
func (t *TraceLogger) Event(name string, data interface{}) {
	if t == nil {
		return
	}
	t.Log("EVT", name, fmt.Sprint(data))
}

func (t *TraceLogger) write(b []byte) {
	t.mu.Lock()
	defer t.mu.Unlock()
	if !t.closed && t.f != nil {
		_, _ = t.f.Write(b)
	}
}

// Close 关闭日志文件。
func (t *TraceLogger) Close() {
	if t == nil {
		return
	}
	t.mu.Lock()
	defer t.mu.Unlock()
	if !t.closed && t.f != nil {
		t.closed = true
		t.f.Close()
	}
}
