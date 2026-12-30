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
	traceLogger := &TraceLogger{dir: dir}
	if dir == "" {
		return traceLogger, nil
	}
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, err
	}
	name := filepath.Join(dir, fmt.Sprintf("sip-trace-%s.log", time.Now().Format("20060102")))
	file, err := os.OpenFile(name, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	traceLogger.f = file
	return traceLogger, nil
}

// Log 记录一条信令报文。
func (traceLogger *TraceLogger) Log(direction, peer, msg string) {
	if traceLogger == nil {
		return
	}
	traceLogger.mu.Lock()
	defer traceLogger.mu.Unlock()
	if traceLogger.closed {
		return
	}
	traceLogger.seq++
	line := fmt.Sprintf("[%s] #%06d %s %s\n", time.Now().Format(time.RFC3339), traceLogger.seq, direction, peer)
	if traceLogger.f != nil {
		_, _ = traceLogger.f.WriteString(line)
		_, _ = traceLogger.f.WriteString(msg)
		_, _ = traceLogger.f.WriteString("\n")
	}
}

// Event 记录结构化事件（非报文）。
func (traceLogger *TraceLogger) Event(name string, data interface{}) {
	if traceLogger == nil {
		return
	}
	traceLogger.Log("EVT", name, fmt.Sprint(data))
}

func (traceLogger *TraceLogger) write(payload []byte) {
	traceLogger.mu.Lock()
	defer traceLogger.mu.Unlock()
	if !traceLogger.closed && traceLogger.f != nil {
		_, _ = traceLogger.f.Write(payload)
	}
}

// Close 关闭日志文件。
func (traceLogger *TraceLogger) Close() {
	if traceLogger == nil {
		return
	}
	traceLogger.mu.Lock()
	defer traceLogger.mu.Unlock()
	if !traceLogger.closed && traceLogger.f != nil {
		traceLogger.closed = true
		traceLogger.f.Close()
	}
}
