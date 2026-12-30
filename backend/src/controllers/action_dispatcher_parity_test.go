package controllers

// action_dispatcher_parity_test.go —— 假成功缺口 parity 守卫。
//
// 背景：分发链在 handleGenericAction 中，当 controllerTable(controller) 返回空串时
// 会直接 respondOK({"handled": true})，无任何 DB/文件/协议副作用（「假成功」）。
// 本测试对 routers/routes_table.go 的全部 545 条路由做静态可达性判定，
// 断言没有任何一条最终落到「handleGenericAction 且 controllerTable 为空」。
//
// 纯 go/ast 静态判定，不启动数据库、不发起网络请求。

import (
	"go/ast"
	"go/parser"
	"go/token"
	"io/fs"
	"path/filepath"
	"strings"
	"testing"
)

// parityRoute 与 routers.originalRoutes 同构。
type parityRoute struct {
	Path       string
	Controller string
	Mapping    string
}

// parityMethod 记录控制器方法的分发信息。
type parityMethod struct {
	DCtrl  string
	DAct   string
	Direct bool
	Body   *ast.BlockStmt
}

func TestParityNoFakeSuccessResponses(t *testing.T) {
	ctlDir := "."
	routesFile := filepath.Join("..", "routers", "routes_table.go")

	pkgs, routes := parityParse(ctlDir, routesFile)
	methods, byRecv := parityIndexMethods(pkgs)
	canon := parityCanonicalAction(pkgs)
	handlerOf, protoOf := parityHandleAction(pkgs)
	tableOf := parityControllerTable(pkgs)

	if len(routes) == 0 {
		t.Fatal("未能解析 routers/routes_table.go 中的 originalRoutes")
	}

	gaps := []string{}
	for _, rt := range routes {
		act := parityMappingAction(rt.Mapping)
		var parityMethod2 *parityMethod
		for _, cand := range []string{rt.Controller + "Controller", rt.Controller} {
			if mm, ok := byRecv[cand][act]; ok {
				parityMethod2 = mm
				break
			}
		}
		if parityMethod2 == nil {
			gaps = append(gaps, rt.Path+" ["+rt.Controller+":"+act+"] 未找到控制器方法")
			continue
		}
		if parityMethod2.Direct {
			continue // 直接 beego 实现，不经分发器
		}
		can := parityMethod2.DAct
		if mp, ok := canon[parityMethod2.DCtrl]; ok {
			if item, ok2 := mp[parityMethod2.DAct]; ok2 {
				can = item
			}
		}
		if parityFallsToEmptyGeneric(parityMethod2.DCtrl, can, methods, handlerOf, protoOf, tableOf) {
			gaps = append(gaps, rt.Path+" ["+parityMethod2.DCtrl+":"+can+"] 落 handleGenericAction 且 controllerTable 为空")
		}
	}
	for _, value := range gaps {
		t.Error(value)
	}
	if len(gaps) > 0 {
		t.Fatalf("假成功缺口 %d 条，必须为 0", len(gaps))
	}
}

// parityFallsToEmptyGeneric 判定 (controller, canonicalAction) 是否落空。
func parityFallsToEmptyGeneric(dctrl, action string,
	methods map[string]*parityMethod,
	handlerOf, protoOf, tableOf map[string]string) bool {

	hasTable := tableOf[dctrl] != ""
	if item, ok := handlerOf[dctrl]; ok {
		item2 := methods[item]
		if item2 == nil {
			return false
		}
		return parityGenericHit(item2.Body, action) && !hasTable
	}
	if protoOf[dctrl] != "" {
		item3 := methods["handleProtocolCRUD"]
		if item3 == nil {
			return false
		}
		return parityGenericHit(item3.Body, action) && !hasTable
	}
	// handleAction 中既无 handler 也无 protocol 表：dispatchControllerAction 直接落兜底
	return !hasTable
}

