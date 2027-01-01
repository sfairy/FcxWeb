// Runtime log localization messages: ops domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
"fcxwebscript.evt_4b797c": {
    "zh-CN": "脚本主动退出",
    "zh-HK": "腳本主動退出",
    "en-US": "Script exited proactively"
  },
"fcxwebscript.evt_727949": {
    "zh-CN": "不能读取系统脚本目录",
    "zh-HK": "不能讀取系統腳本目錄",
    "en-US": "Cannot read system script directory"
  },
"fcxwebscript.execute_error": {
    "zh-CN": "{0}，执行错误：{1}",
    "zh-HK": "{0}，執行錯誤：{1}",
    "en-US": "{0},Execute error: {1}"
  },
"redundancy.arbiter_unreachable": {
    "zh-CN": "仲裁网关不可达 gateway={0}",
    "zh-HK": "仲裁網關不可達 gateway={0}",
    "en-US": "Arbitration gateway unreachable gateway={0}"
  },
"redundancy.monitor_started": {
    "zh-CN": "冗余监测已启动：模式={0}，启用={1}，目标={2}",
    "zh-HK": "冗餘監測已啟動：模式={0}，啟用={1}，目標={2}",
    "en-US": "Redundancy monitor started: mode={0}, enabled={1}, target={2}"
  },
"redundancy.config_applied": {
    "zh-CN": "冗余配置已生效：模式={0}，启用={1}，目标={2}",
    "zh-HK": "冗餘配置已生效：模式={0}，啟用={1}，目標={2}",
    "en-US": "Redundancy config applied: mode={0}, enabled={1}, target={2}"
  },
"redundancy.heartbeat_success": {
    "zh-CN": "冗余心跳成功：{0}",
    "zh-HK": "冗餘心跳成功：{0}",
    "en-US": "Redundancy heartbeat succeeded: {0}"
  },
"redundancy.primary_confirmed": {
    "zh-CN": "已确认主服务器：{0}",
    "zh-HK": "已確認主伺服器：{0}",
    "en-US": "Primary server confirmed: {0}"
  },
"redundancy.heartbeat_recovered": {
    "zh-CN": "冗余心跳已恢复：{0}，此前连续失败 {1} 次",
    "zh-HK": "冗餘心跳已恢復：{0}，此前連續失敗 {1} 次",
    "en-US": "Redundancy heartbeat recovered: {0}, previous failures={1}"
  },
"redundancy.heartbeat_failed_debug": {
    "zh-CN": "冗余心跳失败：{0}，连续失败={1}/{2}，错误={3}",
    "zh-HK": "冗餘心跳失敗：{0}，連續失敗={1}/{2}，錯誤={3}",
    "en-US": "Redundancy heartbeat failed: {0}, failures={1}/{2}, error={3}"
  },
"redundancy.heartbeat_failed": {
    "zh-CN": "冗余心跳首次失败：{0}，连续失败={1}/{2}，错误={3}",
    "zh-HK": "冗餘心跳首次失敗：{0}，連續失敗={1}/{2}，錯誤={3}",
    "en-US": "First redundancy heartbeat failure: {0}, failures={1}/{2}, error={3}"
  },
"redundancy.takeover_blocked_unconfirmed": {
    "zh-CN": "禁止自动接管：从未成功确认主服务器 {0}，请检查主服务器地址和 HTTP 端口",
    "zh-HK": "禁止自動接管：從未成功確認主伺服器 {0}，請檢查主伺服器地址和 HTTP 端口",
    "en-US": "Automatic takeover blocked: primary server {0} was never confirmed; check its address and HTTP port"
  },
"redundancy.takeover_started": {
    "zh-CN": "开始自动接管：目标={0}，连续失败={1}，失败持续={2}ms",
    "zh-HK": "開始自動接管：目標={0}，連續失敗={1}，失敗持續={2}ms",
    "en-US": "Automatic takeover started: target={0}, failures={1}, failed duration={2}ms"
  },
"redundancy.role_changed": {
    "zh-CN": "冗余运行状态已切换：状态={0}，固定模式={1}，原因={2}",
    "zh-HK": "冗餘運行狀態已切換：狀態={0}，固定模式={1}，原因={2}",
    "en-US": "Redundancy runtime state changed: state={0}, configured mode={1}, reason={2}"
  },
"redundancy.backup_master": {
    "zh-CN": "角色变更: BACKUP -> MASTER",
    "zh-HK": "角色變更: BACKUP -> MASTER",
    "en-US": "Role changed: BACKUP -> MASTER"
  },
