var a65_0x40c073 = function () {
    var _0x424b0b = !![];
    return function (_0x4bc3a8, _0xc7208a) {
      var _0x2d599c = _0x424b0b ? function () {
        var _0x2f6103 = a65_0x4421;
        if (_0xc7208a) {
          var _0x5383f4 = _0xc7208a["apply"](_0x4bc3a8, arguments);
          return _0xc7208a = null, _0x5383f4;
        }
      } : function () {};
      return _0x424b0b = ![], _0x2d599c;
    };
  }(),
  a65_0x500987 = a65_0x40c073(this, function () {
    var _0x27d108 = a65_0x4421,
      _0xdee84;
    try {
      var _0x31c5b7 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0xdee84 = _0x31c5b7();
    } catch (_0x319614) {
      _0xdee84 = window;
    }
    var _0x3f83a1 = _0xdee84["console"] = _0xdee84["console"] || {},
      _0x4d33a8 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x947a3b = 0x0; _0x947a3b < _0x4d33a8["length"]; _0x947a3b++) {
      var _0x51c04e = a65_0x40c073["constructor"]["prototype"]["bind"](a65_0x40c073),
        _0x3e08c5 = _0x4d33a8[_0x947a3b],
        _0x29f4e5 = _0x3f83a1[_0x3e08c5] || _0x51c04e;
      _0x51c04e["__proto__"] = a65_0x40c073["bind"](a65_0x40c073), _0x51c04e["toString"] = _0x29f4e5["toString"]["bind"](_0x29f4e5), _0x3f83a1[_0x3e08c5] = _0x51c04e;
    }
  });
