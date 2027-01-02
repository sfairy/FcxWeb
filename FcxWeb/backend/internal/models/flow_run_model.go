package models

import "time"

// FlowRun 流程一次执行记录。
type FlowRun struct {
	ID             uint      `gorm:"primaryKey;column:id"`
	CreatedAt      time.Time `gorm:"column:created_at;autoCreateTime"`
	UpdatedAt      time.Time `gorm:"column:updated_at;autoUpdateTime"`
	RunUuid        string    `gorm:"column:run_uuid;type:varchar(128);index"`
	FlowUuid       string    `gorm:"column:flow_uuid;type:varchar(128);index"`
	ProjectUuid    string    `gorm:"column:project_uuid;type:varchar(128);index"`
	TriggerType    string    `gorm:"column:trigger_type;type:varchar(64)"`
	TriggerPayload string    `gorm:"column:trigger_payload;type:text"`
	Status         string    `gorm:"column:status;type:varchar(32)"`
	Success        bool      `gorm:"column:success"`
	Error          string    `gorm:"column:error;type:text"`
	Outputs        string    `gorm:"column:outputs;type:text"`
	StartedAt      time.Time `gorm:"column:started_at"`
	FinishedAt     time.Time `gorm:"column:finished_at"`
	DurationMs     int64     `gorm:"column:duration_ms"`
	ActorUuid      string    `gorm:"column:actor_uuid;type:varchar(128)"`
}

// TableName 返回表名。
func (FlowRun) TableName() string { return "flow_run" }

// FlowRunLog 流程节点执行日志。
type FlowRunLog struct {
	ID         uint      `gorm:"primaryKey;column:id"`
	CreatedAt  time.Time `gorm:"column:created_at;autoCreateTime"`
	RunUuid    string    `gorm:"column:run_uuid;type:varchar(128);index"`
	FlowUuid   string    `gorm:"column:flow_uuid;type:varchar(128)"`
	NodeId     string    `gorm:"column:node_id;type:varchar(128)"`
	NodeType   string    `gorm:"column:node_type;type:varchar(128)"`
	Phase      string    `gorm:"column:phase;type:varchar(32)"`
	Status     string    `gorm:"column:status;type:varchar(32)"`
	Message    string    `gorm:"column:message;type:text"`
	Input      string    `gorm:"column:input;type:text"`
	Output     string    `gorm:"column:output;type:text"`
	Error      string    `gorm:"column:error;type:text"`
	HasError   bool      `gorm:"column:has_error"`
	StartedAt  time.Time `gorm:"column:started_at"`
	FinishedAt time.Time `gorm:"column:finished_at"`
	DurationMs int64     `gorm:"column:duration_ms"`
}

// TableName 返回表名。
func (FlowRunLog) TableName() string { return "flow_run_log" }