"redundancy.backup_node_id": {
    "zh-CN": "当前节点角色: 备机(BACKUP) node_id={0}",
    "zh-HK": "當前節點角色: 備機(BACKUP) node_id={0}",
    "en-US": "Current node role: standby (BACKUP) node_id={0}"
  },
"redundancy.config_loaded": {
    "zh-CN": "冗余配置加载完成 role={0}={1}:{2}_id={3}",
    "zh-HK": "冗餘配置加載完成 role={0}={1}:{2}_id={3}",
    "en-US": "Redundancy config loaded role={0}, peer={1}:{2}, id={3}"
  },
"redundancy.evt_46e112": {
    "zh-CN": "开始执行接管流程...",
    "zh-HK": "開始執行接管流程...",
    "en-US": "Starting takeover procedure..."
  },
"redundancy.evt_50170f": {
    "zh-CN": "接管流程完成",
    "zh-HK": "接管流程完成",
    "en-US": "Takeover procedure completed"
  },
"redundancy.evt_a0409d": {
    "zh-CN": "冗余功能未启用，默认运行在主机模式",
    "zh-HK": "冗餘功能未啟用，預設運行在主機模式",
    "en-US": "Redundancy is not enabled, running in master mode by default"
  },
"redundancy.evt_b674de": {
    "zh-CN": "冗余模块关闭...",
    "zh-HK": "冗餘模塊關閉...",
    "en-US": "Redundancy module shutting down..."
  },
"redundancy.master_backup": {
    "zh-CN": "角色变更: MASTER -> BACKUP",
    "zh-HK": "角色變更: MASTER -> BACKUP",
    "en-US": "Role changed: MASTER -> BACKUP"
  },
"redundancy.master_node_id": {
    "zh-CN": "当前节点角色: 主机(MASTER) node_id={0}",
    "zh-HK": "當前節點角色: 主機(MASTER) node_id={0}",
    "en-US": "Current node role: master (MASTER) node_id={0}"
  },
"redundancy.manager_error": {
    "zh-CN": "冗余管理器错误：{0}",
    "zh-HK": "冗餘管理器錯誤：{0}",
    "en-US": "Redundancy manager error: {0}"
  },
"redundancy.node_active": {
    "zh-CN": "节点已进入 ACTIVE，节点 ID={0}，epoch={1}",
    "zh-HK": "節點已進入 ACTIVE，節點 ID={0}，epoch={1}",
    "en-US": "Node became ACTIVE, node ID={0}, epoch={1}"
  },
"redundancy.role": {
    "zh-CN": "心跳探测已启动 role={0}",
    "zh-HK": "心跳探測已啟動 role={0}",
    "en-US": "Heartbeat probe started role={0}"
  },
"redundancy.standby_network_fail": {
    "zh-CN": "备机自身网络异常，放弃接管",
    "zh-HK": "備機自身網絡異常，放棄接管",
    "en-US": "Standby node network abnormal, takeover abandoned"
  },
"redundancy.udp": {
    "zh-CN": "UDP心跳地址解析失败: {0}",
    "zh-HK": "UDP心跳地址解析失敗: {0}",
    "en-US": "UDP heartbeat address resolve failed: {0}"
  },
"redundancy.udp_2": {
    "zh-CN": "UDP心跳连接失败: {0}",
    "zh-HK": "UDP心跳連接失敗: {0}",
    "en-US": "UDP heartbeat connection failed: {0}"
  },
"redundancy.udp_3": {
    "zh-CN": "UDP心跳发送失败: {0}",
    "zh-HK": "UDP心跳發送失敗: {0}",
    "en-US": "UDP heartbeat send failed: {0}"
  },
"redundancy.udp_4": {
    "zh-CN": "UDP监听地址解析失败: {0}",
    "zh-HK": "UDP監聽地址解析失敗: {0}",
    "en-US": "UDP listen address resolve failed: {0}"
  },
"redundancy.udp_5": {
    "zh-CN": "UDP监听失败: {0}",
    "zh-HK": "UDP監聽失敗: {0}",
    "en-US": "UDP listen failed: {0}"
  },
"redundancy.vip": {
    "zh-CN": "VIP绑定失败，接管流程中止",
    "zh-HK": "VIP綁定失敗，接管流程中止",
    "en-US": "VIP binding failed, takeover aborted"
  },
