<template>

<div class="help-page" :class="{'standalone-help':standaloneHelp}">
  <header class="help-header">
    <a-button icon="arrow-left" @click="closeHelp">
      {{ $t('FlowHelp.back') }}</a-button>
      <strong>
        {{ $t('FlowHelp.title') }}</strong>
        <a-input class="help-search" allow-clear="" :placeholder="$t('FlowHelp.search')" v-model:value="keyword">
          <template #prefix><AppIcon name="search" >
          </AppIcon></template>
        </a-input>
      </header>
      <div class="help-body">
        <nav class="help-nav">
          <template :key="''.concat(item.category,'-title')" v-for="item in groups">
            <div class="nav-title" >
              {{ categoryName(item.category) }}</div>
              <template :key="item.type" v-for="item in item.components">
                <button class="nav-item" :class="{active:selected&amp;&amp;selected.type===item.type}"  @click="(event) => { selected=item; }">
                  <span>
                    {{ componentName(item) }}</span>
                  </button>
                </template>
              </template>
              <template v-if="!(groups.length)">
                <a-empty :description="$t('FlowHelp.noComponents')">
                </a-empty>
              </template>
            </nav>
            <template v-if="selected">
              <main class="help-detail">
                <div class="detail-title">
                  <div>
                    <h1>
                      {{ componentName(selected) }}</h1>
                      <code>
                        {{ selected.type }}</code>
                      </div>
                      <a-tag :color="categoryColor(selected.category)">
                        {{ categoryName(selected.category) }}</a-tag>
                      </div>
                      <section>
                        <h2>
                          {{ $t('FlowHelp.purpose') }}</h2>
                          <p>
                            {{ docFor(selected).purpose }}</p>
                            <p class="muted">
                              {{ componentDescription(selected) }}</p>
                            </section>
                            <section>
                              <h2>
                                {{ $t('FlowHelp.usage') }}</h2>
                                <ol>
                                  <li>
                                    {{ $t('FlowHelp.drag',{name:componentName(selected)}) }}</li>
                                    <li>
                                      {{ docFor(selected).usage }}</li>
                                      <template v-if="(selected.fields||[]).length">
                                        <li>
                                          {{ $t('FlowHelp.configure') }}</li>
                                        </template>
                                        <li>
                                          {{ $t('FlowHelp.connect') }}</li>
                                        </ol>
                                      </section>
                                      <section>
                                        <h2>
                                          {{ $t('FlowHelp.parameters') }}</h2>
                                          <template v-if="(selected.fields||[]).length">
                                            <a-table :columns="fieldColumns" :data-source="selected.fields" :row-key="function(value){return value.name;}" :pagination="false" size="small" bordered="">
                                              <template #label="slotScope, slotData">
                                                {{ fieldText(slotData,'label') }}</template>
                                                <template #required="slotScope">
                                                  <a-tag :color="slotScope?'red':'default'">
                                                    {{ slotScope?$t('FlowHelp.required'):$t('FlowHelp.optional') }}
                                                  </a-tag>
                                                </template>
                                                <template #defaultValue="slotScope">
                                                  {{ displayValue(slotScope) }}</template>
                                                </a-table>
                                              </template>
                                              <template v-else>
                                                <a-alert :message="$t('FlowHelp.noParameters')" type="info" show-icon="">
                                                </a-alert>
                                              </template>
                                            </section>
                                            <section>
                                              <h2>
                                                {{ $t('FlowHelp.relations') }}</h2>
                                                <div class="relations">
                                                  <template :key="item" v-for="item in relations(selected)">
                                                    <a-tag color="blue" >
                                                      {{ relationText(selected,item) }}</a-tag>
                                                    </template>
                                                  </div>
                                                  <p class="muted">
                                                    {{ $t('FlowHelp.relationHint') }}</p>
                                                    <template v-if="componentGuide">
                                                      <dl class="relation-detail">
                                                        <template :key="item.name" v-for="item in componentGuide.relations">
                                                          <div >
                                                            <dt>
                                                              <code>
                                                                {{ item.name }}</code>
                                                              </dt>
                                                              <dd>
                                                                {{ item.description }}</dd>
                                                              </div>
                                                            </template>
                                                          </dl>
                                                        </template>
                                                      </section>
                                                      <template v-if="componentGuide">
                                                        <section>
                                                          <h2>
                                                            {{ $t('FlowHelp.dataFlow') }}</h2>
                                                            <pre class="flow-route">
                                                              {{ componentGuide.flow }}</pre>
                                                              <p>
                                                                {{ componentGuide.overview }}</p>
                                                              </section>
                                                              <section>
                                                                <h2>
                                                                  {{ $t('FlowHelp.outputMessage') }}</h2>
                                                                  <p>
                                                                    {{ componentGuide.outputIntro }}</p>
                                                                    <a-table :columns="outputColumns" :data-source="componentGuide.fields" row-key="name" :pagination="false" size="small" bordered="">
                                                                    </a-table>
                                                                    <h3>
                                                                      {{ $t('FlowHelp.outputExample') }}</h3>
                                                                      <pre>
                                                                        {{ aggregateOutputExample }}</pre>
                                                                        <h3>
                                                                          {{ $t('FlowHelp.conditionExamples') }}</h3>
                                                                          <pre>
                                                                            {{ componentGuide.conditions }}</pre>
                                                                          </section>
                                                                        </template>
                                                                        <section>
                                                                          <h2>
                                                                            {{ $t('FlowHelp.dsl') }}</h2>
                                                                            <pre>
                                                                              {{ exampleFor(selected) }}</pre>
                                                                            </section>
                                                                            <section>
                                                                              <h2>
                                                                                {{ $t('FlowHelp.notes') }}</h2>
                                                                                <a-alert :message="docFor(selected).note" :type="selected.unsafe?'warning':'info'" show-icon="">
                                                                                </a-alert>
                                                                              </section>
                                                                            </main>
                                                                          </template>
                                                                          <template v-else>
                                                                            <main class="help-detail">
                                                                              <a-empty :description="$t('FlowHelp.selectComponent')">
                                                                              </a-empty>
                                                                            </main>
                                                                          </template>
                                                                        </div>
                                                                      </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import * as flowApi from "@/api/services/FlowApi";
