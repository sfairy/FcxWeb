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
            <AppIcon name="reload">
            </AppIcon>
            {{ ui.refresh }}</a-button>
            <a-button class="aw-btn aw-btn-pri" :loading="isLoadExecl" @click="handleExport">
              <AppIcon name="export">
              </AppIcon>
              {{ ui.export }}</a-button>
            </div>
          </div>
          <div class="aw-stats">
            <template :key="item.lv" v-for="item in statCards">
              <div class="aw-st" :class="{on:levelFilter===item.lv}"  @click="clickStat(item.lv)">
                <div class="aw-st-h">
                  <span class="aw-st-l">
                    <i :style="{background:item.color}">
                    </i>
                    {{ item.label }}</span>
                    <AppIcon :style="{color:item.color}" :name="item.icon">
                    </AppIcon>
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
                <a-tree-select style="width: 190px" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'360px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="ui.deviceList" tree-default-expand-all="" v-model:value="SelectDevice" @change="onFilterChange">
                </a-tree-select>
                <a-select style="width: 190px" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" :placeholder="ui.dataList" v-model:value="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                  <template :key="index" v-for="(item, index) in frontDataZ">
                    <a-select-option :value="item.uuid" >
                      {{ $t(item.name) }}</a-select-option>
                    </template>
                  </a-select>
                  <a-select style="width: 120px" :placeholder="ui.allLevel" allowClear="" v-model:value="levelFilter">
                    <a-select-option value="4">
                      {{ ui.lvUrgency }}</a-select-option>
                      <a-select-option value="3">
                        {{ ui.lvImportant }}</a-select-option>
                        <a-select-option value="2">
                          {{ ui.lvMinor }}</a-select-option>
                          <a-select-option value="1">
                            {{ ui.lvTips }}</a-select-option>
                          </a-select>
                          <a-select style="width: 120px" :placeholder="ui.allStatus" allowClear="" v-model:value="statusFilter">
                            <a-select-option value="1">
                              {{ ui.stUnconfirmed }}</a-select-option>
                              <a-select-option value="2">
                                {{ ui.stProcessing }}</a-select-option>
                              </a-select>
                              <a-input style="width: 180px" :placeholder="ui.searchPh" allowClear="" v-model:value="keyword" @pressEnter="QueryAlarmList">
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
                                                            <template :key="rowKey(item,index)" v-for="(item, index) in pagedAlarms">
                                                              <tr :class="{sel:selectedAlarm&amp;&amp;rowKey(item,index)===selectedKey}"  @click="selectAlarm(item,index)">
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
                                                                                      <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                                                                      </AppIcon></template>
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
                                                                          <a-drawer class="aw-drawer" :open="detailVisible" :width="620" placement="right" :bodyStyle="{padding:0}" :closable="false" @close="(event) => { detailVisible=false; }">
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
                                                                                            <AppIcon name="close">
                                                                                            </AppIcon>
                                                                                          </button>
                                                                                        </div>
                                                                                        <div class="aw-det-body">
                                                                                          <div class="aw-sec">
                                                                                            <div class="aw-sec-t">
                                                                                              {{ ui.relatedDevice }}</div>
                                                                                              <div class="aw-dev">
                                                                                                <div class="aw-dev-ic">
                                                                                                  <AppIcon name="hdd">
                                                                                                  </AppIcon>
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
                                                                                                                                <template :key="index" v-for="(item, index) in timelineOf(selectedAlarm)">
                                                                                                                                  <div class="aw-ti" :class="item.cls" >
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
                                                                                                                                  <AppIcon name="check">
                                                                                                                                  </AppIcon>
                                                                                                                                  {{ 'done'===statusOf(selectedAlarm)?ui.acked:ui.ackFull }}</a-button>
                                                                                                                                  <template v-if="canCreateMaintenanceOrder">
                                                                                                                                    <a-button class="aw-btn aw-btn-pri" :disabled="!!selectedAlarm.work_order_uuid" @click="CreateMaintenanceRepair(selectedAlarm)">
                                                                                                                                      <AppIcon name="tool">
                                                                                                                                      </AppIcon>
                                                                                                                                      {{ ui.createOrder }}</a-button>
                                                                                                                                    </template>
                                                                                                                                    <a-popconfirm :title="$t('alarm.current.AlarmMaskTips')" @confirm="ShieldAlarm(selectedAlarm,1)">
                                                                                                                                      <template #icon><AppIcon style="color: red" name="question-circle-o" >
                                                                                                                                      </AppIcon></template>
                                                                                                                                      <a-button class="aw-btn">
                                                                                                                                        <AppIcon name="eye-invisible">
                                                                                                                                        </AppIcon>
                                                                                                                                        {{ ui.shield }}</a-button>
                                                                                                                                      </a-popconfirm>
                                                                                                                                    </div>
                                                                                                                                  </div>
                                                                                                                                </template>
                                                                                                                              </a-drawer>
                                                                                                                            </div>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createVuexCompatible as __createVuexCompatible } from "@/stores/vuex-compat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import moment from "moment";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "CurrentAlarm" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = moment;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createVuexCompatible();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const dataZ = __ref(undefined);
