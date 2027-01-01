// Package models —— ISMServer 逆向还原。
// 依据: legacy/analysis/symbols.json（pclntab 符号中 models 包导出函数）、legacy/analysis/schema.sql（ism.db）
// 本文件还原各模型的附加导出查询辅助函数（Add/Del/Edit/List/Get 系列）。
package models

import (
	"crypto/rand"
	"math/big"
	"strings"
	"sync"
	"time"

	"gorm.io/gorm"
)

// ==================== 通用小工具 ====================

// StringJoin 用分隔符拼接字符串切片
func StringJoin(sep string, parts []string) string {
	return strings.Join(parts, sep)
}

// RandString 生成指定长度的随机小写字母数字串（用于生成 uuid 等）
func RandString(count int) string {
	const charset = "abcdefghijklmnopqrstuvwxyz0123456789"
	var sb strings.Builder
	for i := 0; i < count; i++ {
		randIndex, err := rand.Int(rand.Reader, big.NewInt(int64(len(charset))))
		if err != nil {
			sb.WriteByte(charset[i%len(charset)])
			continue
		}
		sb.WriteByte(charset[randIndex.Int64()])
	}
	return sb.String()
}

// MaxNum 返回两个 int64 中较大的值
func MaxNum(count, currentCount int64) int64 {
	if count > currentCount {
		return count
	}
	return currentCount
}

// MinNum 返回两个 int64 中较小的值
func MinNum(count, currentCount int64) int64 {
	if count < currentCount {
		return count
	}
	return currentCount
}

// ==================== 连接管理（out_connect_list / MonitorList） ====================

// ==================== 用户（user） ====================

// CheckLogin 校验用户名密码，成功返回用户信息
func CheckLogin(username, password string) (*User, error) {
	var user User
	err := ensureDB().Where("username = ? AND password = ?", username, password).First(&user).Error
	return &user, err
}

// CheckLoginAdminUser 校验管理员账号密码（role 为 admin）
func CheckLoginAdminUser(username, password string) (*User, error) {
	var user User
	err := ensureDB().Where("username = ? AND password = ? AND role = ?", username, password, "admin").First(&user).Error
	return &user, err
}

// CreateUser 新增用户
func CreateUser(user *User) error {
	return ensureDB().Create(user).Error
}

// DeleteUser 按主键删除用户
func DeleteUser(recordID uint) error {
	return ensureDB().Delete(&User{}, recordID).Error
}

// GetAllUsers 查询全部用户
func GetAllUsers() ([]*User, error) {
	var userList []*User
	err := ensureDB().Find(&userList).Error
	return userList, err
}

// GetUserInfo 按主键查询用户
func GetUserInfo(recordID uint) (*User, error) {
	return FindUserByID(recordID)
}

// GetUserInfoByUuid 按 uuid 查询用户
func GetUserInfoByUuid(uuid string) (*User, error) {
	var user User
	err := ensureDB().Where("uuid = ?", uuid).First(&user).Error
	return &user, err
}

// SetUserInfo 更新用户基础信息（不含密码）
func SetUserInfo(user *User) error {
	return ensureDB().Model(user).Select("name", "phone", "email", "avatar", "job", "profile", "role").Updates(user).Error
}

// SetUserPassword 更新用户密码
func SetUserPassword(recordID uint, password string) error {
	return ensureDB().Model(&User{}).Where("id = ?", recordID).Update("password", password).Error
}

// UserAvatarUpdate 更新用户头像
func UserAvatarUpdate(recordID uint, avatar string) error {
	return ensureDB().Model(&User{}).Where("id = ?", recordID).Update("avatar", avatar).Error
}

// GetSystemUserForDeviceBinding 查询允许设备绑定的系统用户
func GetSystemUserForDeviceBinding() ([]*User, error) {
	var userList []*User
	err := ensureDB().Where("device_bind_enabled = ?", true).Find(&userList).Error
	return userList, err
}

// DeviceBindingAllowed 判断用户是否允许设备绑定
func DeviceBindingAllowed(user *User) bool {
	return user != nil && user.DeviceBindEnabled
}

// FindUserDevicePermission 查询用户在设备维度的权限（基于 user.role 关联 roles_list.role_name）
func FindUserDevicePermission(uuid string) (*RolesList, error) {
	var user User
	if err := ensureDB().Where("uuid = ?", uuid).First(&user).Error; err != nil {
		return nil, err
	}
	var rolesList RolesList
	err := ensureDB().Where("role_name = ?", user.Role).First(&rolesList).Error
	return &rolesList, err
}

// ==================== API Token（user_api_access_token） ====================

