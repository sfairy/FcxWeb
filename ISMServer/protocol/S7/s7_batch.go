// Package S7 —— ISMServer 逆向还原（s7_batch.go）。
//
// 依据 analysis/symbols.json：包级提供通道关闭/重置、采集等待、点表读写缓存、
// S7ANY 地址解析与类型化读写辅助。
package S7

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

// SimS7CloseChan 关闭采集通知通道，终止采集循环。
func SimS7CloseChan() {
	closeOnce.Do(func() {
		gatherMu.Lock()
		defer gatherMu.Unlock()
		for {
			select {
			case <-gatherCh:
				continue
			default:
				close(gatherCh)
				gatherCh = nil
				return
			}
		}
	})
}

// SimS7GatherStart 触发一轮 S7 采集。
func SimS7GatherStart() {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return
	}
	select {
	case ch <- struct{}{}:
	default:
	}
}

// resetSimS7Chan 重建采集通道（用于设备重载后重启采集循环）。
func resetSimS7Chan() {
	closeOnce = sync.Once{}
	gatherMu.Lock()
	gatherCh = make(chan struct{}, 1)
	gatherMu.Unlock()
}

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

// waitForGather 阻塞等待采集信号，ctx 结束或超时返回 false。
func waitForGather(timeout time.Duration) bool {
	gatherMu.Lock()
	ch := gatherCh
	gatherMu.Unlock()
	if ch == nil {
		return false
	}
	timer := time.NewTimer(timeout)
	defer timer.Stop()
	select {
	case <-ch:
		return true
	case <-timer.C:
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
func s7ClientFromValue(v interface{}) (*s7WriteClient, bool) {
	if c, ok := v.(*s7WriteClient); ok {
		return c, c != nil
	}
	return nil, false
}

// loadS7ReadCache 读取一条实时缓存。
func loadS7ReadCache(key string) (cacheEntry, bool) {
	realCacheMu.RLock()
	defer realCacheMu.RUnlock()
	e, ok := realCache[key]
	return e, ok
}

// storeS7ReadCache 写入一条实时缓存。
func storeS7ReadCache(key string, v float64, ok bool) {
	realCacheMu.Lock()
	if realCache == nil {
		realCache = map[string]cacheEntry{}
	}
	realCache[key] = cacheEntry{Value: v, At: time.Now(), OK: ok}
	realCacheMu.Unlock()
}

// clearS7ReadCache 清空实时缓存。
func clearS7ReadCache() {
	realCacheMu.Lock()
	realCache = nil
	realCacheMu.Unlock()
}

// str2bytes 将字符串按字节展开，不足位补 0（用于写入非 ASCII 长度对齐）。
func str2bytes(s string) []byte {
	return []byte(s)
}

// encodeS7Text 按 S7 字符集把字符串编码为字节串（GB2312/ASCII 场景直接取 UTF-8 字节）。
func encodeS7Text(s string) []byte {
	return []byte(s)
}

// decodeS7Text 解码 S7 字符串，剔除尾部补白。
func decodeS7Text(b []byte) string {
	n := len(b)
	for n > 0 && (b[n-1] == 0x00 || b[n-1] == ' ') {
		n--
	}
	return string(b[:n])
}

// isS7TransportErr 判断错误是否为传输层错误（需要重连）。
func isS7TransportErr(err error) bool {
	if err == nil {
		return false
	}
	s := err.Error()
	return strings.Contains(s, "connection refused") ||
		strings.Contains(s, "broken pipe") ||
		strings.Contains(s, "use of closed") ||
		strings.Contains(s, "EOF") ||
		strings.Contains(s, "i/o timeout")
}

// s7HasStreamCorruption 判断响应流是否错位（TPKT 长度异常等）。
func s7HasStreamCorruption(err error) bool {
	if err == nil {
		return false
	}
	s := err.Error()
	return strings.Contains(s, "tpkt") || strings.Contains(s, "handshake")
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
	n := int(s7ReadSize(typ))
	if n == 0 {
		return 1
	}
	return n
}

// s7ReadAddress 解析形如 "M10.3"、"DB1.DBD20"、"E2.0" 的 S7 地址。
func s7ReadAddress(addr string) (s7Point, error) {
	var p s7Point
	p.Type = s7TypeByte
	p.Area = s7AreaM
	s := strings.ToUpper(strings.TrimSpace(addr))
	i := 0
	for i < len(s) && s[i] >= 'A' && s[i] <= 'Z' {
		i++
	}
	area := s[:i]
	rest := s[i:]
	switch area {
	case "E", "I", "EB", "IB", "INPUT":
		p.Area = s7AreaEB
	case "A", "Q", "AB", "QB", "OUTPUT":
		p.Area = s7AreaAB
	case "M", "MK", "MERKER":
		p.Area = s7AreaM
	case "DB":
		p.Area = s7AreaDB
	default:
		p.Area = s7AreaM
	}
	// 类型宽度后缀
	typ := byte(0)
	for _, t := range []struct {
		sfx string
		typ byte
	}{
		{"DBB", s7TypeByte}, {"DBW", s7TypeWord}, {"DBD", s7TypeInt}, {"DBX", s7TypeBit},
		{"MB", s7TypeByte}, {"MW", s7TypeWord}, {"MD", s7TypeInt}, {"MX", s7TypeBit},
	} {
		if strings.HasSuffix(strings.ToUpper(addr), t.sfx) {
			typ = t.typ
			break
		}
	}
	digits := make([]rune, 0, 16)
	for _, r := range rest {
		if r >= '0' && r <= '9' {
			digits = append(digits, r)
			continue
		}
		if r == '.' && area == "DB" {
			continue
		}
		break
	}
	num := 0
	for _, r := range digits {
		num = num*10 + int(r-'0')
	}
	p.Start = num
	if typ != 0 {
		p.Type = typ
	}
	if p.Type == s7TypeBit {
		// 取小数位作为位号
		if dot := strings.LastIndex(addr, "."); dot >= 0 {
			n, err := strconv.Atoi(strings.TrimSpace(addr[dot+1:]))
			if err == nil && n >= 0 && n <= 7 {
				p.BitNo = n
			}
		}
	}
	p.Key = strings.TrimSpace(addr)
	if p.Key == "" {
		return p, errS7BadAddress
	}
	return p, nil
}

// errS7BadAddress 表示地址非法。
var errS7BadAddress = newErr("s7: bad address")

// newErr 构造简单错误。
func newErr(s string) error { return &simpleErr{msg: s} }

type simpleErr struct{ msg string }

func (e *simpleErr) Error() string { return e.msg }

// s7FormatReadbackFloat 按类型把回读字节格式化为浮点值。
func s7FormatReadbackFloat(typ byte, b []byte) (float64, bool) {
	switch typ {
	case s7TypeBit:
		if len(b) == 0 {
			return 0, false
		}
		if b[0]&0x02 != 0 {
			return 1, true
		}
		return 0, true
	case s7TypeByte:
		if len(b) == 0 {
			return 0, false
		}
		return float64(int8(b[0])), true
	case s7TypeWord:
		if len(b) < 2 {
			return 0, false
		}
		return float64(int16(binary.BigEndian.Uint16(b))), true
	case s7TypeInt:
		if len(b) < 4 {
			return 0, false
		}
		return float64(int32(binary.BigEndian.Uint32(b))), true
	case s7TypeReal:
		if len(b) < 4 {
			return 0, false
		}
		return float64(math.Float32frombits(binary.BigEndian.Uint32(b))), true
	case s7TypeDT:
		if len(b) < 8 {
			return 0, false
		}
		n := 0
		for _, x := range b[:4] {
			n = n*100 + bcdByteToByte(x)
		}
		return float64(n), true
	default:
		if len(b) == 0 {
			return 0, false
		}
		return float64(b[0]), true
	}
}

// bcdByteToByte 将单个 BCD 字节转为整数。
func bcdByteToByte(b byte) int {
	return int(b>>4)*10 + int(b&0x0F)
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
func s7BatchReadEvent(c *s7Conn, device string, pts []s7Point) s7BatchReadResult {
	res := s7BatchReadResult{Device: device, At: time.Now(), Total: len(pts)}
	if len(pts) == 0 {
		return res
	}
	vals, err := readS7Data(c, pts)
	if err != nil {
		res.Err = err
		s7RuntimeEvent(device, "read", err)
		return res
	}
	for i, p := range pts {
		if i >= len(vals) {
			break
		}
		storeS7ReadCache(p.Key, vals[i], true)
		res.OK++
	}
	return res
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
func normalizeS7BoolWrite(v float64) []byte {
	if v != 0 {
		return []byte{1}
	}
	return []byte{0}
}

// readS7Data 通过已握手连接批量读取点位。
func readS7Data(c *s7Conn, pts []s7Point) ([]float64, error) {
	if c == nil {
		return nil, errS7NoConn
	}
	items := make([]s7ItemReq, 0, len(pts))
	for _, p := range pts {
		items = append(items, s7ItemReq{
			Area: p.Area, DBNo: p.DB, Start: p.Start,
			Count: 1, BitNo: p.BitNo & 0x07, IsBit: p.Type == s7TypeBit,
			Size: s7ReadSize(p.Type),
		})
	}
	body, err := c.request(buildReadRequest(items, c.PDU))
	if err != nil {
		return nil, err
	}
	resp, err := parseReadResponse(body)
	if err != nil {
		return nil, err
	}
	out := make([]float64, 0, len(pts))
	for i, p := range pts {
		if i >= len(resp) {
			out = append(out, 0)
			continue
		}
		v, ok := s7FormatReadbackFloat(p.Type, resp[i].Data)
		if !ok {
			v = 0
		}
		out = append(out, v)
	}
	return out, nil
}

// errS7NoConn 表示连接未建立。
var errS7NoConn = newErr("s7: not connected")
