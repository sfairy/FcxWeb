// Backend full static code analyzer for Go/C/SQL sources.
//
// Usage:
//
//	go run backend/tools/analyze_backend/Main.go [--verify] [--out ...] [--markdown ...]
package main

import (
	"encoding/json"
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
)

type NamingIssue struct {
	Name string `json:"name"`
	Kind string `json:"kind"`
	Line int    `json:"line,omitempty"`
}

type FileRecord struct {
	Path         string      `json:"path"`
	Ext          string      `json:"ext"`
	Package      string      `json:"package,omitempty"`
	Domain       string      `json:"domain"`
	Lines        int         `json:"lines"`
	Test         bool        `json:"test"`
	BuildTags    []string    `json:"buildTags,omitempty"`
	Imports      []string    `json:"imports,omitempty"`
	Exports      []string    `json:"exports,omitempty"`
	DeclCount    int         `json:"declCount"`
	FuncCount    int         `json:"funcCount"`
	MethodCount  int         `json:"methodCount"`
	TypeCount    int         `json:"typeCount"`
	Protected    []string    `json:"protectedSymbols,omitempty"`
	ProtectedTag bool        `json:"protectedTags,omitempty"`
	Naming       NamingAudit `json:"naming"`
	Notes        string      `json:"notes,omitempty"`
}

type NamingAudit struct {
	NonPascalFile     bool          `json:"nonPascalFile"`
	LegacyFilename    bool          `json:"legacyFilename"`
	TypoFilename      bool          `json:"typoFilename"`
	SingleLetter      []NamingIssue `json:"singleLetter,omitempty"`
	VagueDeclarations []NamingIssue `json:"vagueDeclarations,omitempty"`
	NumberedSynthetic []NamingIssue `json:"numberedSynthetic,omitempty"`
	RestoredNames     []string      `json:"restoredNames,omitempty"`
}

type PackageRecord struct {
	Dir       string   `json:"dir"`
	Package   string   `json:"package"`
	Files     int      `json:"files"`
	Lines     int      `json:"lines"`
	Imports   []string `json:"imports"`
	Importers []string `json:"importers,omitempty"`
	Exports   int      `json:"exports"`
}

type Summary struct {
	TotalFiles  int                    `json:"totalFiles"`
	GoFiles     int                    `json:"goFiles"`
	TestFiles   int                    `json:"testFiles"`
	NativeFiles int                    `json:"nativeFiles"`
	SqlFiles    int                    `json:"sqlFiles"`
	TotalLines  int                    `json:"totalLines"`
	Packages    int                    `json:"packages"`
	ByDomain    map[string]*DomainStat `json:"byDomain"`
	Issues      map[string]int         `json:"issues"`
}

type DomainStat struct {
	Files     int `json:"files"`
	Lines     int `json:"lines"`
	Exports   int `json:"exports"`
	NonPascal int `json:"nonPascalFile"`
	Legacy    int `json:"legacyFilename"`
	Typo      int `json:"typoFilename"`
	Single    int `json:"singleLetter"`
	Vague     int `json:"vagueDeclarations"`
	Numbered  int `json:"numberedSynthetic"`
}

var (
	pascalFileRe = regexp.MustCompile(`^[A-Z][A-Za-z0-9]*(?:_(?:test|linux|windows|darwin|unix|other|stub))?\.go$`)
	domainNumRe  = regexp.MustCompile(`(?i)(?:iec\d+|gb\d+|hj\d+|cjt\d+|dlt\d+|sl\d+|sm\d+|utf8|sha\d+|md5|base64|v4l2|h26[45]|vp8|onnx|float\d+|u?int\d+|i420|m3u8|s7|rtp\d*|2011|2031|2051|2061|^ti[a-z])`)
	syntheticRe  = regexp.MustCompile(`(?i)^(?:arg|slot|param|local|prev|current|cur|next|new|old|first|second|third|value|item|record|selected|response|component|handler|result|data|instance|field|event|list|error|fn|module|vm|state|output|input|index|type|form|row|cell|point|device|request|node|script|step|key|label|option|group|element|section|config|template|frame|tab|window|path|url|str|num|obj|arr|call|func|method|prop|ref|el|target|source|copy|clone|temp|tmp|test|trial|that|self|buf|msg|ctx|err|retained|deviceInfo|deviceData|comm)[A-Z_]*\d+$`)
	legacyFileRe = regexp.MustCompile(`(?i)^(?:current_symbols|parity_restore|parity_types|parity_helpers|.*_symbols_helper|.*_part[0-9]+|entity_crud_models_[ab])`)
	typoFileRe   = regexp.MustCompile(`Templete|Protocal`)
)

