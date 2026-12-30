//go:build !windows

package useragent

import (
	"os"
	"syscall"
)

var sigUSR1 os.Signal = syscall.SIGUSR1
