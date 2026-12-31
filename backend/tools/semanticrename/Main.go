// Backend semantic identifier rename codemod.
//
// Usage:
//
//	go run ./backend/tools/semanticrename/Main.go --dry-run
//	go run ./backend/tools/semanticrename/Main.go --apply
//	go run ./backend/tools/semanticrename/Main.go --verify
//
// The tool is AST based (go/parser + go/ast + go/token):
//   - renames function-scoped declarations (params, results, receivers,
//     local vars/consts, range bindings, short assignments, func literal params)
//     that are single-letter, vague or numbered-synthetic identifiers;
//   - renames package-level unexported declarations with the same issue set
//     and updates references across all files of the same package;
//   - leaves strings, struct tags, exported/ELF-contract symbols, interface
//     selectors and package directories untouched;
//   - formats every rewritten file with go/format and writes the full
//     old -> new ledger to docs/analysis/backend-naming-ledger.json.
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"go/ast"
	"go/format"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"unicode"
)

type LedgerEntry struct {
	File          string `json:"file"`
	Old           string `json:"old"`
	New           string `json:"new"`
	Kind          string `json:"kind"`
	Scope         string `json:"scope"`
	Line          int    `json:"line"`
	SemanticBasis string `json:"semanticBasis"`
}

type Ledger struct {
	GeneratedBy string        `json:"generatedBy"`
	Summary     LedgerSummary `json:"summary"`
	Entries     []LedgerEntry `json:"entries"`
}

type LedgerSummary struct {
	FilesScanned     int            `json:"filesScanned"`
	FilesChanged     int            `json:"filesChanged"`
	RenamedTotal     int            `json:"renamedTotal"`
	ByKind           map[string]int `json:"byKind"`
	ProtectedSkipped int            `json:"protectedSkipped"`
}

var (
	pascalFileRe  = regexp.MustCompile(`^[A-Z][A-Za-z0-9]*(?:_(?:test|linux|windows|darwin|unix|other|stub))?\.go$`)
	domainNumRe   = regexp.MustCompile(`(?i)(?:iec\d+|gb\d+|hj\d+|cjt\d+|dlt\d+|sl\d+|sm\d+|utf8|sha\d+|md5|base64|v4l2|h26[45]|vp8|onnx|float\d+|u?int\d+|i420|m3u8|s7|rtp\d*|2011|2031|2051|2061|^ti[a-z])`)
	syntheticRe   = regexp.MustCompile(`(?i)^(?:arg|slot|param|local|prev|current|cur|next|new|old|first|second|third|value|item|record|selected|response|component|handler|result|data|instance|field|event|list|error|fn|module|vm|state|output|input|index|type|form|row|cell|point|device|request|node|script|step|key|label|option|group|element|section|config|template|frame|tab|window|path|url|str|num|obj|arr|call|func|method|prop|ref|el|target|source|copy|clone|temp|tmp|test|trial|that|self|buf|msg|ctx|err|retained|deviceInfo|deviceData|comm)[A-Z_]*\d+$`)
	digitSuffixRe = regexp.MustCompile(`\d+$`)
	nonWordRe     = regexp.MustCompile(`[^A-Za-z0-9]+`)
)

var vagueNames = map[string]bool{
	"data": true, "value": true, "item": true, "items": true, "record": true, "records": true,
	"res": true, "result": true, "obj": true, "val": true, "tmp": true, "temp": true,
	"info": true, "list": true, "row": true, "rows": true, "params": true, "msg": true,
	"flag": true, "state": true, "arr": true, "str": true, "num": true, "index": true,
	"idx": true, "fn": true, "cb": true, "buf": true, "ptr": true, "name": true, "id": true,
	"key": true, "that": true, "self": true, "vm": true, "el": true, "ok": true,
}

var goKeywords = map[string]bool{
	"break": true, "default": true, "func": true, "interface": true, "select": true,
	"case": true, "defer": true, "go": true, "map": true, "struct": true,
	"chan": true, "else": true, "goto": true, "package": true, "switch": true,
	"const": true, "fallthrough": true, "if": true, "range": true, "type": true,
	"continue": true, "for": true, "import": true, "return": true, "var": true,
}

var goBuiltins = map[string]bool{
	"append": true, "cap": true, "close": true, "complex": true, "copy": true,
	"delete": true, "imag": true, "len": true, "make": true, "new": true,
	"panic": true, "print": true, "println": true, "real": true, "recover": true,
	"bool": true, "byte": true, "complex64": true, "complex128": true, "error": true,
	"float32": true, "float64": true, "int": true, "int8": true, "int16": true,
	"int32": true, "int64": true, "rune": true, "string": true, "uint": true,
	"uint8": true, "uint16": true, "uint32": true, "uint64": true, "uintptr": true,
	"true": true, "false": true, "iota": true, "nil": true, "any": true,
	"comparable": true,
}

var stopTokens = map[string]bool{
	"get": true, "set": true, "list": true, "find": true, "create": true, "update": true, "delete": true,
	"add": true, "remove": true, "append": true, "insert": true, "query": true, "load": true, "save": true,
	"parse": true, "format": true, "handle": true, "process": true, "build": true, "render": true,
	"make": true, "new": true, "init": true, "start": true, "stop": true, "sync": true, "run": true,
	"read": true, "write": true, "send": true, "recv": true, "receive": true, "open": true, "close": true,
	"check": true, "validate": true, "convert": true, "encode": true, "decode": true, "call": true,
	"do": true, "is": true, "has": true, "can": true, "should": true, "with": true, "by": true,
	"from": true, "to": true, "for": true, "and": true, "or": true, "of": true, "in": true,
	"on": true, "at": true, "a": true, "an": true, "the": true, "error": true, "err": true,
	"result": true, "out": true, "item": true, "items": true, "data": true, "value": true,
	"values": true, "key": true, "keys": true, "name": true, "names": true, "id": true,
	"ids": true, "info": true, "row": true, "rows": true, "record": true,
	"records": true, "index": true, "idx": true, "flag": true, "state": true, "status": true,
	"msg": true, "message": true, "buf": true, "buffer": true, "tmp": true, "temp": true,
	"val": true, "obj": true, "str": true, "num": true, "arr": true, "ok": true,
}

var protocolPrefixRe = regexp.MustCompile(`^(?:realType|flvSig|rtpPT|ti[A-Z]|uasVS|cfg|hJ212|encPSBits|digestParams|opcuaNodeId|parityMethod|parityRoute)`)

type TypeInfo struct {
	Kind   string // "", "string", "int", "uint", "float", "bool", "bytes", "slice", "map", "custom", "time", "error"
	Custom string // lowerCamel custom type name or element type for slice/map
}

type Candidate struct {
	Obj        *ast.Object
	Ident      *ast.Ident
	Old        string
	Kind       string
	TypeHint   string
	Type       TypeInfo
	FuncName   string
	RHSText    string
	Line       int
	New        string
	Basis      string
	DeclFile   string
	commaOK    bool
	declOrder  int
	packageOld bool
}

type FuncScope struct {
	Root       ast.Node
	Name       string
	File       *FileRec
	Used       map[string]bool
	Candidates []*Candidate
	seenObj    map[*ast.Object]*Candidate
}

type FileRec struct {
	Abs     string
	Rel     string
	Dir     string
	RelDir  string
	Src     []byte
	Fset    *token.FileSet
	AST     *ast.File
	Parent  map[ast.Node]ast.Node
	Scopes  []*FuncScope
	ObjMap  map[*ast.Object]*Candidate
	PkgDecl map[string]bool
}

type PkgScope struct {
	Dir           string
	Files         []*FileRec
	Used          map[string]bool
	Candidates    []*Candidate
	CandByObj     map[*ast.Object]*Candidate
	CandByName    map[string]*Candidate
	Fields        []*Candidate
	FieldByName   map[string]*Candidate
	AllFieldNames map[string]bool
}

type RenamePlan struct {
	Files       []*FileRec
	PkgScopes   map[string]*PkgScope
	Ledger      Ledger
	FileNewText map[string]string
}