// parityGenericHit 判断 action 在该 handler 体内是否确定落入 handleGenericAction。
func parityGenericHit(body *ast.BlockStmt, action string) bool {
	// 先检查 switch 之前的前置守卫（形如 if r.action == "X" { ...; return }）
	guarded := false
	ast.Inspect(body, func(node ast.Node) bool {
		if guarded {
			return false
		}
		bs, ok := node.(*ast.IfStmt)
		if !ok {
			return true
		}
		be, ok := bs.Cond.(*ast.BinaryExpr)
		if !ok || be.Op != token.EQL {
			return true
		}
		for _, side := range []ast.Expr{be.X, be.Y} {
			if value, ok := parityUnquote(side); ok && value == action {
				guarded = true
				return false
			}
		}
		return true
	})
	if guarded {
		return false
	}
	hitsGeneric := false
	ast.Inspect(body, func(node2 ast.Node) bool {
		if hitsGeneric {
			return false
		}
		sw, ok := node2.(*ast.SwitchStmt)
		if !ok {
			return true
		}
		if se, ok := sw.Tag.(*ast.SelectorExpr); ok {
			if _, ok := se.X.(*ast.Ident); ok && se.Sel.Name == "action" {
				for _, cs := range sw.Body.List {
					cc, ok := cs.(*ast.CaseClause)
					if !ok {
						continue
					}
					if len(cc.List) == 0 {
						hitsGeneric = parityBodyHasGeneric(cc.Body)
						return true
					}
					for _, value2 := range cc.List {
						if value3, ok := parityUnquote(value2); ok && value3 == action {
							return true // 被覆盖
						}
					}
				}
				return true
			}
			return true
		}
		if sw.Tag == nil {
			aliases, lowerAliases := parityActionAliases(body)
			for _, cs := range sw.Body.List {
				cc, ok := cs.(*ast.CaseClause)
				if !ok {
					continue
				}
				if len(cc.List) == 0 {
					hitsGeneric = parityBodyHasGeneric(cc.Body)
					return true
				}
				if parityCaseMatches(cc.List, action, aliases, lowerAliases) {
					return true
				}
			}
			return true
		}
		return true
	})
	return hitsGeneric
}

// parityCaseMatches 判断 switch{} 的 case 表达式是否命中 action。
func parityCaseMatches(exprs []ast.Expr, action string, aliases, lowerAliases map[string]bool) bool {
	for _, value := range exprs {
		matched := false
		ast.Inspect(value, func(node ast.Node) bool {
			// case r.action == "X" 形式的字面量比较
			if be, ok := node.(*ast.BinaryExpr); ok && be.Op == token.EQL {
				for _, side := range []ast.Expr{be.X, be.Y} {
					if value2, ok2 := parityUnquote(side); ok2 && value2 == action {
						matched = true
					}
				}
				return true
			}
			ce, ok := node.(*ast.CallExpr)
			if !ok || len(ce.Args) < 2 {
				return true
			}
			sel, ok := ce.Fun.(*ast.SelectorExpr)
			if !ok {
				return true
			}
			id, ok := ce.Args[0].(*ast.Ident)
			if !ok || !aliases[id.Name] {
				return true
			}
			arg, ok := parityUnquote(ce.Args[1])
			if !ok || arg == "" {
				return true
			}
			lower := lowerAliases[id.Name]
			switch sel.Sel.Name {
			case "Contains":
				if lower {
					matched = matched || strings.Contains(strings.ToLower(action), strings.ToLower(arg))
				} else {
					matched = matched || strings.Contains(action, arg)
				}
			case "HasPrefix":
				if lower {
					matched = matched || strings.HasPrefix(strings.ToLower(action), strings.ToLower(arg))
				} else {
					matched = matched || strings.HasPrefix(action, arg)
				}
			case "EqualFold":
				if value3, ok2 := parityUnquote(ce.Args[1]); ok2 && strings.EqualFold(action, value3) {
					matched = true
				}
			}
			// case r.action == "X" 形式的字面量比较
			if be, ok := node.(*ast.BinaryExpr); ok && be.Op == token.EQL {
				for _, side := range []ast.Expr{be.X, be.Y} {
					if value4, ok2 := parityUnquote(side); ok2 && value4 == action {
						matched = true
					}
				}
			}
			return true
		})
		if matched {
			return true
		}
	}
	return false
}

