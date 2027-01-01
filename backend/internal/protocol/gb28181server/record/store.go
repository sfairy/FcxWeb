// Package record —— ISMServer 逆向还原（Store.go）。
//
// 依据 legacy/analysis/symbols.json：Store 提供 NewStore/ParseTime/sanitize 与
// Cleanup/Close/Flush/OpenFile/Query/QueryPage/WriteFrame/finishLocked/loadIndex。
//
// 平台在本包中承担 GB28181 服务端录像分片文件管理：
//   - 分片索引：每个录像文件对应一个 JSON 索引（<文件>.idx），记录分片边界；
//   - 写入：OpenFile 打开分片，WriteFrame 追加分片（TS 帧），Flush 落盘；
//   - 查询：Query 按设备/时间段检索，QueryPage 分页返回；
//   - 清理：Cleanup 按保留天数删除过期录像文件与索引。
package record

import (
	"bufio"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

// Store 录像文件存储：管理录像目录、分片索引与过期清理。
type Store struct {
	mu      sync.Mutex
	root    string   // 录像根目录
	retain  int      // 保留天数（<=0 表示不清理）
	chunks  []*Chunk // 已加载索引的分片集合
	loaded  bool
	writers map[string]*writerState // 打开中的分片（按路径）
}

// Chunk 分片索引条目（JSON 持久化于 <文件>.idx）。
type Chunk struct {
	File     string    `json:"file"`     // 分片文件名（相对 root）
	DeviceID string    `json:"deviceId"` // 设备国标编号
	Start    time.Time `json:"start"`    // 起始时间
	End      time.Time `json:"end"`      // 结束时间
	Bytes    int64     `json:"bytes"`    // 分片字节数
}

// RecordQuery 录像查询条件。
type RecordQuery struct {
	DeviceID string    // 设备国标编号（空则不过滤）
	Start    time.Time // 起始时间（含）
	End      time.Time // 结束时间（含）
}

// writerState 打开中的分片写状态。
type writerState struct {
	flagValue   *os.File
	widthValue  *bufio.Writer
	writerIndex *Chunk
	path        string // 录像文件绝对路径
}

// NewStore 新建录像存储：dir 为录像根目录，retainDays 为保留天数。
func NewStore(dir string, retainDays int) (*Store, error) {
	if strings.TrimSpace(dir) == "" {
		return nil, errors.New("record: 录像目录为空")
	}
	store := &Store{
		root:    filepath.Clean(dir),
		retain:  retainDays,
		writers: map[string]*writerState{},
	}
	if err := os.MkdirAll(store.root, 0o755); err != nil {
		return nil, err
	}
	return store, nil
}

// ParseTime 解析 GB28181 时间字符串（YYYY-MM-DDTHH:MM:SS，兼容空格分隔与带时区）。
func ParseTime(text string) (time.Time, error) {
	text = strings.TrimSpace(text)
	if text == "" {
		return time.Time{}, errors.New("record: 时间为空")
	}
	for _, layout := range []string{
		time.RFC3339,
		"2006-01-02T15:04:05",
		"2006-01-02 15:04:05",
		"2006-01-02T15:04:05Z",
	} {
		if timestamp, err := time.Parse(layout, text); err == nil {
			return timestamp, nil
		}
	}
	return time.Time{}, fmt.Errorf("record: 无法解析时间 %q", text)
}

// sanitize 清洗分片文件名，防止路径穿越。
func sanitize(itemName string) string {
	itemName = strings.ReplaceAll(itemName, "\\", "/")
	itemName = filepath.Base(itemName)
	if itemName == "." || itemName == ".." || itemName == "/" || strings.Contains(itemName, "..") {
		return ""
	}
	return itemName
}

// indexPath 返回分片索引文件路径。
func (store *Store) indexPath(file string) string { return file + ".idx" }

// loadIndex 扫描录像根目录，加载全部分片索引（幂等，仅首次实际扫描）。
func (store *Store) loadIndex() error {
	store.mu.Lock()
	defer store.mu.Unlock()
	if store.loaded {
		return nil
	}
	store.loaded = true
	store.chunks = nil
	entries, err := os.ReadDir(store.root)
	if err != nil {
		if os.IsNotExist(err) {
			return nil
		}
		return err
	}
	for _, storeValue := range entries {
		if storeValue.IsDir() || !strings.HasSuffix(storeValue.Name(), ".idx") {
			continue
		}
		content, err := os.ReadFile(filepath.Join(store.root, storeValue.Name()))
		if err != nil {
			continue
		}
		var chunk Chunk
		if err := json.Unmarshal(content, &chunk); err != nil {
			continue
		}
		if chunk.File == "" {
			continue
		}
		chunk.File = sanitize(chunk.File)
		if chunk.File == "" {
			continue
		}
		store.chunks = append(store.chunks, &chunk)
	}
	sort.Slice(store.chunks, func(i, count int) bool { return store.chunks[i].Start.Before(store.chunks[count].Start) })
	return nil
}

// OpenFile 打开（追加）一个录像分片；file 为相对录像目录的文件名。
func (store *Store) OpenFile(file, deviceID string) (*Chunk, error) {
	file = sanitize(file)
	if file == "" {
		return nil, errors.New("record: 非法分片文件名")
	}
	if err := store.loadIndex(); err != nil {
		return nil, err
	}
	store.mu.Lock()
	defer store.mu.Unlock()
	if st, ok := store.writers[file]; ok {
		return st.writerIndex, nil
	}
	path := filepath.Join(store.root, file)
	currentFile, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return nil, err
	}
	now := time.Now()
	fileIndex := &Chunk{File: file, DeviceID: deviceID, Start: now, Bytes: fileSize(path)}
	st := &writerState{flagValue: currentFile, widthValue: bufio.NewWriterSize(currentFile, 64*1024), writerIndex: fileIndex, path: path}
	store.writers[file] = st
	return fileIndex, nil
}

