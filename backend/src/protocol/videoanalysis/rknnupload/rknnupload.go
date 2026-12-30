// Package rknnupload —— ISMServer 逆向还原（rknnupload.go）。
//
// RKNN 模型包上传辅助：解压 zip 包、校验清单、解析类别名称与元数据。
package rknnupload

import (
	"archive/zip"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

// maxExtractBytes 单包解压上限（防止 zip 炸弹）。
const maxExtractBytes = 2 << 30

// ExtractPackage 将 RKNN 模型 zip 解压到 destDir，拒绝路径穿越条目，返回解压出的文件相对路径。
func ExtractPackage(zipPath, destDir string) ([]string, error) {
	if zipPath == "" || destDir == "" {
		return nil, errors.New("rknnupload: zipPath and destDir required")
	}
	zr, err := zip.OpenReader(zipPath)
	if err != nil {
		return nil, err
	}
	defer zr.Close()
	if err := os.MkdirAll(destDir, 0o755); err != nil {
		return nil, err
	}
	absDest, err := filepath.Abs(destDir)
	if err != nil {
		return nil, err
	}
	var out []string
	var total int64
	for _, value := range zr.File {
		if value.FileInfo().IsDir() {
			continue
		}
		clean := filepath.Clean(value.Name)
		if filepath.IsAbs(clean) || strings.HasPrefix(clean, "..") {
			return nil, fmt.Errorf("rknnupload: unsafe zip entry %q", value.Name)
		}
		target := filepath.Join(absDest, clean)
		if !strings.HasPrefix(target, absDest+string(os.PathSeparator)) && target != absDest {
			return nil, fmt.Errorf("rknnupload: unsafe zip entry %q", value.Name)
		}
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return nil, err
		}
		rc, err := value.Open()
		if err != nil {
			return nil, err
		}
		remaining := maxExtractBytes - total
		value2, werr := WriteLimitedFile(target, rc, remaining, 0o644)
		_ = rc.Close()
		if werr != nil {
			return nil, werr
		}
		total += value2
		out = append(out, clean)
	}
	return out, nil
}

// InferChipFromName 根据模型/包文件名推断 Rockchip 芯片型号。
func InferChipFromName(name string) string {
	lower := strings.ToLower(name)
	for _, chip := range []string{"rk3588s", "rk3588", "rk3568", "rk3566", "rk3562", "rk3399", "rk3576", "rk1808", "rv1126", "rv1106"} {
		if strings.Contains(lower, chip) {
			return strings.ToUpper(chip)
		}
	}
	return ""
}

// ManifestClassNames 从清单 YAML 中提取类别名称列表。
func ManifestClassNames(yamlData []byte) []string {
	var doc any
	if err := yaml.Unmarshal(yamlData, &doc); err != nil {
		return nil
	}
	if names := findNames(doc); len(names) > 0 {
		return names
	}
	return nil
}

// ParseClassNamesForm 解析表单/文本中的类别名（支持逗号、换行、分号分隔及 JSON 数组）。
func ParseClassNamesForm(form string) []string {
	form = strings.TrimSpace(form)
	if form == "" {
		return nil
	}
	form = strings.Trim(form, "[]")
	form = strings.ReplaceAll(form, "\"", "")
	form = strings.ReplaceAll(form, "'", "")
	fields := strings.FieldsFunc(form, func(data rune) bool {
		return data == ',' || data == '\n' || data == ';' || data == '\r'
	})
	out := make([]string, 0, len(fields))
	for _, value := range fields {
		if text := strings.TrimSpace(value); text != "" {
			out = append(out, text)
		}
	}
	return out
}

// ParseManifest 解析模型清单 YAML 为通用映射。
func ParseManifest(data []byte) (map[string]any, error) {
	if len(data) == 0 {
		return nil, errors.New("rknnupload: empty manifest")
	}
	var mapping map[string]any
	if err := yaml.Unmarshal(data, &mapping); err != nil {
		return nil, err
	}
	if mapping == nil {
		return nil, errors.New("rknnupload: invalid manifest")
	}
	return mapping, nil
}

// WriteLimitedFile 从 r 读取最多 limit 字节写入 path，超出限制返回错误并清理不完整文件。
func WriteLimitedFile(path string, reader io.Reader, limit int64, perm os.FileMode) (int64, error) {
	if reader == nil {
		return 0, errors.New("rknnupload: nil reader")
	}
	if limit <= 0 {
		return 0, errors.New("rknnupload: size limit exceeded")
	}
	file, err := os.OpenFile(path, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, perm)
	if err != nil {
		return 0, err
	}
	written, err := io.Copy(file, io.LimitReader(reader, limit+1))
	cerr := file.Close()
	if err != nil {
		_ = os.Remove(path)
		return written, err
	}
	if cerr != nil {
		_ = os.Remove(path)
		return written, cerr
	}
	if written > limit {
		_ = os.Remove(path)
		return 0, fmt.Errorf("rknnupload: entry exceeds limit %d bytes", limit)
	}
	return written, nil
}

