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
		var m *parityMethod
		for _, cand := range []string{rt.Controller + "Controller", rt.Controller} {
			if mm, ok := byRecv[cand][act]; ok {
				m = mm
				break
			}
		}
		if m == nil {
			gaps = append(gaps, rt.Path+" ["+rt.Controller+":"+act+"] 未找到控制器方法")
			continue
		}
		if m.Direct {
			continue // 直接 beego 实现，不经分发器
		}
		can := m.DAct
		if mp, ok := canon[m.DCtrl]; ok {
			if v, ok2 := mp[m.DAct]; ok2 {
				can = v
			}
		}
		if parityFallsToEmptyGeneric(m.DCtrl, can, methods, handlerOf, protoOf, tableOf) {
			gaps = append(gaps, rt.Path+" ["+m.DCtrl+":"+can+"] 落 handleGenericAction 且 controllerTable 为空")
		}
	}
	for _, g := range gaps {
		t.Error(g)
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
	if h, ok := handlerOf[dctrl]; ok {
		m := methods[h]
		if m == nil {
			return false
		}
		return parityGenericHit(m.Body, action) && !hasTable
	}
	if protoOf[dctrl] != "" {
		m := methods["handleProtocolCRUD"]
		if m == nil {
			return false
		}
		return parityGenericHit(m.Body, action) && !hasTable
	}
	// handleAction 中既无 handler 也无 protocol 表：dispatchControllerAction 直接落兜底
	return !hasTable
}

