package main

import (
	"debug/dwarf"
	"debug/elf"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"sort"
	"strings"
)

type Subprogram struct {
	Pkg         string   `json:"pkg"`
	Name        string   `json:"name"`
	File        string   `json:"file,omitempty"`
	DeclLine    int64    `json:"decl_line,omitempty"`
	LowPC       uint64   `json:"low_pc,omitempty"`
	HighPC      uint64   `json:"high_pc,omitempty"`
	Params      []string `json:"params,omitempty"`
	LinkageName string   `json:"linkage,omitempty"`
}

type Field struct {
	Name   string `json:"name"`
	Type   string `json:"type,omitempty"`
	Offset int64  `json:"offset,omitempty"`
}

type Struct struct {
	Pkg    string  `json:"pkg"`
	Name   string  `json:"name"`
	Size   int64   `json:"size,omitempty"`
	Fields []Field `json:"fields,omitempty"`
}

type Variable struct {
	Pkg      string `json:"pkg"`
	Name     string `json:"name"`
	Type     string `json:"type,omitempty"`
	File     string `json:"file,omitempty"`
	DeclLine int64  `json:"decl_line,omitempty"`
	Location string `json:"location,omitempty"`
}

func attrStr(e *dwarf.Entry, a dwarf.Attr) string {
	v := e.Val(a)
	if v == nil {
		return ""
	}
	if s, ok := v.(string); ok {
		return s
	}
	return fmt.Sprint(v)
}
func attrInt(e *dwarf.Entry, a dwarf.Attr) int64 {
	v := e.Val(a)
	switch x := v.(type) {
	case int64:
		return x
	case uint64:
		return int64(x)
	}
	return 0
}

func getTypeName(d *dwarf.Data, off dwarf.Offset, depth int) string {
	if depth > 8 {
		return ""
	}
	r := d.Reader()
	r.Seek(off)
	e, err := r.Next()
	if err != nil || e == nil {
		return ""
	}
	name := attrStr(e, dwarf.AttrName)
	if e.Tag == dwarf.TagPointerType {
		if toff, ok := e.Val(dwarf.AttrType).(dwarf.Offset); ok {
			return "*" + getTypeName(d, toff, depth+1)
		}
		return "*"
	}
	if toff, ok := e.Val(dwarf.AttrType).(dwarf.Offset); ok && name == "" {
		return getTypeName(d, toff, depth+1)
	}
	return name
}

// directChildren returns direct children of entry at off.
func directChildren(d *dwarf.Data, off dwarf.Offset) []*dwarf.Entry {
	r := d.Reader()
	r.Seek(off)
	first, err := r.Next()
	if err != nil || first == nil || !first.Children {
		return nil
	}
	var out []*dwarf.Entry
	for {
		e, err := r.Next()
		if err != nil || e == nil || e.Tag == 0 {
			break
		}
		out = append(out, e)
		if e.Children {
			r.SkipChildren()
		}
	}
	return out
}