var vagueNames = map[string]bool{
	"data": true, "value": true, "item": true, "items": true, "record": true, "records": true,
	"res": true, "result": true, "obj": true, "val": true, "tmp": true, "temp": true,
	"info": true, "list": true, "row": true, "rows": true, "params": true, "msg": true,
	"flag": true, "state": true, "arr": true, "str": true, "num": true, "index": true,
	"idx": true, "fn": true, "cb": true, "buf": true, "ptr": true, "name": true, "id": true,
	"key": true, "that": true, "self": true, "vm": true, "el": true, "ok": true,
}

var allowedSingle = map[string]bool{"_": true, "err": true, "ctx": true, "i": true, "t": true, "b": true}

func walkFiles(root string) ([]string, error) {
	var out []string
	err := filepath.Walk(root, func(p string, info os.FileInfo, err error) error {
		if err != nil {
			return err
		}
		if info.IsDir() {
			if info.Name() == "vendor" || info.Name() == ".git" {
				return filepath.SkipDir
			}
			return nil
		}
		out = append(out, p)
		return nil
	})
	return out, err
}

func loadProtectedSymbols(root string) map[string]bool {
	out := map[string]bool{}
	raw, err := os.ReadFile(filepath.Join(root, "docs/analysis/current-baseline/backend-symbol-gap.json"))
	if err != nil {
		return out
	}
	var doc struct {
		Matched []struct {
			Symbol string `json:"symbol"`
		} `json:"matched"`
	}
	if json.Unmarshal(raw, &doc) != nil {
		return out
	}
	re := regexp.MustCompile(`([A-Za-z_][A-Za-z0-9_]*)$`)
	for _, m := range doc.Matched {
		if name := re.FindString(m.Symbol); name != "" {
			out[name] = true
		}
	}
	return out
}

func fieldNames(field *ast.Field) []string {
	var out []string
	for _, n := range field.Names {
		out = append(out, n.Name)
	}
	return out
}

