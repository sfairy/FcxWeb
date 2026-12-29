// Package alarm —— ISMServer 逆向还原（通知渠道底层发送辅助）。
// 邮件 SMTP、脚本通知执行、CX830E 语音终端、GBK 编码转换。
package alarm

import (
	"fmt"
	"net"
	"net/smtp"
	"os"
	"os/exec"
	"strings"
	"time"
)

// transformGBK 简化 GBK 转换：ASCII 直通；含非 ASCII 字符时返回 nil，
// 由调用方回退原始字节（逆向工程不引入第三方编码表）。
func transformGBK(s string) []byte {
	for _, r := range s {
		if r > 0x7f {
			return nil
		}
	}
	return []byte(s)
}

// smtpSendMail 通过 SMTP 发送纯文本邮件（失败仅记录，不 panic）。
func smtpSendMail(host, port, user, password, from, to, subject, content string) {
	addr := host + ":" + port
	headers := []string{
		"From: " + from,
		"To: " + to,
		"Subject: " + subject,
	}
	msg := []byte(strings.Join(headers, "\r\n") + "\r\n\r\n" + content)

	var auth smtp.Auth
	if user != "" {
		auth = smtp.PlainAuth("", user, password, host)
	}
	conn, err := net.DialTimeout("tcp", addr, 10*time.Second)
	if err != nil {
		return
	}
	c, err := smtp.NewClient(conn, host)
	if err != nil {
		_ = conn.Close()
		return
	}
	defer func() { _ = c.Quit(); _ = conn.Close() }()
	if auth != nil {
		_ = c.Auth(auth)
	}
	fromAddr := from
	if fromAddr == "" {
		fromAddr = to
	}
	_ = c.Mail(fromAddr)
	_ = c.Rcpt(to)
	w, err := c.Data()
	if err != nil {
		return
	}
	_, _ = w.Write(msg)
	_ = w.Close()
}

// runNoticeScript 以 POSIX shell 执行通知脚本；
// script 为脚本路径或脚本文本内容，params 以 KEY=VALUE 环境变量传入。
func runNoticeScript(script string, params map[string]string) error {
	scriptPath := script
	if _, err := os.Stat(scriptPath); err != nil {
		// 直接传脚本文本内容：写入临时文件后执行
		tmp, terr := os.CreateTemp("", "ism-notice-*.sh")
		if terr != nil {
			return terr
		}
		scriptPath = tmp.Name()
		defer func() { _ = os.Remove(scriptPath) }()
		if _, werr := tmp.WriteString(script); werr != nil {
			_ = tmp.Close()
			return werr
		}
		_ = tmp.Close()
		_ = os.Chmod(scriptPath, 0o700)
	}
	cmd := exec.Command("/bin/sh", scriptPath)
	env := os.Environ()
	for k, v := range params {
		env = append(env, k+"="+v)
	}
	cmd.Env = env
	out, err := cmd.CombinedOutput()
	if err != nil {
		return fmt.Errorf("alarm: 脚本通知执行失败: %v: %s", err, strings.TrimSpace(string(out)))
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