// WriteFrame 向已打开的分片追加一帧数据。
func (store *Store) WriteFrame(file string, frame []byte) (int, error) {
	file = sanitize(file)
	store.mu.Lock()
	st, ok := store.writers[file]
	store.mu.Unlock()
	if !ok {
		return 0, fmt.Errorf("record: 分片 %s 未打开", file)
	}
	store.mu.Lock()
	defer store.mu.Unlock()
	st = store.writers[file]
	if st == nil {
		return 0, fmt.Errorf("record: 分片 %s 未打开", file)
	}
	frameValue, err := st.widthValue.Write(frame)
	if err != nil {
		return frameValue, err
	}
	st.writerIndex.Bytes += int64(frameValue)
	if st.writerIndex.End.IsZero() || time.Now().After(st.writerIndex.End) {
		st.writerIndex.End = time.Now()
	}
	return frameValue, nil
}

// Flush 将缓冲的分片数据落盘并持久化索引。
func (store *Store) Flush(file string) error {
	file = sanitize(file)
	store.mu.Lock()
	st, ok := store.writers[file]
	var dirty []*writerState
	if ok && st != nil {
		dirty = append(dirty, st)
	}
	store.mu.Unlock()
	for _, st := range dirty {
		if err := st.widthValue.Flush(); err != nil {
			return err
		}
	}
	return store.writeIndex(file)
}

// finishLocked 结束一个分片：落盘缓冲、写索引并关闭句柄（调用方需持 s.mu）。
func (store *Store) finishLocked(file string) error {
	st, ok := store.writers[file]
	if !ok || st == nil {
		return nil
	}
	delete(store.writers, file)
	if st.writerIndex.End.IsZero() {
		st.writerIndex.End = time.Now()
	}
	if err := st.widthValue.Flush(); err != nil {
		_ = st.flagValue.Close()
		return err
	}
	if err := store.writeIndexLocked(file); err != nil {
		_ = st.flagValue.Close()
		return err
	}
	return st.flagValue.Close()
}

