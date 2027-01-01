package service

import _ "embed"

//go:embed flow_components_catalog.json
var flowComponentsCatalog []byte

// FlowComponentsCatalog returns the full flow component catalog aligned with the demo baseline.
func FlowComponentsCatalog() []byte {
	return flowComponentsCatalog
}
