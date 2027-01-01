/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/RealTimeAlarm.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import { dayjs } from "@/utils/date";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { getLocale as __getLocale } from "@/locales";
import * as dateUtils from "@/utils/date";

export function useOpsRealTimeAlarmLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_form: DynamicValue = __ref(null);
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const dataZ: DynamicValue = __ref<Value>(undefined);
  const valueData: DynamicValue = __ref<Value>(undefined);
  const treePageSize: DynamicValue = __ref<Value>(undefined);
  const scrollPage: DynamicValue = __ref<Value>(undefined);
  const frontDataZ: DynamicValue = __ref<Value>(undefined);
  const pagination: DynamicValue = __ref<Value>(undefined);
  const loadExecl: DynamicValue = __ref<Value>(undefined);
  const isLoadExecl: DynamicValue = __ref<Value>(undefined);
  const exportName: DynamicValue = __ref<Value>(undefined);
  const json_fields_cn: DynamicValue = __ref<Value>(undefined);
  const json_fields_en: DynamicValue = __ref<Value>(undefined);
  const json_fields: DynamicValue = __ref<Value>(undefined);
  const json_meta: DynamicValue = __ref<Value>(undefined);
  const SelectDevice: DynamicValue = __ref<Value>(undefined);
  const SelectAlarmData: DynamicValue = __ref<Value>(undefined);
  const deviceTreeData: DynamicValue = __ref<Value>(undefined);
  const AlarmDataTree: DynamicValue = __ref<Value>(undefined);
  const messageShowLoad: DynamicValue = __ref<Value>(undefined);
  const advanced: DynamicValue = __ref<Value>(undefined);
  const refIconLoading: DynamicValue = __ref<Value>(undefined);
  const dataSource: DynamicValue = __ref<Value>(undefined);
  const conditionExpress: DynamicValue = __ref<Value>(undefined);
  const selectedRows: DynamicValue = __ref<Value>(undefined);
  const levelFilter: DynamicValue = __ref<Value>(undefined);
  const statusFilter: DynamicValue = __ref<Value>(undefined);
  const keyword: DynamicValue = __ref<Value>(undefined);
  const page: DynamicValue = __ref<Value>(undefined);
  const pageSize: DynamicValue = __ref<Value>(undefined);
  const selectedAlarm: DynamicValue = __ref<Value>(undefined);
  const selectedKey: DynamicValue = __ref<Value>(undefined);
  const detailVisible: DynamicValue = __ref<Value>(undefined);
  const nowTick: DynamicValue = __ref<Value>(undefined);
  const canCreateMaintenanceOrder: DynamicValue = __computed(function () {
    return (__state.$store.getters["account/roles"] || []).some(function (entryItem?: Value) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const zh: DynamicValue = __computed(function () {
    return "CN" === __getLocale();
  });
  const ui: DynamicValue = __computed(function () {
    var zhValue: DynamicValue = __state.zh;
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
  const statCards: DynamicValue = __computed(function () {
    var levelCountsValue: DynamicValue = __state.levelCounts;
    return __state.zh, [{
      lv: "4",
      label: __state.ui.lvUrgency,
      count: levelCountsValue[4] + levelCountsValue[3],
      color: "#ef4444",
      icon: "alert",
      foot: "".concat(__state.ui.urgentFoot, " · <b style=\"color:#ef4444\">").concat(levelCountsValue[4] + levelCountsValue[3], " ").concat(__state.ui.unit, "</b>")
    }, {
      lv: "3",
      label: __state.ui.lvImportant,
      count: levelCountsValue[2],
      color: "#f59e0b",
      icon: "alert",
      foot: "".concat(__state.ui.importantFoot)
    }, {
      lv: "2",
      label: __state.ui.lvMinor,
      count: levelCountsValue[1],
      color: "#13c2c2",
      icon: "info",
      foot: "".concat(__state.ui.minorFoot)
    }, {
      lv: "1",
      label: __state.ui.lvTips,
      count: levelCountsValue[0],
      color: "#9aa7bb",
      icon: "info",
      foot: "".concat(__state.ui.tipsFoot)
    }];
  });
  const levelCounts: DynamicValue = __computed(function () {
    var resultRecord: Record<string, Value> = {
      0: 0,
      1: 0,
      2: 0,
      3: 0,
      4: 0
    };
    return __state.dataSource.forEach(function (entryItem?: DynamicValue) {
      var numericValue: DynamicValue = Number(entryItem.AlarmLevel);
      numericValue in resultRecord && resultRecord[numericValue]++;
    }), resultRecord;
  });
  const filteredAlarms: DynamicValue = __computed(function () {
    var componentInstance: DynamicValue = __state,
      normalizedText: DynamicValue = (__state.keyword || "").trim().toLowerCase();
    return __state.dataSource.filter(function (entryItem?: DynamicValue) {
      var levelGroupValue: DynamicValue = componentInstance.levelGroup(entryItem.AlarmLevel),
        statusOfValue: DynamicValue = componentInstance.statusOf(entryItem);
      if (componentInstance.levelFilter && levelGroupValue !== String(componentInstance.levelFilter)) return false;
      if (componentInstance.statusFilter && statusOfValue !== String(componentInstance.statusFilter)) return false;
      if (normalizedText && ((entryItem.DeviceName || "") + " " + componentInstance.alarmText(entryItem) + " " + componentInstance.fieldValueText(entryItem)).toLowerCase().indexOf(normalizedText) < 0) return false;
      return true;
    });
  });
  const pagedAlarms: DynamicValue = __computed(function () {
    var computedValue: DynamicValue = (__state.page - 1) * __state.pageSize;
    return __state.filteredAlarms.slice(computedValue, computedValue + __state.pageSize);
  });
  const rangeText: DynamicValue = __computed(function () {
    var itemCount: DynamicValue = __state.filteredAlarms.length;
    if (!itemCount) return "0 - 0 / 0";
    var combinedText: DynamicValue = (__state.page - 1) * __state.pageSize + 1,
      minValue: DynamicValue = Math.min(__state.page * __state.pageSize, itemCount);
    return "".concat(combinedText, "-").concat(minValue, " / ").concat(itemCount);
  });
  const updateTime: DynamicValue = __computed(function () {
    return dateUtils.formatDateTimeValue(new Date(__state.nowTick), "hh:mm:ss");
  });
  function levelGroup(cellValue: Value) {
    var numericValue: DynamicValue = Number(cellValue);
    return numericValue >= 3 ? "4" : numericValue === 2 ? "3" : numericValue === 1 ? "2" : "1";
  }
  function levelInfo(rowValue: Value) {
    var numericValue: DynamicValue = Number(rowValue);
    return numericValue >= 4 ? {
      cls: "l4",
      text: __state.$t("dataModel.alarm.Deadly")
    } : numericValue === 3 ? {
      cls: "l4",
      text: __state.$t("dataModel.alarm.Urgency")
    } : numericValue === 2 ? {
      cls: "l3",
      text: __state.$t("dataModel.alarm.Importance")
    } : numericValue === 1 ? {
      cls: "l2",
      text: __state.$t("dataModel.alarm.Minor")
    } : {
      cls: "l1",
      text: __state.$t("dataModel.alarm.Tips")
    };
  }
  function levelText(payloadValue: Value) {
    return __state.levelInfo(payloadValue).text;
  }
  function tr(indexOfValue: Value) {
    if (!indexOfValue) return "";
    if ("string" == typeof indexOfValue && indexOfValue.indexOf(".") >= 0) {
      var $tValue: DynamicValue = __state.$t(indexOfValue);
      if ($tValue && $tValue !== indexOfValue) return $tValue;
    }
    return indexOfValue;
  }
  function alarmText(alarmNameValue: Value) {
    return __state.tr(alarmNameValue.AlarmName) || __state.tr(alarmNameValue.AlarmMessage) || "-";
  }
  function ruleText(dataNameValue: Value) {
    return __state.tr(dataNameValue.DataName) || __state.tr(dataNameValue.AlarmName) || "-";
  }
  function fieldValue(fieldValueValue?: DynamicValue) {
    return __state.tr(fieldValueValue.CurrentValue || fieldValueValue.Value || fieldValueValue.AlarmValue) || __state.tr(fieldValueValue.AlarmMessage) || "-";
  }
  function formatTime(fieldValue?: DynamicValue) {
    return fieldValue ? dateUtils.formatDateTimeValue(fieldValue, "hh:mm:ss") : "-";
  }
  function durationOf(fieldValue?: DynamicValue) {
    if (!fieldValue) return "-";
    var resolvedValue: DynamicValue = computedValue(fieldValue);
    if (!resolvedValue.isValid()) return "-";
    var maxValue: DynamicValue = Math.max(0, Math.floor((__state.nowTick - resolvedValue.valueOf()) / 60000));
    if (maxValue < 1) return __state.zh ? "刚刚" : "just now";
    if (maxValue < 60) return __state.zh ? maxValue + " 分钟" : maxValue + " min";
    var floorValue: DynamicValue = Math.floor(maxValue / 60),
      computedValue: DynamicValue = maxValue % 60;
    return __state.zh ? floorValue + " 小时" + (computedValue ? " " + computedValue + " 分钟" : "") : floorValue + " h" + (computedValue ? " " + computedValue + " m" : "");
  }
  function timelineOf(happenTimeValue: Value) {
    if (!happenTimeValue) return [];
    var uiValue: DynamicValue = __state.ui,
      itemList: Value[] = [];
    return itemList.push({
      cls: "warn",
      title: uiValue.tlTrigger,
      desc: __state.formatTime(happenTimeValue.HappenTime) + " · " + __state.alarmText(happenTimeValue)
    }), happenTimeValue.work_order_uuid ? itemList.push({
      cls: "",
      title: uiValue.tlOrder,
      desc: uiValue.tlOrderNo + String(happenTimeValue.work_order_uuid).slice(-8)
    }) : itemList.push({
      cls: "",
      title: uiValue.tlNoOrder,
      desc: uiValue.tlNoOrderDesc
    }), __state.isCleared(happenTimeValue) ? itemList.push({
      cls: "act",
      title: uiValue.tlRecovered,
      desc: __state.formatTime(happenTimeValue.ClearTime)
    }) : itemList.push({
      cls: "act",
      title: uiValue.tlWaiting,
      desc: uiValue.tlCurrent + __state.durationOf(happenTimeValue.HappenTime)
    }), itemList;
  }
  function isCleared(clearTimeValue: Value) {
    if (!clearTimeValue || !clearTimeValue.ClearTime) return false;
    var resolvedValue: DynamicValue = computedValue(clearTimeValue.ClearTime);
    return !!resolvedValue.isValid() && resolvedValue.year() > 2007;
  }
  function statusOf(workOrderUuidValue: Value) {
    return __state.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
  }
  function statusText(fieldValue?: DynamicValue) {
    var statusOfValue: DynamicValue = __state.statusOf(fieldValue);
    return "done" === statusOfValue ? __state.ui.stRestored : "2" === statusOfValue ? __state.ui.stProcessing : __state.ui.stUnconfirmed;
  }
  function rowKey(deviceUuidValue: Value, fieldValue?: DynamicValue) {
    return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + fieldValue;
  }
  function selectAlarm(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    __state.selectedAlarm = fieldValue;
    __state.selectedKey = __state.rowKey(fieldValue, fieldValue2);
    __state.detailVisible = true;
  }
  function clickStat(fieldValue?: DynamicValue) {
    __state.levelFilter = __state.levelFilter === fieldValue ? void 0 : fieldValue;
    __state.page = 1;
  }
  function onPageChange(fieldValue?: DynamicValue) {
    __state.page = fieldValue;
  }
  function onFilterChange() {
    __state.page = 1;
  }
  function resetFilters() {
    __state.SelectDevice = [];
    __state.SelectAlarmData = [];
    __state.levelFilter = void 0;
    __state.statusFilter = void 0;
    __state.keyword = "";
    __state.page = 1;
    __state.GetDeviceModelDataList();
    __state.QueryAlarmList();
  }
  function quickClear(fieldValue?: DynamicValue, event?: Value) {
    event.stopPropagation();
    __state.ClearAlarm(fieldValue);
  }
  function ClearAlarm(deviceUuidValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state;
    componentInstance.dataSource = [];
    var entityRecord: Record<string, Value> = {
      type: 1,
      update: {
        duid: deviceUuidValue.DeviceUuid,
        uuid: deviceUuidValue.DataUuid
      }
    };
    __state.messageShowLoad = true;
    alarmApi.alarmOpt(entityRecord).then(function (response?: Value) {
      response.data.code == 0 ? (componentInstance.QueryAlarmList(), __message.success(componentInstance.$t("alarm.current.ClearSuccess"), 3)) : __message.error(componentInstance.$t("alarm.current.ClearFailed"), 3);
      componentInstance.messageShowLoad = false;
    }).catch(function () {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function ShieldAlarm(deviceUuidValue?: DynamicValue, fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state,
      entityRecord: DynamicValue = {
        type: 2,
        update: {
          duid: deviceUuidValue.DeviceUuid,
          uuid: deviceUuidValue.DataUuid,
          AlarmShield: fieldValue
        }
      };
    __state.messageShowLoad = true;
    alarmApi.alarmOpt(entityRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 ? (componentInstance.QueryAlarmList(), __message.success(componentInstance.$t("alarm.current.ShieldSuccess"), 3)) : __message.error(componentInstance.$t("alarm.current.ShieldFailed"), 3);
      componentInstance.messageShowLoad = false;
    }).catch(function () {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function CreateMaintenanceRepair(iDValue: Value) {
    __state.$router.push({
      path: "/Maintenance/MaintenanceRepair",
      query: {
        alarm_id: String(iDValue.ID || ""),
        device_uuid: iDValue.DeviceUuid || "",
        device_name: iDValue.DeviceName || "",
        alarm_prefill: "1"
      }
    });
  }
  function handleSearch(fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state;
    __state.valueData = fieldValue;
    fieldValue ? (__state.frontDataZ = [], __state.scrollPage = 1, __state.dataZ.forEach(function (entryItem?: DynamicValue) {
      entryItem.name.indexOf(fieldValue) >= 0 && componentInstance.frontDataZ.push(entryItem);
    }), __state.allDataZ = __state.frontDataZ, __state.frontDataZ = __state.frontDataZ.slice(0, 100)) : __state.GetDeviceModelDataList();
  }
  function handlePopupScroll(eventInfo: Value) {
    var targetValue: DynamicValue = eventInfo.target,
      computedValue: DynamicValue = targetValue.scrollHeight - targetValue.scrollTop,
      clientHeightValue: DynamicValue = targetValue.clientHeight;
    if (computedValue === 0 && clientHeightValue === 0) __state.scrollPage = 1;else {
      if (computedValue < clientHeightValue + 5) {
        __state.scrollPage = __state.scrollPage + 1;
        var scrollPageValue: DynamicValue = __state.scrollPage,
          computedValue2: DynamicValue = __state.treePageSize * (scrollPageValue || 1),
          secondaryUuidList: Value[] = [],
          textPayload: DynamicValue = "";
        textPayload = __state.dataZ.length > computedValue2 ? computedValue2 : __state.dataZ.length;
        __state.valueData ? __state.allDataZ.forEach(function (entryItem?: DynamicValue, itemIndex?: Value) {
          itemIndex < textPayload && secondaryUuidList.push(entryItem);
        }) : __state.dataZ.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
          itemIndex < textPayload && secondaryUuidList.push(entryItem);
        });
        __state.frontDataZ = secondaryUuidList;
      }
    }
  }
  function handleExport() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return componentInstance.isLoadExecl = true, componentInstance.loadExecl = __message.loading(componentInstance.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstance.dataSource, componentInstance.json_fields, componentInstance.exportName.replace(".xls", ""));
          case 5:
            return prevValue.prev = 5, __message.destroy(componentInstance.loadExecl), componentInstance.isLoadExecl = false, prevValue.finish(5);
          case 9:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue, null, [[2,, 5, 9]]);
    }))();
  }
  function filterOption(toLowerCaseValue: Value, componentOptionsValue: Value) {
    return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
  }
  function SelectTreeDevice(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
    __state.GetDeviceModelDataList();
  }
  function GetDeviceModelDataList() {
    var componentInstance: DynamicValue = __state;
    __state.AlarmDataTree = [];
    componentInstance.dataZ = [];
    componentInstance.frontDataZ = [];
    var selectDeviceRecord: Record<string, Value> = {
      SelectDevice: __state.SelectDevice,
      getType: 1
    };
    monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response?: DynamicValue) {
      if (response.data.code == 0) {
        for (var numericValue: DynamicValue = 0; numericValue < response.data.list.length; numericValue++) if (void 0 !== response.data.list[numericValue].DataList && null != response.data.list[numericValue].DataList) {
          for (var numericValue2: DynamicValue = 0; numericValue2 < response.data.list[numericValue].DataList.length; numericValue2++) {
            componentInstance.dataZ.push(response.data.list[numericValue].DataList[numericValue2]);
            componentInstance.AlarmDataTree.push(response.data.list[numericValue].DataList[numericValue2]);
          }
        }
        componentInstance.frontDataZ = componentInstance.dataZ.slice(0, 100);
      }
    });
  }
  function getMonitorTree() {
    var componentInstance: DynamicValue = __state;
    __state.deviceTreeData = [];
    monitorApi.monitorTree().then(function (response?: DynamicValue) {
      response.data.code == 0 && (componentInstance.deviceTreeData = response.data.list);
    });
  }
  function QueryAlarmList() {
    var componentInstance: DynamicValue = __state,
      deviceListRecord: Record<string, Value> = {
        deviceList: __state.SelectDevice,
        dataList: __state.SelectAlarmData
      };
    __state.messageShowLoad = true;
    alarmApi.getCurrentAlarmList(deviceListRecord).then(function (response?: DynamicValue) {
      response.data.code == 0 && (componentInstance.dataSource = response.data.list || [], componentInstance.dataSource.length && !componentInstance.selectedAlarm && (componentInstance.selectedAlarm = componentInstance.dataSource[0], componentInstance.selectedKey = componentInstance.rowKey(componentInstance.dataSource[0], 0)), componentInstance.dataSource.length || (componentInstance.selectedAlarm = null));
      componentInstance.messageShowLoad = false;
    }).catch(function () {
      componentInstance.messageShowLoad = false;
      __message.error(componentInstance.$t("loginPage.serverError"), 3);
    });
  }
  function formatDate(selectedValue: Value) {
    return dateUtils.formatDateTimeValue(selectedValue, "yyyy-MM-dd hh:mm:ss");
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get dataZ() {return dataZ.value;},
    set dataZ(v: Value) {dataZ.value = v;},
    get valueData() {return valueData.value;},
    set valueData(v: Value) {valueData.value = v;},
    get treePageSize() {return treePageSize.value;},
    set treePageSize(v: Value) {treePageSize.value = v;},
    get scrollPage() {return scrollPage.value;},
    set scrollPage(v: Value) {scrollPage.value = v;},
    get frontDataZ() {return frontDataZ.value;},
    set frontDataZ(v: Value) {frontDataZ.value = v;},
    get pagination() {return pagination.value;},
    set pagination(v: Value) {pagination.value = v;},
    get loadExecl() {return loadExecl.value;},
    set loadExecl(v: Value) {loadExecl.value = v;},
    get isLoadExecl() {return isLoadExecl.value;},
    set isLoadExecl(v: Value) {isLoadExecl.value = v;},
    get exportName() {return exportName.value;},
    set exportName(v: Value) {exportName.value = v;},
    get json_fields_cn() {return json_fields_cn.value;},
    set json_fields_cn(v: Value) {json_fields_cn.value = v;},
    get json_fields_en() {return json_fields_en.value;},
    set json_fields_en(v: Value) {json_fields_en.value = v;},
    get json_fields() {return json_fields.value;},
    set json_fields(v: Value) {json_fields.value = v;},
    get json_meta() {return json_meta.value;},
    set json_meta(v: Value) {json_meta.value = v;},
    get SelectDevice() {return SelectDevice.value;},
    set SelectDevice(v: Value) {SelectDevice.value = v;},
    get SelectAlarmData() {return SelectAlarmData.value;},
    set SelectAlarmData(v: Value) {SelectAlarmData.value = v;},
    get deviceTreeData() {return deviceTreeData.value;},
    set deviceTreeData(v: Value) {deviceTreeData.value = v;},
    get AlarmDataTree() {return AlarmDataTree.value;},
    set AlarmDataTree(v: Value) {AlarmDataTree.value = v;},
    get messageShowLoad() {return messageShowLoad.value;},
    set messageShowLoad(v: Value) {messageShowLoad.value = v;},
    get advanced() {return advanced.value;},
    set advanced(v: Value) {advanced.value = v;},
    get refIconLoading() {return refIconLoading.value;},
    set refIconLoading(v: Value) {refIconLoading.value = v;},
    get dataSource() {return dataSource.value;},
    set dataSource(v: Value) {dataSource.value = v;},
    get conditionExpress() {return conditionExpress.value;},
    set conditionExpress(v: Value) {conditionExpress.value = v;},
    get selectedRows() {return selectedRows.value;},
    set selectedRows(v: Value) {selectedRows.value = v;},
    get levelFilter() {return levelFilter.value;},
    set levelFilter(v: Value) {levelFilter.value = v;},
    get statusFilter() {return statusFilter.value;},
    set statusFilter(v: Value) {statusFilter.value = v;},
    get keyword() {return keyword.value;},
    set keyword(v: Value) {keyword.value = v;},
    get page() {return page.value;},
    set page(v: Value) {page.value = v;},
    get pageSize() {return pageSize.value;},
    set pageSize(v: Value) {pageSize.value = v;},
    get selectedAlarm() {return selectedAlarm.value;},
    set selectedAlarm(v: Value) {selectedAlarm.value = v;},
    get selectedKey() {return selectedKey.value;},
    set selectedKey(v: Value) {selectedKey.value = v;},
    get detailVisible() {return detailVisible.value;},
    set detailVisible(v: Value) {detailVisible.value = v;},
    get nowTick() {return nowTick.value;},
    set nowTick(v: Value) {nowTick.value = v;},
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
    fieldValueText: fieldValue,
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
  const __refsList: Record<string, Value> = {};
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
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
      callback: function (fieldValue?: DynamicValue) {
        return __state.$t(fieldValue);
      }
    },
    "设备": "DeviceName",
    "告警显示": {
      field: "AlarmMessage",
      callback: function (itemValue?: Value) {
        return __state.$t(itemValue);
      }
    },
    "告警时间": {
      field: "HappenTime",
      callback: function (fieldValue?: Value) {
        return dateUtils.formatDateTimeValue(fieldValue, "yyyy-MM-dd hh:mm:ss");
      }
    },
    "告警等级": {
      field: "alarmLevel",
      callback: function (entryValue?: Value) {
        return __state.levelText(entryValue);
      }
    }
  };
  json_fields_en.value = {
    AlarmName: {
      field: "AlarmName",
      callback: function (dataValue?: Value) {
        return __state.$t(dataValue);
      }
    },
    DeviceName: "DeviceName",
    AlarmMessage: {
      field: "AlarmMessage",
      callback: function (optionValue?: Value) {
        return __state.$t(optionValue);
      }
    },
    HappenTime: {
      field: "HappenTime",
      callback: function (inputValue?: Value) {
        return dateUtils.formatDateTimeValue(inputValue, "yyyy-MM-dd hh:mm:ss");
      }
    },
    AlarmLevel: {
      field: "alarmLevel",
      callback: function (resultValue?: Value) {
        return __state.levelText(resultValue);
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
  __watch(() => __getPath(__state, "$i18n"), function (newValue: Value, oldValue: Value) {
    "CN" == __getLocale() ? __state.json_fields = __state.json_fields_cn : __state.json_fields = __state.json_fields_en;
    __state.exportName = __state.$t("alarm.current.CurrentAlarmReport") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  });
  __watch(() => __state["filteredAlarms"], function (newValue: Value, oldValue: Value) {
    __state.page > Math.max(1, Math.ceil(__state.filteredAlarms.length / __state.pageSize)) && (__state.page = 1);
  });
  __onMounted(function () {
    var componentInstance: DynamicValue = __state;
    __state.getMonitorTree();
    __state.GetDeviceModelDataList();
    "CN" == __getLocale() ? __state.json_fields = __state.json_fields_cn : __state.json_fields = __state.json_fields_en;
    __state.exportName = __state.$t("alarm.current.CurrentAlarmReport") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    __state.QueryAlarmList();
    __state._tick = setInterval(function () {
      componentInstance.nowTick = Date.now();
    }, 1000);
  });
  __onActivated(function () {
    __state._hasBeenActivated && __state.getMonitorTree();
    __state._hasBeenActivated = true;
  });
  __onBeforeUnmount(function () {
    __state._tick && clearInterval(__state._tick);
  });
  (() => {

  })();

  return {
    __getPath,
    computedValue,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    form,
    dataZ,
    valueData,
    treePageSize,
    scrollPage,
    frontDataZ,
    pagination,
    loadExecl,
    isLoadExecl,
    exportName,
    json_fields_cn,
    json_fields_en,
    json_fields,
    json_meta,
    SelectDevice,
    SelectAlarmData,
    deviceTreeData,
    AlarmDataTree,
    messageShowLoad,
    advanced,
    refIconLoading,
    dataSource,
    conditionExpress,
    selectedRows,
    levelFilter,
    statusFilter,
    keyword,
    page,
    pageSize,
    selectedAlarm,
    selectedKey,
    detailVisible,
    nowTick,
    canCreateMaintenanceOrder,
    zh,
    ui,
    statCards,
    levelCounts,
    filteredAlarms,
    pagedAlarms,
    rangeText,
    updateTime,
    levelGroup,
    levelInfo,
    levelText,
    tr,
    alarmText,
    ruleText,
    fieldValueText: fieldValue,
    formatTime,
    durationOf,
    timelineOf,
    isCleared,
    statusOf,
    statusText,
    rowKey,
    selectAlarm,
    clickStat,
    onPageChange,
    onFilterChange,
    resetFilters,
    quickClear,
    ClearAlarm,
    ShieldAlarm,
    CreateMaintenanceRepair,
    handleSearch,
    handlePopupScroll,
    handleExport,
    filterOption,
    SelectTreeDevice,
    GetDeviceModelDataList,
    getMonitorTree,
    QueryAlarmList,
    formatDate,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}