// CreateAPIToken 创建 API 访问令牌
func CreateAPIToken(userApiAccessToken *UserApiAccessToken) error {
	return ensureDB().Create(userApiAccessToken).Error
}

// DelAPIToken 按主键删除 API 访问令牌
func DelAPIToken(recordID uint) error {
	return ensureDB().Delete(&UserApiAccessToken{}, recordID).Error
}

// GetAPITokenList 分页查询 API 访问令牌列表
func GetAPITokenList(page, size int, adminUuid string) ([]*UserApiAccessToken, int64, error) {
	filters := map[string]interface{}{}
	if adminUuid != "" {
		filters["admin_uuid"] = adminUuid
	}
	return ListUserApiAccessToken(page, size, filters)
}

// ==================== 项目（project_lists） ====================

// CheckProjectLogin 校验项目用户登录
func CheckProjectLogin(username, password string) (*ProjectUser, error) {
	var projectUser ProjectUser
	err := ensureDB().Where("username = ? AND password = ?", username, password).First(&projectUser).Error
	return &projectUser, err
}

// CheckProjectUserLogin 校验项目子用户登录
func CheckProjectUserLogin(username, password, projectUuid string) (*ProjectUser, error) {
	var projectUser ProjectUser
	err := ensureDB().Where("username = ? AND password = ? AND project_uuid = ?", username, password, projectUuid).First(&projectUser).Error
	return &projectUser, err
}

// CheckProjectUsername 检查项目内用户名是否已存在
func CheckProjectUsername(username, projectUuid string) (bool, error) {
	var count int64
	err := ensureDB().Model(&ProjectUser{}).Where("username = ? AND project_uuid = ?", username, projectUuid).Count(&count).Error
	return count > 0, err
}

// GetProjectUserInfo 按主键查询项目用户
func GetProjectUserInfo(recordID uint) (*ProjectUser, error) {
	return FindProjectUserByID(recordID)
}

// GetProjectUserProjectUuid 查询项目用户所属项目 uuid
func GetProjectUserProjectUuid(recordID uint) (string, error) {
	uuidValue, err := FindProjectUserByID(recordID)
	if err != nil {
		return "", err
	}
	return uuidValue.ProjectUuid, nil
}

// SetProjectUserInfo 更新项目用户基础信息（不含密码）
func SetProjectUserInfo(projectUser *ProjectUser) error {
	return ensureDB().Model(projectUser).Select("name", "phone", "email", "avatar", "job", "profile", "role").Updates(projectUser).Error
}

// SetProjectUserPassword 更新项目用户密码
func SetProjectUserPassword(recordID uint, password string) error {
	return ensureDB().Model(&ProjectUser{}).Where("id = ?", recordID).Update("password", password).Error
}

// UserProjectAvatarUpdate 更新项目用户头像
func UserProjectAvatarUpdate(recordID uint, avatar string) error {
	return ensureDB().Model(&ProjectUser{}).Where("id = ?", recordID).Update("avatar", avatar).Error
}

// GetProjectUserForDeviceBinding 查询允许设备绑定的项目用户
func GetProjectUserForDeviceBinding() ([]*ProjectUser, error) {
	var projectUserList []*ProjectUser
	err := ensureDB().Where("device_bind_enabled = ?", true).Find(&projectUserList).Error
	return projectUserList, err
}

// SetProjectUserDeviceBinding 更新项目用户的设备绑定开关与证书信息
func SetProjectUserDeviceBinding(recordID uint, enabled bool, fingerprint, serial string, expiresAt time.Time) error {
	return ensureDB().Model(&ProjectUser{}).Where("id = ?", recordID).Updates(map[string]interface{}{
		"device_bind_enabled":     enabled,
		"device_cert_fingerprint": fingerprint,
		"device_cert_serial":      serial,
		"device_cert_expires_at":  expiresAt,
	}).Error
}

// BindSystemUserDeviceBinding 绑定系统用户与设备证书信息
func BindSystemUserDeviceBinding(recordID uint, fingerprint, serial string, expiresAt time.Time) error {
	return ensureDB().Model(&User{}).Where("id = ?", recordID).Updates(map[string]interface{}{
		"device_cert_fingerprint": fingerprint,
		"device_cert_serial":      serial,
		"device_cert_expires_at":  expiresAt,
	}).Error
}

// ==================== 系统角色（roles_list） ====================

// CreateSystemRole 新增系统角色
func CreateSystemRole(rolesList *RolesList) error {
	return ensureDB().Create(rolesList).Error
}

// DeleteSystemRole 按主键删除系统角色
func DeleteSystemRole(recordID uint) error {
	return ensureDB().Delete(&RolesList{}, recordID).Error
}

// EditSystemRole 按主键更新系统角色
func EditSystemRole(rolesList *RolesList) error {
	return ensureDB().Save(rolesList).Error
}

