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
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue = dayjs;
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const dataZ = __ref<Value>(undefined);
  const valueData = __ref<Value>(undefined);
  const treePageSize = __ref<Value>(undefined);
  const scrollPage = __ref<Value>(undefined);
  const frontDataZ = __ref<Value>(undefined);
  const pagination = __ref<Value>(undefined);
  const loadExecl = __ref<Value>(undefined);
  const isLoadExecl = __ref<Value>(undefined);
  const exportName = __ref<Value>(undefined);
  const json_fields_cn = __ref<Value>(undefined);
  const json_fields_en = __ref<Value>(undefined);
  const json_fields = __ref<Value>(undefined);
  const json_meta = __ref<Value>(undefined);
  const SelectDevice = __ref<Value>(undefined);
  const SelectAlarmData = __ref<Value>(undefined);
  const deviceTreeData = __ref<Value>(undefined);
  const AlarmDataTree = __ref<Value>(undefined);
  const messageShowLoad = __ref<Value>(undefined);
  const advanced = __ref<Value>(undefined);
  const refIconLoading = __ref<Value>(undefined);
  const dataSource = __ref<Value>(undefined);
  const conditionExpress = __ref<Value>(undefined);
  const selectedRows = __ref<Value>(undefined);
  const levelFilter = __ref<Value>(undefined);
  const statusFilter = __ref<Value>(undefined);
  const keyword = __ref<Value>(undefined);
  const page = __ref<Value>(undefined);
  const pageSize = __ref<Value>(undefined);
  const selectedAlarm = __ref<Value>(undefined);
  const selectedKey = __ref<Value>(undefined);
  const detailVisible = __ref<Value>(undefined);
  const nowTick = __ref<Value>(undefined);
  const canCreateMaintenanceOrder = __computed(function () {
    return (__state.$store.getters["account/roles"] || []).some(function (entryItem?: Value) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const zh = __computed(function () {
    return "CN" === __getLocale();
  });
  const ui = __computed(function () {
    var zhValue = __state.zh;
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
      currentFieldValue: zhValue ? "当前值" : "Current value",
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
    var levelCountsValue = __state.levelCounts;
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
  const levelCounts = __computed(function () {
    var resultRecord: Record<string, Value> = {
      0: 0,
      1: 0,
      2: 0,
      3: 0,
      4: 0
    };
    return __state.dataSource.forEach(function (entryItemSecondary?: Value) {
      var numericValue = Number(entryItemSecondary.AlarmLevel);
      numericValue in resultRecord && resultRecord[numericValue]++;
    }), resultRecord;
  });
  const filteredAlarms = __computed(function () {
    var componentInstanceSecondary = __state,
      normalizedText = (__state.keyword || "").trim().toLowerCase();
    return __state.dataSource.filter(function (entryItemTertiary?: Value) {
      var levelGroupValue = componentInstanceSecondary.levelGroup(entryItemTertiary.AlarmLevel),
        statusOfValue = componentInstanceSecondary.statusOf(entryItemTertiary);
      if (componentInstanceSecondary.levelFilter && levelGroupValue !== String(componentInstanceSecondary.levelFilter)) return false;
      if (componentInstanceSecondary.statusFilter && statusOfValue !== String(componentInstanceSecondary.statusFilter)) return false;
      if (normalizedText && ((entryItemTertiary.DeviceName || "") + " " + componentInstanceSecondary.alarmText(entryItemTertiary) + " " + componentInstanceSecondary.currentFieldValue(entryItemTertiary)).toLowerCase().indexOf(normalizedText) < 0) return false;
      return true;
    });
  });
  const pagedAlarms = __computed(function () {
    var computedValueSecondary = (__state.page - 1) * __state.pageSize;
    return __state.filteredAlarms.slice(computedValueSecondary, computedValueSecondary + __state.pageSize);
  });
  const rangeText = __computed(function () {
    var itemCount = __state.filteredAlarms.length;
    if (!itemCount) return "0 - 0 / 0";
    var combinedText = (__state.page - 1) * __state.pageSize + 1,
      minValue = Math.min(__state.page * __state.pageSize, itemCount);
    return "".concat(combinedText, "-").concat(minValue, " / ").concat(itemCount);
  });
  const updateTime = __computed(function () {
    return dateUtils.formatDateTimeValue(new Date(__state.nowTick), "hh:mm:ss");
  });
  function levelGroup(cellValue: Value) {
    var numericValueSecondary = Number(cellValue);
    return numericValueSecondary >= 3 ? "4" : numericValueSecondary === 2 ? "3" : numericValueSecondary === 1 ? "2" : "1";
  }
  function levelInfo(rowValue: Value) {
    var numericValueTertiary = Number(rowValue);
    return numericValueTertiary >= 4 ? {
      cls: "l4",
      text: __state.$t("dataModel.alarm.Deadly")
    } : numericValueTertiary === 3 ? {
      cls: "l4",
      text: __state.$t("dataModel.alarm.Urgency")
    } : numericValueTertiary === 2 ? {
      cls: "l3",
      text: __state.$t("dataModel.alarm.Importance")
    } : numericValueTertiary === 1 ? {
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
      var $tValue = __state.$t(indexOfValue);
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
  function currentFieldValue(currentFieldValueValue: Value) {
    return __state.tr(currentFieldValueValue.CurrentValue || currentFieldValueValue.Value || currentFieldValueValue.AlarmValue) || __state.tr(currentFieldValueValue.AlarmMessage) || "-";
  }
  function formatTime(fieldValueTertiary: Value) {
    return fieldValueTertiary ? dateUtils.formatDateTimeValue(fieldValueTertiary, "hh:mm:ss") : "-";
  }
  function durationOf(fieldValueQuaternary: Value) {
    if (!fieldValueQuaternary) return "-";
    var resolvedValue = computedValue(fieldValueQuaternary);
    if (!resolvedValue.isValid()) return "-";
    var maxValue = Math.max(0, Math.floor((__state.nowTick - resolvedValue.valueOf()) / 60000));
    if (maxValue < 1) return __state.zh ? "刚刚" : "just now";
    if (maxValue < 60) return __state.zh ? maxValue + " 分钟" : maxValue + " min";
    var floorValue = Math.floor(maxValue / 60),
      computedValueTertiary = maxValue % 60;
    return __state.zh ? floorValue + " 小时" + (computedValueTertiary ? " " + computedValueTertiary + " 分钟" : "") : floorValue + " h" + (computedValueTertiary ? " " + computedValueTertiary + " m" : "");
  }
  function timelineOf(happenTimeValue: Value) {
    if (!happenTimeValue) return [];
    var uiValue = __state.ui,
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
    var resolvedValueSecondary = computedValue(clearTimeValue.ClearTime);
    return !!resolvedValueSecondary.isValid() && resolvedValueSecondary.year() > 2007;
  }
  function statusOf(workOrderUuidValue: Value) {
    return __state.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
  }
  function statusText(fieldValueQuinary: Value) {
    var statusOfValueSecondary = __state.statusOf(fieldValueQuinary);
    return "done" === statusOfValueSecondary ? __state.ui.stRestored : "2" === statusOfValueSecondary ? __state.ui.stProcessing : __state.ui.stUnconfirmed;
  }
  function rowKey(deviceUuidValue: Value, fieldValueSenary: Value) {
    return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + fieldValueSenary;
  }
  function selectAlarm(fieldValueSeptenary: Value, fieldValueOctonary: Value) {
    __state.selectedAlarm = fieldValueSeptenary;
    __state.selectedKey = __state.rowKey(fieldValueSeptenary, fieldValueOctonary);
    __state.detailVisible = true;
  }
  function clickStat(fieldValueNonary: Value) {
    __state.levelFilter = __state.levelFilter === fieldValueNonary ? void 0 : fieldValueNonary;
    __state.page = 1;
  }
  function onPageChange(fieldValueDenary: Value) {
    __state.page = fieldValueDenary;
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
  function quickClear(fieldValueAuxiliary: Value, event: Value) {
    event.stopPropagation();
    __state.ClearAlarm(fieldValueAuxiliary);
  }
  function ClearAlarm(deviceUuidValueSecondary: Value) {
    var componentInstanceQuaternary = __state;
    componentInstanceQuaternary.dataSource = [];
    var entityRecord: Record<string, Value> = {
      type: 1,
      update: {
        duid: deviceUuidValueSecondary.DeviceUuid,
        uuid: deviceUuidValueSecondary.DataUuid
      }
    };
    __state.messageShowLoad = true;
    alarmApi.alarmOpt(entityRecord).then(function (response?: Value) {
      response.data.code == 0 ? (componentInstanceQuaternary.QueryAlarmList(), __message.success(componentInstanceQuaternary.$t("alarm.current.ClearSuccess"), 3)) : __message.error(componentInstanceQuaternary.$t("alarm.current.ClearFailed"), 3);
      componentInstanceQuaternary.messageShowLoad = false;
    }).catch(function () {
      componentInstanceQuaternary.messageShowLoad = false;
      __message.error(componentInstanceQuaternary.$t("loginPage.serverError"), 3);
    });
  }
  function ShieldAlarm(deviceUuidValueTertiary: Value, fieldValueAlternate: Value) {
    var componentInstanceQuinary = __state,
      entityRecordSecondary: Record<string, Value> = {
        type: 2,
        update: {
          duid: deviceUuidValueTertiary.DeviceUuid,
          uuid: deviceUuidValueTertiary.DataUuid,
          AlarmShield: fieldValueAlternate
        }
      };
    __state.messageShowLoad = true;
    alarmApi.alarmOpt(entityRecordSecondary).then(function (responseSecondary?: Value) {
      responseSecondary.data.code == 0 ? (componentInstanceQuinary.QueryAlarmList(), __message.success(componentInstanceQuinary.$t("alarm.current.ShieldSuccess"), 3)) : __message.error(componentInstanceQuinary.$t("alarm.current.ShieldFailed"), 3);
      componentInstanceQuinary.messageShowLoad = false;
    }).catch(function () {
      componentInstanceQuinary.messageShowLoad = false;
      __message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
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
  function handleSearch(fieldValueBackup: Value) {
    var componentInstanceSenary = __state;
    __state.valueData = fieldValueBackup;
    fieldValueBackup ? (__state.frontDataZ = [], __state.scrollPage = 1, __state.dataZ.forEach(function (entryItemQuaternary?: Value) {
      entryItemQuaternary.name.indexOf(fieldValueBackup) >= 0 && componentInstanceSenary.frontDataZ.push(entryItemQuaternary);
    }), __state.allDataZ = __state.frontDataZ, __state.frontDataZ = __state.frontDataZ.slice(0, 100)) : __state.GetDeviceModelDataList();
  }
  function handlePopupScroll(eventInfo: Value) {
    var targetValue = eventInfo.target,
      computedValueQuaternary = targetValue.scrollHeight - targetValue.scrollTop,
      clientHeightValue = targetValue.clientHeight;
    if (computedValueQuaternary === 0 && clientHeightValue === 0) __state.scrollPage = 1;else {
      if (computedValueQuaternary < clientHeightValue + 5) {
        __state.scrollPage = __state.scrollPage + 1;
        var scrollPageValue = __state.scrollPage,
          computedValueQuinary = __state.treePageSize * (scrollPageValue || 1),
          secondaryUuidList: Value[] = [],
          textPayload = "";
        textPayload = __state.dataZ.length > computedValueQuinary ? computedValueQuinary : __state.dataZ.length;
        __state.valueData ? __state.allDataZ.forEach(function (entryItemQuinary?: Value, itemIndex?: Value) {
          itemIndex < textPayload && secondaryUuidList.push(entryItemQuinary);
        }) : __state.dataZ.forEach(function (entryItemSenary?: Value, itemIndexSecondary?: Value) {
          itemIndexSecondary < textPayload && secondaryUuidList.push(entryItemSenary);
        });
        __state.frontDataZ = secondaryUuidList;
      }
    }
  }
  function handleExport() {
    var componentInstanceSeptenary = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (prevValue?: Value) {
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
  function filterOption(toLowerCaseValue: Value, componentOptionsValue: Value) {
    return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
  }
  function SelectTreeDevice(fieldValueCached: Value, fieldValueCandidate: Value, fieldValueCaptured: Value) {
    __state.GetDeviceModelDataList();
  }
  function GetDeviceModelDataList() {
    var componentInstanceOctonary = __state;
    __state.AlarmDataTree = [];
    componentInstanceOctonary.dataZ = [];
    componentInstanceOctonary.frontDataZ = [];
    var selectDeviceRecord: Record<string, Value> = {
      SelectDevice: __state.SelectDevice,
      getType: 1
    };
    monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseTertiary?: Value) {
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
    var componentInstanceNonary = __state;
    __state.deviceTreeData = [];
    monitorApi.monitorTree().then(function (responseQuaternary?: Value) {
      responseQuaternary.data.code == 0 && (componentInstanceNonary.deviceTreeData = responseQuaternary.data.list);
    });
  }
  function QueryAlarmList() {
    var componentInstanceDenary = __state,
      deviceListRecord: Record<string, Value> = {
        deviceList: __state.SelectDevice,
        dataList: __state.SelectAlarmData
      };
    __state.messageShowLoad = true;
    alarmApi.getCurrentAlarmList(deviceListRecord).then(function (responseQuinary?: Value) {
      responseQuinary.data.code == 0 && (componentInstanceDenary.dataSource = responseQuinary.data.list || [], componentInstanceDenary.dataSource.length && !componentInstanceDenary.selectedAlarm && (componentInstanceDenary.selectedAlarm = componentInstanceDenary.dataSource[0], componentInstanceDenary.selectedKey = componentInstanceDenary.rowKey(componentInstanceDenary.dataSource[0], 0)), componentInstanceDenary.dataSource.length || (componentInstanceDenary.selectedAlarm = null));
      componentInstanceDenary.messageShowLoad = false;
    }).catch(function () {
      componentInstanceDenary.messageShowLoad = false;
      __message.error(componentInstanceDenary.$t("loginPage.serverError"), 3);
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
    currentFieldValue: currentFieldValue,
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
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
      callback: function (fieldValueSecondary?: Value) {
        return __state.$t(fieldValueSecondary);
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
    var componentInstanceTertiary = __state;
    __state.getMonitorTree();
    __state.GetDeviceModelDataList();
    "CN" == __getLocale() ? __state.json_fields = __state.json_fields_cn : __state.json_fields = __state.json_fields_en;
    __state.exportName = __state.$t("alarm.current.CurrentAlarmReport") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    __state.QueryAlarmList();
    __state._tick = setInterval(function () {
      componentInstanceTertiary.nowTick = Date.now();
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
    currentFieldValue,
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
