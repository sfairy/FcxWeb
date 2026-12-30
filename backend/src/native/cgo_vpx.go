//go:build linux && cgo && ism_vpx

package native

/*
#cgo CFLAGS: -DISM_HAVE_VPX
#cgo pkg-config: vpx
*/
import "C"
