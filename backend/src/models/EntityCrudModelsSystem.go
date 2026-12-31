// 按业务域拆分自 EntityCrud.go，保持全部对外符号与行为不变。
package models

func (outConnectList *OutConnectList) Create() error {
	return ensureDB().Create(outConnectList).Error
}

// Update 按主键全量更新 OutConnectList 记录
func (outConnectList *OutConnectList) Update() error {
	return ensureDB().Save(outConnectList).Error
}

// Delete 按主键删除 OutConnectList 记录
func (outConnectList *OutConnectList) Delete() error {
	return ensureDB().Delete(outConnectList).Error
}

// FindOutConnectListByID 按主键查询 OutConnectList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindOutConnectListByID(recordID interface{}) (*OutConnectList, error) {
	var outConnectList OutConnectList
	err := ensureDB().Where("id = ?", recordID).First(&outConnectList).Error
	return &outConnectList, err
}

// ListOutConnectList 分页查询 OutConnectList 列表，filters 为可选条件，total 为满足条件的总条数
func ListOutConnectList(page, size int, filters map[string]interface{}) ([]*OutConnectList, int64, error) {
	var outConnectListList []*OutConnectList
	var total int64
	tx := applyFilters(ensureDB().Model(&OutConnectList{}), filters)
	if err := listPage(tx, page, size, &outConnectListList, &total); err != nil {
		return nil, 0, err
	}
	return outConnectListList, total, nil
}

// Create 新增一条 RedundancyHeartbeat 记录
func (redundancyHeartbeat *RedundancyHeartbeat) Create() error {
	return ensureDB().Create(redundancyHeartbeat).Error
}

// Update 按主键全量更新 RedundancyHeartbeat 记录
func (redundancyHeartbeat *RedundancyHeartbeat) Update() error {
	return ensureDB().Save(redundancyHeartbeat).Error
}

// Delete 按主键删除 RedundancyHeartbeat 记录
func (redundancyHeartbeat *RedundancyHeartbeat) Delete() error {
	return ensureDB().Delete(redundancyHeartbeat).Error
}

// FindRedundancyHeartbeatByID 按主键查询 RedundancyHeartbeat 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRedundancyHeartbeatByID(recordID interface{}) (*RedundancyHeartbeat, error) {
	var redundancyHeartbeat RedundancyHeartbeat
	err := ensureDB().Where("id = ?", recordID).First(&redundancyHeartbeat).Error
	return &redundancyHeartbeat, err
}

// ListRedundancyHeartbeat 分页查询 RedundancyHeartbeat 列表，filters 为可选条件，total 为满足条件的总条数
func ListRedundancyHeartbeat(page, size int, filters map[string]interface{}) ([]*RedundancyHeartbeat, int64, error) {
	var redundancyHeartbeatList []*RedundancyHeartbeat
	var total int64
	tx := applyFilters(ensureDB().Model(&RedundancyHeartbeat{}), filters)
	if err := listPage(tx, page, size, &redundancyHeartbeatList, &total); err != nil {
		return nil, 0, err
	}
	return redundancyHeartbeatList, total, nil
}

// Create 新增一条 RolesList 记录
func (rolesList *RolesList) Create() error {
	return ensureDB().Create(rolesList).Error
}

// Update 按主键全量更新 RolesList 记录
func (rolesList *RolesList) Update() error {
	return ensureDB().Save(rolesList).Error
}

// Delete 按主键删除 RolesList 记录
func (rolesList *RolesList) Delete() error {
	return ensureDB().Delete(rolesList).Error
}

// FindRolesListByID 按主键查询 RolesList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindRolesListByID(recordID interface{}) (*RolesList, error) {
	var rolesList RolesList
	err := ensureDB().Where("id = ?", recordID).First(&rolesList).Error
	return &rolesList, err
}

// ListRolesList 分页查询 RolesList 列表，filters 为可选条件，total 为满足条件的总条数
func ListRolesList(page, size int, filters map[string]interface{}) ([]*RolesList, int64, error) {
	var rolesListList []*RolesList
	var total int64
	tx := applyFilters(ensureDB().Model(&RolesList{}), filters)
	if err := listPage(tx, page, size, &rolesListList, &total); err != nil {
		return nil, 0, err
	}
	return rolesListList, total, nil
}

// ==================== taskPlanModel ====================

