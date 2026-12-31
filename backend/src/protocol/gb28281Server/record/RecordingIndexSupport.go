package record

import (
	"bytes"
	"encoding/binary"
	"errors"
	"io"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

// indexEntry 录像索引中的帧样本条目。
type indexEntry struct {
	Offset int64
	Length int
	PTS    uint32
	Key    bool
}

// recorder 单路录像器：维护写入分片与索引。
type recorder struct {
	mu        sync.Mutex
	store     *Store
	deviceID  string
	channelID string
	dir       string
	file      string
	codec     string
	started   time.Time
	firstPTS  uint32
	lastPTS   uint32
	entries   []indexEntry
	bytes     int64
}

var (
	recorderMu    sync.Mutex
	recorders     = map[*Store]map[string]*recorder{}
	channelDirs   = map[*Store]map[string]string{}
	recordSamples = map[*Store]map[string][]indexEntry{}
)

// AddEntry 向分片添加一个索引条目。
func (store *Store) AddEntry(file string, entry indexEntry) error {
	if store == nil || file == "" {
		return errors.New("record: invalid add entry arguments")
	}
	store.mu.Lock()
	defer store.mu.Unlock()
	if store.writers[file] == nil {
		return errors.New("record: chunk not opened")
	}
	if recordSamples[store] == nil {
		recordSamples[store] = map[string][]indexEntry{}
	}
	recordSamples[store][file] = append(recordSamples[store][file], entry)
	return nil
}

// addIndexEntry 向分片追加一个索引条目（内部实现）。
func (store *Store) addIndexEntry(file string, entry indexEntry) {
	_ = store.AddEntry(file, entry)
}

// SetChannelDirs 设置各通道的录像子目录映射。
func (store *Store) SetChannelDirs(dirs map[string]string) {
	if store == nil {
		return
	}
	recorderMu.Lock()
	copied := make(map[string]string, len(dirs))
	for dirsKey, dirsValue := range dirs {
		copied[dirsKey] = dirsValue
	}
	channelDirs[store] = copied
	recorderMu.Unlock()
}

// StartRecording 启动一路通道录像，返回录像器。
func (store *Store) StartRecording(channelID string) (*recorder, error) {
	if store == nil || strings.TrimSpace(channelID) == "" {
		return nil, errors.New("record: empty channel id")
	}
	dir := ""
	recorderMu.Lock()
	if dirs := channelDirs[store]; dirs != nil {
		dir = dirs[channelID]
	}
	recorderMu.Unlock()
	rec := &recorder{
		store:     store,
		channelID: channelID,
		deviceID:  channelID,
		dir:       dir,
		started:   time.Now(),
	}
	recorderMu.Lock()
	if recorders[store] == nil {
		recorders[store] = map[string]*recorder{}
	}
	recorders[store][channelID] = rec
	recorderMu.Unlock()
	return rec, nil
}

// StopRecording 停止指定通道录像并落盘。
func (store *Store) StopRecording(channelID string) error {
	if store == nil {
		return nil
	}
	recorderMu.Lock()
	rec := recorders[store][channelID]
	delete(recorders[store], channelID)
	recorderMu.Unlock()
	if rec == nil {
		return nil
	}
	return rec.stop()
}

// reloadLocked 重新加载录像索引（调用方持有 store 锁时使用的辅助入口）。
func (store *Store) reloadLocked() error {
	store.mu.Unlock()
	err := store.loadIndex()
	store.mu.Lock()
	return err
}

// abortSliceLocked 中止当前分片写入并删除未完成分片。
func (rec *recorder) abortSliceLocked() error {
	if rec.file == "" {
		return nil
	}
	path := rec.file
	rec.file = ""
	rec.entries = nil
	_ = os.Remove(path)
	return nil
}

// addEntry 追加索引条目到录像器。
func (rec *recorder) addEntry(entry indexEntry) {
	rec.entries = append(rec.entries, entry)
}

// openSlice 打开一个新的录像分片文件。
func (rec *recorder) openSlice() error {
	if rec.store == nil {
		return errors.New("record: recorder store is nil")
	}
	if rec.file != "" {
		return nil
	}
	sliceName := DirName(rec.channelID) + "_" + time.Now().Format("20060102150405") + ".ts"
	file, err := rec.store.OpenFile(sliceName, rec.deviceID)
	if err != nil {
		return err
	}
	rec.file = filepath.Join(rec.store.root, file.File)
	rec.bytes = 0
	rec.entries = nil
	return nil
}

// finishSliceLocked 完成当前分片并持久化索引。
func (rec *recorder) finishSliceLocked() error {
	if rec.store == nil || rec.file == "" {
		return nil
	}
	base := filepath.Base(rec.file)
	if err := rec.store.Flush(base); err != nil {
		return err
	}
	if err := writeIdxHeader(rec.store.indexPath(rec.file), rec.codec, rec.entries, rec.bytes); err != nil {
		return err
	}
	rec.file = ""
	rec.entries = nil
	rec.bytes = 0
	return nil
}

// flushSlice 刷新当前分片缓冲。
func (rec *recorder) flushSlice() error {
	if rec.store == nil || rec.file == "" {
		return nil
	}
	return rec.store.Flush(filepath.Base(rec.file))
}

// stop 停止录像器并完成最后一次分片写入。
func (rec *recorder) stop() error {
	if rec == nil {
		return nil
	}
	rec.mu.Lock()
	defer rec.mu.Unlock()
	err := rec.finishSliceLocked()
	if rec.store != nil {
		recorderMu.Lock()
		delete(recorders[rec.store], rec.channelID)
		recorderMu.Unlock()
	}
	return err
}

// writeFrame 向录像器写入一帧数据并登记索引条目。
func (rec *recorder) writeFrame(payload []byte, pts uint32, lookupKey bool) error {
	if rec == nil || len(payload) == 0 {
		return nil
	}
	rec.mu.Lock()
	defer rec.mu.Unlock()
	if rec.store == nil {
		return errors.New("record: recorder store is nil")
	}
	if err := rec.openSlice(); err != nil {
		return err
	}
	base := filepath.Base(rec.file)
	writtenBytes, err := rec.store.WriteFrame(base, payload)
	if err != nil {
		return err
	}
	rec.addEntry(indexEntry{Offset: rec.bytes, Length: writtenBytes, PTS: pts, Key: lookupKey})
	rec.bytes += int64(writtenBytes)
	if rec.firstPTS == 0 {
		rec.firstPTS = pts
	}
	rec.lastPTS = pts
	return nil
}

// DirName 将通道标识清洗为合法目录名。
func DirName(recordID string) string {
	recordID = strings.TrimSpace(recordID)
	if recordID == "" {
		return "default"
	}
	var builder strings.Builder
	for _, symbol := range recordID {
		if (symbol >= 'a' && symbol <= 'z') || (symbol >= 'A' && symbol <= 'Z') || (symbol >= '0' && symbol <= '9') || symbol == '-' || symbol == '_' {
			builder.WriteRune(symbol)
		} else {
			builder.WriteByte('_')
		}
	}
	dirName := builder.String()
	if dirName == "" {
		return "default"
	}
	return dirName
}

// normalizeCodec 归一化编码格式名称（如 H265/hevc -> h265）。
func normalizeCodec(codec string) string {
	codec = strings.ToLower(strings.TrimSpace(codec))
	switch codec {
	case "h264", "avc":
		return "h264"
	case "h265", "hevc":
		return "h265"
	case "aac":
		return "aac"
	default:
		return codec
	}
}

// buildCodecData 组装 FLV/索引用编码配置数据（codec id + 参数集）。
func buildCodecData(codec string, config []byte) []byte {
	codec = normalizeCodec(codec)
	out := make([]byte, 0, len(config)+4)
	switch codec {
	case "h265":
		out = append(out, 0x0C)
	case "aac":
		out = append(out, 0x0A)
	default:
		out = append(out, 0x07)
	}
	out = append(out, config...)
	return out
}

// splitAnnexB 将 Annex-B 字节流按起始码拆分为 NAL 单元切片。
func splitAnnexB(payloadBuffer []byte) [][]byte {
	var out [][]byte
	i := 0
	for i < len(payloadBuffer) {
		start := -1
		skip := 3
		for scan := i; scan+3 <= len(payloadBuffer); scan++ {
			if payloadBuffer[scan] == 0 && payloadBuffer[scan+1] == 0 && payloadBuffer[scan+2] == 1 {
				start = scan
				skip = 3
				if scan+4 <= len(payloadBuffer) && payloadBuffer[scan+3] == 0 {
					start = scan
					skip = 4
				}
				break
			}
		}
		if start < 0 {
			break
		}
		bodyStart := start + skip
		end := len(payloadBuffer)
		for scan := bodyStart; scan+3 <= len(payloadBuffer); scan++ {
			if payloadBuffer[scan] == 0 && payloadBuffer[scan+1] == 0 && payloadBuffer[scan+2] == 1 {
				end = scan
				break
			}
		}
		if end > bodyStart {
			out = append(out, payloadBuffer[bodyStart:end])
		}
		i = end
	}
	return out
}

// parseCompactSpan 解析紧凑索引记录：（offset uint64 + length uint32 + pts uint32 + flags uint8）。
func parseCompactSpan(payload []byte) (indexEntry, bool) {
	if len(payload) < 17 {
		return indexEntry{}, false
	}
	entry := indexEntry{
		Offset: int64(binary.BigEndian.Uint64(payload[0:8])),
		Length: int(binary.BigEndian.Uint32(payload[8:12])),
		PTS:    binary.BigEndian.Uint32(payload[12:16]),
		Key:    payload[16]&1 != 0,
	}
	return entry, true
}

// writeIdxHeader 写出录像索引文件（包含索引头与全部样本记录）。
func writeIdxHeader(path string, codec string, entries []indexEntry, totalBytes int64) error {
	if path == "" {
		return errors.New("record: empty index path")
	}
	var writeBuffer bytes.Buffer
	writeBuffer.WriteString("ISMIDX01")
	codecName := normalizeCodec(codec)
	_ = binary.Write(&writeBuffer, binary.BigEndian, uint16(len(codecName)))
	writeBuffer.WriteString(codecName)
	_ = binary.Write(&writeBuffer, binary.BigEndian, uint32(len(entries)))
	_ = binary.Write(&writeBuffer, binary.BigEndian, totalBytes)
	for _, entry := range entries {
		if err := writeIdxSample(&writeBuffer, entry); err != nil {
			return err
		}
	}
	return os.WriteFile(path, writeBuffer.Bytes(), 0o644)
}

// writeIdxSample 向索引写入一条样本记录。
func writeIdxSample(writer io.Writer, entry indexEntry) error {
	sampleRecord := make([]byte, 17)
	binary.BigEndian.PutUint64(sampleRecord[0:8], uint64(entry.Offset))
	binary.BigEndian.PutUint32(sampleRecord[8:12], uint32(entry.Length))
	binary.BigEndian.PutUint32(sampleRecord[12:16], entry.PTS)
	if entry.Key {
		sampleRecord[16] = 1
	}
	_, err := writer.Write(sampleRecord)
	return err
}
