package main

// 导入的包用于处理ZIP文件的读写操作
import (
	"bufio"         // 提供缓冲的I/O操作，提高读写效率
	"fmt"           // 格式化输出，如打印日志等
	"os"            // 与操作系统交互的功能，如读写文件、执行系统命令等
	"os/exec"       // 执行外部命令，常用于调用系统程序
	"path/filepath" // 处理文件路径，跨平台兼容不同操作系统的路径格式
	"strings"       // 字符串处理函数，用于字符串的查找、替换、分割等操作
	"time"          // 时间相关的功能，如获取当前时间、时间格式化等

	"github.com/fatih/color"             // 控制台输出着色，高亮显示控制台文本
	"github.com/getlantern/systray"      // 创建系统托盘图标和菜单，实现跨平台的系统托盘功能
	"github.com/lxn/win"                 // 提供Windows API的封装，用于与Windows系统交互
	"github.com/shiena/ansicolor"        // ANSI颜色编码解析和输出，终端中显示彩色文本
	"github.com/shirou/gopsutil/process" // 获取系统信息，如CPU使用率、内存使用情况等
)

// 定义常量以配置应用的行为和路径
const (
	checkInterval = 10 * time.Second     // 优化检查间隔为10秒，减少CPU占用
	logFile       = "logs/fcxweb.log"    // 日志文件的路径
	iconFile      = "static/favicon.ico" // 网站图标(favicon)的文件路径

	serverURL     = "http://127.0.0.1:8081/" // FcxWeb服务器URL
	serverExe     = "FcxServer"              // 服务器可执行文件名
	logMaxDays    = 30                       // 延长日志保留天数为30天
	logBufferSize = 1024                     // 增大日志缓冲区为1024，提高性能
	maxRetries    = 3                        // 新增最大重试次数
)

var fcxProcess *exec.Cmd // 存储FcxServer进程的指针
var mainHwnd win.HWND    // 存储主窗口句柄

func main() {
	printLogo()      // 打印程序logo
	startTray()      // 启动系统托盘
	monitorProcess() // 开始监控进程
}

// printLogo 打印ASCII艺术logo
// 功能：在控制台输出FcxWeb的ASCII艺术logo和版权信息
func printLogo() {
	color.Green(`
			   ________   ______    __    __   __       __   ________   _______  
			  /        | /      \  /  |  /  | /  |  _  /  | /        | /       \ 
			  &&&&&&&&/ /&&&&&&  | && |  && | && | / \ && | &&&&&&&&/  &&&&&&&  |
			  && |__    && |  &&/  &&  \/&&/  && |/&  \&& | && |__     && |__&& |
			  &&    |   && |        &&  &&<   && /&&&  && | &&    |    &&    &&< 
			  &&&&&/    && |   __    &&&&  \  && &&/&& && | &&&&&/     &&&&&&&  |
			  && |      && \__/  |  && /&&  | &&&&/  &&&& | && |_____  && |__&& |
			  && |      &&    &&/  && |  && | &&&/    &&& | &&       | &&    &&/    Auth： 一埖一丗堺
			  &&/        &&&&&&/   &&/   &&/  &&/      &&/  &&&&&&&&/  &&&&&&&/     WeChat:Xjfang1983
-----------------------------------------------------------------------------------------------------------------------

                          FcxWeb 组 态 监 控 系 统 (FcxWeb Configuration Monitoring System)

                              Copyright © 2022-2025 一埖一丗堺 All Rights Reserved

                                  系 统 正 在 运 行 中，请 勿 关 闭 本 窗 口.....

-----------------------------------------------------------------------------------------------------------------------`)
	color.Red("FcxWeb服务正在启动，请稍等......")
}

// startTray 启动系统托盘
// 功能：启动系统托盘图标的后台goroutine
func startTray() {
	// 启动系统托盘
	go systray.Run(trayReady, trayExit)
}

// trayReady 系统托盘准备就绪时的回调函数
// 功能：设置托盘图标、标题、工具提示，并添加菜单项
func trayReady() {
	// 读取并设置托盘图标
	iconData, err := os.ReadFile(iconFile)
	if err != nil {
		return
	}
	systray.SetIcon(iconData)

	// 设置托盘基本信息
	systray.SetTitle("FcxWeb服务")
	systray.SetTooltip("FcxWeb服务正在运行, 单击打开菜单！")

	// 添加菜单项
	mConfig := systray.AddMenuItem("打开FcxWeb组态", "打开FcxWeb组态界面")
	systray.AddSeparator()
	mExit := systray.AddMenuItem("退出", "退出程序")

	// 处理菜单点击事件
	go handleTrayMenuClicks(mConfig, mExit)
}

