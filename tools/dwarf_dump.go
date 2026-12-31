//go:build ignore

// Helper to inspect DWARF type/function metadata from the current original binary.
// Usage:
//   go run tools/dwarf_dump.go -bin 原项目/ISMServer -list 'ISMServer/protocol/modbus'
//   go run tools/dwarf_dump.go -bin 原项目/ISMServer -func 'persistModbusOnlineBatch'
//   go run tools/dwarf_dump.go -bin 原项目/ISMServer -type 'modbus.ModbusCtl'
package main

import (
	"debug/dwarf"
	"debug/elf"
	"flag"
	"fmt"
	"strings"
)

func typeString(d *dwarf.Data, off dwarf.Offset) string {
	t, err := d.Type(off)
	if err != nil || t == nil {
		return "?"
	}
	return t.String()
}

func readDirectChildren(r *dwarf.Reader, d *dwarf.Data, fn func(*dwarf.Entry)) {
	for {
		ce, err := r.Next()
		if err != nil || ce == nil {
			return
		}
		if ce.Tag == 0 {
			return
		}
		fn(ce)
		if ce.Children {
			r.SkipChildren()
		}
	}
}

func main() {
	bin := flag.String("bin", "原项目/ISMServer", "ELF binary")
	list := flag.String("list", "", "list subprograms whose name contains this substring")
	funcFilter := flag.String("func", "", "print signature/vars for subprogram containing this substring")
	typeFilter := flag.String("type", "", "print struct fields for type containing this substring")
	flag.Parse()

	f, err := elf.Open(*bin)
	if err != nil {
		panic(err)
	}
	defer f.Close()
	d, err := f.DWARF()
	if err != nil {
		panic(err)
	}
	r := d.Reader()
	for {
		e, err := r.Next()
		if err != nil || e == nil {
			return
		}
		if e.Tag == 0 {
			continue
		}
		name, _ := e.Val(dwarf.AttrName).(string)
		switch e.Tag {
		case dwarf.TagSubprogram:
			matchList := *list != "" && strings.Contains(name, *list)
			matchFn := *funcFilter != "" && strings.Contains(name, *funcFilter)
			if matchList {
				ln, _ := e.Val(dwarf.AttrDeclLine).(int64)
				fmt.Printf("FUNC %s line=%d\n", name, ln)
			}
			if matchFn {
				fmt.Printf("FUNC %s\n", name)
				if off, ok := e.Val(dwarf.AttrType).(dwarf.Offset); ok {
					if t, err := d.Type(off); err == nil && t != nil {
						fmt.Printf("  signature: %s\n", t.String())
					}
				}
				if e.Children {
					readDirectChildren(r, d, func(ce *dwarf.Entry) {
						if ce.Tag == dwarf.TagFormalParameter || ce.Tag == dwarf.TagVariable {
							off, _ := ce.Val(dwarf.AttrType).(dwarf.Offset)
							mn, _ := ce.Val(dwarf.AttrName).(string)
							fmt.Printf("  %s %s : %s\n", ce.Tag, mn, typeString(d, off))
						}
					})
				} else {
					r.SkipChildren()
				}
			} else if e.Children {
				r.SkipChildren()
			}
		case dwarf.TagStructType:
			if *typeFilter != "" && strings.Contains(name, *typeFilter) {
				fmt.Printf("TYPE %s\n", name)
				if e.Children {
					readDirectChildren(r, d, func(ce *dwarf.Entry) {
						if ce.Tag == dwarf.TagMember {
							mn, _ := ce.Val(dwarf.AttrName).(string)
							mo, _ := ce.Val(dwarf.AttrType).(dwarf.Offset)
							fmt.Printf("  field %s : %s\n", mn, typeString(d, mo))
						}
					})
				} else {
					r.SkipChildren()
				}
			} else if e.Children {
				r.SkipChildren()
			}
		default:
			if e.Children {
				r.SkipChildren()
			}
		}
	}
}