// Create 新增一条 TaskPlanList 记录
func (taskPlanList *TaskPlanList) Create() error {
	return ensureDB().Create(taskPlanList).Error
}

// Update 按主键全量更新 TaskPlanList 记录
func (taskPlanList *TaskPlanList) Update() error {
	return ensureDB().Save(taskPlanList).Error
}

// Delete 按主键删除 TaskPlanList 记录
func (taskPlanList *TaskPlanList) Delete() error {
	return ensureDB().Delete(taskPlanList).Error
}

// FindTaskPlanListByID 按主键查询 TaskPlanList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindTaskPlanListByID(recordID interface{}) (*TaskPlanList, error) {
	var taskPlanList TaskPlanList
	err := ensureDB().Where("id = ?", recordID).First(&taskPlanList).Error
	return &taskPlanList, err
}

// ListTaskPlanList 分页查询 TaskPlanList 列表，filters 为可选条件，total 为满足条件的总条数
func ListTaskPlanList(page, size int, filters map[string]interface{}) ([]*TaskPlanList, int64, error) {
	var taskPlanListList []*TaskPlanList
	var total int64
	tx := applyFilters(ensureDB().Model(&TaskPlanList{}), filters)
	if err := listPage(tx, page, size, &taskPlanListList, &total); err != nil {
		return nil, 0, err
	}
	return taskPlanListList, total, nil
}

// ==================== user ====================

// Create 新增一条 UserApiAccessToken 记录
func (userApiAccessToken *UserApiAccessToken) Create() error {
	return ensureDB().Create(userApiAccessToken).Error
}

// Update 按主键全量更新 UserApiAccessToken 记录
func (userApiAccessToken *UserApiAccessToken) Update() error {
	return ensureDB().Save(userApiAccessToken).Error
}

// Delete 按主键删除 UserApiAccessToken 记录
func (userApiAccessToken *UserApiAccessToken) Delete() error {
	return ensureDB().Delete(userApiAccessToken).Error
}

// FindUserApiAccessTokenByID 按主键查询 UserApiAccessToken 记录，未找到时返回 gorm.ErrRecordNotFound
func FindUserApiAccessTokenByID(recordID interface{}) (*UserApiAccessToken, error) {
	var userApiAccessToken UserApiAccessToken
	err := ensureDB().Where("id = ?", recordID).First(&userApiAccessToken).Error
	return &userApiAccessToken, err
}

// ListUserApiAccessToken 分页查询 UserApiAccessToken 列表，filters 为可选条件，total 为满足条件的总条数
func ListUserApiAccessToken(page, size int, filters map[string]interface{}) ([]*UserApiAccessToken, int64, error) {
	var userApiAccessTokenList []*UserApiAccessToken
	var total int64
	tx := applyFilters(ensureDB().Model(&UserApiAccessToken{}), filters)
	if err := listPage(tx, page, size, &userApiAccessTokenList, &total); err != nil {
		return nil, 0, err
	}
	return userApiAccessTokenList, total, nil
}

// Create 新增一条 ProjectUser 记录
func (projectUser *ProjectUser) Create() error {
	return ensureDB().Create(projectUser).Error
}

// Update 按主键全量更新 ProjectUser 记录
func (projectUser *ProjectUser) Update() error {
	return ensureDB().Save(projectUser).Error
}

// Delete 按主键删除 ProjectUser 记录
func (projectUser *ProjectUser) Delete() error {
	return ensureDB().Delete(projectUser).Error
}

// FindProjectUserByID 按主键查询 ProjectUser 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectUserByID(recordID interface{}) (*ProjectUser, error) {
	var projectUser ProjectUser
	err := ensureDB().Where("id = ?", recordID).First(&projectUser).Error
	return &projectUser, err
}

// ListProjectUser 分页查询 ProjectUser 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectUser(page, size int, filters map[string]interface{}) ([]*ProjectUser, int64, error) {
	var projectUserList []*ProjectUser
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectUser{}), filters)
	if err := listPage(tx, page, size, &projectUserList, &total); err != nil {
		return nil, 0, err
	}
	return projectUserList, total, nil
}

// Create 新增一条 User 记录
func (user *User) Create() error {
	return ensureDB().Create(user).Error
}