// SystemRoleList 查询全部系统角色列表（分页）
func SystemRoleList(page, size int) ([]*RolesList, int64, error) {
	return ListRolesList(page, size, nil)
}

// ==================== 系统日志（system_journal） ====================

// WriteJournalModel 写入一条系统日志
func WriteJournalModel(systemJournal *SystemJournal) error {
	return ensureDB().Create(systemJournal).Error
}

// GetJournalList 分页查询系统日志列表
func GetJournalList(page, size int, projectUuid, journalType string) ([]*SystemJournal, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	if journalType != "" {
		filters["journal_type"] = journalType
	}
	return ListSystemJournal(page, size, filters)
}

// ==================== 项目列表（project_lists） ====================

// ProjectSingleModel 按主键查询单个项目
func ProjectSingleModel(recordID uint) (*ProjectLists, error) {
	return FindProjectListsByID(recordID)
}

// ==================== 报警（devices_alarm_list / alarm_trigger / alarm_notice） ====================

// AlarmUpdate 更新报警记录（如确认、解除）
func AlarmUpdate(devicesAlarmList *DevicesAlarmList) error {
	return ensureDB().Save(devicesAlarmList).Error
}

// AlarmShield 屏蔽报警（写入屏蔽时间等字段由调用方在对象上设置）
func AlarmShield(devicesAlarmList *DevicesAlarmList) error {
	return ensureDB().Save(devicesAlarmList).Error
}

