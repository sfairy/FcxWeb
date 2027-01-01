package license

import (
	"fmt"
	"strings"
	"time"
)

// State 是主项目与前端共用的授权状态摘要。
type State struct {
	Licensed          bool           `json:"Licensed"`
	IsLicense         bool           `json:"IsLicense"`
	IsOEM             bool           `json:"IsOEM"`
	IsBatch           bool           `json:"IsBatch"`
	IsAuthLimit       bool           `json:"IsAuthLimit"`
	IsAuthTimeLimit   bool           `json:"IsAuthTimeLimit"`
	MachineCode       string         `json:"MachineCode"`
	ProtectedID       string         `json:"ProtectedID"`
	CreateDate        string         `json:"CreateDate"`
	AuthorizationDays int            `json:"AuthorizationDays"`
	ExpireAt          *time.Time     `json:"ExpireAt,omitempty"`
	RemainingSeconds  int64          `json:"RemainingSeconds"`
	RemainingDays     int            `json:"AuthRemainingTimeDays"`
	RemainingHours    int            `json:"AuthRemainingTimeHours"`
	RemainingMinutes  int            `json:"AuthRemainingTimeMinutes"`
	Message           string         `json:"Message"`
	Active            *ActiveLicense `json:"-"`
	OEM               *OEMLicense    `json:"-"`
}

// Evaluate 按原 FcxWebServer 语义计算授权状态：
//   - IsBatch == 1 视为批量授权，不做时间限制；
//   - IsAuthLimit == 1 且 AuthorizationDays > 0 才启用到期时间；
//   - IsAuthLimit == 0 或 IsBatch == 1 为不限期授权；
//   - 机器码必须与 ISMProtectedID 一致（忽略大小写）。
func Evaluate(active *ActiveLicense, machineCode string, now time.Time) State {
	state := State{
		MachineCode: strings.ToUpper(strings.TrimSpace(machineCode)),
		ProtectedID: strings.ToUpper(strings.TrimSpace(machineCode)),
	}
	if active == nil {
		state.Message = "未导入授权"
		return state
	}
	state.Active = active
	state.CreateDate = active.CreateDate
	state.AuthorizationDays = active.AuthorizationDays
	state.IsBatch = active.IsBatch == 1

	expected := strings.ToUpper(strings.TrimSpace(active.ISMProtectedID))
	if expected == "" {
		state.Message = "授权码缺少机器码"
		return state
	}
	if state.MachineCode != "" && expected != state.MachineCode {
		state.Message = "机器码不匹配"
		return state
	}

	createAt, parseErr := ParseCreateDate(active.CreateDate)
	limited := active.IsAuthLimit == 1 && active.AuthorizationDays > 0 && active.IsBatch != 1

	if !limited {
		if parseErr != nil && strings.TrimSpace(active.CreateDate) != "" {
			// 不限期授权也要求创建时间格式合法，避免畸形授权蒙混过关。
			state.Message = parseErr.Error()
			return state
		}
		state.Licensed = true
		state.IsLicense = true
		state.IsAuthLimit = false
		state.IsAuthTimeLimit = false
		state.Message = "授权有效（不限期）"
		return state
	}

	if parseErr != nil {
		state.Message = parseErr.Error()
		return state
	}
	expireAt := createAt.Add(time.Duration(active.AuthorizationDays) * 24 * time.Hour)
	state.ExpireAt = &expireAt
	state.IsAuthLimit = true
	if !now.Before(expireAt) {
		state.IsAuthTimeLimit = true
		state.Message = "授权已过期"
		return state
	}

	remaining := expireAt.Sub(now)
	if remaining < 0 {
		remaining = 0
	}
	state.RemainingSeconds = int64(remaining / time.Second)
	state.RemainingDays = int(remaining / (24 * time.Hour))
	remaining -= time.Duration(state.RemainingDays) * 24 * time.Hour
	state.RemainingHours = int(remaining / time.Hour)
	remaining -= time.Duration(state.RemainingHours) * time.Hour
	state.RemainingMinutes = int(remaining / time.Minute)

	state.Licensed = true
	state.IsLicense = true
	state.IsAuthTimeLimit = false
	state.Message = fmt.Sprintf("授权有效，剩余 %d 天 %d 小时 %d 分钟",
		state.RemainingDays, state.RemainingHours, state.RemainingMinutes)
	return state
}

// Expired 返回授权是否无效或已过期。
func (s State) Expired() bool {
	return !s.Licensed
}
