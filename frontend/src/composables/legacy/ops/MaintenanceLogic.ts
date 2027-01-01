// @ts-nocheck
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
import moment from "moment";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";

export function useOpsMaintenanceLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const computedValue: DynamicValue = moment;
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const loading = __ref(undefined);
  const saving = __ref(undefined);
  const visible = __ref(undefined);
  const editing = __ref(undefined);
  const keyword = __ref(undefined);
  const status = __ref(undefined);
  const dataList = __ref(undefined);
  const devices = __ref(undefined);
  const deviceTree = __ref(undefined);
  const archives = __ref(undefined);
  const organization = __ref(undefined);
  const users = __ref(undefined);
  const planTargetType = __ref(undefined);
  const planTreeKeys = __ref(undefined);
  const repairTreeKeys = __ref(undefined);
  const alarmPrefillKey = __ref(undefined);
  const form = __ref(undefined);
  const stats = __ref(undefined);
  const mode = __computed(function () {
    var selectedValue = sfcVm.$route.path || "";
    if (selectedValue.endsWith("/MaintenancePlan")) return "plan";
    if (selectedValue.endsWith("/MaintenanceRepair")) return "repair";
    if (selectedValue.endsWith("/MaintenanceWorkOrder")) return "workOrder";
    if (selectedValue.endsWith("/MaintenanceMyWorkOrder")) return "myWorkOrder";
    if (selectedValue.endsWith("/MaintenanceDeviceArchive")) return "archive";
    var selectedValueSecondary = sfcVm.$route.name || "";
    return "维保计划" === selectedValueSecondary ? "plan" : "维保报修" === selectedValueSecondary ? "repair" : "工单管理" === selectedValueSecondary ? "workOrder" : "我的工单" === selectedValueSecondary ? "myWorkOrder" : "archive";
  });
  const title = __computed(function () {
    return sfcVm.translateMaintenanceText(sfcVm.$t("maintenance.titles.".concat(sfcVm.mode)));
  });
  const createText = __computed(function () {
    return "plan" === sfcVm.mode ? sfcVm.$t("maintenance.plan.create") : "repair" === sfcVm.mode ? sfcVm.$t("maintenance.submitRepair") : sfcVm.$t("maintenance.create");
  });
  const isManager = __computed(function () {
    return (sfcVm.$store.getters["account/roles"] || []).some(function (entryItem?: DynamicValue) {
      return "Admin" === entryItem || "Operator" === entryItem || "Admin" === entryItem.id || "Operator" === entryItem.id;
    });
  });
  const canCreate = __computed(function () {
    return "repair" === sfcVm.mode || sfcVm.isManager && ["plan", "archive"].includes(sfcVm.mode);
  });
  const canEdit = __computed(function () {
    return "myWorkOrder" === sfcVm.mode || sfcVm.isManager && ["plan", "workOrder", "archive"].includes(sfcVm.mode);
  });
  const canDelete = __computed(function () {
    return sfcVm.isManager && ["plan", "repair", "workOrder", "archive"].includes(sfcVm.mode);
  });
  const canCreateOrder = __computed(function () {
    return sfcVm.isManager;
  });
  const needsDevice = __computed(function () {
    return ["plan", "repair", "archive"].includes(sfcVm.mode);
  });
  const needsTitle = __computed(function () {
    return ["plan", "repair"].includes(sfcVm.mode);
  });
  const needsDescription = __computed(function () {
    return ["repair", "myWorkOrder"].includes(sfcVm.mode);
  });
  const needsRemark = __computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(sfcVm.mode);
  });
  const showStatusField = __computed(function () {
    return ["plan", "workOrder", "myWorkOrder", "archive"].includes(sfcVm.mode);
  });
  const statusOptions = __computed(function () {
    var componentInstance = sfcVm;
    return ({
      plan: [["active", "maintenance.status.active"], ["paused", "maintenance.status.paused"]],
      repair: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["closed", "maintenance.status.closed"]],
      workOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      myWorkOrder: [["pending", "maintenance.status.pending"], ["assigned", "maintenance.status.assigned"], ["in_progress", "maintenance.status.inProgress"], ["paused", "maintenance.status.paused"], ["closed", "maintenance.status.completed"]],
      archive: [["active", "maintenance.status.active"], ["disabled", "maintenance.status.disabled"], ["scrapped", "maintenance.status.scrapped"]]
    } as Record<string, DynamicValue>)[sfcVm.mode].map(function (entryItemSecondary?: DynamicValue) {
      return {
        value: entryItemSecondary[0],
        label: componentInstance.$t(entryItemSecondary[1])
      };
    });
  });
  const maintenanceUnits = __computed(function () {
    var componentInstanceSecondary = sfcVm;
    return ["day", "week", "month", "year"].map(function (entryItemTertiary?: DynamicValue) {
      return {
        value: entryItemTertiary,
        label: componentInstanceSecondary.$t("maintenance.units.".concat(entryItemTertiary))
      };
    });
  });
  const summaryItems = __computed(function () {
    var selectedValueTertiary: Record<string, DynamicValue> = "US" === String(sfcVm.$i18n && __getLocale() || "").toUpperCase() ? {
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
    return Object.keys(selectedValueTertiary).map(function (entryItemQuaternary?: DynamicValue) {
      return {
        key: entryItemQuaternary,
        label: selectedValueTertiary[entryItemQuaternary]
      };
    });
  });
  const deviceMap = __computed(function () {
    var resultRecord: DynamicValue = {};
    sfcVm.devices.forEach(function (entryItemQuinary?: DynamicValue) {
      entryItemQuinary.uuid && (resultRecord[entryItemQuinary.uuid] = {
        uuid: entryItemQuinary.uuid,
        name: entryItemQuinary.name
      });
    });
    var handleAction = function (itemValue?: DynamicValue) {
      (itemValue || []).forEach(function (entryItemSenary?: DynamicValue) {
        entryItemSenary.value && entryItemSenary.value.type === 1 && entryItemSenary.key && (resultRecord[entryItemSenary.key] = {
          uuid: entryItemSenary.key,
          name: entryItemSenary.text
        });
        handleAction(entryItemSenary.children);
      });
    };
    return handleAction(sfcVm.deviceTree), resultRecord;
  });
  const actionColumn = __computed(function () {
    return {
      title: sfcVm.$t("maintenance.fields.actions"),
      key: "actions",
      scopedSlots: {
        customRender: "actions"
      }
    };
  });
  const columns = __computed(function () {
    var itemList: DynamicValue[] = [{
      title: sfcVm.$t("maintenance.fields.device"),
      dataIndex: "device_name",
      key: "device_name"
    }, {
      title: sfcVm.$t("maintenance.fields.title"),
      dataIndex: "title",
      key: "title",
      scopedSlots: {
        customRender: "maintenanceTitle"
      }
    }, {
      title: sfcVm.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }];
    return "plan" === sfcVm.mode ? [{
      title: sfcVm.$t("maintenance.plan.organization"),
      dataIndex: "organization_name",
      key: "organization_name"
    }, {
      title: sfcVm.$t("maintenance.plan.planName"),
      dataIndex: "title",
      key: "title",
      scopedSlots: {
        customRender: "maintenanceTitle"
      }
    }, {
      title: sfcVm.$t("maintenance.plan.target"),
      dataIndex: "target_name",
      key: "target_name"
    }, {
      title: sfcVm.$t("maintenance.plan.cycle"),
      dataIndex: "cycle_value",
      key: "cycle_value",
      scopedSlots: {
        customRender: "planCycle"
      }
    }, {
      title: sfcVm.$t("maintenance.plan.startDate"),
      dataIndex: "start_date",
      key: "start_date"
    }, {
      title: sfcVm.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }, sfcVm.actionColumn] : "repair" === sfcVm.mode ? ([] as DynamicValue[]).concat(itemList, [{
      title: sfcVm.$t("maintenance.fields.reporter"),
      dataIndex: "reporter_name",
      key: "reporter_name"
    }, {
      title: sfcVm.$t("maintenance.fields.priority"),
      dataIndex: "priority",
      key: "priority",
      scopedSlots: {
        customRender: "priority"
      }
    }, sfcVm.actionColumn]) : "workOrder" === sfcVm.mode || "myWorkOrder" === sfcVm.mode ? ([] as DynamicValue[]).concat(itemList, [{
      title: sfcVm.$t("maintenance.fields.nextDate"),
      dataIndex: "scheduled_date",
      key: "scheduled_date"
    }, {
      title: sfcVm.$t("maintenance.fields.dispatcher"),
      dataIndex: "dispatcher_name",
      key: "dispatcher_name",
      scopedSlots: {
        customRender: "dispatcher"
      }
    }, {
      title: sfcVm.$t("maintenance.fields.assignee"),
      dataIndex: "assignee_name",
      key: "assignee_name"
    }, {
      title: sfcVm.$t("maintenance.fields.alarm"),
      dataIndex: "alarm_count",
      key: "alarm_count",
      scopedSlots: {
        customRender: "alarms"
      }
    }, sfcVm.actionColumn]) : [{
      title: sfcVm.$t("maintenance.fields.device"),
      dataIndex: "device_name",
      key: "device_name"
    }, {
      title: sfcVm.$t("maintenance.fields.manufacturer"),
      dataIndex: "manufacturer",
      key: "manufacturer"
    }, {
      title: sfcVm.$t("maintenance.fields.model"),
      dataIndex: "model",
      key: "model"
    }, {
      title: sfcVm.$t("maintenance.fields.serialNumber"),
      dataIndex: "serial_number",
      key: "serial_number"
    }, {
      title: sfcVm.$t("maintenance.fields.status"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      }
    }, sfcVm.actionColumn];
  });
  function loadOptions() {
    var componentInstanceTertiary = sfcVm;
    Promise.all([maintenanceApi.actiona.options(), monitorApi.monitorTree().catch(function () {
      return {
        data: {}
      };
    })]).then(function (currentValue?: DynamicValue) {
      var computedValueSecondary = toPair(currentValue, 2),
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
  function applyAlarmPrefill(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
    var selectedValueOctonary = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    if ("repair" === sfcVm.mode) {
      var selectedValueNonary = sfcVm.$route.query || {},
        stringValue = String(selectedValueNonary.alarm_id || "");
      if (stringValue) {
        if ("1" === selectedValueNonary.alarm_prefill) {
          var stringValueSecondary = String(selectedValueNonary.device_uuid || ""),
            derivedList = "".concat(stringValue, ":").concat(stringValueSecondary);
          if ((selectedValueOctonary || sfcVm.alarmPrefillKey !== derivedList) && (!(selectedValueOctonary && sfcVm.form.alarm_id === stringValue && stringValueSecondary && sfcVm.form.device_uuids && sfcVm.form.device_uuids.length) || sfcVm.form.device_uuids.includes(stringValueSecondary))) {
            if (sfcVm.form.alarm_id !== stringValue) {
              sfcVm.form = {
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
              sfcVm.editing = false;
              var selectedValueDenary = sfcVm.$store.getters["account/user"] || {};
              sfcVm.form.reporter_name = selectedValueDenary.name || selectedValueDenary.Name || selectedValueDenary.username || selectedValueDenary.Username || "";
            }
            if (sfcVm.form.alarm_id = stringValue, !stringValueSecondary) return sfcVm.alarmPrefillKey = derivedList, sfcVm.visible = true, void sfcVm.clearAlarmPrefillQuery(selectedValueNonary);
            var selectedValueAuxiliary = sfcVm.deviceMap[stringValueSecondary] || {
              uuid: stringValueSecondary,
              name: String(selectedValueNonary.device_name || "")
            };
            sfcVm.form.target_type = "device_list";
            sfcVm.form.target_uuid = selectedValueAuxiliary.uuid;
            sfcVm.form.target_name = selectedValueAuxiliary.name;
            sfcVm.form.device_uuid = selectedValueAuxiliary.uuid;
            sfcVm.form.device_name = selectedValueAuxiliary.name;
            sfcVm.form.device_uuids = [selectedValueAuxiliary.uuid];
            sfcVm.form.device_names = selectedValueAuxiliary.name ? [selectedValueAuxiliary.name] : [];
            sfcVm.repairTreeKeys = [selectedValueAuxiliary.uuid];
            sfcVm.alarmPrefillKey = derivedList;
            sfcVm.visible = true;
            sfcVm.clearAlarmPrefillQuery(selectedValueNonary);
          }
        } else sfcVm.clearAlarmPrefillQuery(selectedValueNonary);
      }
    }
  }
  function clearAlarmPrefillQuery(fieldValue) {
    var computedValueTertiary = mergeRecords({}, fieldValue);
    delete computedValueTertiary.alarm_id;
    delete computedValueTertiary.device_uuid;
    delete computedValueTertiary.device_name;
    delete computedValueTertiary.alarm_prefill;
    sfcVm.$router.replace({
      path: sfcVm.$route.path,
      query: computedValueTertiary
    });
  }
  function load() {
    var componentInstanceQuaternary = sfcVm;
    sfcVm.loading = true;
    var keywordRecord: Record<string, DynamicValue> = {
      keyword: sfcVm.keyword,
      status: sfcVm.status || ""
    };
    "plan" === sfcVm.mode && (keywordRecord.target_type = sfcVm.planTargetType || "");
    var archiveListValue = maintenanceApi.actiona.archiveList;
    "plan" === sfcVm.mode && (archiveListValue = maintenanceApi.actiona.planList);
    "repair" === sfcVm.mode && (archiveListValue = maintenanceApi.actiona.repairList);
    "workOrder" === sfcVm.mode && (archiveListValue = maintenanceApi.actiona.workOrderList);
    "myWorkOrder" === sfcVm.mode && (archiveListValue = maintenanceApi.actiona.myWorkOrderList);
    archiveListValue(keywordRecord).then(function (response?: DynamicValue) {
      var selectedValueAlternate = response.data || {};
      componentInstanceQuaternary.dataList = selectedValueAlternate.list || selectedValueAlternate.data || [];
    }).finally(function () {
      componentInstanceQuaternary.loading = false;
    });
  }
  function loadStats() {
    var componentInstanceQuinary = sfcVm;
    maintenanceApi.actiona.stats().then(function (responseSecondary?: DynamicValue) {
      var selectedValueBackup = responseSecondary.data || {},
        selectedValueCached = selectedValueBackup.data && !Array.isArray(selectedValueBackup.data) ? selectedValueBackup.data : selectedValueBackup;
      componentInstanceQuinary.stats = mergeRecords(mergeRecords({}, componentInstanceQuinary.stats), selectedValueCached || {});
    }).catch(function () {});
  }
  function openCreate() {
    if (sfcVm.editing = false, sfcVm.form = {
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
    }, sfcVm.planTreeKeys = [], sfcVm.repairTreeKeys = [], "repair" === sfcVm.mode) {
      var selectedValueCandidate = sfcVm.$store.getters["account/user"] || {};
      sfcVm.form.reporter_name = selectedValueCandidate.name || selectedValueCandidate.Name || selectedValueCandidate.username || selectedValueCandidate.Username || "";
    }
    sfcVm.form.status = sfcVm.statusOptions[0] && sfcVm.statusOptions[0].value;
    "plan" === sfcVm.mode && (sfcVm.form.start_date = computedValue().format("YYYY-MM-DD"), sfcVm.form.next_date = sfcVm.form.start_date);
    sfcVm.visible = true;
  }
  function openEdit(imagesValue) {
    sfcVm.editing = true;
    sfcVm.form = mergeRecords(mergeRecords({}, {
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
    sfcVm.form.images = sfcVm.parseImages(imagesValue.images);
    "plan" === sfcVm.mode ? (sfcVm.form.target_type = imagesValue.target_type || "device_list", sfcVm.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", sfcVm.form.target_name = imagesValue.target_name || imagesValue.device_name || "", sfcVm.form.device_uuids = sfcVm.parseList(imagesValue.device_uuids), "device_list" === sfcVm.form.target_type && sfcVm.form.device_uuids.length === 0 && sfcVm.form.target_uuid && (sfcVm.form.device_uuids = [sfcVm.form.target_uuid]), sfcVm.form.device_names = sfcVm.parseList(imagesValue.device_names), "device_list" === sfcVm.form.target_type && sfcVm.form.device_names.length === 0 && sfcVm.form.target_name && (sfcVm.form.device_names = [sfcVm.form.target_name]), sfcVm.planTreeKeys = sfcVm.form.device_uuids.slice(), "device_archive" === sfcVm.form.target_type && (sfcVm.planTreeKeys = []), sfcVm.form.start_date = imagesValue.start_date || imagesValue.next_date || "", sfcVm.form.warranty_value = Number(imagesValue.warranty_value || 0), sfcVm.form.cycle_value = Number(imagesValue.cycle_value || 1), sfcVm.form.dispatch_advance_value = Number(imagesValue.dispatch_advance_value || 1)) : "repair" === sfcVm.mode && (sfcVm.form.target_type = imagesValue.target_type || "device_list", sfcVm.form.target_uuid = imagesValue.target_uuid || imagesValue.archive_uuid || imagesValue.device_uuid || "", sfcVm.form.target_name = imagesValue.target_name || imagesValue.device_name || "", sfcVm.form.device_uuids = sfcVm.parseList(imagesValue.device_uuids), sfcVm.form.device_uuids.length === 0 && sfcVm.form.device_uuid && (sfcVm.form.device_uuids = [sfcVm.form.device_uuid]), sfcVm.repairTreeKeys = "device_list" === sfcVm.form.target_type ? sfcVm.form.device_uuids.slice() : []);
    sfcVm.visible = true;
  }
  function syncDevice(entryValue) {
    var findValue = sfcVm.devices.find(function (entryItemSeptenary?: DynamicValue) {
      return entryItemSeptenary.uuid === entryValue;
    });
    sfcVm.form.device_name = findValue ? findValue.name : "";
  }
  function syncAssignee(dataValue) {
    var findValueSecondary = sfcVm.users.find(function (entryItemOctonary?: DynamicValue) {
      return entryItemOctonary.uuid === dataValue;
    });
    sfcVm.form.assignee_name = findValueSecondary ? findValueSecondary.name || findValueSecondary.username : "";
  }
  function onPlanTargetTypeChange() {
    sfcVm.form.target_uuid = "";
    sfcVm.form.target_name = "";
    sfcVm.form.device_uuids = [];
    sfcVm.form.device_names = [];
    sfcVm.planTreeKeys = [];
    sfcVm.form.device_uuid = "";
    sfcVm.form.device_name = "";
    sfcVm.form.archive_uuid = "";
    sfcVm.form.archive_name = "";
  }
  function syncPlanTarget(optionValue) {
    if ("device_archive" === sfcVm.form.target_type) {
      var findValueTertiary = sfcVm.archives.find(function (entryItemNonary?: DynamicValue) {
        return entryItemNonary.uuid === optionValue;
      });
      sfcVm.form.archive_uuid = findValueTertiary ? findValueTertiary.uuid : "";
      sfcVm.form.archive_name = findValueTertiary ? findValueTertiary.device_name : "";
      sfcVm.form.target_name = findValueTertiary ? findValueTertiary.device_name : "";
      sfcVm.form.device_uuid = findValueTertiary ? findValueTertiary.device_uuid : "";
      sfcVm.form.device_name = findValueTertiary ? findValueTertiary.device_name : "";
    } else {
      var findValueQuaternary = sfcVm.devices.find(function (entryItemDenary?: DynamicValue) {
        return entryItemDenary.uuid === optionValue;
      });
      sfcVm.form.device_uuid = findValueQuaternary ? findValueQuaternary.uuid : "";
      sfcVm.form.device_name = findValueQuaternary ? findValueQuaternary.name : "";
      sfcVm.form.target_name = findValueQuaternary ? findValueQuaternary.name : "";
      sfcVm.form.archive_uuid = "";
      sfcVm.form.archive_name = "";
    }
  }
  function syncPlanTargets(inputValue) {
    var componentInstanceSenary = sfcVm,
      getSelectedDeviceUuidsValue = sfcVm.getSelectedDeviceUuids(inputValue),
      derivedListSecondary = getSelectedDeviceUuidsValue.map(function (entryItemAuxiliary?: DynamicValue) {
        return componentInstanceSenary.deviceMap[entryItemAuxiliary];
      }).filter(Boolean).map(function (entryItemAlternate?: DynamicValue) {
        return entryItemAlternate.name;
      });
    sfcVm.form.device_uuids = getSelectedDeviceUuidsValue;
    sfcVm.form.device_names = derivedListSecondary;
    sfcVm.form.target_uuid = getSelectedDeviceUuidsValue[0] || "";
    sfcVm.form.target_name = derivedListSecondary.join(", ");
    sfcVm.form.device_uuid = getSelectedDeviceUuidsValue[0] || "";
    sfcVm.form.device_name = derivedListSecondary[0] || "";
  }
  function onRepairTargetTypeChange() {
    sfcVm.form.target_uuid = "";
    sfcVm.form.target_name = "";
    sfcVm.form.archive_uuid = "";
    sfcVm.form.archive_name = "";
    sfcVm.form.device_uuid = "";
    sfcVm.form.device_name = "";
    sfcVm.form.device_uuids = [];
    sfcVm.form.device_names = [];
    sfcVm.repairTreeKeys = [];
  }
  function syncRepairTargets(resultValue) {
    var componentInstanceSeptenary = sfcVm,
      getSelectedDeviceUuidsValueSecondary = sfcVm.getSelectedDeviceUuids(resultValue),
      derivedListTertiary = getSelectedDeviceUuidsValueSecondary.map(function (entryItemBackup?: DynamicValue) {
        return componentInstanceSeptenary.deviceMap[entryItemBackup];
      }).filter(Boolean).map(function (entryItemCached?: DynamicValue) {
        return entryItemCached.name;
      });
    sfcVm.form.device_uuids = getSelectedDeviceUuidsValueSecondary;
    sfcVm.form.device_names = derivedListTertiary;
    sfcVm.form.device_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
    sfcVm.form.device_name = derivedListTertiary[0] || "";
    sfcVm.form.target_uuid = getSelectedDeviceUuidsValueSecondary[0] || "";
    sfcVm.form.target_name = derivedListTertiary.join(", ");
    sfcVm.form.archive_uuid = "";
    sfcVm.form.archive_name = "";
  }
  function syncRepairArchive(cellValue) {
    var findValueQuinary = sfcVm.archives.find(function (entryItemCandidate?: DynamicValue) {
      return entryItemCandidate.uuid === cellValue;
    });
    sfcVm.form.archive_uuid = findValueQuinary ? findValueQuinary.uuid : "";
    sfcVm.form.archive_name = findValueQuinary ? findValueQuinary.device_name : "";
    sfcVm.form.target_uuid = findValueQuinary ? findValueQuinary.uuid : "";
    sfcVm.form.target_name = findValueQuinary ? findValueQuinary.device_name : "";
    sfcVm.form.device_uuid = findValueQuinary ? findValueQuinary.device_uuid : "";
    sfcVm.form.device_name = findValueQuinary ? findValueQuinary.device_name : "";
    sfcVm.form.device_uuids = findValueQuinary && findValueQuinary.device_uuid ? [findValueQuinary.device_uuid] : [];
    sfcVm.form.device_names = findValueQuinary && findValueQuinary.device_name ? [findValueQuinary.device_name] : [];
    sfcVm.repairTreeKeys = [];
  }
  function parseImages(rowValue) {
    if (Array.isArray(rowValue)) return rowValue;
    if (!rowValue) return [];
    try {
      var parsedData = JSON.parse(rowValue);
      return Array.isArray(parsedData) ? parsedData : [];
    } catch (localValue: DynamicValue) {
      return [];
    }
  }
  function beforeRepairUpload(recordItemSecondary) {
    var componentInstanceOctonary = sfcVm,
      normalizedText = String(recordItemSecondary.type || "").toLowerCase(),
      popValue: DynamicValue = String(recordItemSecondary.name || "").toLowerCase().split(".").pop();
    if (!["image/jpeg", "image/png"].includes(normalizedText) && !["jpg", "jpeg", "png"].includes(popValue)) return __message.error(sfcVm.$t("maintenance.repair.invalidImageType")), false;
    if (recordItemSecondary.size > 5242880) return __message.error(sfcVm.$t("maintenance.repair.invalidImageSize")), false;
    if (sfcVm.form.images.length >= 5) return __message.warning(sfcVm.$t("maintenance.repair.maxImages")), false;
    var fileReaderInstance = new FileReader();
    return fileReaderInstance.onload = function (event?: DynamicValue) {
      componentInstanceOctonary.form.images.length < 5 && componentInstanceOctonary.form.images.push({
        name: recordItemSecondary.name,
        url: event.target.result
      });
    }, fileReaderInstance.onerror = function () {
      return __message.error(componentInstanceOctonary.$t("maintenance.repair.imageReadFailed"));
    }, fileReaderInstance.readAsDataURL(recordItemSecondary), false;
  }
  function removeRepairImage(payloadValue) {
    sfcVm.form.images.splice(payloadValue, 1);
  }
  function decorateDeviceTree(fieldValueSecondary) {
    var componentInstanceNonary = sfcVm;
    return (fieldValueSecondary || []).map(function (entryItemCaptured?: DynamicValue) {
      return mergeRecords(mergeRecords({}, entryItemCaptured), {}, {
        children: componentInstanceNonary.decorateDeviceTree(entryItemCaptured.children)
      });
    });
  }
  function getSelectedDeviceUuids(fieldValueTertiary) {
    var valueSet = new Set(Array.isArray(fieldValueTertiary) ? fieldValueTertiary : []),
      itemListSecondary: DynamicValue[] = [],
      resultRecordSecondary: Record<string, DynamicValue> = {},
      handleActionSecondary = function (fieldValueQuaternary?: DynamicValue) {
        (fieldValueQuaternary || []).forEach(function (entryItemCombined?: DynamicValue) {
          (entryItemCombined.value || {}).type === 1 && entryItemCombined.key && !resultRecordSecondary[entryItemCombined.key] && (resultRecordSecondary[entryItemCombined.key] = true, itemListSecondary.push(entryItemCombined.key));
          handleActionSecondary(entryItemCombined.children);
        });
      },
      handleActionTertiary = function (fieldValueQuinary?: DynamicValue) {
        (fieldValueQuinary || []).forEach(function (entryItemCompact?: DynamicValue) {
          valueSet.has(entryItemCompact.key) && (entryItemCompact.value && entryItemCompact.value.type === 1 ? resultRecordSecondary[entryItemCompact.key] || (resultRecordSecondary[entryItemCompact.key] = true, itemListSecondary.push(entryItemCompact.key)) : handleActionSecondary(entryItemCompact.children));
          handleActionTertiary(entryItemCompact.children);
        });
      };
    return handleActionTertiary(sfcVm.deviceTree), itemListSecondary;
  }
  function parseList(fieldValueSenary) {
    if (Array.isArray(fieldValueSenary)) return fieldValueSenary;
    if (!fieldValueSenary) return [];
    try {
      var parsedDataSecondary = JSON.parse(fieldValueSenary);
      return Array.isArray(parsedDataSecondary) ? parsedDataSecondary : [fieldValueSenary];
    } catch (currentValueSecondary: DynamicValue) {
      return String(fieldValueSenary).split(",").map(function (entryItemComputed?: DynamicValue) {
        return entryItemComputed.trim();
      }).filter(Boolean);
    }
  }
  function datePickerValue(fieldValueSeptenary) {
    return fieldValueSeptenary ? computedValue(fieldValueSeptenary, "YYYY-MM-DD") : null;
  }
  function onDateChange(fieldValueOctonary, formatValue) {
    sfcVm.form[fieldValueOctonary] = formatValue ? formatValue.format("YYYY-MM-DD") : "";
    "start_date" !== fieldValueOctonary || sfcVm.form.next_date || (sfcVm.form.next_date = sfcVm.form.start_date);
  }
  function save() {
    var componentInstanceDenary = sfcVm;
    if (("plan" !== sfcVm.mode || sfcVm.validatePlan()) && ("repair" !== sfcVm.mode || sfcVm.validateRepair())) {
      var currentValueTertiary: DynamicValue;
      sfcVm.saving = true;
      "plan" === sfcVm.mode && (currentValueTertiary = sfcVm.editing ? maintenanceApi.actiona.planEdit : maintenanceApi.actiona.planAdd);
      "repair" === sfcVm.mode && (currentValueTertiary = maintenanceApi.actiona.repairAdd);
      "workOrder" === sfcVm.mode && (currentValueTertiary = maintenanceApi.actiona.workOrderEdit);
      "myWorkOrder" === sfcVm.mode && (currentValueTertiary = maintenanceApi.actiona.myWorkOrderEdit);
      "archive" === sfcVm.mode && (currentValueTertiary = sfcVm.editing ? maintenanceApi.actiona.archiveEdit : maintenanceApi.actiona.archiveAdd);
      "plan" === sfcVm.mode && (sfcVm.form.next_date = sfcVm.form.start_date, sfcVm.form.cycle_type = "".concat(sfcVm.form.cycle_value).concat(sfcVm.form.cycle_unit));
      var computedValueQuaternary = mergeRecords({}, sfcVm.form);
      "plan" === sfcVm.mode && (computedValueQuaternary.device_uuids = JSON.stringify(sfcVm.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(sfcVm.form.device_names || []));
      "repair" === sfcVm.mode && (computedValueQuaternary.alarm_id = sfcVm.form.alarm_id ? Number(sfcVm.form.alarm_id) : 0, computedValueQuaternary.device_uuids = JSON.stringify(sfcVm.form.device_uuids || []), computedValueQuaternary.device_names = JSON.stringify(sfcVm.form.device_names || []), computedValueQuaternary.images = JSON.stringify(sfcVm.form.images || []));
      currentValueTertiary(computedValueQuaternary).then(function () {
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
    var selectedValueCaptured = "device_list" === sfcVm.form.target_type ? sfcVm.form.device_uuids && sfcVm.form.device_uuids.length > 0 : sfcVm.form.target_uuid;
    return sfcVm.form.title && selectedValueCaptured && sfcVm.form.start_date ? !(!sfcVm.form.cycle_value || sfcVm.form.cycle_value < 1) || (__message.warning(sfcVm.$t("maintenance.plan.invalidCycle")), false) : (__message.warning(sfcVm.$t("maintenance.plan.requiredFields")), false);
  }
  function validateRepair() {
    return !!(("device_archive" === sfcVm.form.target_type ? Boolean(sfcVm.form.target_uuid) : Boolean(sfcVm.form.device_uuids && sfcVm.form.device_uuids.length)) && String(sfcVm.form.title || "").trim() && String(sfcVm.form.description || "").trim() && String(sfcVm.form.reporter_name || "").trim()) || (__message.warning(sfcVm.$t("maintenance.repair.requiredFields")), false);
  }
  function remove(recordData) {
    var currentValueQuaternary: DynamicValue,
      componentInstanceAuxiliary = sfcVm;
    "plan" === sfcVm.mode && (currentValueQuaternary = maintenanceApi.actiona.planDelete);
    "repair" === sfcVm.mode && (currentValueQuaternary = maintenanceApi.actiona.repairDelete);
    "workOrder" === sfcVm.mode && (currentValueQuaternary = maintenanceApi.actiona.workOrderDelete);
    "archive" === sfcVm.mode && (currentValueQuaternary = maintenanceApi.actiona.archiveDelete);
    currentValueQuaternary({
      uuid: recordData.uuid
    }).then(function (responseTertiary?: DynamicValue) {
      var selectedValueCombined = responseTertiary && responseTertiary.data ? Number(responseTertiary.data.code) : -1;
      if (![0, 200].includes(selectedValueCombined)) throw new Error("maintenance delete failed");
      __message.success(componentInstanceAuxiliary.$t("maintenance.deleteSuccess"));
      componentInstanceAuxiliary.load();
      componentInstanceAuxiliary.loadStats();
    }).catch(function () {
      __message.error(componentInstanceAuxiliary.$t("maintenance.deleteFailed"));
    });
  }
  function canDeleteRecord(workOrderUuidValue) {
    return !!sfcVm.canDelete && ("repair" !== sfcVm.mode || !workOrderUuidValue.work_order_uuid);
  }
  function createOrder(recordItem) {
    var componentInstanceAlternate = sfcVm;
    __confirm({
      title: sfcVm.$t("maintenance.createOrder"),
      content: sfcVm.$t("maintenance.confirmCreateOrder"),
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
  function alarmSummary(alarmsValue) {
    var componentInstanceBackup = sfcVm;
    return (Array.isArray(alarmsValue && alarmsValue.alarms) ? alarmsValue.alarms : alarmsValue && alarmsValue.alarms ? [alarmsValue.alarms] : []).map(function (entryItemContextual?: DynamicValue) {
      return entryItemContextual && "object" === typeOfValue(entryItemContextual) ? componentInstanceBackup.translateMaintenanceText(entryItemContextual.alarm_name || entryItemContextual.alarm_message || entryItemContextual.name || entryItemContextual.message || entryItemContextual.title) : componentInstanceBackup.translateMaintenanceText(entryItemContextual);
    }).filter(Boolean).join(", ");
  }
  function dispatcherLabel(fieldValueNonary) {
    return fieldValueNonary ? "system" === fieldValueNonary ? sfcVm.$t("maintenance.dispatcher.system") : fieldValueNonary : "-";
  }
  function translateMaintenanceText(fieldValueDenary) {
    var extractMaintenanceTextValue = sfcVm.extractMaintenanceText(fieldValueDenary);
    return extractMaintenanceTextValue ? sfcVm.$te(extractMaintenanceTextValue) && sfcVm.extractMaintenanceText(sfcVm.$t(extractMaintenanceTextValue)) || extractMaintenanceTextValue : "";
  }
  function extractMaintenanceText(mapValue) {
    var componentInstanceCached = sfcVm;
    if (null == mapValue) return "";
    if ("string" == typeof mapValue || "number" == typeof mapValue || "boolean" == typeof mapValue) return String(mapValue);
    if (Array.isArray(mapValue)) return mapValue.map(function (entryItemCurrent?: DynamicValue) {
      return componentInstanceCached.extractMaintenanceText(entryItemCurrent);
    }).filter(Boolean).join(", ");
    if ("object" === typeOfValue(mapValue)) for (var numericValue = 0, itemListTertiary: DynamicValue[] = [sfcVm.mode, "name", "title", "label", "message", "text", "value", "alarm_name", "alarm_message"]; numericValue < itemListTertiary.length; numericValue++) {
      var numericValueValue = itemListTertiary[numericValue];
      if (Object.prototype.hasOwnProperty.call(mapValue, numericValueValue)) {
        var extractMaintenanceTextValueSecondary = sfcVm.extractMaintenanceText(mapValue[numericValueValue]);
        if (extractMaintenanceTextValueSecondary) return extractMaintenanceTextValueSecondary;
      }
    }
    return "";
  }
  function statusLabel(fieldValueAuxiliary) {
    var findValueSenary = sfcVm.statusOptions.find(function (entryItemDerived?: DynamicValue) {
      return entryItemDerived.value === fieldValueAuxiliary;
    });
    return findValueSenary ? findValueSenary.label : fieldValueAuxiliary;
  }
  function cycleLabel(fieldValueAlternate) {
    return sfcVm.$t("maintenance.cycle.".concat(fieldValueAlternate));
  }
  function planCycleLabel(cycleValueValue) {
    if (!cycleValueValue) return "";
    var selectedValueCompact = cycleValueValue.cycle_value || 0,
      selectedValueComputed = cycleValueValue.cycle_unit || "day";
    return "".concat(selectedValueCompact, " ").concat(sfcVm.$t("maintenance.units.".concat(selectedValueComputed)));
  }
  function statusColor(fieldValueBackup) {
    return ({
      active: "green",
      assigned: "blue",
      in_progress: "orange",
      closed: "green",
      paused: "orange",
      pending: "gold",
      disabled: "grey",
      scrapped: "red"
    } as Record<string, DynamicValue>)[fieldValueBackup] || "blue";
  }
  function priorityLabel(fieldValueCached) {
    return sfcVm.$t("maintenance.priority.".concat(fieldValueCached));
  }
  function priorityColor(fieldValueCandidate) {
    return ({
      low: "green",
      medium: "orange",
      high: "red"
    } as Record<string, DynamicValue>)[fieldValueCandidate] || "blue";
  }
  const __state: Record<string, DynamicValue> = {
    get loading() {return loading.value;},
    set loading(v: DynamicValue) {loading.value = v;},
    get saving() {return saving.value;},
    set saving(v: DynamicValue) {saving.value = v;},
    get visible() {return visible.value;},
    set visible(v: DynamicValue) {visible.value = v;},
    get editing() {return editing.value;},
    set editing(v: DynamicValue) {editing.value = v;},
    get keyword() {return keyword.value;},
    set keyword(v: DynamicValue) {keyword.value = v;},
    get status() {return status.value;},
    set status(v: DynamicValue) {status.value = v;},
    get dataList() {return dataList.value;},
    set dataList(v: DynamicValue) {dataList.value = v;},
    get devices() {return devices.value;},
    set devices(v: DynamicValue) {devices.value = v;},
    get deviceTree() {return deviceTree.value;},
    set deviceTree(v: DynamicValue) {deviceTree.value = v;},
    get archives() {return archives.value;},
    set archives(v: DynamicValue) {archives.value = v;},
    get organization() {return organization.value;},
    set organization(v: DynamicValue) {organization.value = v;},
    get users() {return users.value;},
    set users(v: DynamicValue) {users.value = v;},
    get planTargetType() {return planTargetType.value;},
    set planTargetType(v: DynamicValue) {planTargetType.value = v;},
    get planTreeKeys() {return planTreeKeys.value;},
    set planTreeKeys(v: DynamicValue) {planTreeKeys.value = v;},
    get repairTreeKeys() {return repairTreeKeys.value;},
    set repairTreeKeys(v: DynamicValue) {repairTreeKeys.value = v;},
    get alarmPrefillKey() {return alarmPrefillKey.value;},
    set alarmPrefillKey(v: DynamicValue) {alarmPrefillKey.value = v;},
    get form() {return form.value;},
    set form(v: DynamicValue) {form.value = v;},
    get stats() {return stats.value;},
    set stats(v: DynamicValue) {stats.value = v;},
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
  const __refsList: Record<string, DynamicValue> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
  const sfcVm: DynamicValue = new Proxy(__state, {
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
  __watch(() => __getPath(sfcVm, "$route.path"), function (newValue: DynamicValue, oldValue: DynamicValue) {
    sfcVm.status = void 0;
    sfcVm.form = {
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
    sfcVm.planTreeKeys = [];
    sfcVm.repairTreeKeys = [];
    sfcVm.alarmPrefillKey = "";
    sfcVm.applyAlarmPrefill();
    sfcVm.load();
    sfcVm.loadStats();
  });
  __watch(() => __getPath(sfcVm, "$route.query"), function (newValue: DynamicValue, oldValue: DynamicValue) {
    sfcVm.applyAlarmPrefill();
  });
  (() => {
    sfcVm.loadOptions();
    sfcVm.load();
    sfcVm.loadStats();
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
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}