func analyzeGoFile(path, rel string, protected map[string]bool) (*FileRecord, error) {
	rec := &FileRecord{Path: rel, Ext: ".go", Domain: domainOf(rel)}
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	rec.Lines = strings.Count(string(raw), "\n") + 1
	base := filepath.Base(path)
	rec.Test = strings.HasSuffix(base, "_test.go")
	rec.Naming.NonPascalFile = !pascalFileRe.MatchString(base)
	rec.Naming.LegacyFilename = legacyFileRe.MatchString(base)
	rec.Naming.TypoFilename = typoFileRe.MatchString(base)

	fset := token.NewFileSet()
	file, err := parser.ParseFile(fset, path, raw, parser.ParseComments)
	if err != nil {
		return rec, err
	}
	rec.Package = file.Name.Name
	if file.Doc != nil {
		for _, c := range file.Doc.List {
			t := strings.TrimSpace(strings.TrimPrefix(c.Text, "//"))
			if strings.HasPrefix(t, "go:build") || strings.HasPrefix(t, "+build") {
				rec.BuildTags = append(rec.BuildTags, t)
			}
		}
	}
	for _, imp := range file.Imports {
		s := strings.Trim(imp.Path.Value, `"`)
		rec.Imports = append(rec.Imports, s)
		if s == "C" {
			rec.Notes = "cgo"
		}
	}
	if strings.Contains(string(raw), `json:"`) || strings.Contains(string(raw), "gorm:") {
		rec.ProtectedTag = true
	}

	// Declarations + protected symbols.
	for _, decl := range file.Decls {
		switch d := decl.(type) {
		case *ast.FuncDecl:
			rec.DeclCount++
			if d.Recv != nil {
				rec.MethodCount++
			} else {
				rec.FuncCount++
			}
			name := d.Name.Name
			if ast.IsExported(name) {
				rec.Exports = append(rec.Exports, name)
				if protected[name] {
					rec.Protected = append(rec.Protected, name)
				}
			}
			if d.Type.Params != nil {
				for _, f := range d.Type.Params.List {
					for _, n := range fieldNames(f) {
						kind := "param"
						if d.Recv != nil && f == d.Recv.List[0] {
							kind = "receiver"
						}
						checkName(rec, fset, n, kind, f.Pos())
					}
				}
			}
			if d.Type.Results != nil {
				for _, f := range d.Type.Results.List {
					for _, n := range fieldNames(f) {
						checkName(rec, fset, n, "result", f.Pos())
					}
				}
			}
		case *ast.GenDecl:
			for _, spec := range d.Specs {
				switch s := spec.(type) {
				case *ast.TypeSpec:
					rec.TypeCount++
					if ast.IsExported(s.Name.Name) {
						rec.Exports = append(rec.Exports, s.Name.Name)
						if protected[s.Name.Name] {
							rec.Protected = append(rec.Protected, s.Name.Name)
						}
					}
					if s.TypeParams != nil {
						for _, f := range s.TypeParams.List {
							for _, n := range fieldNames(f) {
								checkName(rec, fset, n, "typeparam", f.Pos())
							}
						}
					}
					if st, ok := s.Type.(*ast.StructType); ok && st.Fields != nil {
						for _, field := range st.Fields.List {
							for _, name := range field.Names {
								if name.Name == "_" || ast.IsExported(name.Name) {
									continue
								}
								checkName(rec, fset, name.Name, "field", name.Pos())
							}
						}
					}
				case *ast.ValueSpec:
					for _, ident := range s.Names {
						if ast.IsExported(ident.Name) {
							rec.Exports = append(rec.Exports, ident.Name)
						}
					}
				}
			}
		}
	}

	// Local declarations (variables, range variables, short assignments, catch etc.).
	seen := map[string]bool{}
	record := func(ident *ast.Ident, kind string) {
		if ident == nil || ident.Name == "_" {
			return
		}
		key := kind + ":" + ident.Name
		if seen[key] {
			return
		}
		seen[key] = true
		checkName(rec, fset, ident.Name, kind, ident.Pos())
	}
	ast.Inspect(file, func(node ast.Node) bool {
		switch n := node.(type) {
		case *ast.AssignStmt:
			if n.Tok == token.DEFINE {
				commaOK := len(n.Lhs) == 2 && len(n.Rhs) == 1 && isCommaOKExpr(n.Rhs[0])
				for idx, lhs := range n.Lhs {
					if id, ok := lhs.(*ast.Ident); ok {
						if idx == 1 && commaOK && id.Name == "ok" {
							// allowed comma-ok idiom: value, ok := m[k] / x.(T) / <-ch / call
							continue
						}
						record(id, "local")
					}
				}
			}
		case *ast.ValueSpec:
			for _, id := range n.Names {
				record(id, "packagedecl")
			}
		case *ast.RangeStmt:
			if id, ok := n.Key.(*ast.Ident); ok && n.Tok == token.DEFINE {
				record(id, "range")
			}
			if id, ok := n.Value.(*ast.Ident); ok && n.Tok == token.DEFINE {
				record(id, "range")
			}
		case *ast.FuncLit:
			if n.Type.Params != nil {
				for _, f := range n.Type.Params.List {
					for _, id := range f.Names {
						record(id, "param")
					}
				}
			}
		}
		return true
	})
	return rec, nil
}

