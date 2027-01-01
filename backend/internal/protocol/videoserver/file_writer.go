// Package videoserver —— 按职责拆分的运行时辅助实现。
package videoserver

import (
	"crypto/rand"
	"encoding/hex"
	"os"
	"path/filepath"
	"sync"
	"time"
)

// FileWriter 录像文件顺序写入器，按 maxSlice 自动切片
type FileWriter struct {
	mu        sync.Mutex
	path      string
	flagValue *os.File
	size      int64
	offset    int64
	maxSlice  int64
	closed    bool
}

// NewFileWriter 创建录像写入器；maxSlice <= 0 时使用默认切片大小
func NewFileWriter(path string, maxSlice int64) (*FileWriter, error) {
	if dir := filepath.Dir(path); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, err
		}
	}
	file, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	if maxSlice <= 0 {
		maxSlice = defaultSliceSize
	}
	writerInfo, err := file.Stat()
	if err != nil {
		_ = file.Close()
		return nil, err
	}
	return &FileWriter{path: path, flagValue: file, size: writerInfo.Size(), maxSlice: maxSlice}, nil
}

// Write 写入数据；超过切片上限时自动滚动新文件并返回新路径（无滚动返回空串）
func (fileWriter *FileWriter) Write(payload []byte) (int, string, error) {
	if fileWriter == nil {
		return 0, "", os.ErrClosed
	}
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		return 0, "", os.ErrClosed
	}
	if fileWriter.maxSlice > 0 && fileWriter.size > 0 && fileWriter.size+int64(len(payload)) > fileWriter.maxSlice {
		if err := fileWriter.rotate(); err != nil {
			return 0, "", err
		}
	}
	writerValue, err := fileWriter.flagValue.Write(payload)
	fileWriter.size += int64(writerValue)
	fileWriter.offset += int64(writerValue)
	return writerValue, "", err
}

// rotate 关闭当前文件并打开带序号的新文件
func (fileWriter *FileWriter) rotate() error {
	_ = fileWriter.flagValue.Close()
	next := rollFileName(fileWriter.path)
	file, err := os.OpenFile(next, os.O_CREATE|os.O_WRONLY, 0o644)
	if err != nil {
		return err
	}
	fileWriter.flagValue = file
	fileWriter.path = next
	fileWriter.size = 0
	fileWriter.offset = 0
	return nil
}

// Seek 相对当前位置偏移，返回新的绝对偏移
func (fileWriter *FileWriter) Seek(offset int64, whence int) (int64, error) {
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		return 0, os.ErrClosed
	}
	pos, err := fileWriter.flagValue.Seek(offset, whence)
	if err != nil {
		return 0, err
	}
	fileWriter.offset = pos
	return pos, nil
}

// Close 关闭文件并落盘
func (fileWriter *FileWriter) Close() error {
	if fileWriter == nil {
		return nil
	}
	fileWriter.mu.Lock()
	defer fileWriter.mu.Unlock()
	if fileWriter.closed || fileWriter.flagValue == nil {
		fileWriter.closed = true
		return nil
	}
	fileWriter.closed = true
	err := fileWriter.flagValue.Sync()
	if cerr := fileWriter.flagValue.Close(); err == nil {
		err = cerr
	}
	return err
}

// rollFileName 生成滚动文件名：base.ext -> base-1.ext
func rollFileName(path string) string {
	ext := filepath.Ext(path)
	base := path[:len(path)-len(ext)]
	for i := 1; i < 100000; i++ {
		next := base + "-" + httpFormatInt(uint64(i)) + ext
		if _, err := os.Stat(next); err != nil {
			return next
		}
	}
	return base + "-" + httpFormatInt(uint64(time.Now().Unix())) + ext
}

// normalizeFormat 归一化录像格式
func normalizeFormat(format string) string {
	switch format {
	case "flv", "FLV":
		return "flv"
	case "fmp4", "fMP4", "FMP4":
		return "fmp4"
	case "hls", "HLS", "m3u8":
		return "hls"
	case "raw", "RAW":
		return "raw"
	case "":
		return "mp4"
	default:
		return format
	}
}

// pseudoUUID 生成本地伪 UUID（4-2-2-6 形式，非标准 v4）
func pseudoUUID() string {
	var uuidList [16]byte
	if _, err := rand.Read(uuidList[:]); err != nil {
		return "00000000-0000-0000-0000-000000000000"
	}
	uuidUUID := hex.EncodeToString(uuidList[:])
	return uuidUUID[0:8] + "-" + uuidUUID[8:12] + "-" + uuidUUID[12:16] + "-" + uuidUUID[16:20] + "-" + uuidUUID[20:32]
}

// joinNames 用逗号连接名称切片
func joinNames(names []string) string {
	out := ""
	for i, joinValue := range names {
		if i > 0 {
			out += ","
		}
		out += joinValue
	}
	return out
}

// httpFormatInt 十进制整数字符串
func httpFormatInt(count uint64) string {
	if count == 0 {
		return "0"
	}
	var payloadBuffer [20]byte
	i := len(payloadBuffer)
	for count > 0 {
		i--
		payloadBuffer[i] = byte('0' + count%10)
		count /= 10
	}
	return string(payloadBuffer[i:])
}

// httpFormatFloat 一位小数的十进制字符串
func httpFormatFloat(count int) string {
	return httpFormatInt(uint64(count)) + ".0"
}
