/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/Maintenance.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { getLocale } from "@/locales";
import { extractList } from "@/utils/response";
import { isSuccessCode } from "@/utils/response";

export function useOpsMaintenanceLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const loading: DynamicValue = ref<Value>(undefined);
  const saving: DynamicValue = ref<Value>(undefined);
  const visible: DynamicValue = ref<Value>(undefined);
  const editing: DynamicValue = ref<Value>(undefined);
  const keyword: DynamicValue = ref<Value>(undefined);
  const status: DynamicValue = ref<Value>(undefined);
  const dataList: DynamicValue = ref<Value>(undefined);
  const devices: DynamicValue = ref<Value>(undefined);
  const deviceTree: DynamicValue = ref<Value>(undefined);
  const archives: DynamicValue = ref<Value>(undefined);
  const organization: DynamicValue = ref<Value>(undefined);
  const users: DynamicValue = ref<Value>(undefined);
  const planTargetType: DynamicValue = ref<Value>(undefined);
  const planTreeKeys: DynamicValue = ref<Value>(undefined);
  const repairTreeKeys: DynamicValue = ref<Value>(undefined);
  const alarmPrefillKey: DynamicValue = ref<Value>(undefined);
  const form: DynamicValue = ref<Value>(undefined);
  const stats: DynamicValue = ref<Value>(undefined);
  const mode: DynamicValue = computed(function () {
    var selectedValue: DynamicValue = state.$route.path || "";
    if (selectedValue.endsWith("/MaintenancePlan")) return "plan";
    if (selectedValue.endsWith("/MaintenanceRepair")) return "repair";
    if (selectedValue.endsWith("/MaintenanceWorkOrder")) return "workOrder";
    if (selectedValue.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
    if (selectedValue.endsWith("/MaintenanceDeviceArchive")) return "archive";
    var endpointMap: DynamicValue = state.$route.name || "";
    return "维保计划" === endpointMap ? "plan" : "维保报修" === endpointMap ? "repair" : "工单管理" === endpointMap ? "workOrder" : "我的工单" === endpointMap ? "myWorkOrder" : "archive";
  });
  const title: DynamicValue = computed(function () {
    return state.translateMaintenanceText(state.$t("maintenance.titles.".concat(state.mode)));
  });
  const createText: DynamicValue = computed(function () {
    return "plan" === state.mode ? state.$t("maintenance.plan.create") : "repair" === state.mode ? state.$t("maintenance.submitRepair") : state.$t("maintenance.create");
  });
  const isManager: DynamicValue = computed(function () {
    return (state.$store.getters["account/roles"] || []).some(function (entryItem?: Value) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const canCreate: DynamicValue = computed(function () {
    return "repair" === state.mode || state.isManager && ["plan", "archive"].includes(state.mode);
  });
  const canEdit: DynamicValue = computed(function () {
    return "myWorkOrder" === state.mode || state.isManager && ["plan", "workOrder", "archive"].includes(state.mode);
  });
  const canDelete: DynamicValue = computed(function () {
    return state.isManager && ["plan", "repair", "workOrder", "archive"].includes(state.mode);
  });
  const canCreateOrder: DynamicValue = computed(function () {
    return state.isManager;
  });
  const needsDevice: DynamicValue = computed(function () {
    return ["plan", "repair", "archive"].includes(state.mode);
  });
  const needsTitle: DynamicValue = computed(function () {
    return ["plan", "repair"].includes(state.mode);
  });
  const needsDescription: DynamicValue = computed(function () {
    return ["repair", "myWorkOrder"].includes(state.mode);
  });
  const needsRemark: DynamicValue = computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(state.mode);
  });
  const showStatusField: DynamicValue = computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(state.mode);
  });
  const statusOptions: DynamicValue = computed(function () {
    return ({
      plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
      repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
      workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
    } as Record<string, Value>)[state.mode].map(function (entryItem?: DynamicValue) {
      return {
        value: entryItem[0],
        label: state.$t(entryItem[1])
      };
    });
  });
  const maintenanceUnits: DynamicValue = computed(function () {
    return ["day", "week", "month", "year"].map(function (entryItem?: DynamicValue) {
      return {
        value: entryItem,
        label: state.$t("maintenance.units.".concat(entryItem))
      };
    });
  });
  const summaryItems: DynamicValue = computed(function () {
    var selectedValue: DynamicValue = "US" === String(state.$i18n && getLocale() || "").toUpperCase() ? {
      active_plans: "Active Plans",
      pending_repairs: "Pending Repairs",
      open_orders: "Open Work Orders",
      overdue_plans: "Overdue Plans"
    } : {
      active_plans: "启用计划",
      pending_repairs: "待处理报修",
      open_orders: "未完成工单",
      overdue_plans: "逾期计划"
    };
    return Object.keys(selectedValue).map(function (entryItem?: DynamicValue) {
      return {
        key: entryItem,
        label: selectedValue[entryItem]
      };
    });
  });
  const deviceMap: DynamicValue = computed(function () {
    var resultRecord: Value = {};
    state.devices.forEach(function (entryItem?: DynamicValue) {
      entryItem.uuid && (resultRecord[entryItem.uuid] = {
        uuid: entryItem.uuid,
        name: entryItem.name
      });
    });
    var handleAction: DynamicValue = function (itemValue?: Value) {
      (itemValue || []).forEach(function (entryItem?: DynamicValue) {
        entryItem.value && entryItem.value.type === 1 && entryItem.key && (resultRecord[entryItem.key] = {
          uuid: entryItem.key,
          name: entryItem.text
        });
        handleAction(entryItem.children);
      });
    };
    return handleAction(state.deviceTree), resultRecord;
  });
  const actionColumn: DynamicValue = computed(function () {
    return {
      title: state.$t("maintenance.fields.actions"),
      key: "actions",
      scopedSlots: {
        customRender: "actions"
      }
    };
  });
  const columns: DynamicValue = computed(function () {
    var itemList: Value[] = [{
      title: state.$t("maintenance.fields.device"),
      dataIndex: "device_name",
      key: "device_name"
    }, {
      title: state.$t("maintenance.fields.title"),
      dataIndex: "title",
      key: "title",
      scopedSlots: {
        customRender: "maintenanceTitle"
      }
    }, {
      title: state.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }];
    return "plan" === state.mode ? [{
      title: state.$t("maintenance.plan.organization"),
      dataIndex: "organization_name",
      key: "organization_name"
    }, {
      title: state.$t("maintenance.plan.planName"),
      dataIndex: "title",
      key: "title",
      scopedSlots: {
        customRender: "maintenanceTitle"
      }
    }, {
      title: state.$t("maintenance.plan.target"),
      dataIndex: "target_name",
      key: "target_name"
    }, {
      title: state.$t("maintenance.plan.cycle"),
      dataIndex: "cycle_value",
      key: "cycle_value",
      scopedSlots: {
        customRender: "planCycle"
      }
    }, {
      title: state.$t("maintenance.plan.startDate"),
      dataIndex: "start_date",
      key: "start_date"
    }, {
      title: state.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }, state.actionColumn] : "repair" === state.mode ? ([] as Value[]).concat(itemList, [{
      title: state.$t("maintenance.fields.reporter"),
      dataIndex: "reporter_name",
      key: "reporter_name"
    }, {
      title: state.$t("maintenance.fields.priority"),
      dataIndex: "priority",
      key: "priority",
      scopedSlots: {
        customRender: "priority"
      }
    }, state.actionColumn]) : "workOrder" === state.mode || "myWorkOrder" === state.mode ? ([] as Value[]).concat(itemList, [{
      title: state.$t("maintenance.fields.nextDate"),
      dataIndex: "scheduled_date",
      key: "scheduled_date"
    }, {
      title: state.$t("maintenance.fields.dispatcher"),
      dataIndex: "dispatcher_name",
      key: "dispatcher_name",
      scopedSlots: {
        customRender: "dispatcher"
      }
    }, {
      title: state.$t("maintenance.fields.assignee"),
      dataIndex: "assignee_name",
      key: "assignee_name"
    }, {
      title: state.$t("maintenance.fields.alarm"),
      dataIndex: "alarm_count",
      key: "alarm_count",
      scopedSlots: {
        customRender: "alarms"
      }
    }, state.actionColumn]) : [{
      title: state.$t("maintenance.fields.device"),
      dataIndex: "device_name",
      key: "device_name"
    }, {
      title: state.$t("maintenance.fields.manufacturer"),
      dataIndex: "manufacturer",
      key: "manufacturer"
    }, {
      title: state.$t("maintenance.fields.model"),
      dataIndex: "model",
      key: "model"
    }, {
      title: state.$t("maintenance.fields.serialNumber"),
      dataIndex: "serial_number",
      key: "serial_number"
    }, {
      title: state.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }, state.actionColumn];
  });
  function loadOptions() {
    Promise.all([maintenanceApi.actiona.options(), monitorApi.monitorTree().catch(function () {
      return {
        data: {}
      };
    })]).then(function (fieldValue?: DynamicValue) {
      var computedValue: DynamicValue = toPair<Value>(fieldValue, 2),
        memberValue: DynamicValue = computedValue[0],
        memberValue2: DynamicValue = computedValue[1],
        selectedValue: DynamicValue = memberValue.data || {},
        selectedValue2: DynamicValue = selectedValue.data && !Array.isArray(selectedValue.data) ? selectedValue.data : selectedValue.list && !Array.isArray(selectedValue.list) ? selectedValue.list : selectedValue;
      if (selectedValue2) {
        state.devices = selectedValue2.devices || [];
        var selectedValue3: DynamicValue = memberValue2 && memberValue2.data ? memberValue2.data : {},
          selectedValue4: DynamicValue = isSuccessCode(selectedValue3.code) && Array.isArray(selectedValue3.list) ? selectedValue3.list : selectedValue2.device_tree || [];
        state.deviceTree = state.decorateDeviceTree(selectedValue4);
        state.archives = selectedValue2.archives || [];
        state.organization = selectedValue2.organization || {};
        state.users = selectedValue2.users || [];
        state.applyAlarmPrefill(true);
      }
    });
  }
  function applyAlarmPrefill() {
    var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    if ("repair" === state.mode) {
      var selectedValue2: DynamicValue = state.$route.query || {},
        stringValue: DynamicValue = String(selectedValue2.alarm_id || "");
      if (stringValue) {
        if ("1" === selectedValue2.alarm_prefill) {
          var stringValue2: DynamicValue = String(selectedValue2.device_uuid || ""),
            derivedList: DynamicValue = "".concat(stringValue, ":").concat(stringValue2);
          if ((selectedValue || state.alarmPrefillKey !== derivedList) && (!(selectedValue && state.form.alarm_id === stringValue && stringValue2 && state.form.device_uuids && state.form.device_uuids.length) || state.form.device_uuids.includes(stringValue2))) {
            if (state.form.alarm_id !== stringValue) {
              state.form = {
                uuid: "",
                device_uuid: "",
                device_name: "",
                target_type: "device_list",
                target_uuid: "",
                target_name: "",
                archive_uuid: "",
                archive_name: "",
                device_uuids: [],
                device_names: [],
                images: [],
                alarm_id: "",
                title: "",
                description: "",
                warranty_value: 0,
                warranty_unit: "day",
                cycle_value: 1,
                cycle_unit: "day",
                cycle_type: "month",
                start_date: "",
                next_date: "",
                scheduled_date: "",
                stop_on_expire: true,
                dispatch_advance_value: 1,
                dispatch_advance_unit: "day",
                priority: "medium",
                status: "",
                assignee_uuid: "",
                assignee_name: "",
                reporter_name: "",
                manufacturer: "",
                model: "",
                serial_number: "",
                install_date: "",
                expire_date: "",
                remark: ""
              };
              state.editing = false;
              var selectedValue3: DynamicValue = state.$store.getters["account/user"] || {};
              state.form.reporter_name = selectedValue3.name || selectedValue3.Name || selectedValue3.username || selectedValue3.Username || "";
            }
            if (state.form.alarm_id = stringValue, !stringValue2) return state.alarmPrefillKey = derivedList, state.visible = true, void state.clearAlarmPrefillQuery(selectedValue2);
            var selectedValue4: DynamicValue = state.deviceMap[stringValue2] || {
              uuid: stringValue2,
              name: String(selectedValue2.device_name || "")
            };
            state.form.target_type = "device_list";
            state.form.target_uuid = selectedValue4.uuid;
            state.form.target_name = selectedValue4.name;
            state.form.device_uuid = selectedValue4.uuid;
            state.form.device_name = selectedValue4.name;
            state.form.device_uuids = [selectedValue4.uuid];
            state.form.device_names = selectedValue4.name ? [selectedValue4.name] : [];
            state.repairTreeKeys = [selectedValue4.uuid];
            state.alarmPrefillKey = derivedList;
            state.visible = true;
            state.clearAlarmPrefillQuery(selectedValue2);
          }
        } else state.clearAlarmPrefillQuery(selectedValue2);
      }
    }
  }
  function clearAlarmPrefillQuery(fieldValue: Value) {
    var computedValue: DynamicValue = mergeRecords({}, fieldValue);
    delete computedValue.alarm_id;
    delete computedValue.device_uuid;
    delete computedValue.device_name;
    delete computedValue.alarm_prefill;
    state.$router.replace({
      path: state.$route.path,
      query: computedValue
    });
  }
  function load() {
    state.loading = true;
    var keywordRecord: Record<string, Value> = {
      keyword: state.keyword,
      status: state.status || ""
    };
    "plan" === state.mode && (keywordRecord.target_type = state.planTargetType || "");
    var archiveListValue: DynamicValue = maintenanceApi.actiona.archiveList;
    "plan" === state.mode && (archiveListValue = maintenanceApi.actiona.planList);
    "repair" === state.mode && (archiveListValue = maintenanceApi.actiona.repairList);
    "workOrder" === state.mode && (archiveListValue = maintenanceApi.actiona.workOrderList);
    "myWorkOrder" === state.mode && (archiveListValue = maintenanceApi.actiona.myWorkOrderList);
    archiveListValue(keywordRecord).then(function (response?: Value) {
      var selectedValue: DynamicValue = response.data || {};
      state.dataList = extractList(selectedValue);
    }).finally(function () {
      state.loading = false;
    });
  }
  function loadStats() {
    maintenanceApi.actiona.stats().then(function (response?: DynamicValue) {
      var selectedValue: DynamicValue = response.data || {},
        selectedValue2: DynamicValue = selectedValue.data && !Array.isArray(selectedValue.data) ? selectedValue.data : selectedValue;
      state.stats = mergeRecords(mergeRecords({}, state.stats), selectedValue2 || {});
    }).catch(function () {});
  }
  function openCreate() {
    if (state.editing = false, state.form = {
      uuid: "",
      device_uuid: "",
      device_name: "",
      target_type: "device_list",
      target_uuid: "",
      target_name: "",
      archive_uuid: "",
      archive_name: "",
      device_uuids: [],
      device_names: [],
      images: [],
      alarm_id: "",
      title: "",
      description: "",
      warranty_value: 0,
      warranty_unit: "day",
      cycle_value: 1,
      cycle_unit: "day",
      cycle_type: "month",
      start_date: "",
      next_date: "",
      scheduled_date: "",
      stop_on_expire: true,
      dispatch_advance_value: 1,
      dispatch_advance_unit: "day",
      priority: "medium",
      status: "",
      assignee_uuid: "",
      assignee_name: "",
      reporter_name: "",
      manufacturer: "",
      model: "",
      serial_number: "",
      install_date: "",
      expire_date: "",
      remark: ""
    }, state.planTreeKeys = [], state.repairTreeKeys = [], "repair" === state.mode) {
      var selectedValue: DynamicValue = state.$store.getters["account/user"] || {};
      state.form.reporter_name = selectedValue.name || selectedValue.Name || selectedValue.username || selectedValue.Username || "";
    }
    state.form.status = state.statusOptions[0] && state.statusOptions[0].value;
    "plan" === state.mode && (state.form.start_date = computedValue().format("YYYY-MM-DD"), state.form.next_date = state.form.start_date);
    state.visible = true;
  }
  function openEdit(imagesValue: Value) {
    state.editing = true;
    state.form = mergeRecords(mergeRecords({}, {
      uuid: "",
      device_uuid: "",
      device_name: "",
      target_type: "device_list",
      target_uuid: "",
      target_name: "",
      archive_uuid: "",
      archive_name: "",
      device_uuids: [],
      device_names: [],
      images: [],
      alarm_id: "",
      title: "",
      description: "",
      warranty_value: 0,
      warranty_unit: "day",
      cycle_value: 1,
      cycle_unit: "day",
      cycle_type: "month",
      start_date: "",
      next_date: "",
      scheduled_date: "",
      stop_on_expire: true,
      dispatch_advance_value: 1,
      dispatch_advance_unit: "day",
      priority: "medium",
      status: "",
      assignee_uuid: "",
      assignee_name: "",
      reporter_name: "",
      manufacturer: "",
      model: "",
      serial_number: "",
      install_date: "",
      expire_date: "",
      remark: ""
    }), imagesValue);
    state.form.images = state.parseImages(imagesValue.images);
    "plan" === state.mode ? (state.form.target_type = imagesValue.target_type || "device_list", state.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", state.form.target_name = imagesValue.target_name || imagesValue.device_name || "", state.form.device_uuids = state.parseList(imagesValue.device_uuids), "device_list" === state.form.target_type && state.form.device_uuids.length === 0 && state.form.target_uuid && (state.form.device_uuids = [state.form.target_uuid]), state.form.device_names = state.parseList(imagesValue.device_names), "device_list" === state.form.target_type && state.form.device_names.length === 0 && state.form.target_name && (state.form.device_names = [state.form.target_name]), state.planTreeKeys = state.form.device_uuids.slice(), "device_archive" === state.form.target_type && (state.planTreeKeys = []), state.form.start_date = imagesValue.start_date || imagesValue.next_date || "", state.form.warranty_value = Number(imagesValue.warranty_value || 0), state.form.cycle_value = Number(imagesValue.cycle_value || 1), state.form.dispatch_advance_value = Number(imagesValue.dispatch_advance_value || 1)) : "repair" === state.mode && (state.form.target_type = imagesValue.target_type || "device_list", state.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", state.form.target_name = imagesValue.target_name || imagesValue.device_name || "", state.form.device_uuids = state.parseList(imagesValue.device_uuids), state.form.device_uuids.length === 0 && state.form.device_uuid && (state.form.device_uuids = [state.form.device_uuid]), state.repairTreeKeys = "device_list" === state.form.target_type ? state.form.device_uuids.slice() : []);
    state.visible = true;
  }
  function syncDevice(entryValue: Value) {
    var findValue: DynamicValue = state.devices.find(function (entryItem?: DynamicValue) {
      return entryItem.uuid === entryValue;
    });
    state.form.device_name = findValue ? findValue.name : "";
  }
  function syncAssignee(dataValue: Value) {
    var findValue: DynamicValue = state.users.find(function (entryItem?: DynamicValue) {
      return entryItem.uuid === dataValue;
    });
    state.form.assignee_name = findValue ? findValue.name || findValue.username : "";
  }
  function onPlanTargetTypeChange() {
    state.form.target_uuid = "";
    state.form.target_name = "";
    state.form.device_uuids = [];
    state.form.device_names = [];
    state.planTreeKeys = [];
    state.form.device_uuid = "";
    state.form.device_name = "";
    state.form.archive_uuid = "";
    state.form.archive_name = "";
  }
  function syncPlanTarget(optionValue: Value) {
    if ("device_archive" === state.form.target_type) {
      var findValue: DynamicValue = state.archives.find(function (entryItem?: DynamicValue) {
        return entryItem.uuid === optionValue;
      });
      state.form.archive_uuid = findValue ? findValue.uuid : "";
      state.form.archive_name = findValue ? findValue.device_name : "";
      state.form.target_name = findValue ? findValue.device_name : "";
      state.form.device_uuid = findValue ? findValue.device_uuid : "";
      state.form.device_name = findValue ? findValue.device_name : "";
    } else {
      var findValue2: DynamicValue = state.devices.find(function (entryItem?: DynamicValue) {
        return entryItem.uuid === optionValue;
      });
      state.form.device_uuid = findValue2 ? findValue2.uuid : "";
      state.form.device_name = findValue2 ? findValue2.name : "";
      state.form.target_name = findValue2 ? findValue2.name : "";
      state.form.archive_uuid = "";
      state.form.archive_name = "";
    }
  }
  function syncPlanTargets(inputValue: Value) {
      var getSelectedDeviceUuidsValue: DynamicValue = state.getSelectedDeviceUuids(inputValue),
      derivedList: DynamicValue = getSelectedDeviceUuidsValue.map(function (entryItem?: DynamicValue) {
        return state.deviceMap[entryItem];
      }).filter(Boolean).map(function (entryItem?: DynamicValue) {
        return entryItem.name;
      });
    state.form.device_uuids = getSelectedDeviceUuidsValue;
    state.form.device_names = derivedList;
    state.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
    state.form.target_name = derivedList.join(", ");
    state.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
    state.form.device_name = derivedList[0] || "";
  }
  function onRepairTargetTypeChange() {
    state.form.target_uuid = "";
    state.form.target_name = "";
    state.form.archive_uuid = "";
    state.form.archive_name = "";
    state.form.device_uuid = "";
    state.form.device_name = "";
    state.form.device_uuids = [];
    state.form.device_names = [];
    state.repairTreeKeys = [];
  }
  function syncRepairTargets(resultValue: Value) {
      var getSelectedDeviceUuidsValue: DynamicValue = state.getSelectedDeviceUuids(resultValue),
      derivedList: DynamicValue = getSelectedDeviceUuidsValue.map(function (entryItem?: DynamicValue) {
        return state.deviceMap[entryItem];
      }).filter(Boolean).map(function (entryItem?: DynamicValue) {
        return entryItem.name;
      });
    state.form.device_uuids = getSelectedDeviceUuidsValue;
    state.form.device_names = derivedList;
    state.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
    state.form.device_name = derivedList[0] || "";
    state.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
    state.form.target_name = derivedList.join(", ");
    state.form.archive_uuid = "";
    state.form.archive_name = "";
  }
  function syncRepairArchive(cellValue: Value) {
    var findValue: DynamicValue = state.archives.find(function (entryItem?: DynamicValue) {
      return entryItem.uuid === cellValue;
    });
    state.form.archive_uuid = findValue ? findValue.uuid : "";
    state.form.archive_name = findValue ? findValue.device_name : "";
    state.form.target_uuid = findValue ? findValue.uuid : "";
    state.form.target_name = findValue ? findValue.device_name : "";
    state.form.device_uuid = findValue ? findValue.device_uuid : "";
    state.form.device_name = findValue ? findValue.device_name : "";
    state.form.device_uuids = findValue && findValue.device_uuid ? [findValue.device_uuid] : [];
    state.form.device_names = findValue && findValue.device_name ? [findValue.device_name] : [];
    state.repairTreeKeys = [];
  }
  function parseImages(rowValue: Value) {
    if (Array.isArray(rowValue)) return rowValue;
    if (!rowValue) return [];
    try {
      var parsedData: DynamicValue = JSON.parse(rowValue);
      return Array.isArray(parsedData) ? parsedData : [];
    } catch (localValue: Value) {
      return [];
    }
  }
  function beforeRepairUpload(recordItem?: DynamicValue) {
      var normalizedText: DynamicValue = String(recordItem.type || "").toLowerCase(),
      popValue: Value = String(recordItem.name || "").toLowerCase().split(".").pop();
    if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return message.error(state.$t("maintenance.repair.invalidImageType")), false;
    if (recordItem.size > 5242880) return message.error(state.$t("maintenance.repair.invalidImageSize")), false;
    if (state.form.images.length >= 5) return message.warning(state.$t("maintenance.repair.maxImages")), false;
    var fileReaderInstance: DynamicValue = new FileReader();
    return fileReaderInstance.onload = function (event?: Value) {
      state.form.images.length < 5 && state.form.images.push({
        name: recordItem.name,
        url: event.target.result
      });
    }, fileReaderInstance.onerror = function () {
      return message.error(state.$t("maintenance.repair.imageReadFailed"));
    }, fileReaderInstance.readAsDataURL(recordItem), false;
  }
  function removeRepairImage(payloadValue: Value) {
    state.form.images.splice(payloadValue, 1);
  }
  function decorateDeviceTree(fieldValue?: DynamicValue) {
    return (fieldValue || []).map(function (entryItem?: DynamicValue) {
      return mergeRecords(mergeRecords({}, entryItem), {}, {
        children: state.decorateDeviceTree(entryItem.children)
      });
    });
  }
  function getSelectedDeviceUuids(fieldValue?: DynamicValue) {
    var valueSet: DynamicValue = new Set(Array.isArray(fieldValue) ? fieldValue : []),
      secondaryUuidList: Value[] = [],
      resultRecord: DynamicValue = {},
      handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
        (fieldValue || []).forEach(function (entryItem?: DynamicValue) {
          (entryItem.value || {}).type === 1 && entryItem.key && !resultRecord[entryItem.key] && (resultRecord[entryItem.key] = true, secondaryUuidList.push(entryItem.key));
          handleAction(entryItem.children);
        });
      },
      handleAction2: DynamicValue = function (fieldValue?: DynamicValue) {
        (fieldValue || []).forEach(function (entryItem?: DynamicValue) {
          valueSet.has(entryItem.key) && (entryItem.value && entryItem.value.type === 1 ? resultRecord[entryItem.key] || (resultRecord[entryItem.key] = true, secondaryUuidList.push(entryItem.key)) : handleAction(entryItem.children));
          handleAction2(entryItem.children);
        });
      };
    return handleAction2(state.deviceTree), secondaryUuidList;
  }
  function parseList(fieldValue?: DynamicValue) {
    if (Array.isArray(fieldValue)) return fieldValue;
    if (!fieldValue) return [];
    try {
      var parsedData: DynamicValue = JSON.parse(fieldValue);
      return Array.isArray(parsedData) ? parsedData : [fieldValue];
    } catch (fieldValue) {
      return String(fieldValue).split(",").map(function (entryItem?: DynamicValue) {
        return entryItem.trim();
      }).filter(Boolean);
    }
  }
  function datePickerValue(fieldValue?: DynamicValue) {
    return fieldValue ? computedValue(fieldValue, "YYYY-MM-DD") : null;
  }
  function onDateChange(fieldValue?: DynamicValue, formatValue?: Value) {
    state.form[fieldValue] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
    "start_date" !== fieldValue || state.form.next_date || (state.form.next_date = state.form.start_date);
  }
  function save() {
    if (("plan" !== state.mode || state.validatePlan()) && ("repair" !== state.mode || state.validateRepair())) {
      var fieldValue: DynamicValue;
      state.saving = true;
      "plan" === state.mode && (fieldValue = state.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
      "repair" === state.mode && (fieldValue = maintenanceApi.actiona.repairAdd);
      "workOrder" === state.mode && (fieldValue = maintenanceApi.actiona.workOrderEdit);
      "myWorkOrder" === state.mode && (fieldValue = maintenanceApi.actiona.myWorkOrderEdit);
      "archive" === state.mode && (fieldValue = state.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
      "plan" === state.mode && (state.form.next_date = state.form.start_date, state.form.cycle_type = "".concat(state.form.cycle_value).concat(state.form.cycle_unit));
      var computedValue: DynamicValue = mergeRecords({}, state.form);
      "plan" === state.mode && (computedValue.device_uuids = JSON.stringify(state.form.device_uuids || []), computedValue.device_names = JSON.stringify(state.form.device_names || []));
      "repair" === state.mode && (computedValue.alarm_id = state.form.alarm_id ? Number(state.form.alarm_id) : 0, computedValue.device_uuids = JSON.stringify(state.form.device_uuids || []), computedValue.device_names = JSON.stringify(state.form.device_names || []), computedValue.images = JSON.stringify(state.form.images || []));
      fieldValue(computedValue).then(function () {
        message.success(state.$t("maintenance.saveSuccess"));
        state.visible = false;
        state.load();
        state.loadStats();
      }).catch(function () {
        message.error(state.$t("maintenance.saveFailed"));
      }).finally(function () {
        state.saving = false;
      });
    }
  }
  function validatePlan() {
    var selectedValue: DynamicValue = "device_list" === state.form.target_type ? state.form.device_uuids && state.form.device_uuids.length > 0 : state.form.target_uuid;
    return state.form.title && selectedValue && state.form.start_date ? !(!state.form.cycle_value || state.form.cycle_value < 1) || (message.warning(state.$t("maintenance.plan.invalidCycle")), false) : (message.warning(state.$t("maintenance.plan.requiredFields")), false);
  }
  function validateRepair() {
    return !!(("device_archive" === state.form.target_type ? Boolean(state.form.target_uuid) : Boolean(state.form.device_uuids && state.form.device_uuids.length)) && String(state.form.title || "").trim() && String(state.form.description || "").trim() && String(state.form.reporter_name || "").trim()) || (message.warning(state.$t("maintenance.repair.requiredFields")), false);
  }
  function remove(recordData: Value) {
    var fieldValue: DynamicValue;
    "plan" === state.mode && (fieldValue = maintenanceApi.actiona.planDelete);
    "repair" === state.mode && (fieldValue = maintenanceApi.actiona.repairDelete);
    "workOrder" === state.mode && (fieldValue = maintenanceApi.actiona.workOrderDelete);
    "archive" === state.mode && (fieldValue = maintenanceApi.actiona.archiveDelete);
    fieldValue({
      uuid: recordData.uuid
    }).then(function (response?: DynamicValue) {
      var selectedValue: DynamicValue = response && response.data ? Number(response.data.code) : -1;
      if (![0, 200].includes(selectedValue)) throw new Error("maintenance delete failed");
      message.success(state.$t("maintenance.deleteSuccess"));
      state.load();
      state.loadStats();
    }).catch(function () {
      message.error(state.$t("maintenance.deleteFailed"));
    });
  }
  function canDeleteRecord(workOrderUuidValue: Value) {
    return !!state.canDelete && ("repair" !== state.mode || !workOrderUuidValue.work_order_uuid);
  }
  function createOrder(recordItem: Value) {
    confirm({
      title: state.$t("maintenance.createOrder"),
      content: state.$t("maintenance.confirmCreateOrder"),
      onOk: function () {
        return maintenanceApi.actiona.repairCreateOrder({
          uuid: recordItem.uuid
        }).then(function () {
          message.success(state.$t("maintenance.orderCreated"));
          state.load();
          state.loadStats();
        }).catch(function () {
          message.error(state.$t("maintenance.createOrderFailed"));
        });
      }
    });
  }
  function alarmSummary(alarmsValue: Value) {
    return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (entryItem?: DynamicValue) {
      return entryItem && "object" === typeOfValue(entryItem) ? state.translateMaintenanceText(entryItem.alarm_name || entryItem.alarm_message || entryItem.name || entryItem.message || entryItem.title) : state.translateMaintenanceText(entryItem);
    }).filter(Boolean).join(", ");
  }
  function dispatcherLabel(fieldValue?: DynamicValue) {
    return fieldValue ? "system" === fieldValue ? state.$t("maintenance.dispatcher.system") : fieldValue : "-";
  }
  function translateMaintenanceText(fieldValue?: DynamicValue) {
    var extractMaintenanceTextValue: DynamicValue = state.extractMaintenanceText(fieldValue);
    return extractMaintenanceTextValue ? state.$te(extractMaintenanceTextValue) && state.extractMaintenanceText(state.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
  }
  function extractMaintenanceText(mapValue: Value) {
    var cachedComponentState: DynamicValue = state;
    if (null == mapValue) return "";
    if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
    if (Array.isArray(mapValue)) return mapValue.map(function (entryItem?: DynamicValue) {
      return cachedComponentState.extractMaintenanceText(entryItem);
    }).filter(Boolean).join(", ");
    if ("object" === typeOfValue(mapValue)) for (var numericValue: DynamicValue = 0, aiProviders: DynamicValue = [state.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < aiProviders.length; numericValue++) {
      var numericValueValue: DynamicValue = aiProviders[numericValue];
      if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
        var extractMaintenanceTextValue: DynamicValue = state.extractMaintenanceText(mapValue[numericValueValue]);
        if (extractMaintenanceTextValue) return extractMaintenanceTextValue;
      }
    }
    return "";
  }
  function statusLabel(fieldValue?: DynamicValue) {
    var findValue: DynamicValue = state.statusOptions.find(function (entryItem?: DynamicValue) {
      return entryItem.value === fieldValue;
    });
    return findValue ? findValue.label : fieldValue;
  }
  function cycleLabel(fieldValue?: DynamicValue) {
    return state.$t("maintenance.cycle.".concat(fieldValue));
  }
  function planCycleLabel(cycleValueValue: Value) {
    if (!cycleValueValue) return "";
    var selectedValue: DynamicValue = cycleValueValue.cycle_value || 0,
      selectedValue2: DynamicValue = cycleValueValue.cycle_unit || "day";
    return "".concat(selectedValue, " ").concat(state.$t("maintenance.units.".concat(selectedValue2)));
  }
  function statusColor(fieldValue?: DynamicValue) {
    return ({
      active: "green",
      assigned: "blue",
      in_progress: "orange",
      closed: "green",
      paused: "orange",
      pending: "gold",
      disabled: "grey",
      scrapped: "red"
    } as Record<string, Value>)[fieldValue] || "blue";
  }
  function priorityLabel(fieldValue?: DynamicValue) {
    return state.$t("maintenance.priority.".concat(fieldValue));
  }
  function priorityColor(fieldValue?: DynamicValue) {
    return ({
      low: "green",
      medium: "orange",
      high: "red"
    } as Record<string, Value>)[fieldValue] || "blue";
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
    get loading() {return loading.value;},
    set loading(v: Value) {loading.value = v;},
    get saving() {return saving.value;},
    set saving(v: Value) {saving.value = v;},
    get visible() {return visible.value;},
    set visible(v: Value) {visible.value = v;},
    get editing() {return editing.value;},
    set editing(v: Value) {editing.value = v;},
    get keyword() {return keyword.value;},
    set keyword(v: Value) {keyword.value = v;},
    get status() {return status.value;},
    set status(v: Value) {status.value = v;},
    get dataList() {return dataList.value;},
    set dataList(v: Value) {dataList.value = v;},
    get devices() {return devices.value;},
    set devices(v: Value) {devices.value = v;},
    get deviceTree() {return deviceTree.value;},
    set deviceTree(v: Value) {deviceTree.value = v;},
    get archives() {return archives.value;},
    set archives(v: Value) {archives.value = v;},
    get organization() {return organization.value;},
    set organization(v: Value) {organization.value = v;},
    get users() {return users.value;},
    set users(v: Value) {users.value = v;},
    get planTargetType() {return planTargetType.value;},
    set planTargetType(v: Value) {planTargetType.value = v;},
    get planTreeKeys() {return planTreeKeys.value;},
    set planTreeKeys(v: Value) {planTreeKeys.value = v;},
    get repairTreeKeys() {return repairTreeKeys.value;},
    set repairTreeKeys(v: Value) {repairTreeKeys.value = v;},
    get alarmPrefillKey() {return alarmPrefillKey.value;},
    set alarmPrefillKey(v: Value) {alarmPrefillKey.value = v;},
    get form() {return form.value;},
    set form(v: Value) {form.value = v;},
    get stats() {return stats.value;},
    set stats(v: Value) {stats.value = v;},
    get mode() {return mode.value;},
    get title() {return title.value;},
    get createText() {return createText.value;},
    get isManager() {return isManager.value;},
    get canCreate() {return canCreate.value;},
    get canEdit() {return canEdit.value;},
    get canDelete() {return canDelete.value;},
    get canCreateOrder() {return canCreateOrder.value;},
    get needsDevice() {return needsDevice.value;},
    get needsTitle() {return needsTitle.value;},
    get needsDescription() {return needsDescription.value;},
    get needsRemark() {return needsRemark.value;},
    get showStatusField() {return showStatusField.value;},
    get statusOptions() {return statusOptions.value;},
    get maintenanceUnits() {return maintenanceUnits.value;},
    get summaryItems() {return summaryItems.value;},
    get deviceMap() {return deviceMap.value;},
    get actionColumn() {return actionColumn.value;},
    get columns() {return columns.value;},
    loadOptions: loadOptions,
    applyAlarmPrefill: applyAlarmPrefill,
    clearAlarmPrefillQuery: clearAlarmPrefillQuery,
    load: load,
    loadStats: loadStats,
    openCreate: openCreate,
    openEdit: openEdit,
    syncDevice: syncDevice,
    syncAssignee: syncAssignee,
    onPlanTargetTypeChange: onPlanTargetTypeChange,
    syncPlanTarget: syncPlanTarget,
    syncPlanTargets: syncPlanTargets,
    onRepairTargetTypeChange: onRepairTargetTypeChange,
    syncRepairTargets: syncRepairTargets,
    syncRepairArchive: syncRepairArchive,
    parseImages: parseImages,
    beforeRepairUpload: beforeRepairUpload,
    removeRepairImage: removeRepairImage,
    decorateDeviceTree: decorateDeviceTree,
    getSelectedDeviceUuids: getSelectedDeviceUuids,
    parseList: parseList,
    datePickerValue: datePickerValue,
    onDateChange: onDateChange,
    save: save,
    validatePlan: validatePlan,
    validateRepair: validateRepair,
    remove: remove,
    canDeleteRecord: canDeleteRecord,
    createOrder: createOrder,
    alarmSummary: alarmSummary,
    dispatcherLabel: dispatcherLabel,
    translateMaintenanceText: translateMaintenanceText,
    extractMaintenanceText: extractMaintenanceText,
    statusLabel: statusLabel,
    cycleLabel: cycleLabel,
    planCycleLabel: planCycleLabel,
    statusColor: statusColor,
    priorityLabel: priorityLabel,
    priorityColor: priorityColor
  };
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  loading.value = false;
  saving.value = false;
  visible.value = false;
  editing.value = false;
  keyword.value = "";
  status.value = void 0;
  dataList.value = [];
  devices.value = [];
  deviceTree.value = [];
  archives.value = [];
  organization.value = {};
  users.value = [];
  planTargetType.value = void 0;
  planTreeKeys.value = [];
  repairTreeKeys.value = [];
  alarmPrefillKey.value = "";
  form.value = {
    uuid: "",
    device_uuid: "",
    device_name: "",
    target_type: "device_list",
    target_uuid: "",
    target_name: "",
    archive_uuid: "",
    archive_name: "",
    device_uuids: [],
    device_names: [],
    images: [],
    alarm_id: "",
    title: "",
    description: "",
    warranty_value: 0,
    warranty_unit: "day",
    cycle_value: 1,
    cycle_unit: "day",
    cycle_type: "month",
    start_date: "",
    next_date: "",
    scheduled_date: "",
    stop_on_expire: true,
    dispatch_advance_value: 1,
    dispatch_advance_unit: "day",
    priority: "medium",
    status: "",
    assignee_uuid: "",
    assignee_name: "",
    reporter_name: "",
    manufacturer: "",
    model: "",
    serial_number: "",
    install_date: "",
    expire_date: "",
    remark: ""
  };
  stats.value = {
    active_plans: 0,
    pending_repairs: 0,
    open_orders: 0,
    overdue_plans: 0
  };
  watch(() => __getPath(state, "$route.path"), function (newValue: Value, oldValue: Value) {
    state.status = void 0;
    state.form = {
      uuid: "",
      device_uuid: "",
      device_name: "",
      target_type: "device_list",
      target_uuid: "",
      target_name: "",
      archive_uuid: "",
      archive_name: "",
      device_uuids: [],
      device_names: [],
      images: [],
      alarm_id: "",
      title: "",
      description: "",
      warranty_value: 0,
      warranty_unit: "day",
      cycle_value: 1,
      cycle_unit: "day",
      cycle_type: "month",
      start_date: "",
      next_date: "",
      scheduled_date: "",
      stop_on_expire: true,
      dispatch_advance_value: 1,
      dispatch_advance_unit: "day",
      priority: "medium",
      status: "",
      assignee_uuid: "",
      assignee_name: "",
      reporter_name: "",
      manufacturer: "",
      model: "",
      serial_number: "",
      install_date: "",
      expire_date: "",
      remark: ""
    };
    state.planTreeKeys = [];
    state.repairTreeKeys = [];
    state.alarmPrefillKey = "";
    state.applyAlarmPrefill();
    state.load();
    state.loadStats();
  });
  watch(() => __getPath(state, "$route.query"), function (newValue: Value, oldValue: Value) {
    state.applyAlarmPrefill();
  });
  (() => {
    state.loadOptions();
    state.load();
    state.loadStats();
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
    loading,
    saving,
    visible,
    editing,
    keyword,
    status,
    dataList,
    devices,
    deviceTree,
    archives,
    organization,
    users,
    planTargetType,
    planTreeKeys,
    repairTreeKeys,
    alarmPrefillKey,
    form,
    stats,
    mode,
    title,
    createText,
    isManager,
    canCreate,
    canEdit,
    canDelete,
    canCreateOrder,
    needsDevice,
    needsTitle,
    needsDescription,
    needsRemark,
    showStatusField,
    statusOptions,
    maintenanceUnits,
    summaryItems,
    deviceMap,
    actionColumn,
    columns,
    loadOptions,
    applyAlarmPrefill,
    clearAlarmPrefillQuery,
    load,
    loadStats,
    openCreate,
    openEdit,
    syncDevice,
    syncAssignee,
    onPlanTargetTypeChange,
    syncPlanTarget,
    syncPlanTargets,
    onRepairTargetTypeChange,
    syncRepairTargets,
    syncRepairArchive,
    parseImages,
    beforeRepairUpload,
    removeRepairImage,
    decorateDeviceTree,
    getSelectedDeviceUuids,
    parseList,
    datePickerValue,
    onDateChange,
    save,
    validatePlan,
    validateRepair,
    remove,
    canDeleteRecord,
    createOrder,
    alarmSummary,
    dispatcherLabel,
    translateMaintenanceText,
    extractMaintenanceText,
    statusLabel,
    cycleLabel,
    planCycleLabel,
    statusColor,
    priorityLabel,
    priorityColor,
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}
