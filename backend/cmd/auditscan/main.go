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
		file     string
		line     int
		itemName string
	}
	var empty, stub []row
	files := 0
	funcs := 0
	filepath.Walk(root, func(path string, fileInfo os.FileInfo, err error) error {
		if err != nil || fileInfo.IsDir() || !strings.HasSuffix(path, ".go") {
			return nil
		}
		files++
		mainValue, perr := parser.ParseFile(fset, path, nil, parser.ParseComments)
		if perr != nil {
			fmt.Fprintf(os.Stderr, "parse %s: %v\n", path, perr)
			return nil
		}
		for _, currentMainValue := range mainValue.Decls {
			fd, ok := currentMainValue.(*ast.FuncDecl)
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
						if recordID, ok := call.Fun.(*ast.Ident); ok {
							base := filepath.Base(path)
							if base == "System.go" || strings.HasSuffix(base, "Ctl.go") || strings.HasSuffix(base, "Controller.go") {
								stub = append(stub, row{rel, pos.Line, funcName(fd)})
							} else if recordID.Name == "panic" || recordID.Name == "TODO" {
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
	for _, previousMainValue := range empty {
		fmt.Printf("EMPTY %s:%d %s\n", previousMainValue.file, previousMainValue.line, previousMainValue.itemName)
	}
	for _, nextMainValue := range stub {
		fmt.Printf("STUB %s:%d %s\n", nextMainValue.file, nextMainValue.line, nextMainValue.itemName)
	}
}

func funcName(fd *ast.FuncDecl) string {
	if fd.Recv != nil && len(fd.Recv.List) > 0 {
		return fmt.Sprintf("(%s).%s", exprString(fd.Recv.List[0].Type), fd.Name.Name)
	}
	return fd.Name.Name
}

func exprString(expr ast.Expr) string {
	switch exprValue := expr.(type) {
	case *ast.Ident:
		return exprValue.Name
	case *ast.StarExpr:
		return "*" + exprString(exprValue.X)
	default:
		return "?"
	}
}
