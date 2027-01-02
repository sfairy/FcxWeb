package dnp3

import "testing"

func TestDNP3LinkResetAndReject(t *testing.T) {
	// Build primary Reset Link States request: DIR=1 PRM=1 FUNC=0 -> 0xC0.
	req := make([]byte, 0, 10)
	req = append(req, 0x05, 0x64, 5, 0xC0)
	req = append(req, 0x01, 0x00, 0x02, 0x00) // dest=1 src=2
	crc := crc16DNP(req)
	req = append(req, byte(crc), byte(crc>>8))
	reply, err := handleDNP3LinkFrame(req)
	if err != nil {
		t.Fatalf("valid link reset rejected: %v", err)
	}
	ctrl, dest, src, user, err := validateDNP3LinkFrame(reply)
	if err != nil {
		t.Fatalf("reply invalid: %v", err)
	}
	if ctrl != 0x80 || dest != 2 || src != 1 || len(user) != 0 {
		t.Fatalf("unexpected reset reply ctrl=%x dest=%d src=%d user=%d", ctrl, dest, src, len(user))
	}
	if _, err := handleDNP3LinkFrame([]byte("not-a-dnp3-frame")); err == nil {
		t.Fatal("malformed frame must be rejected")
	}
	// Unconfirmed user data function (4) must be rejected explicitly.
	bad := append([]byte(nil), req...)
	bad[3] = 0xC4
	crc = crc16DNP(bad[:8])
	bad[8], bad[9] = byte(crc), byte(crc>>8)
	if _, err := handleDNP3LinkFrame(bad); err == nil {
		t.Fatal("unsupported function must be rejected")
	}
}
