<template>
<div class="alarm-workbench">
  <div class="aw-head">
    <div class="aw-head-l">
      <h1 class="aw-title">
        {{ ui.title }}
        <span class="aw-live">
          <i>
          </i>
          {{ ui.live }}</span>
        </h1>
      </div>
      <div class="aw-head-r">
        <span class="aw-updated">
          {{ ui.updated }} {{ updateTime }}</span>
          <a-button class="aw-btn" :loading="messageShowLoad" @click="QueryAlarmList">
            <a-icon type="reload">
            </a-icon>
            {{ ui.refresh }}</a-button>
            <a-button class="aw-btn aw-btn-pri" :loading="isLoadExecl" @click="handleExport">
              <a-icon type="export">
              </a-icon>
              {{ ui.export }}</a-button>
            </div>
          </div>
          <div class="aw-stats">
            <template v-for="item in statCards">
              <div class="aw-st" :class="{on:levelFilter===item.lv}" :key="item.lv" @click="clickStat(item.lv)">
                <div class="aw-st-h">
                  <span class="aw-st-l">
                    <i :style="{background:item.color}">
                    </i>
                    {{ item.label }}</span>
                    <a-icon :style="{color:item.color}" :type="item.icon">
                    </a-icon>
                  </div>
                  <div class="aw-st-v">
                    {{ item.count }}
                    <small>
                      {{ ui.unit }}</small>
                    </div>
                    <div class="aw-st-f" v-html="item.foot">
                    </div>
                  </div>
                </template>
              </div>
              <div class="aw-filter">
                <a-tree-select style="width: 190px" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'360px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="ui.deviceList" tree-default-expand-all="" v-model="SelectDevice" @change="onFilterChange">
                </a-tree-select>
                <a-select style="width: 190px" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" :placeholder="ui.dataList" v-model="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                  <template v-for="(item, index) in frontDataZ">
                    <a-select-option :value="item.uuid" :key="index">
                      {{ $t(item.name) }}</a-select-option>
                    </template>
                  </a-select>
                  <a-select style="width: 120px" :placeholder="ui.allLevel" allowClear="" v-model="levelFilter">
                    <a-select-option value="4">
                      {{ ui.lvUrgency }}</a-select-option>
                      <a-select-option value="3">
                        {{ ui.lvImportant }}</a-select-option>
                        <a-select-option value="2">
                          {{ ui.lvMinor }}</a-select-option>
                          <a-select-option value="1">
                            {{ ui.lvTips }}</a-select-option>
                          </a-select>
                          <a-select style="width: 120px" :placeholder="ui.allStatus" allowClear="" v-model="statusFilter">
                            <a-select-option value="1">
                              {{ ui.stUnconfirmed }}</a-select-option>
                              <a-select-option value="2">
                                {{ ui.stProcessing }}</a-select-option>
                              </a-select>
                              <a-input style="width: 180px" :placeholder="ui.searchPh" allowClear="" v-model="keyword" @pressEnter="QueryAlarmList">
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
                                        {{ ui.alarmList }}
                                        <span>
                                          {{ ui.total }} {{ filteredAlarms.length }}</span>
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
                                                            <template v-for="(item, index) in pagedAlarms">
                                                              <tr :class="{sel:selectedAlarm&amp;&amp;rowKey(item,index)===selectedKey}" :key="rowKey(item,index)" @click="selectAlarm(item,index)">
                                                                <td>
                                                                  <span class="aw-lv" :class="levelInfo(item.AlarmLevel).cls">
                                                                    {{ levelInfo(item.AlarmLevel).text }}</span>
                                                                  </td>
                                                                  <td class="aw-ct" :title="alarmText(item)">
                                                                    {{ alarmText(item) }}</td>
                                                                    <td :title="item.DeviceName">
                                                                      {{ item.DeviceName||'-' }}</td>
                                                                      <td class="aw-val">
                                                                        {{ currentValue(item) }}</td>
                                                                        <td>
                                                                          {{ formatTime(item.HappenTime) }}</td>
                                                                          <td>
                                                                            {{ durationOf(item.HappenTime) }}</td>
                                                                            <td>
                                                                              <span class="aw-stt" :class="{done:'done'===statusOf(item)}">
                                                                                <i>
                                                                                </i>
                                                                                {{ statusText(item) }}</span>
                                                                              </td>
                                                                              <td>
                                                                                <template v-if="'done'!==statusOf(item)">
                                                                                  <a @click.stop="quickClear(item,$event)">
                                                                                    {{ ui.ack }}</a>
                                                                                  </template>
                                                                                  <template v-else>
                                                                                    <a @click.stop="selectAlarm(item,index)">
                                                                                      {{ ui.detail }}</a>
                                                                                    </template>
                                                                                    <a-divider type="vertical">
                                                                                    </a-divider>
                                                                                    <a-popconfirm :title="$t('alarm.current.AlarmMaskTips')" @confirm="ShieldAlarm(item,1)">
                                                                                      <a-icon style="color: red" type="question-circle-o" slot="icon">
                                                                                      </a-icon>
                                                                                      <a @click="(event) => { event.stopPropagation(); }">
                                                                                        {{ ui.shield }}</a>
                                                                                      </a-popconfirm>
                                                                                    </td>
                                                                                  </tr>
                                                                                </template>
                                                                                <template v-if="!(pagedAlarms.length)">
                                                                                  <tr>
                                                                                    <td class="aw-empty-row" colspan="8">
                                                                                      {{ ui.noData }}</td>
                                                                                    </tr>
                                                                                  </template>
                                                                                </tbody>
                                                                              </table>
                                                                            </a-spin>
                                                                            <div class="aw-pager">
                                                                              <span>
                                                                                {{ ui.showing }} {{ rangeText }}</span>
                                                                                <a-pagination size="small" :current="page" :page-size="pageSize" :total="filteredAlarms.length" :show-size-changer="false" @change="onPageChange">
                                                                                </a-pagination>
                                                                              </div>
                                                                            </div>
                                                                          </div>
                                                                          <a-drawer class="aw-drawer" :visible="detailVisible" :width="620" placement="right" :bodyStyle="{padding:0}" :closable="false" @close="(event) => { detailVisible=false; }">
                                                                            <template v-if="selectedAlarm">
                                                                              <div class="aw-detail-pop">
                                                                                <div class="aw-det-h">
                                                                                  <div class="aw-det-t">
                                                                                    <span class="aw-lv" :class="levelInfo(selectedAlarm.AlarmLevel).cls">
                                                                                      {{ levelInfo(selectedAlarm.AlarmLevel).text }}</span>
                                                                                      <h3>
                                                                                        {{ alarmText(selectedAlarm) }}</h3>
                                                                                        <span class="aw-tag-s">
                                                                                          {{ statusText(selectedAlarm) }}</span>
                                                                                        </div>
                                                                                        <div class="aw-det-sub">
                                                                                          <span>
                                                                                            {{ ui.alarmNo }} {{ selectedAlarm.ID||selectedAlarm.DataUuid||'-' }}
                                                                                          </span>
                                                                                          <span>
                                                                                            {{ ui.rule }} {{ ruleText(selectedAlarm) }}</span>
                                                                                          </div>
                                                                                          <button class="aw-det-close" :title="ui.close" @click="(event) => { detailVisible=false; }">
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
                                                                                                    {{ selectedAlarm.DeviceName||'-' }}</div>
                                                                                                    <div class="aw-dev-m">
                                                                                                      {{ ui.deviceUuid }} {{ selectedAlarm.DeviceUuid||'-' }}</div>
                                                                                                    </div>
                                                                                                    <div class="aw-dev-st">
                                                                                                      <b>
                                                                                                        {{ ui.active }}</b>
                                                                                                        {{ ui.dataPoint }} {{ selectedAlarm.DataUuid||'-' }}</div>
                                                                                                      </div>
                                                                                                    </div>
                                                                                                    <div class="aw-sec">
                                                                                                      <div class="aw-sec-t">
                                                                                                        {{ ui.trend }}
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
                                                                                                            <g style="stroke: #e8ecf2" stroke-width="1">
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
                                                                                                                                <template v-for="(item, index) in timelineOf(selectedAlarm)">
                                                                                                                                  <div class="aw-ti" :class="item.cls" :key="index">
                                                                                                                                    <b>
                                                                                                                                      {{ item.title }}</b>
                                                                                                                                      <span>
                                                                                                                                        {{ item.desc }}</span>
                                                                                                                                      </div>
                                                                                                                                    </template>
                                                                                                                                  </div>
                                                                                                                                </div>
                                                                                                                              </div>
                                                                                                                              <div class="aw-det-foot">
                                                                                                                                <a-button class="aw-btn aw-btn-ok" :class="{'aw-btn-done':'done'===statusOf(selectedAlarm)}" :disabled="'done'===statusOf(selectedAlarm)" @click="ClearAlarm(selectedAlarm)">
                                                                                                                                  <a-icon type="check">
                                                                                                                                  </a-icon>
                                                                                                                                  {{ 'done'===statusOf(selectedAlarm)?ui.acked:ui.ackFull }}</a-button>
                                                                                                                                  <template v-if="canCreateMaintenanceOrder">
                                                                                                                                    <a-button class="aw-btn aw-btn-pri" :disabled="!!selectedAlarm.work_order_uuid" @click="CreateMaintenanceRepair(selectedAlarm)">
                                                                                                                                      <a-icon type="tool">
                                                                                                                                      </a-icon>
                                                                                                                                      {{ ui.createOrder }}</a-button>
                                                                                                                                    </template>
                                                                                                                                    <a-popconfirm :title="$t('alarm.current.AlarmMaskTips')" @confirm="ShieldAlarm(selectedAlarm,1)">
                                                                                                                                      <a-icon style="color: red" type="question-circle-o" slot="icon">
                                                                                                                                      </a-icon>
                                                                                                                                      <a-button class="aw-btn">
                                                                                                                                        <a-icon type="eye-invisible">
                                                                                                                                        </a-icon>
                                                                                                                                        {{ ui.shield }}</a-button>
                                                                                                                                      </a-popconfirm>
                                                                                                                                    </div>
                                                                                                                                  </div>
                                                                                                                                </template>
                                                                                                                              </a-drawer>
                                                                                                                            </div>