// Update 按主键全量更新 User 记录
func (user *User) Update() error {
	return ensureDB().Save(user).Error
}

// Delete 按主键删除 User 记录
func (user *User) Delete() error {
	return ensureDB().Delete(user).Error
}

// FindUserByID 按主键查询 User 记录，未找到时返回 gorm.ErrRecordNotFound
func FindUserByID(recordID interface{}) (*User, error) {
	var user User
	err := ensureDB().Where("id = ?", recordID).First(&user).Error
	return &user, err
}

// ListUser 分页查询 User 列表，filters 为可选条件，total 为满足条件的总条数
func ListUser(page, size int, filters map[string]interface{}) ([]*User, int64, error) {
	var userList []*User
	var total int64
	tx := applyFilters(ensureDB().Model(&User{}), filters)
	if err := listPage(tx, page, size, &userList, &total); err != nil {
		return nil, 0, err
	}
	return userList, total, nil
}

// ==================== videoAlarmModel ====================

// Create 新增一条 VideoAlarmRecords 记录
func (videoAlarmRecords *VideoAlarmRecords) Create() error {
	return ensureDB().Create(videoAlarmRecords).Error
}

// Update 按主键全量更新 VideoAlarmRecords 记录
func (videoAlarmRecords *VideoAlarmRecords) Update() error {
	return ensureDB().Save(videoAlarmRecords).Error
}

// Delete 按主键删除 VideoAlarmRecords 记录
func (videoAlarmRecords *VideoAlarmRecords) Delete() error {
	return ensureDB().Delete(videoAlarmRecords).Error
}

// FindVideoAlarmRecordsByID 按主键查询 VideoAlarmRecords 记录，未找到时返回 gorm.ErrRecordNotFound
func FindVideoAlarmRecordsByID(recordID interface{}) (*VideoAlarmRecords, error) {
	var videoAlarmRecords VideoAlarmRecords
	err := ensureDB().Where("id = ?", recordID).First(&videoAlarmRecords).Error
	return &videoAlarmRecords, err
}

// ListVideoAlarmRecords 分页查询 VideoAlarmRecords 列表，filters 为可选条件，total 为满足条件的总条数
func ListVideoAlarmRecords(page, size int, filters map[string]interface{}) ([]*VideoAlarmRecords, int64, error) {
	var videoAlarmRecordsList []*VideoAlarmRecords
	var total int64
	tx := applyFilters(ensureDB().Model(&VideoAlarmRecords{}), filters)
	if err := listPage(tx, page, size, &videoAlarmRecordsList, &total); err != nil {
		return nil, 0, err
	}
	return videoAlarmRecordsList, total, nil
}

// Create 新增一条 Gb28181AlarmEvent 记录
func (gb28181AlarmEvent *Gb28181AlarmEvent) Create() error {
	return ensureDB().Create(gb28181AlarmEvent).Error
}

// Update 按主键全量更新 Gb28181AlarmEvent 记录
func (gb28181AlarmEvent *Gb28181AlarmEvent) Update() error {
	return ensureDB().Save(gb28181AlarmEvent).Error
}

// Delete 按主键删除 Gb28181AlarmEvent 记录
func (gb28181AlarmEvent *Gb28181AlarmEvent) Delete() error {
	return ensureDB().Delete(gb28181AlarmEvent).Error
}

// FindGb28181AlarmEventByID 按主键查询 Gb28181AlarmEvent 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181AlarmEventByID(recordID interface{}) (*Gb28181AlarmEvent, error) {
	var gb28181AlarmEvent Gb28181AlarmEvent
	err := ensureDB().Where("id = ?", recordID).First(&gb28181AlarmEvent).Error
	return &gb28181AlarmEvent, err
}

// ListGb28181AlarmEvent 分页查询 Gb28181AlarmEvent 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181AlarmEvent(page, size int, filters map[string]interface{}) ([]*Gb28181AlarmEvent, int64, error) {
	var gb28181AlarmEventList []*Gb28181AlarmEvent
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181AlarmEvent{}), filters)
	if err := listPage(tx, page, size, &gb28181AlarmEventList, &total); err != nil {
		return nil, 0, err
	}
	return gb28181AlarmEventList, total, nil
}

// ==================== videoModel ====================

// Create 新增一条 ProjectVideoList 记录
func (projectVideoList *ProjectVideoList) Create() error {
	return ensureDB().Create(projectVideoList).Error
}