func main() {
	mode := "dry-run"
	for _, arg := range os.Args[1:] {
		switch arg {
		case "--apply":
			mode = "apply"
		case "--dry-run":
			mode = "dry-run"
		case "--verify":
			mode = "verify"
		}
	}
	root, err := os.Getwd()
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	// Allow running from repository root, backend, or backend/src.
	srcRoot := filepath.Join(root, "backend", "src")
	if _, err := os.Stat(filepath.Join(root, "go.mod")); err == nil && filepath.Base(root) == "src" {
		srcRoot = root
		root = filepath.Dir(filepath.Dir(root))
	} else if _, statErr := os.Stat(srcRoot); statErr != nil {
		if _, err2 := os.Stat(filepath.Join(root, "src")); err2 == nil {
			srcRoot = filepath.Join(root, "src")
			root = filepath.Dir(root)
		}
	}
	plan, err := buildPlan(root, srcRoot)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	if len(plan.Ledger.Entries) > 0 {
		ledgerPath := filepath.Join(root, "docs", "analysis", "backend-naming-ledger.json")
		_ = os.MkdirAll(filepath.Dir(ledgerPath), 0o755)
		if mode != "verify" {
			data, _ := json.MarshalIndent(plan.Ledger, "", "  ")
			_ = os.WriteFile(ledgerPath, append(data, '\n'), 0o644)
		}
	}
	if mode == "verify" {
		if len(plan.Ledger.Entries) > 0 {
			byKind := map[string]int{}
			for _, e := range plan.Ledger.Entries {
				byKind[e.Kind]++
			}
			fmt.Fprintf(os.Stderr, "[semantic-rename] FAIL pending renames=%d byKind=%v\n", len(plan.Ledger.Entries), byKind)
			os.Exit(1)
		}
		fmt.Println("[semantic-rename] OK no single-letter/vague/numbered local or package-level declarations remain")
		return
	}
	if mode == "apply" {
		for _, f := range plan.Files {
			if next, ok := plan.FileNewText[f.Abs]; ok && next != string(f.Src) {
				if err := os.WriteFile(f.Abs, []byte(next), 0o644); err != nil {
					fmt.Fprintf(os.Stderr, "write %s: %v\n", f.Rel, err)
					os.Exit(2)
				}
			}
		}
	}
	fmt.Printf("[semantic-rename] mode=%s files=%d changed=%d renamed=%d byKind=%v protectedSkipped=%d\n",
		mode, plan.Ledger.Summary.FilesScanned, plan.Ledger.Summary.FilesChanged, plan.Ledger.Summary.RenamedTotal,
		plan.Ledger.Summary.ByKind, plan.Ledger.Summary.ProtectedSkipped)
}

