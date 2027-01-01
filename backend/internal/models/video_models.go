// Package models —— ISMServer 逆向还原（视频扩展：国标码唯一性 / 启停 / 录像设置 / 分析模型）。
// 依据:
//   - legacy/analysis/symbols.json（pclntab 确证 models.GBCodeExists、models.VideoStopOrStart、
//     models.VideoRecordSettings、models.VideoUpdateAnalysisModels 四个包级符号）；
//   - legacy/analysis/schema.sql：project_video_list（gb_code varchar(20) NOT NULL DEFAULT ""、
//     gb_enable、gb_codec、status、is_used、is_record、record_inter、analysis_models text）、
//     gb28181_channel_analysis（channel_id / device_id / models text / enabled）；
//   - models/VideoModel.go（ProjectVideoList / Gb28181ChannelAnalysis 结构）、
//     models/CrudExtra.go（VideoAdd / VideoUpdate / GetAllVideoList）、
//     models/ProtocolModels.go（ProjectVideoListAdd/Update 的 GB 列与 20 位编码校验）、
//     protocol/gb28281Server/analysis.ModelSpec（分析模型 JSON 字段）。
//
// 实现推断：四个函数均为视频通道维度的窄接口，统一走 ensureDB() 的 GORM 句柄；
// 采集层通知通过「status / is_used 落库 + GORM 钩子」完成（models 不反向依赖 protocol 包，
// 避免与 protocol/videoServer 形成 import 环）。
package models

import (
	"errors"
)

// videoGbCodeLength 国标编码（GB28181 设备/通道编号）长度：与 schema.sql 的
// project_video_list.gb_code varchar(20) 及 protocol_models 的写入校验保持一致。
const videoGbCodeLength = 20

// videoStatusRunning / videoStatusStopped —— project_video_list.status 取值
// （与 protocol/videoServer 的 VideoStateRunning=1 / VideoStateClosed=3 对应，
// 此处以库表取值为准：1 表示采集中，0/3 表示已停止）。
const (
	videoStatusRunning = 1
	videoStatusStopped = 0
)

// videoGBTableSource 一个承载国标编号的表/列组合，供 GBCodeExists 逐表查重
type videoGBTableSource struct {
	table      string
	codeColumn string
	uuidColumn string
}

// gbCodeSources 国标编号的两处落库位置：
//  1. project_video_list.gb_code —— GB28181 接入的视频通道编码；
//  2. gb28181_channel_analysis.channel_id —— 国标平台下行同步的通道编号（区域码同为此列）。
var gbCodeSources = []videoGBTableSource{
	{"project_video_list", "gb_code", "uuid"},
	{"gb28181_channel_analysis", "channel_id", "channel_id"},
}

// GBCodeExists 国标码唯一性检查：判断 gbCode 是否已被占用。
// projectUuid 非空时仅在本项目范围内查重（新建/改自己的通道不应被自身命中）；
// excludeUuid 非空时排除该 uuid（用于「编辑通道」场景把自己排除在结果外）。
// 命中任一来源即返回 true。

// 表可能尚未由旧库升级出来（如 gb28181_channel_analysis），缺表视为未占用

// sqliteTableExists 判断表是否存在（SQLite 用 sqlite_master）

// sqliteColumnExists 判断表的列是否存在（SQLite 用 pragma_table_info）

// videoFindChannel 按 uuid 定位视频通道（uuid 为空或不存在返回 gorm.ErrRecordNotFound）

// VideoStopOrStart 视频启停控制：按通道 uuid 切换采集状态。
// start=true 置为采集中（status=1 且 is_used=1）；start=false 置为停止（status=0）。
// 返回落库后的最新状态值，供上层（控制器/GB28181 服务）直接下发给采集层。

// 采集中的通道必须占用一路授权（is_used=1），停止时不回收，避免授权计数抖动

// VideoRecordSettings 视频通道录像设置：读取时原样返回 is_record / record_inter
// （预录、后录时长以秒计，落在 record_inter 列），
// 设置时按入参覆盖对应列（nil 表示该项不改动），返回更新后的通道。

// record_inter 为录像分片间隔列；预录/后录时长写入同一列的分片长度语义
// （与 controllers.SetVideoRecord 的 record_inter 入参一致）

// videoAnalysisModelItem 分析模型配置项（JSON 字段名与
// protocol/gb28281Server/analysis.LoadAnalysisModelsFromDB 的解析结构一致）。
// omitempty 使「仅给 ID」的简写形态落库为紧凑对象，不污染 analysis_models 列。
type videoAnalysisModelItem struct {
	ID        string   `json:"id"`
	Name      string   `json:"name,omitempty"`
	Engine    string   `json:"engine,omitempty"`
	ModelPath string   `json:"model_path,omitempty"`
	Channels  []string `json:"channels,omitempty"`
	Interval  int      `json:"interval,omitempty"`
	Enabled   bool     `json:"enabled"`
}

// VideoUpdateAnalysisModels 更新视频通道的分析模型配置：
// 入参可为「模型 ID 列表 []string」或「完整配置项 []videoAnalysisModelItem」，
// 统一序列化为 JSON 数组落 project_video_list.analysis_models（text 列），
// 并同步 gb28181_channel_analysis.models（按国标编码逐通道），供 GB28181 分析管理器热加载。

// marshalVideoAnalysisModels 归一化模型配置为 JSON 数组字符串：
// []string 视为「仅启用这些 ID」；已是 JSON 数组/对象则原样透传；其他类型走默认序列化。

// 逗号分隔的模型 ID 串（旧前端写法）

// marshalVideoJSON 序列化为 JSON 文本（空切片统一为 []）

// splitVideoIDList 按逗号/分号/竖线/空白拆分 ID 串

// joinQuotedList 将 ID 列表拼为 JSON 数组片段（"a","b"）

// syncGB28181ChannelAnalysisModels 把通道级模型配置同步到 gb28181_channel_analysis：
// 仅当通道已启用国标（gb_enable=1 且有 gb_code）且分析表存在时写入，
// 表缺失（旧库）时静默跳过，不影响主流程。

// errVideoChannelNil 通道为空（保留给调用方判定）
var errVideoChannelNil = errors.New("video: 通道为空")

// videoAssertChannel 校验通道指针非空（避免后续解引用 panic）