// parityActionAliases 收集函数体内等价于 r.action 的变量名，
// 以及其中经过 strings.ToLower 的（用于大小写不敏感匹配）。
func parityActionAliases(body *ast.BlockStmt) (map[string]bool, map[string]bool) {
	out := map[string]bool{"r.action": true}
	lower := map[string]bool{"r.action": true}
	if body == nil {
		return out, lower
	}
	ast.Inspect(body, func(node ast.Node) bool {
		as, ok := node.(*ast.AssignStmt)
		if !ok || len(as.Rhs) != 1 {
			return true
		}
		id, ok := as.Lhs[0].(*ast.Ident)
		if !ok {
			return true
		}
		if ce, ok := as.Rhs[0].(*ast.CallExpr); ok {
			if sel, ok2 := ce.Fun.(*ast.SelectorExpr); ok2 && sel.Sel.Name == "ToLower" && len(ce.Args) > 0 {
				if se, ok3 := ce.Args[0].(*ast.SelectorExpr); ok3 {
					if _, ok4 := se.X.(*ast.Ident); ok4 && se.Sel.Name == "action" {
						out[id.Name] = true
						lower[id.Name] = true
					}
				}
			}
			return true
		}
		if se, ok2 := as.Rhs[0].(*ast.SelectorExpr); ok2 {
			if _, ok3 := se.X.(*ast.Ident); ok3 && se.Sel.Name == "action" {
				out[id.Name] = true
			}
		}
		return true
	})
	return out, lower
}

func parityBodyHasGeneric(stmts []ast.Stmt) bool {
	for _, st := range stmts {
		found := false
		ast.Inspect(st, func(node ast.Node) bool {
			ce, ok := node.(*ast.CallExpr)
			if !ok {
				return true
			}
			if id, ok := ce.Fun.(*ast.Ident); ok && id.Name == "handleGenericAction" {
				found = true
			}
			return true
		})
		if found {
			return true
		}
	}
	return false
}

func parityUnquote(expr ast.Expr) (string, bool) {
	lit, ok := expr.(*ast.BasicLit)
	if !ok || lit.Kind != token.STRING {
		return "", false
	}
	return parseGoString(lit.Value)
}

func parseGoString(text string) (string, bool) {
	if len(text) < 2 {
		return "", false
	}
	item := text[0]
	if item != '"' && item != '`' {
		return "", false
	}
	if text[len(text)-1] != item {
		return "", false
	}
	return text[1 : len(text)-1], true
}

// ---------- 源码解析辅助 ----------

func parityParse(ctlDir, routesFile string) (map[string]*ast.Package, []parityRoute) {
	fset := token.NewFileSet()
	pkgs, err := parser.ParseDir(fset, ctlDir, func(fi fs.FileInfo) bool {
		return !strings.HasSuffix(fi.Name(), "_test.go")
	}, 0)
	if err != nil {
		panic(err)
	}
	rf, err := parser.ParseFile(fset, routesFile, nil, 0)
	if err != nil {
		panic(err)
	}
	var routes []parityRoute
	ast.Inspect(rf, func(node ast.Node) bool {
		vl, ok := node.(*ast.ValueSpec)
		if !ok {
			return true
		}
		for i, nm := range vl.Names {
			if nm.Name != "originalRoutes" || i >= len(vl.Values) {
				continue
			}
			al, ok := vl.Values[0].(*ast.CompositeLit)
			if !ok {
				continue
			}
			for _, el := range al.Elts {
				cl, ok := el.(*ast.CompositeLit)
				if !ok {
					continue
				}
				var parityRoute2 parityRoute
				for _, fe := range cl.Elts {
					kv, ok := fe.(*ast.KeyValueExpr)
					if !ok {
						continue
					}
					key, _ := kv.Key.(*ast.Ident)
					val, ok2 := parityUnquote(kv.Value)
					if !ok2 || key == nil {
						continue
					}
					switch key.Name {
					case "Path":
						parityRoute2.Path = val
					case "Controller":
						parityRoute2.Controller = val
					case "Mapping":
						parityRoute2.Mapping = val
					}
				}
				routes = append(routes, parityRoute2)
			}
		}
		return true
	})
	return pkgs, routes
}

