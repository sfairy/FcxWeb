// Package main —— 兼容入口，实际启动装配在 ISMServer/internal/app。
package main

import "ISMServer/internal/app"

var compileDateTime = "unknown"

func SoftAuthIsExpired() bool { return app.SoftAuthIsExpired() }

func main() { app.Main() }
