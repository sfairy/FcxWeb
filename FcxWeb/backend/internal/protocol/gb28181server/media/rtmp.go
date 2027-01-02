// Package media —— FcxWeb 逆向还原（Rtmp.go）。
//
// 极简 RTMP 服务端（RTMPServer）：C0/C1/C2 握手、AMF0 connect/createStream/
// publish 命令解析、chunk 读写，将发布的视频流桥接到 Hub。
package media

import (
	"encoding/binary"
	"errors"
	"fmt"
	"io"
	"math"
	"net"
	"sync"
	"time"
)

const (
	rtmpPort      = 1935
	rtmpChunkHead = 12
	rtmpProtoSize = 1536
	maxRTMPMsgLen = 16 << 20
)

// RTMPServer RTMP 推流服务端。
type RTMPServer struct {
	mu     sync.Mutex
	ln     net.Listener
	hub    *Hub
	stopCh chan struct{}
	once   sync.Once
	wg     sync.WaitGroup
}

// NewRTMPServer 创建 RTMP 服务端，绑定流中心。
func NewRTMPServer(hub *Hub) *RTMPServer {
	return &RTMPServer{hub: hub, stopCh: make(chan struct{})}
}

// Start 监听端口并接受推流连接（非阻塞）。
func (rTMPServer *RTMPServer) Start(addr string) error {
	ln, err := net.Listen("tcp", addr)
	if err != nil {
		return err
	}
	rTMPServer.mu.Lock()
	rTMPServer.ln = ln
	rTMPServer.mu.Unlock()
	rTMPServer.wg.Add(1)
	go func() {
		defer rTMPServer.wg.Done()
		for {
			serverValue, err := ln.Accept()
			if err != nil {
				select {
				case <-rTMPServer.stopCh:
					return
				default:
					return
				}
			}
			rTMPServer.wg.Add(1)
			go func() {
				defer rTMPServer.wg.Done()
				rTMPServer.handleConn(serverValue)
			}()
		}
	}()
	return nil
}

// Stop 停止监听。
func (rTMPServer *RTMPServer) Stop() {
	rTMPServer.once.Do(func() { close(rTMPServer.stopCh) })
	if rTMPServer.ln != nil {
		rTMPServer.ln.Close()
	}
	rTMPServer.wg.Wait()
}

// handleConn 处理一条推流连接：握手→connect→publish→收流。
func (rTMPServer *RTMPServer) handleConn(conn net.Conn) {
	defer conn.Close()
	conn.SetDeadline(time.Now().Add(30 * time.Second))
	if err := rtmpHandshake(conn); err != nil {
		return
	}
	rd := newRTMPChunkReader(conn)
	wr := &rtmpChunkWriter{conn: conn, chunkSize: 128}
	for {
		connMessage, err := rd.readMessage()
		if err != nil {
			return
		}
		switch connMessage.typeID {
		case 1: // SetChunkSize 已在 reader 中生效
			continue
		case 2, 3, 4, 5, 6: // Abort/Ack/UserControl/WindowAck/SetPeerBandwidth
			continue
		case 17, 20: // AMF3/AMF0 command
			payload := connMessage.payload
			if connMessage.typeID == 17 && len(payload) > 0 && payload[0] == 0 {
				payload = payload[1:]
			}
			args, cmd := parseAMF0Command(payload)
			txn := amfCommandTxn(args)
			switch cmd {
			case "connect":
				_ = wr.writeMessage(5, 0, []byte{0x00, 0x26, 0x25, 0xA0})       // Window Ack Size 2.5MB
				_ = wr.writeMessage(6, 0, []byte{0x00, 0x26, 0x25, 0xA0, 0x02}) // Set Peer Bandwidth
				_ = wr.writeMessage(20, 0, buildAMF0Command("_result", txn, buildConnectProps(), buildConnectInfo()))
			case "releaseStream", "FCPublish", "_checkbw":
				_ = wr.writeMessage(20, 0, buildAMF0Command("_result", txn, nil))
			case "createStream":
				_ = wr.writeMessage(20, 0, buildAMF0Command("_result", txn, nil, float64(1)))
			case "publish":
				streamName := firstAMF0String(args)
				if streamName == "" {
					streamName = "live"
				}
				_ = wr.writeMessage(20, 0, buildAMF0Command("onStatus", 0, nil,
					writeAMF0ObjectMap(nil, "level", "status", "code", "NetStream.Publish.Start", "description", "Start publishing")))
				conn.SetDeadline(time.Time{})
				rTMPServer.serveStream(rd, streamName)
				return
			case "deleteStream", "closeStream":
				return
			}
		}
	}
}