func checkName(rec *FileRecord, fset *token.FileSet, name, kind string, pos token.Pos) {
	if name == "" || name == "_" {
		return
	}
	line := fset.Position(pos).Line
	if len([]rune(name)) == 1 {
		if !allowedSingle[name] {
			rec.Naming.SingleLetter = append(rec.Naming.SingleLetter, NamingIssue{Name: name, Kind: kind, Line: line})
		}
		return
	}
	if vagueNames[name] && kind != "packagedecl" {
		// comma-ok idiom: only allow the second ok when directly `x, ok := ...`; analyzer records `ok` as generic otherwise.
		if name == "ok" && kind == "local" {
			// still report unless named by the rename ledger; handled by rename pass.
		}
		rec.Naming.VagueDeclarations = append(rec.Naming.VagueDeclarations, NamingIssue{Name: name, Kind: kind, Line: line})
	}
	if strings.HasSuffix(name, "2") || strings.HasSuffix(name, "3") || syntheticRe.MatchString(name) || isNumbered(name) {
		if !domainNumRe.MatchString(name) && syntheticRe.MatchString(name) || trailingNumber(name) {
			rec.Naming.NumberedSynthetic = append(rec.Naming.NumberedSynthetic, NamingIssue{Name: name, Kind: kind, Line: line})
		}
	}
}

func isNumbered(name string) bool {
	if len(name) == 0 {
		return false
	}
	last := rune(name[len(name)-1])
	return last >= '0' && last <= '9'
}

func isCommaOKExpr(expr ast.Expr) bool {
	switch e := expr.(type) {
	case *ast.CallExpr, *ast.IndexExpr, *ast.TypeAssertExpr:
		return true
	case *ast.UnaryExpr:
		return e.Op == token.ARROW
	}
	return false
}

func trailingNumber(name string) bool {
	if !isNumbered(name) || domainNumRe.MatchString(name) {
		return false
	}
	base := strings.TrimRight(name, "0123456789")
	if base == "" || strings.ToUpper(base) == base {
		return false
	}
	digits := name[len(base):]
	if len(digits) >= 3 {
		// Protocol/version/status codes: 104, 645, 212, 200, 404, 28181 ...
		return false
	}
	lower := strings.ToLower(name)
	for _, pat := range []string{
		"ipv4", "ipv6", "float32", "float64", "int8", "int16", "int32", "int64",
		"uint8", "uint16", "uint32", "uint64", "crc8", "crc16", "crc32", "crc64",
		"mp3", "mp4", "h264", "h265", "i420", "i422", "i444", "nv12", "yuv420",
		"v4l2", "md5", "sha1", "sha256", "sha512", "s7", "iec104", "gb28181",
		"dlt645", "cjt188", "hj212", "iec61850", "opus", "flac", "rtp", "rtcp", "m3u8",
	} {
		if strings.HasSuffix(lower, pat) {
			return false
		}
	}
	if last := base[len(base)-1]; last >= 'A' && last <= 'Z' {
		return false
	}
	return true
}

func domainOf(rel string) string {
	parts := strings.Split(rel, "/")
	if len(parts) > 2 && parts[0] == "protocol" {
		return parts[0] + "/" + parts[1]
	}
	if len(parts) > 1 {
		return parts[0]
	}
	return "(root)"
}