"redundancy.vip_2": {
    "zh-CN": "VIP解绑成功 vip={0}",
    "zh-HK": "VIP解綁成功 vip={0}",
    "en-US": "VIP unbound successfully vip={0}"
  },
"redundancy.vip_bound": {
    "zh-CN": "VIP绑定 linux interface={0}={1}",
    "zh-HK": "VIP綁定 linux interface={0}={1}",
    "en-US": "VIP binding linux interface={0}, vip={1}"
  },
"redundancy.vip_err": {
    "zh-CN": "VIP解绑失败 vip={0}={1}",
    "zh-HK": "VIP解綁失敗 vip={0}={1}",
    "en-US": "VIP unbind failed vip={0}, error={1}"
  },
"redundancy.vip_interface": {
    "zh-CN": "VIP配置 vip={0}={1}",
    "zh-HK": "VIP配置 vip={0}={1}",
    "en-US": "VIP config vip={0}, interface={1}"
  },
"redundancy.vip_interface_2": {
    "zh-CN": "VIP绑定成功 vip={0}={1}",
    "zh-HK": "VIP綁定成功 vip={0}={1}",
    "en-US": "VIP bound successfully vip={0}, interface={1}"
  },
"redundancy.vip_interface_err": {
    "zh-CN": "VIP绑定失败 vip={0}={1}={2}",
    "zh-HK": "VIP綁定失敗 vip={0}={1}={2}",
    "en-US": "VIP bind failed vip={0}, interface={1}, error={2}"
  },
"redundancy.vip_unbound": {
    "zh-CN": "VIP解绑 linux interface={0}={1}",
    "zh-HK": "VIP解綁 linux interface={0}={1}",
    "en-US": "VIP unbind linux interface={0}, vip={1}"
  },
"redundancy.vip_windows_interface_vip": {
    "zh-CN": "VIP绑定 windows interface={0}={1}",
    "zh-HK": "VIP綁定 windows interface={0}={1}",
    "en-US": "VIP binding windows interface={0}, vip={1}"
  },
"redundancy.vip_windows_interface_vip_2": {
    "zh-CN": "VIP解绑 windows interface={0}={1}",
    "zh-HK": "VIP解綁 windows interface={0}={1}",
    "en-US": "VIP unbind windows interface={0}, vip={1}"
  },
"system.add_failed": {
    "zh-CN": "新增失败：",
    "zh-HK": "新增失敗：",
    "en-US": "add failed:"
  },
"system.debug_server_running": {
    "zh-CN": "调试服务已运行在 28081 端口",
    "zh-HK": "調試服務已運行在 28081 連接埠",
    "en-US": "debug server is running at 28081"
  },
"system.err_error": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"system.evt_5b0c6f": {
    "zh-CN": "软件授权已过期，请联系管理员获取正式授权",
    "zh-HK": "軟件授權已過期，請聯繫管理員獲取正式授權",
    "en-US": "Software license expired, please contact the administrator for a valid license"
  },
"system.evt_a52476": {
    "zh-CN": "授权文件已经更新",
    "zh-HK": "授權文件已經更新",
    "en-US": "License file updated"
  },
"system.evt_cf8ad8": {
    "zh-CN": "系统运行版本:{0},发布时期:{1}",
    "zh-HK": "系統運行版本:{0},發佈時期:{1}",
    "en-US": "System version: {0}, release date: {1}"
  },
"system.evt_e328d6": {
    "zh-CN": "开始清理内存和缓存",
    "zh-HK": "開始清理記憶體和快取",
    "en-US": "Starting memory and cache cleanup"
  },
"system.evt_fe1b09": {
    "zh-CN": "授权文件已经删除",
    "zh-HK": "授權文件已經刪除",
    "en-US": "License file deleted"
  },
"system.evt_ff7f63": {
    "zh-CN": "录像目录",
    "zh-HK": "錄像目錄",
    "en-US": "Recording directory"
  },
"system.new_watcher_failed": {
    "zh-CN": "创建文件监听器失败：",
    "zh-HK": "創建文件監聽器失敗：",
    "en-US": "new watcher failed:"
  },
"system.system_starting": {
    "zh-CN": "系统正在启动....",
    "zh-HK": "系統正在啟動....",
    "en-US": "System is starting...."
  },
"system.www_fcxweb_com": {
    "zh-CN": "目前使用的是个人免费版本,购买企业版本，请访问 www.fcxweb.com 咨询购买。",
    "zh-HK": "目前使用的是個人免費版本,購買企業版本，請訪問 www.fcxweb.com 諮詢購買。",
    "en-US": "You are using the personal free edition; to purchase the enterprise edition please visit www.fcxweb.com"
  },