// parityGenericHit 判断 action 在该 handler 体内是否确定落入 handleGenericAction。
func parityGenericHit(body *ast.BlockStmt, action string) bool {
	// 先检查 switch 之前的前置守卫（形如 if r.action == "X" { ...; return }）
	guarded := false
	ast.Inspect(body, func(n ast.Node) bool {
		if guarded {
			return false
		}
		bs, ok := n.(*ast.IfStmt)
		if !ok {
			return true
		}
		be, ok := bs.Cond.(*ast.BinaryExpr)
		if !ok || be.Op != token.EQL {
			return true
		}
		for _, side := range []ast.Expr{be.X, be.Y} {
			if s, ok := parityUnquote(side); ok && s == action {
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
	ast.Inspect(body, func(n ast.Node) bool {
		if hitsGeneric {
			return false
		}
		sw, ok := n.(*ast.SwitchStmt)
		if !ok {
			return true
		}
		if se, ok := sw.Tag.(*ast.SelectorExpr); ok {
			if x, ok := se.X.(*ast.Ident); ok && x.Name == "r" && se.Sel.Name == "action" {
				for _, cs := range sw.Body.List {
					cc, ok := cs.(*ast.CaseClause)
					if !ok {
						continue
					}
					if len(cc.List) == 0 {
						hitsGeneric = parityBodyHasGeneric(cc.Body)
						return true
					}
					for _, e := range cc.List {
						if s, ok := parityUnquote(e); ok && s == action {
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
	for _, e := range exprs {
		matched := false
		ast.Inspect(e, func(n ast.Node) bool {
			// case r.action == "X" 形式的字面量比较
			if be, ok := n.(*ast.BinaryExpr); ok && be.Op == token.EQL {
				for _, side := range []ast.Expr{be.X, be.Y} {
					if s, ok2 := parityUnquote(side); ok2 && s == action {
						matched = true
					}
				}
				return true
			}
			ce, ok := n.(*ast.CallExpr)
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
				if o, ok2 := parityUnquote(ce.Args[1]); ok2 && strings.EqualFold(action, o) {
					matched = true
				}
			}
			// case r.action == "X" 形式的字面量比较
			if be, ok := n.(*ast.BinaryExpr); ok && be.Op == token.EQL {
				for _, side := range []ast.Expr{be.X, be.Y} {
					if s, ok2 := parityUnquote(side); ok2 && s == action {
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
	ast.Inspect(body, func(n ast.Node) bool {
		as, ok := n.(*ast.AssignStmt)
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
					if x, ok4 := se.X.(*ast.Ident); ok4 && x.Name == "r" && se.Sel.Name == "action" {
						out[id.Name] = true
						lower[id.Name] = true
					}
				}
			}
			return true
		}
		if se, ok2 := as.Rhs[0].(*ast.SelectorExpr); ok2 {
			if x, ok3 := se.X.(*ast.Ident); ok3 && x.Name == "r" && se.Sel.Name == "action" {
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
		ast.Inspect(st, func(n ast.Node) bool {
			ce, ok := n.(*ast.CallExpr)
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

func parityUnquote(e ast.Expr) (string, bool) {
	lit, ok := e.(*ast.BasicLit)
	if !ok || lit.Kind != token.STRING {
		return "", false
	}
	return parseGoString(lit.Value)
}

func parseGoString(v string) (string, bool) {
	if len(v) < 2 {
		return "", false
	}
	q := v[0]
	if q != '"' && q != '`' {
		return "", false
	}
	if v[len(v)-1] != q {
		return "", false
	}
	return v[1 : len(v)-1], true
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
	ast.Inspect(rf, func(n ast.Node) bool {
		vl, ok := n.(*ast.ValueSpec)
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
				var r parityRoute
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
						r.Path = val
					case "Controller":
						r.Controller = val
					case "Mapping":
						r.Mapping = val
					}
				}
				routes = append(routes, r)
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
		for _, f := range pkg.Files {
			for _, d := range f.Decls {
				fd, ok := d.(*ast.FuncDecl)
				if !ok || fd.Body == nil {
					continue
				}
				m := &parityMethod{Body: fd.Body}
				recv := ""
				if fd.Recv != nil && len(fd.Recv.List) > 0 {
					recv = parityRecvType(fd.Recv.List[0].Type)
				}
				m.DCtrl, m.DAct = parityDispatchArgs(fd.Body)
				m.Direct = m.DCtrl == ""
				if recv == "" {
					plain[fd.Name.Name] = m
				} else {
					if byRecv[recv] == nil {
						byRecv[recv] = map[string]*parityMethod{}
					}
					byRecv[recv][fd.Name.Name] = m
				}
			}
		}
	}
	return plain, byRecv
}

func parityRecvType(e ast.Expr) string {
	switch t := e.(type) {
	case *ast.StarExpr:
		return parityRecvType(t.X)
	case *ast.Ident:
		return t.Name
	case *ast.IndexExpr:
		return parityRecvType(t.X)
	}
	return ""
}

func parityDispatchArgs(body *ast.BlockStmt) (string, string) {
	dc, da := "", ""
	ast.Inspect(body, func(n ast.Node) bool {
		ce, ok := n.(*ast.CallExpr)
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
		ast.Inspect(fd.Body, func(n ast.Node) bool {
			as, ok := n.(*ast.AssignStmt)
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
					k, _ := parityUnquote(ikv.Key)
					v, _ := parityUnquote(ikv.Value)
					out[ctrl][k] = v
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
		ast.Inspect(fd.Body, func(n ast.Node) bool {
			sw, ok := n.(*ast.SwitchStmt)
			if !ok {
				return true
			}
			se, ok := sw.Tag.(*ast.SelectorExpr)
			if !ok {
				return true
			}
			if x, ok := se.X.(*ast.Ident); !ok || x.Name != "r" || se.Sel.Name != "controller" {
				return true
			}
			for _, cs := range sw.Body.List {
				cc, ok := cs.(*ast.CaseClause)
				if !ok || len(cc.List) == 0 {
					continue
				}
				var ctrls []string
				for _, e := range cc.List {
					if s, ok := parityUnquote(e); ok {
						ctrls = append(ctrls, s)
					}
				}
				for _, st := range cc.Body {
					var ce *ast.CallExpr
					switch s := st.(type) {
					case *ast.ReturnStmt:
						if len(s.Results) == 1 {
							ce, _ = s.Results[0].(*ast.CallExpr)
						}
					case *ast.ExprStmt:
						ce, _ = s.X.(*ast.CallExpr)
					}
					if ce == nil {
						continue
					}
					id, ok := ce.Fun.(*ast.Ident)
					if !ok || !strings.HasPrefix(id.Name, "handle") {
						continue
					}
					for _, c := range ctrls {
						if len(ce.Args) == 2 {
							if tbl, ok := parityUnquote(ce.Args[1]); ok {
								protoOf[c] = tbl
							}
						} else {
							handlerOf[c] = id.Name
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
		ast.Inspect(fd.Body, func(n ast.Node) bool {
			sw, ok := n.(*ast.SwitchStmt)
			if !ok || len(sw.Body.List) == 0 {
				return true
			}
			for _, cs := range sw.Body.List {
				cc, ok := cs.(*ast.CaseClause)
				if !ok || len(cc.List) != 1 || len(cc.Body) == 0 {
					continue
				}
				k, ok := parityUnquote(cc.List[0])
				if !ok {
					continue
				}
				rs, ok := cc.Body[0].(*ast.ReturnStmt)
				if !ok || len(rs.Results) == 0 {
					continue
				}
				if v, ok := parityUnquote(rs.Results[0]); ok {
					out[k] = v
				}
			}
			return true
		})
	})
	return out
}

func parityEachFunc(pkgs map[string]*ast.Package, name string, fn func(*ast.FuncDecl)) {
	for _, pkg := range pkgs {
		for _, f := range pkg.Files {
			for _, d := range f.Decls {
				if fd, ok := d.(*ast.FuncDecl); ok && fd.Name.Name == name && fd.Body != nil {
					fn(fd)
				}
			}
		}
	}
}
