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
	c := New(root)
	if err := c.load(file); err != nil {
		return nil, err
	}
	return c, nil
}

func (c *Checker) load(file string) error {
	b, err := os.ReadFile(file)
	if err != nil {
		return err
	}
	var m Manifest
	if err := json.Unmarshal(b, &m); err != nil {
		return err
	}
	c.mu.Lock()
	c.manifest = m
	c.loaded = true
	c.mu.Unlock()
	return nil
}

// Chain 返回 beego InsertFilter 兼容的中间件：对 /static/ 请求做完整性校验。
func (c *Checker) Chain(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !c.VerifyRequest(r) {
			http.Error(w, "file integrity check failed", http.StatusForbidden)
			return
		}
		next.ServeHTTP(w, r)
	})
}

// InitGlobal 初始化全局校验器（main 启动时调用；文件缺失则跳过校验）。
func InitGlobal(file, root string) {
	c, err := NewFromFile(file, root)
	if err != nil {
		return
	}
	globalMu.Lock()
	global = c
	globalMu.Unlock()
}

// GetGlobal 返回全局校验器（可能为 nil）。
func GetGlobal() *Checker {
	globalMu.RLock()
	defer globalMu.RUnlock()
	return global
}

// VerifyRequest 校验请求路径对应文件是否与清单一致；清单未覆盖的路径放行。
func (c *Checker) VerifyRequest(r *http.Request) bool {
	c.mu.RLock()
	if !c.loaded {
		c.mu.RUnlock()
		return true
	}
	files := c.manifest.Files
	c.mu.RUnlock()

	p := strings.TrimPrefix(r.URL.Path, "/")
	// 归一化：/static/xxx → xxx；index.html 等直接匹配
	candidates := []string{p}
	if strings.HasPrefix(p, "static/") {
		candidates = append(candidates, strings.TrimPrefix(p, "static/"))
	}
	for _, cand := range candidates {
		if want, ok := files[cand]; ok {
			got := c.checkKey(cand, want)
			return got
		}
	}
	return true
}

// VerifyAll 全量校验清单内所有文件，返回不一致项列表。
func (c *Checker) VerifyAll() []string {
	c.mu.RLock()
	files := c.manifest.Files
	c.mu.RUnlock()
	var bad []string
	for name, want := range files {
		if !c.checkKey(name, want) {
			bad = append(bad, name)
		}
	}
	return bad
}

// checkKey 校验单个清单项：文件存在时计算 md5 与清单比对，不存在视为缺失放行主流程。
func (c *Checker) checkKey(name, want string) bool {
	got := c.sumFile(name)
	if got == "" {
		return true
	}
	return got == want
}

// sumFile 计算文件 md5；文件不存在返回空串。
func (c *Checker) sumFile(name string) string {
	p := c.diskPath(name)
	f, err := os.Open(p)
	if err != nil {
		return ""
	}
	defer f.Close()
	h := c.newHash()
	if _, err := io.Copy(h, f); err != nil {
		return ""
	}
	return hex.EncodeToString(h.Sum(nil))
}

// newHash 新建哈希器（当前清单算法为 md5，SHA-256 为预留升级位）：
// 集中哈希创建点，升级算法时只需改这一处。
func (c *Checker) newHash() hash.Hash {
	return md5.New()
}

func (c *Checker) diskPath(name string) string {
	// 防目录穿越：清洗后拼接静态根目录
	clean := path.Clean("/" + name)
	return filepath.Join(c.root, strings.TrimPrefix(clean, "/"))
}

// serveCompressedJS 返回带完整性校验的压缩 JS 服务函数（beego SetStaticPath 替换用）。
func (c *Checker) serveCompressedJS() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if !c.VerifyRequest(r) {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		name := strings.TrimPrefix(r.URL.Path, "/")
		p := c.diskPath(name)
		// 优先 .gz
		if strings.Contains(r.Header.Get("Accept-Encoding"), "gz") {
			if _, err := os.Stat(p + ".gz"); err == nil {
				w.Header().Set("Content-Encoding", "gzip")
				http.ServeFile(w, r, p+".gz")
				return
			}
		}
		http.ServeFile(w, r, p)
	}
}
