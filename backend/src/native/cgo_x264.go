//go:build linux && cgo && ism_x264

package native

/*
#cgo CFLAGS: -DISM_HAVE_X264
#cgo pkg-config: x264
*/
import "C"
