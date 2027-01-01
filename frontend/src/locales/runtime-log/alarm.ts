// Runtime log localization messages: alarm domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
"alarm.alarm_notice_script_execute": {
    "zh-CN": "{0}，告警通知脚本执行错误：{1}",
    "zh-HK": "{0}，告警通知腳本執行錯誤：{1}",
    "en-US": "{0},Alarm notice script execute error: {1}"
  },
"alarm.evt_17f2ef": {
    "zh-CN": "收件人：{0}，邮件发送失败：{1}",
    "zh-HK": "收件人：{0}，電郵傳送失敗：{1}",
    "en-US": "Email to {0} failed: {1}"
  },
"alarm.evt_17f2ef_2": {
    "zh-CN": "邮件已成功发送给 {0}",
    "zh-HK": "電郵已成功傳送給 {0}",
    "en-US": "Email sent to {0} successfully"
  },
"alarm.evt_f3fbdb": {
    "zh-CN": "查询告警通知脚本失败:",
    "zh-HK": "查詢告警通知腳本失敗:",
    "en-US": "Query alarm notice script failed:"
  },
"triggerAlarm.linkage_recovery_write_failed": {
    "zh-CN": "触发器联动恢复写入失败: project={0}={1}={2}={3}",
    "zh-HK": "觸發器聯動恢復寫入失敗: project={0}={1}={2}={3}",
    "en-US": "Trigger linkage recovery write failed: project={0}, trigger={1}, device={2}, error={3}"
  },
"triggerAlarm.linkage_write_failed": {
    "zh-CN": "触发器联动写入失败: project={0}={1}={2}={3}",
    "zh-HK": "觸發器聯動寫入失敗: project={0}={1}={2}={3}",
    "en-US": "Trigger linkage write failed: project={0}, trigger={1}, device={2}, error={3}"
  },
"triggerAlarm.proactive_exit": {
    "zh-CN": "触发器主动退出",
    "zh-HK": "觸發器主動退出",
    "en-US": "Trigger exited proactively"
  }
};
