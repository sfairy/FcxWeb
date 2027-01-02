// Package safepath 提供统一受控路径解析：限定根目录、拒绝绝对路径/上跳/符号链接逃逸。
package safepath

import (
	"errors"
	"os"
	"path/filepath"
	"strings"
)

var (
	// ErrEmptyRoot 根目录为空。
	ErrEmptyRoot = errors.New("根目录不能为空")
	// ErrUnsafePath 路径越界或非法。
	ErrUnsafePath = errors.New("非法路径")
)

// Resolve 将相对路径 rel 解析到 root 之下；拒绝绝对路径、.. 上跳、NUL 以及通过符号链接逃逸根目录。
func Resolve(root, rel string) (string, error) {
	if strings.TrimSpace(root) == "" {
		return "", ErrEmptyRoot
	}
	if strings.IndexByte(rel, 0) >= 0 {
		return "", ErrUnsafePath
	}
	rel = strings.TrimSpace(rel)
	if rel == "" || strings.HasPrefix(rel, "/") || strings.HasPrefix(rel, "\\") || strings.Contains(rel, ":") {
		return "", ErrUnsafePath
	}
	if filepath.IsAbs(rel) {
		return "", ErrUnsafePath
	}
	cleaned := filepath.Clean(filepath.FromSlash(rel))
	if cleaned == "." || cleaned == ".." || strings.HasPrefix(cleaned, ".."+string(filepath.Separator)) {
		return "", ErrUnsafePath
	}
	absRoot, err := filepath.Abs(root)
	if err != nil {
		return "", err
	}
	target := filepath.Join(absRoot, cleaned)
	if !within(absRoot, target) {
		return "", ErrUnsafePath
	}
	realRoot, err := evalPathWithMissing(absRoot)
	if err != nil {
		return "", ErrUnsafePath
	}
	realTarget, err := evalPathWithMissing(target)
	if err != nil {
		return "", ErrUnsafePath
	}
	if !within(realRoot, realTarget) {
		return "", ErrUnsafePath
	}
	return target, nil
}

// ResolveExisting 解析并要求目标文件已存在且为普通文件（跟随符号链接后的真实路径仍须位于 root 内）。
func ResolveExisting(root, rel string) (string, error) {
	target, err := Resolve(root, rel)
	if err != nil {
		return "", err
	}
	real, err := filepath.EvalSymlinks(target)
	if err != nil {
		return "", err
	}
	realRoot, err := filepath.EvalSymlinks(root)
	if err != nil {
		realRoot, err = filepath.Abs(root)
		if err != nil {
			return "", err
		}
	}
	if !within(realRoot, real) {
		return "", ErrUnsafePath
	}
	info, err := os.Stat(real)
	if err != nil {
		return "", err
	}
	if info.IsDir() {
		return "", ErrUnsafePath
	}
	return real, nil
}

// IsSafeRelative 判断路径是否为不含上跳的干净相对路径。
func IsSafeRelative(rel string) bool {
	if rel == "" || strings.IndexByte(rel, 0) >= 0 || filepath.IsAbs(rel) || strings.HasPrefix(rel, "/") || strings.HasPrefix(rel, "\\") {
		return false
	}
	cleaned := filepath.Clean(filepath.FromSlash(rel))
	return cleaned != "." && cleaned != ".." && !strings.HasPrefix(cleaned, ".."+string(filepath.Separator))
}

// evalPathWithMissing 解析路径真实位置：对尚不存在的目录/文件，沿最近的已存在祖先解析符号链接后拼接剩余段。
func evalPathWithMissing(path string) (string, error) {
	cleaned := filepath.Clean(path)
	suffix := ""
	current := cleaned
	for {
		if resolved, err := filepath.EvalSymlinks(current); err == nil {
			if suffix == "" {
				return resolved, nil
			}
			return filepath.Join(resolved, suffix), nil
		} else if !os.IsNotExist(err) {
			// 父路径是文件等异常情况按非法处理
			return "", err
		}
		parent := filepath.Dir(current)
		if parent == current {
			return "", os.ErrInvalid
		}
		suffix = filepath.Join(filepath.Base(current), suffix)
		current = parent
	}
}

func within(root, target string) bool {
	rel, err := filepath.Rel(root, target)
	if err != nil {
		return false
	}
	return rel == "." || (rel != ".." && !strings.HasPrefix(rel, ".."+string(filepath.Separator)))
}
