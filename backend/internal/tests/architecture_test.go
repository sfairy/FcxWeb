package tests

import (
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"testing"
)

const (
	backendModulePath = "fcxweb/backend"
	modelsImportPath  = backendModulePath + "/internal/models"
)

// forbiddenGormMethods 直接 GORM 查询/写入方法名。
// 说明：不包含 Exec/Create 等通用方法名，避免误伤 os.Create/zip.Create 等标准库调用；
// GORM 包导入与 *gorm.DB 调用已由 import 检查禁止。
var forbiddenGormMethods = map[string]bool{
	"Where":         true,
	"Find":          true,
	"First":         true,
	"Last":          true,
	"Take":          true,
	"Save":          true,
	"Delete":        true,
	"Update":        true,
	"Updates":       true,
	"Raw":           true,
	"Table":         true,
	"Model":         true,
	"Joins":         true,
	"Preload":       true,
	"Transaction":   true,
	"Begin":         true,
	"Commit":        true,
	"Rollback":      true,
	"AutoMigrate":   true,
	"FirstOrCreate": true,
	"FirstOrInit":   true,
	"FindInBatches": true,
	"Association":   true,
	"Clauses":       true,
	"Pluck":         true,
	"Scan":          true,
}

// TestControllerLayerArchitecture 强制 controller 层保持 HTTP 适配器边界：
//   - 非测试 controller 文件不得导入 gorm / database/sql；
//   - 不得直接调用 GORM 查询/写入方法或 models.EnsureDB；
//   - 可以引用 models 结构体类型/常量/DTO 字面量，但不得调用 models 包函数或读取包级变量；
//   - models / repository / service / utils 不得反向导入 controllers；
//   - repository 不得导入 service/controllers，service 不得导入 controllers。
func TestControllerLayerArchitecture(t *testing.T) {
	root, err := filepath.Abs("../..")
	if err != nil {
		t.Fatal(err)
	}
	modelTypes, modelConsts := collectModelDeclarations(t, root)
	controllerDir := filepath.Join(root, "internal", "controllers")
	entries, err := os.ReadDir(controllerDir)
	if err != nil {
		t.Fatal(err)
	}
	fset := token.NewFileSet()
	var violations []string
	for _, entry := range entries {
		name := entry.Name()
		if entry.IsDir() || !strings.HasSuffix(name, ".go") || strings.HasSuffix(name, "_test.go") {
			continue
		}
		path := filepath.Join(controllerDir, name)
		file, parseErr := parser.ParseFile(fset, path, nil, 0)
		if parseErr != nil {
			t.Fatalf("parse %s: %v", name, parseErr)
		}
		violations = append(violations, inspectControllerFile(fset, name, file, modelTypes, modelConsts)...)
	}
	// 依赖方向校验。
	for _, packageName := range []string{"models", "repository", "service", "utils"} {
		violations = append(violations, checkForbiddenImports(t, root, packageName, map[string]bool{
			backendModulePath + "/internal/controllers": true,
		})...)
	}
	violations = append(violations, checkForbiddenImports(t, root, "repository", map[string]bool{
		backendModulePath + "/internal/service": true,
	})...)
	sort.Strings(violations)
	for _, violation := range violations {
		t.Errorf("architecture violation: %s", violation)
	}
}

// collectModelDeclarations 收集 models 包声明的类型与常量名，控制器仅允许引用这些标识符。
func collectModelDeclarations(t *testing.T, root string) (map[string]bool, map[string]bool) {
	t.Helper()
	types := map[string]bool{}
	consts := map[string]bool{}
	dir := filepath.Join(root, "internal", "models")
	entries, err := os.ReadDir(dir)
	if err != nil {
		t.Fatal(err)
	}
	fset := token.NewFileSet()
	for _, entry := range entries {
		name := entry.Name()
		if entry.IsDir() || !strings.HasSuffix(name, ".go") || strings.HasSuffix(name, "_test.go") {
			continue
		}
		file, parseErr := parser.ParseFile(fset, filepath.Join(dir, name), nil, 0)
		if parseErr != nil {
			t.Fatalf("parse models/%s: %v", name, parseErr)
		}
		for _, decl := range file.Decls {
			genDecl, ok := decl.(*ast.GenDecl)
			if !ok {
				continue
			}
			for _, spec := range genDecl.Specs {
				switch typed := spec.(type) {
				case *ast.TypeSpec:
					types[typed.Name.Name] = true
				case *ast.ValueSpec:
					if genDecl.Tok == token.CONST {
						for _, ident := range typed.Names {
							consts[ident.Name] = true
						}
					}
				}
			}
		}
	}
	return types, consts
}

