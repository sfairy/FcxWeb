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
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue = dayjs;
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const loading = __ref<Value>(undefined);
  const saving = __ref<Value>(undefined);
  const visible = __ref<Value>(undefined);
  const editing = __ref<Value>(undefined);
  const keyword = __ref<Value>(undefined);
  const status = __ref<Value>(undefined);
  const dataList = __ref<Value>(undefined);
  const devices = __ref<Value>(undefined);
  const deviceTree = __ref<Value>(undefined);
  const archives = __ref<Value>(undefined);
  const organization = __ref<Value>(undefined);
  const users = __ref<Value>(undefined);
  const planTargetType = __ref<Value>(undefined);
  const planTreeKeys = __ref<Value>(undefined);
  const repairTreeKeys = __ref<Value>(undefined);
  const alarmPrefillKey = __ref<Value>(undefined);
  const form = __ref<Value>(undefined);
  const stats = __ref<Value>(undefined);
  const mode = __computed(function () {
    var selectedValue = __state.$route.path || "";
    if (selectedValue.endsWith("/MaintenancePlan")) return "plan";
    if (selectedValue.endsWith("/MaintenanceRepair")) return "repair";
    if (selectedValue.endsWith("/MaintenanceWorkOrder")) return "workOrder";
    if (selectedValue.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
    if (selectedValue.endsWith("/MaintenanceDeviceArchive")) return "archive";
    var selectedValueSecondary = __state.$route.name || "";
    return "维保计划" === selectedValueSecondary ? "plan" : "维保报修" === selectedValueSecondary ? "repair" : "工单管理" === selectedValueSecondary ? "workOrder" : "我的工单" === selectedValueSecondary ? "myWorkOrder" : "archive";
  });
  const title = __computed(function () {
    return __state.translateMaintenanceText(__state.$t("maintenance.titles.".concat(__state.mode)));
  });
  const createText = __computed(function () {
    return "plan" === __state.mode ? __state.$t("maintenance.plan.create") : "repair" === __state.mode ? __state.$t("maintenance.submitRepair") : __state.$t("maintenance.create");
  });
  const isManager = __computed(function () {
    return (__state.$store.getters["account/roles"] || []).some(function (entryItem?: Value) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const canCreate = __computed(function () {
    return "repair" === __state.mode || __state.isManager && ["plan", "archive"].includes(__state.mode);
  });
  const canEdit = __computed(function () {
    return "myWorkOrder" === __state.mode || __state.isManager && ["plan", "workOrder", "archive"].includes(__state.mode);
  });
  const canDelete = __computed(function () {
    return __state.isManager && ["plan", "repair", "workOrder", "archive"].includes(__state.mode);
  });
  const canCreateOrder = __computed(function () {
    return __state.isManager;
  });
  const needsDevice = __computed(function () {
    return ["plan", "repair", "archive"].includes(__state.mode);
  });
  const needsTitle = __computed(function () {
    return ["plan", "repair"].includes(__state.mode);
  });
  const needsDescription = __computed(function () {
    return ["repair", "myWorkOrder"].includes(__state.mode);
  });
  const needsRemark = __computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(__state.mode);
  });
  const showStatusField = __computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(__state.mode);
  });
  const statusOptions = __computed(function () {
    var componentInstance = __state;
    return ({
      plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
      repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
      workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
    } as Record<string, Value>)[__state.mode].map(function (entryItemSecondary?: Value) {
      return {
        value: entryItemSecondary[0],
        label: componentInstance.$t(entryItemSecondary[1])
      };
    });
  });
  const maintenanceUnits = __computed(function () {
    var componentInstanceSecondary = __state;
    return ["day", "week", "month", "year"].map(function (entryItemTertiary?: Value) {
      return {
        value: entryItemTertiary,
        label: componentInstanceSecondary.$t("maintenance.units.".concat(entryItemTertiary))
      };
    });
  });
  const summaryItems = __computed(function () {
    var selectedValueTertiary: Record<string, Value> = "US" === String(__state.$i18n && __getLocale() || "").toUpperCase() ? {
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
    return Object.keys(selectedValueTertiary).map(function (entryItemQuaternary?: Value) {
      return {
        key: entryItemQuaternary,
        label: selectedValueTertiary[entryItemQuaternary]
      };
    });
  });
  const deviceMap = __computed(function () {
    var resultRecord: Value = {};
    __state.devices.forEach(function (entryItemQuinary?: Value) {
      entryItemQuinary.uuid && (resultRecord[entryItemQuinary.uuid] = {
        uuid: entryItemQuinary.uuid,
        name: entryItemQuinary.name
      });
    });
    var handleAction = function (itemValue?: Value) {
      (itemValue || []).forEach(function (entryItemSenary?: Value) {
        entryItemSenary.value && entryItemSenary.value.type === 1 && entryItemSenary.key && (resultRecord[entryItemSenary.key] = {
          uuid: entryItemSenary.key,
          name: entryItemSenary.text
        });
        handleAction(entryItemSenary.children);
      });
    };
    return handleAction(__state.deviceTree), resultRecord;
  });
  const actionColumn = __computed(function () {
    return {
      title: __state.$t("maintenance.fields.actions"),
      key: "actions",
      scopedSlots: {
        customRender: "actions"
      }
    };
  });
  const columns = __computed(function () {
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
    var componentInstanceTertiary = __state;
    Promise.all([maintenanceApi.actiona.options(), monitorApi.monitorTree().catch(function () {
      return {
        data: {}
      };
    })]).then(function (currentFieldValue?: Value) {
      var computedValueSecondary: Value[] = toPair<Value>(currentFieldValue, 2),
        memberValue = computedValueSecondary[0],
        memberValueSecondary = computedValueSecondary[1],
        selectedValueQuaternary = memberValue.data || {},
        selectedValueQuinary = selectedValueQuaternary.data && !Array.isArray(selectedValueQuaternary.data) ? selectedValueQuaternary.data : selectedValueQuaternary.list && !Array.isArray(selectedValueQuaternary.list) ? selectedValueQuaternary.list : selectedValueQuaternary;
      if (selectedValueQuinary) {
        componentInstanceTertiary.devices = selectedValueQuinary.devices || [];
        var selectedValueSenary = memberValueSecondary && memberValueSecondary.data ? memberValueSecondary.data : {},
          selectedValueSeptenary = selectedValueSenary.code === 0 && Array.isArray(selectedValueSenary.list) ? selectedValueSenary.list : selectedValueQuinary.device_tree || [];
        componentInstanceTertiary.deviceTree = componentInstanceTertiary.decorateDeviceTree(selectedValueSeptenary);
        componentInstanceTertiary.archives = selectedValueQuinary.archives || [];
        componentInstanceTertiary.organization = selectedValueQuinary.organization || {};
        componentInstanceTertiary.users = selectedValueQuinary.users || [];
        componentInstanceTertiary.applyAlarmPrefill(true);
      }
    });
  }
  function applyAlarmPrefill(_extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
    var selectedValueOctonary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    if ("repair" === __state.mode) {
      var selectedValueNonary = __state.$route.query || {},
        stringValue = String(selectedValueNonary.alarm_id || "");
      if (stringValue) {
        if ("1" === selectedValueNonary.alarm_prefill) {
          var stringValueSecondary = String(selectedValueNonary.device_uuid || ""),
            derivedList = "".concat(stringValue, ":").concat(stringValueSecondary);
          if ((selectedValueOctonary || __state.alarmPrefillKey !== derivedList) && (!(selectedValueOctonary && __state.form.alarm_id === stringValue && stringValueSecondary && __state.form.device_uuids && __state.form.device_uuids.length) || __state.form.device_uuids.includes(stringValueSecondary))) {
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
              var selectedValueDenary = __state.$store.getters["account/user"] || {};
              __state.form.reporter_name = selectedValueDenary.name || selectedValueDenary.Name || selectedValueDenary.username || selectedValueDenary.Username || "";
            }
            if (__state.form.alarm_id = stringValue, !stringValueSecondary) return __state.alarmPrefillKey = derivedList, __state.visible = true, void __state.clearAlarmPrefillQuery(selectedValueNonary);
            var selectedValueAuxiliary = __state.deviceMap[stringValueSecondary] || {
              uuid: stringValueSecondary,
              name: String(selectedValueNonary.device_name || "")
            };
            __state.form.target_type = "device_list";
            __state.form.target_uuid = selectedValueAuxiliary.uuid;
            __state.form.target_name = selectedValueAuxiliary.name;
            __state.form.device_uuid = selectedValueAuxiliary.uuid;
            __state.form.device_name = selectedValueAuxiliary.name;
            __state.form.device_uuids = [selectedValueAuxiliary.uuid];
            __state.form.device_names = selectedValueAuxiliary.name ? [selectedValueAuxiliary.name] : [];
            __state.repairTreeKeys = [selectedValueAuxiliary.uuid];
            __state.alarmPrefillKey = derivedList;
            __state.visible = true;
            __state.clearAlarmPrefillQuery(selectedValueNonary);
          }
        } else __state.clearAlarmPrefillQuery(selectedValueNonary);
      }
    }
  }
  function clearAlarmPrefillQuery(fieldValue: Value) {
    var computedValueTertiary = mergeRecords({}, fieldValue);
    delete computedValueTertiary.alarm_id;
    delete computedValueTertiary.device_uuid;
    delete computedValueTertiary.device_name;
    delete computedValueTertiary.alarm_prefill;
    __state.$router.replace({
      path: __state.$route.path,
      query: computedValueTertiary
    });
  }
  function load() {
    var componentInstanceQuaternary = __state;
    __state.loading = true;
    var keywordRecord: Record<string, Value> = {
      keyword: __state.keyword,
      status: __state.status || ""
    };
    "plan" === __state.mode && (keywordRecord.target_type = __state.planTargetType || "");
    var archiveListValue = maintenanceApi.actiona.archiveList;
    "plan" === __state.mode && (archiveListValue = maintenanceApi.actiona.planList);
    "repair" === __state.mode && (archiveListValue = maintenanceApi.actiona.repairList);
    "workOrder" === __state.mode && (archiveListValue = maintenanceApi.actiona.workOrderList);
    "myWorkOrder" === __state.mode && (archiveListValue = maintenanceApi.actiona.myWorkOrderList);
    archiveListValue(keywordRecord).then(function (response?: Value) {
      var selectedValueAlternate = response.data || {};
      componentInstanceQuaternary.dataList = selectedValueAlternate.list || selectedValueAlternate.data || [];
    }).finally(function () {
      componentInstanceQuaternary.loading = false;
    });
  }
  function loadStats() {
    var componentInstanceQuinary = __state;
    maintenanceApi.actiona.stats().then(function (responseSecondary?: Value) {
      var selectedValueBackup = responseSecondary.data || {},
        selectedValueCached = selectedValueBackup.data && !Array.isArray(selectedValueBackup.data) ? selectedValueBackup.data : selectedValueBackup;
      componentInstanceQuinary.stats = mergeRecords(mergeRecords({}, componentInstanceQuinary.stats), selectedValueCached || {});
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
      var selectedValueCandidate = __state.$store.getters["account/user"] || {};
      __state.form.reporter_name = selectedValueCandidate.name || selectedValueCandidate.Name || selectedValueCandidate.username || selectedValueCandidate.Username || "";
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
    var findValue = __state.devices.find(function (entryItemSeptenary?: Value) {
      return entryItemSeptenary.uuid === entryValue;
    });
    __state.form.device_name = findValue ? findValue.name : "";
  }
  function syncAssignee(dataValue: Value) {
    var findValueSecondary = __state.users.find(function (entryItemOctonary?: Value) {
      return entryItemOctonary.uuid === dataValue;
    });
    __state.form.assignee_name = findValueSecondary ? findValueSecondary.name || findValueSecondary.username : "";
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
      var findValueTertiary = __state.archives.find(function (entryItemNonary?: Value) {
        return entryItemNonary.uuid === optionValue;
      });
      __state.form.archive_uuid = findValueTertiary ? findValueTertiary.uuid : "";
      __state.form.archive_name = findValueTertiary ? findValueTertiary.device_name : "";
      __state.form.target_name = findValueTertiary ? findValueTertiary.device_name : "";
      __state.form.device_uuid = findValueTertiary ? findValueTertiary.device_uuid : "";
      __state.form.device_name = findValueTertiary ? findValueTertiary.device_name : "";
    } else {
      var findValueQuaternary = __state.devices.find(function (entryItemDenary?: Value) {
        return entryItemDenary.uuid === optionValue;
      });
      __state.form.device_uuid = findValueQuaternary ? findValueQuaternary.uuid : "";
      __state.form.device_name = findValueQuaternary ? findValueQuaternary.name : "";
      __state.form.target_name = findValueQuaternary ? findValueQuaternary.name : "";
      __state.form.archive_uuid = "";
      __state.form.archive_name = "";
    }
  }
  function syncPlanTargets(inputValue: Value) {
    var componentInstanceSenary = __state,
      getSelectedDeviceUuidsValue = __state.getSelectedDeviceUuids(inputValue),
      derivedListSecondary = getSelectedDeviceUuidsValue.map(function (entryItemAuxiliary?: Value) {
        return componentInstanceSenary.deviceMap[entryItemAuxiliary];
      }).filter(Boolean).map(function (entryItemAlternate?: Value) {
        return entryItemAlternate.name;
      });
    __state.form.device_uuids = getSelectedDeviceUuidsValue;
    __state.form.device_names = derivedListSecondary;
    __state.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
    __state.form.target_name = derivedListSecondary.join(", ");
    __state.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
    __state.form.device_name = derivedListSecondary[0] || "";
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
    var componentInstanceSeptenary = __state,
      getSelectedDeviceUuidsValueSecondary = __state.getSelectedDeviceUuids(resultValue),
      derivedListTertiary = getSelectedDeviceUuidsValueSecondary.map(function (entryItemBackup?: Value) {
        return componentInstanceSeptenary.deviceMap[entryItemBackup];
      }).filter(Boolean).map(function (entryItemCached?: Value) {
        return entryItemCached.name;
      });
    __state.form.device_uuids = getSelectedDeviceUuidsValueSecondary;
    __state.form.device_names = derivedListTertiary;
    __state.form.device_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
    __state.form.device_name = derivedListTertiary[0] || "";
    __state.form.target_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
    __state.form.target_name = derivedListTertiary.join(", ");
    __state.form.archive_uuid = "";
    __state.form.archive_name = "";
  }
  function syncRepairArchive(cellValue: Value) {
    var findValueQuinary = __state.archives.find(function (entryItemCandidate?: Value) {
      return entryItemCandidate.uuid === cellValue;
    });
    __state.form.archive_uuid = findValueQuinary ? findValueQuinary.uuid : "";
    __state.form.archive_name = findValueQuinary ? findValueQuinary.device_name : "";
    __state.form.target_uuid = findValueQuinary ? findValueQuinary.uuid : "";
    __state.form.target_name = findValueQuinary ? findValueQuinary.device_name : "";
    __state.form.device_uuid = findValueQuinary ? findValueQuinary.device_uuid : "";
    __state.form.device_name = findValueQuinary ? findValueQuinary.device_name : "";
    __state.form.device_uuids = findValueQuinary && findValueQuinary.device_uuid ? [findValueQuinary.device_uuid] : [];
    __state.form.device_names = findValueQuinary && findValueQuinary.device_name ? [findValueQuinary.device_name] : [];
    __state.repairTreeKeys = [];
  }
  function parseImages(rowValue: Value) {
    if (Array.isArray(rowValue)) return rowValue;
    if (!rowValue) return [];
    try {
      var parsedData = JSON.parse(rowValue);
      return Array.isArray(parsedData) ? parsedData : [];
    } catch (localValue: Value) {
      return [];
    }
  }
  function beforeRepairUpload(recordItemSecondary: Value) {
    var componentInstanceOctonary = __state,
      normalizedText = String(recordItemSecondary.type || "").toLowerCase(),
      popValue: Value = String(recordItemSecondary.name || "").toLowerCase().split(".").pop();
    if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return __message.error(__state.$t("maintenance.repair.invalidImageType")), false;
    if (recordItemSecondary.size > 5242880) return __message.error(__state.$t("maintenance.repair.invalidImageSize")), false;
    if (__state.form.images.length >= 5) return __message.warning(__state.$t("maintenance.repair.maxImages")), false;
    var fileReaderInstance = new FileReader();
    return fileReaderInstance.onload = function (event?: Value) {
      componentInstanceOctonary.form.images.length < 5 && componentInstanceOctonary.form.images.push({
        name: recordItemSecondary.name,
        url: event.target.result
      });
    }, fileReaderInstance.onerror = function () {
      return __message.error(componentInstanceOctonary.$t("maintenance.repair.imageReadFailed"));
    }, fileReaderInstance.readAsDataURL(recordItemSecondary), false;
  }
  function removeRepairImage(payloadValue: Value) {
    __state.form.images.splice(payloadValue, 1);
  }
  function decorateDeviceTree(fieldValueSecondary: Value) {
    var componentInstanceNonary = __state;
    return (fieldValueSecondary || []).map(function (entryItemCaptured?: Value) {
      return mergeRecords(mergeRecords({}, entryItemCaptured), {}, {
        children: componentInstanceNonary.decorateDeviceTree(entryItemCaptured.children)
      });
    });
  }
  function getSelectedDeviceUuids(fieldValueTertiary: Value) {
    var valueSet = new Set(Array.isArray(fieldValueTertiary) ? fieldValueTertiary : []),
      secondaryUuidList: Value[] = [],
      resultRecordSecondary: Record<string, Value> = {},
      handleActionSecondary = function (fieldValueQuaternary?: Value) {
        (fieldValueQuaternary || []).forEach(function (entryItemCombined?: Value) {
          (entryItemCombined.value || {}).type === 1 && entryItemCombined.key && !resultRecordSecondary[entryItemCombined.key] && (resultRecordSecondary[entryItemCombined.key] = true, secondaryUuidList.push(entryItemCombined.key));
          handleActionSecondary(entryItemCombined.children);
        });
      },
      handleActionTertiary = function (fieldValueQuinary?: Value) {
        (fieldValueQuinary || []).forEach(function (entryItemCompact?: Value) {
          valueSet.has(entryItemCompact.key) && (entryItemCompact.value && entryItemCompact.value.type === 1 ? resultRecordSecondary[entryItemCompact.key] || (resultRecordSecondary[entryItemCompact.key] = true, secondaryUuidList.push(entryItemCompact.key)) : handleActionSecondary(entryItemCompact.children));
          handleActionTertiary(entryItemCompact.children);
        });
      };
    return handleActionTertiary(__state.deviceTree), secondaryUuidList;
  }
  function parseList(fieldValueSenary: Value) {
    if (Array.isArray(fieldValueSenary)) return fieldValueSenary;
    if (!fieldValueSenary) return [];
    try {
      var parsedDataSecondary = JSON.parse(fieldValueSenary);
      return Array.isArray(parsedDataSecondary) ? parsedDataSecondary : [fieldValueSenary];
    } catch (currentFieldValueSecondary: Value) {
      return String(fieldValueSenary).split(",").map(function (entryItemComputed?: Value) {
        return entryItemComputed.trim();
      }).filter(Boolean);
    }
  }
  function datePickerValue(fieldValueSeptenary: Value) {
    return fieldValueSeptenary ? computedValue(fieldValueSeptenary, "YYYY-MM-DD") : null;
  }
  function onDateChange(fieldValueOctonary: Value, formatValue: Value) {
    __state.form[fieldValueOctonary] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
    "start_date" !== fieldValueOctonary || __state.form.next_date || (__state.form.next_date = __state.form.start_date);
  }
  function save() {
    var componentInstanceDenary = __state;
    if (("plan" !== __state.mode || __state.validatePlan()) && ("repair" !== __state.mode || __state.validateRepair())) {
      var currentFieldValueTertiary: Value;
      __state.saving = true;
      "plan" === __state.mode && (currentFieldValueTertiary = __state.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
      "repair" === __state.mode && (currentFieldValueTertiary = maintenanceApi.actiona.repairAdd);
      "workOrder" === __state.mode && (currentFieldValueTertiary = maintenanceApi.actiona.workOrderEdit);
      "myWorkOrder" === __state.mode && (currentFieldValueTertiary = maintenanceApi.actiona.myWorkOrderEdit);
      "archive" === __state.mode && (currentFieldValueTertiary = __state.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
      "plan" === __state.mode && (__state.form.next_date = __state.form.start_date, __state.form.cycle_type = "".concat(__state.form.cycle_value).concat(__state.form.cycle_unit));
      var computedValueQuaternary = mergeRecords({}, __state.form);
      "plan" === __state.mode && (computedValueQuaternary.device_uuids = JSON.stringify(__state.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(__state.form.device_names || []));
      "repair" === __state.mode && (computedValueQuaternary.alarm_id = __state.form.alarm_id ? Number(__state.form.alarm_id) : 0, computedValueQuaternary.device_uuids = JSON.stringify(__state.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(__state.form.device_names || []), computedValueQuaternary.images = JSON.stringify(__state.form.images || []));
      currentFieldValueTertiary(computedValueQuaternary).then(function () {
        __message.success(componentInstanceDenary.$t("maintenance.saveSuccess"));
        componentInstanceDenary.visible = false;
        componentInstanceDenary.load();
        componentInstanceDenary.loadStats();
      }).catch(function () {
        __message.error(componentInstanceDenary.$t("maintenance.saveFailed"));
      }).finally(function () {
        componentInstanceDenary.saving = false;
      });
    }
  }
  function validatePlan() {
    var selectedValueCaptured = "device_list" === __state.form.target_type ? __state.form.device_uuids && __state.form.device_uuids.length > 0 : __state.form.target_uuid;
    return __state.form.title && selectedValueCaptured && __state.form.start_date ? !(!__state.form.cycle_value || __state.form.cycle_value < 1) || (__message.warning(__state.$t("maintenance.plan.invalidCycle")), false) : (__message.warning(__state.$t("maintenance.plan.requiredFields")), false);
  }
  function validateRepair() {
    return !!(("device_archive" === __state.form.target_type ? Boolean(__state.form.target_uuid) : Boolean(__state.form.device_uuids && __state.form.device_uuids.length)) && String(__state.form.title || "").trim() && String(__state.form.description || "").trim() && String(__state.form.reporter_name || "").trim()) || (__message.warning(__state.$t("maintenance.repair.requiredFields")), false);
  }
  function remove(recordData: Value) {
    var currentFieldValueQuaternary: Value,
      componentInstanceAuxiliary = __state;
    "plan" === __state.mode && (currentFieldValueQuaternary = maintenanceApi.actiona.planDelete);
    "repair" === __state.mode && (currentFieldValueQuaternary = maintenanceApi.actiona.repairDelete);
    "workOrder" === __state.mode && (currentFieldValueQuaternary = maintenanceApi.actiona.workOrderDelete);
    "archive" === __state.mode && (currentFieldValueQuaternary = maintenanceApi.actiona.archiveDelete);
    currentFieldValueQuaternary({
      uuid: recordData.uuid
    }).then(function (responseTertiary?: Value) {
      var selectedValueCombined = responseTertiary && responseTertiary.data ? Number(responseTertiary.data.code) : -1;
      if (![0, 200].includes(selectedValueCombined)) throw new Error("maintenance delete failed");
      __message.success(componentInstanceAuxiliary.$t("maintenance.deleteSuccess"));
      componentInstanceAuxiliary.load();
      componentInstanceAuxiliary.loadStats();
    }).catch(function () {
      __message.error(componentInstanceAuxiliary.$t("maintenance.deleteFailed"));
    });
  }
  function canDeleteRecord(workOrderUuidValue: Value) {
    return !!__state.canDelete && ("repair" !== __state.mode || !workOrderUuidValue.work_order_uuid);
  }
  function createOrder(recordItem: Value) {
    var componentInstanceAlternate = __state;
    __confirm({
      title: __state.$t("maintenance.createOrder"),
      content: __state.$t("maintenance.confirmCreateOrder"),
      onOk: function () {
        return maintenanceApi.actiona.repairCreateOrder({
          uuid: recordItem.uuid
        }).then(function () {
          __message.success(componentInstanceAlternate.$t("maintenance.orderCreated"));
          componentInstanceAlternate.load();
          componentInstanceAlternate.loadStats();
        }).catch(function () {
          __message.error(componentInstanceAlternate.$t("maintenance.createOrderFailed"));
        });
      }
    });
  }
  function alarmSummary(alarmsValue: Value) {
    var componentInstanceBackup = __state;
    return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (entryItemContextual?: Value) {
      return entryItemContextual && "object" === typeOfValue(entryItemContextual) ? componentInstanceBackup.translateMaintenanceText(entryItemContextual.alarm_name || entryItemContextual.alarm_message || entryItemContextual.name || entryItemContextual.message || entryItemContextual.title) : componentInstanceBackup.translateMaintenanceText(entryItemContextual);
    }).filter(Boolean).join(", ");
  }
  function dispatcherLabel(fieldValueNonary: Value) {
    return fieldValueNonary ? "system" === fieldValueNonary ? __state.$t("maintenance.dispatcher.system") : fieldValueNonary : "-";
  }
  function translateMaintenanceText(fieldValueDenary: Value) {
    var extractMaintenanceTextValue = __state.extractMaintenanceText(fieldValueDenary);
    return extractMaintenanceTextValue ? __state.$te(extractMaintenanceTextValue) && __state.extractMaintenanceText(__state.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
  }
  function extractMaintenanceText(mapValue: Value) {
    var cachedComponentState = __state;
    if (null == mapValue) return "";
    if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
    if (Array.isArray(mapValue)) return mapValue.map(function (entryItemCurrent?: Value) {
      return cachedComponentState.extractMaintenanceText(entryItemCurrent);
    }).filter(Boolean).join(", ");
    if ("object" === typeOfValue(mapValue)) for (var numericValue = 0, itemListTertiary: Value[] = [__state.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < itemListTertiary.length; numericValue++) {
      var numericValueValue = itemListTertiary[numericValue];
      if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
        var extractMaintenanceTextValueSecondary = __state.extractMaintenanceText(mapValue[numericValueValue]);
        if (extractMaintenanceTextValueSecondary) return extractMaintenanceTextValueSecondary;
      }
    }
    return "";
  }
  function statusLabel(fieldValueAuxiliary: Value) {
    var findValueSenary = __state.statusOptions.find(function (entryItemDerived?: Value) {
      return entryItemDerived.value === fieldValueAuxiliary;
    });
    return findValueSenary ? findValueSenary.label : fieldValueAuxiliary;
  }
  function cycleLabel(fieldValueAlternate: Value) {
    return __state.$t("maintenance.cycle.".concat(fieldValueAlternate));
  }
  function planCycleLabel(cycleValueValue: Value) {
    if (!cycleValueValue) return "";
    var selectedValueCompact = cycleValueValue.cycle_value || 0,
      selectedValueComputed = cycleValueValue.cycle_unit || "day";
    return "".concat(selectedValueCompact, " ").concat(__state.$t("maintenance.units.".concat(selectedValueComputed)));
  }
  function statusColor(fieldValueBackup: Value) {
    return ({
      active: "green",
      assigned: "blue",
      in_progress: "orange",
      closed: "green",
      paused: "orange",
      pending: "gold",
      disabled: "grey",
      scrapped: "red"
    } as Record<string, Value>)[fieldValueBackup] || "blue";
  }
  function priorityLabel(fieldValueCached: Value) {
    return __state.$t("maintenance.priority.".concat(fieldValueCached));
  }
  function priorityColor(fieldValueCandidate: Value) {
    return ({
      low: "green",
      medium: "orange",
      high: "red"
    } as Record<string, Value>)[fieldValueCandidate] || "blue";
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
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
