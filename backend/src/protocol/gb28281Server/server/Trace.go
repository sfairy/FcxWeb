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
	mu        sync.Mutex
	flagValue *os.File
	dir       string
	closed    bool
	seq       int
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
	loggerName := filepath.Join(dir, fmt.Sprintf("sip-trace-%s.log", time.Now().Format("20060102")))
	file, err := os.OpenFile(loggerName, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	traceLogger.flagValue = file
	return traceLogger, nil
}

// Log 记录一条信令报文。
func (traceLogger *TraceLogger) Log(direction, peer, messageText string) {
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
	if traceLogger.flagValue != nil {
		_, _ = traceLogger.flagValue.WriteString(line)
		_, _ = traceLogger.flagValue.WriteString(messageText)
		_, _ = traceLogger.flagValue.WriteString("\n")
	}
}

// Event 记录结构化事件（非报文）。
func (traceLogger *TraceLogger) Event(itemName string, payloadData interface{}) {
	if traceLogger == nil {
		return
	}
	traceLogger.Log("EVT", itemName, fmt.Sprint(payloadData))
}

func (traceLogger *TraceLogger) write(payload []byte) {
	traceLogger.mu.Lock()
	defer traceLogger.mu.Unlock()
	if !traceLogger.closed && traceLogger.flagValue != nil {
		_, _ = traceLogger.flagValue.Write(payload)
	}
}

// Close 关闭日志文件。
func (traceLogger *TraceLogger) Close() {
	if traceLogger == nil {
		return
	}
	traceLogger.mu.Lock()
	defer traceLogger.mu.Unlock()
	if !traceLogger.closed && traceLogger.flagValue != nil {
		traceLogger.closed = true
		traceLogger.flagValue.Close()
	}
}