const backendDomainReview = "## 分域职责与数据流分析\n\n- **入口与装配**：Main.go / cmd/ismserver 启动进程，internal/app 负责配置加载、数据库初始化、路由注册、后台任务与优雅退出；license/security 提供许可校验与设备证书能力；global 保存全局运行态。\n- **路由与中间件**：routers 通过显式路由表（RoutesTable.go）与 Beego AddAuto 反射注册控制器；Router.go 绑定 JWT/XSRF/队列等中间件，维护 545 条路由/动作契约。\n- **controllers 分发链**：控制器接收请求后，经 ActionDispatcher*.go 自动分发到各业务处理器；薄控制器委托 service/repository；ActionFallbacks.go 承载反射 fallback；响应/错误结构保持外部契约。\n- **models 与持久化**：GORM 模型与数据库迁移/表结构对应（migrations/schema.sql、seed.sql），JSON/gorm/form tag 为外部字段契约不改名；models 含设备、协议、历史、报表、权限、任务等领域实体。\n- **service / repository 分层**：service 封装业务规则与配置读写，repository 封装 GORM 数据访问；controllers 仅做参数解析与响应组装。\n- **protocol 协议族**：DataInterface 统一协议抽象；HJ212、S7、bacnet、cjt188、comli、dlt645、ethernetip、fins、gb28281Client、gb28281Server、iec104、iec61850、modbus、mqtt、opcua/opcuapub、sl651、snmp、netnode、plugs、videoServer/videoanalysis、websocket、common/commFunc/dnp3/transcode 分别实现各工业/视频协议的编解码、连接管理、采集与推送；包目录与 package 名保持原样以维持 ELF 符号与 import path 兼容。\n- **flow / task / recipe**：flow/manager 编排流程节点与设备写入；task 下含自定义报表、数据处理、脚本、维保、实时数据、配方调度、同步、告警、历史数据、生命周期与触发任务；recipe 负责配方文件导入/导出与调度模板。\n- **reporting**：reporting/application 提供报表模板与发布逻辑；reporting/data 提供数据集查询；reporting/external 提供外部数据源连接；reporting/runtime 提供报表运行时与导出；reporting/store/partition 提供存储与分区。\n- **redundancy / native / utils**：redundancy 提供双机冗余状态；native 封装 CGO/C 原生能力（VP8、视频编码/设备驱动等），保持 C 符号与 cgo 注释不变；utils 提供 SSE、错误消息、前端完整性校验、时间、panic dump 与运行时事件。\n- **gates 与测试**：gates 与各包 _test.go 覆盖协议/数据接口/历史/脚本/语义命名与路由分发对拍，作为构建与重构门禁。\n\n## 重点复杂文件人工复核\n\n| 文件 | 职责 | 关键依赖/契约 | 命名与重构影响 |\n| --- | --- | --- | --- |\n| `controllers/ActionDispatcher.go` 及同族文件 | 自动动作分发、参数/响应桥接与 fallback | beego AddAuto 反射、routes_table、550+ action | 仅重命名局部变量/参数/未导出 helper；导出动作名与路由字符串保持契约 |\n| `controllers/AiConfig.go` | AI 模型配置、模板加载与调用参数组装 | models、config、JSON 接口 | 1,230 行，85 个函数；保留模型/配置 JSON 字段，内部变量语义化 |\n| `models/HistoryModels.go` | 历史数据模型与查询结构 | GORM、JSON tag、ClickHouse/时序存储 | 保留表/列与 JSON 契约，重命名内部局部与未导出字段 |\n| `protocol/videoServer/Config.go` | 视频服务配置与流媒体参数 | 配置 JSON、native、videoanalysis | 保留配置外部键；内部字段/变量语义化 |\n| `task/historydata/DealWithHistoryData.go` | 历史数据归档/查询与多存储适配 | ClickHouse/Taos/SQLite | 保留 SQL 与驱动字段名，改名内部绑定 |\n| `reporting/runtime/Query.go` | 报表运行时查询与导出 | reporting/data、external、store | 保留模板 JSON/数据集字段，重构查询辅助变量 |\n| `flow/manager/Manager.go` | 流程执行管理、节点调度与设备写入 | flow/poc、protocol、devicewriter | 保留流程定义 DTO 字段，统一调度/上下文变量命名 |\n| `controllers/ModbusDataPushCtl.go` | Modbus 数据推送控制接口 | protocol/modbus、routes action | 保留路由与响应结构，内部变量语义化 |\n| `models/EntityCrud*.go` 及拆分的 EntityCrud 模型文件 | 通用实体 CRUD 模型与字段契约 | GORM/JSON/beego CRUD | 不改变序列化字段与表映射；内部命名遵循 Go MixedCaps |\n| `protocol/videoanalysis/Analyzer.go` | 视频分析帧处理与回调 | native、帧队列、报告 | 保留 CGO/算法参数，内部绑定语义化 |\n"

