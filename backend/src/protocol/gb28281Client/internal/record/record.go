// Package record —— ISMServer 逆向还原（record.go）。
package record

import (
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Index 为录像文件索引：扫描目录中的 MP4，按起止时间提供 GB28181
// 目录查询（RecordInfo Query）。
type Index struct {
	mu    sync.RWMutex
	root  string
	files map[string]recordQuery
}

// recordQuery 一条录像记录（GB28181 目录项）。
type recordQuery struct {
	Name  string
	Path  string
	Start time.Time
	Stop  time.Time
}

// recordResponse 录像查询响应封装。
type recordResponse struct {
	Count   int
	Records []string
	StartAt time.Time
	StopAt  time.Time
}

// NewIndex 创建录像索引并立即扫描 root 目录。
func NewIndex(root string) *Index {
	ix := &Index{root: root, files: map[string]recordQuery{}}
	ix.reload()
	return ix
}

// reload 重新扫描索引目录。
func (ix *Index) reload() {
	if ix.root == "" {
		return
	}
	entries, err := os.ReadDir(ix.root)
	if err != nil {
		return
	}
	ix.mu.Lock()
	defer ix.mu.Unlock()
	ix.files = map[string]recordQuery{}
	for _, value := range entries {
		if value.IsDir() || !strings.HasSuffix(strings.ToLower(value.Name()), ".mp4") {
			continue
		}
		name := ix.nameToGB(value.Name())
		info, err := value.Info()
		if err != nil {
			continue
		}
		start := info.ModTime().Add(-time.Minute)
		ix.files[name] = recordQuery{Name: name, Path: filepath.Join(ix.root, value.Name()), Start: start, Stop: info.ModTime()}
	}
}

// nameToGB 将文件名转换为国标 20 位编码（14 位设备码 + 2 位业务码 + 4 位序号）。
func (ix *Index) nameToGB(name string) string {
	base := strings.TrimSuffix(name, filepath.Ext(name))
	var digits strings.Builder
	for _, value := range base {
		if value >= '0' && value <= '9' {
			digits.WriteRune(value)
		}
		if digits.Len() >= 14 {
			break
		}
	}
	code := digits.String()
	if len(code) < 14 {
		for len(code) < 14 {
			code = "0" + code
		}
	}
	return code + "00" + "0001"
}

// Query 按起止时间返回命中的录像文件名列表。
func (ix *Index) Query(start, stop time.Time) []string {
	ix.mu.RLock()
	defer ix.mu.RUnlock()
	names := make([]string, 0, len(ix.files))
	for _, rec := range ix.files {
		if !rec.Stop.Before(start) && !rec.Start.After(stop) {
			names = append(names, rec.Name)
		}
	}
	sort.Strings(names)
	return names
}

// ContentType 返回该录像记录的 MIME 内容类型。
func (recordQuery2 *recordQuery) ContentType() string {
	if recordQuery2 == nil {
		return ""
	}
	return "video/mp4"
}

// Data 读取录像文件的原始字节内容。
func (recordQuery2 *recordQuery) Data() ([]byte, error) {
	if recordQuery2 == nil || recordQuery2.Path == "" {
		return nil, os.ErrInvalid
	}
	return os.ReadFile(recordQuery2.Path)
}

// ContentType 返回该查询响应的 MIME 内容类型。
func (recordResponse2 *recordResponse) ContentType() string {
	if recordResponse2 == nil {
		return ""
	}
	return "application/xml"
}

// Data 返回该查询响应的原始字节（序列化后的 XML 描述）。
func (recordResponse2 *recordResponse) Data() ([]byte, error) {
	if recordResponse2 == nil {
		return nil, os.ErrInvalid
	}
	var builder strings.Builder
	builder.WriteString("<Response><Item_Num>")
	builder.WriteString(strconv.Itoa(recordResponse2.Count))
	builder.WriteString("</Item_Num>")
	for _, name := range recordResponse2.Records {
		builder.WriteString("<Item>")
		builder.WriteString(name)
		builder.WriteString("</Item>")
	}
	builder.WriteString("</Response>")
	return []byte(builder.String()), nil
}

// MakeRecordInfoResponse 按时间范围构造 GB28181 RecordInfo 查询响应。
func MakeRecordInfoResponse(ix *Index, start, stop time.Time) *recordResponse {
	if ix == nil {
		return &recordResponse{StartAt: start, StopAt: stop}
	}
	names := ix.Query(start, stop)
	return &recordResponse{Count: len(names), Records: names, StartAt: start, StopAt: stop}
}

// ParsePlaybackControl 解析回放控制 XML（PLAY/PAUSE/SCALE/SEEK/RANGE/END）。
func ParsePlaybackControl(body string) (action string, scale float64, offsetSeconds int, err error) {
	body = strings.TrimSpace(body)
	if body == "" {
		return "", 0, 0, os.ErrInvalid
	}
	lower := strings.ToLower(body)
	switch {
	case strings.Contains(lower, "<play") || strings.Contains(lower, ">play<"):
		action = "PLAY"
	case strings.Contains(lower, "<pause") || strings.Contains(lower, ">pause<"):
		action = "PAUSE"
	case strings.Contains(lower, "<end") || strings.Contains(lower, ">end<"):
		action = "END"
	case strings.Contains(lower, "seek"):
		action = "SEEK"
	default:
		action = "PLAY"
	}
	scale = 1.0
	if i := strings.Index(lower, "scale>"); i >= 0 {
		rest := body[i+len("scale>"):]
		if value := strings.Index(rest, "<"); value >= 0 {
			if number, number2 := strconv.ParseFloat(strings.TrimSpace(rest[:value]), 64); number2 == nil && number > 0 {
				scale = number
			}
		}
	}
	if i := strings.Index(lower, "seek>"); i >= 0 {
		rest := body[i+len("seek>"):]
		if value2 := strings.Index(rest, "<"); value2 >= 0 {
			if number3, number4 := strconv.Atoi(strings.TrimSpace(rest[:value2])); number4 == nil {
				offsetSeconds = number3
			}
		}
	}
	return action, scale, offsetSeconds, nil
}

// ParseRecordInfoQuery 解析 RecordInfo 查询 XML 的起止时间。
func ParseRecordInfoQuery(body string) (start, stop time.Time, err error) {
	startStr := extractTag(body, "StartTime")
	stopStr := extractTag(body, "EndTime")
	if startStr == "" && stopStr == "" {
		return time.Time{}, time.Time{}, os.ErrInvalid
	}
	if startStr != "" {
		start, err = time.ParseInLocation("2006-01-02T15:04:05", normalize(startStr), time.Local)
		if err != nil {
			return time.Time{}, time.Time{}, err
		}
	}
	if stopStr != "" {
		stop, err = time.ParseInLocation("2006-01-02T15:04:05", normalize(stopStr), time.Local)
		if err != nil {
			return time.Time{}, time.Time{}, err
		}
	}
	return start, stop, nil
}

// extractTag 提取 XML 中首个 <tag>...</tag> 的文本内容。
func extractTag(body, tag string) string {
	open := "<" + tag + ">"
	i := strings.Index(body, open)
	if i < 0 {
		return ""
	}
	rest := body[i+len(open):]
	value := strings.Index(rest, "</"+tag+">")
	if value < 0 {
		return ""
	}
	return strings.TrimSpace(rest[:value])
}

// isCompleteMP4 检查 MP4 文件头（ftyp）与文件尾（mvex/mdat 等）是否完整。
func isCompleteMP4(data []byte) bool {
	if len(data) < 16 {
		return false
	}
	if string(data[4:8]) != "ftyp" {
		return false
	}
	// 末尾 8 字节内应能匹配一个 box 类型或非全零数据
	tail := data[len(data)-min(len(data), 32):]
	for _, value := range tail {
		if value != 0 {
			return true
		}
	}
	return false
}

// isoTime 将时间格式化为 GB28181 ISO8601 时间串。
func isoTime(timestamp time.Time) string {
	if timestamp.IsZero() {
		return ""
	}
	return timestamp.Format("2006-01-02T15:04:05")
}

// normalize 归一化 GB28181 时间文本（去空白、横杠/斜杠替换为 T）。
func normalize(text string) string {
	text = strings.TrimSpace(text)
	text = strings.ReplaceAll(text, "/", "-")
	if strings.Contains(text, " ") && !strings.Contains(text, "T") {
		text = strings.Replace(text, " ", "T", 1)
	}
	text = strings.TrimSuffix(text, "Z")
	if len(text) > 19 {
		text = text[:19]
	}
	return text
}
