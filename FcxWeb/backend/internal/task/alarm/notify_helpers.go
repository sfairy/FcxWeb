// Package alarm —— FcxWeb 逆向还原（通知渠道底层发送辅助）。
// 邮件 SMTP、脚本通知执行、CX830E 语音终端、GBK 编码转换。
package alarm

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"net"
	"net/smtp"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"

	"fcxweb/backend/internal/safepath"

	"golang.org/x/text/encoding/simplifiedchinese"
)

const (
	defaultNoticeScriptDir = "upload/script/notice"
	noticeScriptTimeout    = 15 * time.Second
	noticeScriptOutputCap  = 64 * 1024
)

var noticeScriptEnvKeyPattern = regexp.MustCompile(`^[A-Za-z_][A-Za-z0-9_]*$`)

// limitedBuffer 将命令输出限制在固定上限内，避免恶意/异常脚本耗尽内存。
type limitedBuffer struct {
	mu        sync.Mutex
	buf       bytes.Buffer
	limit     int
	truncated bool
}

func (b *limitedBuffer) Write(p []byte) (int, error) {
	b.mu.Lock()
	defer b.mu.Unlock()
	remaining := b.limit - b.buf.Len()
	if remaining > 0 {
		if len(p) > remaining {
			_, _ = b.buf.Write(p[:remaining])
			b.truncated = true
		} else {
			_, _ = b.buf.Write(p)
		}
	} else if len(p) > 0 {
		b.truncated = true
	}
	return len(p), nil
}

func (b *limitedBuffer) String() string {
	b.mu.Lock()
	defer b.mu.Unlock()
	text := b.buf.String()
	if b.truncated {
		text += "\n... (output truncated)"
	}
	return text
}

func noticeScriptRoot() string {
	if configured := strings.TrimSpace(os.Getenv("FCXWEB_NOTICE_SCRIPT_DIR")); configured != "" {
		return configured
	}
	return defaultNoticeScriptDir
}

// resolveNoticeScriptPath 仅允许管理员在受控通知脚本目录内配置的脚本文件，
// 拒绝绝对路径、路径穿越、符号链接逃逸以及内联脚本文本。
func resolveNoticeScriptPath(script string) (string, string, error) {
	script = strings.TrimSpace(script)
	if script == "" || strings.ContainsAny(script, "\r\n\x00") {
		return "", "", errors.New("alarm: 通知脚本路径非法")
	}
	root := noticeScriptRoot()
	normalized := filepath.ToSlash(script)
	cleanRoot := filepath.ToSlash(filepath.Clean(root))
	cleanRoot = strings.TrimSuffix(cleanRoot, "/")
	if cleanRoot != "" && cleanRoot != "." && strings.HasPrefix(normalized, cleanRoot+"/") {
		normalized = strings.TrimPrefix(normalized, cleanRoot+"/")
	}
	normalized = strings.TrimPrefix(normalized, "./")
	if strings.HasPrefix(normalized, "/") || strings.Contains(normalized, "\\") || filepath.IsAbs(normalized) {
		return "", "", errors.New("alarm: 通知脚本必须位于受控脚本目录内")
	}
	scriptPath, err := safepath.ResolveExisting(root, normalized)
	if err != nil {
		return "", "", fmt.Errorf("alarm: 通知脚本必须位于受控脚本目录 %s 内", root)
	}
	return root, scriptPath, nil
}

// transformGBK 将 UTF-8 文本转换为 GBK 编码字节流（GBK 协议设备/语音终端使用）。
// 转换失败时返回 nil，由调用方决定回退策略。
func transformGBK(text string) []byte {
	encoded, err := simplifiedchinese.GBK.NewEncoder().Bytes([]byte(text))
	if err != nil {
		return nil
	}
	return encoded
}

// smtpSendMail 通过 SMTP 发送纯文本邮件（失败仅记录，不 panic）。
func smtpSendMail(host, port, user, password, from, to, subject, content string) {
	addr := host + ":" + port
	headers := []string{
		"From: " + from,
		"To: " + to,
		"Subject: " + subject,
	}
	mailMessage := []byte(strings.Join(headers, "\r\n") + "\r\n\r\n" + content)

	var auth smtp.Auth
	if user != "" {
		auth = smtp.PlainAuth("", user, password, host)
	}
	conn, err := net.DialTimeout("tcp", addr, 10*time.Second)
	if err != nil {
		return
	}
	mailValue, err := smtp.NewClient(conn, host)
	if err != nil {
		_ = conn.Close()
		return
	}
	defer func() { _ = mailValue.Quit(); _ = conn.Close() }()
	if auth != nil {
		_ = mailValue.Auth(auth)
	}
	fromAddr := from
	if fromAddr == "" {
		fromAddr = to
	}
	_ = mailValue.Mail(fromAddr)
	_ = mailValue.Rcpt(to)
	currentMailValue, err := mailValue.Data()
	if err != nil {
		return
	}
	_, _ = currentMailValue.Write(mailMessage)
	_ = currentMailValue.Close()
}

// runNoticeScript 以固定解释器/固定参数执行管理员配置目录内的通知脚本；
// params 仅作为合法环境变量 KEY=VALUE 传入，不进行任何 shell 命令拼接。
func runNoticeScript(script string, requestParams map[string]string) error {
	root, scriptPath, err := resolveNoticeScriptPath(script)
	if err != nil {
		return err
	}
	ctx, cancel := context.WithTimeout(context.Background(), noticeScriptTimeout)
	defer cancel()
	cmd := exec.CommandContext(ctx, "/bin/sh", scriptPath)
	cmd.Dir = root
	env := os.Environ()
	for scriptKey, scriptValue := range requestParams {
		if !noticeScriptEnvKeyPattern.MatchString(scriptKey) {
			return fmt.Errorf("alarm: 通知脚本参数名非法: %q", scriptKey)
		}
		if strings.ContainsRune(scriptValue, 0) || len(scriptValue) > 16*1024 {
			return fmt.Errorf("alarm: 通知脚本参数值非法: %q", scriptKey)
		}
		env = append(env, scriptKey+"="+scriptValue)
	}
	cmd.Env = env
	out := &limitedBuffer{limit: noticeScriptOutputCap}
	cmd.Stdout = out
	cmd.Stderr = out
	runErr := cmd.Run()
	if ctx.Err() == context.DeadlineExceeded {
		return errors.New("alarm: 脚本通知执行超时")
	}
	if runErr != nil {
		return fmt.Errorf("alarm: 脚本通知执行失败: %v: %s", runErr, strings.TrimSpace(out.String()))
	}
	return nil
}

// speekerSendText 向 CX830E 终端发送播报文本（TCP 直写，CRLF 结尾）。
func speekerSendText(addr string, text []byte) error {
	conn, err := net.DialTimeout("tcp", addr, 5*time.Second)
	if err != nil {
		return err
	}
	defer func() { _ = conn.Close() }()
	_ = conn.SetWriteDeadline(time.Now().Add(5 * time.Second))
	_, err = conn.Write(append(text, '\r', '\n'))
	return err
}
