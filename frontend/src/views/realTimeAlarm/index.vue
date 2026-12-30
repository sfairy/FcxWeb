<template>
<div class="alarm-workbench">
  <div class="aw-head">
    <div class="aw-head-l">
      <h1 class="aw-title">
        {{ ui.title+" " }}
        <span class="aw-live">
          <i>
          </i>
          {{ ui.live }}</span>
        </h1>
      </div>
      <div class="aw-head-r">
        <span class="aw-updated">
          {{ ui.updated+" "+updateTime }}</span>
          <a-button :loading="messageShowLoad" class="aw-btn" @click="QueryAlarmList">
            <a-icon type="reload">
            </a-icon>
            {{ ui.refresh }}</a-button>
            <a-button :loading="isLoadExecl" class="aw-btn aw-btn-pri" @click="handleExport">
              <a-icon type="export">
              </a-icon>
              {{ ui.export }}</a-button>
            </div>
          </div>
          <div class="aw-stats">
          </div>
          <div class="aw-filter">
            <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:&quot;360px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="ui.deviceList" tree-default-expand-all="" v-model="SelectDevice" style="width: 190px" @change="onFilterChange">
            </a-tree-select>
            <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[&quot;,&quot;]" :placeholder="ui.dataList" v-model="SelectAlarmData" style="width: 190px" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
            </a-select>
            <a-select :placeholder="ui.allLevel" allowClear="" v-model="levelFilter" style="width: 120px">
              <a-select-option value="4">
                {{ ui.lvUrgency }}</a-select-option>
                <a-select-option value="3">
                  {{ ui.lvImportant }}</a-select-option>
                  <a-select-option value="2">
                    {{ ui.lvMinor }}</a-select-option>
                    <a-select-option value="1">
                      {{ ui.lvTips }}</a-select-option>
                    </a-select>
                    <a-select :placeholder="ui.allStatus" allowClear="" v-model="statusFilter" style="width: 120px">
                      <a-select-option value="1">
                        {{ ui.stUnconfirmed }}</a-select-option>
                        <a-select-option value="2">
                          {{ ui.stProcessing }}</a-select-option>
                        </a-select>
                        <a-input :placeholder="ui.searchPh" allowClear="" v-model="keyword" style="width: 180px" @pressEnter="QueryAlarmList">
                        </a-input>
                        <a-button @click="resetFilters">
                          {{ ui.reset }}</a-button>
                          <a-button type="primary" :loading="messageShowLoad" @click="QueryAlarmList">
                            {{ ui.query }}</a-button>
                          </div>
                          <div class="aw-main">
                            <div class="aw-card aw-list">
                              <div class="aw-ch">
                                <b>
                                  {{ ui.alarmList+" " }}
                                  <span>
                                    {{ ui.total+" "+filteredAlarms.length }}</span>
                                  </b>
                                </div>
                                <a-spin :spinning="messageShowLoad" tip="Loading...">
                                  <table class="aw-table">
                                    <thead>
                                      <tr>
                                        <th style="width: 58px">
                                          {{ ui.colLevel }}</th>
                                          <th>
                                            {{ ui.colContent }}</th>
                                            <th style="width: 130px">
                                              {{ ui.colDevice }}</th>
                                              <th style="width: 82px">
                                                {{ ui.colValue }}</th>
                                                <th style="width: 130px">
                                                  {{ ui.colTime }}</th>
                                                  <th style="width: 76px">
                                                    {{ ui.colDuration }}</th>
                                                    <th style="width: 82px">
                                                      {{ ui.colStatus }}</th>
                                                      <th style="width: 120px">
                                                        {{ ui.colAction }}</th>
                                                      </tr>
                                                    </thead>
                                                    <tbody>
                                                      <template v-for="(event259, event260) in pagedAlarms">
                                                        <tr :key="rowKey(event259,event260)" :class="{sel:selectedAlarm&&rowKey(event259,event260)===selectedKey}" @click="(event263) => (selectAlarm(event259,event260))">
                                                          <td>
                                                            <span :class="levelInfo(event259.AlarmLevel).cls" class="aw-lv">
                                                              {{ levelInfo(event259.AlarmLevel).text }}</span>
                                                            </td>
                                                            <td :title="alarmText(event259)" class="aw-ct">
                                                              {{ alarmText(event259) }}</td>
                                                              <td :title="event259.DeviceName">
                                                                {{ event259.DeviceName||"-" }}</td>
                                                                <td class="aw-val">
                                                                  {{ currentValue(event259) }}</td>
                                                                  <td>
                                                                    {{ formatTime(event259.HappenTime) }}</td>
                                                                    <td>
                                                                      {{ durationOf(event259.HappenTime) }}</td>
                                                                      <td>
                                                                        <span :class="{done:&quot;done&quot;===statusOf(event259)}" class="aw-stt">
                                                                          <i>
                                                                          </i>
                                                                          {{ statusText(event259) }}</span>
                                                                        </td>
                                                                        <td>
                                                                          <template v-if="&quot;done&quot;!==statusOf(event259)">
                                                                            <a @click="(event265) => (event265.stopPropagation(),quickClear(event259,event265))">
                                                                              {{ ui.ack }}</a>
                                                                            </template>
                                                                            <template v-else>
                                                                              <a @click="(event267) => (event267.stopPropagation(),selectAlarm(event259,event260))">
                                                                                {{ ui.detail }}</a>
                                                                              </template>
                                                                              <a-divider type="vertical">
                                                                              </a-divider>
                                                                              <a-popconfirm :title="$t(&quot;alarm.current.AlarmMaskTips&quot;)" @confirm="(event269) => (ShieldAlarm(event259,1))">
                                                                                <a-icon slot="icon" type="question-circle-o" style="color: red">
                                                                                </a-icon>
                                                                                <a @click="(event271) => { event271.stopPropagation(); }">
                                                                                  {{ ui.shield }}</a>
                                                                                </a-popconfirm>
                                                                              </td>
                                                                            </tr>
                                                                          </template>
                                                                          <template v-if="pagedAlarms.length">
                                                                          </template>
                                                                          <template v-else>
                                                                            <tr>
                                                                              <td colspan="8" class="aw-empty-row">
                                                                                {{ ui.noData }}</td>
                                                                              </tr>
                                                                            </template>
                                                                          </tbody>
                                                                        </table>
                                                                      </a-spin>
                                                                      <div class="aw-pager">
                                                                        <span>
                                                                          {{ ui.showing+" "+rangeText }}</span>
                                                                          <a-pagination size="small" :current="page" :page-size="pageSize" :total="filteredAlarms.length" :show-size-changer="false" @change="onPageChange">
                                                                          </a-pagination>
                                                                        </div>
                                                                      </div>
                                                                    </div>
                                                                    <a-drawer :visible="detailVisible" width="620" placement="right" :bodyStyle="{padding:0}" :closable="false" class="aw-drawer" @close="(event273) => { detailVisible=false; }">
                                                                      <template v-if="selectedAlarm">
                                                                        <div class="aw-detail-pop">
                                                                          <div class="aw-det-h">
                                                                            <div class="aw-det-t">
                                                                              <span :class="levelInfo(selectedAlarm.AlarmLevel).cls" class="aw-lv">
                                                                                {{ levelInfo(selectedAlarm.AlarmLevel).text }}</span>
                                                                                <h3>
                                                                                  {{ alarmText(selectedAlarm) }}</h3>
                                                                                  <span class="aw-tag-s">
                                                                                    {{ statusText(selectedAlarm) }}</span>
                                                                                  </div>
                                                                                  <div class="aw-det-sub">
                                                                                    <span>
                                                                                      {{ ui.alarmNo+" "+(selectedAlarm.ID||selectedAlarm.DataUuid||"-") }}
                                                                                    </span>
                                                                                    <span>
                                                                                      {{ ui.rule+" "+ruleText(selectedAlarm) }}</span>
                                                                                    </div>
                                                                                    <button :title="ui.close" class="aw-det-close" @click="(event275) => { detailVisible=false; }">
                                                                                      <a-icon type="close">
                                                                                      </a-icon>
                                                                                    </button>
                                                                                  </div>
                                                                                  <div class="aw-det-body">
                                                                                    <div class="aw-sec">
                                                                                      <div class="aw-sec-t">
                                                                                        {{ ui.relatedDevice }}</div>
                                                                                        <div class="aw-dev">
                                                                                          <div class="aw-dev-ic">
                                                                                            <a-icon type="hdd">
                                                                                            </a-icon>
                                                                                          </div>
                                                                                          <div class="aw-dev-txt">
                                                                                            <div class="aw-dev-n">
                                                                                              {{ selectedAlarm.DeviceName||"-" }}</div>
                                                                                              <div class="aw-dev-m">
                                                                                                {{ ui.deviceUuid+" "+(selectedAlarm.DeviceUuid||"-") }}</div>
                                                                                              </div>
                                                                                              <div class="aw-dev-st">
                                                                                                <b>
                                                                                                  {{ ui.active }}</b>
                                                                                                  {{ ui.dataPoint+" "+(selectedAlarm.DataUuid||"-") }}</div>
                                                                                                </div>
                                                                                              </div>
                                                                                              <div class="aw-sec">
                                                                                                <div class="aw-sec-t">
                                                                                                  {{ ui.trend+" " }}
                                                                                                  <em>
                                                                                                    {{ ui.trendTip }}</em>
                                                                                                  </div>
                                                                                                  <div class="aw-chart">
                                                                                                    <svg viewBox="0 0 300 100" preserveAspectRatio="none">
                                                                                                      <defs>
                                                                                                        <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                                                                                                          <stop offset="0" stop-color="#ef4444" stop-opacity=".25">
                                                                                                          </stop>
                                                                                                          <stop offset="1" stop-color="#ef4444" stop-opacity="0">
                                                                                                          </stop>
                                                                                                        </linearGradient>
                                                                                                      </defs>
                                                                                                      <g stroke-width="1" style="stroke: #e8ecf2">
                                                                                                        <path d="M0 22h300M0 50h300M0 78h300">
                                                                                                        </path>
                                                                                                      </g>
                                                                                                      <path d="M28 72 L58 68 L88 62 L118 66 L148 52 L178 44 L208 36 L238 26 L268 18 L300 12 L300 100 L28 100Z" fill="url(#ag)">
                                                                                                      </path>
                                                                                                      <path d="M28 72 L58 68 L88 62 L118 66 L148 52 L178 44 L208 36 L238 26 L268 18 L300 12" fill="none" stroke="#ef4444" stroke-width="2">
                                                                                                      </path>
                                                                                                      <path d="M0 40 H300" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 4">
                                                                                                      </path>
                                                                                                      <text x="3" y="36" fill="#f59e0b" font-size="9">
                                                                                                        {{ ui.thresholdLine }}</text>
                                                                                                        <circle cx="300" cy="12" r="3.5" fill="#ef4444">
                                                                                                        </circle>
                                                                                                      </svg>
                                                                                                    </div>
                                                                                                  </div>
                                                                                                  <div class="aw-sec">
                                                                                                    <div class="aw-sec-t">
                                                                                                      {{ ui.alarmDetail }}</div>
                                                                                                      <div class="aw-kv">
                                                                                                        <div>
                                                                                                          <span>
                                                                                                            {{ ui.currentValue }}</span>
                                                                                                            <b class="red">
                                                                                                              {{ currentValue(selectedAlarm) }}</b>
                                                                                                            </div>
                                                                                                            <div>
                                                                                                              <span>
                                                                                                                {{ ui.firstTime }}</span>
                                                                                                                <b>
                                                                                                                  {{ formatTime(selectedAlarm.HappenTime) }}</b>
                                                                                                                </div>
                                                                                                                <div>
                                                                                                                  <span>
                                                                                                                    {{ ui.duration }}</span>
                                                                                                                    <b>
                                                                                                                      {{ durationOf(selectedAlarm.HappenTime) }}</b>
                                                                                                                    </div>
                                                                                                                    <div>
                                                                                                                      <span>
                                                                                                                        {{ ui.level }}</span>
                                                                                                                        <b>
                                                                                                                          {{ levelInfo(selectedAlarm.AlarmLevel).text }}</b>
                                                                                                                        </div>
                                                                                                                      </div>
                                                                                                                    </div>
                                                                                                                    <div class="aw-sec">
                                                                                                                      <div class="aw-sec-t">
                                                                                                                        {{ ui.progress }}</div>
                                                                                                                        <div class="aw-tl">
                                                                                                                        </div>
                                                                                                                      </div>
                                                                                                                    </div>
                                                                                                                    <div class="aw-det-foot">
                                                                                                                      <a-button :class="{&quot;aw-btn-done&quot;:&quot;done&quot;===statusOf(selectedAlarm)}" :disabled="&quot;done&quot;===statusOf(selectedAlarm)" class="aw-btn aw-btn-ok" @click="(event281) => (ClearAlarm(selectedAlarm))">
                                                                                                                        <a-icon type="check">
                                                                                                                        </a-icon>
                                                                                                                        {{ "done"===statusOf(selectedAlarm)?ui.acked:ui.ackFull }}</a-button>
                                                                                                                        <template v-if="canCreateMaintenanceOrder">
                                                                                                                          <a-button :disabled="!!selectedAlarm.work_order_uuid" class="aw-btn aw-btn-pri" @click="(event283) => (CreateMaintenanceRepair(selectedAlarm))">
                                                                                                                            <a-icon type="tool">
                                                                                                                            </a-icon>
                                                                                                                            {{ ui.createOrder }}</a-button>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                          </template>
                                                                                                                          <a-popconfirm :title="$t(&quot;alarm.current.AlarmMaskTips&quot;)" @confirm="(event285) => (ShieldAlarm(selectedAlarm,1))">
                                                                                                                            <a-icon slot="icon" type="question-circle-o" style="color: red">
                                                                                                                            </a-icon>
                                                                                                                            <a-button class="aw-btn">
                                                                                                                              <a-icon type="eye-invisible">
                                                                                                                              </a-icon>
                                                                                                                              {{ ui.shield }}</a-button>
                                                                                                                            </a-popconfirm>
                                                                                                                          </div>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                      </template>
                                                                                                                    </a-drawer>
                                                                                                                  </div>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/utils/runtime/c7eb.js";
