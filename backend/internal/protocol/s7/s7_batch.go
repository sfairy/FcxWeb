// Package S7 —— ISMServer 逆向还原（S7Batch.go）。
//
// 依据 legacy/analysis/symbols.json：包级提供通道关闭/重置、采集等待、点表读写缓存、
// S7ANY 地址解析与类型化读写辅助。
package s7

import (
	"encoding/binary"
	"math"
	"strconv"
	"strings"
	"sync"
	"time"
)

var (
	gatherMu    sync.Mutex
	gatherCh    = make(chan struct{}, 1)
	closeOnce   sync.Once
	realCacheMu sync.RWMutex
	realCache   map[string]cacheEntry
)

// cacheEntry 为一条实时读缓存。
type cacheEntry struct {
	Value float64
	At    time.Time
	OK    bool
}

// gatherTimeout 为单次采集等待上限。
const gatherTimeout = 30 * time.Second

// isChanClose 判断采集通道是否已关闭。
func isChanClose() bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return true
	}
	select {
	case <-ch:
		return true
	default:
		return false
	}
}

// s7RuntimeRecord 记录一条 S7 运行时事件（连接/读写异常等）。
type s7RuntimeRecord struct {
	Device string
	Kind   string
	Err    error
	At     time.Time
}

// s7RuntimeEvent 归并一条 S7 运行时事件，返回归并后的记录。
// kind 取值：connect / read / write / close。
func s7RuntimeEvent(device, kind string, err error) s7RuntimeRecord {
	rec := s7RuntimeRecord{Device: device, Kind: kind, Err: err, At: time.Now()}
	gatherMu.Lock()
	lastEvent = rec
	gatherMu.Unlock()
	return rec
}

// lastEvent 为最近一条运行时事件。
var lastEvent s7RuntimeRecord

// s7CmdKind 表示一次下发的命令类型。
type s7CmdKind int

const (
	s7CmdNone s7CmdKind = iota
	s7CmdRead
	s7CmdWrite
	s7CmdReadBack
)

// s7CommandKind 将点位类型映射为采集/下发命令类型。
func s7CommandKind(typ byte) s7CmdKind {
	switch typ {
	case s7TypeBit:
		return s7CmdWrite
	case s7TypeReal, s7TypeInt, s7TypeWord:
		return s7CmdReadBack
	default:
		return s7CmdRead
	}
}

// s7ClientFromValue 从接口值解析出 S7 写客户端。
func s7ClientFromValue(valueItem interface{}) (*s7WriteClient, bool) {
	if s7WriteClient2, ok := valueItem.(*s7WriteClient); ok {
		return s7WriteClient2, s7WriteClient2 != nil
	}
	return nil, false
}

// loadS7ReadCache 读取一条实时缓存。
func loadS7ReadCache(lookupKey string) (cacheEntry, bool) {
	realCacheMu.RLock()
	defer realCacheMu.RUnlock()
	cacheItem, ok := realCache[lookupKey]
	return cacheItem, ok
}

// storeS7ReadCache 写入一条实时缓存。
func storeS7ReadCache(lookupKey string, count float64, operationSucceeded bool) {
	realCacheMu.Lock()
	if realCache == nil {
		realCache = map[string]cacheEntry{}
	}
	realCache[lookupKey] = cacheEntry{Value: count, At: time.Now(), OK: operationSucceeded}
	realCacheMu.Unlock()
}

// clearS7ReadCache 清空实时缓存。
func clearS7ReadCache() {
	realCacheMu.Lock()
	realCache = nil
	realCacheMu.Unlock()
}

// str2bytes 将字符串按字节展开，不足位补 0（用于写入非 ASCII 长度对齐）。
func str2bytes(text string) []byte {
	return []byte(text)
}

// encodeS7Text 按 S7 字符集把字符串编码为字节串（GB2312/ASCII 场景直接取 UTF-8 字节）。
func encodeS7Text(text string) []byte {
	return []byte(text)
}

// decodeS7Text 解码 S7 字符串，剔除尾部补白。
func decodeS7Text(payload []byte) string {
	count := len(payload)
	for count > 0 && (payload[count-1] == 0x00 || payload[count-1] == ' ') {
		count--
	}
	return string(payload[:count])
}

// isS7TransportErr 判断错误是否为传输层错误（需要重连）。
func isS7TransportErr(err error) bool {
	if err == nil {
		return false
	}
	transportError := err.Error()
	return strings.Contains(transportError, "connection refused") ||
		strings.Contains(transportError, "broken pipe") ||
		strings.Contains(transportError, "use of closed") ||
		strings.Contains(transportError, "EOF") ||
		strings.Contains(transportError, "i/o timeout")
}

