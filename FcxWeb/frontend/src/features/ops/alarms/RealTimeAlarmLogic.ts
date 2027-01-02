/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/RealTimeAlarm.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import { dayjs } from "@/utils/date";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { getLocale } from "@/locales";
import * as dateUtils from "@/utils/date";
import { isSuccessCode } from "@/utils/response";

export function useOpsRealTimeAlarmLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_form: DynamicValue = ref(null);
  const form: DynamicValue = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const dataZ: DynamicValue = ref<Value>(undefined);
  const valueData: DynamicValue = ref<Value>(undefined);
  const treePageSize: DynamicValue = ref<Value>(undefined);
  const scrollPage: DynamicValue = ref<Value>(undefined);
  const frontDataZ: DynamicValue = ref<Value>(undefined);
  const pagination: DynamicValue = ref<Value>(undefined);
  const loadExecl: DynamicValue = ref<Value>(undefined);
  const isLoadExecl: DynamicValue = ref<Value>(undefined);
  const exportName: DynamicValue = ref<Value>(undefined);
  const json_fields_cn: DynamicValue = ref<Value>(undefined);
  const json_fields_en: DynamicValue = ref<Value>(undefined);
  const json_fields: DynamicValue = ref<Value>(undefined);
  const json_meta: DynamicValue = ref<Value>(undefined);
  const SelectDevice: DynamicValue = ref<Value>(undefined);
  const SelectAlarmData: DynamicValue = ref<Value>(undefined);
  const deviceTreeData: DynamicValue = ref<Value>(undefined);
  const AlarmDataTree: DynamicValue = ref<Value>(undefined);
  const messageShowLoad: DynamicValue = ref<Value>(undefined);
  const advanced: DynamicValue = ref<Value>(undefined);
  const refIconLoading: DynamicValue = ref<Value>(undefined);
  const dataSource: DynamicValue = ref<Value>(undefined);
  const conditionExpress: DynamicValue = ref<Value>(undefined);
  const selectedRows: DynamicValue = ref<Value>(undefined);
  const levelFilter: DynamicValue = ref<Value>(undefined);
  const statusFilter: DynamicValue = ref<Value>(undefined);
  const keyword: DynamicValue = ref<Value>(undefined);
  const page: DynamicValue = ref<Value>(undefined);
  const pageSize: DynamicValue = ref<Value>(undefined);
  const selectedAlarm: DynamicValue = ref<Value>(undefined);
  const selectedKey: DynamicValue = ref<Value>(undefined);
  const detailVisible: DynamicValue = ref<Value>(undefined);
  const nowTick: DynamicValue = ref<Value>(undefined);
  const canCreateMaintenanceOrder: DynamicValue = computed(function () {
    return (state.$store.getters["account/roles"] || []).some(function (entryItem?: Value) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const zh: DynamicValue = computed(function () {
    return "CN" === getLocale();
  });
  const ui: DynamicValue = computed(function () {
    var zhValue: DynamicValue = state.zh;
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
  const statCards: DynamicValue = computed(function () {
    var levelCountsValue: DynamicValue = state.levelCounts;
    return state.zh, [{
      lv: "4",
      label: state.ui.lvUrgency,
      count: levelCountsValue[4] + levelCountsValue[3],
      color: "#ef4444",
      icon: "alert",
      foot: "".concat(state.ui.urgentFoot, " · <b style=\"color:#ef4444\">").concat(levelCountsValue[4] + levelCountsValue[3], " ").concat(state.ui.unit, "</b>")
    }, {
      lv: "3",
      label: state.ui.lvImportant,
      count: levelCountsValue[2],
      color: "#f59e0b",
      icon: "alert",
      foot: "".concat(state.ui.importantFoot)
    }, {
      lv: "2",
      label: state.ui.lvMinor,
      count: levelCountsValue[1],
      color: "#13c2c2",
      icon: "info",
      foot: "".concat(state.ui.minorFoot)
    }, {
      lv: "1",
      label: state.ui.lvTips,
      count: levelCountsValue[0],
      color: "#9aa7bb",
      icon: "info",
      foot: "".concat(state.ui.tipsFoot)
    }];
  });
  const levelCounts: DynamicValue = computed(function () {
    var resultRecord: Record<string, Value> = {
      0: 0,
      1: 0,
      2: 0,
      3: 0,
      4: 0
    };
    return state.dataSource.forEach(function (entryItem?: DynamicValue) {
      var numericValue: DynamicValue = Number(entryItem.AlarmLevel);
      numericValue in resultRecord && resultRecord[numericValue]++;
    }), resultRecord;
  });
  const filteredAlarms: DynamicValue = computed(function () {
      var normalizedText: DynamicValue = (state.keyword || "").trim().toLowerCase();
    return state.dataSource.filter(function (entryItem?: DynamicValue) {
      var levelGroupValue: DynamicValue = state.levelGroup(entryItem.AlarmLevel),
        statusOfValue: DynamicValue = state.statusOf(entryItem);
      if (state.levelFilter && levelGroupValue !== String(state.levelFilter)) return false;
      if (state.statusFilter && statusOfValue !== String(state.statusFilter)) return false;
      if (normalizedText && ((entryItem.DeviceName || "") + " " + state.alarmText(entryItem) + " " + state.fieldValueText(entryItem)).toLowerCase().indexOf(normalizedText) < 0) return false;
      return true;
    });
  });
  const pagedAlarms: DynamicValue = computed(function () {
    var computedValue: DynamicValue = (state.page - 1) * state.pageSize;
    return state.filteredAlarms.slice(computedValue, computedValue + state.pageSize);
  });
  const rangeText: DynamicValue = computed(function () {
    var itemCount: DynamicValue = state.filteredAlarms.length;
    if (!itemCount) return "0 - 0 / 0";
    var combinedText: DynamicValue = (state.page - 1) * state.pageSize + 1,
      minValue: DynamicValue = Math.min(state.page * state.pageSize, itemCount);
    return "".concat(combinedText, "-").concat(minValue, " / ").concat(itemCount);
  });
  const updateTime: DynamicValue = computed(function () {
    return dateUtils.formatDateTimeValue(new Date(state.nowTick), "hh:mm:ss");
  });
  function levelGroup(cellValue: Value) {
    var numericValue: DynamicValue = Number(cellValue);
    return numericValue >= 3 ? "4" : numericValue === 2 ? "3" : numericValue === 1 ? "2" : "1";
  }
  function levelInfo(rowValue: Value) {
    var numericValue: DynamicValue = Number(rowValue);
    return numericValue >= 4 ? {
      cls: "l4",
      text: state.$t("dataModel.alarm.Deadly")
    } : numericValue === 3 ? {
      cls: "l4",
      text: state.$t("dataModel.alarm.Urgency")
    } : numericValue === 2 ? {
      cls: "l3",
      text: state.$t("dataModel.alarm.Importance")
    } : numericValue === 1 ? {
      cls: "l2",
      text: state.$t("dataModel.alarm.Minor")
    } : {
      cls: "l1",
      text: state.$t("dataModel.alarm.Tips")
    };
  }
  function levelText(payloadValue: Value) {
    return state.levelInfo(payloadValue).text;
  }
  function tr(indexOfValue: Value) {
    if (!indexOfValue) return "";
    if ("string" == typeof indexOfValue && indexOfValue.indexOf(".") >= 0) {
      var $tValue: DynamicValue = state.$t(indexOfValue);
      if ($tValue && $tValue !== indexOfValue) return $tValue;
    }
    return indexOfValue;
  }
  function alarmText(alarmNameValue: Value) {
    return state.tr(alarmNameValue.AlarmName) || state.tr(alarmNameValue.AlarmMessage) || "-";
  }
  function ruleText(dataNameValue: Value) {
    return state.tr(dataNameValue.DataName) || state.tr(dataNameValue.AlarmName) || "-";
  }
  function fieldValue(fieldValueValue?: DynamicValue) {
    return state.tr(fieldValueValue.CurrentValue || fieldValueValue.Value || fieldValueValue.AlarmValue) || state.tr(fieldValueValue.AlarmMessage) || "-";
  }
  function formatTime(fieldValue?: DynamicValue) {
    return fieldValue ? dateUtils.formatDateTimeValue(fieldValue, "hh:mm:ss") : "-";
  }
  function durationOf(fieldValue?: DynamicValue) {
    if (!fieldValue) return "-";
    var resolvedValue: DynamicValue = computedValue(fieldValue);
    if (!resolvedValue.isValid()) return "-";
    var maxValue: DynamicValue = Math.max(0, Math.floor((state.nowTick - resolvedValue.valueOf()) / 60000));
    if (maxValue < 1) return state.zh ? "刚刚" : "just now";
    if (maxValue < 60) return state.zh ? maxValue + " 分钟" : maxValue + " min";
    var floorValue: DynamicValue = Math.floor(maxValue / 60),
      computedValue: DynamicValue = maxValue % 60;
    return state.zh ? floorValue + " 小时" + (computedValue ? " " + computedValue + " 分钟" : "") : floorValue + " h" + (computedValue ? " " + computedValue + " m" : "");
  }
  function timelineOf(happenTimeValue: Value) {
    if (!happenTimeValue) return [];
    var uiValue: DynamicValue = state.ui,
      itemList: Value[] = [];
    return itemList.push({
      cls: "warn",
      title: uiValue.tlTrigger,
      desc: state.formatTime(happenTimeValue.HappenTime) + " · " + state.alarmText(happenTimeValue)
    }), happenTimeValue.work_order_uuid ? itemList.push({
      cls: "",
      title: uiValue.tlOrder,
      desc: uiValue.tlOrderNo + String(happenTimeValue.work_order_uuid).slice(-8)
    }) : itemList.push({
      cls: "",
      title: uiValue.tlNoOrder,
      desc: uiValue.tlNoOrderDesc
    }), state.isCleared(happenTimeValue) ? itemList.push({
      cls: "act",
      title: uiValue.tlRecovered,
      desc: state.formatTime(happenTimeValue.ClearTime)
    }) : itemList.push({
      cls: "act",
      title: uiValue.tlWaiting,
      desc: uiValue.tlCurrent + state.durationOf(happenTimeValue.HappenTime)
    }), itemList;
  }
  function isCleared(clearTimeValue: Value) {
    if (!clearTimeValue || !clearTimeValue.ClearTime) return false;
    var resolvedValue: DynamicValue = computedValue(clearTimeValue.ClearTime);
    return !!resolvedValue.isValid() && resolvedValue.year() > 2007;
  }
  function statusOf(workOrderUuidValue: Value) {
    return state.isCleared(workOrderUuidValue) ? "done" : workOrderUuidValue.work_order_uuid ? "2" : "1";
  }
  function statusText(fieldValue?: DynamicValue) {
    var statusOfValue: DynamicValue = state.statusOf(fieldValue);
    return "done" === statusOfValue ? state.ui.stRestored : "2" === statusOfValue ? state.ui.stProcessing : state.ui.stUnconfirmed;
  }
  function rowKey(deviceUuidValue: Value, fieldValue?: DynamicValue) {
    return (deviceUuidValue.DeviceUuid || "") + "_" + (deviceUuidValue.DataUuid || "") + "_" + fieldValue;
  }
  function selectAlarm(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
    state.selectedAlarm = fieldValue;
    state.selectedKey = state.rowKey(fieldValue, fieldValue2);
    state.detailVisible = true;
  }
  function clickStat(fieldValue?: DynamicValue) {
    state.levelFilter = state.levelFilter === fieldValue ? void 0 : fieldValue;
    state.page = 1;
  }
  function onPageChange(fieldValue?: DynamicValue) {
    state.page = fieldValue;
  }
  function onFilterChange() {
    state.page = 1;
  }
  function resetFilters() {
    state.SelectDevice = [];
    state.SelectAlarmData = [];
    state.levelFilter = void 0;
    state.statusFilter = void 0;
    state.keyword = "";
    state.page = 1;
    state.GetDeviceModelDataList();
    state.QueryAlarmList();
  }
  function quickClear(fieldValue?: DynamicValue, event?: Value) {
    event.stopPropagation();
    state.ClearAlarm(fieldValue);
  }
  function ClearAlarm(deviceUuidValue?: DynamicValue) {
    state.dataSource = [];
    var entityRecord: Record<string, Value> = {
      type: 1,
      update: {
        duid: deviceUuidValue.DeviceUuid,
        uuid: deviceUuidValue.DataUuid
      }
    };
    state.messageShowLoad = true;
    alarmApi.alarmOpt(entityRecord).then(function (response?: Value) {
      isSuccessCode(response.data.code) ? (state.QueryAlarmList(), message.success(state.$t("alarm.current.ClearSuccess"), 3)) : message.error(state.$t("alarm.current.ClearFailed"), 3);
      state.messageShowLoad = false;
    }).catch(function () {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function ShieldAlarm(deviceUuidValue?: DynamicValue, fieldValue?: DynamicValue) {
      var entityRecord: DynamicValue = {
        type: 2,
        update: {
          duid: deviceUuidValue.DeviceUuid,
          uuid: deviceUuidValue.DataUuid,
          AlarmShield: fieldValue
        }
      };
    state.messageShowLoad = true;
    alarmApi.alarmOpt(entityRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) ? (state.QueryAlarmList(), message.success(state.$t("alarm.current.ShieldSuccess"), 3)) : message.error(state.$t("alarm.current.ShieldFailed"), 3);
      state.messageShowLoad = false;
    }).catch(function () {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function CreateMaintenanceRepair(iDValue: Value) {
    state.$router.push({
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
    state.valueData = fieldValue;
    fieldValue ? (state.frontDataZ = [], state.scrollPage = 1, state.dataZ.forEach(function (entryItem?: DynamicValue) {
      entryItem.name.indexOf(fieldValue) >= 0 && state.frontDataZ.push(entryItem);
    }), state.allDataZ = state.frontDataZ, state.frontDataZ = state.frontDataZ.slice(0, 100)) : state.GetDeviceModelDataList();
  }
  function handlePopupScroll(eventInfo: Value) {
    var targetValue: DynamicValue = eventInfo.target,
      computedValue: DynamicValue = targetValue.scrollHeight - targetValue.scrollTop,
      clientHeightValue: DynamicValue = targetValue.clientHeight;
    if (computedValue === 0 && clientHeightValue === 0) state.scrollPage = 1;else {
      if (computedValue < clientHeightValue + 5) {
        state.scrollPage = state.scrollPage + 1;
        var scrollPageValue: DynamicValue = state.scrollPage,
          computedValue2: DynamicValue = state.treePageSize * (scrollPageValue || 1),
          secondaryUuidList: Value[] = [],
          textPayload: DynamicValue = "";
        textPayload = state.dataZ.length > computedValue2 ? computedValue2 : state.dataZ.length;
        state.valueData ? state.allDataZ.forEach(function (entryItem?: DynamicValue, itemIndex?: Value) {
          itemIndex < textPayload && secondaryUuidList.push(entryItem);
        }) : state.dataZ.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
          itemIndex < textPayload && secondaryUuidList.push(entryItem);
        });
        state.frontDataZ = secondaryUuidList;
      }
    }
  }
  function handleExport() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            return state.isLoadExecl = true, state.loadExecl = message.loading(state.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(state.dataSource, state.json_fields, state.exportName.replace(".xls", ""));
          case 5:
            return prevValue.prev = 5, message.destroy(state.loadExecl), state.isLoadExecl = false, prevValue.finish(5);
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
    state.GetDeviceModelDataList();
  }
  function GetDeviceModelDataList() {
    state.AlarmDataTree = [];
    state.dataZ = [];
    state.frontDataZ = [];
    var selectDeviceRecord: Record<string, Value> = {
      SelectDevice: state.SelectDevice,
      getType: 1
    };
    monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response?: DynamicValue) {
      if (isSuccessCode(response.data.code)) {
        for (var numericValue: DynamicValue = 0; numericValue < response.data.list.length; numericValue++) if (void 0 !== response.data.list[numericValue].DataList && null != response.data.list[numericValue].DataList) {
          for (var numericValue2: DynamicValue = 0; numericValue2 < response.data.list[numericValue].DataList.length; numericValue2++) {
            state.dataZ.push(response.data.list[numericValue].DataList[numericValue2]);
            state.AlarmDataTree.push(response.data.list[numericValue].DataList[numericValue2]);
          }
        }
        state.frontDataZ = state.dataZ.slice(0, 100);
      }
    });
  }
  function getMonitorTree() {
    state.deviceTreeData = [];
    monitorApi.monitorTree().then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) && (state.deviceTreeData = response.data.list);
    });
  }
  function QueryAlarmList() {
      var deviceListRecord: Record<string, Value> = {
        deviceList: state.SelectDevice,
        dataList: state.SelectAlarmData
      };
    state.messageShowLoad = true;
    alarmApi.getCurrentAlarmList(deviceListRecord).then(function (response?: DynamicValue) {
      isSuccessCode(response.data.code) && (state.dataSource = response.data.list || [], state.dataSource.length && !state.selectedAlarm && (state.selectedAlarm = state.dataSource[0], state.selectedKey = state.rowKey(state.dataSource[0], 0)), state.dataSource.length || (state.selectedAlarm = null));
      state.messageShowLoad = false;
    }).catch(function () {
      state.messageShowLoad = false;
      message.error(state.$t("loginPage.serverError"), 3);
    });
  }
  function formatDate(selectedValue: Value) {
    return dateUtils.formatDateTimeValue(selectedValue, "yyyy-MM-dd hh:mm:ss");
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
        return state.$t(fieldValue);
      }
    },
    "设备": "DeviceName",
    "告警显示": {
      field: "AlarmMessage",
      callback: function (itemValue?: Value) {
        return state.$t(itemValue);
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
        return state.levelText(entryValue);
      }
    }
  };
  json_fields_en.value = {
    AlarmName: {
      field: "AlarmName",
      callback: function (dataValue?: Value) {
        return state.$t(dataValue);
      }
    },
    DeviceName: "DeviceName",
    AlarmMessage: {
      field: "AlarmMessage",
      callback: function (optionValue?: Value) {
        return state.$t(optionValue);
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
        return state.levelText(resultValue);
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
  watch(() => __getPath(state, "$i18n"), function (newValue: Value, oldValue: Value) {
    "CN" == getLocale() ? state.json_fields = state.json_fields_cn : state.json_fields = state.json_fields_en;
    state.exportName = state.$t("alarm.current.CurrentAlarmReport") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  });
  watch(() => state["filteredAlarms"], function (newValue: Value, oldValue: Value) {
    state.page > Math.max(1, Math.ceil(state.filteredAlarms.length / state.pageSize)) && (state.page = 1);
  });
  onMounted(function () {
    state.getMonitorTree();
    state.GetDeviceModelDataList();
    "CN" == getLocale() ? state.json_fields = state.json_fields_cn : state.json_fields = state.json_fields_en;
    state.exportName = state.$t("alarm.current.CurrentAlarmReport") + "." + dateUtils.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
    state.QueryAlarmList();
    state._tick = setInterval(function () {
      state.nowTick = Date.now();
    }, 1000);
  });
  onActivated(function () {
    state._hasBeenActivated && state.getMonitorTree();
    state._hasBeenActivated = true;
  });
  onBeforeUnmount(function () {
    state._tick && clearInterval(state._tick);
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}
