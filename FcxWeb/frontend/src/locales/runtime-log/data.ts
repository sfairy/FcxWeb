// Runtime log localization messages: data domain.

export const messages: Record<string, ReturnType<typeof JSON.parse>> = {
"dealwithcustomdata.dealwithcustomdata_name_err_error": {
    "zh-CN": "{0}转换表达式错误：{1}",
    "zh-HK": "{0}轉換表達式錯誤：{1}",
    "en-US": "{0} conversion expression error: {1}"
  },
"dealwithcustomdata.dealwithcustomdata_name_exler_error": {
    "zh-CN": "{0}转换表达式执行错误：{1}",
    "zh-HK": "{0}轉換表達式執行錯誤：{1}",
    "en-US": "{0} conversion expression execution error: {1}"
  },
"dealwithcustomdata.evt_4e1889": {
    "zh-CN": "自定义数据数据处理已经启动",
    "zh-HK": "自定義數據數據處理已經啟動",
    "en-US": "Custom data processing started"
  },
"historydata.batch_retry": {
    "zh-CN": "PG 历史批次已重新排队，队列重试：{0}/{1}，行数：{2}，重试时间：{3}，错误：{4}",
    "zh-HK": "PG 歷史批次已重新排隊，隊列重試：{0}/{1}，行數：{2}，重試時間：{3}，錯誤：{4}",
    "en-US": "PG history batch rescheduled, queue_attempt:{0}/{1}, rows:{2}, retry_at:{3}, error:{4}"
  },
"historydata.build_history_delivery_id": {
    "zh-CN": "构建历史投递 ID 失败，键：{0}，错误：{1}",
    "zh-HK": "構建歷史投遞 ID 失敗，鍵：{0}，錯誤：{1}",
    "en-US": "build history delivery id failed, key:{0}:{1}"
  },
"historydata.clickhouse": {
    "zh-CN": "正在连接ClickHouse 数据库连接信息",
    "zh-HK": "正在連接ClickHouse 數據庫連接信息",
    "en-US": "Connecting to ClickHouse database"
  },
"historydata.clickhouse_2": {
    "zh-CN": "ClickHouse 数据库连接失败",
    "zh-HK": "ClickHouse 數據庫連接失敗",
    "en-US": "ClickHouse database connection failed"
  },
"historydata.clickhouse_3": {
    "zh-CN": "ClickHouse 写数据库连接失败",
    "zh-HK": "ClickHouse 寫數據庫連接失敗",
    "en-US": "ClickHouse write database connection failed"
  },
"historydata.clickhouse_4": {
    "zh-CN": "ClickHouse 数据库连接成功",
    "zh-HK": "ClickHouse 數據庫連接成功",
    "en-US": "ClickHouse database connected"
  },
"historydata.clickhouse_conn_failed": {
    "zh-CN": "ClickHouse 历史写入连接失败，尝试：{0}/{1}，行数：{2}，连接池：{3}，写入错误：{4}，探活错误：{5}",
    "zh-HK": "ClickHouse 歷史寫入連接失敗，嘗試：{0}/{1}，行數：{2}，連接池：{3}，寫入錯誤：{4}，探活錯誤：{5}",
    "en-US": "ClickHouse history write connection failed, attempt:{0}/{1}, rows:{2}, pool:{3}, write_error:{4}, ping_error:{5}"
  },
"historydata.clickhouse_history_table_migration": {
    "zh-CN": "ClickHouse 历史表迁移失败",
    "zh-HK": "ClickHouse 歷史表遷移失敗",
    "en-US": "ClickHouse history table migration failed"
  },
"historydata.clickhouse_history_write_connection": {
    "zh-CN": "ClickHouse 历史写入连接池已重建",
    "zh-HK": "ClickHouse 歷史寫入連接池已重建",
    "en-US": "ClickHouse history write connection pool rebuilt"
  },
"historydata.clickhouse_history_write_workers": {
    "zh-CN": "ClickHouse 历史写入并发数已从 {0} 限制为 {1}",
    "zh-HK": "ClickHouse 歷史寫入併發數已從 {0} 限制為 {1}",
    "en-US": "ClickHouse history write workers limited from {0}{1}"
  },
"historydata.dead_letter": {
    "zh-CN": "PG 历史批次在 {0} 后转入死信队列，行数：{1}，前缀：{2}，错误：{3}",
    "zh-HK": "PG 歷史批次在 {0} 後轉入死信隊列，行數：{1}，前綴：{2}，錯誤：{3}",
    "en-US": "PG history batch moved to dead letter after {0}, rows:{1}, prefix:{2}, error:{3}"
  },
"historydata.delete_persisted_history_leveldb": {
    "zh-CN": "删除已持久化的历史 LevelDB 批次失败，行数：{0}，错误：{1}",
    "zh-HK": "刪除已持久化的歷史 LevelDB 批次失敗，行數：{0}，錯誤：{1}",
    "en-US": "delete persisted history leveldb batch failed, rows:{0}, error:{1}"
  },
"historydata.evt_1f0ce5": {
    "zh-CN": "创建历史数据表格",
    "zh-HK": "創建歷史數據表格",
    "en-US": "Creating history data table"
  },
"historydata.evt_2b24ed": {
    "zh-CN": "正在连接涛思数据成功",
    "zh-HK": "正在連接濤思數據成功",
    "en-US": "Connected to TDengine"
  },
"historydata.evt_5ca2b0": {
    "zh-CN": "历史数据变化率阈值格式错误",
    "zh-HK": "歷史數據變化率閾值格式錯誤",
    "en-US": "History data change rate threshold format error"
  },
"historydata.evt_af517f": {
    "zh-CN": "历史数据历史值格式错误",
    "zh-HK": "歷史數據歷史值格式錯誤",
    "en-US": "History data previous value format error"
  },
"historydata.evt_fa3078": {
    "zh-CN": "历史数据当前值格式错误",
    "zh-HK": "歷史數據當前值格式錯誤",
    "en-US": "History data current value format error"
  },
"historydata.failed_connect_tdengine": {
    "zh-CN": "连接 TDengine 失败",
    "zh-HK": "連接 TDengine 失敗",
    "en-US": "failed to connect TDengine"
  },
"historydata.failed_connect_tdengine_write": {
    "zh-CN": "连接 TDengine 写入库失败",
    "zh-HK": "連接 TDengine 寫入庫失敗",
    "en-US": "failed to connect TDengine write database"
  },
"historydata.failed_create_tdengine_database": {
    "zh-CN": "创建 TDengine 数据库失败",
    "zh-HK": "創建 TDengine 數據庫失敗",
    "en-US": "failed to create TDengine database"
  },
"historydata.failed_create_tdengine_stable": {
    "zh-CN": "创建 TDengine 超级表失败",
    "zh-HK": "創建 TDengine 超級表失敗",
    "en-US": "failed to create TDengine stable"
  },
"historydata.failed_initialize_pg_history": {
    "zh-CN": "初始化 PG 历史表失败：{0}",
    "zh-HK": "初始化 PG 歷史表失敗：{0}",
    "en-US": "failed to initialize PG history table: {0}"
  },
"historydata.history_write_round_failed": {
    "zh-CN": "历史写入轮次失败，批次数：{0}，连续失败轮次：{1}，重试时间：{2}",
    "zh-HK": "歷史寫入輪次失敗，批次數：{0}，連續失敗輪次：{1}，重試時間：{2}",
    "en-US": "history write round failed, batches:{0}, consecutive_failed_rounds:{1}, retry_after:{2}"
  },
"historydata.history_write_worker_panic": {
    "zh-CN": "历史写入协程异常: {0}\n{1}",
    "zh-HK": "歷史寫入協程異常: {0}\n{1}",
    "en-US": "history write worker panic: {0}\n{1}"
  },
"historydata.influxdb": {
    "zh-CN": "正在连接Influxdb 数据库连接信息",
    "zh-HK": "正在連接Influxdb 數據庫連接信息",
    "en-US": "Connecting to InfluxDB database"
  },
"historydata.iterate_history_leveldb_failed": {
    "zh-CN": "遍历历史 LevelDB 失败：{0}",
    "zh-HK": "遍歷歷史 LevelDB 失敗：{0}",
    "en-US": "iterate history leveldb failed: {0}"
  },
"historydata.logstring": {
    "zh-CN": "{0}",
    "zh-HK": "{0}",
    "en-US": "{0}"
  },
"historydata.parse_history_retry_key": {
    "zh-CN": "解析历史重试键失败，键：{0}，错误：{1}",
    "zh-HK": "解析歷史重試鍵失敗，鍵：{0}，錯誤：{1}",
    "en-US": "parse history retry key failed, key:{0}:{1}"
  },
"historydata.pg": {
    "zh-CN": "PG历史数据{0}失败，第{1}/{2}次，表:{3}，错误:{4}",
    "zh-HK": "PG歷史數據{0}失敗，第{1}/{2}次，表:{3}，錯誤:{4}",
    "en-US": "PG history data {0} failed, attempt {1}/{2}, table: {3}, error: {4}"
  },
"historydata.pg_2": {
    "zh-CN": "PG数据库连接失败",
    "zh-HK": "PG數據庫連接失敗",
    "en-US": "PostgreSQL database connection failed"
  },
"historydata.pg_3": {
    "zh-CN": "PG写数据库连接失败",
    "zh-HK": "PG寫數據庫連接失敗",
    "en-US": "PostgreSQL write database connection failed"
  },
"historydata.pg_4": {
    "zh-CN": "PG数据库连接成功",
    "zh-HK": "PG數據庫連接成功",
    "en-US": "PostgreSQL database connected"
  },
"historydata.pg_5": {
    "zh-CN": "PG数据库连接成功",
    "zh-HK": "PG數據庫連接成功",
    "en-US": "PostgreSQL database connected"
  },
"historydata.postgresql_history_write_connection": {
    "zh-CN": "PostgreSQL 历史写入连接池已重建",
    "zh-HK": "PostgreSQL 歷史寫入連接池已重建",
    "en-US": "PostgreSQL history write connection pool rebuilt"
  },
"historydata.postgresql_history_write_workers": {
    "zh-CN": "PostgreSQL 历史写入并发数已从 {0} 限制为 {1}",
    "zh-HK": "PostgreSQL 歷史寫入併發數已從 {0} 限制為 {1}",
    "en-US": "PostgreSQL history write workers limited from {0}{1}"
  },
"historydata.tdengine": {
    "zh-CN": "正在连接涛思数据,TDengine 数据库连接信息",
    "zh-HK": "正在連接濤思數據,TDengine 數據庫連接信息",
    "en-US": "Connecting to TDengine database"
  },
"historydata.tdengine_history_write_connection": {
    "zh-CN": "TDengine 历史写入连接池已重建",
    "zh-HK": "TDengine 歷史寫入連接池已重建",
    "en-US": "TDengine history write connection pool rebuilt"
  },
"historydata.tdengine_history_write_connection_2": {
    "zh-CN": "TDengine 历史写入连接失败，尝试：{0}/{1}，行数：{2}，连接池：{3}，写入错误：{4}，健康检查错误：{5}",
    "zh-HK": "TDengine 歷史寫入連接失敗，嘗試：{0}/{1}，行數：{2}，連接池：{3}，寫入錯誤：{4}，健康檢查錯誤：{5}",
    "en-US": "TDengine history write connection failed, attempt:{0}/{1}, rows:{2}, pool:{3}, write_error:{4}, health_error:{5}"
  },
"historydata.tdengine_history_write_workers": {
    "zh-CN": "TDengine 历史写入并发数已从 {0} 限制为 {1}",
    "zh-HK": "TDengine 歷史寫入併發數已從 {0} 限制為 {1}",
    "en-US": "TDengine history write workers limited from {0}{1}"
  },
"historydata.unmarshal_history_data_failed": {
    "zh-CN": "反序列化历史数据失败：{0}",
    "zh-HK": "反序列化歷史數據失敗：{0}",
    "en-US": "unmarshal history data failed: {0}"
  },
"historydata.write_batch_failed": {
    "zh-CN": "写入历史数据批次失败，数据库类型：{0}，行数：{1}，耗时：{2}，ClickHouse 连接池：{3}，错误：{4}",
    "zh-HK": "寫入歷史數據批次失敗，數據庫類型：{0}，行數：{1}，耗時：{2}，ClickHouse 連接池：{3}，錯誤：{4}",
    "en-US": "write history data batch failed, db_type:{0}, rows:{1}, elapsed:{2}, clickhouse_pool:{3}, error:{4}"
  },
"historydata.write_pg_history_data": {
    "zh-CN": "写入 PG 历史数据批次失败，表：{0}，行数：{1}，连接池：{2}，错误：{3}",
    "zh-HK": "寫入 PG 歷史數據批次失敗，表：{0}，行數：{1}，連接池：{2}，錯誤：{3}",
    "en-US": "write pg history data batch failed, table:{0}, rows:{1}, pool:{2}, error:{3}"
  },
"model.buildclickhouseyearlydifferencedata": {
    "zh-CN": "buildClickHouseYearlyDifferenceData: 时间解析失败",
    "zh-HK": "buildClickHouseYearlyDifferenceData: 時間解析失敗",
    "en-US": "buildClickHouseYearlyDifferenceData: time parse failed"
  },
"model.buildhistorymonthlydifferencedata": {
    "zh-CN": "buildHistoryMonthlyDifferenceData: 时间解析失败",
    "zh-HK": "buildHistoryMonthlyDifferenceData: 時間解析失敗",
    "en-US": "buildHistoryMonthlyDifferenceData: time parse failed"
  },
"model.buildhistoryyearlydifferencedata": {
    "zh-CN": "buildHistoryYearlyDifferenceData: 时间解析失败",
    "zh-HK": "buildHistoryYearlyDifferenceData: 時間解析失敗",
    "en-US": "buildHistoryYearlyDifferenceData: time parse failed"
  },
"model.evt_ba60b9": {
    "zh-CN": "总条数",
    "zh-HK": "總條數",
    "en-US": "Total count"
  },
"model.evt_d8f655": {
    "zh-CN": "加载耗时 = {0}",
    "zh-HK": "加載耗時 = {0}",
    "en-US": "Load time = {0}"
  },
"model.evt_e2779b": {
    "zh-CN": "查询耗时 = {0}",
    "zh-HK": "查詢耗時 = {0}",
    "en-US": "Query time = {0}"
  },
"model.init_error": {
    "zh-CN": "初始化错误：{0}",
    "zh-HK": "初始化錯誤：{0}",
    "en-US": "Init Error: {0}"
  },
"model.json": {
    "zh-CN": "解析{0}的数据{1}列表出错,不是标准的JSON格式",
    "zh-HK": "解析{0}的數據{1}列表出錯,不是標準的JSON格式",
    "en-US": "Failed to parse data list {1} of {0}, not a valid JSON"
  },
"model.query_err": {
    "zh-CN": "查询错误",
    "zh-HK": "查詢錯誤",
    "en-US": "query err"
  },
"model.querysql": {
    "zh-CN": "查询 SQL：",
    "zh-HK": "查詢 SQL：",
    "en-US": "querySql:"
  },
"staticdata.evt_032388": {
    "zh-CN": "静态数据线程更新",
    "zh-HK": "靜態數據線程更新",
    "en-US": "Static data thread updated"
  },
"syncdata.evt_16fa16": {
    "zh-CN": "数据同步完成,耗时:{0}",
    "zh-HK": "數據同步完成,耗時:{0}",
    "en-US": "Data sync completed, elapsed: {0}"
  },
"syncdata.evt_c9fd34": {
    "zh-CN": "正在同步设备数据到内存...",
    "zh-HK": "正在同步設備數據到記憶體...",
    "en-US": "Syncing device data to memory..."
  },
"historydata.influxdb_write_failed": {
    "zh-CN": "写入 InfluxDB 历史数据失败：{0}",
    "zh-HK": "寫入 InfluxDB 歷史數據失敗：{0}",
    "en-US": "Failed to write InfluxDB history data: {0}"
  },
"historydata.tsdb_write_failed": {
    "zh-CN": "写入 TDengine 历史数据失败：{0}",
    "zh-HK": "寫入 TDengine 歷史數據失敗：{0}",
    "en-US": "Failed to write TDengine history data: {0}"
  }
};