func buildMarkdown(files []*FileRecord, summary Summary, pkgs []PackageRecord, errors []string) string {
	var b strings.Builder
	b.WriteString("# Backend 全量代码级分析报告\n\n")
	b.WriteString("> 自动生成：`go run backend/tools/analyze_backend/Main.go --markdown docs/analysis/backend-code-analysis.md`\n\n")
	b.WriteString("## 概览\n\n")
	fmt.Fprintf(&b, "- 扫描文件：**%d**（Go %d / 测试 %d / C-H %d / SQL %d），总行数 **%d**，包目录 **%d**\n", summary.TotalFiles, summary.GoFiles, summary.TestFiles, summary.NativeFiles, summary.SqlFiles, summary.TotalLines, summary.Packages)
	fmt.Fprintf(&b, "- 解析错误：%d\n\n", len(errors))
	b.WriteString("## 架构数据流\n\n```mermaid\nflowchart LR\n")
	b.WriteString("  Main[Main.go / cmd/ismserver] --> App[internal/app]\n")
	b.WriteString("  App --> Routers[routers 路由表 + AddAuto 反射]\n")
	b.WriteString("  Routers --> Middleware[middleware JWT/XSRF/queue]\n")
	b.WriteString("  Routers --> Controllers[controllers 分发层]\n")
	b.WriteString("  Controllers --> Service[service 业务服务]\n")
	b.WriteString("  Service --> Repository[repository 数据访问]\n")
	b.WriteString("  Repository --> Models[models GORM 模型]\n")
	b.WriteString("  Controllers --> Protocol[protocol 协议族]\n")
	b.WriteString("  Controllers --> Reporting[reporting 报表]\n")
	b.WriteString("  Controllers --> Flow[flow 流程引擎]\n")
	b.WriteString("  App --> Tasks[task 定时/后台任务]\n")
	b.WriteString("  App --> Native[native CGO/C 原生能力]\n")
	b.WriteString("```\n\n")
	b.WriteString("## 分域统计\n\n")
	b.WriteString("| 业务域 | 文件数 | 行数 | 导出符号 | 非 PascalCase | 恢复期/合成文件名 | 单字母 | 通名 | 编号合成 |\n")
	b.WriteString("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |\n")
	domains := make([]string, 0, len(summary.ByDomain))
	for d := range summary.ByDomain {
		domains = append(domains, d)
	}
	sort.Slice(domains, func(i, j int) bool {
		return summary.ByDomain[domains[i]].Files > summary.ByDomain[domains[j]].Files
	})
	for _, d := range domains {
		s := summary.ByDomain[d]
		fmt.Fprintf(&b, "| %s | %d | %d | %d | %d | %d | %d | %d | %d |\n", d, s.Files, s.Lines, s.Exports, s.NonPascal, s.Legacy, s.Single, s.Vague, s.Numbered)
	}
	b.WriteString(backendDomainReview)
	b.WriteString("\n## 逐文件清单（100% 覆盖）\n\n")
	b.WriteString("| 文件 | 包 | 行数 | 声明(fn/method/type) | 导出符号数 | 受保护符号 | 命名问题 | 职责摘要 |\n")
	b.WriteString("| --- | --- | ---: | --- | ---: | ---: | --- | --- |\n")
	for _, f := range files {
		issues := []string{}
		if f.Naming.NonPascalFile {
			issues = append(issues, "文件非Pascal")
		}
		if f.Naming.LegacyFilename {
			issues = append(issues, "恢复期/合成文件名")
		}
		if f.Naming.TypoFilename {
			issues = append(issues, "拼写错误")
		}
		if len(f.Naming.SingleLetter) > 0 {
			issues = append(issues, fmt.Sprintf("单字母:%d", len(f.Naming.SingleLetter)))
		}
		if len(f.Naming.VagueDeclarations) > 0 {
			issues = append(issues, fmt.Sprintf("通名:%d", len(f.Naming.VagueDeclarations)))
		}
		if len(f.Naming.NumberedSynthetic) > 0 {
			issues = append(issues, fmt.Sprintf("编号:%d", len(f.Naming.NumberedSynthetic)))
		}
		role := "Go 源码"
		if f.Test {
			role = "单元测试"
		} else if f.Ext == ".sql" {
			role = "数据库迁移/种子 SQL"
		} else if f.Ext == ".c" || f.Ext == ".h" {
			role = "原生 C/C++ 源码"
		} else if f.Package != "" {
			role = "Go 包 " + f.Package
		}
		fmt.Fprintf(&b, "| `%s` | %s | %d | %d/%d/%d | %d | %d | %s | %s |\n", f.Path, f.Package, f.Lines, f.FuncCount, f.MethodCount, f.TypeCount, len(f.Exports), len(f.Protected), nonEmpty(strings.Join(issues, "; "), "无"), role)
	}
	b.WriteString("\n## 包依赖\n\n")
	for _, p := range pkgs {
		fmt.Fprintf(&b, "- `%s` (package %s, %d files, %d lines): imports %s\n", p.Dir, p.Package, p.Files, p.Lines, strings.Join(p.Imports, ", "))
	}
	b.WriteString("\n## 命名审计结论\n\n")
	for _, k := range []string{"nonPascalFile", "legacyFilename", "typoFilename", "singleLetter", "vagueDeclarations", "numberedSynthetic"} {
		fmt.Fprintf(&b, "- %s: %d\n", k, summary.Issues[k])
	}
	b.WriteString("\n受保护契约符号来自 ELF 符号基线、beego AddAuto 反射动作、路由表、JSON/gorm 标签与 CGO 导出；相关标识符保留不改名并在 JSON 明细中标注。\n")
	b.WriteString("完整明细见 `docs/analysis/backend-code-analysis.json`，重命名旧名→新名映射见 `docs/analysis/backend-naming-ledger.json`。\n")
	return b.String()
}

