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

func MakeRecordInfoResponse() {
	// 逆向还原
}

func ParsePlaybackControl() {
	// 逆向还原
}

func ParseRecordInfoQuery() {
	// 查询数据
	// 从数据源读取
	return
}

func isCompleteMP4() {
	// 逆向还原
}

func isoTime() {
	// 逆向还原
}

func normalize() {
	// 逆向还原
}