func (rTMPServer *RTMPServer) serveStream(rd *rtmpChunkReader, streamName string) {
	st := rTMPServer.hub.GetOrCreate(streamName)
	for {
		streamMessage, err := rd.readMessage()
		if err != nil {
			return
		}
		if streamMessage.typeID == 9 { // video FLV tag body
			payload := streamMessage.payload
			if len(payload) < 2 {
				continue
			}
			codecID := payload[0] & 0x0F
			switch codecID {
			case 7, 12: // AVC / HEVC
				if len(payload) <= 5 || payload[1] != 1 { // 跳过 sequence header 等非 NALU 包
					continue
				}
				codec := byte(0x09)
				if codecID == 12 {
					codec = 0x0C
				}
				st.Publish(PSFrame{IsVideo: true, Codec: codec, Data: append([]byte(nil), payload[5:]...), PTS: streamMessage.timestamp})
			}
		} else if streamMessage.typeID == 8 { // audio FLV tag body
			payload := streamMessage.payload
			if len(payload) < 2 {
				continue
			}
			format := payload[0] >> 4
			codec := byte(0x87)
			data := payload[1:]
			switch format {
			case 10: // AAC
				if len(payload) < 3 || payload[1] != 1 {
					continue
				}
				codec = 0x0A
				data = payload[2:]
			case 8: // G.711 A-law
				codec = 0x87
			case 7: // G.711 mu-law
				codec = 0x88
			default:
				codec = format << 4
			}
			st.Publish(PSFrame{IsVideo: false, Codec: codec, Data: append([]byte(nil), data...), PTS: streamMessage.timestamp})
		}
	}
}

// rtmpHandshake 执行 C0/C1/C2 与 S0/S1/S2 握手。
func rtmpHandshake(conn net.Conn) error {
	hdr := make([]byte, 1)
	if _, err := io.ReadFull(conn, hdr); err != nil { // C0
		return err
	}
	if hdr[0] != 3 {
		return fmt.Errorf("rtmp: unsupported version %d", hdr[0])
	}
	clientHello := make([]byte, rtmpProtoSize)
	if _, err := io.ReadFull(conn, clientHello); err != nil { // C1
		return err
	}
	serverHello := make([]byte, rtmpProtoSize)
	binary.BigEndian.PutUint32(serverHello[0:4], uint32(time.Now().Unix()))
	copy(serverHello[8:], clientHello[8:])
	if _, err := conn.Write([]byte{3}); err != nil { // S0
		return err
	}
	if _, err := conn.Write(serverHello); err != nil { // S1
		return err
	}
	if _, err := conn.Write(clientHello); err != nil { // S2 = echo C1
		return err
	}
	return nil
}

// rtmpChunkStream 单个 chunk stream 的跨 chunk 状态。
type rtmpChunkStream struct {
	timestamp      uint32
	timestampDelta uint32
	length         int
	typ            byte
	streamID       uint32
	hasExt         bool
	extAbsolute    bool
	payload        []byte
}

// rtmpChunkReader chunk 层读取器（完整支持 Type0/1/2/3 头、扩展 csid、扩展时间戳与多 chunk 重组）。
type rtmpChunkReader struct {
	conn      net.Conn
	chunkSize int
	streams   map[uint32]*rtmpChunkStream
}

func newRTMPChunkReader(conn net.Conn) *rtmpChunkReader {
	return &rtmpChunkReader{conn: conn, chunkSize: 128, streams: map[uint32]*rtmpChunkStream{}}
}

// rtmpChunk 解析后的 chunk。
type rtmpChunk struct {
	csid      uint32
	timestamp uint32
	length    int
	typ       byte
	payload   []byte
	complete  bool
}

// rtmpMessage 组合后的消息。
type rtmpMessage struct {
	typeID    byte
	timestamp uint32
	payload   []byte
}

func (r *rtmpChunkReader) chunkLimit() int {
	if r.chunkSize <= 0 {
		return 128
	}
	return r.chunkSize
}

func (r *rtmpChunkReader) streamFor(csid uint32) *rtmpChunkStream {
	if r.streams == nil {
		r.streams = map[uint32]*rtmpChunkStream{}
	}
	st := r.streams[csid]
	if st == nil {
		st = &rtmpChunkStream{}
		r.streams[csid] = st
	}
	return st
}

