import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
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
  } catch (currentValueComputed: DynamicValue) {
    this.eventFormats = ["xlsx"];
  }
  try {
    var selectedValueSecondary = JSON.parse(timeZoneValue.config || "{}") || {};
    this.fillTargetPath = selectedValueSecondary.fill && selectedValueSecondary.fill.targetPath || selectedValueSecondary.target && selectedValueSecondary.target.path || selectedValueSecondary.fillTargetPath || selectedValueSecondary.targetPath || "";
    this.eventPeriodOffset = Number((selectedValueSecondary.parameters || selectedValueSecondary).periodOffset) || 0;
  } catch (currentValueContextual: DynamicValue) {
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
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary(this: DynamicValue) {
    var currentValueSeptenary: DynamicValue, currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return currentValueSeptenary = componentInstanceQuinary.requestGeneration, componentInstanceQuinary.eventsLoading = true, iteratorStateSecondary.prev = 2, iteratorStateSecondary.next = 5, customReportApi.customReportEvents(componentInstanceQuinary.templateUuid);
        case 5:
          if (currentValueOctonary = iteratorStateSecondary.sent, currentValueSeptenary === componentInstanceQuinary.requestGeneration) {
            iteratorStateSecondary.next = 8;
            break;
          }
          return iteratorStateSecondary.abrupt("return");
        case 8:
          if ((currentValueNonary = currentValueOctonary && currentValueOctonary.data) && Number(currentValueNonary.code) === 0) {
            iteratorStateSecondary.next = 11;
            break;
          }
          throw new Error(currentValueNonary && currentValueNonary.error || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
        case 11:
          componentInstanceQuinary.events = Array.isArray(currentValueNonary.list) ? currentValueNonary.list : [];
          iteratorStateSecondary.next = 17;
          break;
        case 14:
          iteratorStateSecondary.prev = 14;
          iteratorStateSecondary.t0 = iteratorStateSecondary.catch(2);
          currentValueSeptenary === componentInstanceQuinary.requestGeneration && __message.error(iteratorStateSecondary.t0.message || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
        case 17:
          return iteratorStateSecondary.prev = 17, currentValueSeptenary === componentInstanceQuinary.requestGeneration && (componentInstanceQuinary.eventsLoading = false), iteratorStateSecondary.finish(17);
        case 20:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueTertiary, null, [[2, 14, 17, 20]]);
  }))();
}
export function saveEvent(this: DynamicValue) {
  var componentInstanceAuxiliary = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueOctonary(this: DynamicValue) {
    var currentValueCurrent: DynamicValue, currentValueDerived: DynamicValue, currentValueDetailed: DynamicValue, currentValueEffective: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateSeptenary?: DynamicValue) {
      for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
        case 0:
          if (!componentInstanceAuxiliary.eventSaving) {
            iteratorStateSeptenary.next = 2;
            break;
          }
          return iteratorStateSeptenary.abrupt("return");
        case 2:
          if (componentInstanceAuxiliary.eventDraft.name) {
            iteratorStateSeptenary.next = 5;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeEventNameRequired")), iteratorStateSeptenary.abrupt("return");
        case 5:
          if (componentInstanceAuxiliary.buildSchedule()) {
            iteratorStateSeptenary.next = 7;
            break;
          }
          return iteratorStateSeptenary.abrupt("return");
        case 7:
          if (componentInstanceAuxiliary.eventFormats.length) {
            iteratorStateSeptenary.next = 10;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeOutputFormatRequired")), iteratorStateSeptenary.abrupt("return");
        case 10:
          if ("fill" !== componentInstanceAuxiliary.eventDraft.eventType || componentInstanceAuxiliary.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(componentInstanceAuxiliary.fillTargetPath)) {
            iteratorStateSeptenary.next = 13;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillPathInvalid")), iteratorStateSeptenary.abrupt("return");
        case 13:
          if (!("fill" === componentInstanceAuxiliary.eventDraft.eventType && componentInstanceAuxiliary.eventFormats.length > 1)) {
            iteratorStateSeptenary.next = 16;
            break;
          }
          return __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillMultiFormat")), iteratorStateSeptenary.abrupt("return");
        case 16:
          if (iteratorStateSeptenary.prev = 16, (currentValueCurrent = componentInstanceAuxiliary.eventDraft.config ? JSON.parse(componentInstanceAuxiliary.eventDraft.config) : {}) && "object" === typeOfValue(currentValueCurrent) && !Array.isArray(currentValueCurrent)) {
            iteratorStateSeptenary.next = 20;
            break;
          }
          throw new Error();
        case 20:
          if (void 0 === currentValueCurrent.parameters || currentValueCurrent.parameters && "object" === typeOfValue(currentValueCurrent.parameters) && !Array.isArray(currentValueCurrent.parameters)) {
            iteratorStateSeptenary.next = 22;
            break;
          }
          throw new Error();
        case 22:
          iteratorStateSeptenary.next = 28;
          break;
        case 24:
          return iteratorStateSeptenary.prev = 24, iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(16), __message.warning(componentInstanceAuxiliary.$t("customReport.runtimeParamInvalid")), iteratorStateSeptenary.abrupt("return");
        case 28:
          if (currentValueCurrent.parameters ? currentValueCurrent.parameters = mergeRecords(mergeRecords({}, currentValueCurrent.parameters), {}, {
            periodOffset: componentInstanceAuxiliary.eventPeriodOffset
          }) : currentValueCurrent.periodOffset = componentInstanceAuxiliary.eventPeriodOffset, "fill" === componentInstanceAuxiliary.eventDraft.eventType && (currentValueCurrent.fill = mergeRecords(mergeRecords({}, currentValueCurrent.fill || {}), {}, {
            targetPath: componentInstanceAuxiliary.fillTargetPath
          })), componentInstanceAuxiliary.eventSaving = true, iteratorStateSeptenary.prev = 31, currentValueDerived = mergeRecords(mergeRecords({}, componentInstanceAuxiliary.eventDraft), {}, {
            config: JSON.stringify(currentValueCurrent),
            templateUuid: componentInstanceAuxiliary.templateUuid,
            intervalSeconds: Number(componentInstanceAuxiliary.eventDraft.intervalSeconds) || 0,
            outputFormats: JSON.stringify(componentInstanceAuxiliary.eventFormats)
          }), !componentInstanceAuxiliary.editingEvent) {
            iteratorStateSeptenary.next = 39;
            break;
          }
          return iteratorStateSeptenary.next = 36, customReportApi.customReportEventSecondary(componentInstanceAuxiliary.eventDraft.uuid, currentValueDerived);
        case 36:
          iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent;
          iteratorStateSeptenary.next = 42;
          break;
        case 39:
          return iteratorStateSeptenary.next = 41, customReportApi.customReportEvent(currentValueDerived);
        case 41:
          iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent;
        case 42:
          if (currentValueDetailed = iteratorStateSeptenary.t1, (currentValueEffective = currentValueDetailed && currentValueDetailed.data) && Number(currentValueEffective.code) === 0) {
            iteratorStateSeptenary.next = 46;
            break;
          }
          throw new Error(currentValueEffective && currentValueEffective.error || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
        case 46:
          return componentInstanceAuxiliary.eventVisible = false, iteratorStateSeptenary.next = 49, componentInstanceAuxiliary.loadEvents();
        case 49:
          componentInstanceAuxiliary.$emit("changed");
          iteratorStateSeptenary.next = 55;
          break;
        case 52:
          iteratorStateSeptenary.prev = 52;
          iteratorStateSeptenary.t2 = iteratorStateSeptenary.catch(31);
          __message.error(iteratorStateSeptenary.t2.message || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
        case 55:
          return iteratorStateSeptenary.prev = 55, componentInstanceAuxiliary.eventSaving = false, iteratorStateSeptenary.finish(55);
        case 58:
        case "end":
          return iteratorStateSeptenary.stop();
      }
    }, resolveValueOctonary, null, [[16, 24], [31, 52, 55, 58]]);
  }))();
}
export function toggleEvent(this: DynamicValue, recordItemSecondary?: DynamicValue) {
  var componentInstanceAlternate = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueNonary(this: DynamicValue) {
    var currentValueExpanded: DynamicValue, currentValueExtended: DynamicValue, currentValueFallback: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateOctonary?: DynamicValue) {
      for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
        case 0:
          if (recordItemSecondary && !componentInstanceAlternate.eventTogglingUuid) {
            iteratorStateOctonary.next = 2;
            break;
          }
          return iteratorStateOctonary.abrupt("return");
        case 2:
          return componentInstanceAlternate.eventTogglingUuid = recordItemSecondary.uuid, iteratorStateOctonary.prev = 3, currentValueExpanded = mergeRecords(mergeRecords({}, recordItemSecondary), {}, {
            enabled: !recordItemSecondary.enabled,
            templateUuid: componentInstanceAlternate.templateUuid
          }), iteratorStateOctonary.next = 7, customReportApi.customReportEventSecondary(recordItemSecondary.uuid, currentValueExpanded);
        case 7:
          if (currentValueExtended = iteratorStateOctonary.sent, (currentValueFallback = currentValueExtended && currentValueExtended.data) && Number(currentValueFallback.code) === 0) {
            iteratorStateOctonary.next = 11;
            break;
          }
          throw new Error(currentValueFallback && currentValueFallback.error || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
        case 11:
          return iteratorStateOctonary.next = 13, componentInstanceAlternate.loadEvents();
        case 13:
          componentInstanceAlternate.$emit("changed");
          __message.success(currentValueExpanded.enabled ? componentInstanceAlternate.$t("customReport.runtimeEventEnabled") : componentInstanceAlternate.$t("customReport.runtimeEventDisabled"));
          iteratorStateOctonary.next = 20;
          break;
        case 17:
          iteratorStateOctonary.prev = 17;
          iteratorStateOctonary.t0 = iteratorStateOctonary.catch(3);
          __message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
        case 20:
          return iteratorStateOctonary.prev = 20, componentInstanceAlternate.eventTogglingUuid = "", iteratorStateOctonary.finish(20);
        case 23:
        case "end":
          return iteratorStateOctonary.stop();
      }
    }, resolveValueNonary, null, [[3, 17, 20, 23]]);
  }))();
}
export function removeEvent(this: DynamicValue, recordData?: DynamicValue) {
  var componentInstanceBackup = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueDenary(this: DynamicValue) {
    var currentValueFiltered: DynamicValue, currentValueGrouped: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateNonary?: DynamicValue) {
      for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
        case 0:
          return iteratorStateNonary.prev = 0, iteratorStateNonary.next = 3, customReportApi.customReportEventDelete(recordData.uuid);
        case 3:
          if (currentValueFiltered = iteratorStateNonary.sent, (currentValueGrouped = currentValueFiltered && currentValueFiltered.data) && Number(currentValueGrouped.code) === 0) {
            iteratorStateNonary.next = 7;
            break;
          }
          throw new Error(currentValueGrouped && currentValueGrouped.error ? currentValueGrouped.error : componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
        case 7:
          return iteratorStateNonary.next = 9, componentInstanceBackup.loadEvents();
        case 9:
          componentInstanceBackup.$emit("changed");
          iteratorStateNonary.next = 15;
          break;
        case 12:
          iteratorStateNonary.prev = 12;
          iteratorStateNonary.t0 = iteratorStateNonary.catch(0);
          __message.error(iteratorStateNonary.t0.message || componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
        case 15:
        case "end":
          return iteratorStateNonary.stop();
      }
    }, resolveValueDenary, null, [[0, 12]]);
  }))();
}