// anyToInts 将 any（切片/数组/字符串）转为整数切片。
func anyToInts(value any) []int {
	switch value2 := value.(type) {
	case []int:
		return append([]int(nil), value2...)
	case []any:
		out := make([]int, 0, len(value2))
		for _, value3 := range value2 {
			if value4, ok := anyToInt(value3); ok {
				out = append(out, value4)
			}
		}
		return out
	case []string:
		out := make([]int, 0, len(value2))
		for _, value5 := range value2 {
			if number, err := strconv.Atoi(strings.TrimSpace(value5)); err == nil {
				out = append(out, number)
			}
		}
		return out
	case string:
		parts := ParseClassNamesForm(value2)
		out := make([]int, 0, len(parts))
		for _, value6 := range parts {
			if number2, err := strconv.Atoi(value6); err == nil {
				out = append(out, number2)
			}
		}
		return out
	default:
		return nil
	}
}

func anyToInt(value any) (int, bool) {
	switch value2 := value.(type) {
	case int:
		return value2, true
	case int64:
		return int(value2), true
	case float64:
		return int(value2), true
	case string:
		i, err := strconv.Atoi(strings.TrimSpace(value2))
		return i, err == nil
	default:
		return 0, false
	}
}

// anyToString 将 any 转为字符串（map/slice 使用 fmt.Sprint）。
func anyToString(value any) string {
	switch value2 := value.(type) {
	case nil:
		return ""
	case string:
		return value2
	case []byte:
		return string(value2)
	case fmt.Stringer:
		return value2.String()
	case int:
		return strconv.Itoa(value2)
	case int64:
		return strconv.FormatInt(value2, 10)
	case float64:
		return strconv.FormatFloat(value2, 'f', -1, 64)
	case bool:
		return strconv.FormatBool(value2)
	default:
		return fmt.Sprint(value2)
	}
}

// parseMetadata 解析模型包元数据（优先 YAML，其次 JSON）。
func parseMetadata(data []byte) map[string]any {
	if value, err := ParseManifest(data); err == nil {
		return value
	}
	return nil
}

// readZipEntryLimited 读取 zip 条目内容，超过 limit 报错。
func readZipEntryLimited(file *zip.File, limit int64) ([]byte, error) {
	if file == nil {
		return nil, errors.New("rknnupload: nil zip entry")
	}
	if limit <= 0 {
		limit = 4 << 20
	}
	rc, err := file.Open()
	if err != nil {
		return nil, err
	}
	defer rc.Close()
	value, err := io.ReadAll(io.LimitReader(rc, limit+1))
	if err != nil {
		return nil, err
	}
	if int64(len(value)) > limit {
		return nil, fmt.Errorf("rknnupload: zip entry %q exceeds %d bytes", file.Name, limit)
	}
	return value, nil
}

// yamlNames 从 YAML 字节中提取名称列表。
func yamlNames(yamlData []byte) []string {
	return ManifestClassNames(yamlData)
}

// findNames 递归在清单结构中查找 class_names / names / labels 字段。
func findNames(value any) []string {
	switch value2 := value.(type) {
	case map[string]any:
		for _, key := range []string{"class_names", "classes", "names", "labels"} {
			if raw, ok := value2[key]; ok {
				if out := toStrings(raw); len(out) > 0 {
					return out
				}
			}
		}
		for _, raw := range value2 {
			if out := findNames(raw); len(out) > 0 {
				return out
			}
		}
	case map[any]any:
		for key2, raw := range value2 {
			if ks, ok := key2.(string); ok {
				switch ks {
				case "class_names", "classes", "names", "labels":
					if out := toStrings(raw); len(out) > 0 {
						return out
					}
				}
			}
			if out := findNames(raw); len(out) > 0 {
				return out
			}
		}
	case []any:
		for _, raw := range value2 {
			if out := findNames(raw); len(out) > 0 {
				return out
			}
		}
	}
	return nil
}

func toStrings(value any) []string {
	switch value2 := value.(type) {
	case []any:
		out := make([]string, 0, len(value2))
		for _, value3 := range value2 {
			if text := strings.TrimSpace(anyToString(value3)); text != "" {
				out = append(out, text)
			}
		}
		return out
	case []string:
		return append([]string(nil), value2...)
	case map[string]any:
		// 类别索引到名称的映射
		out := make([]string, len(value2))
		for key, value4 := range value2 {
			if idx, err := strconv.Atoi(key); err == nil && idx >= 0 && idx < len(out) {
				out[idx] = anyToString(value4)
			}
		}
		return out
	case string:
		return ParseClassNamesForm(value2)
	default:
		return nil
	}
}