a65_0x500987(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-413b5da0"], {
  0x9e82: function (_0x4f248c, _0x2fe989, _0xe90143) {},
  0x15cf: function (_0x7d62d0, _0x2616a7, _0x5535f2) {
    'use strict';

    var _0x49dc97 = a65_0x139fdf;
    _0x5535f2("40578");
  },
  0x252c: function (_0x536bba, _0x52b604, _0x1027e5) {
    'use strict';

    var _0x4c2e80 = a65_0x139fdf;
    _0x1027e5["r"](_0x52b604), _0x1027e5("a4d3"), _0x1027e5("e01a"), _0x1027e5("b0c0");
    var _0x2ed1b4 = _0x1027e5("53ca"),
      _0x63f486 = _0x1027e5("5530"),
      _0x1f2ab1 = _0x1027e5("c7eb"),
      _0x2f9fd6 = _0x1027e5("1da1"),
      _0x253833 = (_0x1027e5("99af"), _0x1027e5("4de4"), _0x1027e5("7db0"), _0x1027e5("caad"), _0x1027e5("d81d"), _0x1027e5("14d9"), _0x1027e5("e9c4"), _0x1027e5("b64b"), _0x1027e5("d3b7"), _0x1027e5("ac1f"), _0x1027e5("00b4"), _0x1027e5("2532"), _0x1027e5("5319"), _0x1027e5("2ca0"), _0x1027e5("498a"), _0x1027e5("0643"), _0x1027e5("2382"), _0x1027e5("fffc"), _0x1027e5("4e3e"), _0x1027e5("a573"), _0x1027e5("159b"), _0x1027e5("a069")),
      _0x19b0b8 = _0x1027e5("d27a"),
      _0x1fc156 = _0x1027e5("b369"),
      _0x18d7c8 = {
        "delay": ["延迟消息后再继续执行，适合等待设备响应或流程节流。", "设置延迟时间和最大等待消息数；延迟结束后从 Success 关系继续。", "延迟会占用待处理队列，不要设置过大的等待数量。"],
        "exec": ["在服务器上执行受控命令。", "配置允许执行的命令及参数，仅用于可信的运维流程。", "高风险组件。命令权限和白名单必须由管理员严格限制。"],
        "fetchNodeOutput": ["获取指定节点最近一次输出，供后续节点复用。", "填写目标节点 ID，并决定找不到输出时是否使用当前消息。", "目标节点必须已经执行，否则可能只能取得当前消息或空结果。"],
        "functions": ["调用后端预先注册的 Go 函数。", "填写已注册的函数名称；函数参数由对应函数定义决定。", "只能调用服务端已经注册的函数，不能在页面中临时创建。"],
        "log": ["使用 JavaScript 将消息格式化后写入日志。", "编写返回字符串的脚本，可读取 msg、metadata 和 msgType。", "不要在生产环境输出密码、令牌等敏感数据。"],
        "break": ["中断 for、while 或 iterator 循环。", "放在循环分支中，并通过条件节点决定何时进入该节点。", "在循环之外使用没有实际意义。"],
        "comment": ["在流程图中添加说明，不处理业务消息。", "填写说明文本，用于记录流程意图和维护信息。", "注释不会改变消息，也不应连接为关键业务节点。"],
        "end": ["立即结束当前消息的流程执行。", "将无需继续处理的分支连接到结束节点。", "到达该节点后的下游连接不会再执行。"],
        "for": ["按指定次数循环执行一组节点。", "配置循环次数、起始值和步长，在循环体末尾连接回循环节点。", "必须设计明确的结束条件，避免大量循环阻塞流程。"],
        "fork": ["把一条消息并行发送到多个分支。", "为每个并行处理路径建立输出连接，后续可使用 Join 汇合。", "并行分支会同时执行，共享外部资源时要考虑并发安全。"],
        "groupAction": ["按顺序执行一组动作节点。", "配置或连接需要组合执行的动作，并处理组合后的结果。", "组内任一动作失败时应连接 Failure 分支。"],
        "inclusive": ["根据条件选择一个或多个满足条件的分支。", "为不同输出关系配置判断条件，满足条件的分支可同时执行。", "应提供兜底分支，防止消息没有可用出口。"],
        "iterator": ["遍历数组或集合，让每个元素进入后续流程。", "指定待遍历数据，循环体处理单个元素，完成后汇总或结束。", "输入必须是可遍历数据，注意大数组的执行开销。"],
        "join": ["等待并行分支完成并合并结果。", "与 Fork 等分支组件配合，设置等待数量或超时策略。", "分支未到达 Join 时可能一直等待，应设置合理的完成条件。"],
        "ref": ["引用同一规则链中的可复用组件配置。", "填写目标组件类型或节点 ID，复用已有处理逻辑。", "被引用目标必须存在，且配置应与当前消息结构兼容。"],
        "switch": ["依据多个条件把消息路由到不同关系。", "配置条件与关系名称，再将每个关系连接到对应处理节点。", "条件按配置规则匹配，建议增加默认分支。"],
        "while": ["条件成立时重复执行循环体。", "配置布尔表达式，并在循环体中更新表达式依赖的数据。", "必须保证条件最终变为 false，防止无限循环。"],
        "flow": ["调用另一个已发布规则链，实现流程复用。", "填写目标规则链 ID targetId，并选择是否直接转发子流程输出。", "目标流程必须已加载且 ID 正确，避免形成循环引用。"],
        "exprFilter": ["使用表达式判断消息是否通过。", "表达式返回 true 时走 True，返回 false 时走 False。", "表达式字段必须与实际消息结构一致，发布前用测试数据校验。"],
        "fieldFilter": ["比较指定消息字段并进行过滤。", "选择字段、比较操作和值，根据结果连接 True 和 False。", "字段不存在或类型不匹配时通常进入失败关系。"],
        "groupFilter": ["组合多个过滤条件。", "设置 AND/OR 逻辑及子条件，用于复杂业务判断。", "复杂条件建议拆分并命名，便于调试。"],
        "jsFilter": ["用 JavaScript 返回布尔结果过滤消息。", "脚本读取 msg、metadata、msgType，并返回 true 或 false。", "高风险组件。脚本必须限制执行时间并避免访问敏感信息。"],
        "jsSwitch": ["用 JavaScript 动态返回分支关系。", "脚本根据消息返回关系名称，并建立同名连接线。", "返回值必须与连接关系完全一致。"],
        "msgTypeSwitch": ["根据消息类型路由。", "配置允许的消息类型，每种类型连接对应关系。", "上游组件必须正确设置 msgType。"],
        "exprTransform": ["使用表达式修改消息数据。", "编写表达式生成新值或新对象，输出交给后续节点。", "转换后数据结构变化时，需要同步调整下游字段引用。"],
        "jsTransform": ["使用 JavaScript 转换消息、元数据和消息类型。", "脚本返回包含 msg、metadata、msgType 的结果对象。", "高风险组件。脚本异常会中断当前分支。"],
        "metadataTransform": ["增加、修改或删除消息元数据。", "配置元数据键和值，供后续组件读取。", "避免覆盖系统使用的追踪标识和内部元数据。"],
        "text/template": ["使用 Go 模板格式化文本消息。", "在模板中引用消息字段，生成字符串结果。", "字段缺失可能生成空值，重要字段应先校验。"],
        "cacheGet": ["从共享缓存读取值。", "配置缓存键，读取结果写入消息或元数据。", "必须处理缓存不存在和过期的情况。"],
        "cacheSet": ["向共享缓存写入值。", "配置键、值和过期时间。", "设置合理过期时间，避免缓存无限增长。"],
        "cacheDelete": ["删除指定缓存项。", "配置需要删除的缓存键。", "删除操作不可恢复，键名应避免误匹配。"],
        "dbClient": ["执行数据库查询或更新。", "选择数据库资源并配置参数化 SQL。", "禁止拼接不可信输入，写操作应控制权限和事务。"],
        "mqttClient": ["向 MQTT Broker 发布消息。", "配置 Broker、主题、QoS 和消息内容。", "确认网络、认证和主题权限；避免发布循环。"],
        "net": ["通过 TCP/UDP 与外部服务通信。", "配置协议、地址、超时和发送内容。", "必须设置超时并处理网络断开。"],
        "restApiCall": ["调用外部 HTTP/REST 接口。", "配置 URL、方法、请求头、请求体和超时。", "敏感凭据应使用安全配置，不要直接写入流程定义。"],
        "sendEmail": ["通过邮件服务器发送通知。", "配置收件人、主题、正文和邮件服务器资源。", "注意发送频率，防止告警风暴。"],
        "ssh": ["通过 SSH 在远程主机执行命令。", "配置主机、认证信息、命令和超时。", "高风险组件。使用最小权限账号并限制可执行命令。"],
        "ism/deviceInput": ["接收 ISM 设备数据点的实时更新并送入流程。", "选择一个设备下的一个或多个数据点，发布后任一所选数据点更新时自动触发流程。", "输入节点应放在流程起点，并连接后续过滤、转换或推送组件。"],
        "ism/realtimeAlarm": ["接收 ISM 设备数据点的实时告警并送入流程。", "选择一个设备下的一个或多个告警数据点，任一所选数据点收到告警时自动触发流程。", "可连接文本模板、HTTP、MQTT 等组件推送告警。"],
        "ism/historyData": ["查询 ISM 设备数据点的历史记录。", "可选择同一设备的多个数据点，并设置时间范围和记录数量。", "输出消息包含所有所选数据点的 records 数组和 count 数量。"],
        "ism/historyAlarm": ["查询 ISM 设备数据点的历史告警。", "可选择同一设备的多个数据点，并设置时间范围和记录数量。", "输出消息包含所有所选数据点的 records 数组和 count 数量。"],
        "ism/dataAggregate": ["汇总同一设备的多个实时数据点，输出一份包含各点最新值的完整快照。", "连接在多点设备输入之后；数据未齐时走 Pending，全部到齐后从 Success 输出。", "条件判断优先使用 values 中的数据点 UUID；byName 仅保留名称唯一的数据点。"],
        "ism/deviceOutput": ["向 ISM 设备数据点写入值。", "选择目标设备、数据点和写入值。", "发布前确认设备和数据点存在，并验证写入权限。"],
        "ism/deviceBatchOutput": ["一次向多个 ISM 设备数据点写入不同的值。", "在输出目标表中逐行填写设备 UUID、数据点 UUID 和值表达式；可选择单点失败后继续。", "全部成功走 Success，部分写入失败走 PartialFailure，无法继续时走 Failure。"],
        "ism/changeFilter": ["过滤无意义的小幅波动和过密更新。", "按需要设置绝对死区、百分比死区、最小间隔和最长静默时间。", "首次数据走 Changed；每个设备数据点分别保存前值，不会互相影响。"],
        "ism/windowAggregate": ["按时间窗口计算数值数据的最小值、最大值、总和、平均值、首值、末值和数量。", "选择滑动或滚动窗口，并设置窗口时长、最少和最多样本数。", "样本不足走 Pending；统计结果位于 msg.window 中并从 Ready 输出。"],
        "ism/writeAndConfirm": ["写入命令后轮询反馈点，确认设备实际执行结果。", "选择命令点，填写命令值；反馈设备或点留空时复用命令点，并配置期望值、容差、超时和重试。", "确认成功走 Confirmed，反馈未在时限内满足走 Timeout，写入或读取失败走 Failure。"],
        "ism/deviceStatusInput": ["监听设备在线、离线、未激活和禁用状态变化。", "只需选择设备；可开启“发送初始状态”，使流程发布后立即收到当前状态。", "这是流程起点，发布状态下由后台监测自动触发对应状态关系。"],
        "ism/staleDetector": ["监测一个或多个数据点长时间未更新以及恢复更新。", "选择同一设备的多个数据点并设置超时秒数。", "超时只触发一次 Stale；后续收到新数据时触发一次 Recovered，然后重新计时。"],
        "ism/derivedDataOutput": ["把计算、转换或聚合结果写入虚拟点或自定义数据点。", "选择目标点，并使用 ${msg.value}、${msg.window.average} 或多点聚合字段作为值表达式。", "该节点走标准 Success/Failure 关系，目标点必须支持写入。"],
        "ism/dataQuality": ["按空值、数值类型、范围、数据年龄和变化速率判断数据质量。", "启用需要的检查规则，未启用的阈值保持为 0 或留空。", "结果写入 msg.quality，并分别走 Good、Bad、Uncertain 或 Failure。"],
        "ism/alarmAction": ["对指定告警数据点执行清除、屏蔽或取消屏蔽。", "选择设备和告警数据点，再选择操作类型。", "目标不存在走 NotFound；数据库操作失败走 Failure，成功走 Success。"],
        "ism/historyStats": ["直接计算多个数据点历史数值的统计结果。", "选择数据点并设置回看分钟数和最大记录数。", "每个点输出 count、min、max、sum、average、first、last；没有数值记录走 Empty。"]
      },
      _0x18706d = {
        "deviceUuid": "device-001",
        "deviceName": "Cooling unit",
        "dataUuid": "temperature-uuid",
        "dataName": "Temperature",
        "value": 55.2,
        "values": {
          "temperature-uuid": 55.2,
          "pressure-uuid": 1.5
        },
        "byName": {
          "Temperature": 55.2,
          "Pressure": 1.5
        },
        "points": [{
          "dataUuid": "temperature-uuid",
          "dataName": "Temperature",
          "value": 55.2,
          "updatedAt": 0x19f82d49e00
        }, {
          "dataUuid": "pressure-uuid",
          "dataName": "Pressure",
          "value": 1.5,
          "updatedAt": 0x19f82d49630
        }],
        "timestamps": {
          "temperature-uuid": 0x19f82d49e00,
          "pressure-uuid": 0x19f82d49630
        },
        "dataUuids": ["temperature-uuid", "pressure-uuid"],
        "count": 0x2,
        "complete": !0x0,
        "updatedAt": 0x19f82d49e00
      },
      _0x6cb252 = [{
        "name": "Success",
        "CN": "所有已选数据点都至少收到一次数据后，输出完整的最新值快照；之后任一点更新都会再次输出。",
        "US": "Emits a complete latest-value snapshot after every selected point has reported once; every later update emits again.",
        "HK": "所有已選數據點都至少收到一次數據後，輸出完整的最新值快照；之後任一點更新都會再次輸出。"
      }, {
        "name": "Pending",
        "CN": "首轮数据尚未收齐，只缓存当前数据。通常不需要连接该关系。",
        "US": "The initial set is incomplete, so the current value is cached without producing a complete snapshot. Usually left unconnected.",
        "HK": "首輪數據尚未收齊，只緩存當前數據。通常不需要連接該關係。"
      }, {
        "name": "Failure",
        "CN": "输入不是 JSON、缺少 dataUuid/value，或数据点不在上游选择列表中。",
        "US": "The input is not JSON, dataUuid/value is missing, or the point is not in the upstream selection.",
        "HK": "輸入不是 JSON、缺少 dataUuid/value，或數據點不在上游選擇列表中。"
      }],
      _0x44e81a = [{
        "name": "deviceUuid / deviceName",
        "type": "string",
        "CN": "当前设备的 UUID 和名称。",
        "US": "UUID and name of the current device.",
        "HK": "當前設備的 UUID 和名稱。"
      }, {
        "name": "dataUuid / dataName / value",
        "type": "string / any",
        "CN": "本次触发更新的数据点及其值，保持单点输入字段兼容。",
        "US": "The point updated by this event and its value; preserves single-point input compatibility.",
        "HK": "本次觸發更新的數據點及其值，保持單點輸入字段兼容。"
      }, {
        "name": "values",
        "type": "object",
        "CN": "按数据点 UUID 索引的最新值，建议条件判断使用此字段。",
        "US": "Latest values indexed by data-point UUID; recommended for conditions.",
        "HK": "按數據點 UUID 索引的最新值，建議條件判斷使用此字段。"
      }, {
        "name": "byName",
        "type": "object",
        "CN": "按唯一数据点名称索引的最新值；名称重复时不会写入该名称。",
        "US": "Latest values indexed by unique point name; duplicate names are omitted.",
        "HK": "按唯一數據點名稱索引的最新值；名稱重複時不會寫入該名稱。"
      }, {
        "name": "points",
        "type": "array",
        "CN": "按上游选择顺序排列的完整点位数组，每项含 dataUuid、dataName、value、updatedAt。",
        "US": "Complete point array in upstream selection order; each item has dataUuid, dataName, value, and updatedAt.",
        "HK": "按上游選擇順序排列的完整點位數組，每項含 dataUuid、dataName、value、updatedAt。"
      }, {
        "name": "timestamps",
        "type": "object",
        "CN": "按数据点 UUID 索引的最后更新时间，单位为 Unix 毫秒。",
        "US": "Last update time by data-point UUID, in Unix milliseconds.",
        "HK": "按數據點 UUID 索引的最後更新時間，單位為 Unix 毫秒。"
      }, {
        "name": "dataUuids",
        "type": "array",
        "CN": "上游设备输入中选择的数据点 UUID 列表。",
        "US": "Data-point UUIDs selected by the upstream device input.",
        "HK": "上游設備輸入中選擇的數據點 UUID 列表。"
      }, {
        "name": "count / complete",
        "type": "number / boolean",
        "CN": "已聚合点数和完整标记；Success 输出时 complete 固定为 true。",
        "US": "Aggregated point count and completeness flag; complete is true on Success.",
        "HK": "已聚合點數和完整標記；Success 輸出時 complete 固定為 true。"
      }, {
        "name": "updatedAt",
        "type": "number",
        "CN": "本次聚合快照的输出时间，单位为 Unix 毫秒。",
        "US": "Emission time of this aggregate snapshot, in Unix milliseconds.",
        "HK": "本次聚合快照的輸出時間，單位為 Unix 毫秒。"
      }, {
        "name": "metadata.aggregateDataUuids",
        "type": "string",
        "CN": "逗号分隔的聚合数据点 UUID 元数据。",
        "US": "Comma-separated aggregate data-point UUID metadata.",
        "HK": "逗號分隔的聚合數據點 UUID 元數據。"
      }, {
        "name": "metadata.aggregateUpdatedDataUuid",
        "type": "string",
        "CN": "本次触发更新的数据点 UUID 元数据。",
        "US": "UUID metadata for the point that triggered this update.",
        "HK": "本次觸發更新的數據點 UUID 元數據。"
      }],
      _0x5d0eab = {
        "CN": {
          "purpose": "汇总同一设备的多个实时数据点，输出一份包含各点最新值的完整快照。",
          "usage": "在设备数据输入中选择多个点，将 Success 连接到聚合节点，再把聚合节点的 Success 连接到条件判断或输出节点。",
          "note": "聚合状态保存在当前流程实例内。条件判断优先使用 values 和稳定的数据点 UUID；byName 只适用于名称唯一的点。",
          "flow": "设备数据输入（选择多个点） --Success--> 多点数据聚合 --Success--> 条件判断 --True/False--> 设备数据输出",
          "overview": "聚合节点自动读取上游选择的数据点 UUID，不需要额外配置。首轮必须等所有点各到达一次；完成后任一点更新都会带上其他点的最近值。",
          "outputIntro": "Success 消息保留本次更新的单点字段，同时加入下面的聚合字段。这样既能继续使用 msg.value，也能用 msg.values 同时判断多个点。",
          "conditions": "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2\n\n// 名称唯一时也可以使用：\nmsg.byName[\"Temperature\"] > 50 && msg.byName[\"Pressure\"] > 1.2"
        },
        "US": {
          "purpose": "Collect multiple real-time points from one device and emit a complete snapshot of their latest values.",
          "usage": "Select multiple points on Device Data Input, connect its Success relation to this node, then connect aggregate Success to a condition or output node.",
          "note": "Aggregate state belongs to the current flow instance. Prefer values with stable data-point UUIDs; byName is only suitable for unique point names.",
          "flow": "Device Data Input (multiple points) --Success--> Multi-point Data Aggregate --Success--> Condition --True/False--> Device Data Output",
          "overview": "The node reads the selected UUIDs from the upstream input automatically. The first snapshot waits until every point has reported once; later point updates carry the latest values of all other points.",
          "outputIntro": "A Success message keeps the single-point fields for the triggering update and adds the aggregate fields below. Existing msg.value logic still works, while msg.values supports multi-point conditions.",
          "conditions": "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2\n\n// Available when point names are unique:\nmsg.byName[\"Temperature\"] > 50 && msg.byName[\"Pressure\"] > 1.2"
        },
        "HK": {
          "purpose": "匯總同一設備的多個實時數據點，輸出一份包含各點最新值的完整快照。",
          "usage": "在設備數據輸入中選擇多個點，將 Success 連接到聚合節點，再把聚合節點的 Success 連接到條件判斷或輸出節點。",
          "note": "聚合狀態保存在當前流程實例內。條件判斷優先使用 values 和穩定的數據點 UUID；byName 只適用於名稱唯一的點。",
          "flow": "設備數據輸入（選擇多個點） --Success--> 多點數據聚合 --Success--> 條件判斷 --True/False--> 設備數據輸出",
          "overview": "聚合節點自動讀取上游選擇的數據點 UUID，不需要額外配置。首輪必須等所有點各到達一次；完成後任一點更新都會帶上其他點的最近值。",
          "outputIntro": "Success 消息保留本次更新的單點字段，同時加入下面的聚合字段。這樣既能繼續使用 msg.value，也能用 msg.values 同時判斷多個點。",
          "conditions": "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2\n\n// 名稱唯一時也可以使用：\nmsg.byName[\"Temperature\"] > 50 && msg.byName[\"Pressure\"] > 1.2"
        }
      },
      _0x4d6618 = {
        "name": "FlowHelp",
        "data": function () {
          return {
            "components": [],
            "selected": null,
            "keyword": ""
          };
        },
        "computed": {
          "standaloneHelp": function () {
            var _0x40818c = _0x4c2e80;
            return this["$route"] && "FlowDesignerHelp" === this["$route"]["name"];
          },
          "fieldColumns": function () {
            var _0x299655 = _0x4c2e80;
            return [{
              "title": this["$t"]("FlowHelp.fieldName"),
              "dataIndex": "name",
              "width": 0xb4
            }, {
              "title": this["$t"]("FlowHelp.fieldDescription"),
              "dataIndex": "label",
              "scopedSlots": {
                "customRender": "label"
              }
            }, {
              "title": this["$t"]("FlowHelp.fieldType"),
              "dataIndex": "type",
              "width": 0x96
            }, {
              "title": this["$t"]("FlowHelp.fieldRequired"),
              "dataIndex": "required",
              "width": 0x50,
              "scopedSlots": {
                "customRender": "required"
              }
            }, {
              "title": this["$t"]("FlowHelp.fieldDefault"),
              "dataIndex": "defaultValue",
              "width": 0xa0,
              "scopedSlots": {
                "customRender": "defaultValue"
              }
            }];
          },
          "outputColumns": function () {
            var _0x52034a = _0x4c2e80;
            return [{
              "title": this["$t"]("FlowHelp.outputField"),
              "dataIndex": "name",
              "width": 0xfa
            }, {
              "title": this["$t"]("FlowHelp.outputType"),
              "dataIndex": "type",
              "width": 0xa0
            }, {
              "title": this["$t"]("FlowHelp.outputDescription"),
              "dataIndex": "description"
            }];
          },
          "componentGuide": function () {
            var _0x1d4f69 = _0x4c2e80;
            return this["guideFor"](this["selected"]);
          },
          "aggregateOutputExample": function () {
            var _0x5e5402 = _0x4c2e80;
            return JSON["stringify"](_0x18706d, null, 0x2);
          },
          "groups": function () {
            var _0x104b44 = _0x4c2e80,
              _0x58947b = this,
              _0x2b7d63 = this["keyword"]["trim"]()["toLowerCase"](),
              _0x456152 = {};
            return this["components"]["filter"](function (_0x3bf2a1) {
              var _0x104241 = _0x104b44;
              return !_0x2b7d63 || ""["concat"](_0x58947b["componentName"](_0x3bf2a1), " ")["concat"](_0x3bf2a1["type"], " ")["concat"](_0x58947b["docFor"](_0x3bf2a1)["purpose"])["toLowerCase"]()["includes"](_0x2b7d63);
            })["forEach"](function (_0x315dc2) {
              var _0x37c597 = _0x104b44;
              (_0x456152[_0x315dc2["category"]] || (_0x456152[_0x315dc2["category"]] = []))["push"](_0x315dc2);
            }), Object["keys"](_0x456152)["map"](function (_0x139c34) {
              return {
                "category": _0x139c34,
                "components": _0x456152[_0x139c34]
              };
            });
          }
        },
        "mounted": function () {
          var _0xcc212b = this;
          return Object(_0x2f9fd6["a"])(Object(_0x1f2ab1["a"])()["mark"](function _0x2975bf() {
            var _0xa1263 = a65_0x4421,
              _0x1fe569,
              _0xc3164;
            return Object(_0x1f2ab1["a"])()["wrap"](function (_0x4c1203) {
              var _0x23cea3 = _0xa1263;
              for (;;) switch (_0x4c1203["prev"] = _0x4c1203["next"]) {
                case 0x0:
                  return _0x4c1203["next"] = 0x2, Object(_0x253833["d"])();
                case 0x2:
                  _0x1fe569 = _0x4c1203["sent"], _0xcc212b["components"] = _0x1fe569["data"] && _0x1fe569["data"]["data"] || [], _0xc3164 = _0xcc212b["$route"] && _0xcc212b["$route"]["query"] && _0xcc212b["$route"]["query"]["component"], _0xcc212b["selected"] = _0xcc212b["components"]["find"](function (_0x5ce224) {
                    return _0x5ce224["type"] === _0xc3164;
                  }) || _0xcc212b["components"][0x0] || null;
                case 0x6:
                case "end":
                  return _0x4c1203["stop"]();
              }
            }, _0x2975bf);
          }))();
        },
        "methods": {
          "closeHelp": function () {
            var _0x43958f = _0x4c2e80;
            this["standaloneHelp"] && window["opener"] && !window["opener"]["closed"] ? window["close"]() : this["standaloneHelp"] ? this["$router"]["push"]({
              "name": "FlowManager"
            }) : this["$router"]["back"]();
          },
          "componentName": function (_0x375a42) {
            var _0x4fc48b = _0x4c2e80,
              _0x2ef658 = Object(_0x19b0b8["a"])(this["$i18n"]["locale"], _0x375a42["type"]);
            if (_0x2ef658) return _0x2ef658;
            if (_0x375a42["labelCn"]) return Object(_0x1fc156["b"])(this["$i18n"]["locale"], _0x375a42["labelCn"], _0x375a42["label"]);
            var _0x2c0b9b = "FlowManager.components."["concat"](_0x375a42["type"]),
              _0x5f49be = this["$t"](_0x2c0b9b);
            return _0x5f49be === _0x2c0b9b ? _0x375a42["label"] || _0x375a42["type"] : _0x5f49be;
          },
          "componentDescription": function (_0x1281a8) {
            var _0x19ed44 = _0x4c2e80,
              _0x544849 = this["docFor"](_0x1281a8);
            return this["plainHelpText"]("US" === this["$i18n"]["locale"] && _0x1281a8["desc"] || _0x544849["usage"]);
          },
          "fieldText": function (_0x74099, _0x3a2787) {
            var _0x487f49 = _0x4c2e80,
              _0x4a80c2 = Object(_0x1fc156["a"])(this["$i18n"]["locale"], this["selected"] && this["selected"]["type"], _0x74099, _0x3a2787);
            if (_0x4a80c2) return "desc" === _0x3a2787 ? this["plainHelpText"](_0x4a80c2) : _0x4a80c2;
            var _0x324eb4 = "label" === _0x3a2787 ? _0x74099["labelCn"] : _0x74099["descCn"];
            if (_0x324eb4) {
              var _0x191c8f = Object(_0x1fc156["b"])(this["$i18n"]["locale"], _0x324eb4, "label" === _0x3a2787 ? _0x74099["label"] : _0x74099["desc"]);
              return "desc" === _0x3a2787 ? this["plainHelpText"](_0x191c8f) : _0x191c8f;
            }
            return "label" === _0x3a2787 ? _0x74099["label"] || _0x74099["name"] : this["plainHelpText"](_0x74099["desc"] || "");
          },
          "categoryName": function (_0x10362f) {
            var _0x5f247c = _0x4c2e80,
              _0xb0b8c7 = "FlowManager.categories."["concat"](_0x10362f),
              _0x3a3f83 = this["$t"](_0xb0b8c7);
            return _0x3a3f83 === _0xb0b8c7 ? _0x10362f : _0x3a3f83;
          },
          "categoryColor": function (_0x4bb01d) {
            var _0xa187dc = _0x4c2e80;
            return {
              "action": "green",
              "common": "purple",
              "flow": "purple",
              "filter": "gold",
              "transform": "blue",
              "external": "orange",
              "ai": "blue",
              "ci": "green",
              "iot": "orange",
              "stats": "purple",
              "storage": "cyan",
              "file": "gold",
              "knowledge": "purple",
              "ism": "cyan"
            }[_0x4bb01d] || "default";
          },
          "guideFor": function (_0x4d1520) {
            var _0x1f4abb = _0x4c2e80;
            if (!_0x4d1520 || "ism/dataAggregate" !== _0x4d1520["type"]) return null;
            var _0x20c5bd = _0x5d0eab[this["$i18n"]["locale"]] ? this["$i18n"]["locale"] : "US";
            return Object(_0x63f486["a"])(Object(_0x63f486["a"])({}, _0x5d0eab[_0x20c5bd]), {}, {
              "relations": _0x6cb252["map"](function (_0x48cb33) {
                return {
                  "name": _0x48cb33["name"],
                  "description": _0x48cb33[_0x20c5bd]
                };
              }),
              "fields": _0x44e81a["map"](function (_0x4499e4) {
                var _0x2812fc = _0x1f4abb;
                return {
                  "name": _0x4499e4["name"],
                  "type": _0x4499e4["type"],
                  "description": _0x4499e4[_0x20c5bd]
                };
              })
            });
          },
          "docFor": function (_0x151ba7) {
            var _0x45f497 = _0x4c2e80,
              _0xaf92f4 = this["guideFor"](_0x151ba7);
            if (_0xaf92f4) return {
              "purpose": _0xaf92f4["purpose"],
              "usage": _0xaf92f4["usage"],
              "note": _0xaf92f4["note"]
            };
            var _0x2d61fc = _0x18d7c8[_0x151ba7["type"]] || ["处理流程消息。", "根据参数说明完成配置，并连接正确的输出关系。", "发布前使用测试数据校验组件行为。"];
            return "US" === this["$i18n"]["locale"] ? {
              "purpose": this["plainHelpText"](_0x151ba7["desc"]) || "Processes messages in the rule chain.",
              "usage": "Configure the parameters below, then connect the output relation to the next node.",
              "note": "Validate the flow with representative input before publishing it."
            } : {
              "purpose": Object(_0x1fc156["b"])(this["$i18n"]["locale"], _0x2d61fc[0x0], _0x2d61fc[0x0]),
              "usage": Object(_0x1fc156["b"])(this["$i18n"]["locale"], _0x2d61fc[0x1], _0x2d61fc[0x1]),
              "note": Object(_0x1fc156["b"])(this["$i18n"]["locale"], _0x2d61fc[0x2], _0x2d61fc[0x2])
            };
          },
          "relations": function (_0x56b0e8) {
            var _0xd77a7c = _0x4c2e80;
            return _0x56b0e8["relationTypes"] && _0x56b0e8["relationTypes"]["length"] ? _0x56b0e8["relationTypes"] : ["Success", "Failure"];
          },
          "relationText": function (_0x538c3e, _0x2656c8) {
            var _0x2003ca = _0x4c2e80,
              _0x48b4d8 = _0x538c3e && _0x538c3e["relationTypeLabels"];
            return Object(_0x1fc156["b"])(this["$i18n"]["locale"], _0x48b4d8 && _0x48b4d8[_0x2656c8] || {
              "Success": "成功",
              "Pending": "等待",
              "Failure": "失败",
              "PartialFailure": "部分失败",
              "Changed": "已变化",
              "Unchanged": "未变化",
              "Ready": "就绪",
              "Confirmed": "已确认",
              "Timeout": "超时",
              "Online": "在线",
              "Offline": "离线",
              "Inactive": "未激活",
              "Disabled": "已禁用",
              "Stale": "数据超时",
              "Recovered": "已恢复",
              "Good": "质量正常",
              "Bad": "质量异常",
              "Uncertain": "质量不确定",
              "NotFound": "未找到",
              "Empty": "无数据"
            }[_0x2656c8] || _0x2656c8, _0x2656c8);
          },
          "plainHelpText": function (_0x599552) {
            var _0x3203a1 = _0x4c2e80;
            return String(_0x599552 || "")["replace"](/<a\b[^>]*>[\s\S]*?<\/a>/gi, " ")["replace"](/https?:\/\/[^\s"'<>]+/gi, " ")["replace"](/<[^>]+>/g, " ")["replace"](/&nbsp;/gi, " ")["replace"](/&amp;/gi, "&")["replace"](/\s+/g, " ")["trim"]();
          },
          "displayValue": function (_0x281394) {
            var _0x2bf430 = _0x4c2e80;
            return null == _0x281394 || "" === _0x281394 ? "-" : "object" === Object(_0x2ed1b4["a"])(_0x281394) ? JSON["stringify"](_0x281394) : String(_0x281394);
          },
          "exampleFor": function (_0x40ab33) {
            var _0x780264 = _0x4c2e80;
            if ("ism/dataAggregate" === _0x40ab33["type"]) return this["aggregateDslExample"]();
            var _0x2ff28e = {};
            (_0x40ab33["fields"] || [])["forEach"](function (_0x2b2bb5) {
              var _0x12c5a6 = _0x780264;
              void 0x0 === _0x2b2bb5["defaultValue"] || null === _0x2b2bb5["defaultValue"] ? _0x2b2bb5["required"] && ("deviceUuid" === _0x2b2bb5["name"] ? _0x2ff28e[_0x2b2bb5["name"]] = "device-uuid" : "dataUuid" === _0x2b2bb5["name"] ? _0x2ff28e[_0x2b2bb5["name"]] = "data-point-uuid" : "dataUuids" === _0x2b2bb5["name"] ? _0x2ff28e[_0x2b2bb5["name"]] = ["data-point-uuid-1", "data-point-uuid-2"] : "outputs" === _0x2b2bb5["name"] ? _0x2ff28e[_0x2b2bb5["name"]] = [{
                "deviceUuid": "device-uuid",
                "dataUuid": "data-point-uuid",
                "value": "${msg.value}"
              }] : _0x2ff28e[_0x2b2bb5["name"]] = "array" === _0x2b2bb5["type"] || String(_0x2b2bb5["type"])["startsWith"]("[]") ? [] : "required-value") : _0x2ff28e[_0x2b2bb5["name"]] = _0x2b2bb5["defaultValue"];
            });
            var _0x57ba60 = ""["concat"](_0x40ab33["type"]["replace"](/[^a-z0-9]/gi, "_"), "_1");
            return JSON["stringify"]({
              "ruleChain": {
                "id": ""["concat"](_0x57ba60, "_example"),
                "name": ""["concat"](this["componentName"](_0x40ab33), " Example"),
                "root": !0x0
              },
              "metadata": {
                "nodes": [{
                  "id": _0x57ba60,
                  "type": _0x40ab33["type"],
                  "name": this["componentName"](_0x40ab33),
                  "debugMode": !0x0,
                  "configuration": _0x2ff28e,
                  "x": 0xf0,
                  "y": 0xb4
                }],
                "connections": []
              }
            }, null, 0x2);
          },
          "aggregateDslExample": function () {
            var _0x118e3e = _0x4c2e80;
            return JSON["stringify"]({
              "ruleChain": {
                "id": "multi_point_condition",
                "name": "Multi-point condition",
                "root": !0x0
              },
              "metadata": {
                "nodes": [{
                  "id": "input",
                  "type": "ism/deviceInput",
                  "name": "Device data input",
                  "configuration": {
                    "deviceUuid": "source-device-uuid",
                    "dataUuids": ["temperature-uuid", "pressure-uuid"]
                  },
                  "x": 0x64,
                  "y": 0xdc
                }, {
                  "id": "aggregate",
                  "type": "ism/dataAggregate",
                  "name": "Multi-point data aggregate",
                  "configuration": {},
                  "x": 0x17c,
                  "y": 0xdc
                }, {
                  "id": "condition",
                  "type": "exprFilter",
                  "name": "Condition",
                  "configuration": {
                    "expr": "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2"
                  },
                  "x": 0x2a8,
                  "y": 0xdc
                }, {
                  "id": "high-output",
                  "type": "ism/deviceOutput",
                  "name": "High output",
                  "configuration": {
                    "deviceUuid": "target-device-uuid",
                    "dataUuid": "target-point-uuid",
                    "value": "1"
                  },
                  "x": 0x3c0,
                  "y": 0x8c
                }, {
                  "id": "normal-output",
                  "type": "ism/deviceOutput",
                  "name": "Normal output",
                  "configuration": {
                    "deviceUuid": "target-device-uuid",
                    "dataUuid": "target-point-uuid",
                    "value": "0"
                  },
                  "x": 0x3c0,
                  "y": 0x12c
                }],
                "connections": [{
                  "fromId": "input",
                  "toId": "aggregate",
                  "type": "Success"
                }, {
                  "fromId": "aggregate",
                  "toId": "condition",
                  "type": "Success"
                }, {
                  "fromId": "condition",
                  "toId": "high-output",
                  "type": "True"
                }, {
                  "fromId": "condition",
                  "toId": "normal-output",
                  "type": "False"
                }]
              }
            }, null, 0x2);
          },
          "defaultFor": function (_0x4386e3) {
            var _0x5e02f2 = _0x4c2e80;
            return "bool" !== _0x4386e3["type"] && (/^(u?int|float)/["test"](_0x4386e3["type"] || "") ? 0x0 : /^map/["test"](_0x4386e3["type"] || "") ? {} : /^\[/["test"](_0x4386e3["type"] || "") ? [] : "");
          }
        }
      },
      _0x4ca992 = (_0x1027e5("5583"), _0x1027e5("2877")),
      _0xbd9294 = Object(_0x4ca992["a"])(_0x4d6618, function () {
        var _0x2918f3 = _0x4c2e80,
          _0x44feb9 = this,
          _0x455479 = _0x44feb9["_self"]["_c"];
        return _0x455479("div", {
          "staticClass": "help-page",
          "class": {
            "standalone-help": _0x44feb9["standaloneHelp"]
          }
        }, [_0x455479("header", {
          "staticClass": "help-header"
        }, [_0x455479("a-button", {
          "attrs": {
            "icon": "arrow-left"
          },
          "on": {
            "click": _0x44feb9["closeHelp"]
          }
        }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.back")))]), _0x455479("strong", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.title")))]), _0x455479("a-input", {
          "staticClass": "help-search",
          "attrs": {
            "allow-clear": "",
            "placeholder": _0x44feb9["$t"]("FlowHelp.search")
          },
          "model": {
            "value": _0x44feb9["keyword"],
            "callback": function (_0x1f1139) {
              var _0xe4665c = _0x2918f3;
              _0x44feb9["keyword"] = _0x1f1139;
            },
            "expression": "keyword"
          }
        }, [_0x455479("a-icon", {
          "attrs": {
            "slot": "prefix",
            "type": "search"
          },
          "slot": "prefix"
        })], 0x1)], 0x1), _0x455479("div", {
          "staticClass": "help-body"
        }, [_0x455479("nav", {
          "staticClass": "help-nav"
        }, [_0x44feb9["_l"](_0x44feb9["groups"], function (_0x48e544) {
          var _0x2a3e15 = _0x2918f3;
          return [_0x455479("div", {
            "key": ""["concat"](_0x48e544["category"], "-title"),
            "staticClass": "nav-title"
          }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["categoryName"](_0x48e544["category"])))]), _0x44feb9["_l"](_0x48e544["components"], function (_0x3c05cc) {
            var _0x5ba5de = _0x2a3e15;
            return _0x455479("button", {
              "key": _0x3c05cc["type"],
              "staticClass": "nav-item",
              "class": {
                "active": _0x44feb9["selected"] && _0x44feb9["selected"]["type"] === _0x3c05cc["type"]
              },
              "on": {
                "click": function (_0x5986d9) {
                  var _0x426631 = _0x5ba5de;
                  _0x44feb9["selected"] = _0x3c05cc;
                }
              }
            }, [_0x455479("span", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentName"](_0x3c05cc)))])]);
          })];
        }), _0x44feb9["groups"]["length"] ? _0x44feb9["_e"]() : _0x455479("a-empty", {
          "attrs": {
            "description": _0x44feb9["$t"]("FlowHelp.noComponents")
          }
        })], 0x2), _0x44feb9["selected"] ? _0x455479("main", {
          "staticClass": "help-detail"
        }, [_0x455479("div", {
          "staticClass": "detail-title"
        }, [_0x455479("div", [_0x455479("h1", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentName"](_0x44feb9["selected"])))]), _0x455479("code", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["selected"]["type"]))])]), _0x455479("a-tag", {
          "attrs": {
            "color": _0x44feb9["categoryColor"](_0x44feb9["selected"]["category"])
          }
        }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["categoryName"](_0x44feb9["selected"]["category"])))])], 0x1), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.purpose")))]), _0x455479("p", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["docFor"](_0x44feb9["selected"])["purpose"]))]), _0x455479("p", {
          "staticClass": "muted"
        }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentDescription"](_0x44feb9["selected"])))])]), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.usage")))]), _0x455479("ol", [_0x455479("li", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.drag", {
          "name": _0x44feb9["componentName"](_0x44feb9["selected"])
        })))]), _0x455479("li", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["docFor"](_0x44feb9["selected"])["usage"]))]), (_0x44feb9["selected"]["fields"] || [])["length"] ? _0x455479("li", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.configure")))]) : _0x44feb9["_e"](), _0x455479("li", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.connect")))])])]), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.parameters")))]), (_0x44feb9["selected"]["fields"] || [])["length"] ? _0x455479("a-table", {
          "attrs": {
            "columns": _0x44feb9["fieldColumns"],
            "data-source": _0x44feb9["selected"]["fields"],
            "row-key": function (_0x3d2c18) {
              var _0xd56762 = _0x2918f3;
              return _0x3d2c18["name"];
            },
            "pagination": !0x1,
            "size": "small",
            "bordered": ""
          },
          "scopedSlots": _0x44feb9["_u"]([{
            "key": "label",
            "fn": function (_0x1d7d3c, _0x4a1767) {
              var _0x5ae32f = _0x2918f3;
              return [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["fieldText"](_0x4a1767, "label")))];
            }
          }, {
            "key": "required",
            "fn": function (_0x19b64a) {
              var _0x2d8ab4 = _0x2918f3;
              return [_0x455479("a-tag", {
                "attrs": {
                  "color": _0x19b64a ? "red" : "default"
                }
              }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x19b64a ? _0x44feb9["$t"]("FlowHelp.required") : _0x44feb9["$t"]("FlowHelp.optional")))])];
            }
          }, {
            "key": "defaultValue",
            "fn": function (_0x3912d5) {
              var _0x52e2ec = _0x2918f3;
              return [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["displayValue"](_0x3912d5)))];
            }
          }], null, !0x1, 0x554f44b3)
        }) : _0x455479("a-alert", {
          "attrs": {
            "message": _0x44feb9["$t"]("FlowHelp.noParameters"),
            "type": "info",
            "show-icon": ""
          }
        })], 0x1), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.relations")))]), _0x455479("div", {
          "staticClass": "relations"
        }, _0x44feb9["_l"](_0x44feb9["relations"](_0x44feb9["selected"]), function (_0xcd8a17) {
          var _0x3b385a = _0x2918f3;
          return _0x455479("a-tag", {
            "key": _0xcd8a17,
            "attrs": {
              "color": "blue"
            }
          }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["relationText"](_0x44feb9["selected"], _0xcd8a17)))]);
        }), 0x1), _0x455479("p", {
          "staticClass": "muted"
        }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.relationHint")))]), _0x44feb9["componentGuide"] ? _0x455479("dl", {
          "staticClass": "relation-detail"
        }, _0x44feb9["_l"](_0x44feb9["componentGuide"]["relations"], function (_0xe7baad) {
          var _0x7f63d1 = _0x2918f3;
          return _0x455479("div", {
            "key": _0xe7baad["name"]
          }, [_0x455479("dt", [_0x455479("code", [_0x44feb9["_v"](_0x44feb9["_s"](_0xe7baad["name"]))])]), _0x455479("dd", [_0x44feb9["_v"](_0x44feb9["_s"](_0xe7baad["description"]))])]);
        }), 0x0) : _0x44feb9["_e"]()]), _0x44feb9["componentGuide"] ? [_0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.dataFlow")))]), _0x455479("pre", {
          "staticClass": "flow-route"
        }, [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentGuide"]["flow"]))]), _0x455479("p", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentGuide"]["overview"]))])]), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.outputMessage")))]), _0x455479("p", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentGuide"]["outputIntro"]))]), _0x455479("a-table", {
          "attrs": {
            "columns": _0x44feb9["outputColumns"],
            "data-source": _0x44feb9["componentGuide"]["fields"],
            "row-key": "name",
            "pagination": !0x1,
            "size": "small",
            "bordered": ""
          }
        }), _0x455479("h3", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.outputExample")))]), _0x455479("pre", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["aggregateOutputExample"]))]), _0x455479("h3", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.conditionExamples")))]), _0x455479("pre", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["componentGuide"]["conditions"]))])], 0x1)] : _0x44feb9["_e"](), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.dsl")))]), _0x455479("pre", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["exampleFor"](_0x44feb9["selected"])))])]), _0x455479("section", [_0x455479("h2", [_0x44feb9["_v"](_0x44feb9["_s"](_0x44feb9["$t"]("FlowHelp.notes")))]), _0x455479("a-alert", {
          "attrs": {
            "message": _0x44feb9["docFor"](_0x44feb9["selected"])["note"],
            "type": _0x44feb9["selected"]["unsafe"] ? "warning" : "info",
            "show-icon": ""
          }
        })], 0x1)], 0x2) : _0x455479("main", {
          "staticClass": "help-detail"
        }, [_0x455479("a-empty", {
          "attrs": {
            "description": _0x44feb9["$t"]("FlowHelp.selectComponent")
          }
        })], 0x1)])]);
      }, [], !0x1, null, "40bacef4", null);
    _0x52b604["default"] = _0xbd9294["exports"];
  },
  "d27a": function (_0x346526, _0x3d7300, _0x35d5e9) {
    'use strict';

    var _0x585d29 = a65_0x139fdf;
    _0x35d5e9["d"](_0x3d7300, "a", function () {
      return _0x443410;
    });
    var _0x9dbd8f = _0x35d5e9("5530"),
      _0x558b8b = {
        "endpoint/beanstalkdTubeset": "Beanstalkd 管道集",
        "endpoint/grpc/stream": "gRPC 流服务",
        "endpoint/http": "HTTP 服务",
        "endpoint/kafka": "Kafka 消费端",
        "endpoint/mcpServer": "MCP 服务端",
        "endpoint/mqtt": "MQTT 服务",
        "endpoint/mysql_cdc": "MySQL 数据变更",
        "endpoint/nats": "NATS 服务",
        "endpoint/net": "网络服务",
        "endpoint/net_client": "网络客户端",
        "endpoint/nsq": "NSQ 消费端",
        "endpoint/opcua": "OPC UA 服务",
        "endpoint/pulsar": "Pulsar 消费端",
        "endpoint/rabbitmq": "RabbitMQ 消费端",
        "endpoint/redis": "Redis 服务",
        "endpoint/redis/stream": "Redis 流",
        "endpoint/schedule": "定时调度",
        "endpoint/ws": "WebSocket 服务",
        "endpoint/ws_client": "WebSocket 客户端",
        "endpoint/wukongim": "悟空 IM 服务",
        "ai/agent": "AI 智能体",
        "ai/createImage": "AI 图像生成",
        "ai/intent": "意图识别",
        "ai/llm": "文本生成",
        "ai/localIntent": "本地意图识别",
        "ai/mcpClient": "MCP 客户端",
        "break": "中断循环",
        "cacheDelete": "删除缓存",
        "cacheGet": "读取缓存",
        "cacheSet": "写入缓存",
        "ci/gitClone": "克隆 Git 仓库",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "创建 Git 标签",
        "ci/gitLog": "读取 Git 日志",
        "ci/gitPush": "推送 Git 仓库",
        "ci/ps": "PowerShell 脚本",
        "comment": "注释",
        "dbClient": "数据库操作",
        "delay": "延时",
        "end": "结束",
        "exec": "执行命令",
        "exprFilter": "条件判断",
        "exprTransform": "表达式转换",
        "fetchNodeOutput": "获取节点输出",
        "fieldFilter": "字段过滤",
        "flow": "子流程",
        "for": "循环",
        "fork": "并行分支",
        "functions": "函数调用",
        "groupAction": "动作组",
        "groupFilter": "过滤器组",
        "inclusive": "包容网关",
        "join": "汇合",
        "jsFilter": "JavaScript 过滤",
        "jsSwitch": "JavaScript 分支",
        "jsTransform": "JavaScript 转换",
        "log": "日志",
        "metadataTransform": "元数据转换",
        "mqttClient": "MQTT 客户端",
        "msgTypeSwitch": "消息类型分支",
        "net": "网络请求",
        "ref": "引用节点",
        "restApiCall": "REST API 调用",
        "sendEmail": "发送邮件",
        "ssh": "SSH 命令",
        "switch": "条件分支",
        "text/template": "文本模板",
        "while": "条件循环",
        "x/beanstalkdTube": "Beanstalkd 管道",
        "x/beanstalkdWorker": "Beanstalkd 工作器",
        "x/fileDelete": "删除文件",
        "x/fileList": "文件列表",
        "x/fileRead": "读取文件",
        "x/fileWrite": "写入文件",
        "x/grpcClient": "gRPC 客户端",
        "x/kafkaProducer": "Kafka 生产端",
        "x/luaFilter": "Lua 过滤",
        "x/luaTransform": "Lua 转换",
        "x/modbus": "Modbus 客户端",
        "x/mongodbClient": "MongoDB 客户端",
        "x/natsClient": "NATS 客户端",
        "x/nsqClient": "NSQ 客户端",
        "x/opcuaRead": "读取 OPC UA",
        "x/opcuaWrite": "写入 OPC UA",
        "x/opengeminiQuery": "查询 openGemini",
        "x/opengeminiWrite": "写入 openGemini",
        "x/otel": "OpenTelemetry 追踪",
        "x/pulsarClient": "Pulsar 客户端",
        "x/python": "Python 脚本",
        "x/rabbitmqClient": "RabbitMQ 客户端",
        "x/receiveEmail": "接收邮件",
        "x/redisClient": "Redis 客户端",
        "x/redisPub": "Redis 发布",
        "x/serialControl": "串口控制",
        "x/serialIn": "串口输入",
        "x/serialOut": "串口输出",
        "x/serialRequest": "串口请求",
        "x/streamAggregator": "流数据聚合",
        "x/streamTransform": "流数据转换",
        "x/wukongimSender": "悟空 IM 发送",
        "ism/deviceInput": "设备数据输入",
        "ism/dataAggregate": "多点数据聚合",
        "ism/deviceOutput": "设备数据输出",
        "ism/realtimeAlarm": "实时告警输入",
        "ism/historyData": "历史数据读取",
        "ism/historyAlarm": "历史告警读取",
        "ism/deviceBatchOutput": "设备批量输出",
        "ism/changeFilter": "数据变化过滤",
        "ism/windowAggregate": "时间窗口聚合",
        "ism/writeAndConfirm": "写入并确认",
        "ism/deviceStatusInput": "设备状态输入",
        "ism/staleDetector": "数据超时监测",
        "ism/derivedDataOutput": "派生数据输出",
        "ism/dataQuality": "数据质量判断",
        "ism/alarmAction": "告警操作",
        "ism/historyStats": "历史数据统计",
        "simple_admission": "极简录取规则链"
      },
      _0x505e64 = {
        "endpoint/beanstalkdTubeset": "Beanstalkd Tube Set",
        "endpoint/grpc/stream": "gRPC Stream Server",
        "endpoint/http": "HTTP Server",
        "endpoint/kafka": "Kafka Consumer",
        "endpoint/mcpServer": "MCP Server",
        "endpoint/mqtt": "MQTT Server",
        "endpoint/mysql_cdc": "MySQL CDC",
        "endpoint/nats": "NATS Server",
        "endpoint/net": "Network Server",
        "endpoint/net_client": "Network Client",
        "endpoint/nsq": "NSQ Consumer",
        "endpoint/opcua": "OPC UA Server",
        "endpoint/pulsar": "Pulsar Consumer",
        "endpoint/rabbitmq": "RabbitMQ Consumer",
        "endpoint/redis": "Redis Server",
        "endpoint/redis/stream": "Redis Stream",
        "endpoint/schedule": "Scheduler",
        "endpoint/ws": "WebSocket Server",
        "endpoint/ws_client": "WebSocket Client",
        "endpoint/wukongim": "WukongIM Server",
        "ai/agent": "AI Agent",
        "ai/createImage": "AI Image Generation",
        "ai/intent": "Intent Recognition",
        "ai/llm": "Text Generation",
        "ai/localIntent": "Local Intent Recognition",
        "ai/mcpClient": "MCP Client",
        "break": "Break Loop",
        "cacheDelete": "Delete Cache",
        "cacheGet": "Read Cache",
        "cacheSet": "Write Cache",
        "ci/gitClone": "Git Clone",
        "ci/gitCommit": "Git Commit",
        "ci/gitCreateTag": "Git Create Tag",
        "ci/gitLog": "Git Log",
        "ci/gitPush": "Git Push",
        "ci/ps": "PowerShell Script",
        "comment": "Comment",
        "dbClient": "Database Operation",
        "delay": "Delay",
        "end": "End",
        "exec": "Execute Command",
        "exprFilter": "Condition",
        "exprTransform": "Expression Transform",
        "fetchNodeOutput": "Fetch Node Output",
        "fieldFilter": "Field Filter",
        "flow": "Subflow",
        "for": "For Loop",
        "fork": "Parallel Fork",
        "functions": "Function Call",
        "groupAction": "Action Group",
        "groupFilter": "Filter Group",
        "inclusive": "Inclusive Gateway",
        "join": "Join",
        "jsFilter": "JavaScript Filter",
        "jsSwitch": "JavaScript Switch",
        "jsTransform": "JavaScript Transform",
        "log": "Log",
        "metadataTransform": "Metadata Transform",
        "mqttClient": "MQTT Client",
        "msgTypeSwitch": "Message Type Switch",
        "net": "Network Request",
        "ref": "Reference Node",
        "restApiCall": "REST API Call",
        "sendEmail": "Send Email",
        "ssh": "SSH Command",
        "switch": "Conditional Switch",
        "text/template": "Text Template",
        "while": "While Loop",
        "x/beanstalkdTube": "Beanstalkd Tube",
        "x/beanstalkdWorker": "Beanstalkd Worker",
        "x/fileDelete": "Delete File",
        "x/fileList": "List Files",
        "x/fileRead": "Read File",
        "x/fileWrite": "Write File",
        "x/grpcClient": "gRPC Client",
        "x/kafkaProducer": "Kafka Producer",
        "x/luaFilter": "Lua Filter",
        "x/luaTransform": "Lua Transform",
        "x/modbus": "Modbus Client",
        "x/mongodbClient": "MongoDB Client",
        "x/natsClient": "NATS Client",
        "x/nsqClient": "NSQ Client",
        "x/opcuaRead": "OPC UA Read",
        "x/opcuaWrite": "OPC UA Write",
        "x/opengeminiQuery": "openGemini Query",
        "x/opengeminiWrite": "openGemini Write",
        "x/otel": "OpenTelemetry Tracing",
        "x/pulsarClient": "Pulsar Client",
        "x/python": "Python Script",
        "x/rabbitmqClient": "RabbitMQ Client",
        "x/receiveEmail": "Receive Email",
        "x/redisClient": "Redis Client",
        "x/redisPub": "Redis Publish",
        "x/serialControl": "Serial Control",
        "x/serialIn": "Serial Input",
        "x/serialOut": "Serial Output",
        "x/serialRequest": "Serial Request",
        "x/streamAggregator": "Stream Aggregation",
        "x/streamTransform": "Stream Transform",
        "x/wukongimSender": "WukongIM Sender",
        "ism/deviceInput": "Device Data Input",
        "ism/dataAggregate": "Multi-point Data Aggregate",
        "ism/deviceOutput": "Device Data Output",
        "ism/realtimeAlarm": "Real-time Alarm Input",
        "ism/historyData": "Read History Data",
        "ism/historyAlarm": "Read History Alarms",
        "ism/deviceBatchOutput": "Device Batch Output",
        "ism/changeFilter": "Data Change Filter",
        "ism/windowAggregate": "Time Window Aggregate",
        "ism/writeAndConfirm": "Write and Confirm",
        "ism/deviceStatusInput": "Device Status Input",
        "ism/staleDetector": "Data Stale Detector",
        "ism/derivedDataOutput": "Derived Data Output",
        "ism/dataQuality": "Data Quality",
        "ism/alarmAction": "Alarm Action",
        "ism/historyStats": "History Statistics",
        "simple_admission": "Simple Admission Rule Chain"
      },
      _0x515f5f = Object(_0x9dbd8f["a"])(Object(_0x9dbd8f["a"])({}, _0x558b8b), {}, {
        "endpoint/beanstalkdTubeset": "Beanstalkd 管道集",
        "endpoint/grpc/stream": "gRPC 串流服務",
        "endpoint/http": "HTTP 服務",
        "endpoint/kafka": "Kafka 消費端",
        "endpoint/mcpServer": "MCP 服務端",
        "endpoint/mqtt": "MQTT 服務",
        "endpoint/mysql_cdc": "MySQL 數據變更",
        "endpoint/nats": "NATS 服務",
        "endpoint/net": "網絡服務",
        "endpoint/net_client": "網絡客戶端",
        "endpoint/nsq": "NSQ 消費端",
        "endpoint/opcua": "OPC UA 服務",
        "endpoint/pulsar": "Pulsar 消費端",
        "endpoint/rabbitmq": "RabbitMQ 消費端",
        "endpoint/redis": "Redis 服務",
        "endpoint/redis/stream": "Redis 串流",
        "endpoint/schedule": "定時調度",
        "endpoint/ws": "WebSocket 服務",
        "endpoint/ws_client": "WebSocket 客戶端",
        "endpoint/wukongim": "悟空 IM 服務",
        "ai/agent": "AI 智能體",
        "ai/createImage": "AI 圖像生成",
        "ai/intent": "意圖識別",
        "ai/llm": "文本生成",
        "ai/localIntent": "本地意圖識別",
        "ai/mcpClient": "MCP 客戶端",
        "break": "中斷循環",
        "cacheDelete": "刪除緩存",
        "cacheGet": "讀取緩存",
        "cacheSet": "寫入緩存",
        "ci/gitClone": "克隆 Git 倉庫",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "建立 Git 標籤",
        "ci/gitLog": "讀取 Git 日誌",
        "ci/gitPush": "推送 Git 倉庫",
        "comment": "註釋",
        "dbClient": "數據庫操作",
        "delay": "延時",
        "end": "結束",
        "exec": "執行命令",
        "exprFilter": "條件判斷",
        "exprTransform": "表達式轉換",
        "fetchNodeOutput": "取得節點輸出",
        "fieldFilter": "欄位過濾",
        "flow": "子流程",
        "for": "循環",
        "fork": "並行分支",
        "functions": "函數調用",
        "groupAction": "動作組",
        "groupFilter": "過濾器組",
        "inclusive": "包容閘道",
        "join": "匯合",
        "jsFilter": "JavaScript 過濾",
        "jsSwitch": "JavaScript 分支",
        "jsTransform": "JavaScript 轉換",
        "log": "日誌",
        "metadataTransform": "元數據轉換",
        "mqttClient": "MQTT 客戶端",
        "msgTypeSwitch": "消息類型分支",
        "net": "網絡請求",
        "ref": "引用節點",
        "restApiCall": "REST API 調用",
        "sendEmail": "發送郵件",
        "ssh": "SSH 命令",
        "switch": "條件分支",
        "text/template": "文本模板",
        "while": "條件循環",
        "x/beanstalkdTube": "Beanstalkd 管道",
        "x/beanstalkdWorker": "Beanstalkd 工作器",
        "x/fileDelete": "刪除文件",
        "x/fileList": "文件列表",
        "x/fileRead": "讀取文件",
        "x/fileWrite": "寫入文件",
        "x/grpcClient": "gRPC 客戶端",
        "x/kafkaProducer": "Kafka 生產端",
        "x/luaFilter": "Lua 過濾",
        "x/luaTransform": "Lua 轉換",
        "x/modbus": "Modbus 客戶端",
        "x/mongodbClient": "MongoDB 客戶端",
        "x/natsClient": "NATS 客戶端",
        "x/nsqClient": "NSQ 客戶端",
        "x/opcuaRead": "讀取 OPC UA",
        "x/opcuaWrite": "寫入 OPC UA",
        "x/opengeminiQuery": "查詢 openGemini",
        "x/opengeminiWrite": "寫入 openGemini",
        "x/otel": "OpenTelemetry 追蹤",
        "x/pulsarClient": "Pulsar 客戶端",
        "x/python": "Python 腳本",
        "x/rabbitmqClient": "RabbitMQ 客戶端",
        "x/receiveEmail": "接收郵件",
        "x/redisClient": "Redis 客戶端",
        "x/redisPub": "Redis 發佈",
        "x/serialControl": "串口控制",
        "x/serialIn": "串口輸入",
        "x/serialOut": "串口輸出",
        "x/serialRequest": "串口請求",
        "x/streamAggregator": "串流數據聚合",
        "x/streamTransform": "串流數據轉換",
        "x/wukongimSender": "悟空 IM 發送",
        "ism/deviceInput": "設備數據輸入",
        "ism/dataAggregate": "多點數據聚合",
        "ism/deviceOutput": "設備數據輸出",
        "ism/realtimeAlarm": "實時告警輸入",
        "ism/historyData": "歷史數據讀取",
        "ism/historyAlarm": "歷史告警讀取",
        "ism/deviceBatchOutput": "設備批量輸出",
        "ism/changeFilter": "數據變化過濾",
        "ism/windowAggregate": "時間窗口聚合",
        "ism/writeAndConfirm": "寫入並確認",
        "ism/deviceStatusInput": "設備狀態輸入",
        "ism/staleDetector": "數據超時監測",
        "ism/derivedDataOutput": "派生數據輸出",
        "ism/dataQuality": "數據質量判斷",
        "ism/alarmAction": "告警操作",
        "ism/historyStats": "歷史數據統計"
      }),
      _0x283193 = {
        "CN": _0x558b8b,
        "US": _0x505e64,
        "HK": _0x515f5f
      };
    function _0x443410(_0x227c14, _0x54edf0) {
      return (_0x283193[_0x227c14] || _0x505e64)[_0x54edf0] || "";
    }
  }
}]);