(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-413b5da0"], {
  40578: function (arg_1, arg_2, arg_3) {},
  5583: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("40578");
  },
  9516: function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.r(arg_14), arg_15("a4d3"), arg_15("e01a"), arg_15("b0c0");
    var v_16 = arg_15("53ca"),
      v_17 = arg_15("5530"),
      v_18 = arg_15("c7eb"),
      v_19 = arg_15("1da1"),
      v_20 = (arg_15("99af"), arg_15("4de4"), arg_15("7db0"), arg_15("caad"), arg_15("d81d"), arg_15("14d9"), arg_15("e9c4"), arg_15("b64b"), arg_15("d3b7"), arg_15("ac1f"), arg_15("00b4"), arg_15("2532"), arg_15("5319"), arg_15("2ca0"), arg_15("498a"), arg_15("0643"), arg_15("2382"), arg_15("fffc"), arg_15("4e3e"), arg_15("a573"), arg_15("159b"), arg_15("a069")),
      v_21 = arg_15("d27a"),
      v_22 = arg_15("b369"),
      v_23 = {
        delay: ["延迟消息后再继续执行，适合等待设备响应或流程节流。", "设置延迟时间和最大等待消息数；延迟结束后从 Success 关系继续。", "延迟会占用待处理队列，不要设置过大的等待数量。"],
        exec: ["在服务器上执行受控命令。", "配置允许执行的命令及参数，仅用于可信的运维流程。", "高风险组件。命令权限和白名单必须由管理员严格限制。"],
        fetchNodeOutput: ["获取指定节点最近一次输出，供后续节点复用。", "填写目标节点 ID，并决定找不到输出时是否使用当前消息。", "目标节点必须已经执行，否则可能只能取得当前消息或空结果。"],
        functions: ["调用后端预先注册的 Go 函数。", "填写已注册的函数名称；函数参数由对应函数定义决定。", "只能调用服务端已经注册的函数，不能在页面中临时创建。"],
        log: ["使用 JavaScript 将消息格式化后写入日志。", "编写返回字符串的脚本，可读取 msg、metadata 和 msgType。", "不要在生产环境输出密码、令牌等敏感数据。"],
        break: ["中断 for、while 或 iterator 循环。", "放在循环分支中，并通过条件节点决定何时进入该节点。", "在循环之外使用没有实际意义。"],
        comment: ["在流程图中添加说明，不处理业务消息。", "填写说明文本，用于记录流程意图和维护信息。", "注释不会改变消息，也不应连接为关键业务节点。"],
        end: ["立即结束当前消息的流程执行。", "将无需继续处理的分支连接到结束节点。", "到达该节点后的下游连接不会再执行。"],
        for: ["按指定次数循环执行一组节点。", "配置循环次数、起始值和步长，在循环体末尾连接回循环节点。", "必须设计明确的结束条件，避免大量循环阻塞流程。"],
        fork: ["把一条消息并行发送到多个分支。", "为每个并行处理路径建立输出连接，后续可使用 Join 汇合。", "并行分支会同时执行，共享外部资源时要考虑并发安全。"],
        groupAction: ["按顺序执行一组动作节点。", "配置或连接需要组合执行的动作，并处理组合后的结果。", "组内任一动作失败时应连接 Failure 分支。"],
        inclusive: ["根据条件选择一个或多个满足条件的分支。", "为不同输出关系配置判断条件，满足条件的分支可同时执行。", "应提供兜底分支，防止消息没有可用出口。"],
        iterator: ["遍历数组或集合，让每个元素进入后续流程。", "指定待遍历数据，循环体处理单个元素，完成后汇总或结束。", "输入必须是可遍历数据，注意大数组的执行开销。"],
        join: ["等待并行分支完成并合并结果。", "与 Fork 等分支组件配合，设置等待数量或超时策略。", "分支未到达 Join 时可能一直等待，应设置合理的完成条件。"],
        ref: ["引用同一规则链中的可复用组件配置。", "填写目标组件类型或节点 ID，复用已有处理逻辑。", "被引用目标必须存在，且配置应与当前消息结构兼容。"],
        switch: ["依据多个条件把消息路由到不同关系。", "配置条件与关系名称，再将每个关系连接到对应处理节点。", "条件按配置规则匹配，建议增加默认分支。"],
        while: ["条件成立时重复执行循环体。", "配置布尔表达式，并在循环体中更新表达式依赖的数据。", "必须保证条件最终变为 false，防止无限循环。"],
        flow: ["调用另一个已发布规则链，实现流程复用。", "填写目标规则链 ID targetId，并选择是否直接转发子流程输出。", "目标流程必须已加载且 ID 正确，避免形成循环引用。"],
        exprFilter: ["使用表达式判断消息是否通过。", "表达式返回 true 时走 True，返回 false 时走 False。", "表达式字段必须与实际消息结构一致，发布前用测试数据校验。"],
        fieldFilter: ["比较指定消息字段并进行过滤。", "选择字段、比较操作和值，根据结果连接 True 和 False。", "字段不存在或类型不匹配时通常进入失败关系。"],
        groupFilter: ["组合多个过滤条件。", "设置 AND/OR 逻辑及子条件，用于复杂业务判断。", "复杂条件建议拆分并命名，便于调试。"],
        jsFilter: ["用 JavaScript 返回布尔结果过滤消息。", "脚本读取 msg、metadata、msgType，并返回 true 或 false。", "高风险组件。脚本必须限制执行时间并避免访问敏感信息。"],
        jsSwitch: ["用 JavaScript 动态返回分支关系。", "脚本根据消息返回关系名称，并建立同名连接线。", "返回值必须与连接关系完全一致。"],
        msgTypeSwitch: ["根据消息类型路由。", "配置允许的消息类型，每种类型连接对应关系。", "上游组件必须正确设置 msgType。"],
        exprTransform: ["使用表达式修改消息数据。", "编写表达式生成新值或新对象，输出交给后续节点。", "转换后数据结构变化时，需要同步调整下游字段引用。"],
        jsTransform: ["使用 JavaScript 转换消息、元数据和消息类型。", "脚本返回包含 msg、metadata、msgType 的结果对象。", "高风险组件。脚本异常会中断当前分支。"],
        metadataTransform: ["增加、修改或删除消息元数据。", "配置元数据键和值，供后续组件读取。", "避免覆盖系统使用的追踪标识和内部元数据。"],
        "text/template": ["使用 Go 模板格式化文本消息。", "在模板中引用消息字段，生成字符串结果。", "字段缺失可能生成空值，重要字段应先校验。"],
        cacheGet: ["从共享缓存读取值。", "配置缓存键，读取结果写入消息或元数据。", "必须处理缓存不存在和过期的情况。"],
        cacheSet: ["向共享缓存写入值。", "配置键、值和过期时间。", "设置合理过期时间，避免缓存无限增长。"],
        cacheDelete: ["删除指定缓存项。", "配置需要删除的缓存键。", "删除操作不可恢复，键名应避免误匹配。"],
        dbClient: ["执行数据库查询或更新。", "选择数据库资源并配置参数化 SQL。", "禁止拼接不可信输入，写操作应控制权限和事务。"],
        mqttClient: ["向 MQTT Broker 发布消息。", "配置 Broker、主题、QoS 和消息内容。", "确认网络、认证和主题权限；避免发布循环。"],
        net: ["通过 TCP/UDP 与外部服务通信。", "配置协议、地址、超时和发送内容。", "必须设置超时并处理网络断开。"],
        restApiCall: ["调用外部 HTTP/REST 接口。", "配置 URL、方法、请求头、请求体和超时。", "敏感凭据应使用安全配置，不要直接写入流程定义。"],
        sendEmail: ["通过邮件服务器发送通知。", "配置收件人、主题、正文和邮件服务器资源。", "注意发送频率，防止告警风暴。"],
        ssh: ["通过 SSH 在远程主机执行命令。", "配置主机、认证信息、命令和超时。", "高风险组件。使用最小权限账号并限制可执行命令。"],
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
      v_24 = {
        deviceUuid: "device-001",
        deviceName: "Cooling unit",
        dataUuid: "temperature-uuid",
        dataName: "Temperature",
        value: 55.2,
        values: {
          "temperature-uuid": 55.2,
          "pressure-uuid": 1.5
        },
        byName: {
          Temperature: 55.2,
          Pressure: 1.5
        },
        points: [{
          dataUuid: "temperature-uuid",
          dataName: "Temperature",
          value: 55.2,
          updatedAt: 1784606400000
        }, {
          dataUuid: "pressure-uuid",
          dataName: "Pressure",
          value: 1.5,
          updatedAt: 1784606398000
        }],
        timestamps: {
          "temperature-uuid": 1784606400000,
          "pressure-uuid": 1784606398000
        },
        dataUuids: ["temperature-uuid", "pressure-uuid"],
        count: 2,
        complete: !0,
        updatedAt: 1784606400000
      },
      v_25 = [{
        name: "Success",
        CN: "所有已选数据点都至少收到一次数据后，输出完整的最新值快照；之后任一点更新都会再次输出。",
        US: "Emits a complete latest-value snapshot after every selected point has reported once; every later update emits again.",
        HK: "所有已選數據點都至少收到一次數據後，輸出完整的最新值快照；之後任一點更新都會再次輸出。"
      }, {
        name: "Pending",
        CN: "首轮数据尚未收齐，只缓存当前数据。通常不需要连接该关系。",
        US: "The initial set is incomplete, so the current value is cached without producing a complete snapshot. Usually left unconnected.",
        HK: "首輪數據尚未收齊，只緩存當前數據。通常不需要連接該關係。"
      }, {
        name: "Failure",
        CN: "输入不是 JSON、缺少 dataUuid/value，或数据点不在上游选择列表中。",
        US: "The input is not JSON, dataUuid/value is missing, or the point is not in the upstream selection.",
        HK: "輸入不是 JSON、缺少 dataUuid/value，或數據點不在上游選擇列表中。"
      }],
      v_26 = [{
        name: "deviceUuid / deviceName",
        type: "string",
        CN: "当前设备的 UUID 和名称。",
        US: "UUID and name of the current device.",
        HK: "當前設備的 UUID 和名稱。"
      }, {
        name: "dataUuid / dataName / value",
        type: "string / any",
        CN: "本次触发更新的数据点及其值，保持单点输入字段兼容。",
        US: "The point updated by this event and its value; preserves single-point input compatibility.",
        HK: "本次觸發更新的數據點及其值，保持單點輸入字段兼容。"
      }, {
        name: "values",
        type: "object",
        CN: "按数据点 UUID 索引的最新值，建议条件判断使用此字段。",
        US: "Latest values indexed by data-point UUID; recommended for conditions.",
        HK: "按數據點 UUID 索引的最新值，建議條件判斷使用此字段。"
      }, {
        name: "byName",
        type: "object",
        CN: "按唯一数据点名称索引的最新值；名称重复时不会写入该名称。",
        US: "Latest values indexed by unique point name; duplicate names are omitted.",
        HK: "按唯一數據點名稱索引的最新值；名稱重複時不會寫入該名稱。"
      }, {
        name: "points",
        type: "array",
        CN: "按上游选择顺序排列的完整点位数组，每项含 dataUuid、dataName、value、updatedAt。",
        US: "Complete point array in upstream selection order; each item has dataUuid, dataName, value, and updatedAt.",
        HK: "按上游選擇順序排列的完整點位數組，每項含 dataUuid、dataName、value、updatedAt。"
      }, {
        name: "timestamps",
        type: "object",
        CN: "按数据点 UUID 索引的最后更新时间，单位为 Unix 毫秒。",
        US: "Last update time by data-point UUID, in Unix milliseconds.",
        HK: "按數據點 UUID 索引的最後更新時間，單位為 Unix 毫秒。"
      }, {
        name: "dataUuids",
        type: "array",
        CN: "上游设备输入中选择的数据点 UUID 列表。",
        US: "Data-point UUIDs selected by the upstream device input.",
        HK: "上游設備輸入中選擇的數據點 UUID 列表。"
      }, {
        name: "count / complete",
        type: "number / boolean",
        CN: "已聚合点数和完整标记；Success 输出时 complete 固定为 true。",
        US: "Aggregated point count and completeness flag; complete is true on Success.",
        HK: "已聚合點數和完整標記；Success 輸出時 complete 固定為 true。"
      }, {
        name: "updatedAt",
        type: "number",
        CN: "本次聚合快照的输出时间，单位为 Unix 毫秒。",
        US: "Emission time of this aggregate snapshot, in Unix milliseconds.",
        HK: "本次聚合快照的輸出時間，單位為 Unix 毫秒。"
      }, {
        name: "metadata.aggregateDataUuids",
        type: "string",
        CN: "逗号分隔的聚合数据点 UUID 元数据。",
        US: "Comma-separated aggregate data-point UUID metadata.",
        HK: "逗號分隔的聚合數據點 UUID 元數據。"
      }, {
        name: "metadata.aggregateUpdatedDataUuid",
        type: "string",
        CN: "本次触发更新的数据点 UUID 元数据。",
        US: "UUID metadata for the point that triggered this update.",
        HK: "本次觸發更新的數據點 UUID 元數據。"
      }],
      v_27 = {
        CN: {
          purpose: "汇总同一设备的多个实时数据点，输出一份包含各点最新值的完整快照。",
          usage: "在设备数据输入中选择多个点，将 Success 连接到聚合节点，再把聚合节点的 Success 连接到条件判断或输出节点。",
          note: "聚合状态保存在当前流程实例内。条件判断优先使用 values 和稳定的数据点 UUID；byName 只适用于名称唯一的点。",
          flow: "设备数据输入（选择多个点） --Success--> 多点数据聚合 --Success--> 条件判断 --True/False--> 设备数据输出",
          overview: "聚合节点自动读取上游选择的数据点 UUID，不需要额外配置。首轮必须等所有点各到达一次；完成后任一点更新都会带上其他点的最近值。",
          outputIntro: "Success 消息保留本次更新的单点字段，同时加入下面的聚合字段。这样既能继续使用 msg.value，也能用 msg.values 同时判断多个点。",
          conditions: "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2\n\n// 名称唯一时也可以使用：\nmsg.byName[\"Temperature\"] > 50 && msg.byName[\"Pressure\"] > 1.2"
        },
        US: {
          purpose: "Collect multiple real-time points from one device and emit a complete snapshot of their latest values.",
          usage: "Select multiple points on Device Data Input, connect its Success relation to this node, then connect aggregate Success to a condition or output node.",
          note: "Aggregate state belongs to the current flow instance. Prefer values with stable data-point UUIDs; byName is only suitable for unique point names.",
          flow: "Device Data Input (multiple points) --Success--> Multi-point Data Aggregate --Success--> Condition --True/False--> Device Data Output",
          overview: "The node reads the selected UUIDs from the upstream input automatically. The first snapshot waits until every point has reported once; later point updates carry the latest values of all other points.",
          outputIntro: "A Success message keeps the single-point fields for the triggering update and adds the aggregate fields below. Existing msg.value logic still works, while msg.values supports multi-point conditions.",
          conditions: "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2\n\n// Available when point names are unique:\nmsg.byName[\"Temperature\"] > 50 && msg.byName[\"Pressure\"] > 1.2"
        },
        HK: {
          purpose: "匯總同一設備的多個實時數據點，輸出一份包含各點最新值的完整快照。",
          usage: "在設備數據輸入中選擇多個點，將 Success 連接到聚合節點，再把聚合節點的 Success 連接到條件判斷或輸出節點。",
          note: "聚合狀態保存在當前流程實例內。條件判斷優先使用 values 和穩定的數據點 UUID；byName 只適用於名稱唯一的點。",
          flow: "設備數據輸入（選擇多個點） --Success--> 多點數據聚合 --Success--> 條件判斷 --True/False--> 設備數據輸出",
          overview: "聚合節點自動讀取上游選擇的數據點 UUID，不需要額外配置。首輪必須等所有點各到達一次；完成後任一點更新都會帶上其他點的最近值。",
          outputIntro: "Success 消息保留本次更新的單點字段，同時加入下面的聚合字段。這樣既能繼續使用 msg.value，也能用 msg.values 同時判斷多個點。",
          conditions: "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2\n\n// 名稱唯一時也可以使用：\nmsg.byName[\"Temperature\"] > 50 && msg.byName[\"Pressure\"] > 1.2"
        }
      },
      v_28 = {
        name: "FlowHelp",
        data: function () {
          return {
            components: [],
            selected: null,
            keyword: ""
          };
        },
        computed: {
          standaloneHelp: function () {
            return this.$route && "FlowDesignerHelp" === this.$route.name;
          },
          fieldColumns: function () {
            return [{
              title: this.$t("FlowHelp.fieldName"),
              dataIndex: "name",
              width: 180
            }, {
              title: this.$t("FlowHelp.fieldDescription"),
              dataIndex: "label",
              scopedSlots: {
                customRender: "label"
              }
            }, {
              title: this.$t("FlowHelp.fieldType"),
              dataIndex: "type",
              width: 150
            }, {
              title: this.$t("FlowHelp.fieldRequired"),
              dataIndex: "required",
              width: 80,
              scopedSlots: {
                customRender: "required"
              }
            }, {
              title: this.$t("FlowHelp.fieldDefault"),
              dataIndex: "defaultValue",
              width: 160,
              scopedSlots: {
                customRender: "defaultValue"
              }
            }];
          },
          outputColumns: function () {
            return [{
              title: this.$t("FlowHelp.outputField"),
              dataIndex: "name",
              width: 250
            }, {
              title: this.$t("FlowHelp.outputType"),
              dataIndex: "type",
              width: 160
            }, {
              title: this.$t("FlowHelp.outputDescription"),
              dataIndex: "description"
            }];
          },
          componentGuide: function () {
            return this.guideFor(this.selected);
          },
          aggregateOutputExample: function () {
            return JSON.stringify(v_24, null, 2);
          },
          groups: function () {
            var v_49 = this,
              v_50 = this.keyword.trim().toLowerCase(),
              v_51 = {};
            return this.components.filter(function (arg_55) {
              return !v_50 || "".concat(v_49.componentName(arg_55), " ").concat(arg_55.type, " ").concat(v_49.docFor(arg_55).purpose).toLowerCase().includes(v_50);
            }).forEach(function (arg_57) {
              (v_51[arg_57.category] || (v_51[arg_57.category] = [])).push(arg_57);
            }), Object.keys(v_51).map(function (arg_59) {
              return {
                category: arg_59,
                components: v_51[arg_59]
              };
            });
          }
        },
        mounted: function () {
          var v_61 = this;
          return Object(v_19.a)(Object(v_18.a)().mark(function v_63() {
            var v_64, v_65;
            return Object(v_18.a)().wrap(function (arg_69) {
              for (;;) switch (arg_69.prev = arg_69.next) {
                case 0:
                  return arg_69.next = 2, Object(v_20.d)();
                case 2:
                  v_64 = arg_69.sent, v_61.components = v_64.data && v_64.data.data || [], v_65 = v_61.$route && v_61.$route.query && v_61.$route.query.component, v_61.selected = v_61.components.find(function (arg_71) {
                    return arg_71.type === v_65;
                  }) || v_61.components[0] || null;
                case 6:
                case "end":
                  return arg_69.stop();
              }
            }, v_63);
          }))();
        },
        methods: {
          closeHelp: function () {
            this.standaloneHelp && window.opener && !window.opener.closed ? window.close() : this.standaloneHelp ? this.$router.push({
              name: "FlowManager"
            }) : this.$router.back();
          },
          componentName: function (arg_73) {
            var v_74 = Object(v_21.a)(this.$i18n.locale, arg_73.type);
            if (v_74) return v_74;
            if (arg_73.labelCn) return Object(v_22.b)(this.$i18n.locale, arg_73.labelCn, arg_73.label);
            var v_75 = "FlowManager.components.".concat(arg_73.type),
              v_76 = this.$t(v_75);
            return v_76 === v_75 ? arg_73.label || arg_73.type : v_76;
          },
          componentDescription: function (arg_81) {
            var v_82 = this.docFor(arg_81);
            return this.plainHelpText("US" === this.$i18n.locale && arg_81.desc || v_82.usage);
          },
          fieldText: function (arg_85, arg_86) {
            var v_87 = Object(v_22.a)(this.$i18n.locale, this.selected && this.selected.type, arg_85, arg_86);
            if (v_87) return "desc" === arg_86 ? this.plainHelpText(v_87) : v_87;
            var v_88 = "label" === arg_86 ? arg_85.labelCn : arg_85.descCn;
            if (v_88) {
              var v_89 = Object(v_22.b)(this.$i18n.locale, v_88, "label" === arg_86 ? arg_85.label : arg_85.desc);
              return "desc" === arg_86 ? this.plainHelpText(v_89) : v_89;
            }
            return "label" === arg_86 ? arg_85.label || arg_85.name : this.plainHelpText(arg_85.desc || "");
          },
          categoryName: function (arg_95) {
            var v_96 = "FlowManager.categories.".concat(arg_95),
              v_97 = this.$t(v_96);
            return v_97 === v_96 ? arg_95 : v_97;
          },
          categoryColor: function (arg_101) {
            return {
              action: "green",
              common: "purple",
              flow: "purple",
              filter: "gold",
              transform: "blue",
              external: "orange",
              ai: "blue",
              ci: "green",
              iot: "orange",
              stats: "purple",
              storage: "cyan",
              file: "gold",
              knowledge: "purple",
              ism: "cyan"
            }[arg_101] || "default";
          },
          guideFor: function (arg_103) {
            if (!arg_103 || "ism/dataAggregate" !== arg_103.type) return null;
            var v_104 = v_27[this.$i18n.locale] ? this.$i18n.locale : "US";
            return Object(v_17.a)(Object(v_17.a)({}, v_27[v_104]), {}, {
              relations: v_25.map(function (arg_107) {
                return {
                  name: arg_107.name,
                  description: arg_107[v_104]
                };
              }),
              fields: v_26.map(function (arg_109) {
                return {
                  name: arg_109.name,
                  type: arg_109.type,
                  description: arg_109[v_104]
                };
              })
            });
          },
          docFor: function (arg_111) {
            var v_112 = this.guideFor(arg_111);
            if (v_112) return {
              purpose: v_112.purpose,
              usage: v_112.usage,
              note: v_112.note
            };
            var v_113 = v_23[arg_111.type] || ["处理流程消息。", "根据参数说明完成配置，并连接正确的输出关系。", "发布前使用测试数据校验组件行为。"];
            return "US" === this.$i18n.locale ? {
              purpose: this.plainHelpText(arg_111.desc) || "Processes messages in the rule chain.",
              usage: "Configure the parameters below, then connect the output relation to the next node.",
              note: "Validate the flow with representative input before publishing it."
            } : {
              purpose: Object(v_22.b)(this.$i18n.locale, v_113[0], v_113[0]),
              usage: Object(v_22.b)(this.$i18n.locale, v_113[1], v_113[1]),
              note: Object(v_22.b)(this.$i18n.locale, v_113[2], v_113[2])
            };
          },
          relations: function (arg_117) {
            return arg_117.relationTypes && arg_117.relationTypes.length ? arg_117.relationTypes : ["Success", "Failure"];
          },
          relationText: function (arg_119, arg_120) {
            var v_121 = arg_119 && arg_119.relationTypeLabels;
            return Object(v_22.b)(this.$i18n.locale, v_121 && v_121[arg_120] || {
              Success: "成功",
              Pending: "等待",
              Failure: "失败",
              PartialFailure: "部分失败",
              Changed: "已变化",
              Unchanged: "未变化",
              Ready: "就绪",
              Confirmed: "已确认",
              Timeout: "超时",
              Online: "在线",
              Offline: "离线",
              Inactive: "未激活",
              Disabled: "已禁用",
              Stale: "数据超时",
              Recovered: "已恢复",
              Good: "质量正常",
              Bad: "质量异常",
              Uncertain: "质量不确定",
              NotFound: "未找到",
              Empty: "无数据"
            }[arg_120] || arg_120, arg_120);
          },
          plainHelpText: function (arg_125) {
            return String(arg_125 || "").replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, " ").replace(/https?:\/\/[^\s"'<>]+/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
          },
          displayValue: function (arg_127) {
            return null == arg_127 || "" === arg_127 ? "-" : "object" === Object(v_16.a)(arg_127) ? JSON.stringify(arg_127) : String(arg_127);
          },
          exampleFor: function (arg_129) {
            if ("ism/dataAggregate" === arg_129.type) return this.aggregateDslExample();
            var v_130 = {};
            (arg_129.fields || []).forEach(function (arg_135) {
              void 0 === arg_135.defaultValue || null === arg_135.defaultValue ? arg_135.required && ("deviceUuid" === arg_135.name ? v_130[arg_135.name] = "device-uuid" : "dataUuid" === arg_135.name ? v_130[arg_135.name] = "data-point-uuid" : "dataUuids" === arg_135.name ? v_130[arg_135.name] = ["data-point-uuid-1", "data-point-uuid-2"] : "outputs" === arg_135.name ? v_130[arg_135.name] = [{
                deviceUuid: "device-uuid",
                dataUuid: "data-point-uuid",
                value: "${msg.value}"
              }] : v_130[arg_135.name] = "array" === arg_135.type || String(arg_135.type).startsWith("[]") ? [] : "required-value") : v_130[arg_135.name] = arg_135.defaultValue;
            });
            var v_131 = "".concat(arg_129.type.replace(/[^a-z0-9]/gi, "_"), "_1");
            return JSON.stringify({
              ruleChain: {
                id: "".concat(v_131, "_example"),
                name: "".concat(this.componentName(arg_129), " Example"),
                root: !0
              },
              metadata: {
                nodes: [{
                  id: v_131,
                  type: arg_129.type,
                  name: this.componentName(arg_129),
                  debugMode: !0,
                  configuration: v_130,
                  x: 240,
                  y: 180
                }],
                connections: []
              }
            }, null, 2);
          },
          aggregateDslExample: function () {
            return JSON.stringify({
              ruleChain: {
                id: "multi_point_condition",
                name: "Multi-point condition",
                root: !0
              },
              metadata: {
                nodes: [{
                  id: "input",
                  type: "ism/deviceInput",
                  name: "Device data input",
                  configuration: {
                    deviceUuid: "source-device-uuid",
                    dataUuids: ["temperature-uuid", "pressure-uuid"]
                  },
                  x: 100,
                  y: 220
                }, {
                  id: "aggregate",
                  type: "ism/dataAggregate",
                  name: "Multi-point data aggregate",
                  configuration: {},
                  x: 380,
                  y: 220
                }, {
                  id: "condition",
                  type: "exprFilter",
                  name: "Condition",
                  configuration: {
                    expr: "msg.values[\"temperature-uuid\"] > 50 && msg.values[\"pressure-uuid\"] > 1.2"
                  },
                  x: 680,
                  y: 220
                }, {
                  id: "high-output",
                  type: "ism/deviceOutput",
                  name: "High output",
                  configuration: {
                    deviceUuid: "target-device-uuid",
                    dataUuid: "target-point-uuid",
                    value: "1"
                  },
                  x: 960,
                  y: 140
                }, {
                  id: "normal-output",
                  type: "ism/deviceOutput",
                  name: "Normal output",
                  configuration: {
                    deviceUuid: "target-device-uuid",
                    dataUuid: "target-point-uuid",
                    value: "0"
                  },
                  x: 960,
                  y: 300
                }],
                connections: [{
                  fromId: "input",
                  toId: "aggregate",
                  type: "Success"
                }, {
                  fromId: "aggregate",
                  toId: "condition",
                  type: "Success"
                }, {
                  fromId: "condition",
                  toId: "high-output",
                  type: "True"
                }, {
                  fromId: "condition",
                  toId: "normal-output",
                  type: "False"
                }]
              }
            }, null, 2);
          },
          defaultFor: function (arg_137) {
            return "bool" !== arg_137.type && (/^(u?int|float)/.test(arg_137.type || "") ? 0 : /^map/.test(arg_137.type || "") ? {} : /^\[/.test(arg_137.type || "") ? [] : "");
          }
        }
      },
      v_29 = (arg_15("5583"), arg_15("2877")),
      v_30 = Object(v_29.a)(v_28, function () {
        var v_139 = this,
          v_140 = v_139._self._c;
        return v_140("div", {
          staticClass: "help-page",
          class: {
            "standalone-help": v_139.standaloneHelp
          }
        }, [v_140("header", {
          staticClass: "help-header"
        }, [v_140("a-button", {
          attrs: {
            icon: "arrow-left"
          },
          on: {
            click: v_139.closeHelp
          }
        }, [v_139._v(v_139._s(v_139.$t("FlowHelp.back")))]), v_140("strong", [v_139._v(v_139._s(v_139.$t("FlowHelp.title")))]), v_140("a-input", {
          staticClass: "help-search",
          attrs: {
            "allow-clear": "",
            placeholder: v_139.$t("FlowHelp.search")
          },
          model: {
            value: v_139.keyword,
            callback: function (arg_143) {
              v_139.keyword = arg_143;
            },
            expression: "keyword"
          }
        }, [v_140("a-icon", {
          attrs: {
            slot: "prefix",
            type: "search"
          },
          slot: "prefix"
        })], 1)], 1), v_140("div", {
          staticClass: "help-body"
        }, [v_140("nav", {
          staticClass: "help-nav"
        }, [v_139._l(v_139.groups, function (arg_145) {
          return [v_140("div", {
            key: "".concat(arg_145.category, "-title"),
            staticClass: "nav-title"
          }, [v_139._v(v_139._s(v_139.categoryName(arg_145.category)))]), v_139._l(arg_145.components, function (arg_147) {
            return v_140("button", {
              key: arg_147.type,
              staticClass: "nav-item",
              class: {
                active: v_139.selected && v_139.selected.type === arg_147.type
              },
              on: {
                click: function (arg_149) {
                  v_139.selected = arg_147;
                }
              }
            }, [v_140("span", [v_139._v(v_139._s(v_139.componentName(arg_147)))])]);
          })];
        }), v_139.groups.length ? v_139._e() : v_140("a-empty", {
          attrs: {
            description: v_139.$t("FlowHelp.noComponents")
          }
        })], 2), v_139.selected ? v_140("main", {
          staticClass: "help-detail"
        }, [v_140("div", {
          staticClass: "detail-title"
        }, [v_140("div", [v_140("h1", [v_139._v(v_139._s(v_139.componentName(v_139.selected)))]), v_140("code", [v_139._v(v_139._s(v_139.selected.type))])]), v_140("a-tag", {
          attrs: {
            color: v_139.categoryColor(v_139.selected.category)
          }
        }, [v_139._v(v_139._s(v_139.categoryName(v_139.selected.category)))])], 1), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.purpose")))]), v_140("p", [v_139._v(v_139._s(v_139.docFor(v_139.selected).purpose))]), v_140("p", {
          staticClass: "muted"
        }, [v_139._v(v_139._s(v_139.componentDescription(v_139.selected)))])]), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.usage")))]), v_140("ol", [v_140("li", [v_139._v(v_139._s(v_139.$t("FlowHelp.drag", {
          name: v_139.componentName(v_139.selected)
        })))]), v_140("li", [v_139._v(v_139._s(v_139.docFor(v_139.selected).usage))]), (v_139.selected.fields || []).length ? v_140("li", [v_139._v(v_139._s(v_139.$t("FlowHelp.configure")))]) : v_139._e(), v_140("li", [v_139._v(v_139._s(v_139.$t("FlowHelp.connect")))])])]), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.parameters")))]), (v_139.selected.fields || []).length ? v_140("a-table", {
          attrs: {
            columns: v_139.fieldColumns,
            "data-source": v_139.selected.fields,
            "row-key": function (arg_151) {
              return arg_151.name;
            },
            pagination: !1,
            size: "small",
            bordered: ""
          },
          scopedSlots: v_139._u([{
            key: "label",
            fn: function (arg_153, arg_154) {
              return [v_139._v(v_139._s(v_139.fieldText(arg_154, "label")))];
            }
          }, {
            key: "required",
            fn: function (arg_157) {
              return [v_140("a-tag", {
                attrs: {
                  color: arg_157 ? "red" : "default"
                }
              }, [v_139._v(v_139._s(arg_157 ? v_139.$t("FlowHelp.required") : v_139.$t("FlowHelp.optional")))])];
            }
          }, {
            key: "defaultValue",
            fn: function (arg_159) {
              return [v_139._v(v_139._s(v_139.displayValue(arg_159)))];
            }
          }], null, !1, 1431258291)
        }) : v_140("a-alert", {
          attrs: {
            message: v_139.$t("FlowHelp.noParameters"),
            type: "info",
            "show-icon": ""
          }
        })], 1), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.relations")))]), v_140("div", {
          staticClass: "relations"
        }, v_139._l(v_139.relations(v_139.selected), function (arg_161) {
          return v_140("a-tag", {
            key: arg_161,
            attrs: {
              color: "blue"
            }
          }, [v_139._v(v_139._s(v_139.relationText(v_139.selected, arg_161)))]);
        }), 1), v_140("p", {
          staticClass: "muted"
        }, [v_139._v(v_139._s(v_139.$t("FlowHelp.relationHint")))]), v_139.componentGuide ? v_140("dl", {
          staticClass: "relation-detail"
        }, v_139._l(v_139.componentGuide.relations, function (arg_163) {
          return v_140("div", {
            key: arg_163.name
          }, [v_140("dt", [v_140("code", [v_139._v(v_139._s(arg_163.name))])]), v_140("dd", [v_139._v(v_139._s(arg_163.description))])]);
        }), 0) : v_139._e()]), v_139.componentGuide ? [v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.dataFlow")))]), v_140("pre", {
          staticClass: "flow-route"
        }, [v_139._v(v_139._s(v_139.componentGuide.flow))]), v_140("p", [v_139._v(v_139._s(v_139.componentGuide.overview))])]), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.outputMessage")))]), v_140("p", [v_139._v(v_139._s(v_139.componentGuide.outputIntro))]), v_140("a-table", {
          attrs: {
            columns: v_139.outputColumns,
            "data-source": v_139.componentGuide.fields,
            "row-key": "name",
            pagination: !1,
            size: "small",
            bordered: ""
          }
        }), v_140("h3", [v_139._v(v_139._s(v_139.$t("FlowHelp.outputExample")))]), v_140("pre", [v_139._v(v_139._s(v_139.aggregateOutputExample))]), v_140("h3", [v_139._v(v_139._s(v_139.$t("FlowHelp.conditionExamples")))]), v_140("pre", [v_139._v(v_139._s(v_139.componentGuide.conditions))])], 1)] : v_139._e(), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.dsl")))]), v_140("pre", [v_139._v(v_139._s(v_139.exampleFor(v_139.selected)))])]), v_140("section", [v_140("h2", [v_139._v(v_139._s(v_139.$t("FlowHelp.notes")))]), v_140("a-alert", {
          attrs: {
            message: v_139.docFor(v_139.selected).note,
            type: v_139.selected.unsafe ? "warning" : "info",
            "show-icon": ""
          }
        })], 1)], 2) : v_140("main", {
          staticClass: "help-detail"
        }, [v_140("a-empty", {
          attrs: {
            description: v_139.$t("FlowHelp.selectComponent")
          }
        })], 1)])]);
      }, [], !1, null, "40bacef4", null);
    arg_14.default = v_30.exports;
  },
  d27a: function (arg_165, arg_166, arg_167) {
    'use strict';

    arg_167.d(arg_166, "a", function () {
      return v_173;
    });
    var v_168 = arg_167("5530"),
      v_169 = {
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
        break: "中断循环",
        cacheDelete: "删除缓存",
        cacheGet: "读取缓存",
        cacheSet: "写入缓存",
        "ci/gitClone": "克隆 Git 仓库",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "创建 Git 标签",
        "ci/gitLog": "读取 Git 日志",
        "ci/gitPush": "推送 Git 仓库",
        "ci/ps": "PowerShell 脚本",
        comment: "注释",
        dbClient: "数据库操作",
        delay: "延时",
        end: "结束",
        exec: "执行命令",
        exprFilter: "条件判断",
        exprTransform: "表达式转换",
        fetchNodeOutput: "获取节点输出",
        fieldFilter: "字段过滤",
        flow: "子流程",
        for: "循环",
        fork: "并行分支",
        functions: "函数调用",
        groupAction: "动作组",
        groupFilter: "过滤器组",
        inclusive: "包容网关",
        join: "汇合",
        jsFilter: "JavaScript 过滤",
        jsSwitch: "JavaScript 分支",
        jsTransform: "JavaScript 转换",
        log: "日志",
        metadataTransform: "元数据转换",
        mqttClient: "MQTT 客户端",
        msgTypeSwitch: "消息类型分支",
        net: "网络请求",
        ref: "引用节点",
        restApiCall: "REST API 调用",
        sendEmail: "发送邮件",
        ssh: "SSH 命令",
        switch: "条件分支",
        "text/template": "文本模板",
        while: "条件循环",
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
        simple_admission: "极简录取规则链"
      },
      v_170 = {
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
        break: "Break Loop",
        cacheDelete: "Delete Cache",
        cacheGet: "Read Cache",
        cacheSet: "Write Cache",
        "ci/gitClone": "Git Clone",
        "ci/gitCommit": "Git Commit",
        "ci/gitCreateTag": "Git Create Tag",
        "ci/gitLog": "Git Log",
        "ci/gitPush": "Git Push",
        "ci/ps": "PowerShell Script",
        comment: "Comment",
        dbClient: "Database Operation",
        delay: "Delay",
        end: "End",
        exec: "Execute Command",
        exprFilter: "Condition",
        exprTransform: "Expression Transform",
        fetchNodeOutput: "Fetch Node Output",
        fieldFilter: "Field Filter",
        flow: "Subflow",
        for: "For Loop",
        fork: "Parallel Fork",
        functions: "Function Call",
        groupAction: "Action Group",
        groupFilter: "Filter Group",
        inclusive: "Inclusive Gateway",
        join: "Join",
        jsFilter: "JavaScript Filter",
        jsSwitch: "JavaScript Switch",
        jsTransform: "JavaScript Transform",
        log: "Log",
        metadataTransform: "Metadata Transform",
        mqttClient: "MQTT Client",
        msgTypeSwitch: "Message Type Switch",
        net: "Network Request",
        ref: "Reference Node",
        restApiCall: "REST API Call",
        sendEmail: "Send Email",
        ssh: "SSH Command",
        switch: "Conditional Switch",
        "text/template": "Text Template",
        while: "While Loop",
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
        simple_admission: "Simple Admission Rule Chain"
      },
      v_171 = Object(v_168.a)(Object(v_168.a)({}, v_169), {}, {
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
        break: "中斷循環",
        cacheDelete: "刪除緩存",
        cacheGet: "讀取緩存",
        cacheSet: "寫入緩存",
        "ci/gitClone": "克隆 Git 倉庫",
        "ci/gitCommit": "提交 Git 更改",
        "ci/gitCreateTag": "建立 Git 標籤",
        "ci/gitLog": "讀取 Git 日誌",
        "ci/gitPush": "推送 Git 倉庫",
        comment: "註釋",
        dbClient: "數據庫操作",
        delay: "延時",
        end: "結束",
        exec: "執行命令",
        exprFilter: "條件判斷",
        exprTransform: "表達式轉換",
        fetchNodeOutput: "取得節點輸出",
        fieldFilter: "欄位過濾",
        flow: "子流程",
        for: "循環",
        fork: "並行分支",
        functions: "函數調用",
        groupAction: "動作組",
        groupFilter: "過濾器組",
        inclusive: "包容閘道",
        join: "匯合",
        jsFilter: "JavaScript 過濾",
        jsSwitch: "JavaScript 分支",
        jsTransform: "JavaScript 轉換",
        log: "日誌",
        metadataTransform: "元數據轉換",
        mqttClient: "MQTT 客戶端",
        msgTypeSwitch: "消息類型分支",
        net: "網絡請求",
        ref: "引用節點",
        restApiCall: "REST API 調用",
        sendEmail: "發送郵件",
        ssh: "SSH 命令",
        switch: "條件分支",
        "text/template": "文本模板",
        while: "條件循環",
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
      v_172 = {
        CN: v_169,
        US: v_170,
        HK: v_171
      };
    function v_173(arg_183, arg_184) {
      return (v_172[arg_183] || v_170)[arg_184] || "";
    }
  }
}]);