func buildPlan(root, srcRoot string) (*RenamePlan, error) {
	var goPaths []string
	err := filepath.Walk(srcRoot, func(p string, info os.FileInfo, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if info.IsDir() {
			if info.Name() == "vendor" || info.Name() == ".git" {
				return filepath.SkipDir
			}
			return nil
		}
		if strings.HasSuffix(p, ".go") {
			goPaths = append(goPaths, p)
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	sort.Strings(goPaths)
	plan := &RenamePlan{PkgScopes: map[string]*PkgScope{}, FileNewText: map[string]string{}}
	plan.Ledger = Ledger{
		GeneratedBy: "backend/tools/semanticrename/Main.go",
		Summary: LedgerSummary{
			ByKind: map[string]int{},
		},
	}
	// Parse every file first.
	for _, p := range goPaths {
		rel, _ := filepath.Rel(srcRoot, p)
		rel = filepath.ToSlash(rel)
		src, err := os.ReadFile(p)
		if err != nil {
			return nil, err
		}
		fset := token.NewFileSet()
		astFile, err := parser.ParseFile(fset, p, src, parser.ParseComments)
		if err != nil {
			return nil, fmt.Errorf("parse %s: %w", rel, err)
		}
		rec := &FileRec{
			Abs:     p,
			Rel:     rel,
			Dir:     filepath.Dir(p),
			RelDir:  filepath.ToSlash(filepath.Dir(rel)),
			Src:     src,
			Fset:    fset,
			AST:     astFile,
			Parent:  map[ast.Node]ast.Node{},
			ObjMap:  map[*ast.Object]*Candidate{},
			PkgDecl: map[string]bool{},
		}
		buildParents(rec)
		collectTopLevelNames(rec)
		plan.Files = append(plan.Files, rec)
		ps := plan.PkgScopes[rec.Dir]
		if ps == nil {
			ps = &PkgScope{
				Dir:           rec.Dir,
				Used:          map[string]bool{},
				CandByObj:     map[*ast.Object]*Candidate{},
				CandByName:    map[string]*Candidate{},
				FieldByName:   map[string]*Candidate{},
				AllFieldNames: map[string]bool{},
			}
			plan.PkgScopes[rec.Dir] = ps
		}
		ps.Files = append(ps.Files, rec)
	}
	// Package-scope names (types, funcs, vars) across all files of a package must
	// be visible to local scopes so generated names never shadow a package type
	// or package-level function.
	for _, f := range plan.Files {
		ps := plan.PkgScopes[f.Dir]
		if ps == nil {
			continue
		}
		for _, sibling := range ps.Files {
			for name := range sibling.PkgDecl {
				f.PkgDecl[name] = true
			}
		}
	}
	// Collect local candidates into function scopes.
	for _, f := range plan.Files {
		collectLocalCandidates(f)
	}
	// Collect package-level candidates.
	for _, f := range plan.Files {
		collectPackageCandidates(f, plan.PkgScopes[f.Dir])
	}
	// Collect unexported struct field candidates per package.
	for _, f := range plan.Files {
		collectPackageFields(f, plan.PkgScopes[f.Dir])
	}
	for _, ps := range plan.PkgScopes {
		assignFieldNames(ps)
	}
	// Assign names for package-level candidates first.
	for _, f := range plan.Files {
		ps := plan.PkgScopes[f.Dir]
		if ps == nil || len(ps.Used) == 0 || len(ps.Candidates) == 0 {
			continue
		}
	}
	pkgSeen := map[string]bool{}
	for _, f := range plan.Files {
		if pkgSeen[f.Dir] {
			continue
		}
		pkgSeen[f.Dir] = true
		ps := plan.PkgScopes[f.Dir]
		if ps == nil || len(ps.Candidates) == 0 {
			continue
		}
		assignPackageNames(ps)
	}
	// Assign names for local function scopes.
	for _, f := range plan.Files {
		for _, scope := range f.Scopes {
			if len(scope.Candidates) == 0 {
				continue
			}
			assignLocalNames(scope)
		}
	}
	// Build ledger and edits.
	plan.Ledger.Summary.FilesScanned = len(plan.Files)
	buildLedgerAndEdits(plan)
	return plan, nil
}

func buildParents(f *FileRec) {
	var stack []ast.Node
	ast.Inspect(f.AST, func(n ast.Node) bool {
		if n == nil {
			if len(stack) > 0 {
				stack = stack[:len(stack)-1]
			}
			return true
		}
		if len(stack) > 0 {
			f.Parent[n] = stack[len(stack)-1]
		}
		stack = append(stack, n)
		return true
	})
}

func collectTopLevelNames(f *FileRec) {
	for _, decl := range f.AST.Decls {
		switch d := decl.(type) {
		case *ast.FuncDecl:
			if d.Recv == nil && d.Name != nil {
				f.PkgDecl[d.Name.Name] = true
			}
		case *ast.GenDecl:
			for _, spec := range d.Specs {
				switch s := spec.(type) {
				case *ast.TypeSpec:
					f.PkgDecl[s.Name.Name] = true
				case *ast.ValueSpec:
					for _, id := range s.Names {
						if id.Name != "_" {
							f.PkgDecl[id.Name] = true
						}
					}
				}
			}
		}
	}
	for _, imp := range f.AST.Imports {
		name := ""
		if imp.Name != nil {
			name = imp.Name.Name
		} else {
			path := strings.Trim(imp.Path.Value, `"`)
			parts := strings.Split(path, "/")
			if len(parts) > 0 {
				name = parts[len(parts)-1]
			}
		}
		if name != "" && name != "_" && name != "." {
			f.PkgDecl[name] = true
		}
	}
}

func enclosingRoot(f *FileRec, node ast.Node) ast.Node {
	var topLit ast.Node
	cur := node
	for cur != nil {
		switch cur.(type) {
		case *ast.FuncDecl:
			return cur
		case *ast.FuncLit:
			if topLit == nil {
				topLit = cur
			}
		}
		cur = f.Parent[cur]
	}
	return topLit
}

func scopeForRoot(f *FileRec, root ast.Node) *FuncScope {
	for _, s := range f.Scopes {
		if s.Root == root {
			return s
		}
	}
	name := "closure"
	if fd, ok := root.(*ast.FuncDecl); ok && fd.Name != nil {
		name = fd.Name.Name
	}
	if root == nil {
		return nil
	}
	s := &FuncScope{Root: root, Name: name, File: f, Used: map[string]bool{}, seenObj: map[*ast.Object]*Candidate{}}
	f.Scopes = append(f.Scopes, s)
	return s
}

func collectLocalCandidates(f *FileRec) {
	// Create scopes for all func declarations and top-level func literals.
	ast.Inspect(f.AST, func(n ast.Node) bool {
		switch x := n.(type) {
		case *ast.FuncDecl:
			scopeForRoot(f, x)
		case *ast.FuncLit:
			if enclosingRoot(f, x) == x {
				scopeForRoot(f, x)
			}
		}
		return true
	})
	// Add signature fields.
	addFields := func(scope *FuncScope, fl *ast.FieldList, kind string) {
		if fl == nil || scope == nil {
			return
		}
		for _, field := range fl.List {
			hint := nodeString(f, field.Type)
			for _, id := range field.Names {
				if id == nil || id.Name == "_" {
					continue
				}
				addScopeCandidate(scope, id, kind, hint, "", "")
			}
		}
	}
	ast.Inspect(f.AST, func(n ast.Node) bool {
		switch x := n.(type) {
		case *ast.FuncDecl:
			scope := scopeForRoot(f, x)
			addFields(scope, x.Recv, "receiver")
			if x.Type != nil {
				addFields(scope, x.Type.Params, "param")
				addFields(scope, x.Type.Results, "result")
				addFields(scope, x.Type.TypeParams, "typeparam")
			}
			if scope != nil {
				initScopeUsed(f, scope)
				scope.Name = funcNameOf(x, scope.Name)
			}
		case *ast.FuncLit:
			root := enclosingRoot(f, x)
			scope := scopeForRoot(f, root)
			if x.Type != nil {
				addFields(scope, x.Type.Params, "param")
				addFields(scope, x.Type.Results, "result")
				addFields(scope, x.Type.TypeParams, "typeparam")
			}
		}
		return true
	})
	// Add local declarations.
	ast.Inspect(f.AST, func(n ast.Node) bool {
		switch x := n.(type) {
		case *ast.AssignStmt:
			if x.Tok != token.DEFINE {
				return true
			}
			root := enclosingRoot(f, x)
			scope := scopeForRoot(f, root)
			if scope == nil {
				return true
			}
			for i, lhs := range x.Lhs {
				id, ok := lhs.(*ast.Ident)
				if !ok || id.Name == "_" {
					continue
				}
				commaOK := false
				if id.Name == "ok" && i == 1 && len(x.Lhs) == 2 && len(x.Rhs) >= 1 && isCommaOkRHS(x.Rhs[0]) {
					commaOK = true
				}
				hint := ""
				if len(x.Rhs) == len(x.Lhs) && i < len(x.Rhs) {
					hint = inferExprHint(x.Rhs[i])
				} else if len(x.Rhs) == 1 {
					hint = inferExprHint(x.Rhs[0])
				}
				rhsText := ""
				if len(x.Rhs) == len(x.Lhs) && i < len(x.Rhs) {
					rhsText = nodeString(f, x.Rhs[i])
				} else if len(x.Rhs) == 1 {
					rhsText = nodeString(f, x.Rhs[0])
				}
				c := addScopeCandidate(scope, id, "local", hint, rhsText, funcNameForScope(scope))
				if c != nil {
					c.commaOK = commaOK
				}
			}
		case *ast.RangeStmt:
			if x.Tok != token.DEFINE {
				return true
			}
			root := enclosingRoot(f, x)
			scope := scopeForRoot(f, root)
			if scope == nil {
				return true
			}
			keyHint, valHint := rangeHints(x.X)
			if id, ok := x.Key.(*ast.Ident); ok && id.Name != "_" {
				addScopeCandidate(scope, id, "range", keyHint, nodeString(f, x.X), funcNameForScope(scope))
			}
			if id, ok := x.Value.(*ast.Ident); ok && id.Name != "_" {
				addScopeCandidate(scope, id, "range", valHint, nodeString(f, x.X), funcNameForScope(scope))
			}
		case *ast.ValueSpec:
			root := enclosingRoot(f, x)
			if root == nil {
				return true
			}
			scope := scopeForRoot(f, root)
			if scope == nil {
				return true
			}
			typeHint := ""
			if x.Type != nil {
				typeHint = nodeString(f, x.Type)
			}
			for i, id := range x.Names {
				if id == nil || id.Name == "_" {
					continue
				}
				hint := typeHint
				rhsText := ""
				if i < len(x.Values) {
					if hint == "" {
						hint = inferExprHint(x.Values[i])
					}
					rhsText = nodeString(f, x.Values[i])
				}
				addScopeCandidate(scope, id, "local", hint, rhsText, funcNameForScope(scope))
			}
		}
		return true
	})
	for _, scope := range f.Scopes {
		// Trim scopes without candidates to avoid clutter.
		if len(scope.Candidates) == 0 {
			continue
		}
		initScopeUsed(f, scope)
	}
}

func funcNameOf(fd *ast.FuncDecl, fallback string) string {
	if fd == nil || fd.Name == nil {
		return fallback
	}
	name := fd.Name.Name
	if fd.Recv != nil && len(fd.Recv.List) > 0 {
		rt := nodeStringFake(fd.Recv.List[0].Type)
		if rt != "" {
			return receiverBaseType(rt) + "." + name
		}
	}
	return name
}

func nodeStringFake(expr ast.Expr) string {
	switch x := expr.(type) {
	case *ast.StarExpr:
		return nodeStringFake(x.X)
	case *ast.Ident:
		return x.Name
	case *ast.SelectorExpr:
		return x.Sel.Name
	case *ast.IndexExpr:
		return nodeStringFake(x.X)
	case *ast.IndexListExpr:
		return nodeStringFake(x.X)
	}
	return ""
}

func receiverBaseType(t string) string {
	t = strings.TrimPrefix(strings.TrimSpace(t), "*")
	if i := strings.LastIndex(t, "."); i >= 0 {
		t = t[i+1:]
	}
	if i := strings.Index(t, "["); i >= 0 {
		t = t[:i]
	}
	return t
}

func funcNameForScope(scope *FuncScope) string {
	if scope == nil {
		return ""
	}
	return scope.Name
}

func addScopeCandidate(scope *FuncScope, id *ast.Ident, kind, typeHint, rhsText, funcName string) *Candidate {
	if scope == nil || id == nil || id.Name == "_" {
		return nil
	}
	obj := id.Obj
	if obj != nil {
		if existing := scope.seenObj[obj]; existing != nil {
			return existing
		}
	}
	// Some go/parser nodes may have nil Obj in rare constructs (generics/embedded);
	// keep a positional key only when object resolution is unavailable.
	if obj == nil {
		// Resolve by ident pointer itself as a synthetic object key is unsafe; skip
		// nil-object identifiers because they are selectors/builtins/unresolved.
		return nil
	}
	c := &Candidate{
		Obj:       obj,
		Ident:     id,
		Old:       id.Name,
		Kind:      kind,
		TypeHint:  typeHint,
		Type:      parseTypeInfo(typeHint),
		FuncName:  funcName,
		RHSText:   rhsText,
		Line:      scope.File.Fset.Position(id.Pos()).Line,
		declOrder: len(scope.Candidates),
	}
	scope.seenObj[obj] = c
	scope.Candidates = append(scope.Candidates, c)
	scope.File.ObjMap[obj] = c
	return c
}

func initScopeUsed(f *FileRec, scope *FuncScope) {
	if scope.Used == nil {
		scope.Used = map[string]bool{}
	}
	if len(scope.Used) > 0 {
		return
	}
	for k := range goKeywords {
		scope.Used[k] = true
	}
	for k := range goBuiltins {
		scope.Used[k] = true
	}
	for k := range f.PkgDecl {
		scope.Used[k] = true
	}
	for k := range vagueNames {
		scope.Used[k] = true
	}
}

func collectPackageCandidates(f *FileRec, ps *PkgScope) {
	if ps == nil {
		return
	}
	for name := range f.PkgDecl {
		ps.Used[name] = true
	}
	for _, decl := range f.AST.Decls {
		switch d := decl.(type) {
		case *ast.FuncDecl:
			// Package-level function/method/type names are part of the binary
			// symbol surface (including unexported ELF symbols), so they stay
			// untouched; only local declarations are refactored here.
			continue
		case *ast.GenDecl:
			if d.Tok != token.VAR && d.Tok != token.CONST {
				continue
			}
			for _, spec := range d.Specs {
				s, ok := spec.(*ast.ValueSpec)
				if !ok {
					continue
				}
				hint := ""
				if s.Type != nil {
					hint = nodeString(f, s.Type)
				}
				for i, id := range s.Names {
					if id == nil || id.Name == "_" || ast.IsExported(id.Name) {
						continue
					}
					if id.Obj == nil {
						continue
					}
					rhs := ""
					if i < len(s.Values) {
						rhs = nodeString(f, s.Values[i])
						if hint == "" {
							hint = inferExprHint(s.Values[i])
						}
					}
					kind := "var"
					if d.Tok == token.CONST {
						kind = "const"
					}
					if isFlaggedName(id.Name, kind, false) {
						c := &Candidate{Obj: id.Obj, Ident: id, Old: id.Name, Kind: kind, TypeHint: hint, RHSText: rhs, Line: f.Fset.Position(id.Pos()).Line}
						addPackageCandidate(ps, f, c)
					}
				}
			}
		}
	}
}

func collectPackageFields(f *FileRec, ps *PkgScope) {
	if ps == nil {
		return
	}
	// Track every field/method name in the package so generated field names never
	// collide with an existing field or method on any local struct.
	ast.Inspect(f.AST, func(n ast.Node) bool {
		switch x := n.(type) {
		case *ast.TypeSpec:
			st, ok := x.Type.(*ast.StructType)
			if !ok {
				return true
			}
			for _, field := range st.Fields.List {
				for _, name := range field.Names {
					if name != nil && name.Name != "_" {
						ps.AllFieldNames[name.Name] = true
					}
				}
			}
		case *ast.FuncDecl:
			if x.Recv != nil && x.Name != nil {
				ps.AllFieldNames[x.Name.Name] = true
			}
		}
		return true
	})
	ast.Inspect(f.AST, func(n ast.Node) bool {
		ts, ok := n.(*ast.TypeSpec)
		if !ok {
			return true
		}
		st, ok := ts.Type.(*ast.StructType)
		if !ok {
			return true
		}
		for _, field := range st.Fields.List {
			for _, name := range field.Names {
				if name == nil || name.Name == "_" || ast.IsExported(name.Name) {
					continue
				}
				if !isFlaggedName(name.Name, "field", false) {
					continue
				}
				if existing := ps.FieldByName[name.Name]; existing != nil {
					continue
				}
				c := &Candidate{
					Ident:    name,
					Old:      name.Name,
					Kind:     "field",
					TypeHint: nodeString(f, field.Type),
					FuncName: ts.Name.Name,
					Line:     f.Fset.Position(name.Pos()).Line,
					DeclFile: f.Rel,
				}
				ps.FieldByName[name.Name] = c
				ps.Fields = append(ps.Fields, c)
			}
		}
		return true
	})
}

func assignFieldNames(ps *PkgScope) {
	if ps == nil || len(ps.Fields) == 0 {
		return
	}
	sort.Slice(ps.Fields, func(i, j int) bool {
		if ps.Fields[i].Old != ps.Fields[j].Old {
			return ps.Fields[i].Old < ps.Fields[j].Old
		}
		return ps.Fields[i].DeclFile < ps.Fields[j].DeclFile
	})
	used := map[string]bool{}
	for name := range ps.AllFieldNames {
		used[name] = true
	}
	for _, c := range ps.Fields {
		base, basis := suggestSemanticName(c)
		base = lowerFirstChar(base)
		if isFlaggedName(base, c.Kind, false) || !validIdent(base) || goKeywords[base] || goBuiltins[base] || ast.IsExported(base) {
			base = "fieldValue"
			basis = "fallback semantic field name for " + c.Old
		}
		name := makeUnique(base, used)
		c.New = name
		c.Basis = basis
		used[name] = true
	}
}

func addPackageCandidate(ps *PkgScope, f *FileRec, c *Candidate) {
	if c == nil || c.Obj == nil {
		return
	}
	if existing := ps.CandByObj[c.Obj]; existing != nil {
		return
	}
	// Avoid renaming an identifier already recorded in another file with same name
	// if it is truly a distinct object (should not happen for package declarations).
	c.DeclFile = f.Rel
	ps.CandByObj[c.Obj] = c
	if _, exists := ps.CandByName[c.Old]; !exists {
		ps.CandByName[c.Old] = c
	}
	ps.Candidates = append(ps.Candidates, c)
	f.ObjMap[c.Obj] = c
}

func assignPackageNames(ps *PkgScope) {
	sort.Slice(ps.Candidates, func(i, j int) bool {
		if ps.Candidates[i].Old != ps.Candidates[j].Old {
			return ps.Candidates[i].Old < ps.Candidates[j].Old
		}
		return ps.Candidates[i].Line < ps.Candidates[j].Line
	})
	for _, c := range ps.Candidates {
		if c.New != "" {
			continue
		}
		base, basis := suggestSemanticName(c)
		name := makeUnique(base, ps.Used)
		if name == c.Old {
			name = makeUnique(base+"Value", ps.Used)
		}
		c.New = name
		c.Basis = basis
		ps.Used[name] = true
		// Keep the old name reserved only if another candidate still needs it;
		// using it as a free name for new declarations is allowed after rename.
	}
}

func assignLocalNames(scope *FuncScope) {
	// Ensure deterministic order by source position.
	sort.Slice(scope.Candidates, func(i, j int) bool {
		return scope.Candidates[i].Ident.Pos() < scope.Candidates[j].Ident.Pos()
	})
	// Reserve names that are explicitly kept (allowed single-letter exceptions,
	// comma-ok, testing.T/B params, etc.) so generated names never collide.
	for _, c := range scope.Candidates {
		if !isFlaggedCandidate(c) {
			scope.Used[c.Old] = true
			c.New = c.Old
		}
	}
	for _, c := range scope.Candidates {
		if !isFlaggedCandidate(c) || c.New != "" {
			continue
		}
		base, basis := suggestSemanticName(c)
		if isFlaggedName(base, c.Kind, c.commaOK) || !validIdent(base) || goKeywords[base] || goBuiltins[base] {
			if c.Kind == "param" || c.Kind == "result" {
				base = "inputValue"
			} else {
				base = "valueItem"
			}
			basis = "fallback semantic name for " + c.Old
		}
		name := makeUnique(base, scope.Used)
		if name == c.Old {
			name = makeUnique(base+"Value", scope.Used)
		}
		c.New = name
		c.Basis = basis
		scope.Used[name] = true
	}
}

func isFlaggedName(name, kind string, commaOK bool) bool {
	if name == "" || name == "_" {
		return false
	}
	if name == "err" || name == "ctx" || name == "i" {
		return false
	}
	if len([]rune(name)) == 1 {
		return true
	}
	if vagueNames[name] {
		if name == "ok" && commaOK {
			return false
		}
		return true
	}
	if isNumberedSynthetic(name) {
		return true
	}
	return false
}

func isFlaggedCandidate(c *Candidate) bool {
	if c == nil || c.Old == "" || c.Old == "_" {
		return false
	}
	name := c.Old
	if name == "err" || name == "ctx" || name == "i" {
		return false
	}
	if name == "t" || name == "b" {
		if c.Kind == "param" && (strings.Contains(c.TypeHint, "testing.T") || strings.Contains(c.TypeHint, "testing.B")) {
			return false
		}
	}
	if c.Kind == "receiver" && (name == "t" || name == "b") {
		// receivers are not testing params
	}
	if len([]rune(name)) == 1 {
		return true
	}
	if vagueNames[name] {
		if name == "ok" && c.commaOK {
			return false
		}
		return true
	}
	if isNumberedSynthetic(name) {
		return true
	}
	return false
}

func hasSemanticNumericSuffix(name string) bool {
	if name == "" {
		return false
	}
	idx := len(name)
	for idx > 0 && name[idx-1] >= '0' && name[idx-1] <= '9' {
		idx--
	}
	digits := name[idx:]
	if digits == "" {
		return false
	}
	base := name[:idx]
	if base == "" {
		return false
	}
	if len(digits) >= 3 {
		// Protocol/standard/version codes: 104, 645, 188, 212, 2011, 61850, 28181, 128, 256 ...
		return true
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
			return true
		}
	}
	// Indexed wire/protocol constants ending in an uppercase acronym + index
	// (e.g. tiMSPNA1, tiCICNA1) keep their number.
	last := base[len(base)-1]
	if last >= 'A' && last <= 'Z' {
		return true
	}
	return false
}

func isNumberedSynthetic(name string) bool {
	if name == "" || !digitSuffixRe.MatchString(name) {
		return false
	}
	if domainNumRe.MatchString(name) {
		return false
	}
	if hasSemanticNumericSuffix(name) {
		return false
	}
	base := digitSuffixRe.ReplaceAllString(name, "")
	if base == "" || strings.ToUpper(base) == base {
		return false
	}
	return true
}

func trailingNumber(name string) bool {
	return isNumberedSynthetic(name)
}

func parseTypeInfo(hint string) TypeInfo {
	h := strings.TrimSpace(hint)
	if h == "" {
		return TypeInfo{}
	}
	if strings.HasPrefix(h, "call:") || strings.HasPrefix(h, "func(") || strings.Contains(h, "interface{}") || h == "any" {
		if strings.Contains(h, "error") {
			return TypeInfo{Kind: "error"}
		}
		return TypeInfo{}
	}
	h = strings.TrimSpace(h)
	if strings.HasPrefix(h, "*") {
		h = strings.TrimSpace(strings.TrimPrefix(h, "*"))
	}
	if strings.HasPrefix(h, "[]") {
		inner := strings.TrimSpace(strings.TrimPrefix(h, "[]"))
		if inner == "byte" || inner == "uint8" {
			return TypeInfo{Kind: "bytes"}
		}
		ti := parseTypeInfo(inner)
		custom := ti.Custom
		if custom == "" && ti.Kind == "string" {
			custom = "string"
		} else if custom == "" && ti.Kind == "int" {
			custom = "int"
		}
		return TypeInfo{Kind: "slice", Custom: custom}
	}
	if strings.HasPrefix(h, "[") && !strings.Contains(h, "]") {
		return TypeInfo{Kind: "slice"}
	}
	if strings.HasPrefix(h, "[") {
		if i := strings.Index(h, "]"); i >= 0 {
			inner := strings.TrimSpace(h[i+1:])
			if inner == "byte" || inner == "uint8" {
				return TypeInfo{Kind: "bytes"}
			}
			ti := parseTypeInfo(inner)
			return TypeInfo{Kind: "slice", Custom: ti.Custom}
		}
	}
	if strings.HasPrefix(h, "map[") {
		closeIdx := strings.Index(h, "]")
		if closeIdx > 0 {
			inner := strings.TrimSpace(h[closeIdx+1:])
			ti := parseTypeInfo(inner)
			custom := ti.Custom
			return TypeInfo{Kind: "map", Custom: custom}
		}
		return TypeInfo{Kind: "map"}
	}
	if h == "string" {
		return TypeInfo{Kind: "string"}
	}
	if h == "bool" {
		return TypeInfo{Kind: "bool"}
	}
	if h == "error" {
		return TypeInfo{Kind: "error"}
	}
	if h == "time.Time" || h == "time.Duration" {
		return TypeInfo{Kind: "time", Custom: strings.TrimPrefix(h, "time.")}
	}
	primInt := map[string]bool{"int": true, "int8": true, "int16": true, "int32": true, "int64": true, "rune": true, "uint": true, "uint8": true, "uint16": true, "uint32": true, "uint64": true, "uintptr": true, "byte": true, "float32": true, "float64": true, "complex64": true, "complex128": true}
	if primInt[h] {
		if strings.HasPrefix(h, "float") {
			return TypeInfo{Kind: "float"}
		}
		if strings.HasPrefix(h, "uint") || h == "byte" {
			return TypeInfo{Kind: "uint"}
		}
		return TypeInfo{Kind: "int"}
	}
	// Strip package selector and generic index.
	name := h
	if i := strings.LastIndex(name, "."); i >= 0 {
		name = name[i+1:]
	}
	if i := strings.Index(name, "["); i >= 0 {
		name = name[:i]
	}
	name = strings.TrimSpace(name)
	if validIdent(name) {
		lower := lowerCamel(name)
		if lower == "interface" || lower == "struct" {
			return TypeInfo{}
		}
		return TypeInfo{Kind: "custom", Custom: lower}
	}
	return TypeInfo{}
}

func inferExprHint(expr ast.Expr) string {
	if expr == nil {
		return ""
	}
	switch e := expr.(type) {
	case *ast.BasicLit:
		switch e.Kind {
		case token.STRING:
			return "string"
		case token.INT:
			return "int"
		case token.FLOAT:
			return "float64"
		case token.CHAR:
			return "rune"
		case token.IMAG:
			return "complex128"
		}
	case *ast.CompositeLit:
		if e.Type != nil {
			return exprString(e.Type)
		}
	case *ast.UnaryExpr:
		if e.Op == token.AND {
			if cl, ok := e.X.(*ast.CompositeLit); ok && cl.Type != nil {
				return exprString(cl.Type)
			}
		}
		return inferExprHint(e.X)
	case *ast.ParenExpr:
		return inferExprHint(e.X)
	case *ast.FuncLit:
		return "func("
	case *ast.TypeAssertExpr:
		if e.Type != nil {
			return exprString(e.Type)
		}
	case *ast.CallExpr:
		name := calleeName(e.Fun)
		if name == "" {
			return ""
		}
		last := name
		if i := strings.LastIndex(last, "."); i >= 0 {
			last = last[i+1:]
		}
		switch last {
		case "string":
			return "string"
		case "[]byte":
			return "[]byte"
		case "byte", "rune", "int", "int8", "int16", "int32", "int64", "uint", "uint8", "uint16", "uint32", "uint64", "float32", "float64", "bool", "error":
			return last
		}
		lower := strings.ToLower(last)
		switch {
		case strings.Contains(lower, "byte") || strings.Contains(lower, "marshal") || strings.Contains(lower, "bytes"):
			return "[]byte"
		case strings.Contains(lower, "string") || strings.Contains(lower, "format") || strings.Contains(lower, "sprintf") || strings.Contains(lower, "sprint") || strings.Contains(lower, "text") || strings.Contains(lower, "trim") || strings.Contains(lower, "join") || strings.Contains(lower, "lower") || strings.Contains(lower, "upper") || strings.Contains(lower, "base64") || strings.Contains(lower, "hex"):
			return "string"
		case strings.Contains(lower, "bool") || strings.HasPrefix(lower, "is") || strings.HasPrefix(lower, "has") || strings.HasPrefix(lower, "can") || strings.Contains(lower, "equal") || strings.Contains(lower, "contains") || strings.Contains(lower, "valid"):
			return "bool"
		case strings.Contains(lower, "count") || strings.Contains(lower, "len") || strings.Contains(lower, "int") || strings.Contains(lower, "index") || strings.Contains(lower, "size"):
			return "int"
		case strings.Contains(lower, "error") || strings.Contains(lower, "err"):
			return "error"
		case strings.Contains(lower, "now"):
			return "time.Time"
		case strings.Contains(lower, "new") || strings.Contains(lower, "make"):
			return "call:new:" + last
		}
		return "call:" + last
	case *ast.Ident:
		if e.Obj != nil {
			return ""
		}
		if e.Name == "nil" || e.Name == "true" || e.Name == "false" {
			return ""
		}
	case *ast.SelectorExpr:
		return exprString(e)
	}
	return ""
}

func rangeHints(expr ast.Expr) (string, string) {
	if expr == nil {
		return "", ""
	}
	switch e := expr.(type) {
	case *ast.CompositeLit:
		if e.Type != nil {
			ti := parseTypeInfo(exprString(e.Type))
			if ti.Kind == "map" {
				return "string", typeHintFromCustom(ti.Custom)
			}
			if ti.Kind == "slice" {
				return "int", typeHintFromCustom(ti.Custom)
			}
		}
		for _, elt := range e.Elts {
			if kv, ok := elt.(*ast.KeyValueExpr); ok {
				return inferExprHint(kv.Key), inferExprHint(kv.Value)
			}
		}
	case *ast.CallExpr:
		name := calleeName(e.Fun)
		lower := strings.ToLower(name)
		if strings.Contains(lower, "map") {
			return "string", ""
		}
	}
	h := inferExprHint(expr)
	if strings.HasPrefix(strings.TrimSpace(h), "map[") {
		ti := parseTypeInfo(h)
		return "string", typeHintFromCustom(ti.Custom)
	}
	if ti := parseTypeInfo(h); ti.Kind == "slice" {
		return "int", typeHintFromCustom(ti.Custom)
	}
	return "", ""
}

func typeHintFromCustom(custom string) string {
	if custom == "" {
		return ""
	}
	if custom == "string" || custom == "int" {
		return custom
	}
	return upperFirst(custom)
}

func calleeName(expr ast.Expr) string {
	switch e := expr.(type) {
	case *ast.Ident:
		return e.Name
	case *ast.SelectorExpr:
		if x, ok := e.X.(*ast.Ident); ok {
			return x.Name + "." + e.Sel.Name
		}
		return e.Sel.Name
	case *ast.IndexExpr:
		return calleeName(e.X)
	case *ast.IndexListExpr:
		return calleeName(e.X)
	}
	return ""
}

func exprString(e ast.Expr) string {
	if e == nil {
		return ""
	}
	switch x := e.(type) {
	case *ast.Ident:
		return x.Name
	case *ast.StarExpr:
		return "*" + exprString(x.X)
	case *ast.SelectorExpr:
		return exprString(x.X) + "." + x.Sel.Name
	case *ast.ArrayType:
		if x.Len == nil {
			return "[]" + exprString(x.Elt)
		}
		return "[...]" + exprString(x.Elt)
	case *ast.MapType:
		return "map[" + exprString(x.Key) + "]" + exprString(x.Value)
	case *ast.IndexExpr:
		return exprString(x.X) + "[" + exprString(x.Index) + "]"
	case *ast.IndexListExpr:
		parts := make([]string, 0, len(x.Indices))
		for _, ix := range x.Indices {
			parts = append(parts, exprString(ix))
		}
		return exprString(x.X) + "[" + strings.Join(parts, ",") + "]"
	case *ast.InterfaceType:
		return "interface{}"
	case *ast.FuncType:
		return "func("
	}
	return ""
}

func nodeString(f *FileRec, node ast.Node) string {
	if node == nil {
		return ""
	}
	var buf bytes.Buffer
	if err := format.Node(&buf, f.Fset, node); err != nil {
		return ""
	}
	s := buf.String()
	s = strings.ReplaceAll(s, "\n", " ")
	if len(s) > 160 {
		s = s[:160]
	}
	return s
}

func isCommaOkRHS(expr ast.Expr) bool {
	switch e := expr.(type) {
	case *ast.CallExpr, *ast.IndexExpr, *ast.TypeAssertExpr, *ast.UnaryExpr:
		if u, ok := e.(*ast.UnaryExpr); ok && u.Op != token.ARROW {
			return false
		}
		return true
	}
	return false
}

func suggestSemanticName(c *Candidate) (string, string) {
	if c.Kind == "typeparam" {
		switch c.Old {
		case "T":
			return "genericType", "generic type parameter T"
		case "K":
			return "keyType", "generic type parameter K"
		case "V":
			return "valueType", "generic type parameter V"
		}
		if len([]rune(c.Old)) == 1 {
			return "elementType", "generic type parameter " + c.Old
		}
	}
	old := c.Old
	base := old
	hadNumber := false
	rawBase := digitSuffixRe.ReplaceAllString(old, "")
	if rawBase != old {
		hadNumber = true
		base = rawBase
	}
	// Parse duration etc where digits are semantic.
	base = strings.TrimRight(base, "_")
	if base == "" {
		base = "value"
	}
	// Preserve protocol/wire constants with numeric suffix by appending a word
	// suffix instead of dropping the number.
	if hadNumber && protocolPrefixRe.MatchString(old) {
		cand := old + "Value"
		if !isFlaggedName(cand, c.Kind, false) {
			return cand, "protocol constant preserved with semantic suffix"
		}
	}
	// Receivers: derive from receiver type.
	if c.Kind == "receiver" {
		rt := receiverBaseType(c.TypeHint)
		name := lowerCamel(rt)
		if name == "" || len([]rune(name)) == 1 || vagueNames[name] || goKeywords[name] || goBuiltins[name] {
			name = "receiverInstance"
		}
		if name == "controller" || name == "server" || name == "service" || name == "handler" || name == "manager" || name == "client" || name == "writer" || name == "reader" || name == "parser" || name == "store" || name == "repository" {
			return name, "receiver type " + rt
		}
		return name, "receiver type " + rt
	}
	// If a numbered identifier already has a semantic stem, reuse that stem.
	if hadNumber && len([]rune(base)) > 1 && !vagueNames[base] && base != "err" && base != "ok" && !singleLetter(base) && validIdent(base) {
		// Ensure the base itself is not still trailing-numbered.
		if !isNumberedSynthetic(base) {
			return base, "dropped redundant numeric suffix from " + old
		}
	}
	return mapVagueSemantic(base, c), "semantic role mapping for " + old + " (" + c.Kind + ")"
}

func singleLetter(name string) bool {
	return len([]rune(name)) == 1
}

func mapVagueSemantic(base string, c *Candidate) string {
	ti := c.Type
	domain := domainToken(c.FuncName)
	fnTokens := lowerTokens(c.FuncName)
	hasToken := func(words ...string) bool {
		for _, w := range words {
			for _, tok := range fnTokens {
				if tok == w {
					return true
				}
			}
		}
		return false
	}
	// Single-letter mappings first, but prefer custom type names.
	if len([]rune(base)) == 1 {
		if ti.Kind == "custom" && ti.Custom != "" {
			switch base {
			case "v", "t", "c", "s", "d":
				return ti.Custom
			case "r":
				return ti.Custom + "Result"
			default:
				return ti.Custom
			}
		}
		switch base {
		case "x":
			return "coordinateX"
		case "y":
			return "coordinateY"
		case "z":
			return "coordinateZ"
		case "w":
			return "widthValue"
		case "h":
			return "heightValue"
		case "n":
			if hasToken("count", "len", "size", "num", "num") {
				return "countValue"
			}
			return "numberValue"
		case "m":
			if ti.Kind == "map" {
				return "valueMap"
			}
			return "managerValue"
		case "c":
			if ti.Kind == "bytes" {
				return "payloadBuffer"
			}
			return "currentValue"
		case "s":
			if ti.Kind == "string" {
				return "textValue"
			}
			return "sourceValue"
		case "r":
			if ti.Kind == "int" || ti.Kind == "uint" {
				return "resultCount"
			}
			return "resultValue"
		case "p":
			return "pointValue"
		case "v":
			return mapVagueSemantic("value", c)
		case "k":
			if ti.Kind == "string" {
				return "lookupKey"
			}
			return "lookupKey"
		case "d":
			return mapVagueSemantic("data", c)
		case "e":
			return "elementItem"
		case "f":
			return "flagValue"
		case "g":
			return "groupValue"
		case "l":
			if ti.Kind == "int" || ti.Kind == "uint" {
				return "lengthValue"
			}
			return "listValue"
		case "a":
			return "itemValue"
		case "b":
			if ti.Kind == "bytes" {
				return "byteBuffer"
			}
			return "bufferValue"
		case "o":
			return "outputValue"
		case "u":
			return "unitValue"
		case "q":
			return "queryValue"
		case "t":
			return mapVagueSemantic("value", c)
		case "j":
			return "itemIndex"
		default:
			return "valueItem"
		}
	}
	switch base {
	case "value", "val", "tmp", "temp", "obj":
		if ti.Kind == "custom" && ti.Custom != "" {
			if ti.Custom == "time" {
				return "timestampValue"
			}
			// Avoid obvious collision with function name.
			if ti.Custom != "string" && ti.Custom != "int" {
				return ti.Custom
			}
		}
		switch ti.Kind {
		case "string":
			if hasToken("name") {
				return withDomain(domain, "Name", "itemName")
			}
			if hasToken("id", "uuid") {
				if hasToken("uuid") {
					return withDomain(domain, "UUID", "recordUUID")
				}
				return withDomain(domain, "ID", "recordID")
			}
			if hasToken("key") {
				return withDomain(domain, "Key", "entryKey")
			}
			if hasToken("path") {
				return withDomain(domain, "Path", "filePathValue")
			}
			if hasToken("url") {
				return withDomain(domain, "URL", "endpointURL")
			}
			if hasToken("msg", "message") {
				return withDomain(domain, "Message", "messageText")
			}
			if hasToken("sql") {
				return withDomain(domain, "SQL", "queryText")
			}
			if hasToken("query") {
				return withDomain(domain, "Query", "queryText")
			}
			if hasToken("format") {
				return withDomain(domain, "Format", "formatText")
			}
			if base == "tmp" || base == "temp" {
				return "scratchText"
			}
			if base == "obj" {
				return "targetObject"
			}
			return "textValue"
		case "int", "uint", "float":
			if hasToken("count", "total", "num", "len", "size") {
				return withDomain(domain, "Count", "countValue")
			}
			if hasToken("limit", "max") {
				return "limitCount"
			}
			if hasToken("offset", "skip") {
				return "offsetCount"
			}
			if hasToken("port") {
				return "portNumber"
			}
			if hasToken("timeout", "interval", "delay", "duration") {
				return "durationValue"
			}
			if base == "tmp" || base == "temp" {
				return "scratchNumber"
			}
			if ti.Kind == "float" {
				return "numericValue"
			}
			return "numberValue"
		case "bool":
			if hasToken("ok", "valid", "validated") {
				return "resultFlag"
			}
			if hasToken("allow", "enabled", "enable") {
				return "enabledFlag"
			}
			if base == "tmp" || base == "temp" {
				return "scratchFlag"
			}
			return "booleanFlag"
		case "bytes":
			if hasToken("read", "recv", "receive") {
				return "readBuffer"
			}
			if hasToken("write", "send", "encode", "encrypt") {
				return "writeBuffer"
			}
			return "payloadBuffer"
		case "slice":
			if ti.Custom != "" {
				return ti.Custom + "List"
			}
			return withDomain(domain, "List", "valueList")
		case "map":
			if ti.Custom != "" {
				return ti.Custom + "Map"
			}
			return withDomain(domain, "Map", "lookupMap")
		case "error":
			if base == "tmp" || base == "temp" {
				return "temporaryError"
			}
			return withDomain(domain, "Error", "operationError")
		case "time":
			return "timestampValue"
		default:
			if base == "tmp" || base == "temp" {
				return "scratchValue"
			}
			if base == "obj" {
				if ti.Kind == "custom" && ti.Custom != "" {
					return ti.Custom
				}
				return "targetObject"
			}
			return withDomain(domain, "Value", "valueItem")
		}
	case "data":
		if ti.Kind == "bytes" {
			if hasToken("read", "recv") {
				return "readBuffer"
			}
			if hasToken("write", "send", "encode") {
				return "writeBuffer"
			}
			return "payloadBuffer"
		}
		if ti.Kind == "custom" && ti.Custom != "" {
			if ti.Custom != "string" && ti.Custom != "int" {
				return ti.Custom
			}
		}
		if ti.Kind == "map" {
			if ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
				return ti.Custom + "Map"
			}
			return withDomain(domain, "DataMap", "dataMap")
		}
		if ti.Kind == "slice" {
			if ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
				return ti.Custom + "List"
			}
			return withDomain(domain, "List", "responseList")
		}
		if ti.Kind == "string" {
			if hasToken("response", "resp") {
				return "responseText"
			}
			return "payloadText"
		}
		if hasToken("sql", "query") {
			return withDomain(domain, "Query", "queryData")
		}
		return withDomain(domain, "Data", "payloadData")
	case "id":
		if ti.Kind == "int" || ti.Kind == "uint" {
			if hasToken("device") {
				return "deviceID"
			}
			if hasToken("role") {
				return "roleID"
			}
			if hasToken("user") {
				return "userID"
			}
			return "recordID"
		}
		if hasToken("device", "dev") {
			return "deviceID"
		}
		if hasToken("project") {
			return "projectID"
		}
		if hasToken("user") {
			return "userID"
		}
		if hasToken("role") {
			return "roleID"
		}
		if hasToken("point") {
			return "pointID"
		}
		if hasToken("alarm") {
			return "alarmID"
		}
		if hasToken("history") {
			return "historyID"
		}
		if hasToken("report") {
			return "reportID"
		}
		if hasToken("template", "tpl") {
			return "templateID"
		}
		if hasToken("model") {
			return "modelID"
		}
		if hasToken("route", "action") {
			return "routeID"
		}
		if hasToken("script") {
			return "scriptID"
		}
		if hasToken("recipe") {
			return "recipeID"
		}
		if hasToken("project") {
			return "projectID"
		}
		if ti.Kind == "string" {
			return withDomain(domain, "ID", "recordID")
		}
		return "recordID"
	case "key":
		if hasToken("config") {
			return "configKey"
		}
		if hasToken("cache") {
			return "cacheKey"
		}
		if hasToken("map") {
			return "mapKey"
		}
		if hasToken("route", "route") {
			return "routeKey"
		}
		if c.Kind == "range" {
			return withDomain(domain, "Key", "entryKey")
		}
		return withDomain(domain, "Key", "lookupKey")
	case "name":
		return withDomain(domain, "Name", "itemName")
	case "item":
		if hasToken("point") {
			return "pointItem"
		}
		if hasToken("schedule") {
			return "scheduleItem"
		}
		if c.Kind == "range" {
			return withDomain(domain, "Item", "currentItem")
		}
		return withDomain(domain, "Item", "currentItem")
	case "items":
		if ti.Kind == "slice" && ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
			return ti.Custom + "List"
		}
		return withDomain(domain, "List", "itemList")
	case "list":
		if ti.Kind == "slice" && ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
			return ti.Custom + "List"
		}
		return withDomain(domain, "List", "resultList")
	case "row":
		if hasToken("alarm") {
			return "alarmRow"
		}
		if hasToken("history") {
			return "historyRow"
		}
		if c.Kind == "range" {
			return withDomain(domain, "Row", "databaseRow")
		}
		return withDomain(domain, "Row", "databaseRow")
	case "rows":
		if hasToken("history") {
			return "historyRows"
		}
		if hasToken("alarm") {
			return "alarmRows"
		}
		return withDomain(domain, "Rows", "queryRows")
	case "record":
		return withDomain(domain, "Record", "dataRecord")
	case "records":
		if hasToken("alarm") {
			return "alarmRecords"
		}
		return withDomain(domain, "Records", "dataRecords")
	case "buf":
		if hasToken("read", "recv") {
			return "readBuffer"
		}
		if hasToken("write", "send", "encode") {
			return "writeBuffer"
		}
		return "payloadBuffer"
	case "msg":
		if ti.Kind == "string" {
			if hasToken("alarm") {
				return "alarmMessage"
			}
			if hasToken("log") {
				return "logMessage"
			}
			if hasToken("error", "fail", "warn") {
				return "errorMessage"
			}
			return withDomain(domain, "Message", "messageText")
		}
		return withDomain(domain, "Message", "alarmMessage")
	case "res", "result":
		if ti.Kind == "custom" && ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
			return ti.Custom + "Result"
		}
		if hasToken("parse") {
			return "parseResult"
		}
		if hasToken("query", "list", "get", "load", "find") {
			return "queryResult"
		}
		if hasToken("http", "request") {
			return "httpResponse"
		}
		return withDomain(domain, "Result", "operationResult")
	case "info":
		if ti.Kind == "custom" && ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
			return ti.Custom
		}
		return withDomain(domain, "Info", "statusInfo")
	case "params":
		if hasToken("query") {
			return "queryParams"
		}
		if hasToken("request", "req") {
			return "requestParams"
		}
		return withDomain(domain, "Params", "requestParams")
	case "state":
		return withDomain(domain, "State", "currentState")
	case "flag":
		if ti.Kind == "bool" || ti.Kind == "" {
			return withDomain(domain, "Flag", "booleanFlag")
		}
		return withDomain(domain, "Flag", "statusFlag")
	case "idx", "index":
		if hasToken("row", "rows") {
			return "rowIndex"
		}
		if hasToken("col", "column") {
			return "columnIndex"
		}
		return withDomain(domain, "Index", "itemIndex")
	case "fn", "cb":
		if hasToken("walk", "visit") {
			return "visitFunc"
		}
		if hasToken("transform", "convert", "map") {
			return "transformFunc"
		}
		return withDomain(domain, "Handler", "callbackFunc")
	case "arr":
		if ti.Kind == "slice" && ti.Custom != "" && ti.Custom != "string" && ti.Custom != "int" {
			return ti.Custom + "List"
		}
		return "valueList"
	case "str":
		return "textValue"
	case "num":
		return "numberValue"
	case "ok":
		if hasToken("parse") {
			return "parseSucceeded"
		}
		if hasToken("validate", "valid") {
			return "validationSucceeded"
		}
		return "operationSucceeded"
	case "err":
		return withDomain(domain, "Error", "operationError")
	default:
		// Semantic stem from numbered identifier: if it ends with a digit after
		// stripping, add a suffix so it never remains trailing-numbered.
		if digitSuffixRe.MatchString(base) {
			return base + "Value"
		}
		if base == "" || singleLetter(base) || vagueNames[base] || !validIdent(base) {
			return withDomain(domain, "Value", "valueItem")
		}
		return base
	}
}

