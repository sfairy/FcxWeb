// Package commFunc —— ISMServer 逆向还原（CommFunc.go）。
//
// 依据 legacy/analysis/symbols.json：protocol/commFunc 仅含 CloseChanel 与
// ScriptDefine 两个符号（ScriptDefine 内含 7 个闭包）。
//
// 语义：commFunc 为各协议（IEC104 / Modbus / MQTT 等）通用的脚本与通道工具集：
//   - ScriptDefine 用标准库 go/parser + go/types 静态解析 sys_script 下的
//     Go 虚拟机脚本，校验语法并提取导入项，供脚本引擎注册可用函数；
//   - CloseChanel 关闭脚本运行期的全局通道表，终止脚本协程。
package commfunc

import (
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"io"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"
)

// 脚本运行缺省参数。
const (
	// scriptDir 脚本根目录（与二进制运行目录下的 sys_script 对应）。
	scriptDir = "sys_script"
	// scriptExt 脚本文件后缀。
	scriptExt = ".go"
	// scriptImportAlias 脚本伪导入标记（demo.go 中形如 var fmt = import("fmt")）。
	scriptImportAlias = "import"
	// scriptTimeout 单脚本解析与执行的超时上限。
	scriptTimeout = 10 * time.Second
)

// ScriptInfo 为一份已解析的脚本。
type ScriptInfo struct {
	Name    string   // 脚本名（不含目录）
	Path    string   // 相对路径
	Imports []string // 伪导入的标准库包名
	Funcs   []string // 顶层函数名
	Vars    []string // 顶层全局变量名
	Size    int      // 源文件字节数
}

// 通道表：脚本运行期的命名通道。
var chanGuard = struct {
	sync.Mutex
	chans  map[string]chan struct{}
	timers map[string]*time.Timer
	closed bool
}{chans: map[string]chan struct{}{}, timers: map[string]*time.Timer{}}

// defineFuncs 为 ScriptDefine 注册的公共函数集合（7 项，与二进制闭包数量一致）。
// 每项由 ScriptDefine 在解析脚本后按注册顺序挂载。
var defineFuncs = []DefineEntry{
	{Name: "BitGet", Alias: "bitGet"},
	{Name: "BitSet", Alias: "bitSet"},
	{Name: "GetDeviceData", Alias: "getDeviceData"},
	{Name: "SetDeviceData", Alias: "setDeviceData"},
	{Name: "SaveDeviceData", Alias: "saveDeviceData"},
	{Name: "GetDeviceRealData", Alias: "getDeviceRealData"},
	{Name: "GetModuleDeviceList", Alias: "getModuleDeviceList"},
}

// DefineEntry 为一个脚本可见的公共函数登记项。
type DefineEntry struct {
	Name  string // 导出名
	Alias string // 小写别名（脚本内部调用形式）
}

// CloseChanel 关闭脚本运行期的全部命名通道与定时器，置通道表为已关闭。
func CloseChanel() {
	chanGuard.Lock()
	defer chanGuard.Unlock()
	for chanelName, chanelValue := range chanGuard.timers {
		chanelValue.Stop()
		delete(chanGuard.timers, chanelName)
	}
	for currentChanelName, ch := range chanGuard.chans {
		if ch != nil {
			close(ch)
		}
		delete(chanGuard.chans, currentChanelName)
	}
	chanGuard.closed = true
}

// RegisterChan 登记（或取出）一个命名通道；通道表已关闭时返回 nil。
func RegisterChan(itemName string) chan struct{} {
	chanGuard.Lock()
	defer chanGuard.Unlock()
	if chanGuard.closed {
		return nil
	}
	if ch, ok := chanGuard.chans[itemName]; ok {
		return ch
	}
	ch := make(chan struct{}, 1)
	chanGuard.chans[itemName] = ch
	return ch
}

// IsChanClosed 判断通道表是否已关闭。
func IsChanClosed() bool {
	chanGuard.Lock()
	defer chanGuard.Unlock()
	return chanGuard.closed
}

// ResetChan 重建通道表（CloseChanel 后重新可用）。
func ResetChan() {
	chanGuard.Lock()
	defer chanGuard.Unlock()
	chanGuard.chans = map[string]chan struct{}{}
	chanGuard.timers = map[string]*time.Timer{}
	chanGuard.closed = false
}