func (currentRtmpChunkReader *rtmpChunkReader) readChunk() (*rtmpChunk, error) {
	basics := make([]byte, 1)
	if _, err := io.ReadFull(currentRtmpChunkReader.conn, basics); err != nil {
		return nil, err
	}
	fmtByte := basics[0]
	fmtType := (fmtByte >> 6) & 0x03
	csid := uint32(fmtByte & 0x3F)
	switch csid {
	case 0:
		extra := make([]byte, 1)
		if _, err := io.ReadFull(currentRtmpChunkReader.conn, extra); err != nil {
			return nil, err
		}
		csid = 64 + uint32(extra[0])
	case 1:
		extra := make([]byte, 2)
		if _, err := io.ReadFull(currentRtmpChunkReader.conn, extra); err != nil {
			return nil, err
		}
		csid = 64 + uint32(extra[0]) + uint32(extra[1])*256
	}
	st := currentRtmpChunkReader.streamFor(csid)
	readUint32 := func() (uint32, error) {
		var raw [4]byte
		if _, err := io.ReadFull(currentRtmpChunkReader.conn, raw[:]); err != nil {
			return 0, err
		}
		return binary.BigEndian.Uint32(raw[:]), nil
	}
	switch fmtType {
	case 0:
		head := make([]byte, 11)
		if _, err := io.ReadFull(currentRtmpChunkReader.conn, head); err != nil {
			return nil, err
		}
		tsField := uint32(head[0])<<16 | uint32(head[1])<<8 | uint32(head[2])
		st.length = int(head[3]) | int(head[4])<<8 | int(head[5])<<16
		st.typ = head[6]
		st.streamID = binary.LittleEndian.Uint32(head[7:11])
		st.hasExt = tsField == 0xFFFFFF
		st.timestamp = tsField
		st.extAbsolute = true
		if st.hasExt {
			ext, err := readUint32()
			if err != nil {
				return nil, err
			}
			st.timestamp = ext
		}
		st.timestampDelta = 0
		st.payload = nil
	case 1:
		head := make([]byte, 7)
		if _, err := io.ReadFull(currentRtmpChunkReader.conn, head); err != nil {
			return nil, err
		}
		delta := uint32(head[0])<<16 | uint32(head[1])<<8 | uint32(head[2])
		st.length = int(head[3]) | int(head[4])<<8 | int(head[5])<<16
		st.typ = head[6]
		st.hasExt = delta == 0xFFFFFF
		st.extAbsolute = false
		if st.hasExt {
			ext, err := readUint32()
			if err != nil {
				return nil, err
			}
			delta = ext
		}
		st.timestampDelta = delta
		st.timestamp += delta
		st.payload = nil
	case 2:
		head := make([]byte, 3)
		if _, err := io.ReadFull(currentRtmpChunkReader.conn, head); err != nil {
			return nil, err
		}
		delta := uint32(head[0])<<16 | uint32(head[1])<<8 | uint32(head[2])
		st.hasExt = delta == 0xFFFFFF
		st.extAbsolute = false
		if st.hasExt {
			ext, err := readUint32()
			if err != nil {
				return nil, err
			}
			delta = ext
		}
		st.timestampDelta = delta
		st.timestamp += delta
		st.payload = nil
	case 3:
		newMessage := len(st.payload) == 0
		if st.hasExt {
			ext, err := readUint32()
			if err != nil {
				return nil, err
			}
			if newMessage {
				if st.extAbsolute {
					st.timestamp = ext
				} else {
					st.timestampDelta = ext
					st.timestamp += ext
				}
			}
		} else if newMessage && st.timestampDelta > 0 {
			st.timestamp += st.timestampDelta
		}
		if newMessage {
			st.payload = nil
		}
	}
	if st.length <= 0 || st.length > maxRTMPMsgLen {
		return nil, errors.New("rtmp: bad message length")
	}
	remaining := st.length - len(st.payload)
	if remaining <= 0 {
		return nil, errors.New("rtmp: chunk overflow")
	}
	pieceLen := currentRtmpChunkReader.chunkLimit()
	if pieceLen > remaining {
		pieceLen = remaining
	}
	piece := make([]byte, pieceLen)
	if _, err := io.ReadFull(currentRtmpChunkReader.conn, piece); err != nil {
		return nil, err
	}
	st.payload = append(st.payload, piece...)
	return &rtmpChunk{
		csid:      csid,
		timestamp: st.timestamp,
		length:    st.length,
		typ:       st.typ,
		payload:   piece,
		complete:  len(st.payload) >= st.length,
	}, nil
}

