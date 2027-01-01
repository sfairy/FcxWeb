//go:build linux && cgo && fcxweb_vpx

package native

/*
#cgo CFLAGS: -DFCXWEB_HAVE_VPX
#cgo pkg-config: vpx
*/
import "C"