func withDomain(domain, suffix, fallback string) string {
	if domain != "" && validIdent(domain+suffix) && !vagueNames[lowerFirstChar(domain+suffix)] {
		return domain + suffix
	}
	return fallback
}

func domainToken(funcName string) string {
	tokens := lowerTokens(funcName)
	// Prefer the last non-stop token; for receiver.method, method tokens are last.
	for i := len(tokens) - 1; i >= 0; i-- {
		tok := tokens[i]
		if stopTokens[tok] || tok == "" || len(tok) < 2 {
			continue
		}
		if isGenericTypeToken(tok) {
			continue
		}
		return tok
	}
	return ""
}

func lowerTokens(s string) []string {
	var out []string
	var cur []rune
	flush := func() {
		if len(cur) > 0 {
			out = append(out, strings.ToLower(string(cur)))
			cur = nil
		}
	}
	runes := []rune(s)
	for i, r := range runes {
		if !unicode.IsLetter(r) && !unicode.IsDigit(r) {
			flush()
			continue
		}
		if unicode.IsUpper(r) && i > 0 && len(cur) > 0 {
			prev := runes[i-1]
			nextLower := i+1 < len(runes) && unicode.IsLower(runes[i+1])
			if unicode.IsLower(prev) || (unicode.IsUpper(prev) && nextLower) || unicode.IsDigit(prev) {
				flush()
			}
		}
		cur = append(cur, r)
	}
	flush()
	// Split digit runs from letters so protocol/date suffixes don't become domain words.
	var final []string
	for _, tok := range out {
		var b strings.Builder
		lastDigit := false
		for idx, r := range []rune(tok) {
			d := unicode.IsDigit(r)
			if idx > 0 && d != lastDigit {
				if b.Len() > 0 {
					final = append(final, b.String())
					b.Reset()
				}
			}
			b.WriteRune(r)
			lastDigit = d
		}
		if b.Len() > 0 {
			final = append(final, b.String())
		}
	}
	return final
}