// GetCurrentAlarmList 查询当前未解除的报警列表
func GetCurrentAlarmList(projectUuid string) ([]*DevicesAlarmList, error) {
	var devicesAlarmListList []*DevicesAlarmList
	tx := ensureDB().Model(&DevicesAlarmList{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	err := tx.Find(&devicesAlarmListList).Error
	return devicesAlarmListList, err
}

// GetCurrentShieldAlarmList 查询当前处于屏蔽状态的报警列表（未解除即视为待处理，屏蔽状态由上层判断）
func GetCurrentShieldAlarmList(projectUuid string) ([]*DevicesAlarmList, error) {
	var devicesAlarmListList []*DevicesAlarmList
	tx := ensureDB().Model(&DevicesAlarmList{}).Where("clear_time IS NULL OR clear_time = '0001-01-01 00:00:00'")
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	err := tx.Find(&devicesAlarmListList).Error
	return devicesAlarmListList, err
}

// GetAlarmHistoryList 分页查询历史报警列表
func GetAlarmHistoryList(page, size int, projectUuid string) ([]*DevicesAlarmList, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListDevicesAlarmList(page, size, filters)
}

// AlarmTriggerAdd 新增报警触发器
func AlarmTriggerAdd(alarmTrigger *AlarmTrigger) error {
	return ensureDB().Create(alarmTrigger).Error
}

// AlarmTriggerEdit 更新报警触发器
func AlarmTriggerEdit(alarmTrigger *AlarmTrigger) error {
	return ensureDB().Save(alarmTrigger).Error
}

// AlarmTriggerDel 按主键删除报警触发器
func AlarmTriggerDel(recordID uint) error {
	return ensureDB().Delete(&AlarmTrigger{}, recordID).Error
}

// AlarmTriggerGetAll 查询全部报警触发器
func AlarmTriggerGetAll() ([]*AlarmTrigger, error) {
	var alarmTriggerList []*AlarmTrigger
	err := ensureDB().Find(&alarmTriggerList).Error
	return alarmTriggerList, err
}

// AlarmNoticeGetAll 查询全部报警通知配置
func AlarmNoticeGetAll() ([]*AlarmNotice, error) {
	var alarmNoticeList []*AlarmNotice
	err := ensureDB().Find(&alarmNoticeList).Error
	return alarmNoticeList, err
}

// AlarmNoticeUpdate 更新报警通知配置
func AlarmNoticeUpdate(alarmNotice *AlarmNotice) error {
	return ensureDB().Save(alarmNotice).Error
}

// ==================== 设备（devices_model） ====================

// GetAllDevices 查询全部设备
func GetAllDevices(projectUuid string) ([]*DevicesModel, error) {
	var devicesModelList []*DevicesModel
	tx := ensureDB().Model(&DevicesModel{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	err := tx.Find(&devicesModelList).Error
	return devicesModelList, err
}

// GetAllDevicesByPermission 按权限过滤查询设备（简化为项目内全部设备）
func GetAllDevicesByPermission(projectUuid string) ([]*DevicesModel, error) {
	return GetAllDevices(projectUuid)
}

// SetDeviceEnable 设置设备采集启用/禁用（更新 monitor_list 的 is_enable）
func SetDeviceEnable(deviceUuid string, enabled bool) error {
	number := 0
	if enabled {
		number = 1
	}
	return ensureDB().Model(&MonitorList{}).Where("uuid = ?", deviceUuid).Update("is_enable", number).Error
}

// DelAllDevices 按项目删除全部设备
func DelAllDevices(projectUuid string) error {
	return ensureDB().Where("project_uuid = ?", projectUuid).Delete(&DevicesModel{}).Error
}

// DeviceModelBelongsToProject 判断设备是否属于指定项目
func DeviceModelBelongsToProject(deviceId uint, projectUuid string) (bool, error) {
	var count int64
	err := ensureDB().Model(&DevicesModel{}).Where("id = ? AND project_uuid = ?", deviceId, projectUuid).Count(&count).Error
	return count > 0, err
}

// GetDeviceNamesByProject 查询项目内设备名列表
func GetDeviceNamesByProject(projectUuid string) ([]string, error) {
	var names []string
	err := ensureDB().Model(&DevicesModel{}).Where("project_uuid = ?", projectUuid).Pluck("name", &names).Error
	return names, err
}

// GetDeviceData 按主键查询设备数据
func GetDeviceData(recordID uint) (*DevicesModel, error) {
	return FindDevicesModelByID(recordID)
}

// AddDeviceOrZone 新增设备或分组
func AddDeviceOrZone(devicesModel *DevicesModel) error {
	return ensureDB().Create(devicesModel).Error
}

// DelDeviceOrZone 按主键删除设备或分组
func DelDeviceOrZone(recordID uint) error {
	return ensureDB().Delete(&DevicesModel{}, recordID).Error
}

// UpdateDeviceOrZone 更新设备或分组
func UpdateDeviceOrZone(devicesModel *DevicesModel) error {
	return ensureDB().Save(devicesModel).Error
}

// GetSupportDeviceList 查询支持的设备类型列表
func GetSupportDeviceList() ([]*DevicesSupportList, error) {
	var devicesSupportListList []*DevicesSupportList
	err := ensureDB().Find(&devicesSupportListList).Error
	return devicesSupportListList, err
}

// ==================== 实时数据（device_real_data） ====================

// GetRealData 按主键查询设备实时数据
func GetRealData(recordID uint) (*DeviceRealData, error) {
	return FindDeviceRealDataByID(recordID)
}

// GetRealDataByUuid 按设备 uuid 查询实时数据
func GetRealDataByUuid(uuid string) ([]*DeviceRealData, error) {
	var deviceRealDataList []*DeviceRealData
	err := ensureDB().Where("uuid = ?", uuid).Find(&deviceRealDataList).Error
	return deviceRealDataList, err
}

// ==================== 运行时日志（runtime_log_event） ====================

// QueryRuntimeLogEvents 查询运行时日志事件（支持模块、状态、时间范围过滤）
func QueryRuntimeLogEvents(module, status string, start, end time.Time) ([]*RuntimeLogEvent, error) {
	var runtimeLogEventList []*RuntimeLogEvent
	tx := ensureDB().Model(&RuntimeLogEvent{})
	if module != "" {
		tx = tx.Where("module = ?", module)
	}
	if status != "" {
		tx = tx.Where("status = ?", status)
	}
	if !start.IsZero() {
		tx = tx.Where("last_seen_at >= ?", start)
	}
	if !end.IsZero() {
		tx = tx.Where("last_seen_at <= ?", end)
	}
	err := tx.Order("last_seen_at DESC").Find(&runtimeLogEventList).Error
	return runtimeLogEventList, err
}

// GetRuntimeLogModules 查询运行时日志涉及的模块列表
func GetRuntimeLogModules() ([]string, error) {
	var modules []string
	err := ensureDB().Model(&RuntimeLogEvent{}).Distinct().Pluck("module", &modules).Error
	return modules, err
}

// DeleteRuntimeLogEventsBefore 删除指定时间之前最后出现时间的运行时日志
func DeleteRuntimeLogEventsBefore(timestamp time.Time) error {
	return ensureDB().Where("last_seen_at < ?", timestamp).Delete(&RuntimeLogEvent{}).Error
}

// ==================== 数据配方运行时（data_recipe_runtime） ====================

// GetDataRecipeRuntime 查询数据配方运行时快照
func GetDataRecipeRuntime() (*DataRecipeRuntime, error) {
	var dataRecipeRuntime DataRecipeRuntime
	err := ensureDB().First(&dataRecipeRuntime).Error
	return &dataRecipeRuntime, err
}

// SetDataRecipeRuntime 更新数据配方运行时快照
func SetDataRecipeRuntime(dataRecipeRuntime *DataRecipeRuntime) error {
	return ensureDB().Save(dataRecipeRuntime).Error
}

// ==================== GB28181 通道分析（gb28181_channel_analysis） ====================

// GetGB28181ChannelAnalysis 按主键查询 GB28181 通道分析配置
func GetGB28181ChannelAnalysis(recordID uint) (*Gb28181ChannelAnalysis, error) {
	return FindGb28181ChannelAnalysisByID(recordID)
}

// ListGB28181ChannelAnalyses 分页查询 GB28181 通道分析配置
func ListGB28181ChannelAnalyses(page, size int, projectUuid string) ([]*Gb28181ChannelAnalysis, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListGb28181ChannelAnalysis(page, size, filters)
}

// ListEnabledGB28181ChannelAnalyses 查询启用状态的 GB28181 通道分析配置
func ListEnabledGB28181ChannelAnalyses() ([]*Gb28181ChannelAnalysis, error) {
	var gb28181ChannelAnalysisList []*Gb28181ChannelAnalysis
	err := ensureDB().Where("enabled = ?", true).Find(&gb28181ChannelAnalysisList).Error
	return gb28181ChannelAnalysisList, err
}

// UpsertGB28181ChannelAnalysis 按通道编码写入或更新 GB28181 通道分析配置
func UpsertGB28181ChannelAnalysis(gb28181ChannelAnalysis *Gb28181ChannelAnalysis) error {
	return ensureDB().Save(gb28181ChannelAnalysis).Error
}

// DeleteGB28181ChannelAnalysis 按主键删除 GB28181 通道分析配置
func DeleteGB28181ChannelAnalysis(recordID uint) error {
	return ensureDB().Delete(&Gb28181ChannelAnalysis{}, recordID).Error
}

// ==================== 报表查询方案（report_query_scheme） ====================

// SaveReportQueryScheme 保存报表查询方案（存在则更新）
func SaveReportQueryScheme(reportQueryScheme *ReportQueryScheme) error {
	return ensureDB().Save(reportQueryScheme).Error
}

// DeleteReportQueryScheme 按主键删除报表查询方案
func DeleteReportQueryScheme(recordID uint) error {
	return ensureDB().Delete(&ReportQueryScheme{}, recordID).Error
}

// GetReportQuerySchemeList 分页查询报表查询方案列表
func GetReportQuerySchemeList(page, size int, projectUuid string) ([]*ReportQueryScheme, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListReportQueryScheme(page, size, filters)
}

// ==================== 报表模板（report_templete / sql_report_templete） ====================

// AddReportTemplete 新增报表模板
func AddReportTemplete(reportTemplete *ReportTemplete) error {
	return ensureDB().Create(reportTemplete).Error
}

// EditReportTemplete 更新报表模板
func EditReportTemplete(reportTemplete *ReportTemplete) error {
	return ensureDB().Save(reportTemplete).Error
}

// DelReportTemplete 按主键删除报表模板
func DelReportTemplete(recordID uint) error {
	return ensureDB().Delete(&ReportTemplete{}, recordID).Error
}

// GetReportTemplete 按主键查询报表模板
func GetReportTemplete(recordID uint) (*ReportTemplete, error) {
	return FindReportTempleteByID(recordID)
}

// AddSQLReportTemplete 新增 SQL 报表模板
func AddSQLReportTemplete(sqlReportTemplete *SqlReportTemplete) error {
	return ensureDB().Create(sqlReportTemplete).Error
}

// EditSQLReportTemplete 更新 SQL 报表模板
func EditSQLReportTemplete(sqlReportTemplete *SqlReportTemplete) error {
	return ensureDB().Save(sqlReportTemplete).Error
}

// DelSQLReportTemplete 按主键删除 SQL 报表模板
func DelSQLReportTemplete(recordID uint) error {
	return ensureDB().Delete(&SqlReportTemplete{}, recordID).Error
}

// GetSQLReportTemplete 按主键查询 SQL 报表模板
func GetSQLReportTemplete(recordID uint) (*SqlReportTemplete, error) {
	return FindSqlReportTempleteByID(recordID)
}

// ==================== 脚本（ism_script） ====================

// AddScript 新增脚本
func AddScript(ismScript *IsmScript) error {
	return ensureDB().Create(ismScript).Error
}

// EditScript 更新脚本
func EditScript(ismScript *IsmScript) error {
	return ensureDB().Save(ismScript).Error
}

// DelScript 按主键删除脚本
func DelScript(recordID uint) error {
	return ensureDB().Delete(&IsmScript{}, recordID).Error
}

// GetScriptList 分页查询脚本列表
func GetScriptList(page, size int, projectUuid string) ([]*IsmScript, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListIsmScript(page, size, filters)
}

// ModelDisableScript 禁用脚本（按脚本 uuid）
func ModelDisableScript(scriptUuid string) error {
	return ensureDB().Model(&IsmScript{}).Where("script_uuid = ?", scriptUuid).Update("is_disable", 1).Error
}

// ==================== 数据接口（system_data_interface） ====================

// AddSystemDataInterface 新增系统数据接口
func AddSystemDataInterface(i *SystemDataInterface) error {
	return ensureDB().Create(i).Error
}

// EditSystemDataInterface 更新系统数据接口
func EditSystemDataInterface(i *SystemDataInterface) error {
	return ensureDB().Save(i).Error
}

// DelSystemDataInterface 按主键删除系统数据接口
func DelSystemDataInterface(recordID uint) error {
	return ensureDB().Delete(&SystemDataInterface{}, recordID).Error
}

// GetSystemDataInterface 按主键查询系统数据接口
func GetSystemDataInterface(recordID uint) (*SystemDataInterface, error) {
	return FindSystemDataInterfaceByID(recordID)
}

// ==================== 任务计划（task_plan_list） ====================

// AddTaskPlan 新增任务计划
func AddTaskPlan(taskPlanList *TaskPlanList) error {
	return ensureDB().Create(taskPlanList).Error
}

// EditTaskPlan 更新任务计划
func EditTaskPlan(taskPlanList *TaskPlanList) error {
	return ensureDB().Save(taskPlanList).Error
}

// DelTaskPlan 按主键删除任务计划
func DelTaskPlan(recordID uint) error {
	return ensureDB().Delete(&TaskPlanList{}, recordID).Error
}

// GetTaskPlanList 分页查询任务计划列表
func GetTaskPlanList(page, size int, projectUuid string) ([]*TaskPlanList, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListTaskPlanList(page, size, filters)
}

// ==================== 系统镜像（system_imge） ====================

// SystemImageInsert 新增系统镜像记录
func SystemImageInsert(img *SystemImge) error {
	return ensureDB().Create(img).Error
}

// SystemImageList 查询系统镜像列表（全量，分页）
func SystemImageList(page, size int) ([]*SystemImge, int64, error) {
	return ListSystemImge(page, size, nil)
}

// SystemImageDel 按主键删除系统镜像记录
func SystemImageDel(recordID uint) error {
	return ensureDB().Delete(&SystemImge{}, recordID).Error
}

// ==================== 静态数据（static_data / custom_data） ====================

// StaticDataAdd 新增静态数据
func StaticDataAdd(staticData *StaticData) error {
	return ensureDB().Create(staticData).Error
}

// StaticDataEdit 更新静态数据
func StaticDataEdit(staticData *StaticData) error {
	return ensureDB().Save(staticData).Error
}

// StaticDataDel 按主键删除静态数据
func StaticDataDel(recordID uint) error {
	return ensureDB().Delete(&StaticData{}, recordID).Error
}

// StaticDataList 分页查询静态数据列表
func StaticDataList(page, size int, projectUuid string) ([]*StaticData, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListStaticData(page, size, filters)
}

// CustomDataAdd 新增自定义数据
func CustomDataAdd(customData *CustomData) error {
	return ensureDB().Create(customData).Error
}

// CustomDataEdit 更新自定义数据
func CustomDataEdit(customData *CustomData) error {
	return ensureDB().Save(customData).Error
}

// CustomDataDel 按主键删除自定义数据
func CustomDataDel(recordID uint) error {
	return ensureDB().Delete(&CustomData{}, recordID).Error
}

// CustomDataList 分页查询自定义数据列表
func CustomDataList(page, size int, projectUuid string) ([]*CustomData, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListCustomData(page, size, filters)
}

// ==================== 流程定义（flow_definition） ====================

// GetFlowDefinition 按主键查询流程定义
func GetFlowDefinition(recordID uint) (*FlowDefinition, error) {
	return FindFlowDefinitionByID(recordID)
}

// GetFlowDefinitions 查询全部流程定义
func GetFlowDefinitions() ([]*FlowDefinition, error) {
	var flowDefinitionList []*FlowDefinition
	err := ensureDB().Find(&flowDefinitionList).Error
	return flowDefinitionList, err
}

// ==================== 视频（project_video_list / gb28181_position） ====================

// GetAllVideoList 查询项目下全部视频通道
func GetAllVideoList(projectUuid string) ([]*ProjectVideoList, error) {
	var projectVideoListList []*ProjectVideoList
	tx := ensureDB().Model(&ProjectVideoList{})
	if projectUuid != "" {
		tx = tx.Where("project_uuid = ?", projectUuid)
	}
	err := tx.Find(&projectVideoListList).Error
	return projectVideoListList, err
}

// GetProjectVideoList 按主键查询视频通道
func GetProjectVideoList(recordID uint) (*ProjectVideoList, error) {
	return FindProjectVideoListByID(recordID)
}

// VideoAdd 新增视频通道
func VideoAdd(projectVideoList *ProjectVideoList) error {
	return ensureDB().Create(projectVideoList).Error
}

// VideoUpdate 更新视频通道
func VideoUpdate(projectVideoList *ProjectVideoList) error {
	return ensureDB().Save(projectVideoList).Error
}

// VideoDel 按主键删除视频通道
func VideoDel(recordID uint) error {
	return ensureDB().Delete(&ProjectVideoList{}, recordID).Error
}

// VideoGetInfo 按主键查询视频通道详情
func VideoGetInfo(recordID uint) (*ProjectVideoList, error) {
	return FindProjectVideoListByID(recordID)
}

// GetVideoAlarmHistoryList 分页查询视频报警历史
func GetVideoAlarmHistoryList(page, size int, projectUuid string) ([]*VideoAlarmRecords, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListVideoAlarmRecords(page, size, filters)
}

// ==================== 系统数据模型（system_data_model / system_data_templete） ====================

// GetSystemDataList 分页查询系统数据模型列表
func GetSystemDataList(page, size int, projectUuid string) ([]*SystemDataModel, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListSystemDataModel(page, size, filters)
}

// AddTempleteData 新增系统数据模板
func AddTempleteData(systemDataTemplete *SystemDataTemplete) error {
	return ensureDB().Create(systemDataTemplete).Error
}

// EditTempleteData 更新系统数据模板
func EditTempleteData(systemDataTemplete *SystemDataTemplete) error {
	return ensureDB().Save(systemDataTemplete).Error
}

// DelTempleteData 按主键删除系统数据模板
func DelTempleteData(recordID uint) error {
	return ensureDB().Delete(&SystemDataTemplete{}, recordID).Error
}

// GetTempleteData 按主键查询系统数据模板
func GetTempleteData(recordID uint) (*SystemDataTemplete, error) {
	return FindSystemDataTempleteByID(recordID)
}

// ==================== 显示模型（display_models 等） ====================

// DisplayModelList 分页查询组态模型列表
func DisplayModelList(page, size int, projectUuid string) ([]*DisplayModels, int64, error) {
	filters := map[string]interface{}{}
	if projectUuid != "" {
		filters["project_uuid"] = projectUuid
	}
	return ListDisplayModels(page, size, filters)
}

// DisplayModelGet 按主键查询组态模型
func DisplayModelGet(recordID uint) (*DisplayModels, error) {
	return FindDisplayModelsByID(recordID)
}

// DisplayModelAdd 新增组态模型
func DisplayModelAdd(displayModels *DisplayModels) error {
	return ensureDB().Create(displayModels).Error
}

// DisplayModelUpdate 更新组态模型
func DisplayModelUpdate(displayModels *DisplayModels) error {
	return ensureDB().Save(displayModels).Error
}

// DisplayModelDel 按主键删除组态模型
func DisplayModelDel(recordID uint) error {
	return ensureDB().Delete(&DisplayModels{}, recordID).Error
}

// DisplayModelAddUser 为组态模型添加关联用户
func DisplayModelAddUser(displayModelsUserList *DisplayModelsUserList) error {
	return ensureDB().Create(displayModelsUserList).Error
}

// DisplayModelDelUser 删除组态模型关联用户
func DisplayModelDelUser(recordID uint) error {
	return ensureDB().Delete(&DisplayModelsUserList{}, recordID).Error
}

// DisplayModelGetUser 按主键查询组态模型关联用户
func DisplayModelGetUser(recordID uint) (*DisplayModelsUserList, error) {
	return FindDisplayModelsUserListByID(recordID)
}

// DisplayUserModelList 分页查询组态模型用户关联列表
func DisplayUserModelList(page, size int, userUuid string) ([]*DisplayModelsUserList, int64, error) {
	filters := map[string]interface{}{}
	if userUuid != "" {
		filters["user_uuid"] = userUuid
	}
	return ListDisplayModelsUserList(page, size, filters)
}

// GetDisplayAllUsers 查询组态用户关联的全部用户 uuid
func GetDisplayAllUsers() ([]string, error) {
	var uuids []string
	err := ensureDB().Model(&DisplayModelsUserList{}).Distinct().Pluck("user_uuid", &uuids).Error
	return uuids, err
}

// DisplayModelLayerGet 按主键查询组态图层
func DisplayModelLayerGet(recordID uint) (*DisplayModelLayer, error) {
	return FindDisplayModelLayerByID(recordID)
}

// DisplayModelLayerGetLogin 按图层 uuid 查询组态图层（图层以 model_id + page_id 定位，此处按 model_id 查询）
func DisplayModelLayerGetLogin(modelId string) (*DisplayModelLayer, error) {
	var displayModelLayer DisplayModelLayer
	err := ensureDB().Where("model_id = ?", modelId).First(&displayModelLayer).Error
	return &displayModelLayer, err
}

// DisplayModelLayerGetLogin 的分页版本：按组态模型查询图层列表
func DisplayModelLayerPageGet(modelId string) ([]*DisplayModelLayer, error) {
	var displayModelLayerList []*DisplayModelLayer
	err := ensureDB().Where("model_id = ?", modelId).Order("sort_order ASC").Find(&displayModelLayerList).Error
	return displayModelLayerList, err
}

// DisplayModelLayerUpdate 更新组态图层
func DisplayModelLayerUpdate(displayModelLayer *DisplayModelLayer) error {
	return ensureDB().Save(displayModelLayer).Error
}

// DisplayModelLayerCopy 复制组态图层（按主键读取后新建副本）
func DisplayModelLayerCopy(recordID uint) (*DisplayModelLayer, error) {
	copyValue, err := FindDisplayModelLayerByID(recordID)
	if err != nil {
		return nil, err
	}
	copyValue.ID = 0
	if err := ensureDB().Create(copyValue).Error; err != nil {
		return nil, err
	}
	return copyValue, nil
}

// ==================== 项目菜单（project_menu_config） ====================

// GetProjectMenuConfig 查询项目菜单配置
func GetProjectMenuConfig(projectUuid string) (*ProjectMenuConfig, error) {
	var projectMenuConfig ProjectMenuConfig
	err := ensureDB().Where("project_uuid = ?", projectUuid).First(&projectMenuConfig).Error
	return &projectMenuConfig, err
}

// SaveProjectMenuConfig 保存项目菜单配置（存在则更新）
func SaveProjectMenuConfig(projectMenuConfig *ProjectMenuConfig) error {
	return ensureDB().Save(projectMenuConfig).Error
}

// GetAllProjectMenus 查询全部项目菜单配置
func GetAllProjectMenus() ([]*ProjectMenuConfig, error) {
	var projectMenuConfigList []*ProjectMenuConfig
	err := ensureDB().Find(&projectMenuConfigList).Error
	return projectMenuConfigList, err
}

// ==================== 维护工单关联（maintenance_work_order_alarm） ====================

// AttachAlarmWorkOrders 批量关联报警与工单（按工单 uuid 复制报警快照）
func AttachAlarmWorkOrders(workOrderUuid string, alarms []*DevicesAlarmList) error {
	if len(alarms) == 0 {
		return nil
	}
	alarmRows := make([]MaintenanceWorkOrderAlarm, 0, len(alarms))
	for _, ordersValue := range alarms {
		alarmRows = append(alarmRows, MaintenanceWorkOrderAlarm{
			Uuid:          RandString(16),
			ProjectUuid:   ordersValue.ProjectUuid,
			WorkOrderUuid: workOrderUuid,
			AlarmId:       int(ordersValue.ID),
			AlarmName:     ordersValue.AlarmName,
			AlarmMessage:  ordersValue.AlarmMessage,
			AlarmLevel:    ordersValue.AlarmLevel,
			HappenTime:    ordersValue.HappenTime,
		})
	}
	return ensureDB().Create(&alarmRows).Error
}

// AttachWorkOrderAlarms 查询工单关联的报警记录
func AttachWorkOrderAlarms(workOrderUuid string) ([]*MaintenanceWorkOrderAlarm, error) {
	var maintenanceWorkOrderAlarmList []*MaintenanceWorkOrderAlarm
	err := ensureDB().Where("work_order_uuid = ?", workOrderUuid).Find(&maintenanceWorkOrderAlarmList).Error
	return maintenanceWorkOrderAlarmList, err
}

// ==================== 数据库维护 ====================

// CheckAllTables 检查核心表是否存在（按 schema.sql 中的表名逐一验证）
func CheckAllTables(tables []string) (map[string]bool, error) {
	tablesResult := make(map[string]bool, len(tables))
	for _, tablesValue := range tables {
		operationSucceeded := ensureDB().Migrator().HasTable(tablesValue)
		tablesResult[tablesValue] = operationSucceeded
	}
	return tablesResult, nil
}

// ReconnectDbServer 重新打开默认路径的数据库连接
func ReconnectDbServer() (*gorm.DB, error) {
	DB = nil
	dbOnce = sync.Once{}
	return InitDB(DefaultDBPath())
}