// writeIndex 持久化单个分片索引（外部持锁版本，供 Flush 调用）。
func (store *Store) writeIndex(file string) error {
	store.mu.Lock()
	defer store.mu.Unlock()
	return store.writeIndexLocked(file)
}

// writeIndexLocked 写索引文件（调用方需持 s.mu）。
func (store *Store) writeIndexLocked(file string) error {
	st, ok := store.writers[file]
	if !ok || st == nil {
		return nil
	}
	st.writerIndex.End = time.Now()
	payload, err := json.MarshalIndent(st.writerIndex, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(store.indexPath(filepath.Join(store.root, file)), payload, 0o644)
}

// Close 关闭全部分片并落盘索引。
func (store *Store) Close() error {
	store.mu.Lock()
	defer store.mu.Unlock()
	var firstErr error
	for file := range store.writers {
		if err := store.finishLocked(file); err != nil && firstErr == nil {
			firstErr = err
		}
	}
	store.writers = map[string]*writerState{}
	return firstErr
}

// Query 按条件检索录像分片（含设备与时间范围过滤）。
func (store *Store) Query(recordQuery RecordQuery) ([]*Chunk, error) {
	if err := store.loadIndex(); err != nil {
		return nil, err
	}
	store.mu.Lock()
	defer store.mu.Unlock()
	out := make([]*Chunk, 0, len(store.chunks))
	for _, storeValue := range store.chunks {
		if recordQuery.DeviceID != "" && storeValue.DeviceID != recordQuery.DeviceID {
			continue
		}
		end := storeValue.End
		if end.IsZero() {
			end = storeValue.Start
		}
		if !recordQuery.Start.IsZero() && end.Before(recordQuery.Start) {
			continue
		}
		if !recordQuery.End.IsZero() && storeValue.Start.After(recordQuery.End) {
			continue
		}
		cp := *storeValue
		out = append(out, &cp)
	}
	return out, nil
}

// QueryPage 分页检索录像分片；page 从 1 开始，size 为每页条数。
func (store *Store) QueryPage(recordQuery RecordQuery, page, size int) ([]*Chunk, int, error) {
	if page < 1 {
		page = 1
	}
	if size < 1 {
		size = 20
	}
	all, err := store.Query(recordQuery)
	if err != nil {
		return nil, 0, err
	}
	total := len(all)
	start := (page - 1) * size
	if start >= total {
		return nil, total, nil
	}
	end := start + size
	if end > total {
		end = total
	}
	return all[start:end], total, nil
}

// Cleanup 清理过期录像：删除超过保留期的分片文件、索引与实时记录。
func (store *Store) Cleanup() (int, error) {
	if store.retain <= 0 {
		return 0, nil
	}
	if err := store.loadIndex(); err != nil {
		return 0, err
	}
	cutoff := time.Now().Add(-time.Duration(store.retain) * 24 * time.Hour)
	store.mu.Lock()
	keep := store.chunks[:0]
	var removed int
	var firstErr error
	for _, cleanupValue := range store.chunks {
		ref := cleanupValue.End
		if ref.IsZero() {
			ref = cleanupValue.Start
		}
		if ref.Before(cutoff) {
			if err := store.finishLocked(cleanupValue.File); err != nil && firstErr == nil {
				firstErr = err
			}
			path := filepath.Join(store.root, cleanupValue.File)
			if err := os.Remove(path); err != nil && !os.IsNotExist(err) && firstErr == nil {
				firstErr = err
			}
			if err := os.Remove(store.indexPath(path)); err != nil && !os.IsNotExist(err) && firstErr == nil {
				firstErr = err
			}
			removed++
			continue
		}
		keep = append(keep, cleanupValue)
	}
	store.chunks = keep
	store.mu.Unlock()
	return removed, firstErr
}

// fileSize 返回文件大小，不存在时返回 0。
func fileSize(path string) int64 {
	fi, err := os.Stat(path)
	if err != nil {
		return 0
	}
	return fi.Size()
}