"system.www_fcxweb_com_2": {
    "zh-CN": "您使用的可能是盗版授权,请登陆 www.fcxweb.com 联系我们,获取正式版授权。",
    "zh-HK": "您使用的可能是盜版授權,請登陸 www.fcxweb.com 聯繫我們,獲取正式版授權。",
    "en-US": "Your license may be pirated; please visit www.fcxweb.com to obtain a genuine license"
  },
"taskplan.evt_2fcd3a": {
    "zh-CN": "执行任务失败",
    "zh-HK": "執行任務失敗",
    "en-US": "Task execution failed"
  },
"taskplan.evt_59eafa": {
    "zh-CN": "设置设备数据错误{0}",
    "zh-HK": "設置設備數據錯誤{0}",
    "en-US": "Set device data error {0}"
  },
"taskplan.evt_5d3dc4": {
    "zh-CN": "查询静态设备数据错误{0}: {1}",
    "zh-HK": "查詢靜態設備數據錯誤{0}: {1}",
    "en-US": "Query static device data error {0}: {1}"
  },
"taskplan.evt_5dd5f0": {
    "zh-CN": "设置设备数据成功{0}",
    "zh-HK": "設置設備數據成功{0}",
    "en-US": "Set device data succeeded {0}"
  },
"taskplan.evt_9607a0": {
    "zh-CN": "设置静态设备数据错误{0}: {1}",
    "zh-HK": "設置靜態設備數據錯誤{0}: {1}",
    "en-US": "Set static device data error {0}: {1}"
  },
"taskplan.evt_b15252": {
    "zh-CN": "{0}导出并发送成功",
    "zh-HK": "{0}導出併發送成功",
    "en-US": "{0} exported and sent successfully"
  },
"taskplan.evt_d6ed1e": {
    "zh-CN": "发送报表附件错误 {0}",
    "zh-HK": "發送報表附件錯誤 {0}",
    "en-US": "Send report attachment error {0}"
  },
"taskplan.evt_d755f9": {
    "zh-CN": "执行任务成功",
    "zh-HK": "執行任務成功",
    "en-US": "Task executed successfully"
  },
"taskplan.evt_fbd15c": {
    "zh-CN": "收件人：{0}，邮件发送失败：{1}",
    "zh-HK": "收件人：{0}，電郵傳送失敗：{1}",
    "en-US": "Email to {0} failed: {1}"
  },
"taskplan.evt_fbd15c_2": {
    "zh-CN": "邮件已成功发送给 {0}",
    "zh-HK": "電郵已成功傳送給 {0}",
    "en-US": "Email sent to {0} successfully"
  },
"taskplan.evt_ff0512": {
    "zh-CN": "{0}发送失败",
    "zh-HK": "{0}發送失敗",
    "en-US": "{0} send failed"
  },
"taskplan.duplicate_skipped": {
    "zh-CN": "已跳过重复任务执行：{0}",
    "zh-HK": "已略過重複任務執行：{0}",
    "en-US": "Duplicate task execution skipped: {0}"
  },
"taskplan.execution_guard_failed": {
    "zh-CN": "任务执行幂等检查失败：任务={0}，错误={1}",
    "zh-HK": "任務執行冪等檢查失敗：任務={0}，錯誤={1}",
    "en-US": "Task execution guard failed: task={0}, error={1}"
  },
"taskplan.not_active": {
    "zh-CN": "节点不是 ACTIVE，已跳过任务：{0}",
    "zh-HK": "節點不是 ACTIVE，已略過任務：{0}",
    "en-US": "Node is not ACTIVE; task skipped: {0}"
  },
"taskplan.json": {
    "zh-CN": "解析{0}的数据:{1}错误,不是标准的JSON格式",
    "zh-HK": "解析{0}的數據:{1}錯誤,不是標準的JSON格式",
    "en-US": "Failed to parse data of {0}: {1}, not a valid JSON"
  },
"upgrade.do_upgrade_failed": {
    "zh-CN": "升级处理失败: {0}",
    "zh-HK": "升級處理失敗: {0}",
    "en-US": "Upgrade processing failed: {0}"
  },
"upgrade.errmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.errmsg_2": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.errmsg_3": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.errmsg_4": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.errmsg_5": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.errmsg_6": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.evt_2ed2b5": {
    "zh-CN": "服务启动成功,请使用浏览器访问服务。",
    "zh-HK": "服務啟動成功,請使用瀏覽器訪問服務。",
    "en-US": "Service started successfully, please access it with a browser"
  },
