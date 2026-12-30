package manscdp

import (
	"strings"
	"testing"
)

func TestDecode(t *testing.T) {
	raw := []byte(`<Query><CmdType>Catalog</CmdType><SN>12</SN><DeviceID>34020000001320000001</DeviceID></Query>`)
	env, err := DecodeEnvelope(raw)
	if err != nil {
		t.Fatal(err)
	}
	if env.CmdType != "Catalog" || env.SN != "12" || env.DeviceID != "34020000001320000001" {
		t.Fatalf("unexpected env %+v", env)
	}
	out, err := Decode(raw)
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(out, "Catalog") || !strings.Contains(out, "34020000001320000001") {
		t.Fatalf("unexpected canonical xml %s", out)
	}
	if _, err := Decode(); err == nil {
		t.Fatal("expected empty error")
	}
	if _, err := Decode([]byte(`<Notify></Notify>`)); err == nil {
		t.Fatal("expected missing CmdType error")
	}
	if err := Validate([]byte("not xml")); err == nil {
		t.Fatal("expected invalid xml error")
	}
}