func isGenericTypeToken(tok string) bool {
	switch tok {
	case "string", "int", "uint", "bool", "byte", "rune", "error", "any", "float", "interface", "struct":
		return true
	}
	return false
}

func makeUnique(base string, used map[string]bool) string {
	base = sanitize(base)
	if base == "" {
		base = "semanticValue"
	}
	try := func(s string) (string, bool) {
		s = sanitize(s)
		if s == "" || used[s] || goKeywords[s] || goBuiltins[s] || vagueNames[s] || !validIdent(s) || digitSuffixRe.MatchString(s) {
			return "", false
		}
		return s, true
	}
	if s, ok := try(base); ok {
		used[s] = true
		return s
	}
	prefixes := []string{"current", "previous", "next", "selected", "parsed", "resolved", "candidate", "backup", "secondary", "initial", "primary", "target", "active", "pending", "cached", "computed", "staged", "fallback", "first", "second", "latest", "named"}
	suffixes := []string{"Value", "Item", "Result", "Data", "Entry", "Record", "Candidate", "Copy", "Snapshot", "Input", "Output", "Detail", "State", "Flag", "Context", "Source", "Target"}
	for _, p := range prefixes {
		if s, ok := try(p + upperFirst(base)); ok {
			used[s] = true
			return s
		}
	}
	for _, sfx := range suffixes {
		if s, ok := try(base + sfx); ok {
			used[s] = true
			return s
		}
	}
	for _, p := range prefixes {
		for _, sfx := range suffixes {
			if s, ok := try(p + upperFirst(base) + sfx); ok {
				used[s] = true
				return s
			}
		}
	}
	// Deterministic fallback with semantic words (never trailing digits).
	for _, w := range []string{"additional", "auxiliary", "secondary", "tertiary", "targeted", "normalized", "sanitized", "validated", "transformed"} {
		for _, sfx := range suffixes {
			if s, ok := try(w + upperFirst(base) + sfx); ok {
				used[s] = true
				return s
			}
		}
	}
	return base + "Named"
}