</template>

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import moment from "moment";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = moment;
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
          callback: function (fieldValueSecondary) {
            return componentInstance.$t(fieldValueSecondary);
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
      return (this.$store.getters["account/roles"] || []).some(function (entryItem) {
        return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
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
      return this.dataSource.forEach(function (entryItemSecondary) {
        var numericValue = Number(entryItemSecondary.AlarmLevel);
        numericValue in resultRecord && resultRecord[numericValue]++;
      }), resultRecord;
    },
    filteredAlarms: function () {
      var componentInstanceSecondary = this,
        normalizedText = (this.keyword || "").trim().toLowerCase();
      return this.dataSource.filter(function (entryItemTertiary) {
        var levelGroupValue = componentInstanceSecondary.levelGroup(entryItemTertiary.AlarmLevel),
          statusOfValue = componentInstanceSecondary.statusOf(entryItemTertiary);
        if (componentInstanceSecondary.levelFilter && levelGroupValue !== String(componentInstanceSecondary.levelFilter)) return false;
        if (componentInstanceSecondary.statusFilter && statusOfValue !== String(componentInstanceSecondary.statusFilter)) return false;
        if (normalizedText && ((entryItemTertiary.DeviceName || "") + " " + componentInstanceSecondary.alarmText(entryItemTertiary) + " " + componentInstanceSecondary.currentValue(entryItemTertiary)).toLowerCase().indexOf(normalizedText) < 0) return false;
        return true;
      });
    },
    pagedAlarms: function () {
      var computedValueSecondary = (this.page - 1) * this.pageSize;
      return this.filteredAlarms.slice(computedValueSecondary, computedValueSecondary + this.pageSize);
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
    var componentInstanceTertiary = this;
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    this.QueryAlarmList();
    this._tick = setInterval(function () {
      componentInstanceTertiary.nowTick = Date.now();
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
      var numericValueSecondary = Number(cellValue);
      return numericValueSecondary >= 3 ? "4" : numericValueSecondary === 2 ? "3" : numericValueSecondary === 1 ? "2" : "1";
    },
    levelInfo: function (rowValue) {
      var numericValueTertiary = Number(rowValue);
      return numericValueTertiary >= 4 ? {
        cls: "l4",
        text: this.$t("dataModel.alarm.Deadly")
      } : numericValueTertiary === 3 ? {
        cls: "l4",
        text: this.$t("dataModel.alarm.Urgency")
      } : numericValueTertiary === 2 ? {
        cls: "l3",
        text: this.$t("dataModel.alarm.Importance")
      } : numericValueTertiary === 1 ? {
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
    formatTime: function (fieldValueTertiary) {
      return fieldValueTertiary ? dateFormat.formatDateTimeValue(fieldValueTertiary, "hh:mm:ss") : "-";
    },
    durationOf: function (fieldValueQuaternary) {
      if (!fieldValueQuaternary) return "-";
      var resolvedValue = computedValue.a(fieldValueQuaternary);
      if (!resolvedValue.isValid()) return "-";
      var maxValue = Math.max(0, Math.floor((this.nowTick - resolvedValue.valueOf()) / 60000));
      if (maxValue < 1) return this.zh ? "刚刚" : "just now";
      if (maxValue < 60) return this.zh ? maxValue + " 分钟" : maxValue + " min";
      var floorValue = Math.floor(maxValue / 60),
        computedValueTertiary = maxValue % 60;
      return this.zh ? floorValue + " 小时" + (computedValueTertiary ? " " + computedValueTertiary + " 分钟" : "") : floorValue + " h" + (computedValueTertiary ? " " + computedValueTertiary + " m" : "");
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
      var resolvedValueSecondary = computedValue.a(clearTimeValue.ClearTime);
      return !!resolvedValueSecondary.isValid() && resolvedValueSecondary.year() > 2007;
    },
    statusOf: function (workOrderUuidValue) {
      return this.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
    },
    statusText: function (fieldValueQuinary) {
      var statusOfValueSecondary = this.statusOf(fieldValueQuinary);
      return "done" === statusOfValueSecondary ? this.ui.stRestored : "2" === statusOfValueSecondary ? this.ui.stProcessing : this.ui.stUnconfirmed;
    },
    rowKey: function (deviceUuidValue, fieldValueSenary) {
      return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + fieldValueSenary;
    },
    selectAlarm: function (fieldValueSeptenary, fieldValueOctonary) {
      this.selectedAlarm = fieldValueSeptenary;
      this.selectedKey = this.rowKey(fieldValueSeptenary, fieldValueOctonary);
      this.detailVisible = true;
    },
    clickStat: function (fieldValueNonary) {
      this.levelFilter = this.levelFilter === fieldValueNonary ? void 0 : fieldValueNonary;
      this.page = 1;
    },
    onPageChange: function (fieldValueDenary) {
      this.page = fieldValueDenary;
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
    quickClear: function (fieldValueAuxiliary, event) {
      event.stopPropagation();
      this.ClearAlarm(fieldValueAuxiliary);
    },
    ClearAlarm: function (deviceUuidValueSecondary) {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.dataSource = [];
      var entityRecord = {
        type: 1,
        update: {
          duid: deviceUuidValueSecondary.DeviceUuid,
          uuid: deviceUuidValueSecondary.DataUuid
        }
      };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecord).then(function (response) {
        response.data.code == 0 ? (componentInstanceQuaternary.QueryAlarmList(), componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("alarm.current.ClearSuccess"), 3)) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("alarm.current.ClearFailed"), 3);
        componentInstanceQuaternary.messageShowLoad = false;
      }).catch(function () {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    ShieldAlarm: function (deviceUuidValueTertiary, fieldValueAlternate) {
      var componentInstanceQuinary = this,
        entityRecordSecondary = {
          type: 2,
          update: {
            duid: deviceUuidValueTertiary.DeviceUuid,
            uuid: deviceUuidValueTertiary.DataUuid,
            AlarmShield: fieldValueAlternate
          }
        };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecordSecondary).then(function (responseSecondary) {
        responseSecondary.data.code == 0 ? (componentInstanceQuinary.QueryAlarmList(), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("alarm.current.ShieldSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("alarm.current.ShieldFailed"), 3);
        componentInstanceQuinary.messageShowLoad = false;
      }).catch(function () {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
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
    handleSearch: function (fieldValueBackup) {
      var componentInstanceSenary = this;
      this.valueData = fieldValueBackup;
      fieldValueBackup ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (entryItemQuaternary) {
        entryItemQuaternary.name.indexOf(fieldValueBackup) >= 0 && componentInstanceSenary.frontDataZ.push(entryItemQuaternary);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValueQuaternary = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValueQuaternary === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValueQuaternary < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValueQuinary = this.treePageSize * (scrollPageValue || 1),
            itemListSecondary = [],
            textValue = "";
          textValue = this.dataZ.length > computedValueQuinary ? computedValueQuinary : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (entryItemQuinary, itemIndex) {
            itemIndex < textValue && itemListSecondary.push(entryItemQuinary);
          }) : this.dataZ.forEach(function (entryItemSenary, itemIndexSecondary) {
            itemIndexSecondary < textValue && itemListSecondary.push(entryItemSenary);
          });
          this.frontDataZ = itemListSecondary;
        }
      }
    },
    handleExport: function () {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceSeptenary.isLoadExecl = true, componentInstanceSeptenary.loadExecl = componentInstanceSeptenary.$message.loading(componentInstanceSeptenary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceSeptenary.dataSource, componentInstanceSeptenary.json_fields, componentInstanceSeptenary.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstanceSeptenary.$message.destroy(componentInstanceSeptenary.loadExecl), componentInstanceSeptenary.isLoadExecl = false, prevValue.finish(5);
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
    SelectTreeDevice: function (fieldValueCached, fieldValueCandidate, fieldValueCaptured) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var componentInstanceOctonary = this;
      this.AlarmDataTree = [];
      componentInstanceOctonary.dataZ = [];
      componentInstanceOctonary.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseTertiary) {
        if (responseTertiary.data.code == 0) {
          for (var numericValueQuaternary = 0; numericValueQuaternary < responseTertiary.data.list.length; numericValueQuaternary++) if (void 0 !== responseTertiary.data.list[numericValueQuaternary].DataList && null != responseTertiary.data.list[numericValueQuaternary].DataList) {
            for (var numericValueQuinary = 0; numericValueQuinary < responseTertiary.data.list[numericValueQuaternary].DataList.length; numericValueQuinary++) {
              componentInstanceOctonary.dataZ.push(responseTertiary.data.list[numericValueQuaternary].DataList[numericValueQuinary]);
              componentInstanceOctonary.AlarmDataTree.push(responseTertiary.data.list[numericValueQuaternary].DataList[numericValueQuinary]);
            }
          }
          componentInstanceOctonary.frontDataZ = componentInstanceOctonary.dataZ.slice(0, 100);
        }
      });
    },
    getMonitorTree: function () {
      var componentInstanceNonary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (responseQuaternary) {
        responseQuaternary.data.code == 0 && (componentInstanceNonary.deviceTreeData = responseQuaternary.data.list);
      });
    },
    QueryAlarmList: function () {
      var componentInstanceDenary = this,
        deviceListRecord = {
          deviceList: this.SelectDevice,
          dataList: this.SelectAlarmData
        };
      this.messageShowLoad = true;
      alarmApi.getCurrentAlarmList(deviceListRecord).then(function (responseQuinary) {
        responseQuinary.data.code == 0 && (componentInstanceDenary.dataSource = responseQuinary.data.list || [], componentInstanceDenary.dataSource.length && !componentInstanceDenary.selectedAlarm && (componentInstanceDenary.selectedAlarm = componentInstanceDenary.dataSource[0], componentInstanceDenary.selectedKey = componentInstanceDenary.rowKey(componentInstanceDenary.dataSource[0], 0)), componentInstanceDenary.dataSource.length || (componentInstanceDenary.selectedAlarm = null));
        componentInstanceDenary.messageShowLoad = false;
      }).catch(function () {
        componentInstanceDenary.messageShowLoad = false;
        componentInstanceDenary.$message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-15063817.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-ad09d550 0.4s linear infinite;
  animation: nprogress-spinner-ad09d550 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-ad09d550 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-ad09d550 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.alarm-workbench {
  --aw-primary: #13c2c2;
  --aw-bg: #f0f2f5;
  --aw-panel: #fff;
  --aw-panel2: #fafbfd;
  --aw-line: #e8ecf2;
  --aw-line2: #eef1f6;
  --aw-t1: #1d2739;
  --aw-t2: #61708a;
  --aw-t3: #9aa7bb;
  --aw-ok: #16a34a;
  --aw-warn: #f59e0b;
  --aw-danger: #ef4444;
}
.aw-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: end;
  -ms-flex-align: end;
  align-items: flex-end;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin-bottom: 16px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 12px;
}
.aw-title {
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -0.3px;
  gap: 9px;
  margin: 0;
  color: var(--aw-t1);
}
.aw-title,
.aw-live {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.aw-live {
  gap: 5px;
  font-size: 11px;
  font-weight: 650;
  color: var(--aw-ok);
  background: rgba(22, 163, 74, 0.1);
  padding: 4px 9px;
  border-radius: 20px;
}
.aw-live i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--aw-ok);
  -webkit-animation: awPulse-ad09d550 1.8s infinite;
  animation: awPulse-ad09d550 1.8s infinite;
}
@-webkit-keyframes awPulse-ad09d550 {
  50% {
    opacity: 0.35;
  }
}
@keyframes awPulse-ad09d550 {
  50% {
    opacity: 0.35;
  }
}
.aw-head-r {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  color: var(--aw-t2);
  font-size: 12px;
}
.aw-updated {
  white-space: nowrap;
}
.aw-btn {
  border-radius: 7px;
  font-size: 12px;
}
.aw-btn-pri {
  background: var(--aw-primary);
  border-color: var(--aw-primary);
  color: #fff;
}
.aw-btn-pri:hover {
  -webkit-filter: brightness(1.08);
  filter: brightness(1.08);
  color: #fff;
}
.aw-btn-ok {
  background: var(--aw-ok);
  border-color: var(--aw-ok);
  color: #fff !important;
}
.aw-btn-ok:hover {
  -webkit-filter: brightness(1.08);
  filter: brightness(1.08);
  color: #fff !important;
}
.aw-btn-ok.ant-btn-disabled,
.aw-btn-ok.aw-btn-done {
  background: var(--aw-ok) !important;
  border-color: var(--aw-ok) !important;
  color: #fff !important;
  opacity: 0.6;
  cursor: not-allowed;
}
.aw-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 15px;
}
.aw-st {
  background: var(--aw-panel);
  border: 1px solid var(--aw-line);
  border-radius: 10px;
  padding: 14px 16px;
  -webkit-box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  -webkit-transition: 0.18s;
  transition: 0.18s;
}
.aw-st .on,
.aw-st:hover {
  border-color: var(--aw-primary);
  -webkit-transform: translateY(-2px);
  transform: translateY(-2px);
}
.aw-st.on:after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--aw-primary);
}
.aw-st-h {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.aw-st-h,
.aw-st-l {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.aw-st-l {
  font-size: 12px;
  color: var(--aw-t2);
  font-weight: 600;
  gap: 7px;
}
.aw-st-l i {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.aw-st-v {
  font-size: 27px;
  font-weight: 750;
  margin: 8px 0 4px;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;
  color: var(--aw-t1);
}
.aw-st-v small {
  font-weight: 500;
  margin-left: 6px;
}
.aw-st-v small,
.aw-st-f {
  font-size: 11px;
  color: var(--aw-t3);
}
.aw-st-f b {
  font-weight: 700;
}
.aw-filter {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  margin-bottom: 14px;
}
.aw-main {
  width: 100%;
}
.aw-card {
  background: var(--aw-panel);
  border: 1px solid var(--aw-line);
  border-radius: 10px;
  -webkit-box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  overflow: hidden;
}
.aw-ch {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 12px 15px;
  border-bottom: 1px solid var(--aw-line);
}
.aw-ch,
.aw-ch b {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.aw-ch b {
  font-size: 13.5px;
  font-weight: 700;
  gap: 8px;
  color: var(--aw-t1);
}
.aw-ch b span {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--aw-primary);
  background: #e6fffb;
  padding: 2px 7px;
  border-radius: 10px;
}
.aw-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.aw-table th {
  text-align: left;
  color: var(--aw-t3);
  font-size: 11px;
  font-weight: 600;
  padding: 10px 12px;
  background: var(--aw-panel2);
  border-bottom: 1px solid var(--aw-line);
  white-space: nowrap;
}
.aw-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--aw-line2);
  color: var(--aw-t2);
  white-space: nowrap;
}
.aw-table tbody tr {
  cursor: pointer;
  -webkit-transition: 0.13s;
  transition: 0.13s;
}
.aw-table tbody tr:hover {
  background: var(--aw-panel2);
}
.aw-table tbody tr.sel {
  background: #e6fffb;
}
.aw-table tbody tr.sel td:first-child {
  -webkit-box-shadow: inset 3px 0 0 var(--aw-primary);
  box-shadow: inset 3px 0 0 var(--aw-primary);
}
.aw-lv {
  font-size: 10.5px;
  font-weight: 750;
  padding: 3px 7px;
  border-radius: 5px;
  display: inline-block;
}
.aw-lv.l4 {
  background: rgba(239, 68, 68, 0.13);
  color: var(--aw-danger);
}
.aw-lv.l3 {
  background: rgba(245, 158, 11, 0.14);
  color: #d97706;
}
.aw-lv.l2 {
  background: #e6fffb;
  color: var(--aw-primary);
}
.aw-lv.l1 {
  background: rgba(107, 114, 128, 0.13);
  color: var(--aw-t2);
}
.aw-ct {
  color: var(--aw-t1);
  font-weight: 600;
  max-width: 260px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.aw-val {
  font-family: Consolas, monospace;
  color: var(--aw-danger);
  font-weight: 650;
}
.aw-stt {
  font-size: 11px;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 5px;
  color: var(--aw-t2);
}
.aw-stt i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--aw-warn);
}
.aw-stt.done {
  color: var(--aw-ok);
}
.aw-stt.done i {
  background: var(--aw-ok);
}
.aw-empty-row {
  text-align: center;
  color: var(--aw-t3);
  padding: 28px 12px !important;
}
.aw-pager {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 10px 15px;
  font-size: 11.5px;
  color: var(--aw-t3);
}
.aw-det-h {
  position: relative;
  padding: 15px 16px;
  border-bottom: 1px solid var(--aw-line);
}
.aw-det-close {
  position: absolute;
  right: 14px;
  top: 14px;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 8px;
  background: #f2f5f9;
  color: var(--aw-t2);
  display: grid;
  place-items: center;
  font-size: 14px;
  cursor: pointer;
  -webkit-transition: background 0.15s, color 0.15s;
  transition: background 0.15s, color 0.15s;
  outline: none;
}
.aw-det-close .anticon {
  font-size: 13px;
}
.aw-det-close:hover {
  background: #e6fffb;
  color: var(--aw-primary);
}
.aw-det-t {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding-right: 38px;
}
.aw-det-t h3 {
  font-size: 15px;
  font-weight: 750;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 180px;
  line-height: 1.4;
  margin: 0;
  color: var(--aw-t1);
}
.aw-tag-s {
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 5px;
  background: rgba(245, 158, 11, 0.13);
  color: #d97706;
  font-weight: 700;
}
.aw-det-sub {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 14px;
  font-size: 11.5px;
  color: var(--aw-t3);
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.aw-det-body {
  padding: 15px 16px;
}
.aw-sec {
  margin-bottom: 17px;
}
.aw-sec-t {
  font-size: 11px;
  color: var(--aw-t3);
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
}
.aw-sec-t em {
  font-style: normal;
  font-weight: 400;
  font-size: 10px;
  color: #c0c8d4;
}
.aw-sec-t:before {
  content: "";
  width: 3px;
  height: 11px;
  background: var(--aw-primary);
  border-radius: 2px;
}
.aw-dev {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 11px;
  border: 1px solid var(--aw-line);
  border-radius: 8px;
  padding: 10px 11px;
  background: var(--aw-panel2);
}
.aw-dev-ic {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: rgba(19, 194, 194, 0.1);
  color: var(--aw-primary);
  display: grid;
  place-items: center;
  -webkit-box-flex: 0;
  -ms-flex: none;
  flex: none;
}
.aw-dev-txt {
  min-width: 0;
}
.aw-dev-n {
  font-size: 12.5px;
  font-weight: 700;
  margin-bottom: 3px;
  color: var(--aw-t1);
}
.aw-dev-m,
.aw-dev-st {
  font-size: 11px;
  color: var(--aw-t3);
}
.aw-dev-st {
  margin-left: auto;
  text-align: right;
}
.aw-dev-st b {
  display: block;
  color: var(--aw-ok);
  font-size: 12px;
  margin-bottom: 2px;
}
.aw-kv {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px 12px;
}
.aw-kv div {
  font-size: 11.5px;
}
.aw-kv span {
  color: var(--aw-t3);
  display: block;
  margin-bottom: 3px;
}
.aw-kv b {
  font-weight: 650;
  color: var(--aw-t1);
  font-variant-numeric: tabular-nums;
}
.aw-kv b.red {
  color: var(--aw-danger);
}
.aw-chart {
  height: 118px;
  border: 1px solid var(--aw-line);
  border-radius: 8px;
  background: var(--aw-panel2);
  padding: 8px 9px;
}
.aw-chart svg {
  width: 100%;
  height: 100%;
}
.aw-tl {
  position: relative;
  padding-left: 20px;
}
.aw-tl:before {
  content: "";
  position: absolute;
  left: 5px;
  top: 7px;
  bottom: 10px;
  width: 1px;
  background: var(--aw-line);
}
.aw-ti {
  position: relative;
  margin-bottom: 14px;
}
.aw-ti:last-child {
  margin-bottom: 0;
}
.aw-ti:before {
  content: "";
  position: absolute;
  left: -19px;
  top: 3px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--aw-panel);
  border: 2px solid var(--aw-t3);
}
.aw-ti.act:before {
  background: var(--aw-primary);
  border-color: var(--aw-primary);
  -webkit-box-shadow: 0 0 0 3px #e6fffb;
  box-shadow: 0 0 0 3px #e6fffb;
}
.aw-ti.warn:before {
  border-color: var(--aw-danger);
}
.aw-ti b {
  font-size: 11.5px;
  font-weight: 650;
  display: block;
  margin-bottom: 3px;
  color: var(--aw-t1);
}
.aw-ti span {
  font-size: 11px;
  color: var(--aw-t3);
}
.aw-det-foot {
  border-top: 1px solid var(--aw-line);
  padding: 12px 16px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
}
.aw-det-foot .aw-btn {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 11.5px;
}
.aw-detail-pop {
  --aw-primary: #13c2c2;
  --aw-panel: #fff;
  --aw-panel2: #fafbfd;
  --aw-line: #e8ecf2;
  --aw-line2: #eef1f6;
  --aw-t1: #1d2739;
  --aw-t2: #61708a;
  --aw-t3: #9aa7bb;
  --aw-ok: #16a34a;
  --aw-warn: #f59e0b;
  --aw-danger: #ef4444;
  min-height: 100%;
  background: #fff;
}
.aw-detail-pop .aw-det-foot {
  position: sticky;
  bottom: 0;
  background: #fff;
  z-index: 2;
}
@media (max-width: 1200px) {
  .aw-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