import * as module_11 from "@/utils/runtime/1da1.js";
import * as module_12 from "@/constants/modules/600d.js";
import * as module_13 from "@/constants/modules/3d15.js";
import * as module_14 from "@/constants/modules/c1df.js";
import * as module_16 from "@/utils/modules/cf45.js";
import * as module_17 from "@/utils/modules/e39e.js";
import * as module_19 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_f7c8 from "@/constants/modules/f7c8.js";
const local15 = __interopDefault(module_14);
export default {
  name: "CurrentAlarm",
  components: {},
  data: function () {
    var vm35 = this;
    return {
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {
        "名称": {
          field: "AlarmName",
          callback: function (param37) {
            return vm35.$t(param37);
          }
        },
        "设备": "DeviceName",
        "告警显示": {
          field: "AlarmMessage",
          callback: function (param39) {
            return vm35.$t(param39);
          }
        },
        "告警时间": {
          field: "HappenTime",
          callback: function (param41) {
            return module_16.a(param41, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function (param43) {
            return vm35.levelText(param43);
          }
        }
      },
      json_fields_en: {
        AlarmName: {
          field: "AlarmName",
          callback: function (param45) {
            return vm35.$t(param45);
          }
        },
        DeviceName: "DeviceName",
        AlarmMessage: {
          field: "AlarmMessage",
          callback: function (param47) {
            return vm35.$t(param47);
          }
        },
        HappenTime: {
          field: "HappenTime",
          callback: function (param49) {
            return module_16.a(param49, "yyyy-MM-dd hh:mm:ss");
          }
        },
        AlarmLevel: {
          field: "alarmLevel",
          callback: function (param51) {
            return vm35.levelText(param51);
          }
        }
      },
      json_fields: {},
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      SelectDevice: [],
      SelectAlarmData: [],
      deviceTreeData: [],
      AlarmDataTree: [],
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      dataSource: [],
      conditionExpress: "",
      selectedRows: [],
      levelFilter: void 0,
      statusFilter: void 0,
      keyword: "",
      page: 1,
      pageSize: 8,
      selectedAlarm: null,
      selectedKey: "",
      detailVisible: false,
      nowTick: Date.now()
    };
  },
  computed: {
    canCreateMaintenanceOrder: function () {
      return (this.$store.getters["account/roles"] || []).some(function (param53) {
        return "Admin" === param53 || "Operator" === param53 || "Admin" === param53.id || "Operator" === param53.id;
      });
    },
    zh: function () {
      return "CN" === this.$i18n.locale;
    },
    ui: function () {
      var local55 = this.zh;
      return {
        title: local55 ? "实时告警工作台" : "Live Alarm Workbench",
        live: local55 ? "实时接入中" : "Live",
        updated: local55 ? "数据更新于" : "Updated at",
        refresh: local55 ? "刷新" : "Refresh",
        export: local55 ? "导出" : "Export",
        unit: local55 ? "条" : "",
        deviceList: local55 ? "全部设备" : "All devices",
        dataList: local55 ? "告警数据" : "Alarm data",
        allLevel: local55 ? "全部等级" : "All levels",
        allStatus: local55 ? "全部状态" : "All status",
        lvUrgency: local55 ? "紧急" : "Urgent",
        lvImportant: local55 ? "重要" : "Important",
        lvMinor: local55 ? "次要" : "Minor",
        lvTips: local55 ? "提示" : "Info",
        stUnconfirmed: local55 ? "未确认" : "Unconfirmed",
        stProcessing: local55 ? "处理中" : "Processing",
        close: local55 ? "关闭" : "Close",
        stRestored: local55 ? "已恢复" : "Restored",
        searchPh: local55 ? "搜索设备 / 告警内容" : "Search device / alarm",
        reset: local55 ? "重置" : "Reset",
        query: local55 ? "查询" : "Query",
        alarmList: local55 ? "告警列表" : "Alarm list",
        total: local55 ? "共" : "Total",
        colLevel: local55 ? "等级" : "Level",
        colContent: local55 ? "告警内容" : "Content",
        colDevice: local55 ? "设备 / 位置" : "Device / Location",
        colValue: local55 ? "当前值" : "Value",
        colTime: local55 ? "发生时间" : "Time",
        colDuration: local55 ? "持续" : "Duration",
        colStatus: local55 ? "状态" : "Status",
        colAction: local55 ? "操作" : "Action",
        ack: local55 ? "确认" : "Ack",
        ackFull: local55 ? "确认告警" : "Acknowledge",
        acked: local55 ? "已确认" : "Acknowledged",
        detail: local55 ? "详情" : "Detail",
        shield: local55 ? "屏蔽" : "Shield",
        noData: local55 ? "暂无告警数据" : "No alarms",
        showing: local55 ? "显示" : "Showing",
        alarmNo: local55 ? "告警编号：" : "No.",
        rule: local55 ? "规则：" : "Rule:",
        relatedDevice: local55 ? "关联设备" : "Related device",
        deviceUuid: local55 ? "设备 UUID：" : "Device UUID:",
        active: local55 ? "在线" : "Online",
        dataPoint: local55 ? "点位" : "Point",
        trend: local55 ? "实时趋势（近 30 分钟）" : "Trend (last 30 min)",
        trendTip: local55 ? "（示意）" : "(demo)",
        alarmDetail: local55 ? "告警详情" : "Alarm detail",
        currentValue: local55 ? "当前值" : "Current value",
        firstTime: local55 ? "首次发生" : "First occurred",
        duration: local55 ? "持续时长" : "Duration",
        level: local55 ? "等级" : "Level",
        progress: local55 ? "处置进度" : "Progress",
        tlTrigger: local55 ? "告警触发" : "Triggered",
        tlOrder: local55 ? "已创建工单" : "Work order created",
        tlNoOrder: local55 ? "待创建工单" : "No work order",
        tlNoOrderDesc: local55 ? "尚未派发处理工单" : "No repair order dispatched",
        tlOrderNo: local55 ? "工单号 " : "Order ",
        tlWaiting: local55 ? "等待确认" : "Awaiting ack",
        tlCurrent: local55 ? "当前节点 · " : "Current · ",
        tlRecovered: local55 ? "告警已恢复" : "Recovered",
        createOrder: local55 ? "创建工单" : "Create work order",
        selectTip: local55 ? "请从左侧选择一条告警查看详情" : "Select an alarm to view details",
        thresholdLine: local55 ? "阈值" : "Threshold",
        urgentFoot: local55 ? "需立即处理" : "Needs immediate action",
        importantFoot: local55 ? "较昨日 +3" : "+3 vs yesterday",
        minorFoot: local55 ? "已确认 11 条" : "11 acknowledged",
        tipsFoot: local55 ? "今日新增 6 条" : "6 new today"
      };
    },
    statCards: function () {
      var local57 = this.levelCounts;
      return this.zh, [{
        lv: "4",
        label: this.ui.lvUrgency,
        count: local57[4] + local57[3],
        color: "#ef4444",
        icon: "alert",
        foot: "".concat(this.ui.urgentFoot, " · <b style=\"color:#ef4444\">").concat(local57[4] + local57[3], " ").concat(this.ui.unit, "</b>")
      }, {
        lv: "3",
        label: this.ui.lvImportant,
        count: local57[2],
        color: "#f59e0b",
        icon: "alert",
        foot: "".concat(this.ui.importantFoot)
      }, {
        lv: "2",
        label: this.ui.lvMinor,
        count: local57[1],
        color: "#13c2c2",
        icon: "info",
        foot: "".concat(this.ui.minorFoot)
      }, {
        lv: "1",
        label: this.ui.lvTips,
        count: local57[0],
        color: "#9aa7bb",
        icon: "info",
        foot: "".concat(this.ui.tipsFoot)
      }];
    },
    levelCounts: function () {
      var record59 = {
        0: 0,
        1: 0,
        2: 0,
        3: 0,
        4: 0
      };
      return this.dataSource.forEach(function (param61) {
        var local62 = Number(param61.AlarmLevel);
        local62 in record59 && record59[local62]++;
      }), record59;
    },
    filteredAlarms: function () {
      var vm65 = this,
        local66 = (this.keyword || "").trim().toLowerCase();
      return this.dataSource.filter(function (param69) {
        var local70 = vm65.levelGroup(param69.AlarmLevel),
          local71 = vm65.statusOf(param69);
        if (vm65.levelFilter && local70 !== String(vm65.levelFilter)) return false;
        if (vm65.statusFilter && local71 !== String(vm65.statusFilter)) return false;
        if (local66 && ((param69.DeviceName || "") + " " + vm65.alarmText(param69) + " " + vm65.currentValue(param69)).toLowerCase().indexOf(local66) < 0) return false;
        return true;
      });
    },
    pagedAlarms: function () {
      var local75 = (this.page - 1) * this.pageSize;
      return this.filteredAlarms.slice(local75, local75 + this.pageSize);
    },
    rangeText: function () {
      var local77 = this.filteredAlarms.length;
      if (!local77) return "0 - 0 / 0";
      var local78 = (this.page - 1) * this.pageSize + 1,
        local79 = Math.min(this.page * this.pageSize, local77);
      return "".concat(local78, "-").concat(local79, " / ").concat(local77);
    },
    updateTime: function () {
      return module_16.a(new Date(this.nowTick), "hh:mm:ss");
    }
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    var vm83 = this;
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + module_16.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    this.QueryAlarmList();
    this._tick = setInterval(function () {
      vm83.nowTick = Date.now();
    }, 1000);
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  beforeDestroy: function () {
    this._tick && clearInterval(this._tick);
  },
  filters: {
    formatDate: function (param85) {
      return module_16.a(param85, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {},
  watch: {
    $i18n: function () {
      "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
      this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + module_16.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    },
    filteredAlarms: function () {
      this.page > Math.max(1, Math.ceil(this.filteredAlarms.length / this.pageSize)) && (this.page = 1);
    }
  },
  methods: {
    levelGroup: function (param87) {
      var local88 = Number(param87);
      return local88 >= 3 ? "4" : local88 === 2 ? "3" : local88 === 1 ? "2" : "1";
    },
    levelInfo: function (param91) {
      var local92 = Number(param91);
      return local92 >= 4 ? {
        cls: "l4",
        text: this.$t("dataModel.alarm.Deadly")
      } : local92 === 3 ? {
        cls: "l4",
        text: this.$t("dataModel.alarm.Urgency")
      } : local92 === 2 ? {
        cls: "l3",
        text: this.$t("dataModel.alarm.Importance")
      } : local92 === 1 ? {
        cls: "l2",
        text: this.$t("dataModel.alarm.Minor")
      } : {
        cls: "l1",
        text: this.$t("dataModel.alarm.Tips")
      };
    },
    levelText: function (param95) {
      return this.levelInfo(param95).text;
    },
    tr: function (param97) {
      if (!param97) return "";
      if ("string" == typeof param97 && param97.indexOf(".") >= 0) {
        var local98 = this.$t(param97);
        if (local98 && local98 !== param97) return local98;
      }
      return param97;
    },
    alarmText: function (param101) {
      return this.tr(param101.AlarmName) || this.tr(param101.AlarmMessage) || "-";
    },
    ruleText: function (param103) {
      return this.tr(param103.DataName) || this.tr(param103.AlarmName) || "-";
    },
    currentValue: function (param105) {
      return this.tr(param105.CurrentValue || param105.Value || param105.AlarmValue) || this.tr(param105.AlarmMessage) || "-";
    },
    formatTime: function (param107) {
      return param107 ? module_16.a(param107, "hh:mm:ss") : "-";
    },
    durationOf: function (param109) {
      if (!param109) return "-";
      var local110 = local15()(param109);
      if (!local110.isValid()) return "-";
      var local111 = Math.max(0, Math.floor((this.nowTick - local110.valueOf()) / 60000));
      if (local111 < 1) return this.zh ? "刚刚" : "just now";
      if (local111 < 60) return this.zh ? local111 + " 分钟" : local111 + " min";
      var local112 = Math.floor(local111 / 60),
        local113 = local111 % 60;
      return this.zh ? local112 + " 小时" + (local113 ? " " + local113 + " 分钟" : "") : local112 + " h" + (local113 ? " " + local113 + " m" : "");
    },
    timelineOf: function (param119) {
      if (!param119) return [];
      var local120 = this.ui,
        list121 = [];
      return list121.push({
        cls: "warn",
        title: local120.tlTrigger,
        desc: this.formatTime(param119.HappenTime) + " · " + this.alarmText(param119)
      }), param119.work_order_uuid ? list121.push({
        cls: "",
        title: local120.tlOrder,
        desc: local120.tlOrderNo + String(param119.work_order_uuid).slice(-8)
      }) : list121.push({
        cls: "",
        title: local120.tlNoOrder,
        desc: local120.tlNoOrderDesc
      }), this.isCleared(param119) ? list121.push({
        cls: "act",
        title: local120.tlRecovered,
        desc: this.formatTime(param119.ClearTime)
      }) : list121.push({
        cls: "act",
        title: local120.tlWaiting,
        desc: local120.tlCurrent + this.durationOf(param119.HappenTime)
      }), list121;
    },
    isCleared: function (param125) {
      if (!param125 || !param125.ClearTime) return false;
      var local126 = local15()(param125.ClearTime);
      return !!local126.isValid() && local126.year() > 2007;
    },
    statusOf: function (param129) {
      return this.isCleared(param129) ? "done" : param129.work_order_uuid ? "2" : "1";
    },
    statusText: function (param131) {
      var local132 = this.statusOf(param131);
      return "done" === local132 ? this.ui.stRestored : "2" === local132 ? this.ui.stProcessing : this.ui.stUnconfirmed;
    },
    rowKey: function (param135, param136) {
      return (param135.DeviceUuid || "") + "_" + (param135.DataUuid || "") + "_" + param136;
    },
    selectAlarm: function (param139, param140) {
      this.selectedAlarm = param139;
      this.selectedKey = this.rowKey(param139, param140);
      this.detailVisible = true;
    },
    clickStat: function (param143) {
      this.levelFilter = this.levelFilter === param143 ? void 0 : param143;
      this.page = 1;
    },
    onPageChange: function (param145) {
      this.page = param145;
    },
    onFilterChange: function () {
      this.page = 1;
    },
    resetFilters: function () {
      this.SelectDevice = [];
      this.SelectAlarmData = [];
      this.levelFilter = void 0;
      this.statusFilter = void 0;
      this.keyword = "";
      this.page = 1;
      this.GetDeviceModelDataList();
      this.QueryAlarmList();
    },
    quickClear: function (param147, param148) {
      param148.stopPropagation();
      this.ClearAlarm(param147);
    },
    ClearAlarm: function (param151) {
      var vm152 = this;
      vm152.dataSource = [];
      var record153 = {
        type: 1,
        update: {
          duid: param151.DeviceUuid,
          uuid: param151.DataUuid
        }
      };
      this.messageShowLoad = true;
      module_13.g(record153).then(function (param157) {
        param157.data.code == 0 ? (vm152.QueryAlarmList(), vm152.$message.success(vm152.$t("alarm.current.ClearSuccess"), 3)) : vm152.$message.error(vm152.$t("alarm.current.ClearFailed"), 3);
        vm152.messageShowLoad = false;
      }).catch(function () {
        vm152.messageShowLoad = false;
        vm152.$message.error(vm152.$t("loginPage.serverError"), 3);
      });
    },
    ShieldAlarm: function (param159, param160) {
      var vm161 = this,
        record162 = {
          type: 2,
          update: {
            duid: param159.DeviceUuid,
            uuid: param159.DataUuid,
            AlarmShield: param160
          }
        };
      this.messageShowLoad = true;
      module_13.g(record162).then(function (param167) {
        param167.data.code == 0 ? (vm161.QueryAlarmList(), vm161.$message.success(vm161.$t("alarm.current.ShieldSuccess"), 3)) : vm161.$message.error(vm161.$t("alarm.current.ShieldFailed"), 3);
        vm161.messageShowLoad = false;
      }).catch(function () {
        vm161.messageShowLoad = false;
        vm161.$message.error(vm161.$t("loginPage.serverError"), 3);
      });
    },
    CreateMaintenanceRepair: function (param169) {
      this.$router.push({
        path: "/Maintenance/MaintenanceRepair",
        query: {
          alarm_id: String(param169.ID || ""),
          device_uuid: param169.DeviceUuid || "",
          device_name: param169.DeviceName || "",
          alarm_prefill: "1"
        }
      });
    },
    handleSearch: function (param171) {
      var vm172 = this;
      this.valueData = param171;
      param171 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (param175) {
        param175.name.indexOf(param171) >= 0 && vm172.frontDataZ.push(param175);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (param177) {
      var local178 = param177.target,
        local179 = local178.scrollHeight - local178.scrollTop,
        local180 = local178.clientHeight;
      if (local179 === 0 && local180 === 0) this.scrollPage = 1;else {
        if (local179 < local180 + 5) {
          this.scrollPage = this.scrollPage + 1;
          var local181 = this.scrollPage,
            local182 = this.treePageSize * (local181 || 1),
            list183 = [],
            local184 = "";
          local184 = this.dataZ.length > local182 ? local182 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (param193, param194) {
            param194 < local184 && list183.push(param193);
          }) : this.dataZ.forEach(function (param197, param198) {
            param198 < local184 && list183.push(param197);
          });
          this.frontDataZ = list183;
        }
      }
    },
    handleExport: function () {
      var vm201 = this;
      return module_11.a(module_10.a().mark(function fn203() {
        return module_10.a().wrap(function (param205) {
          for (;;) switch (param205.prev = param205.next) {
            case 0:
              return vm201.isLoadExecl = true, vm201.loadExecl = vm201.$message.loading(vm201.$t("reporting.DataHistory.LoadingExecl"), 0), param205.prev = 2, param205.next = 5, module_17.a(vm201.dataSource, vm201.json_fields, vm201.exportName.replace(".xls", ""));
            case 5:
              return param205.prev = 5, vm201.$message.destroy(vm201.loadExecl), vm201.isLoadExecl = false, param205.finish(5);
            case 9:
            case "end":
              return param205.stop();
          }
        }, fn203, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (param207, param208) {
      return param208.componentOptions.children[0].text.toLowerCase().indexOf(param207.toLowerCase()) >= 0;
    },
    SelectTreeDevice: function (param211, param212, param213) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var vm217 = this;
      this.AlarmDataTree = [];
      vm217.dataZ = [];
      vm217.frontDataZ = [];
      var record218 = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      module_12.b(record218).then(function (param221) {
        if (param221.data.code == 0) {
          for (var local222 = 0; local222 < param221.data.list.length; local222++) if (void 0 !== param221.data.list[local222].DataList && null != param221.data.list[local222].DataList) {
            for (var local223 = 0; local223 < param221.data.list[local222].DataList.length; local223++) {
              vm217.dataZ.push(param221.data.list[local222].DataList[local223]);
              vm217.AlarmDataTree.push(param221.data.list[local222].DataList[local223]);
            }
          }
          vm217.frontDataZ = vm217.dataZ.slice(0, 100);
        }
      });
    },
    getMonitorTree: function () {
      var vm227 = this;
      this.deviceTreeData = [];
      module_12.j().then(function (param229) {
        param229.data.code == 0 && (vm227.deviceTreeData = param229.data.list);
      });
    },
    QueryAlarmList: function () {
      var vm231 = this,
        record232 = {
          deviceList: this.SelectDevice,
          dataList: this.SelectAlarmData
        };
      this.messageShowLoad = true;
      module_13.e(record232).then(function (param235) {
        param235.data.code == 0 && (vm231.dataSource = param235.data.list || [], vm231.dataSource.length && !vm231.selectedAlarm && (vm231.selectedAlarm = vm231.dataSource[0], vm231.selectedKey = vm231.rowKey(vm231.dataSource[0], 0)), vm231.dataSource.length || (vm231.selectedAlarm = null));
        vm231.messageShowLoad = false;
      }).catch(function () {
        vm231.messageShowLoad = false;
        vm231.$message.error(vm231.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-15063817.css"></style>
