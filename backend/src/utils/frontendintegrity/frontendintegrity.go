// Package frontendintegrity —— 前端静态资源完整性校验。
// 逆向还原依据：
//   - conf/integrity.json（version/algorithm=md5/generatedAt/count/files: 路径→md5）
//   - analysis/symbols.json：New/NewFromFile/Chain、VerifyAll/VerifyRequest/checkKey/
//     diskPath/newHash/serveCompressedJS/sumFile。
//
// 用途：静态目录文件被篡改时拒绝服务；支持 .gz/.br 压缩伴生文件。
package frontendintegrity

import (
	"crypto/md5"
	"encoding/hex"
	"encoding/json"
	"hash"
	"io"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"strings"
	"sync"
)

// Manifest integrity.json 清单结构。
type Manifest struct {
	Version     int               `json:"version"`
	Algorithm   string            `json:"algorithm"`
	GeneratedAt string            `json:"generatedAt"`
	Count       int               `json:"count"`
	Files       map[string]string `json:"files"`
}

// Checker 完整性校验器。
type Checker struct {
	mu       sync.RWMutex
	manifest Manifest
	root     string // 静态资源根目录（如 static）
	loaded   bool
}

var (
	globalMu sync.RWMutex
	global   *Checker
)

// New 创建空校验器（root 为静态资源根目录）。
func New(root string) *Checker {
	return &Checker{root: root}
}

// NewFromFile 从 integrity.json 加载清单并创建校验器。
func NewFromFile(file, root string) (*Checker, error) {
	value := New(root)
	if err := value.load(file); err != nil {
		return nil, err
	}
	return value, nil
}

func (checker *Checker) load(file string) error {
	content, err := os.ReadFile(file)
	if err != nil {
		return err
	}
	var manifest2 Manifest
	if err := json.Unmarshal(content, &manifest2); err != nil {
		return err
	}
	checker.mu.Lock()
	checker.manifest = manifest2
	checker.loaded = true
	checker.mu.Unlock()
	return nil
}

// Chain 返回 beego InsertFilter 兼容的中间件：对 /static/ 请求做完整性校验。
func (checker *Checker) Chain(next http.Handler) http.Handler {
	return http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		if !checker.VerifyRequest(request) {
			http.Error(writer, "file integrity check failed", http.StatusForbidden)
			return
		}
		next.ServeHTTP(writer, request)
	})
}

// InitGlobal 初始化全局校验器（main 启动时调用；文件缺失则跳过校验）。
func InitGlobal(file, root string) {
	value, err := NewFromFile(file, root)
	if err != nil {
		return
	}
	globalMu.Lock()
	global = value
	globalMu.Unlock()
}

// GetGlobal 返回全局校验器（可能为 nil）。
func GetGlobal() *Checker {
	globalMu.RLock()
	defer globalMu.RUnlock()
	return global
}

// VerifyRequest 校验请求路径对应文件是否与清单一致；清单未覆盖的路径放行。
func (checker *Checker) VerifyRequest(request *http.Request) bool {
	checker.mu.RLock()
	if !checker.loaded {
		checker.mu.RUnlock()
		return true
	}
	files := checker.manifest.Files
	checker.mu.RUnlock()

	value := strings.TrimPrefix(request.URL.Path, "/")
	// 归一化：/static/xxx → xxx；index.html 等直接匹配
	candidates := []string{value}
	if strings.HasPrefix(value, "static/") {
		candidates = append(candidates, strings.TrimPrefix(value, "static/"))
	}
	for _, cand := range candidates {
		if want, ok := files[cand]; ok {
			got := checker.checkKey(cand, want)
			return got
		}
	}
	return true
}

// VerifyAll 全量校验清单内所有文件，返回不一致项列表。
func (checker *Checker) VerifyAll() []string {
	checker.mu.RLock()
	files := checker.manifest.Files
	checker.mu.RUnlock()
	var bad []string
	for name, want := range files {
		if !checker.checkKey(name, want) {
			bad = append(bad, name)
		}
	}
	return bad
}

// checkKey 校验单个清单项：文件存在时计算 md5 与清单比对，不存在视为缺失放行主流程。
func (checker *Checker) checkKey(name, want string) bool {
	got := checker.sumFile(name)
	if got == "" {
		return true
	}
	return got == want
}

// sumFile 计算文件 md5；文件不存在返回空串。
func (checker *Checker) sumFile(name string) string {
	value := checker.diskPath(name)
	file, err := os.Open(value)
	if err != nil {
		return ""
	}
	defer file.Close()
	value2 := checker.newHash()
	if _, err := io.Copy(value2, file); err != nil {
		return ""
	}
	return hex.EncodeToString(value2.Sum(nil))
}

// newHash 新建哈希器（当前清单算法为 md5，SHA-256 为预留升级位）：
// 集中哈希创建点，升级算法时只需改这一处。
func (checker *Checker) newHash() hash.Hash {
	return md5.New()
}

func (checker *Checker) diskPath(name string) string {
	// 防目录穿越：清洗后拼接静态根目录
	clean := path.Clean("/" + name)
	return filepath.Join(checker.root, strings.TrimPrefix(clean, "/"))
}

// serveCompressedJS 返回带完整性校验的压缩 JS 服务函数（beego SetStaticPath 替换用）。
func (checker *Checker) serveCompressedJS() http.HandlerFunc {
	return func(writer http.ResponseWriter, request *http.Request) {
		if !checker.VerifyRequest(request) {
			http.Error(writer, "forbidden", http.StatusForbidden)
			return
		}
		name := strings.TrimPrefix(request.URL.Path, "/")
		value := checker.diskPath(name)
		// 优先 .gz
		if strings.Contains(request.Header.Get("Accept-Encoding"), "gz") {
			if _, err := os.Stat(value + ".gz"); err == nil {
				writer.Header().Set("Content-Encoding", "gzip")
				http.ServeFile(writer, request, value+".gz")
				return
			}
		}
		http.ServeFile(writer, request, value)
	}
}