func sanitize(s string) string {
	s = nonWordRe.ReplaceAllString(s, "")
	if s == "" {
		return ""
	}
	// Keep lowerCamel for unexported declarations.
	r := []rune(s)
	r[0] = unicode.ToLower(r[0])
	return string(r)
}

func validIdent(s string) bool {
	if s == "" {
		return false
	}
	for i, r := range []rune(s) {
		if i == 0 {
			if !unicode.IsLetter(r) && r != '_' {
				return false
			}
		} else if !unicode.IsLetter(r) && !unicode.IsDigit(r) && r != '_' {
			return false
		}
	}
	return true
}

func lowerCamel(s string) string {
	if s == "" {
		return ""
	}
	r := []rune(s)
	// Normalize common initialisms: HTTPClient -> httpClient, ID -> id.
	upperRun := 0
	for upperRun < len(r) && unicode.IsUpper(r[upperRun]) {
		upperRun++
	}
	if upperRun > 1 {
		last := upperRun - 1
		if upperRun < len(r) && unicode.IsLower(r[upperRun]) {
			// lower all but last leading uppercase (HTTPClient -> httpClient)
			for i := 0; i < last; i++ {
				r[i] = unicode.ToLower(r[i])
			}
		} else {
			for i := 0; i < upperRun; i++ {
				r[i] = unicode.ToLower(r[i])
			}
		}
		return string(r)
	}
	r[0] = unicode.ToLower(r[0])
	return string(r)
}