// s7HasStreamCorruption 判断响应流是否错位（TPKT 长度异常等）。
func s7HasStreamCorruption(err error) bool {
	if err == nil {
		return false
	}
	corruptionError := err.Error()
	return strings.Contains(corruptionError, "tpkt") || strings.Contains(corruptionError, "handshake")
}

// s7ReadArea 按名称解析存储区编号，缺省为 M 区。
func s7ReadArea(area string) s7Area {
	switch strings.ToUpper(strings.TrimSpace(area)) {
	case "E", "EB", "I", "IB", "INPUT":
		return s7AreaEB
	case "A", "AB", "Q", "QB", "OUTPUT":
		return s7AreaAB
	case "DB":
		return s7AreaDB
	default:
		return s7AreaM
	}
}

// s7ReadSize 返回一个数据元素占用字节数（Bit=0）。
func s7ReadSize(typ byte) byte {
	switch typ {
	case s7TypeBit:
		return 0
	case s7TypeByte:
		return 1
	case s7TypeWord:
		return 2
	case s7TypeInt:
		return 4
	case s7TypeReal:
		return 4
	case s7TypeDT:
		return 8
	default:
		return 2
	}
}

// s7ResponseItemSize 返回解码响应数据项所需的元素字节数。
func s7ResponseItemSize(typ byte) int {
	sizeCount := int(s7ReadSize(typ))
	if sizeCount == 0 {
		return 1
	}
	return sizeCount
}

// s7ReadAddress 解析形如 "M10.3"、"DB1.DBD20"、"E2.0" 的 S7 地址。
func s7ReadAddress(addr string) (s7Point, error) {
	var s7Point2 s7Point
	s7Point2.Type = s7TypeByte
	s7Point2.Area = s7AreaM
	text := strings.ToUpper(strings.TrimSpace(addr))
	i := 0
	for i < len(text) && text[i] >= 'A' && text[i] <= 'Z' {
		i++
	}
	area := text[:i]
	rest := text[i:]
	switch area {
	case "E", "I", "EB", "IB", "INPUT":
		s7Point2.Area = s7AreaEB
	case "A", "Q", "AB", "QB", "OUTPUT":
		s7Point2.Area = s7AreaAB
	case "M", "MK", "MERKER":
		s7Point2.Area = s7AreaM
	case "DB":
		s7Point2.Area = s7AreaDB
	default:
		s7Point2.Area = s7AreaM
	}
	// 类型宽度后缀
	typ := byte(0)
	for _, addressValue := range []struct {
		sfx string
		typ byte
	}{
		{"DBB", s7TypeByte}, {"DBW", s7TypeWord}, {"DBD", s7TypeInt}, {"DBX", s7TypeBit},
		{"MB", s7TypeByte}, {"MW", s7TypeWord}, {"MD", s7TypeInt}, {"MX", s7TypeBit},
	} {
		if strings.HasSuffix(strings.ToUpper(addr), addressValue.sfx) {
			typ = addressValue.typ
			break
		}
	}
	digits := make([]rune, 0, 16)
	for _, currentAddressValue := range rest {
		if currentAddressValue >= '0' && currentAddressValue <= '9' {
			digits = append(digits, currentAddressValue)
			continue
		}
		if currentAddressValue == '.' && area == "DB" {
			continue
		}
		break
	}
	numberValue := 0
	for _, previousAddressValue := range digits {
		numberValue = numberValue*10 + int(previousAddressValue-'0')
	}
	s7Point2.Start = numberValue
	if typ != 0 {
		s7Point2.Type = typ
	}
	if s7Point2.Type == s7TypeBit {
		// 取小数位作为位号
		if dot := strings.LastIndex(addr, "."); dot >= 0 {
			number, err := strconv.Atoi(strings.TrimSpace(addr[dot+1:]))
			if err == nil && number >= 0 && number <= 7 {
				s7Point2.BitNo = number
			}
		}
	}
	s7Point2.Key = strings.TrimSpace(addr)
	if s7Point2.Key == "" {
		return s7Point2, errS7BadAddress
	}
	return s7Point2, nil
}

// errS7BadAddress 表示地址非法。
var errS7BadAddress = newErr("s7: bad address")

// newErr 构造简单错误。
func newErr(text string) error { return &simpleErr{simpleMessage: text} }

type simpleErr struct{ simpleMessage string }

func (currentSimpleErr *simpleErr) Error() string { return currentSimpleErr.simpleMessage }