func (currentRtmpChunkReader *rtmpChunkReader) readPacket() (*rtmpChunk, error) {
	return currentRtmpChunkReader.readChunk()
}

// readMessage 组合同 csid 的多个 chunk 直至完整消息。
func (currentRtmpChunkReader *rtmpChunkReader) readMessage() (*rtmpMessage, error) {
	for {
		ch, err := currentRtmpChunkReader.readChunk()
		if err != nil {
			return nil, err
		}
		st := currentRtmpChunkReader.streamFor(ch.csid)
		if !ch.complete {
			continue
		}
		payload := append([]byte(nil), st.payload...)
		st.payload = nil
		if ch.typ == 1 && len(payload) >= 4 {
			newSize := int(binary.BigEndian.Uint32(payload[:4]) & 0x7FFFFFFF)
			if newSize >= 1 && newSize <= maxRTMPMsgLen {
				currentRtmpChunkReader.chunkSize = newSize
			}
		}
		return &rtmpMessage{typeID: ch.typ, timestamp: ch.timestamp, payload: payload}, nil
	}
}

// rtmpChunkWriter 按 chunkSize 分片写出 RTMP 消息（Type0 首片 + Type3 续片）。
type rtmpChunkWriter struct {
	conn      net.Conn
	cid       uint32
	out       uint32
	chunkSize int
}

func (w *rtmpChunkWriter) limit() int {
	if w.chunkSize <= 0 {
		return 128
	}
	return w.chunkSize
}

func (currentRtmpChunkWriter *rtmpChunkWriter) writeMessage(typeID byte, ts uint32, payload []byte) error {
	if len(payload) > maxRTMPMsgLen {
		return errors.New("rtmp: message too large")
	}
	const csid = byte(3)
	useExt := ts >= 0xFFFFFF
	hdr := make([]byte, 0, 16)
	hdr = append(hdr, csid) // fmt=0
	if useExt {
		hdr = append(hdr, 0xFF, 0xFF, 0xFF)
	} else {
		hdr = append(hdr, byte(ts), byte(ts>>8), byte(ts>>16))
	}
	length := len(payload)
	hdr = append(hdr,
		byte(length), byte(length>>8), byte(length>>16),
		typeID,
		0x00, 0x00, 0x00, 0x00, // Message Stream ID = 0 (little endian)
	)
	if useExt {
		hdr = binary.BigEndian.AppendUint32(hdr, ts)
	}
	limit := currentRtmpChunkWriter.limit()
	first := length
	if first > limit {
		first = limit
	}
	if _, err := currentRtmpChunkWriter.conn.Write(hdr); err != nil {
		return err
	}
	if first > 0 {
		if _, err := currentRtmpChunkWriter.conn.Write(payload[:first]); err != nil {
			return err
		}
	}
	rest := payload[first:]
	for len(rest) > 0 {
		contHdr := []byte{0xC0 | csid} // fmt=3
		if useExt {
			contHdr = binary.BigEndian.AppendUint32(contHdr, ts)
		}
		if _, err := currentRtmpChunkWriter.conn.Write(contHdr); err != nil {
			return err
		}
		n := len(rest)
		if n > limit {
			n = limit
		}
		if _, err := currentRtmpChunkWriter.conn.Write(rest[:n]); err != nil {
			return err
		}
		rest = rest[n:]
	}
	return nil
}

func (currentRtmpChunkWriter *rtmpChunkWriter) writeCommand(cmd string, txnl float32, args ...any) error {
	payload := make([]byte, 0, 64)
	payload = writeAMF0String(payload, cmd)
	payload = writeAMF0Number(payload, txnl)
	for _, commandValue := range args {
		payload = writeAMF0Value(payload, commandValue)
	}
	return currentRtmpChunkWriter.writeMessage(20, 0, payload)
}

func amf0ConnectResult() []byte {
	return writeAMF0ObjectMap(nil,
		"fmsVer", "FMS/3,5,7,7009",
		"capabilities", float64(31),
		"mode", float64(1),
	)
}
func amf0Null() []byte { return []byte{0x05} }