func lowerFirstChar(s string) string {
	if s == "" {
		return s
	}
	r := []rune(s)
	r[0] = unicode.ToLower(r[0])
	return string(r)
}

func upperFirst(s string) string {
	if s == "" {
		return s
	}
	r := []rune(s)
	r[0] = unicode.ToUpper(r[0])
	return string(r)
}

func buildLedgerAndEdits(plan *RenamePlan) {
	for _, f := range plan.Files {
		// Mark local candidates flagged.
		for _, scope := range f.Scopes {
			for _, c := range scope.Candidates {
				if c.New != "" && !isFlaggedCandidate(c) {
					// assignLocalNames only assigned to flagged candidates, except package stage;
					// keep as is.
				}
			}
		}
		// Build object rename map: every candidate with New set.
		objRename := map[*ast.Object]*Candidate{}
		for _, scope := range f.Scopes {
			for _, c := range scope.Candidates {
				if c.New != "" && c.New != c.Old {
					objRename[c.Obj] = c
				}
			}
		}
		ps := plan.PkgScopes[f.Dir]
		if ps != nil {
			for _, c := range ps.Candidates {
				if c.New != "" && c.New != c.Old {
					objRename[c.Obj] = c
				}
			}
		}
		if len(objRename) == 0 && (ps == nil || (len(ps.CandByName) == 0 && len(ps.Fields) == 0)) {
			continue
		}
		// For cross-file package-level references, build name map for this package.
		pkgNameMap := map[string]string{}
		fieldNameMap := map[string]*Candidate{}
		if ps != nil {
			for _, c := range ps.Candidates {
				if c.New != "" && c.New != c.Old {
					pkgNameMap[c.Old] = c.New
				}
			}
			for _, c := range ps.Fields {
				if c.New != "" && c.New != c.Old {
					fieldNameMap[c.Old] = c
				}
			}
		}
		type edit struct {
			start, end int
			newText    string
			c          *Candidate
		}
		var edits []edit
		tf := f.Fset.File(f.AST.Pos())
		if tf == nil {
			continue
		}
		seenPos := map[int]bool{}
		ast.Inspect(f.AST, func(n ast.Node) bool {
			id, ok := n.(*ast.Ident)
			if !ok || id.Name == "_" {
				return true
			}
			var c *Candidate
			if fc := fieldCandidateForIdent(f, id, fieldNameMap); fc != nil {
				c = fc
			} else if id.Obj != nil {
				c = objRename[id.Obj]
			} else if len(pkgNameMap) > 0 {
				if newName, ok := pkgNameMap[id.Name]; ok {
					if !isSelectorOrFieldContext(f, id) {
						// do not rename type names in package selectors / struct tags
						c = ps.CandByName[id.Name]
						if c == nil || c.New != newName {
							// create ephemeral candidate marker via entry below
							c = &Candidate{Old: id.Name, New: newName, Kind: "packageref"}
						}
					}
				}
			}
			if c == nil || c.New == "" || c.New == id.Name {
				return true
			}
			if !isRenamableIdentContext(f, id, c) {
				return true
			}
			pos := tf.Offset(id.Pos())
			end := tf.Offset(id.End())
			if pos < 0 || end < pos || end > len(f.Src) || seenPos[pos] {
				return true
			}
			seenPos[pos] = true
			edits = append(edits, edit{start: pos, end: end, newText: c.New, c: c})
			return true
		})
		if len(edits) == 0 {
			continue
		}
		sort.Slice(edits, func(i, j int) bool { return edits[i].start > edits[j].start })
		out := append([]byte(nil), f.Src...)
		for _, ed := range edits {
			out = append(out[:ed.start], append([]byte(ed.newText), out[ed.end:]...)...)
		}
		formatted, err := format.Source(out)
		if err != nil {
			fmt.Fprintf(os.Stderr, "[semantic-rename] format failed for %s: %v (keeping rewritten source)\n", f.Rel, err)
			formatted = out
		}
		if string(formatted) != string(f.Src) {
			plan.FileNewText[f.Abs] = string(formatted)
			plan.Ledger.Summary.FilesChanged++
		}
		// Ledger entries for each candidate that actually has references in this file.
		seenEntry := map[string]bool{}
		_ = seenEntry
	}
	// Build ledger entries from all candidates (local + package), including ones
	// that may only be referenced in another file.
	for _, f := range plan.Files {
		for _, scope := range f.Scopes {
			for _, c := range scope.Candidates {
				if c.New == "" || c.New == c.Old {
					continue
				}
				plan.addEntry(f.Rel, c)
			}
		}
	}
	pkgLedgerSeen := map[string]bool{}
	for _, f := range plan.Files {
		ps := plan.PkgScopes[f.Dir]
		if ps == nil || pkgLedgerSeen[f.Dir] {
			continue
		}
		pkgLedgerSeen[f.Dir] = true
		for _, c := range ps.Candidates {
			if c.New == "" || c.New == c.Old {
				continue
			}
			declFile := c.DeclFile
			if declFile == "" {
				declFile = f.Rel
			}
			plan.addEntry(declFile, c)
		}
		for _, c := range ps.Fields {
			if c.New == "" || c.New == c.Old {
				continue
			}
			declFile := c.DeclFile
			if declFile == "" {
				declFile = f.Rel
			}
			plan.addEntry(declFile, c)
		}
	}
	plan.Ledger.Summary.RenamedTotal = len(plan.Ledger.Entries)
	for _, e := range plan.Ledger.Entries {
		plan.Ledger.Summary.ByKind[e.Kind]++
	}
}

