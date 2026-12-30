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
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(strings.ToLower(e.Name()), ".mp4") {
			continue
		}
		name := ix.nameToGB(e.Name())
		info, err := e.Info()
		if err != nil {
			continue
		}
		start := info.ModTime().Add(-time.Minute)
		ix.files[name] = recordQuery{Name: name, Path: filepath.Join(ix.root, e.Name()), Start: start, Stop: info.ModTime()}
	}
}

// nameToGB 将文件名转换为国标 20 位编码（14 位设备码 + 2 位业务码 + 4 位序号）。
func (ix *Index) nameToGB(name string) string {
	base := strings.TrimSuffix(name, filepath.Ext(name))
	var digits strings.Builder
	for _, r := range base {
		if r >= '0' && r <= '9' {
			digits.WriteRune(r)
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
func (q *recordQuery) ContentType() string {
	if q == nil {
		return ""
	}
	return "video/mp4"
}

// Data 读取录像文件的原始字节内容。
func (q *recordQuery) Data() ([]byte, error) {
	if q == nil || q.Path == "" {
		return nil, os.ErrInvalid
	}
	return os.ReadFile(q.Path)
}

// ContentType 返回该查询响应的 MIME 内容类型。
func (r *recordResponse) ContentType() string {
	if r == nil {
		return ""
	}
	return "application/xml"
}

// Data 返回该查询响应的原始字节（序列化后的 XML 描述）。
func (r *recordResponse) Data() ([]byte, error) {
	if r == nil {
		return nil, os.ErrInvalid
	}
	var b strings.Builder
	b.WriteString("<Response><Item_Num>")
	b.WriteString(strconv.Itoa(r.Count))
	b.WriteString("</Item_Num>")
	for _, name := range r.Records {
		b.WriteString("<Item>")
		b.WriteString(name)
		b.WriteString("</Item>")
	}
	b.WriteString("</Response>")
	return []byte(b.String()), nil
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
		if j := strings.Index(rest, "<"); j >= 0 {
			if v, e := strconv.ParseFloat(strings.TrimSpace(rest[:j]), 64); e == nil && v > 0 {
				scale = v
			}
		}
	}
	if i := strings.Index(lower, "seek>"); i >= 0 {
		rest := body[i+len("seek>"):]
		if j := strings.Index(rest, "<"); j >= 0 {
			if v, e := strconv.Atoi(strings.TrimSpace(rest[:j])); e == nil {
				offsetSeconds = v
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
	j := strings.Index(rest, "</"+tag+">")
	if j < 0 {
		return ""
	}
	return strings.TrimSpace(rest[:j])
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
	for _, b := range tail {
		if b != 0 {
			return true
		}
	}
	return false
}

// isoTime 将时间格式化为 GB28181 ISO8601 时间串。
func isoTime(t time.Time) string {
	if t.IsZero() {
		return ""
	}
	return t.Format("2006-01-02T15:04:05")
}

// normalize 归一化 GB28181 时间文本（去空白、横杠/斜杠替换为 T）。
func normalize(s string) string {
	s = strings.TrimSpace(s)
	s = strings.ReplaceAll(s, "/", "-")
	if strings.Contains(s, " ") && !strings.Contains(s, "T") {
		s = strings.Replace(s, " ", "T", 1)
	}
	s = strings.TrimSuffix(s, "Z")
	if len(s) > 19 {
		s = s[:19]
	}
	return s
}
