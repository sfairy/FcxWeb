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
            <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'360px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="ui.deviceList" tree-default-expand-all="" v-model="SelectDevice" style="width: 190px" @change="onFilterChange">
            </a-tree-select>
            <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" :placeholder="ui.dataList" v-model="SelectAlarmData" style="width: 190px" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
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
                                                      <template v-for="(vforEvent, vforEvent2) in pagedAlarms">
                                                        <tr :key="rowKey(vforEvent,vforEvent2)" :class="{sel:selectedAlarm&&rowKey(vforEvent,vforEvent2)===selectedKey}" @click="(clickEvent) => (selectAlarm(vforEvent,vforEvent2))">
                                                          <td>
                                                            <span :class="levelInfo(vforEvent.AlarmLevel).cls" class="aw-lv">
                                                              {{ levelInfo(vforEvent.AlarmLevel).text }}</span>
                                                            </td>
                                                            <td :title="alarmText(vforEvent)" class="aw-ct">
                                                              {{ alarmText(vforEvent) }}</td>
                                                              <td :title="vforEvent.DeviceName">
                                                                {{ vforEvent.DeviceName||"-" }}</td>
                                                                <td class="aw-val">
                                                                  {{ currentValue(vforEvent) }}</td>
                                                                  <td>
                                                                    {{ formatTime(vforEvent.HappenTime) }}</td>
                                                                    <td>
                                                                      {{ durationOf(vforEvent.HappenTime) }}</td>
                                                                      <td>
                                                                        <span :class="{done:'done'===statusOf(vforEvent)}" class="aw-stt">
                                                                          <i>
                                                                          </i>
                                                                          {{ statusText(vforEvent) }}</span>
                                                                        </td>
                                                                        <td>
                                                                          <template v-if="'done'!==statusOf(vforEvent)">
                                                                            <a @click="(clickEvent2) => (clickEvent2.stopPropagation(),quickClear(vforEvent,clickEvent2))">
                                                                              {{ ui.ack }}</a>
                                                                            </template>
                                                                            <template v-else>
                                                                              <a @click="(clickEvent3) => (clickEvent3.stopPropagation(),selectAlarm(vforEvent,vforEvent2))">
                                                                                {{ ui.detail }}</a>
                                                                              </template>
                                                                              <a-divider type="vertical">
                                                                              </a-divider>
                                                                              <a-popconfirm :title="$t('alarm.current.AlarmMaskTips')" @confirm="(confirmEvent) => (ShieldAlarm(vforEvent,1))">
                                                                                <a-icon slot="icon" type="question-circle-o" style="color: red">
                                                                                </a-icon>
                                                                                <a @click="(clickEvent4) => { clickEvent4.stopPropagation(); }">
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
                                                                    <a-drawer :visible="detailVisible" width="620" placement="right" :bodyStyle="{padding:0}" :closable="false" class="aw-drawer" @close="(closeEvent) => { detailVisible=false; }">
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
                                                                                    <button :title="ui.close" class="aw-det-close" @click="(clickEvent5) => { detailVisible=false; }">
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
                                                                                                                      <a-button :class="{'aw-btn-done':'done'===statusOf(selectedAlarm)}" :disabled="'done'===statusOf(selectedAlarm)" class="aw-btn aw-btn-ok" @click="(clickEvent6) => (ClearAlarm(selectedAlarm))">
                                                                                                                        <a-icon type="check">
                                                                                                                        </a-icon>
                                                                                                                        {{ "done"===statusOf(selectedAlarm)?ui.acked:ui.ackFull }}</a-button>
                                                                                                                        <template v-if="canCreateMaintenanceOrder">
                                                                                                                          <a-button :disabled="!!selectedAlarm.work_order_uuid" class="aw-btn aw-btn-pri" @click="(clickEvent7) => (CreateMaintenanceRepair(selectedAlarm))">
                                                                                                                            <a-icon type="tool">
                                                                                                                            </a-icon>
                                                                                                                            {{ ui.createOrder }}</a-button>
                                                                                                                          </template>
                                                                                                                          <template v-else>
                                                                                                                          </template>
                                                                                                                          <a-popconfirm :title="$t('alarm.current.AlarmMaskTips')" @confirm="(confirmEvent2) => (ShieldAlarm(selectedAlarm,1))">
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

