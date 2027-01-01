//go:build linux && cgo && fcxweb_x264

package native

/*
#cgo CFLAGS: -DFCXWEB_HAVE_X264
#cgo pkg-config: x264
*/
import "C"