// s7FormatReadbackFloat 按类型把回读字节格式化为浮点值。
func s7FormatReadbackFloat(typ byte, payload []byte) (float64, bool) {
	switch typ {
	case s7TypeBit:
		if len(payload) == 0 {
			return 0, false
		}
		if payload[0]&0x02 != 0 {
			return 1, true
		}
		return 0, true
	case s7TypeByte:
		if len(payload) == 0 {
			return 0, false
		}
		return float64(int8(payload[0])), true
	case s7TypeWord:
		if len(payload) < 2 {
			return 0, false
		}
		return float64(int16(binary.BigEndian.Uint16(payload))), true
	case s7TypeInt:
		if len(payload) < 4 {
			return 0, false
		}
		return float64(int32(binary.BigEndian.Uint32(payload))), true
	case s7TypeReal:
		if len(payload) < 4 {
			return 0, false
		}
		return float64(math.Float32frombits(binary.BigEndian.Uint32(payload))), true
	case s7TypeDT:
		if len(payload) < 8 {
			return 0, false
		}
		number := 0
		for _, readbackValue := range payload[:4] {
			number = number*100 + bcdByteToByte(readbackValue)
		}
		return float64(number), true
	default:
		if len(payload) == 0 {
			return 0, false
		}
		return float64(payload[0]), true
	}
}

// bcdByteToByte 将单个 BCD 字节转为整数。
func bcdByteToByte(payloadData byte) int {
	return int(payloadData>>4)*10 + int(payloadData&0x0F)
}

// s7BatchReadResult 为一次批量读事件的汇总。
type s7BatchReadResult struct {
	Device string
	At     time.Time
	Total  int
	OK     int
	Err    error
}

// s7BatchReadEvent 执行一次批量读并汇总结果。
func s7BatchReadEvent(s7Conn2 *s7Conn, device string, pts []s7Point) s7BatchReadResult {
	s7BatchReadResultResult := s7BatchReadResult{Device: device, At: time.Now(), Total: len(pts)}
	if len(pts) == 0 {
		return s7BatchReadResultResult
	}
	vals, err := readS7Data(s7Conn2, pts)
	if err != nil {
		s7BatchReadResultResult.Err = err
		s7RuntimeEvent(device, "read", err)
		return s7BatchReadResultResult
	}
	for i, eventValue := range pts {
		if i >= len(vals) {
			break
		}
		storeS7ReadCache(eventValue.Key, vals[i], true)
		s7BatchReadResultResult.OK++
	}
	return s7BatchReadResultResult
}

// s7WriteReadback 判断某个点是否需要在写后回读校验。
func s7WriteReadback(typ byte) bool {
	return typ == s7TypeReal || typ == s7TypeInt || typ == s7TypeWord
}

// s7WriteOnly 判断某个点是否只写不回读。
func s7WriteOnly(typ byte) bool {
	return typ == s7TypeBit
}

// normalizeS7BoolWrite 将任意数值归一化为 S7 布尔写入字节。
func normalizeS7BoolWrite(count float64) []byte {
	if count != 0 {
		return []byte{1}
	}
	return []byte{0}
}

// readS7Data 通过已握手连接批量读取点位。
func readS7Data(s7Conn2 *s7Conn, pts []s7Point) ([]float64, error) {
	if s7Conn2 == nil {
		return nil, errS7NoConn
	}
	itemList := make([]s7ItemReq, 0, len(pts))
	for _, valueItem := range pts {
		itemList = append(itemList, s7ItemReq{
			Area: valueItem.Area, DBNo: valueItem.DB, Start: valueItem.Start,
			Count: 1, BitNo: valueItem.BitNo & 0x07, IsBit: valueItem.Type == s7TypeBit,
			Size: s7ReadSize(valueItem.Type),
		})
	}
	_ = itemList
	if s7Conn2.up == nil {
		return nil, errS7NoConn
	}
	out := make([]float64, 0, len(pts))
	for _, currentValueItem := range pts {
		size := int(s7ReadSize(currentValueItem.Type))
		if size <= 0 {
			size = 1
		}
		readBuffer := make([]byte, size)
		var err error
		switch currentValueItem.Area {
		case s7AreaDB:
			err = s7Conn2.up.AGReadMB(currentValueItem.Start, size, readBuffer)
		case s7AreaM:
			err = s7Conn2.up.AGReadDB(currentValueItem.DB, currentValueItem.Start, size, readBuffer)
		case s7AreaEB:
			err = s7Conn2.up.AGReadEB(currentValueItem.Start, size, readBuffer)
		case s7AreaAB:
			err = s7Conn2.up.AGReadAB(currentValueItem.Start, size, readBuffer)
		default:
			err = s7Conn2.up.AGReadMB(currentValueItem.Start, size, readBuffer)
		}
		if err != nil {
			return nil, err
		}
		textValue, ok := s7FormatReadbackFloat(currentValueItem.Type, readBuffer)
		if !ok {
			textValue = 0
		}
		out = append(out, textValue)
	}
	return out, nil
}

// errS7NoConn 表示连接未建立。
var errS7NoConn = newErr("s7: not connected")
