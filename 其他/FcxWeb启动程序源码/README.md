# FcxWeb组态软件启动程序源码
#### 介绍
1.安装go
安装包里面的go1.23.2.windows-amd64.msi，并配置一下信息
go env -w GO111MODULE=on
go env -w GOPROXY=https://goproxy.cn,direct
//打开CGO_ENABLED
go env -w CGO_ENABLED=1

2.下载go-winres
go install github.com/tc-hib/go-winres@latest

要换图标必须是png格式，大小不能大于256x256，否则报错，名字必须为icon和icon16。

go-winres make
go build                                    //带有cmd黑框
go build -ldflags "-s -w -H=windowsgui"     //没有cmd黑框，适合有gui的