func (p *RenamePlan) addEntry(file string, c *Candidate) {
	p.Ledger.Entries = append(p.Ledger.Entries, LedgerEntry{
		File:          file,
		Old:           c.Old,
		New:           c.New,
		Kind:          c.Kind,
		Scope:         c.FuncName,
		Line:          c.Line,
		SemanticBasis: c.Basis,
	})
}

func isRenamableIdentContext(f *FileRec, id *ast.Ident, c *Candidate) bool {
	parent := f.Parent[id]
	if parent == nil {
		return true
	}
	switch p := parent.(type) {
	case *ast.SelectorExpr:
		if p.Sel == id {
			return c.Kind == "field"
		}
	case *ast.KeyValueExpr:
		// Struct literal field keys look like identifiers but must keep the
		// struct field name even when a local variable shares the name. Map and
		// slice composite keys are expressions and must follow variable renames.
		if p.Key == id {
			if c.Kind == "field" {
				return !isMapLikeLiteralKey(f, p)
			}
			return isMapLikeLiteralKey(f, p)
		}
	case *ast.Field:
		if c.Kind == "field" {
			return true
		}
		switch c.Kind {
		case "param", "result", "receiver", "typeparam":
			return true
		default:
			return false
		}
	}
	return true
}

func fieldCandidateForIdent(f *FileRec, id *ast.Ident, fields map[string]*Candidate) *Candidate {
	if len(fields) == 0 {
		return nil
	}
	c := fields[id.Name]
	if c == nil {
		return nil
	}
	parent := f.Parent[id]
	switch p := parent.(type) {
	case *ast.SelectorExpr:
		if p.Sel == id {
			return c
		}
	case *ast.KeyValueExpr:
		if p.Key == id && !isMapLikeLiteralKey(f, p) {
			return c
		}
	case *ast.Field:
		for _, name := range p.Names {
			if name == id {
				fl, ok := f.Parent[p].(*ast.FieldList)
				if !ok {
					return nil
				}
				if _, ok := f.Parent[fl].(*ast.StructType); ok {
					return c
				}
				return nil
			}
		}
	}
	return nil
}

func isMapLikeLiteralKey(f *FileRec, kv *ast.KeyValueExpr) bool {
	cl, ok := f.Parent[kv].(*ast.CompositeLit)
	if !ok || cl.Type == nil {
		return false
	}
	switch t := cl.Type.(type) {
	case *ast.MapType, *ast.ArrayType:
		return true
	case *ast.Ident:
		if t.Obj != nil {
			if ts, ok := t.Obj.Decl.(*ast.TypeSpec); ok {
				switch ts.Type.(type) {
				case *ast.MapType:
					return true
				case *ast.StructType:
					return false
				}
			}
		}
	}
	return false
}

func isSelectorOrFieldContext(f *FileRec, id *ast.Ident) bool {
	parent := f.Parent[id]
	if parent == nil {
		return false
	}
	switch p := parent.(type) {
	case *ast.SelectorExpr:
		if p.Sel == id {
			return true
		}
	case *ast.KeyValueExpr:
		if p.Key == id {
			return true
		}
	case *ast.Field:
		// struct field ident / embedded field name
		return true
	}
	return false
}