<script>import { interopDefault } from "@/utils/runtime.js";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as alarmApi from "@/api/services/alarmApi.js";
import * as moment from "@/constants/modules/moment.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = interopDefault(moment);
export default {
  name: "CurrentAlarm",
  components: {},
  data: function () {
    var componentInstance = this;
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
          callback: function (value) {
            return componentInstance.$t(value);
          }
        },
        "设备": "DeviceName",
        "告警显示": {
          field: "AlarmMessage",
          callback: function (itemValue) {
            return componentInstance.$t(itemValue);
          }
        },
        "告警时间": {
          field: "HappenTime",
          callback: function (fieldValue) {
            return dateFormat.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function (entryValue) {
            return componentInstance.levelText(entryValue);
          }
        }
      },
      json_fields_en: {
        AlarmName: {
          field: "AlarmName",
          callback: function (dataValue) {
            return componentInstance.$t(dataValue);
          }
        },
        DeviceName: "DeviceName",
        AlarmMessage: {
          field: "AlarmMessage",
          callback: function (optionValue) {
            return componentInstance.$t(optionValue);
          }
        },
        HappenTime: {
          field: "HappenTime",
          callback: function (inputValue) {
            return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        AlarmLevel: {
          field: "alarmLevel",
          callback: function (resultValue) {
            return componentInstance.levelText(resultValue);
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
      return (this.$store.getters["account/roles"] || []).some(function (item) {
        return "Admin" === item || "Operator" === item || "Admin" === item.id || "Operator" === item.id;
      });
    },
    zh: function () {
      return "CN" === this.$i18n.locale;
    },
    ui: function () {
      var zhValue = this.zh;
      return {
        title: zhValue ? "实时告警工作台" : "Live Alarm Workbench",
        live: zhValue ? "实时接入中" : "Live",
        updated: zhValue ? "数据更新于" : "Updated at",
        refresh: zhValue ? "刷新" : "Refresh",
        export: zhValue ? "导出" : "Export",
        unit: zhValue ? "条" : "",
        deviceList: zhValue ? "全部设备" : "All devices",
        dataList: zhValue ? "告警数据" : "Alarm data",
        allLevel: zhValue ? "全部等级" : "All levels",
        allStatus: zhValue ? "全部状态" : "All status",
        lvUrgency: zhValue ? "紧急" : "Urgent",
        lvImportant: zhValue ? "重要" : "Important",
        lvMinor: zhValue ? "次要" : "Minor",
        lvTips: zhValue ? "提示" : "Info",
        stUnconfirmed: zhValue ? "未确认" : "Unconfirmed",
        stProcessing: zhValue ? "处理中" : "Processing",
        close: zhValue ? "关闭" : "Close",
        stRestored: zhValue ? "已恢复" : "Restored",
        searchPh: zhValue ? "搜索设备 / 告警内容" : "Search device / alarm",
        reset: zhValue ? "重置" : "Reset",
        query: zhValue ? "查询" : "Query",
        alarmList: zhValue ? "告警列表" : "Alarm list",
        total: zhValue ? "共" : "Total",
        colLevel: zhValue ? "等级" : "Level",
        colContent: zhValue ? "告警内容" : "Content",
        colDevice: zhValue ? "设备 / 位置" : "Device / Location",
        colValue: zhValue ? "当前值" : "Value",
        colTime: zhValue ? "发生时间" : "Time",
        colDuration: zhValue ? "持续" : "Duration",
        colStatus: zhValue ? "状态" : "Status",
        colAction: zhValue ? "操作" : "Action",
        ack: zhValue ? "确认" : "Ack",
        ackFull: zhValue ? "确认告警" : "Acknowledge",
        acked: zhValue ? "已确认" : "Acknowledged",
        detail: zhValue ? "详情" : "Detail",
        shield: zhValue ? "屏蔽" : "Shield",
        noData: zhValue ? "暂无告警数据" : "No alarms",
        showing: zhValue ? "显示" : "Showing",
        alarmNo: zhValue ? "告警编号：" : "No.",
        rule: zhValue ? "规则：" : "Rule:",
        relatedDevice: zhValue ? "关联设备" : "Related device",
        deviceUuid: zhValue ? "设备 UUID：" : "Device UUID:",
        active: zhValue ? "在线" : "Online",
        dataPoint: zhValue ? "点位" : "Point",
        trend: zhValue ? "实时趋势（近 30 分钟）" : "Trend (last 30 min)",
        trendTip: zhValue ? "（示意）" : "(demo)",
        alarmDetail: zhValue ? "告警详情" : "Alarm detail",
        currentValue: zhValue ? "当前值" : "Current value",
        firstTime: zhValue ? "首次发生" : "First occurred",
        duration: zhValue ? "持续时长" : "Duration",
        level: zhValue ? "等级" : "Level",
        progress: zhValue ? "处置进度" : "Progress",
        tlTrigger: zhValue ? "告警触发" : "Triggered",
        tlOrder: zhValue ? "已创建工单" : "Work order created",
        tlNoOrder: zhValue ? "待创建工单" : "No work order",
        tlNoOrderDesc: zhValue ? "尚未派发处理工单" : "No repair order dispatched",
        tlOrderNo: zhValue ? "工单号 " : "Order ",
        tlWaiting: zhValue ? "等待确认" : "Awaiting ack",
        tlCurrent: zhValue ? "当前节点 · " : "Current · ",
        tlRecovered: zhValue ? "告警已恢复" : "Recovered",
        createOrder: zhValue ? "创建工单" : "Create work order",
        selectTip: zhValue ? "请从左侧选择一条告警查看详情" : "Select an alarm to view details",
        thresholdLine: zhValue ? "阈值" : "Threshold",
        urgentFoot: zhValue ? "需立即处理" : "Needs immediate action",
        importantFoot: zhValue ? "较昨日 +3" : "+3 vs yesterday",
        minorFoot: zhValue ? "已确认 11 条" : "11 acknowledged",
        tipsFoot: zhValue ? "今日新增 6 条" : "6 new today"
      };
    },
    statCards: function () {
      var levelCountsValue = this.levelCounts;
      return this.zh, [{
        lv: "4",
        label: this.ui.lvUrgency,
        count: levelCountsValue[4] + levelCountsValue[3],
        color: "#ef4444",
        icon: "alert",
        foot: "".concat(this.ui.urgentFoot, " · <b style=\"color:#ef4444\">").concat(levelCountsValue[4] + levelCountsValue[3], " ").concat(this.ui.unit, "</b>")
      }, {
        lv: "3",
        label: this.ui.lvImportant,
        count: levelCountsValue[2],
        color: "#f59e0b",
        icon: "alert",
        foot: "".concat(this.ui.importantFoot)
      }, {
        lv: "2",
        label: this.ui.lvMinor,
        count: levelCountsValue[1],
        color: "#13c2c2",
        icon: "info",
        foot: "".concat(this.ui.minorFoot)
      }, {
        lv: "1",
        label: this.ui.lvTips,
        count: levelCountsValue[0],
        color: "#9aa7bb",
        icon: "info",
        foot: "".concat(this.ui.tipsFoot)
      }];
    },
    levelCounts: function () {
      var resultRecord = {
        0: 0,
        1: 0,
        2: 0,
        3: 0,
        4: 0
      };
      return this.dataSource.forEach(function (item2) {
        var numericValue = Number(item2.AlarmLevel);
        numericValue in resultRecord && resultRecord[numericValue]++;
      }), resultRecord;
    },
    filteredAlarms: function () {
      var componentInstance2 = this,
        normalizedText = (this.keyword || "").trim().toLowerCase();
      return this.dataSource.filter(function (item3) {
        var levelGroupValue = componentInstance2.levelGroup(item3.AlarmLevel),
          statusOfValue = componentInstance2.statusOf(item3);
        if (componentInstance2.levelFilter && levelGroupValue !== String(componentInstance2.levelFilter)) return false;
        if (componentInstance2.statusFilter && statusOfValue !== String(componentInstance2.statusFilter)) return false;
        if (normalizedText && ((item3.DeviceName || "") + " " + componentInstance2.alarmText(item3) + " " + componentInstance2.currentValue(item3)).toLowerCase().indexOf(normalizedText) < 0) return false;
        return true;
      });
    },
    pagedAlarms: function () {
      var computedValue2 = (this.page - 1) * this.pageSize;
      return this.filteredAlarms.slice(computedValue2, computedValue2 + this.pageSize);
    },
    rangeText: function () {
      var itemCount = this.filteredAlarms.length;
      if (!itemCount) return "0 - 0 / 0";
      var combinedText = (this.page - 1) * this.pageSize + 1,
        minValue = Math.min(this.page * this.pageSize, itemCount);
      return "".concat(combinedText, "-").concat(minValue, " / ").concat(itemCount);
    },
    updateTime: function () {
      return dateFormat.formatDateTimeValue(new Date(this.nowTick), "hh:mm:ss");
    }
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    var componentInstance3 = this;
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    this.QueryAlarmList();
    this._tick = setInterval(function () {
      componentInstance3.nowTick = Date.now();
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
    formatDate: function (selectedValue) {
      return dateFormat.formatDateTimeValue(selectedValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {},
  watch: {
    $i18n: function () {
      "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
      this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    },
    filteredAlarms: function () {
      this.page > Math.max(1, Math.ceil(this.filteredAlarms.length / this.pageSize)) && (this.page = 1);
    }
  },
  methods: {
    levelGroup: function (cellValue) {
      var numericValue2 = Number(cellValue);
      return numericValue2 >= 3 ? "4" : numericValue2 === 2 ? "3" : numericValue2 === 1 ? "2" : "1";
    },
    levelInfo: function (rowValue) {
      var numericValue3 = Number(rowValue);
      return numericValue3 >= 4 ? {
        cls: "l4",
        text: this.$t("dataModel.alarm.Deadly")
      } : numericValue3 === 3 ? {
        cls: "l4",
        text: this.$t("dataModel.alarm.Urgency")
      } : numericValue3 === 2 ? {
        cls: "l3",
        text: this.$t("dataModel.alarm.Importance")
      } : numericValue3 === 1 ? {
        cls: "l2",
        text: this.$t("dataModel.alarm.Minor")
      } : {
        cls: "l1",
        text: this.$t("dataModel.alarm.Tips")
      };
    },
    levelText: function (payloadValue) {
      return this.levelInfo(payloadValue).text;
    },
    tr: function (indexOfValue) {
      if (!indexOfValue) return "";
      if ("string" == typeof indexOfValue && indexOfValue.indexOf(".") >= 0) {
        var $tValue = this.$t(indexOfValue);
        if ($tValue && $tValue !== indexOfValue) return $tValue;
      }
      return indexOfValue;
    },
    alarmText: function (alarmNameValue) {
      return this.tr(alarmNameValue.AlarmName) || this.tr(alarmNameValue.AlarmMessage) || "-";
    },
    ruleText: function (dataNameValue) {
      return this.tr(dataNameValue.DataName) || this.tr(dataNameValue.AlarmName) || "-";
    },
    currentValue: function (currentValueValue) {
      return this.tr(currentValueValue.CurrentValue || currentValueValue.Value || currentValueValue.AlarmValue) || this.tr(currentValueValue.AlarmMessage) || "-";
    },
    formatTime: function (valueA) {
      return valueA ? dateFormat.formatDateTimeValue(valueA, "hh:mm:ss") : "-";
    },
    durationOf: function (valueB) {
      if (!valueB) return "-";
      var resolvedValue = computedValue.a(valueB);
      if (!resolvedValue.isValid()) return "-";
      var maxValue = Math.max(0, Math.floor((this.nowTick - resolvedValue.valueOf()) / 60000));
      if (maxValue < 1) return this.zh ? "刚刚" : "just now";
      if (maxValue < 60) return this.zh ? maxValue + " 分钟" : maxValue + " min";
      var floorValue = Math.floor(maxValue / 60),
        computedValue3 = maxValue % 60;
      return this.zh ? floorValue + " 小时" + (computedValue3 ? " " + computedValue3 + " 分钟" : "") : floorValue + " h" + (computedValue3 ? " " + computedValue3 + " m" : "");
    },
    timelineOf: function (happenTimeValue) {
      if (!happenTimeValue) return [];
      var uiValue = this.ui,
        itemList = [];
      return itemList.push({
        cls: "warn",
        title: uiValue.tlTrigger,
        desc: this.formatTime(happenTimeValue.HappenTime) + " · " + this.alarmText(happenTimeValue)
      }), happenTimeValue.work_order_uuid ? itemList.push({
        cls: "",
        title: uiValue.tlOrder,
        desc: uiValue.tlOrderNo + String(happenTimeValue.work_order_uuid).slice(-8)
      }) : itemList.push({
        cls: "",
        title: uiValue.tlNoOrder,
        desc: uiValue.tlNoOrderDesc
      }), this.isCleared(happenTimeValue) ? itemList.push({
        cls: "act",
        title: uiValue.tlRecovered,
        desc: this.formatTime(happenTimeValue.ClearTime)
      }) : itemList.push({
        cls: "act",
        title: uiValue.tlWaiting,
        desc: uiValue.tlCurrent + this.durationOf(happenTimeValue.HappenTime)
      }), itemList;
    },
    isCleared: function (clearTimeValue) {
      if (!clearTimeValue || !clearTimeValue.ClearTime) return false;
      var resolvedValue2 = computedValue.a(clearTimeValue.ClearTime);
      return !!resolvedValue2.isValid() && resolvedValue2.year() > 2007;
    },
    statusOf: function (workOrderUuidValue) {
      return this.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
    },
    statusText: function (valueC) {
      var statusOfValue2 = this.statusOf(valueC);
      return "done" === statusOfValue2 ? this.ui.stRestored : "2" === statusOfValue2 ? this.ui.stProcessing : this.ui.stUnconfirmed;
    },
    rowKey: function (deviceUuidValue, valueD) {
      return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + valueD;
    },
    selectAlarm: function (valueE, valueF) {
      this.selectedAlarm = valueE;
      this.selectedKey = this.rowKey(valueE, valueF);
      this.detailVisible = true;
    },
    clickStat: function (valueG) {
      this.levelFilter = this.levelFilter === valueG ? void 0 : valueG;
      this.page = 1;
    },
    onPageChange: function (valueH) {
      this.page = valueH;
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
    quickClear: function (valueJ, event) {
      event.stopPropagation();
      this.ClearAlarm(valueJ);
    },
    ClearAlarm: function (deviceUuidValue2) {
      var componentInstance4 = this;
      componentInstance4.dataSource = [];
      var entityRecord = {
        type: 1,
        update: {
          duid: deviceUuidValue2.DeviceUuid,
          uuid: deviceUuidValue2.DataUuid
        }
      };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecord).then(function (response) {
        response.data.code == 0 ? (componentInstance4.QueryAlarmList(), componentInstance4.$message.success(componentInstance4.$t("alarm.current.ClearSuccess"), 3)) : componentInstance4.$message.error(componentInstance4.$t("alarm.current.ClearFailed"), 3);
        componentInstance4.messageShowLoad = false;
      }).catch(function () {
        componentInstance4.messageShowLoad = false;
        componentInstance4.$message.error(componentInstance4.$t("loginPage.serverError"), 3);
      });
    },
    ShieldAlarm: function (deviceUuidValue3, valueK) {
      var componentInstance5 = this,
        entityRecord2 = {
          type: 2,
          update: {
            duid: deviceUuidValue3.DeviceUuid,
            uuid: deviceUuidValue3.DataUuid,
            AlarmShield: valueK
          }
        };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecord2).then(function (response2) {
        response2.data.code == 0 ? (componentInstance5.QueryAlarmList(), componentInstance5.$message.success(componentInstance5.$t("alarm.current.ShieldSuccess"), 3)) : componentInstance5.$message.error(componentInstance5.$t("alarm.current.ShieldFailed"), 3);
        componentInstance5.messageShowLoad = false;
      }).catch(function () {
        componentInstance5.messageShowLoad = false;
        componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
      });
    },
    CreateMaintenanceRepair: function (iDValue) {
      this.$router.push({
        path: "/Maintenance/MaintenanceRepair",
        query: {
          alarm_id: String(iDValue.ID || ""),
          device_uuid: iDValue.DeviceUuid || "",
          device_name: iDValue.DeviceName || "",
          alarm_prefill: "1"
        }
      });
    },
    handleSearch: function (valueL) {
      var componentInstance6 = this;
      this.valueData = valueL;
      valueL ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (item4) {
        item4.name.indexOf(valueL) >= 0 && componentInstance6.frontDataZ.push(item4);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValue4 = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValue4 === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValue4 < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValue5 = this.treePageSize * (scrollPageValue || 1),
            itemList2 = [],
            textValue = "";
          textValue = this.dataZ.length > computedValue5 ? computedValue5 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (item5, itemIndex) {
            itemIndex < textValue && itemList2.push(item5);
          }) : this.dataZ.forEach(function (item6, itemIndex2) {
            itemIndex2 < textValue && itemList2.push(item6);
          });
          this.frontDataZ = itemList2;
        }
      }
    },
    handleExport: function () {
      var componentInstance7 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance7.isLoadExecl = true, componentInstance7.loadExecl = componentInstance7.$message.loading(componentInstance7.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstance7.dataSource, componentInstance7.json_fields, componentInstance7.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstance7.$message.destroy(componentInstance7.loadExecl), componentInstance7.isLoadExecl = false, prevValue.finish(5);
            case 9:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (toLowerCaseValue, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    SelectTreeDevice: function (valueM, valueN, valueP) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var componentInstance8 = this;
      this.AlarmDataTree = [];
      componentInstance8.dataZ = [];
      componentInstance8.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response3) {
        if (response3.data.code == 0) {
          for (var numericValue4 = 0; numericValue4 < response3.data.list.length; numericValue4++) if (void 0 !== response3.data.list[numericValue4].DataList && null != response3.data.list[numericValue4].DataList) {
            for (var numericValue5 = 0; numericValue5 < response3.data.list[numericValue4].DataList.length; numericValue5++) {
              componentInstance8.dataZ.push(response3.data.list[numericValue4].DataList[numericValue5]);
              componentInstance8.AlarmDataTree.push(response3.data.list[numericValue4].DataList[numericValue5]);
            }
          }
          componentInstance8.frontDataZ = componentInstance8.dataZ.slice(0, 100);
        }
      });
    },
    getMonitorTree: function () {
      var componentInstance9 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response4) {
        response4.data.code == 0 && (componentInstance9.deviceTreeData = response4.data.list);
      });
    },
    QueryAlarmList: function () {
      var componentInstance10 = this,
        deviceListRecord = {
          deviceList: this.SelectDevice,
          dataList: this.SelectAlarmData
        };
      this.messageShowLoad = true;
      alarmApi.getCurrentAlarmList(deviceListRecord).then(function (response5) {
        response5.data.code == 0 && (componentInstance10.dataSource = response5.data.list || [], componentInstance10.dataSource.length && !componentInstance10.selectedAlarm && (componentInstance10.selectedAlarm = componentInstance10.dataSource[0], componentInstance10.selectedKey = componentInstance10.rowKey(componentInstance10.dataSource[0], 0)), componentInstance10.dataSource.length || (componentInstance10.selectedAlarm = null));
        componentInstance10.messageShowLoad = false;
      }).catch(function () {
        componentInstance10.messageShowLoad = false;
        componentInstance10.$message.error(componentInstance10.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-15063817.css"></style>
