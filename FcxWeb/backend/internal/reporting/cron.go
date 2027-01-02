// Package reporting 提供自定义报表共享运行时：模板/事件执行、重试、
// 真实 Cron + 时区调度、受控输出路径与保留策略清理。
package reporting

import (
	"fmt"
	"strconv"
	"strings"
	"time"
)

// Cron 支持五段（分 时 日 月 周）、六段（秒 分 时 日 月 周）与 @every 间隔。
type Cron struct {
	expr     string
	every    time.Duration
	fields   []string
	hasSec   bool
	location *time.Location
}

// ParseCron 解析表达式并绑定时区（时区为空按 Local）。
func ParseCron(expr, timezone string) (*Cron, error) {
	expr = strings.TrimSpace(expr)
	loc := time.Local
	timezone = strings.TrimSpace(timezone)
	if timezone != "" && !strings.EqualFold(timezone, "local") {
		loaded, err := time.LoadLocation(timezone)
		if err != nil {
			return nil, fmt.Errorf("非法时区 %q: %w", timezone, err)
		}
		loc = loaded
	}
	if strings.HasPrefix(expr, "@every") {
		text := strings.TrimSpace(strings.TrimPrefix(expr, "@every"))
		duration, err := time.ParseDuration(text)
		if err != nil || duration <= 0 {
			return nil, fmt.Errorf("非法 @every 间隔: %q", expr)
		}
		return &Cron{expr: expr, every: duration, location: loc}, nil
	}
	parts := strings.Fields(expr)
	if len(parts) != 5 && len(parts) != 6 {
		return nil, fmt.Errorf("cron 表达式字段数应为 5 或 6: %q", expr)
	}
	if len(parts) == 6 {
		ranges := [][2]int{{0, 59}, {0, 59}, {0, 23}, {1, 31}, {1, 12}, {0, 7}}
		for i, field := range parts {
			if err := validateCronField(field, ranges[i][0], ranges[i][1]); err != nil {
				return nil, err
			}
		}
		return &Cron{expr: expr, fields: parts, hasSec: true, location: loc}, nil
	}
	ranges := [][2]int{{0, 59}, {0, 23}, {1, 31}, {1, 12}, {0, 7}}
	for i, field := range parts {
		if err := validateCronField(field, ranges[i][0], ranges[i][1]); err != nil {
			return nil, err
		}
	}
	return &Cron{expr: expr, fields: parts, location: loc}, nil
}

// Next 返回 from 之后的下一次触发时间（按绑定时区计算）。
func (c *Cron) Next(from time.Time) time.Time {
	if c == nil {
		return time.Time{}
	}
	if c.every > 0 {
		return from.Add(c.every)
	}
	if c.location != nil {
		from = from.In(c.location)
	}
	if c.hasSec {
		cursor := from.Truncate(time.Second).Add(time.Second)
		limit := cursor.AddDate(1, 0, 0)
		for cursor.Before(limit) {
			if cronFieldsMatch(c.fields, cursor, true) {
				return cursor.In(from.Location())
			}
			cursor = cursor.Add(time.Second)
		}
		return time.Time{}
	}
	cursor := from.Truncate(time.Minute).Add(time.Minute)
	limit := cursor.AddDate(1, 0, 0)
	for cursor.Before(limit) {
		if cronFieldsMatch(c.fields, cursor, false) {
			return cursor.In(from.Location())
		}
		cursor = cursor.Add(time.Minute)
	}
	return time.Time{}
}

func cronFieldsMatch(fields []string, timestamp time.Time, withSeconds bool) bool {
	offset := 0
	if withSeconds {
		if !cronFieldMatch(fields[0], timestamp.Second(), 0, 59) {
			return false
		}
		offset = 1
	}
	return cronFieldMatch(fields[offset], timestamp.Minute(), 0, 59) &&
		cronFieldMatch(fields[offset+1], timestamp.Hour(), 0, 23) &&
		cronFieldMatch(fields[offset+2], timestamp.Day(), 1, 31) &&
		cronFieldMatch(fields[offset+3], int(timestamp.Month()), 1, 12) &&
		cronFieldMatch(fields[offset+4], int(timestamp.Weekday()), 0, 7)
}

func validateCronField(expr string, min, max int) error {
	if strings.TrimSpace(expr) == "" {
		return fmt.Errorf("cron 字段为空")
	}
	for _, part := range strings.Split(expr, ",") {
		part = strings.TrimSpace(part)
		if part == "" {
			return fmt.Errorf("cron 字段含空项: %q", expr)
		}
		step := 1
		if idx := strings.Index(part, "/"); idx >= 0 {
			stepText := part[idx+1:]
			stepValue, err := strconv.Atoi(stepText)
			if err != nil || stepValue <= 0 {
				return fmt.Errorf("cron 步长非法: %q", part)
			}
			step = stepValue
			part = part[:idx]
		}
		if part == "*" {
			_ = step
			continue
		}
		if strings.Contains(part, "-") {
			bounds := strings.SplitN(part, "-", 2)
			lo, loErr := strconv.Atoi(bounds[0])
			hi, hiErr := strconv.Atoi(bounds[1])
			if loErr != nil || hiErr != nil || lo < min || hi > max || lo > hi {
				return fmt.Errorf("cron 区间非法: %q", part)
			}
			continue
		}
		value, err := strconv.Atoi(part)
		if err != nil || value < min || value > max {
			return fmt.Errorf("cron 取值非法: %q", part)
		}
	}
	return nil
}

func cronFieldMatch(expr string, value, min, max int) bool {
	if strings.TrimSpace(expr) == "" {
		return false
	}
	for _, part := range strings.Split(expr, ",") {
		part = strings.TrimSpace(part)
		step := 1
		if idx := strings.Index(part, "/"); idx >= 0 {
			if parsed, err := strconv.Atoi(part[idx+1:]); err == nil && parsed > 0 {
				step = parsed
			}
			part = part[:idx]
		}
		base := min
		if part == "*" {
			base = min
		} else if strings.Contains(part, "-") {
			bounds := strings.SplitN(part, "-", 2)
			lo, _ := strconv.Atoi(bounds[0])
			hi, _ := strconv.Atoi(bounds[1])
			matches := value >= lo && value <= hi && (value-lo)%step == 0
			// 周字段 7 等价于 0（周日）。
			if !matches && max == 7 && value == 0 && lo <= 7 && hi >= 7 {
				matches = (7-lo)%step == 0
			}
			if matches {
				return true
			}
			continue
		} else {
			parsed, err := strconv.Atoi(part)
			if err != nil {
				continue
			}
			if parsed == value || (max == 7 && parsed == 7 && value == 0) {
				return true
			}
			continue
		}
		if value >= base && (value-base)%step == 0 {
			return true
		}
	}
	return false
}
