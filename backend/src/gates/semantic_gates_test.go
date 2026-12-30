package gates

import (
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// TestBackendSemanticNamingGate enforces the semantic naming baseline:
//   - no dotted Go filenames (e.g. bacnet.BacnetGatherStart.go);
//   - no restored_/compat_ legacy filenames (including crud_gen/missing_actions);
//   - no single-letter local variable / parameter names except the conventional
//     loop index "i" and testing.T/testing.B parameters "t"/"b".
func TestBackendSemanticNamingGate(t *testing.T) {
	srcRoot, err := filepath.Abs("..")
	if err != nil {
		t.Fatal(err)
	}
	var goFiles []string
	err = filepath.Walk(srcRoot, func(path string, info os.FileInfo, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if info.IsDir() {
			if info.Name() == "vendor" || info.Name() == ".git" || info.Name() == "gates" {
				if path != filepath.Join(srcRoot, "gates") {
					return filepath.SkipDir
				}
			}
			return nil
		}
		if strings.HasSuffix(path, ".go") {
			goFiles = append(goFiles, path)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
	if len(goFiles) < 300 {
		t.Fatalf("unexpectedly few Go files scanned: %d", len(goFiles))
	}

	var filenameViolations []string
	var variableViolations []string
	for _, filePath := range goFiles {
		rel, err := filepath.Rel(srcRoot, filePath)
		if err != nil {
			t.Fatal(err)
		}
		rel = filepath.ToSlash(rel)
		base := filepath.Base(filePath)
		if strings.Count(base, ".") != 1 || strings.Contains(base, "..") {
			filenameViolations = append(filenameViolations, rel)
		}
		lowerBase := strings.ToLower(base)
		if strings.HasPrefix(lowerBase, "restored_") || strings.HasPrefix(lowerBase, "compat_") ||
			base == "crud_gen.go" || base == "missing_actions.go" {
			filenameViolations = append(filenameViolations, rel)
		}

		fset := token.NewFileSet()
		file, parseErr := parser.ParseFile(fset, filePath, nil, parser.ParseComments)
		if parseErr != nil {
			t.Fatalf("parse %s: %v", rel, parseErr)
		}
		// Mark function parameter/result/receiver fields (these are the only
		// *ast.Field objects that represent local variables).
		allowedFields := map[*ast.Field]bool{}
		markList := func(list *ast.FieldList) {
			if list == nil {
				return
			}
			for _, field := range list.List {
				allowedFields[field] = true
			}
		}
		// Collect function body scopes for local declaration containment checks.
		var funcRanges [][2]token.Pos
		ast.Inspect(file, func(node ast.Node) bool {
			switch fn := node.(type) {
			case *ast.FuncDecl:
				markList(fn.Recv)
				markList(fn.Type.Params)
				markList(fn.Type.Results)
				funcRanges = append(funcRanges, [2]token.Pos{fn.Type.Pos(), fn.End()})
			case *ast.FuncLit:
				markList(fn.Type.Params)
				markList(fn.Type.Results)
				funcRanges = append(funcRanges, [2]token.Pos{fn.Type.Pos(), fn.End()})
			}
			return true
		})
		insideFunc := func(pos token.Pos) bool {
			for _, rng := range funcRanges {
				if pos >= rng[0] && pos <= rng[1] {
					return true
				}
			}
			return false
		}
		testingParam := func(field *ast.Field) bool {
			expr := field.Type
			if star, ok := expr.(*ast.StarExpr); ok {
				expr = star.X
			}
			sel, ok := expr.(*ast.SelectorExpr)
			if !ok {
				return false
			}
			pkg, ok := sel.X.(*ast.Ident)
			if !ok || pkg.Name != "testing" {
				return false
			}
			return sel.Sel.Name == "T" || sel.Sel.Name == "B"
		}

		seen := map[*ast.Object]bool{}
		ast.Inspect(file, func(node ast.Node) bool {
			ident, ok := node.(*ast.Ident)
			if !ok || ident.Obj == nil || ident.Obj.Kind != ast.Var || seen[ident.Obj] {
				return true
			}
			seen[ident.Obj] = true
			name := ident.Name
			if len(name) != 1 || name == "_" || name == "i" {
				return true
			}
			switch decl := ident.Obj.Decl.(type) {
			case *ast.Field:
				if !allowedFields[decl] {
					return true
				}
				if (name == "t" || name == "b") && testingParam(decl) {
					return true
				}
			case *ast.AssignStmt, *ast.ValueSpec, *ast.RangeStmt:
				if !insideFunc(decl.(ast.Node).Pos()) {
					return true
				}
			default:
				return true
			}
			variableViolations = append(variableViolations,
				fmt.Sprintf("%s:%s", rel, name))
			return true
		})
	}
	if len(filenameViolations) > 0 {
		t.Errorf("legacy/non-semantic Go filenames remain (%d): %s", len(filenameViolations), strings.Join(filenameViolations, ", "))
	}
	if len(variableViolations) > 0 {
		sample := variableViolations
		if len(sample) > 20 {
			sample = sample[:20]
		}
		t.Errorf("single-letter local variables remain (%d): %s", len(variableViolations), strings.Join(sample, ", "))
	}
}