func parityIndexMethods(pkgs map[string]*ast.Package) (map[string]*parityMethod, map[string]map[string]*parityMethod) {
	plain := map[string]*parityMethod{}
	byRecv := map[string]map[string]*parityMethod{}
	for _, pkg := range pkgs {
		for _, value := range pkg.Files {
			for _, value2 := range value.Decls {
				fd, ok := value2.(*ast.FuncDecl)
				if !ok || fd.Body == nil {
					continue
				}
				parityMethod2 := &parityMethod{Body: fd.Body}
				recv := ""
				if fd.Recv != nil && len(fd.Recv.List) > 0 {
					recv = parityRecvType(fd.Recv.List[0].Type)
				}
				parityMethod2.DCtrl, parityMethod2.DAct = parityDispatchArgs(fd.Body)
				parityMethod2.Direct = parityMethod2.DCtrl == ""
				if recv == "" {
					plain[fd.Name.Name] = parityMethod2
				} else {
					if byRecv[recv] == nil {
						byRecv[recv] = map[string]*parityMethod{}
					}
					byRecv[recv][fd.Name.Name] = parityMethod2
				}
			}
		}
	}
	return plain, byRecv
}

func parityRecvType(expr ast.Expr) string {
	switch value := expr.(type) {
	case *ast.StarExpr:
		return parityRecvType(value.X)
	case *ast.Ident:
		return value.Name
	case *ast.IndexExpr:
		return parityRecvType(value.X)
	}
	return ""
}

func parityDispatchArgs(body *ast.BlockStmt) (string, string) {
	dc, da := "", ""
	ast.Inspect(body, func(node ast.Node) bool {
		ce, ok := node.(*ast.CallExpr)
		if !ok {
			return true
		}
		id, ok := ce.Fun.(*ast.Ident)
		if !ok || id.Name != "dispatchControllerAction" || len(ce.Args) != 3 {
			return true
		}
		dc, _ = parityUnquote(ce.Args[1])
		da, _ = parityUnquote(ce.Args[2])
		return false
	})
	return dc, da
}

func parityMappingAction(mp string) string {
	if i := strings.LastIndex(mp, ":"); i >= 0 {
		return mp[i+1:]
	}
	return mp
}

// parityCanonicalAction 解析 canonicalAction 的归一化映射。
func parityCanonicalAction(pkgs map[string]*ast.Package) map[string]map[string]string {
	out := map[string]map[string]string{}
	parityEachFunc(pkgs, "canonicalAction", func(fd *ast.FuncDecl) {
		ast.Inspect(fd.Body, func(node ast.Node) bool {
			as, ok := node.(*ast.AssignStmt)
			if !ok || len(as.Rhs) != 1 {
				return true
			}
			ct, ok := as.Rhs[0].(*ast.CompositeLit)
			if !ok {
				return true
			}
			for _, outer := range ct.Elts {
				oc, ok := outer.(*ast.KeyValueExpr)
				if !ok {
					continue
				}
				ctrl, ok1 := parityUnquote(oc.Key)
				inner, ok2 := oc.Value.(*ast.CompositeLit)
				if !ok1 || !ok2 {
					continue
				}
				if out[ctrl] == nil {
					out[ctrl] = map[string]string{}
				}
				for _, ie := range inner.Elts {
					ikv, ok := ie.(*ast.KeyValueExpr)
					if !ok {
						continue
					}
					value, _ := parityUnquote(ikv.Key)
					value2, _ := parityUnquote(ikv.Value)
					out[ctrl][value] = value2
				}
			}
			return true
		})
	})
	return out
}