func nonEmpty(s, fallback string) string {
	if strings.TrimSpace(s) == "" {
		return fallback
	}
	return s
}

func main() {
	root, _ := os.Getwd()
	srcRoot := filepath.Join(root, "backend/src")
	outPath := filepath.Join(root, "docs/analysis/backend-code-analysis.json")
	markdownPath := ""
	verify := false
	for i := 1; i < len(os.Args); i++ {
		switch os.Args[i] {
		case "--verify":
			verify = true
		case "--out":
			i++
			if i < len(os.Args) {
				outPath = os.Args[i]
			}
		case "--markdown":
			i++
			if i < len(os.Args) {
				markdownPath = os.Args[i]
			}
		case "--root":
			i++
			if i < len(os.Args) {
				root = os.Args[i]
				srcRoot = filepath.Join(root, "backend/src")
			}
		}
	}
	protected := loadProtectedSymbols(root)
	all, err := walkFiles(srcRoot)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	sort.Strings(all)
	var files []*FileRecord
	var errors []string
	pkgMap := map[string]*PackageRecord{}
	summary := Summary{ByDomain: map[string]*DomainStat{}, Issues: map[string]int{}}
	for _, p := range all {
		rel, _ := filepath.Rel(srcRoot, p)
		rel = filepath.ToSlash(rel)
		ext := strings.ToLower(filepath.Ext(p))
		switch ext {
		case ".go":
			rec, err := analyzeGoFile(p, rel, protected)
			if err != nil {
				errors = append(errors, rel+": "+err.Error())
			}
			if rec == nil {
				continue
			}
			files = append(files, rec)
			summary.GoFiles++
			if rec.Test {
				summary.TestFiles++
			}
			key := filepath.ToSlash(filepath.Dir(rel))
			pr := pkgMap[key]
			if pr == nil {
				pr = &PackageRecord{Dir: key, Package: rec.Package}
				pkgMap[key] = pr
			}
			pr.Files++
			pr.Lines += rec.Lines
			pr.Exports += len(rec.Exports)
			pr.Imports = appendUnique(pr.Imports, rec.Imports...)
		case ".c", ".h", ".sql":
			raw, _ := os.ReadFile(p)
			rec := &FileRecord{Path: rel, Ext: ext, Domain: domainOf(rel), Lines: strings.Count(string(raw), "\n") + 1}
			if ext == ".sql" {
				rec.Package = "sql"
				summary.SqlFiles++
			} else {
				rec.Package = "native-c"
				summary.NativeFiles++
			}
			files = append(files, rec)
		default:
			continue
		}
	}
	summary.TotalFiles = len(files)
	for _, f := range files {
		summary.TotalLines += f.Lines
		d := summary.ByDomain[f.Domain]
		if d == nil {
			d = &DomainStat{}
			summary.ByDomain[f.Domain] = d
		}
		d.Files++
		d.Lines += f.Lines
		d.Exports += len(f.Exports)
		if f.Naming.NonPascalFile {
			d.NonPascal++
			summary.Issues["nonPascalFile"]++
		}
		if f.Naming.LegacyFilename {
			d.Legacy++
			summary.Issues["legacyFilename"]++
		}
		if f.Naming.TypoFilename {
			d.Typo++
			summary.Issues["typoFilename"]++
		}
		d.Single += len(f.Naming.SingleLetter)
		summary.Issues["singleLetter"] += len(f.Naming.SingleLetter)
		d.Vague += len(f.Naming.VagueDeclarations)
		summary.Issues["vagueDeclarations"] += len(f.Naming.VagueDeclarations)
		d.Numbered += len(f.Naming.NumberedSynthetic)
		summary.Issues["numberedSynthetic"] += len(f.Naming.NumberedSynthetic)
	}
	summary.Packages = len(pkgMap)
	var pkgs []PackageRecord
	for _, p := range pkgMap {
		sort.Strings(p.Imports)
		pkgs = append(pkgs, *p)
	}
	sort.Slice(pkgs, func(i, j int) bool { return pkgs[i].Dir < pkgs[j].Dir })
	// Reverse importers.
	byDir := map[string]*PackageRecord{}
	for i := range pkgs {
		byDir[pkgs[i].Dir] = &pkgs[i]
	}
	for i := range pkgs {
		for _, imp := range pkgs[i].Imports {
			if strings.HasPrefix(imp, "ISMServer/") {
				target := strings.TrimPrefix(imp, "ISMServer/")
				for d, pr := range byDir {
					if d == target || filepath.Base(d) == target {
						pr.Importers = appendUnique(pr.Importers, pkgs[i].Dir)
					}
				}
			}
		}
	}
	for i := range pkgs {
		sort.Strings(pkgs[i].Importers)
	}
	report := map[string]any{
		"generatedBy": "backend/tools/analyze_backend/Main.go",
		"summary":     summary,
		"parseErrors": errors,
		"packages":    pkgs,
		"files":       files,
	}
	data, _ := json.MarshalIndent(report, "", "  ")
	_ = os.MkdirAll(filepath.Dir(outPath), 0o755)
	_ = os.WriteFile(outPath, append(data, '\n'), 0o644)
	if markdownPath != "" {
		_ = os.MkdirAll(filepath.Dir(markdownPath), 0o755)
		_ = os.WriteFile(markdownPath, []byte(buildMarkdown(files, summary, pkgs, errors)), 0o644)
	}
	fmt.Printf("[backend-analysis] files=%d go=%d test=%d native=%d sql=%d lines=%d packages=%d nonPascal=%d legacy=%d typo=%d single=%d vague=%d numbered=%d parseErrors=%d\n",
		summary.TotalFiles, summary.GoFiles, summary.TestFiles, summary.NativeFiles, summary.SqlFiles, summary.TotalLines, summary.Packages,
		summary.Issues["nonPascalFile"], summary.Issues["legacyFilename"], summary.Issues["typoFilename"], summary.Issues["singleLetter"], summary.Issues["vagueDeclarations"], summary.Issues["numberedSynthetic"], len(errors))
	if verify {
		failures := []string{}
		if len(errors) > 0 {
			failures = append(failures, fmt.Sprintf("parseErrors=%d", len(errors)))
		}
		for _, k := range []string{"nonPascalFile", "legacyFilename", "typoFilename", "singleLetter", "vagueDeclarations", "numberedSynthetic"} {
			if summary.Issues[k] > 0 {
				failures = append(failures, fmt.Sprintf("%s=%d", k, summary.Issues[k]))
			}
		}
		if len(failures) > 0 {
			fmt.Fprintln(os.Stderr, "[backend-analysis] FAIL "+strings.Join(failures, " "))
			os.Exit(1)
		}
		fmt.Println("[backend-analysis] OK naming verification passed")
	}
}

func appendUnique(dst []string, values ...string) []string {
	seen := map[string]bool{}
	for _, v := range dst {
		seen[v] = true
	}
	for _, v := range values {
		if v == "" || seen[v] {
			continue
		}
		seen[v] = true
		dst = append(dst, v)
	}
	return dst
}
