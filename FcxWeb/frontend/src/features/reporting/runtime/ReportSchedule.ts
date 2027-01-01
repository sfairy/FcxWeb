import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
export function openEvent(this: DynamicValue) {
  this.editingEvent = false;
  this.eventFormats = ["xlsx"];
  this.fillTargetPath = "";
  this.eventPeriodOffset = 0;
  this.eventDraft = {
    uuid: "",
    templateUuid: this.templateUuid,
    name: "",
    eventType: "output",
    cronExpression: "0 0 8 * * *",
    intervalSeconds: 0,
    timeZone: "Asia/Shanghai",
    enabled: true,
    outputFormats: "[]",
    recipients: "",
    config: ""
  };
  this.scheduleMode = "daily";
  this.scheduleTime = "08:00";
  this.scheduleWeekdays = [1];
  this.scheduleMonthDay = 1;
  this.eventVisible = true;
}
export function editEvent(this: DynamicValue, timeZoneValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  this.editingEvent = true;
  this.eventDraft = mergeRecords(mergeRecords({}, timeZoneValue), {}, {
    timeZone: timeZoneValue.timeZone || "Asia/Shanghai",
    templateUuid: this.templateUuid
  });
  try {
    var parsedData: DynamicValue = JSON.parse(timeZoneValue.outputFormats || "[]");
    this.eventFormats = Array.isArray(parsedData) ? parsedData.filter(function (this: DynamicValue, entryItem?: DynamicValue) {
      return componentInstance.supportedFormats.includes(entryItem);
    }) : ["xlsx"];
  } catch (fieldValue) {
    this.eventFormats = ["xlsx"];
  }
  try {
    var endpointMap: DynamicValue = JSON.parse(timeZoneValue.config || "{}") || {};
    this.fillTargetPath = endpointMap.fill && endpointMap.fill.targetPath || endpointMap.target && endpointMap.target.path || endpointMap.fillTargetPath || endpointMap.targetPath || "";
    this.eventPeriodOffset = Number((endpointMap.parameters || endpointMap).periodOffset) || 0;
  } catch (fieldValue) {
    this.fillTargetPath = "";
    this.eventPeriodOffset = 0;
  }
  this.parseSchedule(timeZoneValue);
  this.eventVisible = true;
}
export function parseSchedule(this: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValue2: DynamicValue = Number(selectedValue.intervalSeconds) || 0,
    derivedList: DynamicValue = String(selectedValue.cronExpression || "").trim().split(/\s+/);
  if (!selectedValue.cronExpression && selectedValue2 > 0) this.scheduleMode = "interval";else {
    if (derivedList.length === 6 && "0" === derivedList[0] && "*" === derivedList[3] && "*" === derivedList[4]) {
      var derivedList2: DynamicValue = "".concat(String(derivedList[1]).padStart(2, "0"), ":").concat(String(derivedList[2]).padStart(2, "0")),
        sUNRecord: Record<string, DynamicValue> = {
          SUN: 7,
          MON: 1,
          TUE: 2,
          WED: 3,
          THU: 4,
          FRI: 5,
          SAT: 6
        };
      if ("*" === derivedList[5] && /^\d+$/.test(derivedList[1]) && /^\d+$/.test(derivedList[2])) return this.scheduleMode = "daily", void (this.scheduleTime = derivedList2);
      if ("*" !== derivedList[5]) {
        var derivedList3: DynamicValue = derivedList[5].split(",").map(function (this: DynamicValue, entryItem?: DynamicValue) {
          return /^\d+$/.test(entryItem) ? Number(entryItem) === 0 ? 7 : Number(entryItem) : sUNRecord[String(entryItem).toUpperCase()];
        }).filter(function (this: DynamicValue, entryItem?: DynamicValue) {
          return entryItem >= 1 && entryItem <= 7;
        });
        if (derivedList3.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = toArray(new Set(derivedList3)).sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItem2?: DynamicValue) {
          return leftItem - leftItem2;
        }), void (this.scheduleTime = derivedList2);
      }
    }
    if (derivedList.length === 6 && "0" === derivedList[0] && "*" === derivedList[5] && "*" === derivedList[4] && /^\d+$/.test(derivedList[3]) && /^\d+$/.test(derivedList[1]) && /^\d+$/.test(derivedList[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(derivedList[3]), 1), 31), void (this.scheduleTime = "".concat(String(derivedList[1]).padStart(2, "0"), ":").concat(String(derivedList[2]).padStart(2, "0")));
    this.scheduleMode = "advanced";
  }
}
export function scheduleLabel(this: DynamicValue) {
  var selectedValue: DynamicValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  if (!selectedValue.cronExpression && Number(selectedValue.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
    seconds: selectedValue.intervalSeconds
  });
  var derivedList: DynamicValue = String(selectedValue.cronExpression || "").trim().split(/\s+/);
  if (derivedList.length === 6 && "0" === derivedList[0] && "*" === derivedList[3] && "*" === derivedList[4] && /^\d+$/.test(derivedList[1]) && /^\d+$/.test(derivedList[2])) {
    var derivedList2: DynamicValue = "".concat(String(derivedList[1]).padStart(2, "0"), ":").concat(String(derivedList[2]).padStart(2, "0"));
    if ("*" === derivedList[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
      time: derivedList2
    });
    var resultRecord: Record<string, DynamicValue> = {
        1: this.$t("customReport.monday"),
        2: this.$t("customReport.tuesday"),
        3: this.$t("customReport.wednesday"),
        4: this.$t("customReport.thursday"),
        5: this.$t("customReport.friday"),
        6: this.$t("customReport.saturday"),
        0: this.$t("customReport.sunday")
      },
      derivedList3: DynamicValue = derivedList[5].split(",").map(function (this: DynamicValue, entryItem?: DynamicValue) {
        return /^\d+$/.test(entryItem) ? resultRecord[Number(entryItem) === 0 ? 0 : Number(entryItem)] : void 0;
      }).filter(Boolean);
    if (derivedList3.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
      days: derivedList3.join("、"),
      time: derivedList2
    });
  }
  return derivedList.length === 6 && "0" === derivedList[0] && "*" === derivedList[5] && "*" === derivedList[4] && /^\d+$/.test(derivedList[3]) && /^\d+$/.test(derivedList[1]) && /^\d+$/.test(derivedList[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
    day: Number(derivedList[3]),
    time: "".concat(String(derivedList[1]).padStart(2, "0"), ":").concat(String(derivedList[2]).padStart(2, "0"))
  }) : selectedValue.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
}
export function buildSchedule(this: DynamicValue) {
  if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (__message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
  if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (__message.warning(this.$t("customReport.runtimeCronInvalid")), false);
  var execValue: DynamicValue = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
  if (!execValue || Number(execValue[1]) > 23 || Number(execValue[2]) > 59) return __message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
  var padStartValue: DynamicValue = String(Number(execValue[2])).padStart(2, "0"),
    padStartValue2: DynamicValue = String(Number(execValue[1])).padStart(2, "0");
  if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValue2, " * * *"), true;
  if ("weekly" === this.scheduleMode) {
    if (!this.scheduleWeekdays.length) return __message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
    var joinedText: DynamicValue = toArray(new Set(this.scheduleWeekdays)).sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItem2?: DynamicValue) {
      return leftItem - leftItem2;
    }).map(function (this: DynamicValue, entryItem?: DynamicValue) {
      return entryItem === 7 ? 0 : entryItem;
    }).join(",");
    return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValue2, " * * ").concat(joinedText), true;
  }
  if ("monthly" === this.scheduleMode) {
    var minValue: DynamicValue = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
    return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValue2, " ").concat(minValue, " * *"), true;
  }
  return true;
}
export function loadEvents(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return fieldValue = componentInstance.requestGeneration, componentInstance.eventsLoading = true, loopCursor.prev = 2, loopCursor.next = 5, customReportApi.customReportEvents(componentInstance.templateUuid);
        case 5:
          if (fieldValue2 = loopCursor.sent, fieldValue === componentInstance.requestGeneration) {
            loopCursor.next = 8;
            break;
          }
          return loopCursor.abrupt("return");
        case 8:
          if ((fieldValue3 = fieldValue2 && fieldValue2.data) && Number(fieldValue3.code) === 0) {
            loopCursor.next = 11;
            break;
          }
          throw new Error(fieldValue3 && fieldValue3.error || componentInstance.$t("customReport.runtimeEventsLoadFailed"));
        case 11:
          componentInstance.events = Array.isArray(fieldValue3.list) ? fieldValue3.list : [];
          loopCursor.next = 17;
          break;
        case 14:
          loopCursor.prev = 14;
          loopCursor.t0 = loopCursor.catch(2);
          fieldValue === componentInstance.requestGeneration && __message.error(loopCursor.t0.message || componentInstance.$t("customReport.runtimeEventsLoadFailed"));
        case 17:
          return loopCursor.prev = 17, fieldValue === componentInstance.requestGeneration && (componentInstance.eventsLoading = false), loopCursor.finish(17);
        case 20:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[2, 14, 17, 20]]);
  }))();
}
export function saveEvent(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (!componentInstance.eventSaving) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          if (componentInstance.eventDraft.name) {
            loopCursor.next = 5;
            break;
          }
          return __message.warning(componentInstance.$t("customReport.runtimeEventNameRequired")), loopCursor.abrupt("return");
        case 5:
          if (componentInstance.buildSchedule()) {
            loopCursor.next = 7;
            break;
          }
          return loopCursor.abrupt("return");
        case 7:
          if (componentInstance.eventFormats.length) {
            loopCursor.next = 10;
            break;
          }
          return __message.warning(componentInstance.$t("customReport.runtimeOutputFormatRequired")), loopCursor.abrupt("return");
        case 10:
          if ("fill" !== componentInstance.eventDraft.eventType || componentInstance.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(componentInstance.fillTargetPath)) {
            loopCursor.next = 13;
            break;
          }
          return __message.warning(componentInstance.$t("customReport.runtimeFillPathInvalid")), loopCursor.abrupt("return");
        case 13:
          if (!("fill" === componentInstance.eventDraft.eventType && componentInstance.eventFormats.length > 1)) {
            loopCursor.next = 16;
            break;
          }
          return __message.warning(componentInstance.$t("customReport.runtimeFillMultiFormat")), loopCursor.abrupt("return");
        case 16:
          if (loopCursor.prev = 16, (fieldValue = componentInstance.eventDraft.config ? JSON.parse(componentInstance.eventDraft.config) : {}) && "object" === typeOfValue(fieldValue) && !Array.isArray(fieldValue)) {
            loopCursor.next = 20;
            break;
          }
          throw new Error();
        case 20:
          if (void 0 === fieldValue.parameters || fieldValue.parameters && "object" === typeOfValue(fieldValue.parameters) && !Array.isArray(fieldValue.parameters)) {
            loopCursor.next = 22;
            break;
          }
          throw new Error();
        case 22:
          loopCursor.next = 28;
          break;
        case 24:
          return loopCursor.prev = 24, loopCursor.t0 = loopCursor.catch(16), __message.warning(componentInstance.$t("customReport.runtimeParamInvalid")), loopCursor.abrupt("return");
        case 28:
          if (fieldValue.parameters ? fieldValue.parameters = mergeRecords(mergeRecords({}, fieldValue.parameters), {}, {
            periodOffset: componentInstance.eventPeriodOffset
          }) : fieldValue.periodOffset = componentInstance.eventPeriodOffset, "fill" === componentInstance.eventDraft.eventType && (fieldValue.fill = mergeRecords(mergeRecords({}, fieldValue.fill || {}), {}, {
            targetPath: componentInstance.fillTargetPath
          })), componentInstance.eventSaving = true, loopCursor.prev = 31, fieldValue2 = mergeRecords(mergeRecords({}, componentInstance.eventDraft), {}, {
            config: JSON.stringify(fieldValue),
            templateUuid: componentInstance.templateUuid,
            intervalSeconds: Number(componentInstance.eventDraft.intervalSeconds) || 0,
            outputFormats: JSON.stringify(componentInstance.eventFormats)
          }), !componentInstance.editingEvent) {
            loopCursor.next = 39;
            break;
          }
          return loopCursor.next = 36, customReportApi.updateCustomReportEvent(componentInstance.eventDraft.uuid, fieldValue2);
        case 36:
          loopCursor.t1 = loopCursor.sent;
          loopCursor.next = 42;
          break;
        case 39:
          return loopCursor.next = 41, customReportApi.customReportEvent(fieldValue2);
        case 41:
          loopCursor.t1 = loopCursor.sent;
        case 42:
          if (fieldValue3 = loopCursor.t1, (fieldValue4 = fieldValue3 && fieldValue3.data) && Number(fieldValue4.code) === 0) {
            loopCursor.next = 46;
            break;
          }
          throw new Error(fieldValue4 && fieldValue4.error || componentInstance.$t("customReport.runtimeEventSaveFailed"));
        case 46:
          return componentInstance.eventVisible = false, loopCursor.next = 49, componentInstance.loadEvents();
        case 49:
          componentInstance.$emit("changed");
          loopCursor.next = 55;
          break;
        case 52:
          loopCursor.prev = 52;
          loopCursor.t2 = loopCursor.catch(31);
          __message.error(loopCursor.t2.message || componentInstance.$t("customReport.runtimeEventSaveFailed"));
        case 55:
          return loopCursor.prev = 55, componentInstance.eventSaving = false, loopCursor.finish(55);
        case 58:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[16, 24], [31, 52, 55, 58]]);
  }))();
}
export function toggleEvent(this: DynamicValue, recordItem?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (recordItem && !componentInstance.eventTogglingUuid) {
            loopCursor.next = 2;
            break;
          }
          return loopCursor.abrupt("return");
        case 2:
          return componentInstance.eventTogglingUuid = recordItem.uuid, loopCursor.prev = 3, fieldValue = mergeRecords(mergeRecords({}, recordItem), {}, {
            enabled: !recordItem.enabled,
            templateUuid: componentInstance.templateUuid
          }), loopCursor.next = 7, customReportApi.updateCustomReportEvent(recordItem.uuid, fieldValue);
        case 7:
          if (fieldValue2 = loopCursor.sent, (fieldValue3 = fieldValue2 && fieldValue2.data) && Number(fieldValue3.code) === 0) {
            loopCursor.next = 11;
            break;
          }
          throw new Error(fieldValue3 && fieldValue3.error || componentInstance.$t("customReport.runtimeToggleFailed"));
        case 11:
          return loopCursor.next = 13, componentInstance.loadEvents();
        case 13:
          componentInstance.$emit("changed");
          __message.success(fieldValue.enabled ? componentInstance.$t("customReport.runtimeEventEnabled") : componentInstance.$t("customReport.runtimeEventDisabled"));
          loopCursor.next = 20;
          break;
        case 17:
          loopCursor.prev = 17;
          loopCursor.t0 = loopCursor.catch(3);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.runtimeToggleFailed"));
        case 20:
          return loopCursor.prev = 20, componentInstance.eventTogglingUuid = "", loopCursor.finish(20);
        case 23:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[3, 17, 20, 23]]);
  }))();
}
export function removeEvent(this: DynamicValue, recordData?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportEventDelete(recordData.uuid);
        case 3:
          if (fieldValue = loopCursor.sent, (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0) {
            loopCursor.next = 7;
            break;
          }
          throw new Error(fieldValue2 && fieldValue2.error ? fieldValue2.error : componentInstance.$t("customReport.runtimeEventDeleteFailed"));
        case 7:
          return loopCursor.next = 9, componentInstance.loadEvents();
        case 9:
          componentInstance.$emit("changed");
          loopCursor.next = 15;
          break;
        case 12:
          loopCursor.prev = 12;
          loopCursor.t0 = loopCursor.catch(0);
          __message.error(loopCursor.t0.message || componentInstance.$t("customReport.runtimeEventDeleteFailed"));
        case 15:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[0, 12]]);
  }))();
}