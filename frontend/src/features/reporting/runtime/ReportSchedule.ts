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
  var componentInstanceDenary = this;
  this.editingEvent = true;
  this.eventDraft = mergeRecords(mergeRecords({}, timeZoneValue), {}, {
    timeZone: timeZoneValue.timeZone || "Asia/Shanghai",
    templateUuid: this.templateUuid
  });
  try {
    var parsedData = JSON.parse(timeZoneValue.outputFormats || "[]");
    this.eventFormats = Array.isArray(parsedData) ? parsedData.filter(function (this: DynamicValue, entryItemQuinary?: DynamicValue) {
      return componentInstanceDenary.supportedFormats.includes(entryItemQuinary);
    }) : ["xlsx"];
  } catch (currentFieldValueComputed: DynamicValue) {
    this.eventFormats = ["xlsx"];
  }
  try {
    var selectedValueSecondary = JSON.parse(timeZoneValue.config || "{}") || {};
    this.fillTargetPath = selectedValueSecondary.fill && selectedValueSecondary.fill.targetPath || selectedValueSecondary.target && selectedValueSecondary.target.path || selectedValueSecondary.fillTargetPath || selectedValueSecondary.targetPath || "";
    this.eventPeriodOffset = Number((selectedValueSecondary.parameters || selectedValueSecondary).periodOffset) || 0;
  } catch (currentFieldValueContextual: DynamicValue) {
    this.fillTargetPath = "";
    this.eventPeriodOffset = 0;
  }
  this.parseSchedule(timeZoneValue);
  this.eventVisible = true;
}
export function parseSchedule(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueTertiary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    selectedValueQuaternary = Number(selectedValueTertiary.intervalSeconds) || 0,
    derivedListSecondary = String(selectedValueTertiary.cronExpression || "").trim().split(/\s+/);
  if (!selectedValueTertiary.cronExpression && selectedValueQuaternary > 0) this.scheduleMode = "interval";else {
    if (derivedListSecondary.length === 6 && "0" === derivedListSecondary[0] && "*" === derivedListSecondary[3] && "*" === derivedListSecondary[4]) {
      var derivedListTertiary = "".concat(String(derivedListSecondary[1]).padStart(2, "0"), ":").concat(String(derivedListSecondary[2]).padStart(2, "0")),
        sUNRecord: Record<string, DynamicValue> = {
          SUN: 7,
          MON: 1,
          TUE: 2,
          WED: 3,
          THU: 4,
          FRI: 5,
          SAT: 6
        };
      if ("*" === derivedListSecondary[5] && /^\d+$/.test(derivedListSecondary[1]) && /^\d+$/.test(derivedListSecondary[2])) return this.scheduleMode = "daily", void (this.scheduleTime = derivedListTertiary);
      if ("*" !== derivedListSecondary[5]) {
        var derivedListQuaternary = derivedListSecondary[5].split(",").map(function (this: DynamicValue, entryItemSenary?: DynamicValue) {
          return /^\d+$/.test(entryItemSenary) ? Number(entryItemSenary) === 0 ? 7 : Number(entryItemSenary) : sUNRecord[String(entryItemSenary).toUpperCase()];
        }).filter(function (this: DynamicValue, entryItemSeptenary?: DynamicValue) {
          return entryItemSeptenary >= 1 && entryItemSeptenary <= 7;
        });
        if (derivedListQuaternary.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = toArray(new Set(derivedListQuaternary)).sort(function (this: DynamicValue, leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
          return leftItem - leftItemSecondary;
        }), void (this.scheduleTime = derivedListTertiary);
      }
    }
    if (derivedListSecondary.length === 6 && "0" === derivedListSecondary[0] && "*" === derivedListSecondary[5] && "*" === derivedListSecondary[4] && /^\d+$/.test(derivedListSecondary[3]) && /^\d+$/.test(derivedListSecondary[1]) && /^\d+$/.test(derivedListSecondary[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(derivedListSecondary[3]), 1), 31), void (this.scheduleTime = "".concat(String(derivedListSecondary[1]).padStart(2, "0"), ":").concat(String(derivedListSecondary[2]).padStart(2, "0")));
    this.scheduleMode = "advanced";
  }
}
export function scheduleLabel(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueQuinary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  if (!selectedValueQuinary.cronExpression && Number(selectedValueQuinary.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
    seconds: selectedValueQuinary.intervalSeconds
  });
  var derivedListQuinary = String(selectedValueQuinary.cronExpression || "").trim().split(/\s+/);
  if (derivedListQuinary.length === 6 && "0" === derivedListQuinary[0] && "*" === derivedListQuinary[3] && "*" === derivedListQuinary[4] && /^\d+$/.test(derivedListQuinary[1]) && /^\d+$/.test(derivedListQuinary[2])) {
    var derivedListSenary = "".concat(String(derivedListQuinary[1]).padStart(2, "0"), ":").concat(String(derivedListQuinary[2]).padStart(2, "0"));
    if ("*" === derivedListQuinary[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
      time: derivedListSenary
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
      derivedListSeptenary = derivedListQuinary[5].split(",").map(function (this: DynamicValue, entryItemOctonary?: DynamicValue) {
        return /^\d+$/.test(entryItemOctonary) ? resultRecord[Number(entryItemOctonary) === 0 ? 0 : Number(entryItemOctonary)] : void 0;
      }).filter(Boolean);
    if (derivedListSeptenary.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
      days: derivedListSeptenary.join("、"),
      time: derivedListSenary
    });
  }
  return derivedListQuinary.length === 6 && "0" === derivedListQuinary[0] && "*" === derivedListQuinary[5] && "*" === derivedListQuinary[4] && /^\d+$/.test(derivedListQuinary[3]) && /^\d+$/.test(derivedListQuinary[1]) && /^\d+$/.test(derivedListQuinary[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
    day: Number(derivedListQuinary[3]),
    time: "".concat(String(derivedListQuinary[1]).padStart(2, "0"), ":").concat(String(derivedListQuinary[2]).padStart(2, "0"))
  }) : selectedValueQuinary.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
}
export function buildSchedule(this: DynamicValue) {
  if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (__message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
  if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (__message.warning(this.$t("customReport.runtimeCronInvalid")), false);
  var execValue = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
  if (!execValue || Number(execValue[1]) > 23 || Number(execValue[2]) > 59) return __message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
  var padStartValue = String(Number(execValue[2])).padStart(2, "0"),
    padStartValueSecondary = String(Number(execValue[1])).padStart(2, "0");
  if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " * * *"), true;
  if ("weekly" === this.scheduleMode) {
    if (!this.scheduleWeekdays.length) return __message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
    var joinedText = toArray(new Set(this.scheduleWeekdays)).sort(function (this: DynamicValue, leftItemTertiary?: DynamicValue, leftItemQuaternary?: DynamicValue) {
      return leftItemTertiary - leftItemQuaternary;
    }).map(function (this: DynamicValue, entryItemNonary?: DynamicValue) {
      return entryItemNonary === 7 ? 0 : entryItemNonary;
    }).join(",");
    return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " * * ").concat(joinedText), true;
  }
  if ("monthly" === this.scheduleMode) {
    var minValue = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
    return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " ").concat(minValue, " * *"), true;
  }
  return true;
}
export function loadEvents(this: DynamicValue) {
  var componentInstanceQuinary = this;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary(this: DynamicValue) {
    var currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          return currentFieldValueSeptenary = componentInstanceQuinary.requestGeneration, componentInstanceQuinary.eventsLoading = true, loopCursorSecondary.prev = 2, loopCursorSecondary.next = 5, customReportApi.customReportEvents(componentInstanceQuinary.templateUuid);
        case 5:
          if (currentFieldValueOctonary = loopCursorSecondary.sent, currentFieldValueSeptenary === componentInstanceQuinary.requestGeneration) {
            loopCursorSecondary.next = 8;
            break;
          }
          return loopCursorSecondary.abrupt("return");
        case 8:
          if ((currentFieldValueNonary = currentFieldValueOctonary && currentFieldValueOctonary.data) && Number(currentFieldValueNonary.code) === 0) {
            loopCursorSecondary.next = 11;
            break;
          }
          throw new Error(currentFieldValueNonary && currentFieldValueNonary.error || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
        case 11:
          componentInstanceQuinary.events = Array.isArray(currentFieldValueNonary.list) ? currentFieldValueNonary.list : [];
          loopCursorSecondary.next = 17;
          break;
        case 14:
          loopCursorSecondary.prev = 14;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(2);
          currentFieldValueSeptenary === componentInstanceQuinary.requestGeneration && __message.error(loopCursorSecondary.t0.message || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
        case 17:
          return loopCursorSecondary.prev = 17, currentFieldValueSeptenary === componentInstanceQuinary.requestGeneration && (componentInstanceQuinary.eventsLoading = false), loopCursorSecondary.finish(17);
        case 20:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[2, 14, 17, 20]]);
  }))();
}
export function saveEvent(this: DynamicValue) {
  var componentInstanceAuxiliary = this;
  return runTask(getTaskRuntime().mark(function resolveValueOctonary(this: DynamicValue) {
    var currentFieldValueCurrent: DynamicValue, currentFieldValueDerived: DynamicValue, currentFieldValueDetailed: DynamicValue, currentFieldValueEffective: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSeptenary?: DynamicValue) {
      for (;;) switch (loopCursorSeptenary.prev = loopCursorSeptenary.next) {
        case 0:
          if (!componentInstanceAuxiliary.eventSaving) {
            loopCursorSeptenary.next = 2;
            break;
          }
          return loopCursorSeptenary.abrupt("return");
        case 2:
          if (componentInstanceAuxiliary.eventDraft.name) {
            loopCursorSeptenary.next = 5;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeEventNameRequired")), loopCursorSeptenary.abrupt("return");
        case 5:
          if (componentInstanceAuxiliary.buildSchedule()) {
            loopCursorSeptenary.next = 7;
            break;
          }
          return loopCursorSeptenary.abrupt("return");
        case 7:
          if (componentInstanceAuxiliary.eventFormats.length) {
            loopCursorSeptenary.next = 10;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeOutputFormatRequired")), loopCursorSeptenary.abrupt("return");
        case 10:
          if ("fill" !== componentInstanceAuxiliary.eventDraft.eventType || componentInstanceAuxiliary.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(componentInstanceAuxiliary.fillTargetPath)) {
            loopCursorSeptenary.next = 13;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillPathInvalid")), loopCursorSeptenary.abrupt("return");
        case 13:
          if (!("fill" === componentInstanceAuxiliary.eventDraft.eventType && componentInstanceAuxiliary.eventFormats.length > 1)) {
            loopCursorSeptenary.next = 16;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillMultiFormat")), loopCursorSeptenary.abrupt("return");
        case 16:
          if (loopCursorSeptenary.prev = 16, (currentFieldValueCurrent = componentInstanceAuxiliary.eventDraft.config ? JSON.parse(componentInstanceAuxiliary.eventDraft.config) : {}) && "object" === typeOfValue(currentFieldValueCurrent) && !Array.isArray(currentFieldValueCurrent)) {
            loopCursorSeptenary.next = 20;
            break;
          }
          throw new Error();
        case 20:
          if (void 0 === currentFieldValueCurrent.parameters || currentFieldValueCurrent.parameters && "object" === typeOfValue(currentFieldValueCurrent.parameters) && !Array.isArray(currentFieldValueCurrent.parameters)) {
            loopCursorSeptenary.next = 22;
            break;
          }
          throw new Error();
        case 22:
          loopCursorSeptenary.next = 28;
          break;
        case 24:
          return loopCursorSeptenary.prev = 24, loopCursorSeptenary.t0 = loopCursorSeptenary.catch(16), __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeParamInvalid")), loopCursorSeptenary.abrupt("return");
        case 28:
          if (currentFieldValueCurrent.parameters ? currentFieldValueCurrent.parameters = mergeRecords(mergeRecords({}, currentFieldValueCurrent.parameters), {}, {
            periodOffset: componentInstanceAuxiliary.eventPeriodOffset
          }) : currentFieldValueCurrent.periodOffset = componentInstanceAuxiliary.eventPeriodOffset, "fill" === componentInstanceAuxiliary.eventDraft.eventType && (currentFieldValueCurrent.fill = mergeRecords(mergeRecords({}, currentFieldValueCurrent.fill || {}), {}, {
            targetPath: componentInstanceAuxiliary.fillTargetPath
          })), componentInstanceAuxiliary.eventSaving = true, loopCursorSeptenary.prev = 31, currentFieldValueDerived = mergeRecords(mergeRecords({}, componentInstanceAuxiliary.eventDraft), {}, {
            config: JSON.stringify(currentFieldValueCurrent),
            templateUuid: componentInstanceAuxiliary.templateUuid,
            intervalSeconds: Number(componentInstanceAuxiliary.eventDraft.intervalSeconds) || 0,
            outputFormats: JSON.stringify(componentInstanceAuxiliary.eventFormats)
          }), !componentInstanceAuxiliary.editingEvent) {
            loopCursorSeptenary.next = 39;
            break;
          }
          return loopCursorSeptenary.next = 36, customReportApi.customReportEventSecondary(componentInstanceAuxiliary.eventDraft.uuid, currentFieldValueDerived);
        case 36:
          loopCursorSeptenary.t1 = loopCursorSeptenary.sent;
          loopCursorSeptenary.next = 42;
          break;
        case 39:
          return loopCursorSeptenary.next = 41, customReportApi.customReportEvent(currentFieldValueDerived);
        case 41:
          loopCursorSeptenary.t1 = loopCursorSeptenary.sent;
        case 42:
          if (currentFieldValueDetailed = loopCursorSeptenary.t1, (currentFieldValueEffective = currentFieldValueDetailed && currentFieldValueDetailed.data) && Number(currentFieldValueEffective.code) === 0) {
            loopCursorSeptenary.next = 46;
            break;
          }
          throw new Error(currentFieldValueEffective && currentFieldValueEffective.error || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
        case 46:
          return componentInstanceAuxiliary.eventVisible = false, loopCursorSeptenary.next = 49, componentInstanceAuxiliary.loadEvents();
        case 49:
          componentInstanceAuxiliary.$emit("changed");
          loopCursorSeptenary.next = 55;
          break;
        case 52:
          loopCursorSeptenary.prev = 52;
          loopCursorSeptenary.t2 = loopCursorSeptenary.catch(31);
          __message.error(loopCursorSeptenary.t2.message || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
        case 55:
          return loopCursorSeptenary.prev = 55, componentInstanceAuxiliary.eventSaving = false, loopCursorSeptenary.finish(55);
        case 58:
        case "end":
          return loopCursorSeptenary.stop();
      }
    }, resolveValueOctonary, null, [[16, 24], [31, 52, 55, 58]]);
  }))();
}
export function toggleEvent(this: DynamicValue, recordItemSecondary?: DynamicValue) {
  var componentInstanceAlternate = this;
  return runTask(getTaskRuntime().mark(function resolveValueNonary(this: DynamicValue) {
    var currentFieldValueExpanded: DynamicValue, currentFieldValueExtended: DynamicValue, currentFieldValueFallback: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorOctonary?: DynamicValue) {
      for (;;) switch (loopCursorOctonary.prev = loopCursorOctonary.next) {
        case 0:
          if (recordItemSecondary && !componentInstanceAlternate.eventTogglingUuid) {
            loopCursorOctonary.next = 2;
            break;
          }
          return loopCursorOctonary.abrupt("return");
        case 2:
          return componentInstanceAlternate.eventTogglingUuid = recordItemSecondary.uuid, loopCursorOctonary.prev = 3, currentFieldValueExpanded = mergeRecords(mergeRecords({}, recordItemSecondary), {}, {
            enabled: !recordItemSecondary.enabled,
            templateUuid: componentInstanceAlternate.templateUuid
          }), loopCursorOctonary.next = 7, customReportApi.customReportEventSecondary(recordItemSecondary.uuid, currentFieldValueExpanded);
        case 7:
          if (currentFieldValueExtended = loopCursorOctonary.sent, (currentFieldValueFallback = currentFieldValueExtended && currentFieldValueExtended.data) && Number(currentFieldValueFallback.code) === 0) {
            loopCursorOctonary.next = 11;
            break;
          }
          throw new Error(currentFieldValueFallback && currentFieldValueFallback.error || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
        case 11:
          return loopCursorOctonary.next = 13, componentInstanceAlternate.loadEvents();
        case 13:
          componentInstanceAlternate.$emit("changed");
          __message.success(currentFieldValueExpanded.enabled ? componentInstanceAlternate.$t("customReport.runtimeEventEnabled") : componentInstanceAlternate.$t("customReport.runtimeEventDisabled"));
          loopCursorOctonary.next = 20;
          break;
        case 17:
          loopCursorOctonary.prev = 17;
          loopCursorOctonary.t0 = loopCursorOctonary.catch(3);
          __message.error(loopCursorOctonary.t0.message || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
        case 20:
          return loopCursorOctonary.prev = 20, componentInstanceAlternate.eventTogglingUuid = "", loopCursorOctonary.finish(20);
        case 23:
        case "end":
          return loopCursorOctonary.stop();
      }
    }, resolveValueNonary, null, [[3, 17, 20, 23]]);
  }))();
}
export function removeEvent(this: DynamicValue, recordData?: DynamicValue) {
  var componentInstanceBackup = this;
  return runTask(getTaskRuntime().mark(function resolveValueDenary(this: DynamicValue) {
    var currentFieldValueFiltered: DynamicValue, currentFieldValueGrouped: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorNonary?: DynamicValue) {
      for (;;) switch (loopCursorNonary.prev = loopCursorNonary.next) {
        case 0:
          return loopCursorNonary.prev = 0, loopCursorNonary.next = 3, customReportApi.customReportEventDelete(recordData.uuid);
        case 3:
          if (currentFieldValueFiltered = loopCursorNonary.sent, (currentFieldValueGrouped = currentFieldValueFiltered && currentFieldValueFiltered.data) && Number(currentFieldValueGrouped.code) === 0) {
            loopCursorNonary.next = 7;
            break;
          }
          throw new Error(currentFieldValueGrouped && currentFieldValueGrouped.error ? currentFieldValueGrouped.error : componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
        case 7:
          return loopCursorNonary.next = 9, componentInstanceBackup.loadEvents();
        case 9:
          componentInstanceBackup.$emit("changed");
          loopCursorNonary.next = 15;
          break;
        case 12:
          loopCursorNonary.prev = 12;
          loopCursorNonary.t0 = loopCursorNonary.catch(0);
          __message.error(loopCursorNonary.t0.message || componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
        case 15:
        case "end":
          return loopCursorNonary.stop();
      }
    }, resolveValueDenary, null, [[0, 12]]);
  }))();
}