func inspectControllerFile(fset *token.FileSet, fileName string, file *ast.File, modelTypes, modelConsts map[string]bool) []string {
	var violations []string
	gormAliases := map[string]bool{}
	modelsAliases := map[string]bool{}
	record := func(node ast.Node, message string) {
		position := fset.Position(node.Pos())
		violations = append(violations, fileName+":"+strconv.Itoa(position.Line)+" "+message)
	}
	for _, imp := range file.Imports {
		importPath, err := strconv.Unquote(imp.Path.Value)
		if err != nil {
			continue
		}
		if strings.Contains(importPath, "gorm") || importPath == "database/sql" {
			record(imp, "forbidden data-access import "+importPath)
		}
		alias := ""
		if imp.Name != nil {
			alias = imp.Name.Name
		}
		if importPath == modelsImportPath {
			if alias == "" {
				alias = "models"
			}
			modelsAliases[alias] = true
		}
		if strings.Contains(importPath, "gorm") || importPath == "database/sql" {
			if alias == "" {
				parts := strings.Split(importPath, "/")
				alias = parts[len(parts)-1]
			}
			gormAliases[alias] = true
		}
	}
	ast.Inspect(file, func(node ast.Node) bool {
		callExpr, ok := node.(*ast.CallExpr)
		if !ok {
			return true
		}
		selector, ok := callExpr.Fun.(*ast.SelectorExpr)
		if !ok {
			if ident, ok := callExpr.Fun.(*ast.Ident); ok && ident.Name == "EnsureDB" {
				record(callExpr, "forbidden direct DB bootstrap EnsureDB()")
			}
			return true
		}
		if receiver, ok := selector.X.(*ast.Ident); ok {
			if gormAliases[receiver.Name] {
				record(callExpr, "forbidden gorm call "+receiver.Name+"."+selector.Sel.Name)
			}
			if modelsAliases[receiver.Name] {
				name := selector.Sel.Name
				if !modelTypes[name] && !modelConsts[name] {
					record(callExpr, "forbidden models call "+receiver.Name+"."+name)
				}
			}
		}
		if selector.Sel.Name == "EnsureDB" {
			record(callExpr, "forbidden direct DB bootstrap EnsureDB()")
		}
		if forbiddenGormMethods[selector.Sel.Name] {
			record(callExpr, "forbidden GORM-style method call ."+selector.Sel.Name+"()")
		}
		return true
	})
	// 禁止把 models 包函数/变量当值引用（类型与常量除外）。
	ast.Inspect(file, func(node ast.Node) bool {
		selector, ok := node.(*ast.SelectorExpr)
		if !ok {
			return true
		}
		receiver, ok := selector.X.(*ast.Ident)
		if !ok || !modelsAliases[receiver.Name] {
			return true
		}
		name := selector.Sel.Name
		if !modelTypes[name] && !modelConsts[name] {
			record(selector, "forbidden models symbol reference "+receiver.Name+"."+name)
		}
		return true
	})
	return violations
}

// checkForbiddenImports 检查指定包的非测试 Go 文件是否非法导入了禁止依赖。
func checkForbiddenImports(t *testing.T, root, packageName string, forbidden map[string]bool) []string {
	t.Helper()
	dir := filepath.Join(root, "internal", packageName)
	entries, err := os.ReadDir(dir)
	if err != nil {
		t.Fatal(err)
	}
	fset := token.NewFileSet()
	var violations []string
	for _, entry := range entries {
		name := entry.Name()
		if entry.IsDir() || !strings.HasSuffix(name, ".go") || strings.HasSuffix(name, "_test.go") {
			continue
		}
		file, parseErr := parser.ParseFile(fset, filepath.Join(dir, name), nil, parser.ImportsOnly)
		if parseErr != nil {
			t.Fatalf("parse %s/%s: %v", packageName, name, parseErr)
		}
		for _, imp := range file.Imports {
			importPath, err := strconv.Unquote(imp.Path.Value)
			if err != nil {
				continue
			}
			if forbidden[importPath] {
				violations = append(violations, packageName+"/"+name+" imports forbidden package "+importPath)
			}
		}
	}
	return violations
}
