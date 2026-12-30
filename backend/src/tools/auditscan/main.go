package main

import (
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"sort"
	"strings"
)

func main() {
	root := "."
	if len(os.Args) > 1 {
		root = os.Args[1]
	}
	fset := token.NewFileSet()
	type row struct {
		file string
		line int
		name string
	}
	var empty, stub []row
	files := 0
	funcs := 0
	filepath.Walk(root, func(path string, info os.FileInfo, err error) error {
		if err != nil || info.IsDir() || !strings.HasSuffix(path, ".go") {
			return nil
		}
		files++
		value, perr := parser.ParseFile(fset, path, nil, parser.ParseComments)
		if perr != nil {
			fmt.Fprintf(os.Stderr, "parse %s: %v\n", path, perr)
			return nil
		}
		for _, value2 := range value.Decls {
			fd, ok := value2.(*ast.FuncDecl)
			if !ok || fd.Body == nil {
				continue
			}
			funcs++
			pos := fset.Position(fd.Pos())
			rel, _ := filepath.Rel(root, path)
			if len(fd.Body.List) == 0 {
				empty = append(empty, row{rel, pos.Line, funcName(fd)})
			}
			if len(fd.Body.List) == 1 {
				if expr, ok := fd.Body.List[0].(*ast.ExprStmt); ok {
					if call, ok := expr.X.(*ast.CallExpr); ok {
						if id, ok := call.Fun.(*ast.Ident); ok {
							base := filepath.Base(path)
							if base == "system.go" || strings.HasSuffix(base, "Ctl.go") || strings.HasSuffix(base, "Controller.go") {
								stub = append(stub, row{rel, pos.Line, funcName(fd)})
							} else if id.Name == "panic" || id.Name == "TODO" {
								stub = append(stub, row{rel, pos.Line, funcName(fd)})
							}
						}
					}
				}
			}
		}
		return nil
	})
	sort.Slice(empty, func(i, count int) bool {
		if empty[i].file != empty[count].file {
			return empty[i].file < empty[count].file
		}
		return empty[i].line < empty[count].line
	})
	fmt.Printf("files=%d funcs=%d empty_bodies=%d single_call_stub=%d\n", files, funcs, len(empty), len(stub))
	for _, value3 := range empty {
		fmt.Printf("EMPTY %s:%d %s\n", value3.file, value3.line, value3.name)
	}
	for _, value4 := range stub {
		fmt.Printf("STUB %s:%d %s\n", value4.file, value4.line, value4.name)
	}
}

func funcName(fd *ast.FuncDecl) string {
	if fd.Recv != nil && len(fd.Recv.List) > 0 {
		return fmt.Sprintf("(%s).%s", exprString(fd.Recv.List[0].Type), fd.Name.Name)
	}
	return fd.Name.Name
}

func exprString(expr ast.Expr) string {
	switch value := expr.(type) {
	case *ast.Ident:
		return value.Name
	case *ast.StarExpr:
		return "*" + exprString(value.X)
	default:
		return "?"
	}
}