// Update 按主键全量更新 ProjectVideoList 记录
func (projectVideoList *ProjectVideoList) Update() error {
	return ensureDB().Save(projectVideoList).Error
}

// Delete 按主键删除 ProjectVideoList 记录
func (projectVideoList *ProjectVideoList) Delete() error {
	return ensureDB().Delete(projectVideoList).Error
}

// FindProjectVideoListByID 按主键查询 ProjectVideoList 记录，未找到时返回 gorm.ErrRecordNotFound
func FindProjectVideoListByID(recordID interface{}) (*ProjectVideoList, error) {
	var projectVideoList ProjectVideoList
	err := ensureDB().Where("id = ?", recordID).First(&projectVideoList).Error
	return &projectVideoList, err
}

// ListProjectVideoList 分页查询 ProjectVideoList 列表，filters 为可选条件，total 为满足条件的总条数
func ListProjectVideoList(page, size int, filters map[string]interface{}) ([]*ProjectVideoList, int64, error) {
	var projectVideoListList []*ProjectVideoList
	var total int64
	tx := applyFilters(ensureDB().Model(&ProjectVideoList{}), filters)
	if err := listPage(tx, page, size, &projectVideoListList, &total); err != nil {
		return nil, 0, err
	}
	return projectVideoListList, total, nil
}

// Create 新增一条 Gb28181Position 记录
func (gb28181Position *Gb28181Position) Create() error {
	return ensureDB().Create(gb28181Position).Error
}

// Update 按主键全量更新 Gb28181Position 记录
func (gb28181Position *Gb28181Position) Update() error {
	return ensureDB().Save(gb28181Position).Error
}

// Delete 按主键删除 Gb28181Position 记录
func (gb28181Position *Gb28181Position) Delete() error {
	return ensureDB().Delete(gb28181Position).Error
}

// FindGb28181PositionByID 按主键查询 Gb28181Position 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181PositionByID(recordID interface{}) (*Gb28181Position, error) {
	var gb28181Position Gb28181Position
	err := ensureDB().Where("id = ?", recordID).First(&gb28181Position).Error
	return &gb28181Position, err
}

// ListGb28181Position 分页查询 Gb28181Position 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181Position(page, size int, filters map[string]interface{}) ([]*Gb28181Position, int64, error) {
	var gb28181PositionList []*Gb28181Position
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181Position{}), filters)
	if err := listPage(tx, page, size, &gb28181PositionList, &total); err != nil {
		return nil, 0, err
	}
	return gb28181PositionList, total, nil
}

// Create 新增一条 Gb28181PtzPosition 记录
func (gb28181PtzPosition *Gb28181PtzPosition) Create() error {
	return ensureDB().Create(gb28181PtzPosition).Error
}

// Update 按主键全量更新 Gb28181PtzPosition 记录
func (gb28181PtzPosition *Gb28181PtzPosition) Update() error {
	return ensureDB().Save(gb28181PtzPosition).Error
}

// Delete 按主键删除 Gb28181PtzPosition 记录
func (gb28181PtzPosition *Gb28181PtzPosition) Delete() error {
	return ensureDB().Delete(gb28181PtzPosition).Error
}

// FindGb28181PtzPositionByID 按主键查询 Gb28181PtzPosition 记录，未找到时返回 gorm.ErrRecordNotFound
func FindGb28181PtzPositionByID(recordID interface{}) (*Gb28181PtzPosition, error) {
	var gb28181PtzPosition Gb28181PtzPosition
	err := ensureDB().Where("id = ?", recordID).First(&gb28181PtzPosition).Error
	return &gb28181PtzPosition, err
}

// ListGb28181PtzPosition 分页查询 Gb28181PtzPosition 列表，filters 为可选条件，total 为满足条件的总条数
func ListGb28181PtzPosition(page, size int, filters map[string]interface{}) ([]*Gb28181PtzPosition, int64, error) {
	var gb28181PtzPositionList []*Gb28181PtzPosition
	var total int64
	tx := applyFilters(ensureDB().Model(&Gb28181PtzPosition{}), filters)
	if err := listPage(tx, page, size, &gb28181PtzPositionList, &total); err != nil {
		return nil, 0, err
	}
	return gb28181PtzPositionList, total, nil
}
