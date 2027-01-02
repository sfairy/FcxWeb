package media

import (
	"bytes"
	"net"
	"testing"
	"time"
)

func TestPSEncodeDemuxRoundTrip(t *testing.T) {
	frame := []byte{0x00, 0x00, 0x00, 0x01, 0x65, 0x88, 0x84, 0x01, 0x02}
	packet := buildPSPacket(frame, 1234, true, true)
	if len(packet) < 30 || packet[0] != 0 || packet[1] != 0 || packet[2] != 1 || packet[3] != 0xBA {
		t.Fatalf("unexpected pack header: % x", packet[:min(16, len(packet))])
	}
	var got []PSFrame
	demux := NewPSDemuxer(func(f PSFrame) { got = append(got, f) })
	demux.Push(packet)
	if len(got) == 0 {
		t.Fatalf("demuxer produced no frames from %d-byte PS packet", len(packet))
	}
	last := got[len(got)-1]
	if !last.IsVideo || last.Codec != 0x09 || !bytes.Equal(last.Data, frame) {
		t.Fatalf("unexpected demux frame: %+v", last)
	}
	if last.PTS != 1234 {
		t.Fatalf("expected pts 1234, got %d", last.PTS)
	}
}

func TestPSDemuxPartialPush(t *testing.T) {
	frame := []byte{0x00, 0x00, 0x00, 0x01, 0x41, 0x9A}
	packet := buildPSPacket(frame, 42, true, true)
	var got []PSFrame
	demux := NewPSDemuxer(func(f PSFrame) { got = append(got, f) })
	half := len(packet) / 2
	demux.Push(packet[:half])
	demux.Push(packet[half:])
	if len(got) != 1 || !bytes.Equal(got[0].Data, frame) {
		t.Fatalf("partial push failed: frames=%d got=%+v", len(got), got)
	}
}

func TestRTMPChunkReassemblyAndWriterRoundTrip(t *testing.T) {
	server, client := net.Pipe()
	defer server.Close()
	defer client.Close()
	done := make(chan error, 1)
	go func() {
		wr := &rtmpChunkWriter{conn: client, chunkSize: 5}
		payload := bytes.Repeat([]byte("abcdefghij"), 3)
		if err := wr.writeMessage(9, 0x01234567, payload); err != nil {
			done <- err
			return
		}
		done <- wr.writeMessage(20, 0x00ABCDEF, []byte("hello"))
	}()
	rd := newRTMPChunkReader(server)
	rd.chunkSize = 5 // 等价对端已发送 SetChunkSize(5)
	_ = server.SetReadDeadline(time.Now().Add(2 * time.Second))
	msg, err := rd.readMessage()
	if err != nil {
		t.Fatalf("read message failed: %v", err)
	}
	if msg.typeID != 9 || msg.timestamp != 0x01234567 || len(msg.payload) != 30 || messageString(msg.payload) != "abcdefghijabcdefghijabcdefghij" {
		t.Fatalf("unexpected reassembled message: %+v payload=%q", msg, msg.payload)
	}
	msg2, err := rd.readMessage()
	if err != nil {
		t.Fatalf("read second message failed: %v", err)
	}
	if msg2.typeID != 20 || string(msg2.payload) != "hello" {
		t.Fatalf("unexpected second message: %+v", msg2)
	}
	if err := <-done; err != nil {
		t.Fatalf("writer failed: %v", err)
	}
}

func messageString(b []byte) string { return string(b) }

func TestBuildRTMPVideoTag(t *testing.T) {
	nalu := []byte{0x00, 0x00, 0x00, 0x01, 0x65, 0x11, 0x22}
	tag, err := buildRTMPVideoTag(nalu, 100)
	if err != nil {
		t.Fatalf("buildRTMPVideoTag failed: %v", err)
	}
	if tag[0] != 0x17 || tag[1] != 0x01 || !bytes.Equal(tag[5:9], []byte{0, 0, 0, 3}) || !bytes.Equal(tag[9:], []byte{0x65, 0x11, 0x22}) {
		t.Fatalf("unexpected AVC NALU tag: % x", tag)
	}
	sps := []byte{0x67, 0x42, 0x00, 0x1E, 0xAA}
	pps := []byte{0x68, 0xCE, 0x3C, 0x80}
	var annexb []byte
	annexb = append(annexb, 0, 0, 0, 1)
	annexb = append(annexb, sps...)
	annexb = append(annexb, 0, 0, 0, 1)
	annexb = append(annexb, pps...)
	seqTag, err := buildRTMPVideoTag(annexb, 0)
	if err != nil {
		t.Fatalf("build sequence failed: %v", err)
	}
	if seqTag[0] != 0x17 || seqTag[1] != 0x00 || seqTag[5] != 0x01 {
		t.Fatalf("unexpected sequence tag: % x", seqTag)
	}
}

func TestRTMPAMF0CommandParse(t *testing.T) {
	payload := buildAMF0Command("publish", 1, nil, "cam01", "live")
	args, cmd := parseAMF0Command(payload)
	if cmd != "publish" {
		t.Fatalf("expected publish, got %q", cmd)
	}
	if txn := amfCommandTxn(args); txn != 1 {
		t.Fatalf("expected txn 1, got %v", txn)
	}
	if name := firstAMF0String(args); name != "cam01" {
		t.Fatalf("expected stream cam01, got %q", name)
	}
}
