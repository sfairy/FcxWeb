package config

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/fsnotify/fsnotify"
)

// ConfigCheckResult 配置健康检查结果。
type ConfigCheckResult struct {
	OK       bool              `json:"ok"`
	Errors   []string          `json:"errors"`
	Warnings []string          `json:"warnings"`
	Checked  map[string]string `json:"checked"`
}

// CheckConfig 校验运行必需配置与文件（启动时与配置检查接口复用）。
func CheckConfig(baseDir string) ConfigCheckResult {
	res := ConfigCheckResult{OK: true, Checked: map[string]string{}}
	if baseDir == "" {
		baseDir = "."
	}
	requiredFiles := []string{
		"conf/app.conf",
		"conf/integrity.json",
		"conf/MonibucaServer.yaml",
	}
	for _, rel := range requiredFiles {
		path := filepath.Join(baseDir, rel)
		if st, err := os.Stat(path); err != nil || st.IsDir() {
			res.Errors = append(res.Errors, "missing "+rel)
		} else {
			res.Checked[rel] = fmt.Sprintf("%d bytes", st.Size())
		}
	}
	if sec, err := AppConf(); err != nil {
		res.Errors = append(res.Errors, "app.conf parse: "+err.Error())
	} else {
		port := strings.TrimSpace(sec.Key("httpport").String())
		if port == "" {
			res.Warnings = append(res.Warnings, "httpport 未配置，使用默认 8080")
		}
		res.Checked["httpport"] = port
		res.Checked["jwtkey"] = maskSecret(strings.TrimSpace(sec.Key("jwtkey").String()))
	}
	if len(res.Errors) > 0 {
		res.OK = false
	}
	return res
}

func maskSecret(text string) string {
	if len(text) <= 4 {
		return "****"
	}
	return text[:2] + "****" + text[len(text)-2:]
}

// WatchConfig 使用 fsnotify 监听 conf 目录，变更时热加载 app.conf 并回调。
func WatchConfig(ctx context.Context, confPath string, onChange func(err error)) error {
	dir := filepath.Dir(confPath)
	value, err := fsnotify.NewWatcher()
	if err != nil {
		return err
	}
	if err := value.Add(dir); err != nil {
		_ = value.Close()
		return err
	}
	go func() {
		defer value.Close()
		var timer *time.Timer
		for {
			select {
			case <-ctx.Done():
				return
			case ev, ok := <-value.Events:
				if !ok {
					return
				}
				if filepath.Base(ev.Name) != "app.conf" {
					continue
				}
				if ev.Op&(fsnotify.Write|fsnotify.Create|fsnotify.Rename) == 0 {
					continue
				}
				if timer != nil {
					timer.Stop()
				}
				timer = time.AfterFunc(150*time.Millisecond, func() {
					// app.conf 位于 conf 目录下，ReloadAppConf 使用配置目录
					err := ReloadAppConf()
					if onChange != nil {
						onChange(err)
					}
				})
			case err, ok := <-value.Errors:
				if !ok {
					return
				}
				if errors.Is(err, context.Canceled) {
					return
				}
			}
		}
	}()
	return nil
}