// parityHandleAction 解析 handleAction 的 controller -> handler / controller -> protocol 表映射。
func parityHandleAction(pkgs map[string]*ast.Package) (map[string]string, map[string]string) {
	handlerOf, protoOf := map[string]string{}, map[string]string{}
	parityEachFunc(pkgs, "handleAction", func(fd *ast.FuncDecl) {
		ast.Inspect(fd.Body, func(node ast.Node) bool {
			sw, ok := node.(*ast.SwitchStmt)
			if !ok {
				return true
			}
			se, ok := sw.Tag.(*ast.SelectorExpr)
			if !ok {
				return true
			}
			if _, ok := se.X.(*ast.Ident); !ok || se.Sel.Name != "controller" {
				return true
			}
			for _, cs := range sw.Body.List {
				cc, ok := cs.(*ast.CaseClause)
				if !ok || len(cc.List) == 0 {
					continue
				}
				var ctrls []string
				for _, value := range cc.List {
					if value2, ok := parityUnquote(value); ok {
						ctrls = append(ctrls, value2)
					}
				}
				for _, st := range cc.Body {
					var ce *ast.CallExpr
					switch value3 := st.(type) {
					case *ast.ReturnStmt:
						if len(value3.Results) == 1 {
							ce, _ = value3.Results[0].(*ast.CallExpr)
						}
					case *ast.ExprStmt:
						ce, _ = value3.X.(*ast.CallExpr)
					}
					if ce == nil {
						continue
					}
					id, ok := ce.Fun.(*ast.Ident)
					if !ok || !strings.HasPrefix(id.Name, "handle") {
						continue
					}
					for _, value4 := range ctrls {
						if len(ce.Args) == 2 {
							if tbl, ok := parityUnquote(ce.Args[1]); ok {
								protoOf[value4] = tbl
							}
						} else {
							handlerOf[value4] = id.Name
						}
					}
				}
			}
			return true
		})
	})
	return handlerOf, protoOf
}

// parityControllerTable 解析 controllerTable 的 controller -> 表名映射。
func parityControllerTable(pkgs map[string]*ast.Package) map[string]string {
	out := map[string]string{}
	parityEachFunc(pkgs, "controllerTable", func(fd *ast.FuncDecl) {
		ast.Inspect(fd.Body, func(node ast.Node) bool {
			sw, ok := node.(*ast.SwitchStmt)
			if !ok || len(sw.Body.List) == 0 {
				return true
			}
			for _, cs := range sw.Body.List {
				cc, ok := cs.(*ast.CaseClause)
				if !ok || len(cc.List) != 1 || len(cc.Body) == 0 {
					continue
				}
				value, ok := parityUnquote(cc.List[0])
				if !ok {
					continue
				}
				rs, ok := cc.Body[0].(*ast.ReturnStmt)
				if !ok || len(rs.Results) == 0 {
					continue
				}
				if value2, ok := parityUnquote(rs.Results[0]); ok {
					out[value] = value2
				}
			}
			return true
		})
	})
	return out
}

func parityEachFunc(pkgs map[string]*ast.Package, name string, fn func(*ast.FuncDecl)) {
	for _, pkg := range pkgs {
		for _, value := range pkg.Files {
			for _, value2 := range value.Decls {
				if fd, ok := value2.(*ast.FuncDecl); ok && fd.Name.Name == name && fd.Body != nil {
					fn(fd)
				}
			}
		}
	}
}