const valueData = __ref(undefined);
const treePageSize = __ref(undefined);
const scrollPage = __ref(undefined);
const frontDataZ = __ref(undefined);
const pagination = __ref(undefined);
const loadExecl = __ref(undefined);
const isLoadExecl = __ref(undefined);
const exportName = __ref(undefined);
const json_fields_cn = __ref(undefined);
const json_fields_en = __ref(undefined);
const json_fields = __ref(undefined);
const json_meta = __ref(undefined);
const SelectDevice = __ref(undefined);
const SelectAlarmData = __ref(undefined);
const deviceTreeData = __ref(undefined);
const AlarmDataTree = __ref(undefined);
const messageShowLoad = __ref(undefined);
const advanced = __ref(undefined);
const refIconLoading = __ref(undefined);
const dataSource = __ref(undefined);
const conditionExpress = __ref(undefined);
const selectedRows = __ref(undefined);
const levelFilter = __ref(undefined);
const statusFilter = __ref(undefined);
const keyword = __ref(undefined);
const page = __ref(undefined);
const pageSize = __ref(undefined);
const selectedAlarm = __ref(undefined);
const selectedKey = __ref(undefined);
const detailVisible = __ref(undefined);
const nowTick = __ref(undefined);
const canCreateMaintenanceOrder = __computed(function () {
  return (__vm.$store.getters["account/roles"] || []).some(function (entryItem?: DynamicValue) {
    return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
  });
});
const zh = __computed(function () {
  return "CN" === __getLocale();
});
const ui = __computed(function () {
  var zhValue = __vm.zh;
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
});
const statCards = __computed(function () {
  var levelCountsValue = __vm.levelCounts;
  return __vm.zh, [{
    lv: "4",
    label: __vm.ui.lvUrgency,
    count: levelCountsValue[4] + levelCountsValue[3],
    color: "#ef4444",
    icon: "alert",
    foot: "".concat(__vm.ui.urgentFoot, " · <b style=\"color:#ef4444\">").concat(levelCountsValue[4] + levelCountsValue[3], " ").concat(__vm.ui.unit, "</b>")
  }, {
    lv: "3",
    label: __vm.ui.lvImportant,
    count: levelCountsValue[2],
    color: "#f59e0b",
    icon: "alert",
    foot: "".concat(__vm.ui.importantFoot)
  }, {
    lv: "2",
    label: __vm.ui.lvMinor,
    count: levelCountsValue[1],
    color: "#13c2c2",
    icon: "info",
    foot: "".concat(__vm.ui.minorFoot)
  }, {
    lv: "1",
    label: __vm.ui.lvTips,
    count: levelCountsValue[0],
    color: "#9aa7bb",
    icon: "info",
    foot: "".concat(__vm.ui.tipsFoot)
  }];
});
const levelCounts = __computed(function () {
  var resultRecord: Record<string, DynamicValue> = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0
  };
  return __vm.dataSource.forEach(function (entryItemSecondary?: DynamicValue) {
    var numericValue = Number(entryItemSecondary.AlarmLevel);
    numericValue in resultRecord && resultRecord[numericValue]++;
  }), resultRecord;
});
const filteredAlarms = __computed(function () {
  var componentInstanceSecondary = __vm,
    normalizedText = (__vm.keyword || "").trim().toLowerCase();
  return __vm.dataSource.filter(function (entryItemTertiary?: DynamicValue) {
    var levelGroupValue = componentInstanceSecondary.levelGroup(entryItemTertiary.AlarmLevel),
      statusOfValue = componentInstanceSecondary.statusOf(entryItemTertiary);
    if (componentInstanceSecondary.levelFilter && levelGroupValue !== String(componentInstanceSecondary.levelFilter)) return false;
    if (componentInstanceSecondary.statusFilter && statusOfValue !== String(componentInstanceSecondary.statusFilter)) return false;
    if (normalizedText && ((entryItemTertiary.DeviceName || "") + " " + componentInstanceSecondary.alarmText(entryItemTertiary) + " " + componentInstanceSecondary.currentValue(entryItemTertiary)).toLowerCase().indexOf(normalizedText) < 0) return false;
    return true;
  });
});
const pagedAlarms = __computed(function () {
  var computedValueSecondary = (__vm.page - 1) * __vm.pageSize;
  return __vm.filteredAlarms.slice(computedValueSecondary, computedValueSecondary + __vm.pageSize);
});
const rangeText = __computed(function () {
  var itemCount = __vm.filteredAlarms.length;
  if (!itemCount) return "0 - 0 / 0";
  var combinedText = (__vm.page - 1) * __vm.pageSize + 1,
    minValue = Math.min(__vm.page * __vm.pageSize, itemCount);
  return "".concat(combinedText, "-").concat(minValue, " / ").concat(itemCount);
});
const updateTime = __computed(function () {
  return dateFormat.formatDateTimeValue(new Date(__vm.nowTick), "hh:mm:ss");
});
function levelGroup(cellValue) {
  var numericValueSecondary = Number(cellValue);
  return numericValueSecondary >= 3 ? "4" : numericValueSecondary === 2 ? "3" : numericValueSecondary === 1 ? "2" : "1";
}
function levelInfo(rowValue) {
  var numericValueTertiary = Number(rowValue);
  return numericValueTertiary >= 4 ? {
    cls: "l4",
    text: __vm.$t("dataModel.alarm.Deadly")
  } : numericValueTertiary === 3 ? {
    cls: "l4",
    text: __vm.$t("dataModel.alarm.Urgency")
  } : numericValueTertiary === 2 ? {
    cls: "l3",
    text: __vm.$t("dataModel.alarm.Importance")
  } : numericValueTertiary === 1 ? {
    cls: "l2",
    text: __vm.$t("dataModel.alarm.Minor")
  } : {
    cls: "l1",
    text: __vm.$t("dataModel.alarm.Tips")
  };
}
function levelText(payloadValue) {
  return __vm.levelInfo(payloadValue).text;
}
function tr(indexOfValue) {
  if (!indexOfValue) return "";
  if ("string" == typeof indexOfValue && indexOfValue.indexOf(".") >= 0) {
    var $tValue = __vm.$t(indexOfValue);
    if ($tValue && $tValue !== indexOfValue) return $tValue;
  }
  return indexOfValue;
}
function alarmText(alarmNameValue) {
  return __vm.tr(alarmNameValue.AlarmName) || __vm.tr(alarmNameValue.AlarmMessage) || "-";
}
function ruleText(dataNameValue) {
  return __vm.tr(dataNameValue.DataName) || __vm.tr(dataNameValue.AlarmName) || "-";
}
function currentValue(currentValueValue) {
  return __vm.tr(currentValueValue.CurrentValue || currentValueValue.Value || currentValueValue.AlarmValue) || __vm.tr(currentValueValue.AlarmMessage) || "-";
}
function formatTime(fieldValueTertiary) {
  return fieldValueTertiary ? dateFormat.formatDateTimeValue(fieldValueTertiary, "hh:mm:ss") : "-";
}
function durationOf(fieldValueQuaternary) {
  if (!fieldValueQuaternary) return "-";
  var resolvedValue = computedValue(fieldValueQuaternary);
  if (!resolvedValue.isValid()) return "-";
  var maxValue = Math.max(0, Math.floor((__vm.nowTick - resolvedValue.valueOf()) / 60000));
  if (maxValue < 1) return __vm.zh ? "刚刚" : "just now";
  if (maxValue < 60) return __vm.zh ? maxValue + " 分钟" : maxValue + " min";
  var floorValue = Math.floor(maxValue / 60),
    computedValueTertiary = maxValue % 60;
  return __vm.zh ? floorValue + " 小时" + (computedValueTertiary ? " " + computedValueTertiary + " 分钟" : "") : floorValue + " h" + (computedValueTertiary ? " " + computedValueTertiary + " m" : "");
}
function timelineOf(happenTimeValue) {
  if (!happenTimeValue) return [];
  var uiValue = __vm.ui,
    itemList: DynamicValue[] = [];
  return itemList.push({
    cls: "warn",
    title: uiValue.tlTrigger,
    desc: __vm.formatTime(happenTimeValue.HappenTime) + " · " + __vm.alarmText(happenTimeValue)
  }), happenTimeValue.work_order_uuid ? itemList.push({
    cls: "",
    title: uiValue.tlOrder,
    desc: uiValue.tlOrderNo + String(happenTimeValue.work_order_uuid).slice(-8)
  }) : itemList.push({
    cls: "",
    title: uiValue.tlNoOrder,
    desc: uiValue.tlNoOrderDesc
  }), __vm.isCleared(happenTimeValue) ? itemList.push({
    cls: "act",
    title: uiValue.tlRecovered,
    desc: __vm.formatTime(happenTimeValue.ClearTime)
  }) : itemList.push({
    cls: "act",
    title: uiValue.tlWaiting,
    desc: uiValue.tlCurrent + __vm.durationOf(happenTimeValue.HappenTime)
  }), itemList;
}
function isCleared(clearTimeValue) {
  if (!clearTimeValue || !clearTimeValue.ClearTime) return false;
  var resolvedValueSecondary = computedValue(clearTimeValue.ClearTime);
  return !!resolvedValueSecondary.isValid() && resolvedValueSecondary.year() > 2007;
}
function statusOf(workOrderUuidValue) {
  return __vm.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
}
function statusText(fieldValueQuinary) {
  var statusOfValueSecondary = __vm.statusOf(fieldValueQuinary);
  return "done" === statusOfValueSecondary ? __vm.ui.stRestored : "2" === statusOfValueSecondary ? __vm.ui.stProcessing : __vm.ui.stUnconfirmed;
}
function rowKey(deviceUuidValue, fieldValueSenary) {
  return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + fieldValueSenary;
}
function selectAlarm(fieldValueSeptenary, fieldValueOctonary) {
  __vm.selectedAlarm = fieldValueSeptenary;
  __vm.selectedKey = __vm.rowKey(fieldValueSeptenary, fieldValueOctonary);
  __vm.detailVisible = true;
}
function clickStat(fieldValueNonary) {
  __vm.levelFilter = __vm.levelFilter === fieldValueNonary ? void 0 : fieldValueNonary;
  __vm.page = 1;
}
function onPageChange(fieldValueDenary) {
  __vm.page = fieldValueDenary;
}
function onFilterChange() {
  __vm.page = 1;
}
function resetFilters() {
  __vm.SelectDevice = [];
  __vm.SelectAlarmData = [];
  __vm.levelFilter = void 0;
  __vm.statusFilter = void 0;
  __vm.keyword = "";
  __vm.page = 1;
  __vm.GetDeviceModelDataList();
  __vm.QueryAlarmList();
}
function quickClear(fieldValueAuxiliary, event) {
  event.stopPropagation();
  __vm.ClearAlarm(fieldValueAuxiliary);
}
function ClearAlarm(deviceUuidValueSecondary) {
  var componentInstanceQuaternary = __vm;
  componentInstanceQuaternary.dataSource = [];
  var entityRecord: Record<string, DynamicValue> = {
    type: 1,
    update: {
      duid: deviceUuidValueSecondary.DeviceUuid,
      uuid: deviceUuidValueSecondary.DataUuid
    }
  };
  __vm.messageShowLoad = true;
  alarmApi.alarmOpt(entityRecord).then(function (response?: DynamicValue) {
    response.data.code == 0 ? (componentInstanceQuaternary.QueryAlarmList(), __message.success(componentInstanceQuaternary.$t("alarm.current.ClearSuccess"), 3)) : __message.error(componentInstanceQuaternary.$t("alarm.current.ClearFailed"), 3);
    componentInstanceQuaternary.messageShowLoad = false;
  }).catch(function () {
    componentInstanceQuaternary.messageShowLoad = false;
    __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
  });
}
function ShieldAlarm(deviceUuidValueTertiary, fieldValueAlternate) {
  var componentInstanceQuinary = __vm,
    entityRecordSecondary: Record<string, DynamicValue> = {
      type: 2,
      update: {
        duid: deviceUuidValueTertiary.DeviceUuid,
        uuid: deviceUuidValueTertiary.DataUuid,
        AlarmShield: fieldValueAlternate
      }
    };
  __vm.messageShowLoad = true;
  alarmApi.alarmOpt(entityRecordSecondary).then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 0 ? (componentInstanceQuinary.QueryAlarmList(), __message.success(componentInstanceQuinary.$t("alarm.current.ShieldSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("alarm.current.ShieldFailed"), 3);
    componentInstanceQuinary.messageShowLoad = false;
  }).catch(function () {
    componentInstanceQuinary.messageShowLoad = false;
    __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
  });
}
function CreateMaintenanceRepair(iDValue) {
  __vm.$router.push({
    path: "/Maintenance/MaintenanceRepair",
    query: {
      alarm_id: String(iDValue.ID || ""),
      device_uuid: iDValue.DeviceUuid || "",
      device_name: iDValue.DeviceName || "",
      alarm_prefill: "1"
    }
  });
}
function handleSearch(fieldValueBackup) {
  var componentInstanceSenary = __vm;
  __vm.valueData = fieldValueBackup;
  fieldValueBackup ? (__vm.frontDataZ = [], __vm.scrollPage = 1, __vm.dataZ.forEach(function (entryItemQuaternary?: DynamicValue) {
    entryItemQuaternary.name.indexOf(fieldValueBackup) >= 0 && componentInstanceSenary.frontDataZ.push(entryItemQuaternary);
  }), __vm.allDataZ = __vm.frontDataZ, __vm.frontDataZ = __vm.frontDataZ.slice(0, 100)) : __vm.GetDeviceModelDataList();
}
function handlePopupScroll(eventInfo) {
  var targetValue = eventInfo.target,
    computedValueQuaternary = targetValue.scrollHeight - targetValue.scrollTop,
    clientHeightValue = targetValue.clientHeight;
  if (computedValueQuaternary === 0 && clientHeightValue === 0) __vm.scrollPage = 1;else {
    if (computedValueQuaternary < clientHeightValue + 5) {
      __vm.scrollPage = __vm.scrollPage + 1;
      var scrollPageValue = __vm.scrollPage,
        computedValueQuinary = __vm.treePageSize * (scrollPageValue || 1),
        itemListSecondary: DynamicValue[] = [],
        textValue = "";
      textValue = __vm.dataZ.length > computedValueQuinary ? computedValueQuinary : __vm.dataZ.length;
      __vm.valueData ? __vm.allDataZ.forEach(function (entryItemQuinary?: DynamicValue, itemIndex?: DynamicValue) {
        itemIndex < textValue && itemListSecondary.push(entryItemQuinary);
      }) : __vm.dataZ.forEach(function (entryItemSenary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
        itemIndexSecondary < textValue && itemListSecondary.push(entryItemSenary);
      });
      __vm.frontDataZ = itemListSecondary;
    }
  }
}
function handleExport() {
  var componentInstanceSeptenary = __vm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstanceSeptenary.isLoadExecl = true, componentInstanceSeptenary.loadExecl = __message.loading(componentInstanceSeptenary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceSeptenary.dataSource, componentInstanceSeptenary.json_fields, componentInstanceSeptenary.exportName.replace(".xls", ""));
        case 5:
          return prevValue.prev = 5, __message.destroy(componentInstanceSeptenary.loadExecl), componentInstanceSeptenary.isLoadExecl = false, prevValue.finish(5);
        case 9:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[2,, 5, 9]]);
  }))();
}
function filterOption(toLowerCaseValue, componentOptionsValue) {
  return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
}
function SelectTreeDevice(fieldValueCached, fieldValueCandidate, fieldValueCaptured) {
  __vm.GetDeviceModelDataList();
}
function GetDeviceModelDataList() {
  var componentInstanceOctonary = __vm;
  __vm.AlarmDataTree = [];
  componentInstanceOctonary.dataZ = [];
  componentInstanceOctonary.frontDataZ = [];
  var selectDeviceRecord: Record<string, DynamicValue> = {
    SelectDevice: __vm.SelectDevice,
    getType: 1
  };
  monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseTertiary?: DynamicValue) {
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
}
function getMonitorTree() {
  var componentInstanceNonary = __vm;
  __vm.deviceTreeData = [];
  monitorApi.monitorTree().then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 0 && (componentInstanceNonary.deviceTreeData = responseQuaternary.data.list);
  });
}
function QueryAlarmList() {
  var componentInstanceDenary = __vm,
    deviceListRecord: Record<string, DynamicValue> = {
      deviceList: __vm.SelectDevice,
      dataList: __vm.SelectAlarmData
    };
  __vm.messageShowLoad = true;
  alarmApi.getCurrentAlarmList(deviceListRecord).then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 && (componentInstanceDenary.dataSource = responseQuinary.data.list || [], componentInstanceDenary.dataSource.length && !componentInstanceDenary.selectedAlarm && (componentInstanceDenary.selectedAlarm = componentInstanceDenary.dataSource[0], componentInstanceDenary.selectedKey = componentInstanceDenary.rowKey(componentInstanceDenary.dataSource[0], 0)), componentInstanceDenary.dataSource.length || (componentInstanceDenary.selectedAlarm = null));
    componentInstanceDenary.messageShowLoad = false;
  }).catch(function () {
    componentInstanceDenary.messageShowLoad = false;
    __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
  });
}
function formatDate(selectedValue) {
  return dateFormat.formatDateTimeValue(selectedValue, "yyyy-MM-dd hh:mm:ss");
}
const __state: Record<string, DynamicValue> = {
  get dataZ() {return dataZ.value;},
  set dataZ(v: DynamicValue) {dataZ.value = v;},
  get valueData() {return valueData.value;},
  set valueData(v: DynamicValue) {valueData.value = v;},
  get treePageSize() {return treePageSize.value;},
  set treePageSize(v: DynamicValue) {treePageSize.value = v;},
  get scrollPage() {return scrollPage.value;},
  set scrollPage(v: DynamicValue) {scrollPage.value = v;},
  get frontDataZ() {return frontDataZ.value;},
  set frontDataZ(v: DynamicValue) {frontDataZ.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get loadExecl() {return loadExecl.value;},
  set loadExecl(v: DynamicValue) {loadExecl.value = v;},
  get isLoadExecl() {return isLoadExecl.value;},
  set isLoadExecl(v: DynamicValue) {isLoadExecl.value = v;},
  get exportName() {return exportName.value;},
  set exportName(v: DynamicValue) {exportName.value = v;},
  get json_fields_cn() {return json_fields_cn.value;},
  set json_fields_cn(v: DynamicValue) {json_fields_cn.value = v;},
  get json_fields_en() {return json_fields_en.value;},
  set json_fields_en(v: DynamicValue) {json_fields_en.value = v;},
  get json_fields() {return json_fields.value;},
  set json_fields(v: DynamicValue) {json_fields.value = v;},
  get json_meta() {return json_meta.value;},
  set json_meta(v: DynamicValue) {json_meta.value = v;},
  get SelectDevice() {return SelectDevice.value;},
  set SelectDevice(v: DynamicValue) {SelectDevice.value = v;},
  get SelectAlarmData() {return SelectAlarmData.value;},
  set SelectAlarmData(v: DynamicValue) {SelectAlarmData.value = v;},
  get deviceTreeData() {return deviceTreeData.value;},
  set deviceTreeData(v: DynamicValue) {deviceTreeData.value = v;},
  get AlarmDataTree() {return AlarmDataTree.value;},
  set AlarmDataTree(v: DynamicValue) {AlarmDataTree.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get advanced() {return advanced.value;},
  set advanced(v: DynamicValue) {advanced.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get conditionExpress() {return conditionExpress.value;},
  set conditionExpress(v: DynamicValue) {conditionExpress.value = v;},
  get selectedRows() {return selectedRows.value;},
  set selectedRows(v: DynamicValue) {selectedRows.value = v;},
  get levelFilter() {return levelFilter.value;},
  set levelFilter(v: DynamicValue) {levelFilter.value = v;},
  get statusFilter() {return statusFilter.value;},
  set statusFilter(v: DynamicValue) {statusFilter.value = v;},
  get keyword() {return keyword.value;},
  set keyword(v: DynamicValue) {keyword.value = v;},
  get page() {return page.value;},
  set page(v: DynamicValue) {page.value = v;},
  get pageSize() {return pageSize.value;},
  set pageSize(v: DynamicValue) {pageSize.value = v;},
  get selectedAlarm() {return selectedAlarm.value;},
  set selectedAlarm(v: DynamicValue) {selectedAlarm.value = v;},
  get selectedKey() {return selectedKey.value;},
  set selectedKey(v: DynamicValue) {selectedKey.value = v;},
  get detailVisible() {return detailVisible.value;},
  set detailVisible(v: DynamicValue) {detailVisible.value = v;},
  get nowTick() {return nowTick.value;},
  set nowTick(v: DynamicValue) {nowTick.value = v;},
  get form() {return form;},
  get canCreateMaintenanceOrder() {return canCreateMaintenanceOrder.value;},
  get zh() {return zh.value;},
  get ui() {return ui.value;},
  get statCards() {return statCards.value;},
  get levelCounts() {return levelCounts.value;},
  get filteredAlarms() {return filteredAlarms.value;},
  get pagedAlarms() {return pagedAlarms.value;},
  get rangeText() {return rangeText.value;},
  get updateTime() {return updateTime.value;},
  levelGroup: levelGroup,
  levelInfo: levelInfo,
  levelText: levelText,
  tr: tr,
  alarmText: alarmText,
  ruleText: ruleText,
  currentValue: currentValue,
  formatTime: formatTime,
  durationOf: durationOf,
  timelineOf: timelineOf,
  isCleared: isCleared,
  statusOf: statusOf,
  statusText: statusText,
  rowKey: rowKey,
  selectAlarm: selectAlarm,
  clickStat: clickStat,
  onPageChange: onPageChange,
  onFilterChange: onFilterChange,
  resetFilters: resetFilters,
  quickClear: quickClear,
  ClearAlarm: ClearAlarm,
  ShieldAlarm: ShieldAlarm,
  CreateMaintenanceRepair: CreateMaintenanceRepair,
  handleSearch: handleSearch,
  handlePopupScroll: handlePopupScroll,
  handleExport: handleExport,
  filterOption: filterOption,
  SelectTreeDevice: SelectTreeDevice,
  GetDeviceModelDataList: GetDeviceModelDataList,
  getMonitorTree: getMonitorTree,
  QueryAlarmList: QueryAlarmList,
  formatDate: formatDate
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const __vm: DynamicValue = new Proxy(__state, {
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
dataZ.value = [];
valueData.value = "";
treePageSize.value = 100;
scrollPage.value = 1;
frontDataZ.value = [];
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
loadExecl.value = null;
isLoadExecl.value = false;
exportName.value = "";
json_fields_cn.value = {
  "名称": {
    field: "AlarmName",
    callback: function (fieldValueSecondary?: DynamicValue) {
      return componentInstance.$t(fieldValueSecondary);
    }
  },
  "设备": "DeviceName",
  "告警显示": {
    field: "AlarmMessage",
    callback: function (itemValue?: DynamicValue) {
      return componentInstance.$t(itemValue);
    }
  },
  "告警时间": {
    field: "HappenTime",
    callback: function (fieldValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  "告警等级": {
    field: "alarmLevel",
    callback: function (entryValue?: DynamicValue) {
      return componentInstance.levelText(entryValue);
    }
  }
};
json_fields_en.value = {
  AlarmName: {
    field: "AlarmName",
    callback: function (dataValue?: DynamicValue) {
      return componentInstance.$t(dataValue);
    }
  },
  DeviceName: "DeviceName",
  AlarmMessage: {
    field: "AlarmMessage",
    callback: function (optionValue?: DynamicValue) {
      return componentInstance.$t(optionValue);
    }
  },
  HappenTime: {
    field: "HappenTime",
    callback: function (inputValue?: DynamicValue) {
      return dateFormat.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  AlarmLevel: {
    field: "alarmLevel",
    callback: function (resultValue?: DynamicValue) {
      return componentInstance.levelText(resultValue);
    }
  }
};
json_fields.value = {};
json_meta.value = [[{
  " key ": " charset ",
  " value ": " utf- 8 "
}]];
SelectDevice.value = [];
SelectAlarmData.value = [];
deviceTreeData.value = [];
AlarmDataTree.value = [];
messageShowLoad.value = false;
advanced.value = true;
refIconLoading.value = false;
dataSource.value = [];
conditionExpress.value = "";
selectedRows.value = [];
levelFilter.value = void 0;
statusFilter.value = void 0;
keyword.value = "";
page.value = 1;
pageSize.value = 8;
selectedAlarm.value = null;
selectedKey.value = "";
detailVisible.value = false;
nowTick.value = Date.now();
__watch(() => __getPath(__vm, "$i18n"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  "CN" == __getLocale() ? __vm.json_fields = __vm.json_fields_cn : __vm.json_fields = __vm.json_fields_en;
  __vm.exportName = __vm.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
});
__watch(() => __vm["filteredAlarms"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  __vm.page > Math.max(1, Math.ceil(__vm.filteredAlarms.length / __vm.pageSize)) && (__vm.page = 1);
});
__onMounted(function () {
  var componentInstanceTertiary = __vm;
  __vm.getMonitorTree();
  __vm.GetDeviceModelDataList();
  "CN" == __getLocale() ? __vm.json_fields = __vm.json_fields_cn : __vm.json_fields = __vm.json_fields_en;
  __vm.exportName = __vm.$t("alarm.current.CurrentAlarmReport") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  __vm.QueryAlarmList();
  __vm._tick = setInterval(function () {
    componentInstanceTertiary.nowTick = Date.now();
  }, 1000);
});
__onActivated(function () {
  __vm._hasBeenActivated && __vm.getMonitorTree();
  __vm._hasBeenActivated = true;
});
__onBeforeUnmount(function () {
  __vm._tick && clearInterval(__vm._tick);
});
(() => {

})();
defineExpose(__vm);</script>
<style src="@/styles/views/ops/RealTimeAlarm.css"></style>