import * as endpointLabels from "@/utils/modules/EndpointLabels";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "FlowHelp" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var delayRecord: Record<string, DynamicValue> = {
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
  deviceUuidRecord: Record<string, DynamicValue> = {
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
    complete: true,
    updatedAt: 1784606400000
  },
  itemList: DynamicValue[] = [{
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
  itemListSecondary: DynamicValue[] = [{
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
  cNRecord: Record<string, DynamicValue> = {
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
  };
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const components = __ref(undefined);
const selected = __ref(undefined);
const keyword = __ref(undefined);
const standaloneHelp = __computed(function () {
  return sfcVm.$route && "FlowDesignerHelp" === sfcVm.$route.name;
});
const fieldColumns = __computed(function () {
  return [{
    title: sfcVm.$t("FlowHelp.fieldName"),
    dataIndex: "name",
    width: 180
  }, {
    title: sfcVm.$t("FlowHelp.fieldDescription"),
    dataIndex: "label",
    scopedSlots: {
      customRender: "label"
    }
  }, {
    title: sfcVm.$t("FlowHelp.fieldType"),
    dataIndex: "type",
    width: 150
  }, {
    title: sfcVm.$t("FlowHelp.fieldRequired"),
    dataIndex: "required",
    width: 80,
    scopedSlots: {
      customRender: "required"
    }
  }, {
    title: sfcVm.$t("FlowHelp.fieldDefault"),
    dataIndex: "defaultValue",
    width: 160,
    scopedSlots: {
      customRender: "defaultValue"
    }
  }];
});
const outputColumns = __computed(function () {
  return [{
    title: sfcVm.$t("FlowHelp.outputField"),
    dataIndex: "name",
    width: 250
  }, {
    title: sfcVm.$t("FlowHelp.outputType"),
    dataIndex: "type",
    width: 160
  }, {
    title: sfcVm.$t("FlowHelp.outputDescription"),
    dataIndex: "description"
  }];
});
const componentGuide = __computed(function () {
  return sfcVm.guideFor(sfcVm.selected);
});
const aggregateOutputExample = __computed(function () {
  return JSON.stringify(deviceUuidRecord, null, 2);
});
const groups = __computed(function () {
  var componentInstance = sfcVm,
    normalizedText = sfcVm.keyword.trim().toLowerCase(),
    resultRecord: Record<string, DynamicValue> = {};
  return sfcVm.components.filter(function (entryItem?: DynamicValue) {
    return !normalizedText || "".concat(componentInstance.componentName(entryItem), " ").concat(entryItem.type, " ").concat(componentInstance.docFor(entryItem).purpose).toLowerCase().includes(normalizedText);
  }).forEach(function (entryItemSecondary?: DynamicValue) {
    (resultRecord[entryItemSecondary.category] || (resultRecord[entryItemSecondary.category] = [])).push(entryItemSecondary);
  }), Object.keys(resultRecord).map(function (entryItemTertiary?: DynamicValue) {
    return {
      category: entryItemTertiary,
      components: resultRecord[entryItemTertiary]
    };
  });
});
function closeHelp() {
  sfcVm.standaloneHelp && window.opener && !window.opener.closed ? window.close() : sfcVm.standaloneHelp ? sfcVm.$router.push({
    name: "FlowManager"
  }) : sfcVm.$router.back();
}
function componentName(recordItemSecondary) {
  var getEndpointLabelValue = endpointLabels.getEndpointLabel(__getLocale(), recordItemSecondary.type);
  if (getEndpointLabelValue) return getEndpointLabelValue;
  if (recordItemSecondary.labelCn) return endpointI18nMessages.localizeEndpointText(__getLocale(), recordItemSecondary.labelCn, recordItemSecondary.label);
  var derivedList = "FlowManager.components.".concat(recordItemSecondary.type),
    $tValue = sfcVm.$t(derivedList);
  return $tValue === derivedList ? recordItemSecondary.label || recordItemSecondary.type : $tValue;
}
function componentDescription(descValue) {
  var docForValue = sfcVm.docFor(descValue);
  return sfcVm.plainHelpText("US" === __getLocale() && descValue.desc || docForValue.usage);
}
function fieldText(recordData, itemValue) {
  var localizeEndpointMessageValue = endpointI18nMessages.localizeEndpointMessage(__getLocale(), sfcVm.selected && sfcVm.selected.type, recordData, itemValue);
  if (localizeEndpointMessageValue) return "desc" === itemValue ? sfcVm.plainHelpText(localizeEndpointMessageValue) : localizeEndpointMessageValue;
  var selectedValue = "label" === itemValue ? recordData.labelCn : recordData.descCn;
  if (selectedValue) {
    var localizeEndpointTextValue = endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValue, "label" === itemValue ? recordData.label : recordData.desc);
    return "desc" === itemValue ? sfcVm.plainHelpText(localizeEndpointTextValue) : localizeEndpointTextValue;
  }
  return "label" === itemValue ? recordData.label || recordData.name : sfcVm.plainHelpText(recordData.desc || "");
}
function categoryName(currentValue) {
  var derivedListSecondary = "FlowManager.categories.".concat(currentValue),
    $tValueSecondary = sfcVm.$t(derivedListSecondary);
  return $tValueSecondary === derivedListSecondary ? currentValue : $tValueSecondary;
}
function categoryColor(fieldValue) {
  return ({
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
  } as Record<string, DynamicValue>)[fieldValue] || "default";
}
function guideFor(recordItem) {
  if (!recordItem || "ism/dataAggregate" !== recordItem.type) return null;
  var guideLocale = String(__getLocale() || "").toLowerCase();
  var selectedValueSecondary = guideLocale.startsWith("en") ? "US" : guideLocale.includes("hk") || guideLocale.includes("tw") ? "HK" : "CN";
  return mergeRecords(mergeRecords({}, cNRecord[selectedValueSecondary]), {}, {
    relations: itemList.map(function (entryItemQuinary?: DynamicValue) {
      return {
        name: entryItemQuinary.name,
        description: entryItemQuinary[selectedValueSecondary]
      };
    }),
    fields: itemListSecondary.map(function (entryItemSenary?: DynamicValue) {
      return {
        name: entryItemSenary.name,
        type: entryItemSenary.type,
        description: entryItemSenary[selectedValueSecondary]
      };
    })
  });
}
function docFor(recordInfo) {
  var guideForValue = sfcVm.guideFor(recordInfo);
  if (guideForValue) return {
    purpose: guideForValue.purpose,
    usage: guideForValue.usage,
    note: guideForValue.note
  };
  var selectedValueTertiary = delayRecord[recordInfo.type] || ["处理流程消息。", "根据参数说明完成配置，并连接正确的输出关系。", "发布前使用测试数据校验组件行为。"];
  return String(__getLocale() || "").toLowerCase().startsWith("en") ? {
    purpose: sfcVm.plainHelpText(recordInfo.desc) || "Processes messages in the rule chain.",
    usage: "Configure the parameters below, then connect the output relation to the next node.",
    note: "Validate the flow with representative input before publishing it."
  } : {
    purpose: endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiary[0], selectedValueTertiary[0]),
    usage: endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiary[1], selectedValueTertiary[1]),
    note: endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueTertiary[2], selectedValueTertiary[2])
  };
}
function relations(relationTypesValue) {
  return relationTypesValue.relationTypes && relationTypesValue.relationTypes.length ? relationTypesValue.relationTypes : ["Success", "Failure"];
}
function relationText(relationTypeLabelsValue, entryValue) {
  var selectedValueQuaternary = relationTypeLabelsValue && relationTypeLabelsValue.relationTypeLabels;
  return endpointI18nMessages.localizeEndpointText(__getLocale(), selectedValueQuaternary && selectedValueQuaternary[entryValue] || ({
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
  } as Record<string, DynamicValue>)[entryValue] || entryValue, entryValue);
}
function plainHelpText(dataValue) {
  return String(dataValue || "").replace(/<a\b[^>]*>[\s\S]*?<\/a>/gi, " ").replace(/https?:\/\/[^\s"'<>]+/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
}
function displayValue(optionValue) {
  return null == optionValue || "" === optionValue ? "-" : "object" === typeOfValue(optionValue) ? JSON.stringify(optionValue) : String(optionValue);
}
function exampleFor(recordEntry) {
  if ("ism/dataAggregate" === recordEntry.type) return sfcVm.aggregateDslExample();
  var resultRecordSecondary: DynamicValue = {};
  (recordEntry.fields || []).forEach(function (entryItemSeptenary?: DynamicValue) {
    void 0 === entryItemSeptenary.defaultValue || null === entryItemSeptenary.defaultValue ? entryItemSeptenary.required && ("deviceUuid" === entryItemSeptenary.name ? resultRecordSecondary[entryItemSeptenary.name] = "device-uuid" : "dataUuid" === entryItemSeptenary.name ? resultRecordSecondary[entryItemSeptenary.name] = "data-point-uuid" : "dataUuids" === entryItemSeptenary.name ? resultRecordSecondary[entryItemSeptenary.name] = ["data-point-uuid-1", "data-point-uuid-2"] : "outputs" === entryItemSeptenary.name ? resultRecordSecondary[entryItemSeptenary.name] = [{
      deviceUuid: "device-uuid",
      dataUuid: "data-point-uuid",
      value: "${msg.value}"
    }] : resultRecordSecondary[entryItemSeptenary.name] = "array" === entryItemSeptenary.type || String(entryItemSeptenary.type).startsWith("[]") ? [] : "required-value") : resultRecordSecondary[entryItemSeptenary.name] = entryItemSeptenary.defaultValue;
  });
  var derivedListTertiary = "".concat(recordEntry.type.replace(/[^a-z0-9]/gi, "_"), "_1");
  return JSON.stringify({
    ruleChain: {
      id: "".concat(derivedListTertiary, "_example"),
      name: "".concat(sfcVm.componentName(recordEntry), " Example"),
      root: true
    },
    metadata: {
      nodes: [{
        id: derivedListTertiary,
        type: recordEntry.type,
        name: sfcVm.componentName(recordEntry),
        debugMode: true,
        configuration: resultRecordSecondary,
        x: 240,
        y: 180
      }],
      connections: []
    }
  }, null, 2);
}
function aggregateDslExample() {
  return JSON.stringify({
    ruleChain: {
      id: "multi_point_condition",
      name: "Multi-point condition",
      root: true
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
}
function defaultFor(entityRecord) {
  return "bool" !== entityRecord.type && (/^(u?int|float)/.test(entityRecord.type || "") ? 0 : /^map/.test(entityRecord.type || "") ? {} : /^\[/.test(entityRecord.type || "") ? [] : "");
}
const __state: Record<string, DynamicValue> = {
  get components() {return components.value;},
  set components(v: DynamicValue) {components.value = v;},
  get selected() {return selected.value;},
  set selected(v: DynamicValue) {selected.value = v;},
  get keyword() {return keyword.value;},
  set keyword(v: DynamicValue) {keyword.value = v;},
  get standaloneHelp() {return standaloneHelp.value;},
  get fieldColumns() {return fieldColumns.value;},
  get outputColumns() {return outputColumns.value;},
  get componentGuide() {return componentGuide.value;},
  get aggregateOutputExample() {return aggregateOutputExample.value;},
  get groups() {return groups.value;},
  closeHelp: closeHelp,
  componentName: componentName,
  componentDescription: componentDescription,
  fieldText: fieldText,
  categoryName: categoryName,
  categoryColor: categoryColor,
  guideFor: guideFor,
  docFor: docFor,
  relations: relations,
  relationText: relationText,
  plainHelpText: plainHelpText,
  displayValue: displayValue,
  exampleFor: exampleFor,
  aggregateDslExample: aggregateDslExample,
  defaultFor: defaultFor
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
components.value = [];
selected.value = null;
keyword.value = "";
__onMounted(function () {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentValueSecondary: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return prevValue.next = 2, flowApi.flowComponents();
        case 2:
          localValue = prevValue.sent;
          componentInstanceSecondary.components = localValue.data && localValue.data.data || [];
          currentValueSecondary = componentInstanceSecondary.$route && componentInstanceSecondary.$route.query && componentInstanceSecondary.$route.query.component;
          componentInstanceSecondary.selected = componentInstanceSecondary.components.find(function (entryItemQuaternary?: DynamicValue) {
            return entryItemQuaternary.type === currentValueSecondary;
          }) || componentInstanceSecondary.components[0] || null;
        case 6:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue);
  }))();
});
defineExpose(sfcVm);</script>
<style>
.help-page{height:calc(100vh - 122px);min-height:620px;background:#fff;overflow:hidden}.help-page.standalone-help{height:100vh;min-height:560px}.help-header{height:52px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;padding:0 14px;border-bottom:1px solid #dfe5ea}.help-header strong{font-size:15px}.help-search{width:320px;margin-left:auto}.help-body{height:calc(100% - 52px);display:grid;grid-template-columns:260px minmax(0,1fr)}.help-nav{overflow-y:auto;border-right:1px solid #dfe5ea;background:#f7f9fb;padding:8px}.nav-title{padding:8px 9px 5px;font-size:12px;font-weight:600;color:#596b78}.nav-item{width:100%;border:0;background:transparent;padding:7px 9px;cursor:pointer;text-align:left}.nav-item.active,.nav-item:hover{background:#e6f7ff;color:#0759a5}.help-detail{width:100%;min-width:0;-webkit-box-sizing:border-box;box-sizing:border-box;overflow-y:auto;padding:18px 24px 40px}.detail-title{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;border-bottom:1px solid #e5e9ec;padding-bottom:12px}.detail-title h1{display:inline;margin:0 12px 0 0;font-size:22px}.detail-title code{color:#607d8b}.example-page section,.help-detail section{margin-top:22px}.example-page h2,.help-detail h2{font-size:15px;margin:0 0 9px}.example-page li,.example-page p,.help-detail li,.help-detail p{font-size:13px;line-height:1.8}.muted{color:#6f7f89}.relations{display:-webkit-box;display:-ms-flexbox;display:flex;gap:6px}.example-page pre,.help-detail pre{margin:0;padding:14px;background:#17212b;color:#e8edf1;border-radius:4px;overflow:auto;font-size:12px;line-height:1.6}.example-page{width:100%;-webkit-box-sizing:border-box;box-sizing:border-box;height:calc(100% - 52px);overflow-y:auto;padding:18px 28px 48px}.example-intro{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;border-bottom:1px solid #e5e9ec;padding-bottom:14px}.example-intro h1{font-size:22px;margin:0 0 6px}.sample-flow{display:grid;grid-template-columns:auto auto auto auto auto auto auto;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;padding:18px;background:#f7f9fb;border:1px solid #dfe5ea}.sample-flow span{padding:8px 12px;border:1px solid #91b7cf;background:#fff;border-radius:4px}.sample-flow em{grid-column:3/8;font-style:normal;color:#5b6f7d}.example-page .ant-alert{margin-top:8px}.relation-detail{margin:10px 0 0;border-top:1px solid #e5e9ec}.relation-detail>div{display:grid;grid-template-columns:110px minmax(0,1fr);border-bottom:1px solid #e5e9ec;padding:8px 0}.relation-detail dd,.relation-detail dt{margin:0;font-size:13px;line-height:1.7}.relation-detail code{color:#135f52}.flow-route{white-space:pre-wrap}.help-detail h3{margin:18px 0 8px;font-size:13px}.help-detail .ant-table{font-size:12px}.help-detail .ant-table-tbody>tr>td,.help-detail .ant-table-thead>tr>th{padding:8px 10px}
</style>