func main() {
	elfPath := flag.String("elf", "", "ELF path")
	out := flag.String("out", "contracts/dwarf.json", "output json")
	flag.Parse()
	if *elfPath == "" {
		fmt.Fprintln(os.Stderr, "-elf required")
		os.Exit(2)
	}
	f, err := elf.Open(*elfPath)
	if err != nil {
		panic(err)
	}
	defer f.Close()
	d, err := f.DWARF()
	if err != nil {
		panic(err)
	}
	r := d.Reader()

	var cus []string
	subprograms := []Subprogram{}
	structs := map[string]*Struct{}
	vars := []Variable{}
	var curCU string
	var fileTable map[int]string

	for {
		e, err := r.Next()
		if err != nil {
			fmt.Fprintln(os.Stderr, "dwarf err:", err)
			break
		}
		if e == nil {
			break
		}
		if e.Tag == 0 {
			continue
		}
		switch e.Tag {
		case dwarf.TagCompileUnit:
			name := attrStr(e, dwarf.AttrName)
			cus = append(cus, name)
			curCU = name
			fileTable = map[int]string{}
			if lr, err := d.LineReader(e); err == nil && lr != nil {
				for i, fe := range lr.Files() {
					if fe != nil {
						fileTable[i+1] = fe.Name
					}
				}
			}
		case dwarf.TagSubprogram:
			name := attrStr(e, dwarf.AttrName)
			if name == "" {
				continue
			}
			sp := Subprogram{
				Pkg:         cuPkg(curCU),
				Name:        name,
				DeclLine:    attrInt(e, dwarf.AttrDeclLine),
				LowPC:       uint64(attrInt(e, dwarf.AttrLowpc)),
				HighPC:      uint64(attrInt(e, dwarf.AttrHighpc)),
				LinkageName: attrStr(e, dwarf.AttrLinkageName),
			}
			if idx := attrInt(e, dwarf.AttrDeclFile); idx > 0 && fileTable != nil {
				sp.File = cleanPath(fileTable[int(idx)])
			}
			for _, ce := range directChildren(d, e.Offset) {
				if ce.Tag == dwarf.TagFormalParameter {
					tn := ""
					if toff, ok := ce.Val(dwarf.AttrType).(dwarf.Offset); ok {
						tn = getTypeName(d, toff, 0)
					}
					sp.Params = append(sp.Params, attrStr(ce, dwarf.AttrName)+" "+tn)
				}
			}
			if isOwnCU(curCU) || strings.HasPrefix(sp.Name, "ISMServer/") {
				sp.Name = strings.TrimPrefix(strings.TrimPrefix(sp.Name, "local."), "ISMServer/")
				subprograms = append(subprograms, sp)
			}
		case dwarf.TagStructType:
			name := attrStr(e, dwarf.AttrName)
			if name == "" {
				continue
			}
			if !isOwnCU(curCU) && !strings.HasPrefix(name, "ISMServer/") {
				continue
			}
			st := &Struct{Pkg: cuPkg(curCU), Name: name, Size: attrInt(e, dwarf.AttrByteSize)}
			for _, ce := range directChildren(d, e.Offset) {
				if ce.Tag == dwarf.TagMember {
					tn := ""
					if toff, ok := ce.Val(dwarf.AttrType).(dwarf.Offset); ok {
						tn = getTypeName(d, toff, 0)
					}
					st.Fields = append(st.Fields, Field{
						Name:   attrStr(ce, dwarf.AttrName),
						Type:   tn,
						Offset: attrInt(ce, dwarf.AttrDataMemberLoc),
					})
				}
			}
			if _, ok := structs[name]; !ok {
				structs[name] = st
			}
		case dwarf.TagVariable:
			name := attrStr(e, dwarf.AttrName)
			if !isOwnCU(curCU) && !strings.HasPrefix(name, "ISMServer/") {
				continue
			}
			tn := ""
			if toff, ok := e.Val(dwarf.AttrType).(dwarf.Offset); ok {
				tn = getTypeName(d, toff, 0)
			}
			v := Variable{
				Pkg:      cuPkg(curCU),
				Name:     name,
				Type:     tn,
				DeclLine: attrInt(e, dwarf.AttrDeclLine),
			}
			if idx := attrInt(e, dwarf.AttrDeclFile); idx > 0 && fileTable != nil {
				v.File = cleanPath(fileTable[int(idx)])
			}
			if loc, ok := e.Val(dwarf.AttrLocation).([]byte); ok {
				v.Location = fmt.Sprintf("%x", loc)
			}
			vars = append(vars, v)
		}
	}
	sort.Slice(subprograms, func(i, j int) bool { return subprograms[i].Name < subprograms[j].Name })
	stList := make([]*Struct, 0, len(structs))
	for _, s := range structs {
		stList = append(stList, s)
	}
	sort.Slice(stList, func(i, j int) bool { return stList[i].Name < stList[j].Name })
	res := map[string]any{
		"compile_units": cus,
		"subprograms":   subprograms,
		"structs":       stList,
		"variables":     vars,
	}
	b, _ := json.MarshalIndent(res, "", " ")
	if err := os.WriteFile(*out, b, 0o644); err != nil {
		panic(err)
	}
	fmt.Printf("compile_units=%d subprograms=%d structs=%d variables=%d\n", len(cus), len(subprograms), len(stList), len(vars))
}

func cuPkg(cu string) string {
	cu = strings.ReplaceAll(cu, "\\", "/")
	if i := strings.Index(cu, "ISMServer/"); i >= 0 {
		return cu[i:]
	}
	return cu
}
func cleanPath(p string) string {
	p = strings.ReplaceAll(p, "\\", "/")
	if i := strings.Index(p, "ISMServer/"); i >= 0 {
		return p[i:]
	}
	return p
}

func isOwnCU(cu string) bool {
	base := cu
	if i := strings.LastIndexAny(cu, "/\\"); i >= 0 {
		base = cu[i+1:]
	}
	switch base {
	case "plugin_bridge.c", "plugin_dlopen.cgo2.c", "h264_transcoder.c", "transcoder.cgo2.c", "vp8_encoder.c", "vp8_encoder.cgo2.c":
		return true
	}
	return strings.Contains(cu, "ISMServer")
}