func amf0Number(count float32) []byte {
	return writeAMF0Number(nil, count)
}

func amf0String(text string) []byte { return writeAMF0String(nil, text) }

func amf0Object() []byte { return writeAMF0Object(nil) }

func buildConnectProps() []byte {
	return writeAMF0ObjectMap(nil,
		"fmsVer", "FMS/3,5,7,7009",
		"capabilities", float64(31),
		"mode", float64(1),
	)
}

func buildConnectInfo() []byte {
	return writeAMF0ObjectMap(nil,
		"level", "status",
		"code", "NetConnection.Connect.Success",
		"description", "Connection succeeded.",
		"objectEncoding", float64(0),
	)
}

func amfCommandTxn(args []any) float32 {
	if len(args) == 0 {
		return 0
	}
	switch v := args[0].(type) {
	case float64:
		return float32(v)
	case float32:
		return v
	case int:
		return float32(v)
	}
	return 0
}

func firstAMF0String(args []any) string {
	for i := 1; i < len(args); i++ {
		if text, ok := args[i].(string); ok && text != "" {
			return text
		}
	}
	for _, arg := range args {
		if text, ok := arg.(string); ok && text != "" {
			return text
		}
	}
	return ""
}

func buildAMF0Command(cmd string, txn float32, values ...any) []byte {
	out := writeAMF0String(nil, cmd)
	out = writeAMF0Number(out, txn)
	for _, value := range values {
		out = writeAMF0Value(out, value)
	}
	return out
}

func writeAMF0Value(out []byte, rawFieldValue any) []byte {
	switch amfValue := rawFieldValue.(type) {
	case nil:
		return append(out, 0x05)
	case []byte:
		return append(out, amfValue...)
	case string:
		return writeAMF0String(out, amfValue)
	case float32:
		return writeAMF0Number(out, amfValue)
	case float64:
		return writeAMF0Number64(out, amfValue)
	case int:
		return writeAMF0Number64(out, float64(amfValue))
	case bool:
		if amfValue {
			return append(out, 0x01, 0x01)
		}
		return append(out, 0x01, 0x00)
	default:
		return append(out, 0x05)
	}
}

func writeAMF0String(out []byte, text string) []byte {
	if len(text) > 0xFFFF {
		text = text[:0xFFFF]
	}
	out = append(out, 0x02)
	out = binary.BigEndian.AppendUint16(out, uint16(len(text)))
	return append(out, text...)
}

func writeAMF0Number(out []byte, count float32) []byte {
	return writeAMF0Number64(out, float64(count))
}

func writeAMF0Number64(out []byte, count float64) []byte {
	out = append(out, 0x00)
	return binary.BigEndian.AppendUint64(out, math.Float64bits(count))
}

func writeAMF0Object(out []byte) []byte {
	out = append(out, 0x03)
	return append(out, 0x00, 0x00, 0x09)
}

func writeAMF0ObjectMap(out []byte, keyValues ...any) []byte {
	out = append(out, 0x03)
	for i := 0; i+1 < len(keyValues); i += 2 {
		key, _ := keyValues[i].(string)
		out = writeAMF0String(out, key)
		out = writeAMF0Value(out, keyValues[i+1])
	}
	return append(out, 0x00, 0x00, 0x09)
}

func f32(count uint32) float32 { return math.Float32frombits(count) }

func parseAMF0StringAt(payload []byte, pos int) (string, int, bool) {
	if pos < 0 || pos+3 > len(payload) || payload[pos] != 0x02 {
		return "", pos, false
	}
	n := int(binary.BigEndian.Uint16(payload[pos+1 : pos+3]))
	start := pos + 3
	if start+n > len(payload) {
		return "", pos, false
	}
	return string(payload[start : start+n]), start + n, true
}

