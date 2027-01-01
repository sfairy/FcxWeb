// Package media —— ISMServer 逆向还原（Rtmp.go）。
//
// 极简 RTMP 服务端（RTMPServer）：C0/C1/C2 握手、AMF0 connect/createStream/
// publish 命令解析、chunk 读写，将发布的视频流桥接到 Hub。
package media

import (
	"encoding/binary"
	"errors"
	"io"
	"math"
	"net"
	"sync"
	"time"
)

const (
	rtmpPort      = 1935
	rtmpChunkHead = 12
	rtmpProtoSize = 1536 + 1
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
	wr := &rtmpChunkWriter{conn: conn, cid: 0, out: 0}
	// 读取 connect 事务
	streamName := ""
	for {
		connMessage, err := rd.readMessage()
		if err != nil {
			return
		}
		if connMessage.typeID == 20 /*window ack*/ || connMessage.typeID == 6 /*ack*/ {
			continue
		}
		if connMessage.typeID == 1 || connMessage.typeID == 2 { // AMF0 command
			args, cmd := parseAMF0Command(connMessage.payload)
			_ = args
			switch cmd {
			case "connect":
				_ = wr.writeMessage(1, 1, amf0ConnectResult())
				_ = wr.writeMessage(4, 1, amf0String("status"))
			case "createStream":
				_ = wr.writeMessage(3, 1, amf0Number(1))
			case "publish":
				if len(args) > 0 {
					streamName, _ = args[0].(string)
				}
				if streamName == "" {
					streamName = "live"
				}
				_ = wr.writeMessage(5, 1, amf0Null())
				conn.SetDeadline(time.Time{})
				rTMPServer.serveStream(rd, streamName)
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
		if streamMessage.typeID == 9 { // video
			if len(streamMessage.payload) > 5 {
				st.Publish(PSFrame{IsVideo: true, Codec: 0x09, Data: streamMessage.payload[5:], PTS: streamMessage.timestamp})
			}
		} else if streamMessage.typeID == 8 { // audio
			if len(streamMessage.payload) > 2 {
				st.Publish(PSFrame{IsVideo: false, Codec: streamMessage.payload[0] >> 4, Data: streamMessage.payload[1:], PTS: streamMessage.timestamp})
			}
		}
	}
}

// rtmpHandshake 执行 C0/C1/C2 + S0/S1/S2 简化握手。
func rtmpHandshake(conn net.Conn) error {
	hdr := make([]byte, 1)
	if _, err := io.ReadFull(conn, hdr); err != nil { // C0
		return err
	}
	currentFieldValue := make([]byte, rtmpProtoSize)
	if _, err := io.ReadFull(conn, currentFieldValue); err != nil { // C1
		return err
	}
	sourceValue := make([]byte, rtmpProtoSize)
	binary.BigEndian.PutUint32(sourceValue[0:4], uint32(time.Now().Unix()))
	copy(sourceValue[4:8], []byte("ISMS"))
	copy(sourceValue[8:], currentFieldValue[8:12])
	if _, err := conn.Write(sourceValue); err != nil { // S1
		return err
	}
	currentSourceValue := make([]byte, rtmpProtoSize)
	copy(currentSourceValue[4:8], currentFieldValue[4:8])
	copy(currentSourceValue[8:], currentFieldValue[8:])
	if _, err := conn.Write(currentSourceValue); err != nil { // S2
		return err
	}
	return nil
}

// rtmpChunkReader chunk 层读取器（Type0/1/2/3 头解析）。
type rtmpChunkReader struct {
	conn     net.Conn
	streamID uint32
	prevHdr  []byte
	hasPrev  bool
}

func newRTMPChunkReader(conn net.Conn) *rtmpChunkReader { return &rtmpChunkReader{conn: conn} }

// rtmpChunk 解析后的 chunk。
type rtmpChunk struct {
	csid      uint32
	timestamp uint32
	length    int
	typ       byte
	payload   []byte
}

// rtmpMessage 组合后的消息。
type rtmpMessage struct {
	typeID    byte
	timestamp uint32
	payload   []byte
}

func (currentRtmpChunkReader *rtmpChunkReader) readChunk() (*rtmpChunk, error) {
	hdr := make([]byte, 1)
	if _, err := io.ReadFull(currentRtmpChunkReader.conn, hdr); err != nil {
		return nil, err
	}
	fmtByte := hdr[0]
	typ := (fmtByte >> 6) & 0x03
	csid := uint32(fmtByte & 0x3F)
	head := make([]byte, 11)
	if _, err := io.ReadFull(currentRtmpChunkReader.conn, head); err != nil {
		return nil, err
	}
	ch := &rtmpChunk{csid: csid, typ: typ}
	ch.timestamp = uint32(head[0])<<16 | uint32(head[1])<<8 | uint32(head[2])
	ch.length = int(head[3]) | int(head[4])<<8 | int(head[5])<<16 | int(head[6])<<24
	if typ == 0 {
		ch.timestamp = 0
	}
	if typ >= 1 {
		ch.length = int(head[3]) | int(head[4])<<8
		if typ == 2 {
			ch.timestamp = uint32(head[0])<<16 | uint32(head[1])<<8 | uint32(head[2])
		}
	}
	_ = ch.timestamp
	_ = currentRtmpChunkReader.hasPrev
	currentRtmpChunkReader.prevHdr = append(currentRtmpChunkReader.prevHdr[:0], hdr...)
	currentRtmpChunkReader.prevHdr = append(currentRtmpChunkReader.prevHdr, head...)
	currentRtmpChunkReader.hasPrev = true
	if ch.length <= 0 || ch.length > 1<<24 {
		return nil, errors.New("rtmp: bad chunk length")
	}
	ch.payload = make([]byte, ch.length)
	if _, err := io.ReadFull(currentRtmpChunkReader.conn, ch.payload); err != nil {
		return nil, err
	}
	return ch, nil
}

func (currentRtmpChunkReader *rtmpChunkReader) readPacket() (*rtmpChunk, error) {
	return currentRtmpChunkReader.readChunk()
}

// readMessage 组合 chunk 直至完整消息（简化：假设单 chunk 承载）。
func (currentRtmpChunkReader *rtmpChunkReader) readMessage() (*rtmpMessage, error) {
	ch, err := currentRtmpChunkReader.readChunk()
	if err != nil {
		return nil, err
	}
	typeID := ch.payload[0]
	body := ch.payload[1:]
	if len(body) >= 3 {
		// message stream id little endian
		body = body[3:]
	}
	return &rtmpMessage{typeID: typeID, timestamp: ch.timestamp, payload: body}, nil
}

// rtmpChunkWriter 简化 chunk 写出（Type0 固定 chunk stream 0）。
type rtmpChunkWriter struct {
	conn net.Conn
	cid  uint32
	out  uint32
}

func (currentRtmpChunkWriter *rtmpChunkWriter) writeMessage(typeID byte, ts uint32, payload []byte) error {
	hdr := []byte{0x43, byte(ts), byte(ts >> 8), byte(ts >> 16),
		byte(len(payload)), byte(len(payload) >> 8), byte(len(payload) >> 16), 0,
		typeID}
	hdr[1], hdr[2], hdr[3] = byte(ts), byte(ts>>8), byte(ts>>16)
	hdr[4], hdr[5], hdr[6] = byte(len(payload)), byte(len(payload)>>8), byte(len(payload)>>16)
	if _, err := currentRtmpChunkWriter.conn.Write(hdr); err != nil {
		return err
	}
	_, err := currentRtmpChunkWriter.conn.Write(payload)
	return err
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

func amf0ConnectResult() []byte { return amf0Object() }
func amf0Null() []byte          { return []byte{0x05} }

func amf0Number(count float32) []byte {
	return writeAMF0Number(nil, count)
}

func amf0String(text string) []byte { return writeAMF0String(nil, text) }

func amf0Object() []byte {
	out := []byte{0x03}
	out = writeAMF0String(out, "fmsVer")
	out = writeAMF0String(out, "FMS/3,5,7,7009")
	out = writeAMF0Number(out, 1)
	out = append(out, 0x00, 0x00, 0x09)
	return out
}

func writeAMF0Value(out []byte, rawFieldValue any) []byte {
	switch amfValue := rawFieldValue.(type) {
	case string:
		return writeAMF0String(out, amfValue)
	case float32:
		return writeAMF0Number(out, amfValue)
	case int:
		return writeAMF0Number(out, float32(amfValue))
	default:
		return append(out, 0x05) // null
	}
}

func writeAMF0String(out []byte, text string) []byte {
	out = append(out, 0x02)
	out = binary.BigEndian.AppendUint16(out, uint16(len(text)))
	return append(out, text...)
}

func writeAMF0Number(out []byte, count float32) []byte {
	out = append(out, 0x00)
	return binary.BigEndian.AppendUint32(out, math.Float32bits(count))
}

func writeAMF0Object(out []byte) []byte {
	out = append(out, 0x03)
	return append(out, 0x00, 0x00)
}

// parseAMF0Command 解析 AMF0 命令报文，返回参数列表与命令名。
func parseAMF0Command(payload []byte) ([]any, string) {
	var args []any
	pos := 0
	readStr := func() (string, bool) {
		if pos+2 > len(payload) || payload[pos] != 0x02 {
			return "", false
		}
		numberValue := int(binary.BigEndian.Uint16(payload[pos+1 : pos+3]))
		pos += 3
		if pos+numberValue > len(payload) {
			return "", false
		}
		text := string(payload[pos : pos+numberValue])
		pos += numberValue
		return text, true
	}
	cmd, ok := readStr()
	if !ok {
		return args, ""
	}
	for pos < len(payload) {
		commandItem := payload[pos]
		pos++
		switch commandItem {
		case 0x00: // number
			if pos+4 > len(payload) {
				return args, cmd
			}
			args = append(args, f32(binary.BigEndian.Uint32(payload[pos:pos+4])))
			pos += 4
		case 0x02: // string
			commandValue, ok := readStr()
			if !ok {
				return args, cmd
			}
			args = append(args, commandValue)
		case 0x01: // boolean
			if pos < len(payload) {
				args = append(args, payload[pos] != 0)
				pos++
			}
		case 0x05: // null
			args = append(args, nil)
		default:
			return args, cmd
		}
	}
	return args, cmd
}

func f32(count uint32) float32 { return math.Float32frombits(count) }

// buildRTMPVideoTag 将 Annex-B H264 帧组装成 RTMP Video Tag body
// （FLV.VC 格式：1 字节 tag type + AVC sequence/nalu 数据）。
func buildRTMPVideoTag(annexb []byte, tsMs uint32) ([]byte, error) {
	if len(annexb) < 2 {
		return nil, errors.New("rtmp: empty video frame")
	}
	first := annexb[0]&0x1F == 7 || annexb[0]&0x1F == 5
	if !first {
		return []byte{0x27, 0x01, byte(tsMs), byte(tsMs >> 8), byte(tsMs >> 16), 0x00, 0x00, 0x00}, nil
	}
	seq, err := buildAVCSequence(annexb)
	if err != nil {
		return nil, err
	}
	out := make([]byte, 0, len(seq)+8)
	out = append(out, 0x17)
	out = append(out, seq...)
	out = append(out, 0x01, byte(tsMs), byte(tsMs>>8), byte(tsMs>>16), 0x00, 0x00, 0x00)
	return out, nil
}