"upgrade.evt_671658": {
    "zh-CN": "检测到服务退出,正在重新启动......",
    "zh-HK": "檢測到服務退出,正在重新啟動......",
    "en-US": "Service exit detected, restarting..."
  },
"upgrade.evt_6a1f19": {
    "zh-CN": "获取进程列表失败: {0}",
    "zh-HK": "獲取進程列表失敗: {0}",
    "en-US": "Get process list failed: {0}"
  },
"upgrade.evt_7c6847": {
    "zh-CN": "服务启动成功......",
    "zh-HK": "服務啟動成功......",
    "en-US": "Service started successfully......"
  },
"upgrade.evt_c6eaf9": {
    "zh-CN": "正在启动服务......",
    "zh-HK": "正在啟動服務......",
    "en-US": "Starting service......"
  },
"upgrade.fcxweb": {
    "zh-CN": "FcxWeb升级完成",
    "zh-HK": "FcxWeb升級完成",
    "en-US": "FcxWeb upgrade completed"
  },
"upgrade.fcxweb_2": {
    "zh-CN": "FcxWeb 升级完成准备重启",
    "zh-HK": "FcxWeb 升級完成準備重啟",
    "en-US": "FcxWeb upgrade completed, preparing to restart"
  },
"upgrade.fcxweb_3": {
    "zh-CN": "FcxWeb 不支持当前系统架构",
    "zh-HK": "FcxWeb 不支持當前系統架構",
    "en-US": "FcxWeb does not support the current system architecture"
  },
"upgrade.fcxweb_4": {
    "zh-CN": "FcxWeb 退出，准备重启启动",
    "zh-HK": "FcxWeb 退出，準備重啟啟動",
    "en-US": "FcxWeb exited, preparing to restart"
  },
"upgrade.okmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"upgrade.package_found": {
    "zh-CN": "发现FcxWeb升级包: {0}",
    "zh-HK": "發現FcxWeb升級包: {0}",
    "en-US": "FcxWeb upgrade package found: {0}"
  },
"upgrade.remove_package_failed": {
    "zh-CN": "删除升级包失败: {0}",
    "zh-HK": "刪除升級包失敗: {0}",
    "en-US": "Delete upgrade package failed: {0}"
  },
"upgrade.server_exited": {
    "zh-CN": "FcxWeb已正常退出，PID={0}",
    "zh-HK": "FcxWeb已正常退出，PID={0}",
    "en-US": "FcxWeb exited normally, PID={0}"
  },
"upgrade.server_exited_error": {
    "zh-CN": "FcxWeb已退出，PID={0}，错误={1}",
    "zh-HK": "FcxWeb已退出，PID={0}，錯誤={1}",
    "en-US": "FcxWeb exited, PID={0}, error={1}"
  },
"upgrade.server_exited_restart": {
    "zh-CN": "FcxWeb退出，4秒后重新启动",
    "zh-HK": "FcxWeb退出，4秒後重新啟動",
    "en-US": "FcxWeb exited, restarting in 4 seconds"
  },
"upgrade.server_not_running": {
    "zh-CN": "FcxWeb未运行，准备启动",
    "zh-HK": "FcxWeb未運行，準備啟動",
    "en-US": "FcxWeb is not running, preparing to start"
  },
"upgrade.server_path": {
    "zh-CN": "FcxWeb路径: {0}",
    "zh-HK": "FcxWeb路徑: {0}",
    "en-US": "FcxWeb path: {0}"
  },
"upgrade.server_retry": {
    "zh-CN": "4秒后重新尝试启动",
    "zh-HK": "4秒後重新嘗試啟動",
    "en-US": "Retry startup in 4 seconds"
  },
"upgrade.server_running": {
    "zh-CN": "FcxWeb正在运行",
    "zh-HK": "FcxWeb正在運行",
    "en-US": "FcxWeb is running"
  },
"upgrade.server_start_failed": {
    "zh-CN": "FcxWeb启动失败: {0}",
    "zh-HK": "FcxWeb啟動失敗: {0}",
    "en-US": "FcxWeb start failed: {0}"
  },
"upgrade.unzip_failed": {
    "zh-CN": "FcxWeb升级失败: {0}",
    "zh-HK": "FcxWeb升級失敗: {0}",
    "en-US": "FcxWeb upgrade failed: {0}"
  },
"upgrade.warnmsg": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  }
};
