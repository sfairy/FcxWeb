package license

import (
	"strings"
	"testing"
	"time"
)

const (
	sampleFcxWebActive       = "1f9c215b17dfb03e1456f0f618f32b311162841510668fa7405ac358e4504f02beaaf6c9364114c0437038851cdf4596f93771c9874290eeac87fa4bbcb0fd110d108c7c5693771b84d3d17e7f04ab2d4519eb26a2abfb7f85f48e56ade638ed574762720d50f300a6005f84da7d59a9e4e494793a36aefa7a38065918457f6e"
	sampleFcxWebServerActive = "1f9c215b17dfb03e1456f0f618f32b3198bf04e2b01ce4d8e2a28a680fac44ba15dc63e36050f915313a13f10c64a926b79f1c2ecde38cbd073a8b25696a3f2a6bddb02f3075f92c993646d7a285bdda72f2e0891b937d33537406a7046e5d5ddc638123a96176e3385b166740642aa0ca4e4b9e178eaf66ddf675e58e2c43d4"
)

func TestDecryptRealActiveSamples(t *testing.T) {
	tests := []struct {
		name        string
		hexData     string
		machineCode string
	}{
		{name: "FcxWeb sample", hexData: sampleFcxWebActive, machineCode: "B2C451737492755E"},
		{name: "FcxWebServer sample", hexData: sampleFcxWebServerActive, machineCode: "910A58D4D5B86BDD"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			active, err := DecryptActiveCode(tt.hexData)
			if err != nil {
				t.Fatalf("DecryptActiveCode() error = %v", err)
			}
			if active.ISMProtectedID != tt.machineCode {
				t.Fatalf("ISMProtectedID = %q, want %q", active.ISMProtectedID, tt.machineCode)
			}
			if _, err := ParseCreateDate(active.CreateDate); err != nil {
				t.Fatalf("CreateDate %q invalid: %v", active.CreateDate, err)
			}
		})
	}
}

func TestActiveCodeRoundTrip(t *testing.T) {
	want := ActiveLicense{
		ISMProtectedID:    "0123456789ABCDEF",
		CreateDate:        "2027-01-01_12-30-45",
		IsBatch:           0,
		AuthorizationDays: 30,
		IsAuthLimit:       1,
	}
	code, err := EncryptActiveCode(want)
	if err != nil {
		t.Fatalf("EncryptActiveCode() error = %v", err)
	}
	if len(code) != 256 {
		t.Fatalf("active code length = %d, want 256 hex chars", len(code))
	}
	got, err := DecryptActiveCode(strings.ToUpper(code))
	if err != nil {
		t.Fatalf("DecryptActiveCode() error = %v", err)
	}
	if got != want {
		t.Fatalf("roundtrip got %+v, want %+v", got, want)
	}
}

func TestEvaluateLimitedAndPermanent(t *testing.T) {
	created := time.Date(2027, 1, 1, 10, 0, 0, 0, time.Local)
	now := created.Add(10*24*time.Hour + 2*time.Hour + 3*time.Minute)
	limited := &ActiveLicense{
		ISMProtectedID:    "AABBCCDDEEFF0011",
		CreateDate:        created.Format(CreateDateLayout),
		AuthorizationDays: 30,
		IsAuthLimit:       1,
	}
	state := Evaluate(limited, "aabbccddeeff0011", now)
	if !state.Licensed || !state.IsLicense || !state.IsAuthLimit || state.IsAuthTimeLimit {
		t.Fatalf("unexpected limited state: %+v", state)
	}
	if state.RemainingDays != 19 || state.RemainingHours != 21 || state.RemainingMinutes != 57 {
		t.Fatalf("remaining = %dd %dh %dm, want 19d 21h 57m",
			state.RemainingDays, state.RemainingHours, state.RemainingMinutes)
	}

	expired := Evaluate(limited, "AABBCCDDEEFF0011", created.Add(31*24*time.Hour))
	if expired.Licensed || !expired.IsAuthTimeLimit || expired.Message != "授权已过期" {
		t.Fatalf("unexpected expired state: %+v", expired)
	}

	mismatch := Evaluate(limited, "FFFFFFFFFFFFFFFF", now)
	if mismatch.Licensed || mismatch.Message != "机器码不匹配" {
		t.Fatalf("unexpected mismatch state: %+v", mismatch)
	}

	permanent := *limited
	permanent.IsAuthLimit = 0
	state = Evaluate(&permanent, "AABBCCDDEEFF0011", created.Add(9999*24*time.Hour))
	if !state.Licensed || state.IsAuthLimit || state.IsAuthTimeLimit {
		t.Fatalf("unexpected permanent state: %+v", state)
	}

	batch := *limited
	batch.IsBatch = 1
	state = Evaluate(&batch, "AABBCCDDEEFF0011", created.Add(9999*24*time.Hour))
	if !state.Licensed || state.IsAuthLimit || state.IsAuthTimeLimit {
		t.Fatalf("unexpected batch state: %+v", state)
	}
}

func TestOEMLicenseRoundTrip(t *testing.T) {
	want := OEMLicense{
		AuthSecretContent: "content",
		AuthSecretKey:     "secret",
		AuthCode:          "code",
		SystemName:        "FcxWeb",
		SystemUrl:         "https://example.com",
		SystemDynamicUrl:  "https://example.com/api",
		SystemAPPName:     "FcxWeb APP",
		SystemCompany:     "Fcx",
		Copyright:         "Copyright Fcx",
		SystemLogo:        "/logo.png",
		SystemLoginBg:     "/login-bg.png",
		SystemBg:          "/bg.png",
	}
	text, err := EncryptOEMLicense(want)
	if err != nil {
		t.Fatalf("EncryptOEMLicense() error = %v", err)
	}
	if err := want.Validate(); err != nil {
		t.Fatalf("Validate() error = %v", err)
	}
	got, err := DecryptOEMLicense(text)
	if err != nil {
		t.Fatalf("DecryptOEMLicense() error = %v", err)
	}
	if got != want {
		t.Fatalf("roundtrip got %+v, want %+v", got, want)
	}
	if _, err := DecryptOEMLicense("not-base64!!!"); err == nil {
		t.Fatal("expected invalid license error")
	}
}

func TestMachineCodeDeterministic(t *testing.T) {
	code := GetPhysicalIDFromEnv("fixed-machine-id")
	if len(code) != 16 {
		t.Fatalf("machine code %q length = %d, want 16", code, len(code))
	}
	if code != strings.ToUpper(code) {
		t.Fatalf("machine code %q should be uppercase", code)
	}
	if code != GetPhysicalIDFromEnv("fixed-machine-id") {
		t.Fatal("machine code should be deterministic")
	}
	if code == GetPhysicalIDFromEnv("another-machine-id") {
		t.Fatal("different machine ids should produce different machine codes")
	}
}
