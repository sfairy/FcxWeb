package useragent

import (
	"time"

	"fcxweb/backend/internal/protocol/gb28181server/sip"
)

var sipMessagePlaceholder = sip.Message{IsRequest: true, Method: "NOTIFY"}

func serviceStatusTime() string { return time.Now().Format("2006-01-02T15:04:05") }

func serviceTimeout() time.Duration { return 5 * time.Second }
