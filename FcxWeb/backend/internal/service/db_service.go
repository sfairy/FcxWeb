// Package service —— FcxWeb 业务编排层。
//
// Task 5 分层：把控制器里的纯业务逻辑从 controllers 包下沉到本包。
// 本文件承载备份/还原/导出文件编排与流读取工具（不含 HTTP 响应语义）。
package service

import (
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"
)

// BackupDir 数据库备份文件目录
const BackupDir = "data/db/backup"

// BackupFileName 生成备份文件名：fcxweb_backup_yyyyMMddHHmmss.db
func BackupFileName() string {
	return filepath.Join(BackupDir,
		fmt.Sprintf("fcxweb_backup_%s.db", time.Now().Format("20060102150405")))
}

// LatestBackup 列出备份目录中按时间倒序的 .db 文件名（name 为空时的默认目标）
func LatestBackup() (string, error) {
	entries, err := os.ReadDir(BackupDir)
	if err != nil {
		return "", err
	}
	files := make([]string, 0, len(entries))
	for _, backupValue := range entries {
		if !backupValue.IsDir() && strings.HasSuffix(backupValue.Name(), ".db") {
			files = append(files, backupValue.Name())
		}
	}
	if len(files) == 0 {
		return "", errors.New("无可用备份文件")
	}
	sort.Sort(sort.Reverse(sort.StringSlice(files)))
	return files[0], nil
}

// ValidateBackupName 校验备份文件名：拒绝路径分隔符与父目录逃逸
func ValidateBackupName(itemName string) error {
	if strings.Contains(itemName, "/") || strings.Contains(itemName, "\\") || itemName != filepath.Base(itemName) {
		return errors.New("非法备份文件名")
	}
	return nil
}

// PreRestoreSnapshot 覆盖前把当前库另存为还原前备份，避免误操作不可恢复
func PreRestoreSnapshot(current string) {
	snapshot := filepath.Join(BackupDir,
		fmt.Sprintf("fcxweb_pre_restore_%s.db", time.Now().Format("20060102150405")))
	if in, err := os.Open(current); err == nil {
		if out, snapshotError := os.Create(snapshot); snapshotError == nil {
			_, _ = out.ReadFrom(in)
			_ = out.Close()
		}
		_ = in.Close()
	}
}

// CopyFile 把 src 复制到 dst（含 Sync 落盘），失败返回错误
func CopyFile(src, dst string) error {
	in, err := os.Open(src)
	if err != nil {
		return err
	}
	defer in.Close()
	out, err := os.Create(dst)
	if err != nil {
		return err
	}
	defer out.Close()
	if _, err = out.ReadFrom(in); err != nil {
		return err
	}
	return out.Sync()
}

// ReadResponse 读取 HTTP 响应体并截断到 limit 字节。
func ReadResponse(resp *http.Response, limit int64) ([]byte, error) {
	if resp == nil || resp.Body == nil {
		return nil, fmt.Errorf("空响应")
	}
	return io.ReadAll(io.LimitReader(resp.Body, limit))
}

// WebSocketURL 返回 WebSocket 服务地址（实时推送端口固定 10215）。
func WebSocketURL(addr string) string {
	if addr == "" {
		return "ws://127.0.0.1:10215/ws"
	}
	return "ws://" + addr + "/ws"
}

// SQLiteColumnNames 从建表 SQL 首行提取列名（`.db` CSV 表头行用）
func SQLiteColumnNames(createSQL string) []string {
	open := strings.Index(createSQL, "(")
	close := strings.LastIndex(createSQL, ")")
	if open < 0 || close < open {
		return nil
	}
	var cols []string
	for _, seg := range strings.Split(createSQL[open+1:close], ",") {
		seg = strings.TrimSpace(seg)
		if seg == "" {
			continue
		}
		// 跳过表级约束行
		upper := strings.ToUpper(seg)
		if strings.HasPrefix(upper, "CONSTRAINT") || strings.HasPrefix(upper, "PRIMARY") ||
			strings.HasPrefix(upper, "UNIQUE") || strings.HasPrefix(upper, "CHECK") ||
			strings.HasPrefix(upper, "FOREIGN") {
			continue
		}
		fields := strings.Fields(seg)
		if len(fields) == 0 {
			continue
		}
		cols = append(cols, strings.Trim(fields[0], "`\"'"))
	}
	return cols
}