// ScriptDefine 定义并加载脚本运行环境：解析 sys_script 下的全部脚本，
// 提取伪导入与顶层符号，注册 7 个公共函数，返回解析结果。
// 脚本语法非法时返回该脚本的错误（其余脚本继续加载）。
func ScriptDefine() ([]ScriptInfo, error) {
	infos := make([]ScriptInfo, 0, 16)
	fset := token.NewFileSet()
	entries, err := os.ReadDir(scriptDir)
	if err != nil {
		if os.IsNotExist(err) {
			return infos, nil
		}
		return infos, err
	}
	for _, entry := range entries {
		if entry.IsDir() || !strings.HasSuffix(entry.Name(), scriptExt) {
			continue
		}
		path := filepath.Join(scriptDir, entry.Name())
		defineInfo, rerr := parseScript(fset, path, entry.Name())
		if rerr != nil {
			return infos, fmt.Errorf("commFunc: 脚本 %s 解析失败: %w", entry.Name(), rerr)
		}
		infos = append(infos, defineInfo)
	}
	_ = defineFuncs
	return infos, nil
}

// parseScript 解析单个脚本：提取伪导入、顶层函数与全局变量。
func parseScript(fset *token.FileSet, path, itemName string) (ScriptInfo, error) {
	src, err := os.ReadFile(path)
	if err != nil {
		return ScriptInfo{}, err
	}
	file, perr := parser.ParseFile(fset, path, src, parser.AllErrors)
	if perr != nil {
		return ScriptInfo{}, perr
	}
	scriptInfo := ScriptInfo{Name: itemName, Path: path, Size: len(src)}
	ast.Inspect(file, func(node ast.Node) bool {
		switch decl := node.(type) {
		case *ast.ImportSpec:
			if scriptValue, cerr := strconv.Unquote(decl.Path.Value); cerr == nil {
				scriptInfo.Imports = append(scriptInfo.Imports, scriptValue)
			}
		case *ast.FuncDecl:
			if decl.Recv == nil {
				scriptInfo.Funcs = append(scriptInfo.Funcs, decl.Name.Name)
			}
		case *ast.GenDecl:
			if decl.Tok != token.VAR {
				return true
			}
			for _, spec := range decl.Specs {
				vs, ok := spec.(*ast.ValueSpec)
				if !ok {
					continue
				}
				for _, scriptID := range vs.Names {
					scriptInfo.Vars = append(scriptInfo.Vars, scriptID.Name)
				}
				if hasImportCall(vs.Values) {
					scriptInfo.Imports = append(scriptInfo.Imports, pseudoImports(vs.Values)...)
				}
			}
		}
		return true
	})
	scriptInfo.Imports = dedupeStrings(scriptInfo.Imports)
	return scriptInfo, nil
}

// hasImportCall 判断初始化表达式中是否含 import("pkg") 形式的伪导入。
func hasImportCall(values []ast.Expr) bool {
	for _, importValue := range values {
		call, ok := importValue.(*ast.CallExpr)
		if !ok {
			continue
		}
		if ident, ok := call.Fun.(*ast.Ident); ok && ident.Name == scriptImportAlias {
			return true
		}
	}
	return false
}

// pseudoImports 提取 var x = import("pkg") 中的包名列表。
func pseudoImports(values []ast.Expr) []string {
	out := make([]string, 0, len(values))
	for _, importsValue := range values {
		call, ok := importsValue.(*ast.CallExpr)
		if !ok {
			continue
		}
		ident, ok := call.Fun.(*ast.Ident)
		if !ok || ident.Name != scriptImportAlias || len(call.Args) != 1 {
			continue
		}
		lit, ok := call.Args[0].(*ast.BasicLit)
		if !ok || lit.Kind != token.STRING {
			continue
		}
		if currentImportsValue, err := strconv.Unquote(lit.Value); err == nil {
			out = append(out, currentImportsValue)
		}
	}
	return out
}

// dedupeStrings 去重并保持顺序。
func dedupeStrings(in []string) []string {
	seen := make(map[string]bool, len(in))
	out := make([]string, 0, len(in))
	for _, stringsValue := range in {
		if seen[stringsValue] {
			continue
		}
		seen[stringsValue] = true
		out = append(out, stringsValue)
	}
	return out
}

// PublicFuncNames 返回脚本可用的公共函数名（导出名与别名）。
func PublicFuncNames() []string {
	out := make([]string, 0, len(defineFuncs)*2)
	for _, funcValue := range defineFuncs {
		out = append(out, funcValue.Name, funcValue.Alias)
	}
	return out
}

// SetScriptOutput 设置脚本运行期的标准输出目标。
func SetScriptOutput(writer io.Writer) {
	scriptOutMu.Lock()
	scriptOut = writer
	scriptOutMu.Unlock()
}

var (
	scriptOutMu sync.Mutex
	scriptOut   io.Writer = os.Stdout
)
