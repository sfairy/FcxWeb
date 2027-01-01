/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/Maintenance.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import * as maintenanceApi from "@/api/services/MaintenanceApi";
import { dayjs } from "@/utils/date";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;
import { getLocale as __getLocale } from "@/locales";

export function useOpsMaintenanceLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = dayjs;
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const loading: DynamicValue = __ref<Value>(undefined);
  const saving: DynamicValue = __ref<Value>(undefined);
  const visible: DynamicValue = __ref<Value>(undefined);
  const editing: DynamicValue = __ref<Value>(undefined);
  const keyword: DynamicValue = __ref<Value>(undefined);
  const status: DynamicValue = __ref<Value>(undefined);
  const dataList: DynamicValue = __ref<Value>(undefined);
  const devices: DynamicValue = __ref<Value>(undefined);
  const deviceTree: DynamicValue = __ref<Value>(undefined);
  const archives: DynamicValue = __ref<Value>(undefined);
  const organization: DynamicValue = __ref<Value>(undefined);
  const users: DynamicValue = __ref<Value>(undefined);
  const planTargetType: DynamicValue = __ref<Value>(undefined);
  const planTreeKeys: DynamicValue = __ref<Value>(undefined);
  const repairTreeKeys: DynamicValue = __ref<Value>(undefined);
  const alarmPrefillKey: DynamicValue = __ref<Value>(undefined);
  const form: DynamicValue = __ref<Value>(undefined);
  const stats: DynamicValue = __ref<Value>(undefined);
  const mode: DynamicValue = __computed(function () {
    var selectedValue: DynamicValue = __state.$route.path || "";
    if (selectedValue.endsWith("/MaintenancePlan")) return "plan";
    if (selectedValue.endsWith("/MaintenanceRepair")) return "repair";
    if (selectedValue.endsWith("/MaintenanceWorkOrder")) return "workOrder";
    if (selectedValue.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
    if (selectedValue.endsWith("/MaintenanceDeviceArchive")) return "archive";
    var endpointMap: DynamicValue = __state.$route.name || "";
    return "维保计划" === endpointMap ? "plan" : "维保报修" === endpointMap ? "repair" : "工单管理" === endpointMap ? "workOrder" : "我的工单" === endpointMap ? "myWorkOrder" : "archive";
  });
  const title: DynamicValue = __computed(function () {
    return __state.translateMaintenanceText(__state.$t("maintenance.titles.".concat(__state.mode)));
  });
  const createText: DynamicValue = __computed(function () {
    return "plan" === __state.mode ? __state.$t("maintenance.plan.create") : "repair" === __state.mode ? __state.$t("maintenance.submitRepair") : __state.$t("maintenance.create");
  });
  const isManager: DynamicValue = __computed(function () {
    return (__state.$store.getters["account/roles"] || []).some(function (entryItem?: Value) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const canCreate: DynamicValue = __computed(function () {
    return "repair" === __state.mode || __state.isManager && ["plan", "archive"].includes(__state.mode);
  });
  const canEdit: DynamicValue = __computed(function () {
    return "myWorkOrder" === __state.mode || __state.isManager && ["plan", "workOrder", "archive"].includes(__state.mode);
  });
  const canDelete: DynamicValue = __computed(function () {
    return __state.isManager && ["plan", "repair", "workOrder", "archive"].includes(__state.mode);
  });
  const canCreateOrder: DynamicValue = __computed(function () {
    return __state.isManager;
  });
  const needsDevice: DynamicValue = __computed(function () {
    return ["plan", "repair", "archive"].includes(__state.mode);
  });
  const needsTitle: DynamicValue = __computed(function () {
    return ["plan", "repair"].includes(__state.mode);
  });
  const needsDescription: DynamicValue = __computed(function () {
    return ["repair", "myWorkOrder"].includes(__state.mode);
  });
  const needsRemark: DynamicValue = __computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(__state.mode);
  });
  const showStatusField: DynamicValue = __computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(__state.mode);
  });
  const statusOptions: DynamicValue = __computed(function () {
    var componentInstance: DynamicValue = __state;
    return ({
      plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
      repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
      workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
    } as Record<string, Value>)[__state.mode].map(function (entryItem?: DynamicValue) {
      return {
        value: entryItem[0],
        label: componentInstance.$t(entryItem[1])
      };
    });
  });
  const maintenanceUnits: DynamicValue = __computed(function () {
    var componentInstance: DynamicValue = __state;
    return ["day", "week", "month", "year"].map(function (entryItem?: DynamicValue) {
      return {
        value: entryItem,
        label: componentInstance.$t("maintenance.units.".concat(entryItem))
      };
    });
  });
  const summaryItems: DynamicValue = __computed(function () {
    var selectedValue: DynamicValue = "US" === String(__state.$i18n && __getLocale() || "").toUpperCase() ? {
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
  const deviceMap: DynamicValue = __computed(function () {
    var resultRecord: Value = {};
    __state.devices.forEach(function (entryItem?: DynamicValue) {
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
    return handleAction(__state.deviceTree), resultRecord;
  });
  const actionColumn: DynamicValue = __computed(function () {
    return {
      title: __state.$t("maintenance.fields.actions"),
      key: "actions",
      scopedSlots: {
        customRender: "actions"
      }
    };
  });
  const columns: DynamicValue = __computed(function () {
    var itemList: Value[] = [{
      title: __state.$t("maintenance.fields.device"),
      dataIndex: "device_name",
      key: "device_name"
    }, {
      title: __state.$t("maintenance.fields.title"),
      dataIndex: "title",
      key: "title",
      scopedSlots: {
        customRender: "maintenanceTitle"
      }
    }, {
      title: __state.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }];
    return "plan" === __state.mode ? [{
      title: __state.$t("maintenance.plan.organization"),
      dataIndex: "organization_name",
      key: "organization_name"
    }, {
      title: __state.$t("maintenance.plan.planName"),
      dataIndex: "title",
      key: "title",
      scopedSlots: {
        customRender: "maintenanceTitle"
      }
    }, {
      title: __state.$t("maintenance.plan.target"),
      dataIndex: "target_name",
      key: "target_name"
    }, {
      title: __state.$t("maintenance.plan.cycle"),
      dataIndex: "cycle_value",
      key: "cycle_value",
      scopedSlots: {
        customRender: "planCycle"
      }
    }, {
      title: __state.$t("maintenance.plan.startDate"),
      dataIndex: "start_date",
      key: "start_date"
    }, {
      title: __state.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }, __state.actionColumn] : "repair" === __state.mode ? ([] as Value[]).concat(itemList, [{
      title: __state.$t("maintenance.fields.reporter"),
      dataIndex: "reporter_name",
      key: "reporter_name"
    }, {
      title: __state.$t("maintenance.fields.priority"),
      dataIndex: "priority",
      key: "priority",
      scopedSlots: {
        customRender: "priority"
      }
    }, __state.actionColumn]) : "workOrder" === __state.mode || "myWorkOrder" === __state.mode ? ([] as Value[]).concat(itemList, [{
      title: __state.$t("maintenance.fields.nextDate"),
      dataIndex: "scheduled_date",
      key: "scheduled_date"
    }, {
      title: __state.$t("maintenance.fields.dispatcher"),
      dataIndex: "dispatcher_name",
      key: "dispatcher_name",
      scopedSlots: {
        customRender: "dispatcher"
      }
    }, {
      title: __state.$t("maintenance.fields.assignee"),
      dataIndex: "assignee_name",
      key: "assignee_name"
    }, {
      title: __state.$t("maintenance.fields.alarm"),
      dataIndex: "alarm_count",
      key: "alarm_count",
      scopedSlots: {
        customRender: "alarms"
      }
    }, __state.actionColumn]) : [{
      title: __state.$t("maintenance.fields.device"),
      dataIndex: "device_name",
      key: "device_name"
    }, {
      title: __state.$t("maintenance.fields.manufacturer"),
      dataIndex: "manufacturer",
      key: "manufacturer"
    }, {
      title: __state.$t("maintenance.fields.model"),
      dataIndex: "model",
      key: "model"
    }, {
      title: __state.$t("maintenance.fields.serialNumber"),
      dataIndex: "serial_number",
      key: "serial_number"
    }, {
      title: __state.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }, __state.actionColumn];
  });
  function loadOptions() {
    var componentInstance: DynamicValue = __state;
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
        componentInstance.devices = selectedValue2.devices || [];
        var selectedValue3: DynamicValue = memberValue2 && memberValue2.data ? memberValue2.data : {},
          selectedValue4: DynamicValue = selectedValue3.code === 0 && Array.isArray(selectedValue3.list) ? selectedValue3.list : selectedValue2.device_tree || [];
        componentInstance.deviceTree = componentInstance.decorateDeviceTree(selectedValue4);
        componentInstance.archives = selectedValue2.archives || [];
        componentInstance.organization = selectedValue2.organization || {};
        componentInstance.users = selectedValue2.users || [];
        componentInstance.applyAlarmPrefill(true);
      }
    });
  }
  function applyAlarmPrefill() {
    var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    if ("repair" === __state.mode) {
      var selectedValue2: DynamicValue = __state.$route.query || {},
        stringValue: DynamicValue = String(selectedValue2.alarm_id || "");
      if (stringValue) {
        if ("1" === selectedValue2.alarm_prefill) {
          var stringValue2: DynamicValue = String(selectedValue2.device_uuid || ""),
            derivedList: DynamicValue = "".concat(stringValue, ":").concat(stringValue2);
          if ((selectedValue || __state.alarmPrefillKey !== derivedList) && (!(selectedValue && __state.form.alarm_id === stringValue && stringValue2 && __state.form.device_uuids && __state.form.device_uuids.length) || __state.form.device_uuids.includes(stringValue2))) {
            if (__state.form.alarm_id !== stringValue) {
              __state.form = {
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
              __state.editing = false;
              var selectedValue3: DynamicValue = __state.$store.getters["account/user"] || {};
              __state.form.reporter_name = selectedValue3.name || selectedValue3.Name || selectedValue3.username || selectedValue3.Username || "";
            }
            if (__state.form.alarm_id = stringValue, !stringValue2) return __state.alarmPrefillKey = derivedList, __state.visible = true, void __state.clearAlarmPrefillQuery(selectedValue2);
            var selectedValue4: DynamicValue = __state.deviceMap[stringValue2] || {
              uuid: stringValue2,
              name: String(selectedValue2.device_name || "")
            };
            __state.form.target_type = "device_list";
            __state.form.target_uuid = selectedValue4.uuid;
            __state.form.target_name = selectedValue4.name;
            __state.form.device_uuid = selectedValue4.uuid;
            __state.form.device_name = selectedValue4.name;
            __state.form.device_uuids = [selectedValue4.uuid];
            __state.form.device_names = selectedValue4.name ? [selectedValue4.name] : [];
            __state.repairTreeKeys = [selectedValue4.uuid];
            __state.alarmPrefillKey = derivedList;
            __state.visible = true;
            __state.clearAlarmPrefillQuery(selectedValue2);
          }
        } else __state.clearAlarmPrefillQuery(selectedValue2);
      }
    }
  }
  function clearAlarmPrefillQuery(fieldValue: Value) {
    var computedValue: DynamicValue = mergeRecords({}, fieldValue);
    delete computedValue.alarm_id;
    delete computedValue.device_uuid;
    delete computedValue.device_name;
    delete computedValue.alarm_prefill;
    __state.$router.replace({
      path: __state.$route.path,
      query: computedValue
    });
  }
  function load() {
    var componentInstance: DynamicValue = __state;
    __state.loading = true;
    var keywordRecord: Record<string, Value> = {
      keyword: __state.keyword,
      status: __state.status || ""
    };
    "plan" === __state.mode && (keywordRecord.target_type = __state.planTargetType || "");
    var archiveListValue: DynamicValue = maintenanceApi.actiona.archiveList;
    "plan" === __state.mode && (archiveListValue = maintenanceApi.actiona.planList);
    "repair" === __state.mode && (archiveListValue = maintenanceApi.actiona.repairList);
    "workOrder" === __state.mode && (archiveListValue = maintenanceApi.actiona.workOrderList);
    "myWorkOrder" === __state.mode && (archiveListValue = maintenanceApi.actiona.myWorkOrderList);
    archiveListValue(keywordRecord).then(function (response?: Value) {
      var selectedValue: DynamicValue = response.data || {};
      componentInstance.dataList = selectedValue.list || selectedValue.data || [];
    }).finally(function () {
      componentInstance.loading = false;
    });
  }
  function loadStats() {
    var componentInstance: DynamicValue = __state;
    maintenanceApi.actiona.stats().then(function (response?: DynamicValue) {
      var selectedValue: DynamicValue = response.data || {},
        selectedValue2: DynamicValue = selectedValue.data && !Array.isArray(selectedValue.data) ? selectedValue.data : selectedValue;
      componentInstance.stats = mergeRecords(mergeRecords({}, componentInstance.stats), selectedValue2 || {});
    }).catch(function () {});
  }
  function openCreate() {
    if (__state.editing = false, __state.form = {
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
    }, __state.planTreeKeys = [], __state.repairTreeKeys = [], "repair" === __state.mode) {
      var selectedValue: DynamicValue = __state.$store.getters["account/user"] || {};
      __state.form.reporter_name = selectedValue.name || selectedValue.Name || selectedValue.username || selectedValue.Username || "";
    }
    __state.form.status = __state.statusOptions[0] && __state.statusOptions[0].value;
    "plan" === __state.mode && (__state.form.start_date = computedValue().format("YYYY-MM-DD"), __state.form.next_date = __state.form.start_date);
    __state.visible = true;
  }
  function openEdit(imagesValue: Value) {
    __state.editing = true;
    __state.form = mergeRecords(mergeRecords({}, {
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
    __state.form.images = __state.parseImages(imagesValue.images);
    "plan" === __state.mode ? (__state.form.target_type = imagesValue.target_type || "device_list", __state.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", __state.form.target_name = imagesValue.target_name || imagesValue.device_name || "", __state.form.device_uuids = __state.parseList(imagesValue.device_uuids), "device_list" === __state.form.target_type && __state.form.device_uuids.length === 0 && __state.form.target_uuid && (__state.form.device_uuids = [__state.form.target_uuid]), __state.form.device_names = __state.parseList(imagesValue.device_names), "device_list" === __state.form.target_type && __state.form.device_names.length === 0 && __state.form.target_name && (__state.form.device_names = [__state.form.target_name]), __state.planTreeKeys = __state.form.device_uuids.slice(), "device_archive" === __state.form.target_type && (__state.planTreeKeys = []), __state.form.start_date = imagesValue.start_date || imagesValue.next_date || "", __state.form.warranty_value = Number(imagesValue.warranty_value || 0), __state.form.cycle_value = Number(imagesValue.cycle_value || 1), __state.form.dispatch_advance_value = Number(imagesValue.dispatch_advance_value || 1)) : "repair" === __state.mode && (__state.form.target_type = imagesValue.target_type || "device_list", __state.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", __state.form.target_name = imagesValue.target_name || imagesValue.device_name || "", __state.form.device_uuids = __state.parseList(imagesValue.device_uuids), __state.form.device_uuids.length === 0 && __state.form.device_uuid && (__state.form.device_uuids = [__state.form.device_uuid]), __state.repairTreeKeys = "device_list" === __state.form.target_type ? __state.form.device_uuids.slice() : []);
    __state.visible = true;
  }
  function syncDevice(entryValue: Value) {
    var findValue: DynamicValue = __state.devices.find(function (entryItem?: DynamicValue) {
      return entryItem.uuid === entryValue;
    });
    __state.form.device_name = findValue ? findValue.name : "";
  }
  function syncAssignee(dataValue: Value) {
    var findValue: DynamicValue = __state.users.find(function (entryItem?: DynamicValue) {
      return entryItem.uuid === dataValue;
    });
    __state.form.assignee_name = findValue ? findValue.name || findValue.username : "";
  }
  function onPlanTargetTypeChange() {
    __state.form.target_uuid = "";
    __state.form.target_name = "";
    __state.form.device_uuids = [];
    __state.form.device_names = [];
    __state.planTreeKeys = [];
    __state.form.device_uuid = "";
    __state.form.device_name = "";
    __state.form.archive_uuid = "";
    __state.form.archive_name = "";
  }
  function syncPlanTarget(optionValue: Value) {
    if ("device_archive" === __state.form.target_type) {
      var findValue: DynamicValue = __state.archives.find(function (entryItem?: DynamicValue) {
        return entryItem.uuid === optionValue;
      });
      __state.form.archive_uuid = findValue ? findValue.uuid : "";
      __state.form.archive_name = findValue ? findValue.device_name : "";
      __state.form.target_name = findValue ? findValue.device_name : "";
      __state.form.device_uuid = findValue ? findValue.device_uuid : "";
      __state.form.device_name = findValue ? findValue.device_name : "";
    } else {
      var findValue2: DynamicValue = __state.devices.find(function (entryItem?: DynamicValue) {
        return entryItem.uuid === optionValue;
      });
      __state.form.device_uuid = findValue2 ? findValue2.uuid : "";
      __state.form.device_name = findValue2 ? findValue2.name : "";
      __state.form.target_name = findValue2 ? findValue2.name : "";
      __state.form.archive_uuid = "";
      __state.form.archive_name = "";
    }
  }
  function syncPlanTargets(inputValue: Value) {
    var componentInstance: DynamicValue = __state,
      getSelectedDeviceUuidsValue: DynamicValue = __state.getSelectedDeviceUuids(inputValue),
      derivedList: DynamicValue = getSelectedDeviceUuidsValue.map(function (entryItem?: DynamicValue) {
        return componentInstance.deviceMap[entryItem];
      }).filter(Boolean).map(function (entryItem?: DynamicValue) {
        return entryItem.name;
      });
    __state.form.device_uuids = getSelectedDeviceUuidsValue;
    __state.form.device_names = derivedList;
    __state.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
    __state.form.target_name = derivedList.join(", ");
    __state.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
    __state.form.device_name = derivedList[0] || "";
  }
  function onRepairTargetTypeChange() {
    __state.form.target_uuid = "";
    __state.form.target_name = "";
    __state.form.archive_uuid = "";
    __state.form.archive_name = "";
    __state.form.device_uuid = "";
    __state.form.device_name = "";
    __state.form.device_uuids = [];
    __state.form.device_names = [];
    __state.repairTreeKeys = [];
  }
  function syncRepairTargets(resultValue: Value) {
    var componentInstance: DynamicValue = __state,
      getSelectedDeviceUuidsValue: DynamicValue = __state.getSelectedDeviceUuids(resultValue),
      derivedList: DynamicValue = getSelectedDeviceUuidsValue.map(function (entryItem?: DynamicValue) {
        return componentInstance.deviceMap[entryItem];
      }).filter(Boolean).map(function (entryItem?: DynamicValue) {
        return entryItem.name;
      });
    __state.form.device_uuids = getSelectedDeviceUuidsValue;
    __state.form.device_names = derivedList;
    __state.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
    __state.form.device_name = derivedList[0] || "";
    __state.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
    __state.form.target_name = derivedList.join(", ");
    __state.form.archive_uuid = "";
    __state.form.archive_name = "";
  }
  function syncRepairArchive(cellValue: Value) {
    var findValue: DynamicValue = __state.archives.find(function (entryItem?: DynamicValue) {
      return entryItem.uuid === cellValue;
    });
    __state.form.archive_uuid = findValue ? findValue.uuid : "";
    __state.form.archive_name = findValue ? findValue.device_name : "";
    __state.form.target_uuid = findValue ? findValue.uuid : "";
    __state.form.target_name = findValue ? findValue.device_name : "";
    __state.form.device_uuid = findValue ? findValue.device_uuid : "";
    __state.form.device_name = findValue ? findValue.device_name : "";
    __state.form.device_uuids = findValue && findValue.device_uuid ? [findValue.device_uuid] : [];
    __state.form.device_names = findValue && findValue.device_name ? [findValue.device_name] : [];
    __state.repairTreeKeys = [];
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
    var componentInstance: DynamicValue = __state,
      normalizedText: DynamicValue = String(recordItem.type || "").toLowerCase(),
      popValue: Value = String(recordItem.name || "").toLowerCase().split(".").pop();
    if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return __message.error(__state.$t("maintenance.repair.invalidImageType")), false;
    if (recordItem.size > 5242880) return __message.error(__state.$t("maintenance.repair.invalidImageSize")), false;
    if (__state.form.images.length >= 5) return __message.warning(__state.$t("maintenance.repair.maxImages")), false;
    var fileReaderInstance: DynamicValue = new FileReader();
    return fileReaderInstance.onload = function (event?: Value) {
      componentInstance.form.images.length < 5 && componentInstance.form.images.push({
        name: recordItem.name,
        url: event.target.result
      });
    }, fileReaderInstance.onerror = function () {
      return __message.error(componentInstance.$t("maintenance.repair.imageReadFailed"));
    }, fileReaderInstance.readAsDataURL(recordItem), false;
  }
  function removeRepairImage(payloadValue: Value) {
    __state.form.images.splice(payloadValue, 1);
  }
  function decorateDeviceTree(fieldValue?: DynamicValue) {
    var componentInstance: DynamicValue = __state;
    return (fieldValue || []).map(function (entryItem?: DynamicValue) {
      return mergeRecords(mergeRecords({}, entryItem), {}, {
        children: componentInstance.decorateDeviceTree(entryItem.children)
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
    return handleAction2(__state.deviceTree), secondaryUuidList;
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
    __state.form[fieldValue] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
    "start_date" !== fieldValue || __state.form.next_date || (__state.form.next_date = __state.form.start_date);
  }
  function save() {
    var componentInstance: DynamicValue = __state;
    if (("plan" !== __state.mode || __state.validatePlan()) && ("repair" !== __state.mode || __state.validateRepair())) {
      var fieldValue: DynamicValue;
      __state.saving = true;
      "plan" === __state.mode && (fieldValue = __state.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
      "repair" === __state.mode && (fieldValue = maintenanceApi.actiona.repairAdd);
      "workOrder" === __state.mode && (fieldValue = maintenanceApi.actiona.workOrderEdit);
      "myWorkOrder" === __state.mode && (fieldValue = maintenanceApi.actiona.myWorkOrderEdit);
      "archive" === __state.mode && (fieldValue = __state.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
      "plan" === __state.mode && (__state.form.next_date = __state.form.start_date, __state.form.cycle_type = "".concat(__state.form.cycle_value).concat(__state.form.cycle_unit));
      var computedValue: DynamicValue = mergeRecords({}, __state.form);
      "plan" === __state.mode && (computedValue.device_uuids = JSON.stringify(__state.form.device_uuids || []), computedValue.device_names = JSON.stringify(__state.form.device_names || []));
      "repair" === __state.mode && (computedValue.alarm_id = __state.form.alarm_id ? Number(__state.form.alarm_id) : 0, computedValue.device_uuids = JSON.stringify(__state.form.device_uuids || []), computedValue.device_names = JSON.stringify(__state.form.device_names || []), computedValue.images = JSON.stringify(__state.form.images || []));
      fieldValue(computedValue).then(function () {
        __message.success(componentInstance.$t("maintenance.saveSuccess"));
        componentInstance.visible = false;
        componentInstance.load();
        componentInstance.loadStats();
      }).catch(function () {
        __message.error(componentInstance.$t("maintenance.saveFailed"));
      }).finally(function () {
        componentInstance.saving = false;
      });
    }
  }
  function validatePlan() {
    var selectedValue: DynamicValue = "device_list" === __state.form.target_type ? __state.form.device_uuids && __state.form.device_uuids.length > 0 : __state.form.target_uuid;
    return __state.form.title && selectedValue && __state.form.start_date ? !(!__state.form.cycle_value || __state.form.cycle_value < 1) || (__message.warning(__state.$t("maintenance.plan.invalidCycle")), false) : (__message.warning(__state.$t("maintenance.plan.requiredFields")), false);
  }
  function validateRepair() {
    return !!(("device_archive" === __state.form.target_type ? Boolean(__state.form.target_uuid) : Boolean(__state.form.device_uuids && __state.form.device_uuids.length)) && String(__state.form.title || "").trim() && String(__state.form.description || "").trim() && String(__state.form.reporter_name || "").trim()) || (__message.warning(__state.$t("maintenance.repair.requiredFields")), false);
  }
  function remove(recordData: Value) {
    var fieldValue: DynamicValue,
      componentInstance: DynamicValue = __state;
    "plan" === __state.mode && (fieldValue = maintenanceApi.actiona.planDelete);
    "repair" === __state.mode && (fieldValue = maintenanceApi.actiona.repairDelete);
    "workOrder" === __state.mode && (fieldValue = maintenanceApi.actiona.workOrderDelete);
    "archive" === __state.mode && (fieldValue = maintenanceApi.actiona.archiveDelete);
    fieldValue({
      uuid: recordData.uuid
    }).then(function (response?: DynamicValue) {
      var selectedValue: DynamicValue = response && response.data ? Number(response.data.code) : -1;
      if (![0, 200].includes(selectedValue)) throw new Error("maintenance delete failed");
      __message.success(componentInstance.$t("maintenance.deleteSuccess"));
      componentInstance.load();
      componentInstance.loadStats();
    }).catch(function () {
      __message.error(componentInstance.$t("maintenance.deleteFailed"));
    });
  }
  function canDeleteRecord(workOrderUuidValue: Value) {
    return !!__state.canDelete && ("repair" !== __state.mode || !workOrderUuidValue.work_order_uuid);
  }
  function createOrder(recordItem: Value) {
    var componentInstance: DynamicValue = __state;
    __confirm({
      title: __state.$t("maintenance.createOrder"),
      content: __state.$t("maintenance.confirmCreateOrder"),
      onOk: function () {
        return maintenanceApi.actiona.repairCreateOrder({
          uuid: recordItem.uuid
        }).then(function () {
          __message.success(componentInstance.$t("maintenance.orderCreated"));
          componentInstance.load();
          componentInstance.loadStats();
        }).catch(function () {
          __message.error(componentInstance.$t("maintenance.createOrderFailed"));
        });
      }
    });
  }
  function alarmSummary(alarmsValue: Value) {
    var componentInstance: DynamicValue = __state;
    return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (entryItem?: DynamicValue) {
      return entryItem && "object" === typeOfValue(entryItem) ? componentInstance.translateMaintenanceText(entryItem.alarm_name || entryItem.alarm_message || entryItem.name || entryItem.message || entryItem.title) : componentInstance.translateMaintenanceText(entryItem);
    }).filter(Boolean).join(", ");
  }
  function dispatcherLabel(fieldValue?: DynamicValue) {
    return fieldValue ? "system" === fieldValue ? __state.$t("maintenance.dispatcher.system") : fieldValue : "-";
  }
  function translateMaintenanceText(fieldValue?: DynamicValue) {
    var extractMaintenanceTextValue: DynamicValue = __state.extractMaintenanceText(fieldValue);
    return extractMaintenanceTextValue ? __state.$te(extractMaintenanceTextValue) && __state.extractMaintenanceText(__state.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
  }
  function extractMaintenanceText(mapValue: Value) {
    var cachedComponentState: DynamicValue = __state;
    if (null == mapValue) return "";
    if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
    if (Array.isArray(mapValue)) return mapValue.map(function (entryItem?: DynamicValue) {
      return cachedComponentState.extractMaintenanceText(entryItem);
    }).filter(Boolean).join(", ");
    if ("object" === typeOfValue(mapValue)) for (var numericValue: DynamicValue = 0, aiProviders: DynamicValue = [__state.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < aiProviders.length; numericValue++) {
      var numericValueValue: DynamicValue = aiProviders[numericValue];
      if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
        var extractMaintenanceTextValue: DynamicValue = __state.extractMaintenanceText(mapValue[numericValueValue]);
        if (extractMaintenanceTextValue) return extractMaintenanceTextValue;
      }
    }
    return "";
  }
  function statusLabel(fieldValue?: DynamicValue) {
    var findValue: DynamicValue = __state.statusOptions.find(function (entryItem?: DynamicValue) {
      return entryItem.value === fieldValue;
    });
    return findValue ? findValue.label : fieldValue;
  }
  function cycleLabel(fieldValue?: DynamicValue) {
    return __state.$t("maintenance.cycle.".concat(fieldValue));
  }
  function planCycleLabel(cycleValueValue: Value) {
    if (!cycleValueValue) return "";
    var selectedValue: DynamicValue = cycleValueValue.cycle_value || 0,
      selectedValue2: DynamicValue = cycleValueValue.cycle_unit || "day";
    return "".concat(selectedValue, " ").concat(__state.$t("maintenance.units.".concat(selectedValue2)));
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
    return __state.$t("maintenance.priority.".concat(fieldValue));
  }
  function priorityColor(fieldValue?: DynamicValue) {
    return ({
      low: "green",
      medium: "orange",
      high: "red"
    } as Record<string, Value>)[fieldValue] || "blue";
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  const __refsList: Record<string, Value> = {};
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
  __watch(() => __getPath(__state, "$route.path"), function (newValue: Value, oldValue: Value) {
    __state.status = void 0;
    __state.form = {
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
    __state.planTreeKeys = [];
    __state.repairTreeKeys = [];
    __state.alarmPrefillKey = "";
    __state.applyAlarmPrefill();
    __state.load();
    __state.loadStats();
  });
  __watch(() => __getPath(__state, "$route.query"), function (newValue: Value, oldValue: Value) {
    __state.applyAlarmPrefill();
  });
  (() => {
    __state.loadOptions();
    __state.load();
    __state.loadStats();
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
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}