// handleTrayMenuClicks 处理托盘菜单点击事件
// 功能：监听并处理托盘菜单项的点击事件
//
//	mShow - "显示窗口"菜单项指针
//	mConfig - "打开FcxWeb组态"菜单项指针
//	mExit - "退出"菜单项指针
func handleTrayMenuClicks(mConfig, mExit *systray.MenuItem) {
	for {
		select {
		case <-mConfig.ClickedCh:
			go func() {
				if err := openBrowser(serverURL); err != nil {
				}
			}()

		case <-mExit.ClickedCh:
			// 停止FcxServer进程
			if fcxProcess != nil {
				if err := fcxProcess.Process.Kill(); err != nil {
				}
			}
			// 退出程序
			systray.Quit()
			os.Exit(0)
		}
	}
}

// trayExit 系统托盘退出时的回调函数
// 功能：系统托盘退出时的清理操作
func trayExit() {
}

// monitorProcess 监控进程状态
// 功能：定时检查FcxServer进程状态，在进程退出时自动重启
func monitorProcess() {
	ticker := time.NewTicker(checkInterval)
	defer ticker.Stop()

	for range ticker.C {
		if err := checkAndRestart(); err != nil {
		}
	}
}

// checkAndRestart 检查并在需要时重启进程
// 功能：检查FcxServer进程状态，如果进程未运行则尝试重启
// 返回值：error - 如果重启失败则返回错误信息
func checkAndRestart() error {
	isRunning, err := isProcessRunning()
	if err != nil {
		return fmt.Errorf("检查进程状态失败: %w", err)
	}

	if !isRunning {
		for i := 0; i < maxRetries; i++ {
			// 移除升级处理逻辑
			if err := startServer(); err != nil {
				if i == maxRetries-1 {
					return fmt.Errorf("启动服务器失败(重试%d次): %w", maxRetries, err)
				}
				time.Sleep(2 * time.Second)
				continue
			}
			break
		}
		if fcxProcess != nil {
			fcxProcess.Wait()
		}
	}
	return nil
}

// isProcessRunning 检查FcxServer进程是否在运行
// 功能：遍历系统进程列表检查FcxServer.exe是否在运行
// 返回值：
//
//	bool - true表示进程正在运行，false表示未运行
//	error - 如果检查过程中出错则返回错误信息
func isProcessRunning() (bool, error) {
	pids, err := process.Pids()
	if err != nil {
		return false, fmt.Errorf("获取进程ID失败: %w", err)
	}

	// Windows平台下的进程名称
	searchName := strings.ToLower("fcxserver.exe")

	for _, pid := range pids {
		if pn, err := process.NewProcess(pid); err == nil {
			if pName, err := pn.Name(); err == nil {
				if strings.Contains(strings.ToLower(pName), searchName) {
					return true, nil
				}
			}
		}
	}
	return false, nil
}

// startServer 启动FcxServer服务
// 功能：启动FcxServer.exe可执行文件
// 返回值：error - 如果启动失败则返回错误信息
func startServer() error {
	exePath, err := os.Executable()
	if err != nil {
		return fmt.Errorf("获取程序路径失败: %w", err)
	}
	exeDir := filepath.Dir(exePath)

	// Windows平台下的服务器路径
	serverPath := filepath.Join(exeDir, serverExe+".exe")

	if _, err := os.Stat(serverPath); os.IsNotExist(err) {
		return fmt.Errorf("FcxServer不存在: %s", serverPath)
	}

	if err := os.Chdir(exeDir); err != nil {
		return fmt.Errorf("切换工作目录失败: %w", err)
	}

	if err := execCommand(serverPath, ""); err != nil {
		return fmt.Errorf("启动FcxServer失败: %w", err)
	}
	return nil
}

// execCommand 执行外部命令
func execCommand(name string, args ...string) error {
	w := ansicolor.NewAnsiColorWriter(os.Stdout)

	fcxProcess = exec.Command(name, args...)
	fcxProcess.Dir = filepath.Dir(name)

	stdout, err := fcxProcess.StdoutPipe()
	if err != nil {
		return fmt.Errorf("获取命令输出管道失败: %w", err)
	}

	stderr, err := fcxProcess.StderrPipe()
	if err != nil {
		return fmt.Errorf("获取命令错误输出管道失败: %w", err)
	}

	if err := fcxProcess.Start(); err != nil {
		return fmt.Errorf("启动命令失败: %w", err)
	}

	// 使用更小的缓冲区处理输出
	go func() {
		scanner := bufio.NewScanner(stdout)
		scanner.Buffer(make([]byte, 4096), 4096)
		for scanner.Scan() {
			fmt.Fprintln(w, scanner.Text())
		}
	}()

	go func() {
		scanner := bufio.NewScanner(stderr)
		scanner.Buffer(make([]byte, 4096), 4096)
		for scanner.Scan() {
		}
	}()

	return nil
}

// openBrowser 打开系统默认浏览器访问指定URL
func openBrowser(url string) error {
	// Windows平台下打开浏览器
	cmdPath := filepath.Join(os.Getenv("SYSTEMROOT"), "System32", "cmd.exe")
	cmd := exec.Command(cmdPath, "/c", "start", "", url)

	if err := cmd.Start(); err != nil {
		return fmt.Errorf("执行打开浏览器命令失败: %w", err)
	}
	return nil
}
