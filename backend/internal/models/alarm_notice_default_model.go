// Package models —— ISMServer 逆向还原（报警通知默认值）。
// 依据: legacy/analysis/symbols.json（pclntab 确证 models.EnsureDefaultMailNoticeDisabled、
// disableDefaultMailNoticeParams、isEmptyDefaultMailNotice），
// legacy/analysis/schema.sql（alarm_notice 有 alarm_notice_type / alarm_notice_params / project_uuid）。
package models

// defaultMailNoticeType 邮件通知类型标识（alarm_notice.alarm_notice_type）
const defaultMailNoticeType = "email"

// disableDefaultMailNoticeParams 生成「邮件通知已禁用」的参数 JSON：
// 保留 enabled/enable 开关字段为 false，其余用户配置原样保留（若有）。

// isEmptyDefaultMailNotice 判断通知参数是否为「空/禁用」：
// 空串、空对象、或显式 enabled=false 都视为未启用邮件通知。

// EnsureDefaultMailNoticeDisabled 保证邮件通知默认处于关闭状态（首次启动调用）：
// 遍历 alarm_notice 中 type=email 的配置，对已启用但参数为空/未配收件人的记录，
// 将 enabled 置为 false，避免默认配置误发邮件。
