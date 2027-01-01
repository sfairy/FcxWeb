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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import moment from "moment";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
const computedValue: any = moment;
export default defineLooseComponent({
  name: "CurrentAlarm",
  components: {},
  data: function(this: any) {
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
          callback: function(this: any, fieldValueSecondary?: any) {
            return componentInstance.$t(fieldValueSecondary);
          }
        },
        "设备": "DeviceName",
        "告警显示": {
          field: "AlarmMessage",
          callback: function(this: any, itemValue?: any) {
            return componentInstance.$t(itemValue);
          }
        },
        "告警时间": {
          field: "HappenTime",
          callback: function(this: any, fieldValue?: any) {
            return dateFormat.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        "告警等级": {
          field: "alarmLevel",
          callback: function(this: any, entryValue?: any) {
            return componentInstance.levelText(entryValue);
          }
        }
      },
      json_fields_en: {
        AlarmName: {
          field: "AlarmName",
          callback: function(this: any, dataValue?: any) {
            return componentInstance.$t(dataValue);
          }
        },
        DeviceName: "DeviceName",
        AlarmMessage: {
          field: "AlarmMessage",
          callback: function(this: any, optionValue?: any) {
            return componentInstance.$t(optionValue);
          }
        },
        HappenTime: {
          field: "HappenTime",
          callback: function(this: any, inputValue?: any) {
            return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
          }
        },
        AlarmLevel: {
          field: "alarmLevel",
          callback: function(this: any, resultValue?: any) {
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
    canCreateMaintenanceOrder: function(this: any) {
      return (this.$store.getters["account/roles"] || []).some(function(this: any, entryItem?: any) {
        return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
      });
    },
    zh: function(this: any) {
      return "CN" === this.$i18n.locale;
    },
    ui: function(this: any) {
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
    statCards: function(this: any) {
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
    levelCounts: function(this: any) {
      var resultRecord: Record<string, any> = {
        0: 0,
        1: 0,
        2: 0,
        3: 0,
        4: 0
      };
      return this.dataSource.forEach(function(this: any, entryItemSecondary?: any) {
        var numericValue = Number(entryItemSecondary.AlarmLevel);
        numericValue in resultRecord && resultRecord[numericValue]++;
      }), resultRecord;
    },
    filteredAlarms: function(this: any) {
      var componentInstanceSecondary = this,
        normalizedText = (this.keyword || "").trim().toLowerCase();
      return this.dataSource.filter(function(this: any, entryItemTertiary?: any) {
        var levelGroupValue = componentInstanceSecondary.levelGroup(entryItemTertiary.AlarmLevel),
          statusOfValue = componentInstanceSecondary.statusOf(entryItemTertiary);
        if (componentInstanceSecondary.levelFilter && levelGroupValue !== String(componentInstanceSecondary.levelFilter)) return false;
        if (componentInstanceSecondary.statusFilter && statusOfValue !== String(componentInstanceSecondary.statusFilter)) return false;
        if (normalizedText && ((entryItemTertiary.DeviceName || "") + " " + componentInstanceSecondary.alarmText(entryItemTertiary) + " " + componentInstanceSecondary.currentValue(entryItemTertiary)).toLowerCase().indexOf(normalizedText) < 0) return false;
        return true;
      });
    },
    pagedAlarms: function(this: any) {
      var computedValueSecondary = (this.page - 1) * this.pageSize;
      return this.filteredAlarms.slice(computedValueSecondary, computedValueSecondary + this.pageSize);
    },
    rangeText: function(this: any) {
      var itemCount = this.filteredAlarms.length;
      if (!itemCount) return "0 - 0 / 0";
      var combinedText = (this.page - 1) * this.pageSize + 1,
        minValue = Math.min(this.page * this.pageSize, itemCount);
      return "".concat(combinedText, "-").concat(minValue, " / ").concat(itemCount);
    },
    updateTime: function(this: any) {
      return dateFormat.formatDateTimeValue(new Date(this.nowTick), "hh:mm:ss");
    }
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function(this: any) {
    var componentInstanceTertiary = this;
    this.getMonitorTree();
    this.GetDeviceModelDataList();
    "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    this.QueryAlarmList();
    this._tick = setInterval(function(this: any) {
      componentInstanceTertiary.nowTick = Date.now();
    }, 1000);
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  beforeDestroy: function(this: any) {
    this._tick && clearInterval(this._tick);
  },
  filters: {
    formatDate: function(this: any, selectedValue?: any) {
      return dateFormat.formatDateTimeValue(selectedValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {},
  watch: {
    $i18n: function(this: any) {
      "CN" == this.$i18n.locale ? this.json_fields = this.json_fields_cn : this.json_fields = this.json_fields_en;
      this.exportName = this.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    },
    filteredAlarms: function(this: any) {
      this.page > Math.max(1, Math.ceil(this.filteredAlarms.length / this.pageSize)) && (this.page = 1);
    }
  },
  methods: {
    levelGroup: function(this: any, cellValue?: any) {
      var numericValueSecondary = Number(cellValue);
      return numericValueSecondary >= 3 ? "4" : numericValueSecondary === 2 ? "3" : numericValueSecondary === 1 ? "2" : "1";
    },
    levelInfo: function(this: any, rowValue?: any) {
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
    levelText: function(this: any, payloadValue?: any) {
      return this.levelInfo(payloadValue).text;
    },
    tr: function(this: any, indexOfValue?: any) {
      if (!indexOfValue) return "";
      if ("string" == typeof indexOfValue && indexOfValue.indexOf(".") >= 0) {
        var $tValue = this.$t(indexOfValue);
        if ($tValue && $tValue !== indexOfValue) return $tValue;
      }
      return indexOfValue;
    },
    alarmText: function(this: any, alarmNameValue?: any) {
      return this.tr(alarmNameValue.AlarmName) || this.tr(alarmNameValue.AlarmMessage) || "-";
    },
    ruleText: function(this: any, dataNameValue?: any) {
      return this.tr(dataNameValue.DataName) || this.tr(dataNameValue.AlarmName) || "-";
    },
    currentValue: function(this: any, currentValueValue?: any) {
      return this.tr(currentValueValue.CurrentValue || currentValueValue.Value || currentValueValue.AlarmValue) || this.tr(currentValueValue.AlarmMessage) || "-";
    },
    formatTime: function(this: any, fieldValueTertiary?: any) {
      return fieldValueTertiary ? dateFormat.formatDateTimeValue(fieldValueTertiary, "hh:mm:ss") : "-";
    },
    durationOf: function(this: any, fieldValueQuaternary?: any) {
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
    timelineOf: function(this: any, happenTimeValue?: any) {
      if (!happenTimeValue) return [];
      var uiValue = this.ui,
        itemList: any[] = [];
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
    isCleared: function(this: any, clearTimeValue?: any) {
      if (!clearTimeValue || !clearTimeValue.ClearTime) return false;
      var resolvedValueSecondary = computedValue.a(clearTimeValue.ClearTime);
      return !!resolvedValueSecondary.isValid() && resolvedValueSecondary.year() > 2007;
    },
    statusOf: function(this: any, workOrderUuidValue?: any) {
      return this.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
    },
    statusText: function(this: any, fieldValueQuinary?: any) {
      var statusOfValueSecondary = this.statusOf(fieldValueQuinary);
      return "done" === statusOfValueSecondary ? this.ui.stRestored : "2" === statusOfValueSecondary ? this.ui.stProcessing : this.ui.stUnconfirmed;
    },
    rowKey: function(this: any, deviceUuidValue?: any, fieldValueSenary?: any) {
      return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + fieldValueSenary;
    },
    selectAlarm: function(this: any, fieldValueSeptenary?: any, fieldValueOctonary?: any) {
      this.selectedAlarm = fieldValueSeptenary;
      this.selectedKey = this.rowKey(fieldValueSeptenary, fieldValueOctonary);
      this.detailVisible = true;
    },
    clickStat: function(this: any, fieldValueNonary?: any) {
      this.levelFilter = this.levelFilter === fieldValueNonary ? void 0 : fieldValueNonary;
      this.page = 1;
    },
    onPageChange: function(this: any, fieldValueDenary?: any) {
      this.page = fieldValueDenary;
    },
    onFilterChange: function(this: any) {
      this.page = 1;
    },
    resetFilters: function(this: any) {
      this.SelectDevice = [];
      this.SelectAlarmData = [];
      this.levelFilter = void 0;
      this.statusFilter = void 0;
      this.keyword = "";
      this.page = 1;
      this.GetDeviceModelDataList();
      this.QueryAlarmList();
    },
    quickClear: function(this: any, fieldValueAuxiliary?: any, event?: any) {
      event.stopPropagation();
      this.ClearAlarm(fieldValueAuxiliary);
    },
    ClearAlarm: function(this: any, deviceUuidValueSecondary?: any) {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.dataSource = [];
      var entityRecord: Record<string, any> = {
        type: 1,
        update: {
          duid: deviceUuidValueSecondary.DeviceUuid,
          uuid: deviceUuidValueSecondary.DataUuid
        }
      };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecord).then(function(this: any, response?: any) {
        response.data.code == 0 ? (componentInstanceQuaternary.QueryAlarmList(), componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("alarm.current.ClearSuccess"), 3)) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("alarm.current.ClearFailed"), 3);
        componentInstanceQuaternary.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstanceQuaternary.messageShowLoad = false;
        componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
      });
    },
    ShieldAlarm: function(this: any, deviceUuidValueTertiary?: any, fieldValueAlternate?: any) {
      var componentInstanceQuinary = this,
        entityRecordSecondary: Record<string, any> = {
          type: 2,
          update: {
            duid: deviceUuidValueTertiary.DeviceUuid,
            uuid: deviceUuidValueTertiary.DataUuid,
            AlarmShield: fieldValueAlternate
          }
        };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecordSecondary).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 0 ? (componentInstanceQuinary.QueryAlarmList(), componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("alarm.current.ShieldSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("alarm.current.ShieldFailed"), 3);
        componentInstanceQuinary.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    },
    CreateMaintenanceRepair: function(this: any, iDValue?: any) {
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
    handleSearch: function(this: any, fieldValueBackup?: any) {
      var componentInstanceSenary = this;
      this.valueData = fieldValueBackup;
      fieldValueBackup ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function(this: any, entryItemQuaternary?: any) {
        entryItemQuaternary.name.indexOf(fieldValueBackup) >= 0 && componentInstanceSenary.frontDataZ.push(entryItemQuaternary);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function(this: any, eventInfo?: any) {
      var targetValue = eventInfo.target,
        computedValueQuaternary = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValueQuaternary === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValueQuaternary < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValueQuinary = this.treePageSize * (scrollPageValue || 1),
            itemListSecondary: any[] = [],
            textValue = "";
          textValue = this.dataZ.length > computedValueQuinary ? computedValueQuinary : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function(this: any, entryItemQuinary?: any, itemIndex?: any) {
            itemIndex < textValue && itemListSecondary.push(entryItemQuinary);
          }) : this.dataZ.forEach(function(this: any, entryItemSenary?: any, itemIndexSecondary?: any) {
            itemIndexSecondary < textValue && itemListSecondary.push(entryItemSenary);
          });
          this.frontDataZ = itemListSecondary;
        }
      }
    },
    handleExport: function(this: any) {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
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
    filterOption: function(this: any, toLowerCaseValue?: any, componentOptionsValue?: any) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    SelectTreeDevice: function(this: any, fieldValueCached?: any, fieldValueCandidate?: any, fieldValueCaptured?: any) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function(this: any) {
      var componentInstanceOctonary = this;
      this.AlarmDataTree = [];
      componentInstanceOctonary.dataZ = [];
      componentInstanceOctonary.frontDataZ = [];
      var selectDeviceRecord: Record<string, any> = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function(this: any, responseTertiary?: any) {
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
    getMonitorTree: function(this: any) {
      var componentInstanceNonary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 0 && (componentInstanceNonary.deviceTreeData = responseQuaternary.data.list);
      });
    },
    QueryAlarmList: function(this: any) {
      var componentInstanceDenary = this,
        deviceListRecord: Record<string, any> = {
          deviceList: this.SelectDevice,
          dataList: this.SelectAlarmData
        };
      this.messageShowLoad = true;
      alarmApi.getCurrentAlarmList(deviceListRecord).then(function(this: any, responseQuinary?: any) {
        responseQuinary.data.code == 0 && (componentInstanceDenary.dataSource = responseQuinary.data.list || [], componentInstanceDenary.dataSource.length && !componentInstanceDenary.selectedAlarm && (componentInstanceDenary.selectedAlarm = componentInstanceDenary.dataSource[0], componentInstanceDenary.selectedKey = componentInstanceDenary.rowKey(componentInstanceDenary.dataSource[0], 0)), componentInstanceDenary.dataSource.length || (componentInstanceDenary.selectedAlarm = null));
        componentInstanceDenary.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstanceDenary.messageShowLoad = false;
        componentInstanceDenary.$message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
      });
    }
  }
});
</script>
<style src="@/styles/views/ops/RealTimeAlarm.css"></style>
