//go:build windows

package useragent

import "os"

type sigUsr1Signal struct{}

func (sigUsr1Signal) Signal()        {}
func (sigUsr1Signal) String() string { return "SIGUSR1" }

var sigUSR1 os.Signal = sigUsr1Signal{}
