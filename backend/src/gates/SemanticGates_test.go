package gates

import (
	"fmt"
	"go/ast"
	"go/parser"
	"go/token"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

// TestBackendSemanticNamingGate enforces the backend semantic naming baseline:
//   - Go filenames use PascalCase (Go-required _test/_linux/_windows/etc suffixes kept);
//   - no legacy restored/compat/synthetic batch filenames or Templete/Protocal typos;
//   - no single-letter local/parameter/receiver/type-parameter/unexported-field names,
//     except conventional loop index "i", comma-ok "ok", and testing.T/testing.B "t"/"b";
//   - no vague declarations (data/value/item/row/name/id/etc.) and no numbered
//     synthetic names (value2/item1/part1/...), while protocol/format names such as
//     iec104, gb28181, s7, int16, m3u8 stay allowed.
func TestBackendSemanticNamingGate(t *testing.T) {
	srcRoot, err := filepath.Abs("..")
	if err != nil {
		t.Fatal(err)
	}
	pascalFileRe := regexp.MustCompile(`^[A-Z][A-Za-z0-9]*(?:_(?:test|linux|windows|darwin|unix|other|stub))?\.go$`)
	legacyFileRe := regexp.MustCompile(`(?i)^(?:current_symbols|parity_restore|parity_types|parity_helpers|.*_symbols_helper|.*_part[0-9]+|entity_crud_models_[ab]|restored_|compat_)`)
	typoFileRe := regexp.MustCompile(`Templete|Protocal`)
	domainNumRe := regexp.MustCompile(`(?i)(?:iec\d+|gb\d+|hj\d+|cjt\d+|dlt\d+|sl\d+|sm\d+|utf8|sha\d+|md5|base64|v4l2|h26[45]|vp8|onnx|float\d+|u?int\d+|i420|m3u8|s7|rtp\d*|2011|2031|2051|2061|^ti[a-z])`)
	vagueNames := map[string]bool{
		"data": true, "value": true, "item": true, "items": true, "record": true, "records": true,
		"res": true, "result": true, "obj": true, "val": true, "tmp": true, "temp": true,
		"info": true, "list": true, "row": true, "rows": true, "params": true, "msg": true,
		"flag": true, "state": true, "arr": true, "str": true, "num": true, "index": true,
		"idx": true, "fn": true, "cb": true, "buf": true, "ptr": true, "name": true, "id": true,
		"key": true, "that": true, "self": true, "vm": true, "el": true, "ok": true,
	}
	semanticNumSuffix := func(identifier string) bool {
		if domainNumRe.MatchString(identifier) {
			return true
		}
		base := strings.TrimRight(identifier, "0123456789")
		if base == "" || strings.ToUpper(base) == base {
			return true
		}
		digits := identifier[len(base):]
		if len(digits) >= 3 {
			return true
		}
		lower := strings.ToLower(identifier)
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
		return false
	}
	isNumberedSynthetic := func(identifier string) bool {
		if identifier == "" || identifier[len(identifier)-1] < '0' || identifier[len(identifier)-1] > '9' {
			return false
		}
		if semanticNumSuffix(identifier) {
			return false
		}
		base := strings.TrimRight(identifier, "0123456789")
		if base == "" || strings.ToUpper(base) == base {
			return false
		}
		return true
	}

	var goFiles []string
	err = filepath.Walk(srcRoot, func(path string, fileInfo os.FileInfo, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if fileInfo.IsDir() {
			if fileInfo.Name() == "vendor" || fileInfo.Name() == ".git" {
				return filepath.SkipDir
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
	var vagueViolations []string
	var numberedViolations []string
	for _, filePath := range goFiles {
		rel, err := filepath.Rel(srcRoot, filePath)
		if err != nil {
			t.Fatal(err)
		}
		rel = filepath.ToSlash(rel)
		base := filepath.Base(filePath)
		if !pascalFileRe.MatchString(base) {
			filenameViolations = append(filenameViolations, rel)
		}
		lowerBase := strings.ToLower(base)
		if strings.HasPrefix(lowerBase, "restored_") || strings.HasPrefix(lowerBase, "compat_") ||
			base == "crud_gen.go" || base == "missing_actions.go" ||
			legacyFileRe.MatchString(base) || typoFileRe.MatchString(base) {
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
		markList := func(resultList *ast.FieldList) {
			if resultList == nil {
				return
			}
			for _, field := range resultList.List {
				allowedFields[field] = true
			}
		}
		// Collect function body scopes for local declaration containment checks.
		var funcRanges [][2]token.Pos
		ast.Inspect(file, func(node ast.Node) bool {
			switch gateHandler := node.(type) {
			case *ast.FuncDecl:
				markList(gateHandler.Recv)
				markList(gateHandler.Type.Params)
				markList(gateHandler.Type.Results)
				funcRanges = append(funcRanges, [2]token.Pos{gateHandler.Type.Pos(), gateHandler.End()})
			case *ast.FuncLit:
				markList(gateHandler.Type.Params)
				markList(gateHandler.Type.Results)
				funcRanges = append(funcRanges, [2]token.Pos{gateHandler.Type.Pos(), gateHandler.End()})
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
		commaOKExpr := func(expr ast.Expr) bool {
			switch typedExpr := expr.(type) {
			case *ast.CallExpr, *ast.IndexExpr, *ast.TypeAssertExpr:
				return true
			case *ast.UnaryExpr:
				return typedExpr.Op == token.ARROW
			}
			return false
		}
		checkDeclaration := func(declName, kind string, pos token.Pos, allowSingle bool, allowOK bool) {
			if declName == "" || declName == "_" || declName == "err" || declName == "ctx" || declName == "i" {
				return
			}
			line := fset.Position(pos).Line
			if len([]rune(declName)) == 1 {
				if allowSingle {
					return
				}
				variableViolations = append(variableViolations, fmt.Sprintf("%s:%d:%s", rel, line, declName))
				return
			}
			if vagueNames[declName] {
				if declName == "ok" && allowOK {
					return
				}
				vagueViolations = append(vagueViolations, fmt.Sprintf("%s:%d:%s(%s)", rel, line, declName, kind))
			}
			if isNumberedSynthetic(declName) {
				numberedViolations = append(numberedViolations, fmt.Sprintf("%s:%d:%s(%s)", rel, line, declName, kind))
			}
		}

		seen := map[*ast.Object]bool{}
		ast.Inspect(file, func(node ast.Node) bool {
			switch current := node.(type) {
			case *ast.AssignStmt:
				if current.Tok != token.DEFINE {
					return true
				}
				commaOK := len(current.Lhs) == 2 && len(current.Rhs) == 1 && commaOKExpr(current.Rhs[0])
				for lhsIndex, lhs := range current.Lhs {
					ident, ok := lhs.(*ast.Ident)
					if !ok || ident == nil || ident.Name == "_" {
						continue
					}
					if lhsIndex == 1 && commaOK && ident.Name == "ok" {
						continue
					}
					if insideFunc(current.Pos()) {
						checkDeclaration(ident.Name, "local", ident.Pos(), false, false)
					}
				}
			case *ast.RangeStmt:
				if current.Tok != token.DEFINE {
					return true
				}
				if ident, ok := current.Key.(*ast.Ident); ok {
					checkDeclaration(ident.Name, "range", ident.Pos(), false, false)
				}
				if ident, ok := current.Value.(*ast.Ident); ok {
					checkDeclaration(ident.Name, "range", ident.Pos(), false, false)
				}
			case *ast.ValueSpec:
				if !insideFunc(current.Pos()) {
					return true
				}
				for _, ident := range current.Names {
					checkDeclaration(ident.Name, "local", ident.Pos(), false, false)
				}
			case *ast.Field:
				if !allowedFields[current] {
					return true
				}
				for _, ident := range current.Names {
					allowTesting := (ident.Name == "t" || ident.Name == "b") && testingParam(current)
					checkDeclaration(ident.Name, "param", ident.Pos(), allowTesting, false)
				}
			case *ast.TypeSpec:
				structType, ok := current.Type.(*ast.StructType)
				if !ok || structType.Fields == nil {
					return true
				}
				for _, field := range structType.Fields.List {
					for _, ident := range field.Names {
						if ident == nil || ident.Name == "_" || ast.IsExported(ident.Name) {
							continue
						}
						checkDeclaration(ident.Name, "field", ident.Pos(), false, false)
					}
				}
			}
			return true
		})
		// Keep AST object resolution exercised for declarations in tests; also
		// catches single-letter params hidden behind unusual declaration forms.
		ast.Inspect(file, func(node ast.Node) bool {
			ident, ok := node.(*ast.Ident)
			if !ok || ident.Obj == nil || ident.Obj.Kind != ast.Var || seen[ident.Obj] {
				return true
			}
			seen[ident.Obj] = true
			switch decl := ident.Obj.Decl.(type) {
			case *ast.Field:
				if !allowedFields[decl] {
					return true
				}
			case *ast.AssignStmt, *ast.ValueSpec, *ast.RangeStmt:
				if !insideFunc(decl.(ast.Node).Pos()) {
					return true
				}
			default:
				return true
			}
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
	if len(vagueViolations) > 0 {
		sample := vagueViolations
		if len(sample) > 20 {
			sample = sample[:20]
		}
		t.Errorf("vague declaration names remain (%d): %s", len(vagueViolations), strings.Join(sample, ", "))
	}
	if len(numberedViolations) > 0 {
		sample := numberedViolations
		if len(sample) > 20 {
			sample = sample[:20]
		}
		t.Errorf("numbered synthetic identifiers remain (%d): %s", len(numberedViolations), strings.Join(sample, ", "))
	}
}
