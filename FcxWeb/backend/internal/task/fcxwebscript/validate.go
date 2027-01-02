package fcxwebscript

import (
	"errors"
	"fmt"
	"strings"

	"github.com/mattn/anko/ast"
	"github.com/mattn/anko/ast/astutil"
	"github.com/mattn/anko/parser"
)

// MaxScriptContentSize 脚本内容大小上限（字节）。
const MaxScriptContentSize = 256 * 1024

// defaultScriptBindings 脚本环境默认绑定与允许的模块名。
var defaultScriptBindings = map[string]bool{
	"project": true,
	"println": true, "Println": true, "log": true,
	"GetDeviceData": true, "GetDeviceDataForProject": true,
	"GetDeviceRealData": true, "GetDeviceRealDataForProject": true,
	"SetDeviceData": true, "SetDeviceDataForProject": true,
	"SaveDeviceData": true, "SaveDeviceDataForProject": true,
	"BitGet": true, "BitSet": true,
	"GetModuleDeviceList": true, "GetModuleDeviceListForProject": true,
	"GetLocalHistoryData": true, "GetRemoteDbData": true,
	"ExecCommand": true, "RequestRESTApi": true,
	"FcxWebGoAppPage": true, "FcxWebSpeeker": true,
	"RecordVideo": true, "SnapImage": true,
	"strings": true, "math": true, "time": true, "json": true, "regexp": true, "fmt": true,
	"scriptName": true, "scriptUuid": true, "scriptType": true,
	"taskUuid": true, "taskName": true, "triggerType": true, "actorUuid": true,
	"controller": true, "action": true, "user_uuid": true, "params": true,
	"len": true, "keys": true, "range": true, "typeOf": true, "kindOf": true, "defined": true,
	"toString": true, "toInt": true, "toFloat": true, "toBool": true,
	"print": true, "printf": true,
}

// ValidateScript 使用 anko 解析器校验脚本语法并检查未定义绑定，错误包含行号信息。
func ValidateScript(content string, extraNames ...string) error {
	if strings.TrimSpace(content) == "" {
		return errors.New("脚本内容不能为空")
	}
	if len(content) > MaxScriptContentSize {
		return fmt.Errorf("脚本内容超过大小上限 %d 字节", MaxScriptContentSize)
	}
	stmt, err := parser.ParseSrc(content)
	if err != nil {
		return formatParseError(err)
	}
	known := make(map[string]bool, len(defaultScriptBindings)+len(extraNames))
	for name := range defaultScriptBindings {
		known[name] = true
	}
	for _, name := range extraNames {
		if trimmed := strings.TrimSpace(name); trimmed != "" {
			known[trimmed] = true
		}
	}
	declared := make(map[string]bool)
	_ = astutil.Walk(stmt, func(node interface{}) error {
		switch current := node.(type) {
		case *ast.VarStmt:
			for _, name := range current.Names {
				declared[name] = true
			}
		case *ast.LetsStmt:
			for _, lhs := range current.LHSS {
				if ident, ok := lhs.(*ast.IdentExpr); ok {
					declared[ident.Lit] = true
				}
			}
		case *ast.LetsExpr:
			for _, lhs := range current.LHSS {
				if ident, ok := lhs.(*ast.IdentExpr); ok {
					declared[ident.Lit] = true
				}
			}
		case *ast.FuncExpr:
			if current.Name != "" {
				declared[current.Name] = true
			}
			for _, param := range current.Params {
				declared[param] = true
			}
		case *ast.ForStmt:
			for _, name := range current.Vars {
				declared[name] = true
			}
		case *ast.TryStmt:
			if current.Var != "" {
				declared[current.Var] = true
			}
		case *ast.ModuleStmt:
			if current.Name != "" {
				declared[current.Name] = true
			}
		}
		return nil
	})
	var firstErr error
	_ = astutil.Walk(stmt, func(node interface{}) error {
		if firstErr != nil {
			return firstErr
		}
		checkName := func(name string, pos ast.Position) {
			if name == "" || known[name] || declared[name] {
				return
			}
			if pos.Line > 0 {
				firstErr = fmt.Errorf("第 %d 行第 %d 列: 未定义标识符 %s", pos.Line, pos.Column, name)
			} else {
				firstErr = fmt.Errorf("未定义标识符 %s", name)
			}
		}
		switch current := node.(type) {
		case *ast.IdentExpr:
			checkName(current.Lit, current.Position())
		case *ast.CallExpr:
			checkName(current.Name, current.Position())
		}
		return nil
	})
	return firstErr
}

func formatParseError(err error) error {
	var parseErr *parser.Error
	if errors.As(err, &parseErr) {
		if parseErr.Pos.Line > 0 {
			return fmt.Errorf("第 %d 行第 %d 列: 语法错误: %s", parseErr.Pos.Line, parseErr.Pos.Column, parseErr.Message)
		}
		return fmt.Errorf("语法错误: %s", parseErr.Message)
	}
	return fmt.Errorf("语法错误: %v", err)
}