func parseAMF0Value(payload []byte, pos int) (any, int, bool) {
	if pos >= len(payload) {
		return nil, pos, false
	}
	switch payload[pos] {
	case 0x00: // number
		if pos+9 > len(payload) {
			return nil, pos, false
		}
		v := math.Float64frombits(binary.BigEndian.Uint64(payload[pos+1 : pos+9]))
		return v, pos + 9, true
	case 0x01: // boolean
		if pos+2 > len(payload) {
			return nil, pos, false
		}
		return payload[pos+1] != 0, pos + 2, true
	case 0x02: // string
		text, next, ok := parseAMF0StringAt(payload, pos)
		if !ok {
			return nil, pos, false
		}
		return text, next, true
	case 0x03: // object
		next, ok := skipAMF0Object(payload, pos+1, false)
		if !ok {
			return nil, pos, false
		}
		return nil, next, true
	case 0x05, 0x06: // null / undefined
		return nil, pos + 1, true
	case 0x07: // reference
		if pos+3 > len(payload) {
			return nil, pos, false
		}
		return nil, pos + 3, true
	case 0x08: // ECMA array
		next, ok := skipAMF0Object(payload, pos+1, true)
		if !ok {
			return nil, pos, false
		}
		return nil, next, true
	case 0x0A: // strict array
		if pos+5 > len(payload) {
			return nil, pos, false
		}
		count := int(binary.BigEndian.Uint32(payload[pos+1 : pos+5]))
		p := pos + 5
		for i := 0; i < count; i++ {
			_, next, ok := parseAMF0Value(payload, p)
			if !ok {
				return nil, pos, false
			}
			p = next
		}
		return nil, p, true
	default:
		return nil, pos, false
	}
}

func skipAMF0Object(payload []byte, pos int, ecma bool) (int, bool) {
	if ecma {
		if pos+4 > len(payload) {
			return pos, false
		}
		count := int(binary.BigEndian.Uint32(payload[pos : pos+4]))
		pos += 4
		for i := 0; i < count; i++ {
			_, next, ok := parseAMF0StringAt(payload, pos)
			if !ok {
				return pos, false
			}
			_, next, ok = parseAMF0Value(payload, next)
			if !ok {
				return pos, false
			}
			pos = next
		}
		return pos, true
	}
	for {
		if pos+3 > len(payload) {
			return pos, false
		}
		if payload[pos] == 0x00 && payload[pos+1] == 0x00 && payload[pos+2] == 0x09 {
			return pos + 3, true
		}
		_, next, ok := parseAMF0StringAt(payload, pos)
		if !ok {
			return pos, false
		}
		_, next, ok = parseAMF0Value(payload, next)
		if !ok {
			return pos, false
		}
		pos = next
	}
}

// parseAMF0Command 解析 AMF0 命令报文，返回参数列表（含事务号）与命令名。
func parseAMF0Command(payload []byte) ([]any, string) {
	var args []any
	cmd, pos, ok := parseAMF0StringAt(payload, 0)
	if !ok {
		return args, ""
	}
	for pos < len(payload) {
		value, next, ok := parseAMF0Value(payload, pos)
		if !ok {
			break
		}
		args = append(args, value)
		pos = next
	}
	return args, cmd
}

// buildRTMPVideoTag 将 Annex-B H264 帧组装成 RTMP Video Tag body（FLV AVC 格式）。
func buildRTMPVideoTag(annexb []byte, tsMs uint32) ([]byte, error) {
	_ = tsMs // FLV/RTMP 时间戳位于消息头，而非 tag body
	if len(annexb) < 2 {
		return nil, errors.New("rtmp: empty video frame")
	}
	nalus := splitAnnexB(annexb)
	if len(nalus) == 0 {
		// 兼容传入已是裸 NALU 的帧
		nalus = [][]byte{annexb}
	}
	hasSPS, hasPPS, hasKey := false, false, false
	for _, nalu := range nalus {
		if len(nalu) < 1 {
			continue
		}
		switch nalu[0] & 0x1F {
		case 7:
			hasSPS = true
		case 8:
			hasPPS = true
		case 5:
			hasKey = true
		}
	}
	if hasSPS && hasPPS {
		seq, err := buildAVCSequence(annexb)
		if err != nil {
			return nil, err
		}
		out := make([]byte, 0, 5+len(seq))
		out = append(out, 0x17, 0x00, 0x00, 0x00, 0x00) // keyframe+A VC, sequence header, CTS=0
		return append(out, seq...), nil
	}
	frameByte := byte(0x27) // inter frame + AVC
	if hasKey {
		frameByte = 0x17
	}
	out := make([]byte, 0, 5+len(annexb)+4*len(nalus))
	out = append(out, frameByte, 0x01, 0x00, 0x00, 0x00) // AVC NALU, CTS=0
	for _, nalu := range nalus {
		out = binary.BigEndian.AppendUint32(out, uint32(len(nalu)))
		out = append(out, nalu...)
	}
	return out, nil
}
