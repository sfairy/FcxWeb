// Package controllers —— AiConfig 按职责拆分的辅助实现。
package controllers

import (
	"archive/zip"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

// CopyFile 复制文件（含权限位）。
func CopyFile(src, dst string) error {
	in, err := os.Open(src)
	if err != nil {
		return err
	}
	defer in.Close()
	st, err := in.Stat()
	if err != nil {
		return err
	}
	if err = os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return err
	}
	out, err := os.OpenFile(dst, os.O_WRONLY|os.O_CREATE|os.O_TRUNC, st.Mode())
	if err != nil {
		return err
	}
	if _, err = io.Copy(out, in); err != nil {
		out.Close()
		return err
	}
	return out.Close()
}

// copyFile 小写别名（内部调用入口）。
func copyFile(src, dst string) error { return CopyFile(src, dst) }

// ZipFiles 将 paths 压缩为 zip 文件（相对路径保留）。
func ZipFiles(zipPath string, paths []string) error {
	if err := os.MkdirAll(filepath.Dir(zipPath), 0o755); err != nil {
		return err
	}
	file, err := os.Create(zipPath)
	if err != nil {
		return err
	}
	defer file.Close()
	filesValue := zip.NewWriter(file)
	defer filesValue.Close()
	for _, currentFilesValue := range paths {
		err := filepath.Walk(currentFilesValue, func(path string, fi os.FileInfo, err error) error {
			if err != nil || fi.IsDir() {
				return err
			}
			rel, rerr := filepath.Rel(filepath.Dir(currentFilesValue), path)
			if rerr != nil {
				rel = filepath.Base(path)
			}
			fh, ferr := zip.FileInfoHeader(fi)
			if ferr != nil {
				return ferr
			}
			fh.Name = filepath.ToSlash(rel)
			fh.Method = zip.Deflate
			dst, derr := filesValue.CreateHeader(fh)
			if derr != nil {
				return derr
			}
			src, oerr := os.Open(path)
			if oerr != nil {
				return oerr
			}
			defer src.Close()
			_, cerr := io.Copy(dst, src)
			return cerr
		})
		if err != nil {
			return err
		}
	}
	return nil
}

// addPackageIdentifierReplacement 向替换表追加一条包标识替换。
func addPackageIdentifierReplacement(mapping map[string]string, text, observedText string) {
	if text == "" {
		return
	}
	mapping[text] = observedText
}

// applyIdentifierReplacements 按替换表批量替换文本中的标识符。
func applyIdentifierReplacements(text string, repl map[string]string) string {
	for replacementsKey, replacementsValue := range repl {
		text = strings.ReplaceAll(text, replacementsKey, replacementsValue)
	}
	return text
}

// applyIdentifierReplacementsToEncodedText 对 base64 编码文本做标识替换后再编码。
func applyIdentifierReplacementsToEncodedText(encoded string, repl map[string]string) string {
	textContent, err := decodeBase64Lenient(encoded)
	if err != nil {
		return encoded
	}
	return encodeBase64Strict([]byte(applyIdentifierReplacements(string(textContent), repl)))
}

// collectPackageIdentifierReplacementsFromText 从文本收集包标识替换表
// （识别 package xxx / import 路径中的旧模块前缀）。
func collectPackageIdentifierReplacementsFromText(text string) map[string]string {
	repl := map[string]string{}
	for _, line := range strings.Split(text, "\n") {
		line = strings.TrimSpace(line)
		if strings.HasPrefix(line, "package ") {
			addPackageIdentifierReplacement(repl, "package main", "package main")
		}
	}
	return repl
}

// collectPackageIdentifierReplacementsFromEncodedText base64 文本版的标识替换收集。
func collectPackageIdentifierReplacementsFromEncodedText(encoded string) map[string]string {
	textContent, err := decodeBase64Lenient(encoded)
	if err != nil {
		return map[string]string{}
	}
	return collectPackageIdentifierReplacementsFromText(string(textContent))
}

// downloadFile HTTP 下载到本地文件。
func downloadFile(url, dst string) error {
	resp, err := http.Get(url)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("下载失败: HTTP %d", resp.StatusCode)
	}
	if err = os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return err
	}
	file, err := os.Create(dst)
	if err != nil {
		return err
	}
	defer file.Close()
	_, err = io.Copy(file, resp.Body)
	return err
}

// readDirFile 读取目录文件列表（递归可选，忽略错误目录）。
func readDirFile(dir string, recursive bool) []string {
	var out []string
	_ = filepath.Walk(dir, func(path string, fi os.FileInfo, err error) error {
		if err != nil {
			return nil
		}
		if !fi.IsDir() {
			out = append(out, path)
		}
		return nil
	})
	if !recursive && len(out) > 0 {
		var top []string
		for _, fileValue := range out {
			if filepath.Dir(fileValue) == dir {
				top = append(top, fileValue)
			}
		}
		return top
	}
	return out
}

// sanitizePackageFileName 清洗包文件名（防目录穿越/非法字符）。
func sanitizePackageFileName(itemName string) string {
	itemName = filepath.Base(itemName)
	itemName = strings.NewReplacer("..", "", ":", "_", "*", "_", "?", "_", "\"", "_", "<", "_", ">", "_", "|", "_", "\\", "_", "/", "_").Replace(itemName)
	if itemName == "" {
		itemName = "package.bin"
	}
	return itemName
}

// writeLimitedFile 限长写入文件（超过 max 字节截断）。
func writeLimitedFile(path string, payloadBytes []byte, max int64) error {
	if max > 0 && int64(len(payloadBytes)) > max {
		payloadBytes = payloadBytes[:max]
	}
	return os.WriteFile(path, payloadBytes, 0o644)
}
