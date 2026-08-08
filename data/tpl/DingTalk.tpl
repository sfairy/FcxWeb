FcxWeb组态监控系统告警消息中心{{if eq  .AlarmLevel 0}}
提示级别:提示
提示设备:{{ .DeviceName }}
提示详情:{{ .AlarmMessage }}
提示时间:{{ .HappenTime.Format "2006-01-02 15:04:05"}}{{else}}{{if eq  .Value "1"}}
告警级别:{{if eq  .AlarmLevel 1}}次要{{else if eq  .AlarmLevel 2}}重要{{else if eq  .AlarmLevel 3}}紧急{{else if eq  .AlarmLevel 4}}致命{{end}}
告警设备:{{ .DeviceName }}
告警详情:{{if eq  .AlarmMessage "device.DeviceStatusOffline"}}设备离线{{else if eq  .AlarmMessage "VideoManager.VideoOffline"}}视频离线{{else}}{{ .AlarmMessage }}{{end}}
告警时间:{{ .HappenTime.Format "2006-01-02 15:04:05"}}{{else}}
恢复级别:{{if eq  .AlarmLevel 1}}次要{{else if eq  .AlarmLevel 2}}重要{{else if eq  .AlarmLevel 3}}紧急{{else if eq  .AlarmLevel 4}}致命{{end}}
恢复设备:{{ .DeviceName }}
恢复详情:{{if eq  .AlarmClearMessage "device.DeviceStatusOnline"}}设备在线{{else if eq  .AlarmClearMessage "VideoManager.VideoOnline"}}视频在线{{else}}{{ .AlarmClearMessage }}{{end}}
恢复时间:{{ .HappenTime.Format "2006-01-02 15:04:05"}}{{end}}{{end}}