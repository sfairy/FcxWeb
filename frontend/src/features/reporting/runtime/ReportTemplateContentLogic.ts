/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/ReportTemplateContent.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as reportscheduleMod from "@/features/reporting/runtime/ReportSchedule";
import * as reportruntimeserviceMod from "@/features/reporting/runtime/runtimeRunner";
import * as reportruntimeexportMod from "@/features/reporting/runtime/runtimeExport";
import type { DynamicValue } from "@/types/dynamic";
type Value = ReturnType<typeof JSON.parse>;

export function useReportingReportTemplateContentLogic(__emitDecl?: Value) {
  function __getPath(obj: Value, pathValue: string): Value {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const visible = __ref<Value>(undefined);
  const activeTab = __ref<Value>(undefined);
  const templateUuid = __ref<Value>(undefined);
  const templateName = __ref<Value>(undefined);
  const events = __ref<Value>(undefined);
  const runs = __ref<Value>(undefined);
  const retention = __ref<Value>(undefined);
  const eventsLoading = __ref<Value>(undefined);
  const runsLoading = __ref<Value>(undefined);
  const retentionSaving = __ref<Value>(undefined);
  const eventVisible = __ref<Value>(undefined);
  const eventSaving = __ref<Value>(undefined);
  const editingEvent = __ref<Value>(undefined);
  const executing = __ref<Value>(undefined);
  const runFormat = __ref<Value>(undefined);
  const runParametersText = __ref<Value>(undefined);
  const runParameterVisible = __ref<Value>(undefined);
  const runParameterDefinitions = __ref<Value>(undefined);
  const runParameterValues = __ref<Value>(undefined);
  const supportedFormats = __ref<Value>(undefined);
  const requestGeneration = __ref<Value>(undefined);
  const fillTargetPath = __ref<Value>(undefined);
  const eventPeriodOffset = __ref<Value>(undefined);
  const eventTogglingUuid = __ref<Value>(undefined);
  const jsonHelpVisible = __ref<Value>(undefined);
  const jsonHelpTarget = __ref<Value>(undefined);
  const runsPagination = __ref<Value>(undefined);
  const archiveDirs = __ref<Value>(undefined);
  const archiveParent = __ref<Value>(undefined);
  const archiveDirsLoading = __ref<Value>(undefined);
  const scheduleMode = __ref<Value>(undefined);
  const scheduleTime = __ref<Value>(undefined);
  const scheduleWeekdays = __ref<Value>(undefined);
  const scheduleMonthDay = __ref<Value>(undefined);
  const eventFormats = __ref<Value>(undefined);
  const eventDraft = __ref<Value>(undefined);
  const weekdayOptions = __computed(function () {
    return [{
      value: 1,
      label: __state.$t("customReport.runtimeMonday")
    }, {
      value: 2,
      label: __state.$t("customReport.runtimeTuesday")
    }, {
      value: 3,
      label: __state.$t("customReport.runtimeWednesday")
    }, {
      value: 4,
      label: __state.$t("customReport.runtimeThursday")
    }, {
      value: 5,
      label: __state.$t("customReport.runtimeFriday")
    }, {
      value: 6,
      label: __state.$t("customReport.runtimeSaturday")
    }, {
      value: 7,
      label: __state.$t("customReport.runtimeSunday")
    }];
  });
  const eventColumns = __computed(function () {
    var componentInstance = __state;
    return [{
      title: __state.$t("customReport.runtimeEventName"),
      dataIndex: "name",
      key: "name",
      width: 180,
      ellipsis: true
    }, {
      title: __state.$t("customReport.runtimeEventType"),
      dataIndex: "eventType",
      key: "eventType",
      width: 100,
      align: "center"
    }, {
      title: __state.$t("customReport.runtimeSchedule"),
      key: "schedule",
      customRender: function (itemValue?: Value, currentFieldValue?: Value) {
        return componentInstance.scheduleLabel(currentFieldValue);
      },
      width: 120,
      align: "center"
    }, {
      title: __state.$t("customReport.runtimeEnable"),
      dataIndex: "enabled",
      key: "enabled",
      scopedSlots: {
        customRender: "enabled"
      },
      width: 70,
      align: "center"
    }, {
      title: __state.$t("customReport.operation"),
      key: "actions",
      scopedSlots: {
        customRender: "actions"
      },
      width: 130,
      align: "center"
    }];
  });
  const runColumns = __computed(function () {
    return [{
      title: __state.$t("customReport.runtimeStartTime"),
      dataIndex: "startedAt",
      key: "startedAt",
      width: 170,
      customRender: function (fieldValue?: Value) {
        return fieldValue ? new Date(fieldValue).toLocaleString() : "-";
      }
    }, {
      title: __state.$t("customReport.runtimeStatus"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      },
      width: 80,
      align: "center"
    }, {
      title: __state.$t("customReport.runtimeFormat"),
      dataIndex: "outputFormat",
      key: "outputFormat",
      width: 80,
      align: "center"
    }, {
      title: __state.$t("customReport.runtimeRows"),
      dataIndex: "rows",
      key: "rows",
      width: 70,
      align: "center"
    }, {
      title: __state.$t("customReport.runtimeDuration"),
      dataIndex: "durationMs",
      key: "durationMs",
      width: 90,
      align: "center",
      customRender: function (entryValue?: Value) {
        return "".concat(entryValue || 0, " ms");
      }
    }, {
      title: __state.$t("customReport.runtimeOutput"),
      key: "output",
      scopedSlots: {
        customRender: "output"
      },
      width: 70,
      align: "center"
    }, {
      title: __state.$t("customReport.runtimeError"),
      dataIndex: "error",
      key: "error",
      scopedSlots: {
        customRender: "error"
      },
      ellipsis: true
    }];
  });
  const jsonHelpExampleText = __computed(function () {
    var componentInstanceSecondary = __state;
    if (!__state.runParameterDefinitions.length) return null;
    var derivedList = __state.runParameterDefinitions.map(function (entryItem?: Value) {
      return "    ".concat(JSON.stringify(entryItem.name), ": ").concat(JSON.stringify(componentInstanceSecondary.parameterExampleValue(entryItem)));
    });
    return "event" === __state.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(derivedList.join(",\n"), "\n  }\n}") : "{\n".concat(derivedList.join(",\n"), ",\n  \"periodOffset\": -1\n}");
  });
  const timeZoneOptions = __computed(function () {
    return [{
      value: "Asia/Shanghai",
      label: __state.$t("customReport.timezoneAsiaShanghai")
    }, {
      value: "Asia/Hong_Kong",
      label: __state.$t("customReport.timezoneAsiaHongKong")
    }, {
      value: "Asia/Taipei",
      label: __state.$t("customReport.timezoneAsiaTaipei")
    }, {
      value: "Asia/Singapore",
      label: __state.$t("customReport.timezoneAsiaSingapore")
    }, {
      value: "Asia/Tokyo",
      label: __state.$t("customReport.timezoneAsiaTokyo")
    }, {
      value: "Asia/Seoul",
      label: __state.$t("customReport.timezoneAsiaSeoul")
    }, {
      value: "Asia/Bangkok",
      label: __state.$t("customReport.timezoneAsiaBangkok")
    }, {
      value: "Asia/Dubai",
      label: __state.$t("customReport.timezoneAsiaDubai")
    }, {
      value: "Asia/Kolkata",
      label: __state.$t("customReport.timezoneAsiaKolkata")
    }, {
      value: "UTC",
      label: __state.$t("customReport.timezoneUTC")
    }, {
      value: "Europe/London",
      label: __state.$t("customReport.timezoneEuropeLondon")
    }, {
      value: "Europe/Paris",
      label: __state.$t("customReport.timezoneEuropeParis")
    }, {
      value: "Europe/Berlin",
      label: __state.$t("customReport.timezoneEuropeBerlin")
    }, {
      value: "Europe/Moscow",
      label: __state.$t("customReport.timezoneEuropeMoscow")
    }, {
      value: "America/New_York",
      label: __state.$t("customReport.timezoneAmericaNewYork")
    }, {
      value: "America/Chicago",
      label: __state.$t("customReport.timezoneAmericaChicago")
    }, {
      value: "America/Denver",
      label: __state.$t("customReport.timezoneAmericaDenver")
    }, {
      value: "America/Los_Angeles",
      label: __state.$t("customReport.timezoneAmericaLosAngeles")
    }, {
      value: "America/Sao_Paulo",
      label: __state.$t("customReport.timezoneAmericaSaoPaulo")
    }, {
      value: "Australia/Sydney",
      label: __state.$t("customReport.timezoneAustraliaSydney")
    }];
  });
  function open(dataValue: Value, optionValue: Value) {
    var componentInstanceTertiary = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (prevValue?: Value) {
        for (;;) switch (prevValue.prev = prevValue.next) {
          case 0:
            if (dataValue) {
              prevValue.next = 2;
              break;
            }
            return prevValue.abrupt("return");
          case 2:
            return componentInstanceTertiary.requestGeneration += 1, componentInstanceTertiary.templateUuid = dataValue, componentInstanceTertiary.templateName = optionValue || "", componentInstanceTertiary.events = [], componentInstanceTertiary.runs = [], componentInstanceTertiary.runsPagination = mergeRecords(mergeRecords({}, componentInstanceTertiary.runsPagination), {}, {
              current: 1,
              total: 0
            }), componentInstanceTertiary.runParametersText = "", componentInstanceTertiary.runParameterVisible = false, componentInstanceTertiary.runParameterDefinitions = [], componentInstanceTertiary.runParameterValues = {}, componentInstanceTertiary.eventVisible = false, componentInstanceTertiary.visible = true, prevValue.next = 16, Promise.all([componentInstanceTertiary.loadEvents(), componentInstanceTertiary.loadRuns(), componentInstanceTertiary.loadRetention(), componentInstanceTertiary.loadRunParameters()]);
          case 16:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  }
  function loadRunParameters() {
    var componentInstanceQuaternary = __state;
    return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
      var localValue: Value, currentFieldValueSecondary: Value, currentFieldValueTertiary: Value, currentFieldValueQuaternary: Value, currentFieldValueQuinary: Value, currentFieldValueSenary: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return localValue = componentInstanceQuaternary.requestGeneration, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportTemplateSeptenary(componentInstanceQuaternary.templateUuid);
          case 4:
            if (currentFieldValueSecondary = loopCursor.sent, localValue === componentInstanceQuaternary.requestGeneration) {
              loopCursor.next = 7;
              break;
            }
            return loopCursor.abrupt("return");
          case 7:
            if ((currentFieldValueTertiary = currentFieldValueSecondary && currentFieldValueSecondary.data) && Number(currentFieldValueTertiary.code) === 0 && currentFieldValueTertiary.data) {
              loopCursor.next = 10;
              break;
            }
            return loopCursor.abrupt("return");
          case 10:
            currentFieldValueQuaternary = "string" == typeof currentFieldValueTertiary.data.schema ? JSON.parse(currentFieldValueTertiary.data.schema) : currentFieldValueTertiary.data.schema;
            currentFieldValueQuinary = Array.isArray(currentFieldValueQuaternary && currentFieldValueQuaternary.parameters) ? currentFieldValueQuaternary.parameters.filter(function (entryItemSecondary?: Value) {
              return entryItemSecondary && entryItemSecondary.name;
            }) : [];
            currentFieldValueSenary = {};
            currentFieldValueQuinary.forEach(function (entryItemTertiary?: Value) {
              var selectedValue = void 0 !== entryItemTertiary.defaultValue ? entryItemTertiary.defaultValue : void 0 !== entryItemTertiary.default ? entryItemTertiary.default : entryItemTertiary.value,
                normalizedText = String(entryItemTertiary.type || "").toLowerCase();
              currentFieldValueSenary[entryItemTertiary.name] = "multiselect" === normalizedText ? Array.isArray(selectedValue) ? selectedValue : selectedValue ? String(selectedValue).split(",").map(function (entryItemQuaternary?: Value) {
                return entryItemQuaternary.trim();
              }).filter(Boolean) : [] : "boolean" === normalizedText ? true === selectedValue || selectedValue === 1 || "true" === selectedValue || "1" === selectedValue : "number" === normalizedText && void 0 !== selectedValue && "" !== selectedValue ? Number(selectedValue) : void 0 !== selectedValue ? selectedValue : "";
            });
            componentInstanceQuaternary.runParameterDefinitions = currentFieldValueQuinary;
            componentInstanceQuaternary.runParameterValues = currentFieldValueSenary;
            loopCursor.next = 21;
            break;
          case 18:
            loopCursor.prev = 18;
            loopCursor.t0 = loopCursor.catch(1);
            localValue === componentInstanceQuaternary.requestGeneration && __message.warning(componentInstanceQuaternary.$t("customReport.runtimeParamsLoadFailed"));
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValueSecondary, null, [[1, 18]]);
    }))();
  }
  function loadEvents() {
    return reportscheduleMod.loadEvents.apply(__state, arguments as Value);
  }
  function loadRuns() {
    var componentInstanceSenary = __state;
    return runTask(getTaskRuntime().mark(function resolveValueQuaternary() {
      var currentFieldValueDenary: Value, currentFieldValueAuxiliary: Value, currentFieldValueAlternate: Value;
      return getTaskRuntime().wrap(function (loopCursorTertiary?: Value) {
        for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
          case 0:
            return currentFieldValueDenary = componentInstanceSenary.requestGeneration, componentInstanceSenary.runsLoading = true, loopCursorTertiary.prev = 2, loopCursorTertiary.next = 5, customReportApi.customReportRuns(componentInstanceSenary.templateUuid, componentInstanceSenary.runsPagination.current, componentInstanceSenary.runsPagination.pageSize);
          case 5:
            if (currentFieldValueAuxiliary = loopCursorTertiary.sent, currentFieldValueDenary === componentInstanceSenary.requestGeneration) {
              loopCursorTertiary.next = 8;
              break;
            }
            return loopCursorTertiary.abrupt("return");
          case 8:
            if ((currentFieldValueAlternate = currentFieldValueAuxiliary && currentFieldValueAuxiliary.data) && Number(currentFieldValueAlternate.code) === 0) {
              loopCursorTertiary.next = 11;
              break;
            }
            throw new Error(currentFieldValueAlternate && currentFieldValueAlternate.error || componentInstanceSenary.$t("customReport.runtimeRunsLoadFailed"));
          case 11:
            componentInstanceSenary.runs = Array.isArray(currentFieldValueAlternate.list) ? currentFieldValueAlternate.list : [];
            componentInstanceSenary.runsPagination = mergeRecords(mergeRecords({}, componentInstanceSenary.runsPagination), {}, {
              current: Number(currentFieldValueAlternate.page) || componentInstanceSenary.runsPagination.current,
              pageSize: Number(currentFieldValueAlternate.pageSize) || componentInstanceSenary.runsPagination.pageSize,
              total: Number(currentFieldValueAlternate.total) || 0
            });
            loopCursorTertiary.next = 18;
            break;
          case 15:
            loopCursorTertiary.prev = 15;
            loopCursorTertiary.t0 = loopCursorTertiary.catch(2);
            currentFieldValueDenary === componentInstanceSenary.requestGeneration && __message.error(loopCursorTertiary.t0.message || componentInstanceSenary.$t("customReport.runtimeRunsLoadFailed"));
          case 18:
            return loopCursorTertiary.prev = 18, currentFieldValueDenary === componentInstanceSenary.requestGeneration && (componentInstanceSenary.runsLoading = false), loopCursorTertiary.finish(18);
          case 21:
          case "end":
            return loopCursorTertiary.stop();
        }
      }, resolveValueQuaternary, null, [[2, 15, 18, 21]]);
    }))();
  }
  function loadRetention() {
    var componentInstanceSeptenary = __state;
    return runTask(getTaskRuntime().mark(function resolveValueQuinary() {
      var currentFieldValueBackup: Value, currentFieldValueCached: Value;
      return getTaskRuntime().wrap(function (loopCursorQuaternary?: Value) {
        for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
          case 0:
            return loopCursorQuaternary.prev = 0, loopCursorQuaternary.next = 3, customReportApi.customReportRetention();
          case 3:
            currentFieldValueBackup = loopCursorQuaternary.sent;
            (currentFieldValueCached = currentFieldValueBackup && currentFieldValueBackup.data) && Number(currentFieldValueCached.code) === 0 && currentFieldValueCached.data && (componentInstanceSeptenary.retention = mergeRecords(mergeRecords({}, componentInstanceSeptenary.retention), currentFieldValueCached.data));
            loopCursorQuaternary.next = 11;
            break;
          case 8:
            loopCursorQuaternary.prev = 8;
            loopCursorQuaternary.t0 = loopCursorQuaternary.catch(0);
            __message.error(loopCursorQuaternary.t0.message || componentInstanceSeptenary.$t("customReport.runtimeRetentionLoadFailed"));
          case 11:
          case "end":
            return loopCursorQuaternary.stop();
        }
      }, resolveValueQuinary, null, [[0, 8]]);
    }))();
  }
  function loadArchiveDirs(inputValue: Value) {
    var componentInstanceOctonary = __state;
    return runTask(getTaskRuntime().mark(function resolveValueSenary() {
      var currentFieldValueCandidate: Value, currentFieldValueCaptured: Value, currentFieldValueCombined: Value;
      return getTaskRuntime().wrap(function (loopCursorQuinary?: Value) {
        for (;;) switch (loopCursorQuinary.prev = loopCursorQuinary.next) {
          case 0:
            return componentInstanceOctonary.archiveDirsLoading = true, loopCursorQuinary.prev = 1, loopCursorQuinary.next = 4, customReportApi.customReportArchiveDirs(inputValue || "");
          case 4:
            if (currentFieldValueCandidate = loopCursorQuinary.sent, (currentFieldValueCaptured = currentFieldValueCandidate && currentFieldValueCandidate.data) && Number(currentFieldValueCaptured.code) === 0) {
              loopCursorQuinary.next = 8;
              break;
            }
            throw new Error(currentFieldValueCaptured && currentFieldValueCaptured.error ? currentFieldValueCaptured.error : componentInstanceOctonary.$t("customReport.runtimeDirLoadFailed"));
          case 8:
            currentFieldValueCombined = currentFieldValueCaptured.data || {};
            componentInstanceOctonary.archiveDirs = Array.isArray(currentFieldValueCombined.dirs) ? currentFieldValueCombined.dirs : [];
            componentInstanceOctonary.archiveParent = currentFieldValueCombined.parent || "";
            loopCursorQuinary.next = 17;
            break;
          case 13:
            loopCursorQuinary.prev = 13;
            loopCursorQuinary.t0 = loopCursorQuinary.catch(1);
            componentInstanceOctonary.archiveDirs = [];
            componentInstanceOctonary.archiveParent = "";
          case 17:
            return loopCursorQuinary.prev = 17, componentInstanceOctonary.archiveDirsLoading = false, loopCursorQuinary.finish(17);
          case 20:
          case "end":
            return loopCursorQuinary.stop();
        }
      }, resolveValueSenary, null, [[1, 13, 17, 20]]);
    }))();
  }
  function changeArchivePath(resultValue: Value) {
    var componentInstanceNonary = __state;
    return runTask(getTaskRuntime().mark(function resolveValueSeptenary() {
      var currentFieldValueCompact: Value;
      return getTaskRuntime().wrap(function (loopCursorSenary?: Value) {
        for (;;) switch (loopCursorSenary.prev = loopCursorSenary.next) {
          case 0:
            if (void 0 !== resultValue && "" !== resultValue) {
              loopCursorSenary.next = 5;
              break;
            }
            return componentInstanceNonary.retention.archivePath = "", loopCursorSenary.next = 4, componentInstanceNonary.loadArchiveDirs("");
          case 4:
          case 10:
            return loopCursorSenary.abrupt("return");
          case 5:
            if ("__parent__" !== resultValue) {
              loopCursorSenary.next = 11;
              break;
            }
            return currentFieldValueCompact = componentInstanceNonary.archiveParent, componentInstanceNonary.retention.archivePath = "static/customReport" === currentFieldValueCompact ? "" : currentFieldValueCompact, loopCursorSenary.next = 10, componentInstanceNonary.loadArchiveDirs(currentFieldValueCompact);
          case 11:
            return componentInstanceNonary.retention.archivePath = resultValue, loopCursorSenary.next = 14, componentInstanceNonary.loadArchiveDirs(resultValue);
          case 14:
          case "end":
            return loopCursorSenary.stop();
        }
      }, resolveValueSeptenary);
    }))();
  }
  function changeRunsPage(pagination: Value) {
    __state.runsPagination = mergeRecords(mergeRecords({}, __state.runsPagination), {}, {
      current: pagination.current,
      pageSize: pagination.pageSize
    });
    __state.loadRuns();
  }
  function openEvent() {
    return reportscheduleMod.openEvent.apply(__state, arguments as Value);
  }
  function editEvent(timeZoneValue: Value) {
    return reportscheduleMod.editEvent.apply(__state, arguments as Value);
  }
  function parseSchedule(_extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
    return reportscheduleMod.parseSchedule.apply(__state, arguments as Value);
  }
  function scheduleLabel(_extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
    return reportscheduleMod.scheduleLabel.apply(__state, arguments as Value);
  }
  function buildSchedule() {
    return reportscheduleMod.buildSchedule.apply(__state, arguments as Value);
  }
  function saveEvent() {
    return reportscheduleMod.saveEvent.apply(__state, arguments as Value);
  }
  function toggleEvent(recordItemSecondary: Value) {
    return reportscheduleMod.toggleEvent.apply(__state, arguments as Value);
  }
  function removeEvent(recordData: Value) {
    return reportscheduleMod.removeEvent.apply(__state, arguments as Value);
  }
  function retry(recordItem: Value) {
    return reportruntimeserviceMod.retry.apply(__state, arguments as Value);
  }
  function download(recordInfo: Value) {
    return reportruntimeexportMod.download.apply(__state, arguments as Value);
  }
  function execute() {
    return reportruntimeserviceMod.execute.apply(__state, arguments as Value);
  }
  function saveRetention() {
    return reportruntimeserviceMod.saveRetention.apply(__state, arguments as Value);
  }
  function runColor(cellValue: Value) {
    return "success" === cellValue ? "green" : "running" === cellValue ? "blue" : "red";
  }
  function runText(rowValue: Value) {
    return "success" === rowValue ? __state.$t("customReport.runtimeRunStatusSuccess") : "running" === rowValue ? __state.$t("customReport.runtimeRunStatusRunning") : __state.$t("customReport.runtimeRunStatusFailed");
  }
  function friendlyError(messageValue: Value, payloadValue: Value) {
    var selectedValueSenary = messageValue && messageValue.message || messageValue || "";
    if (/published version/i.test(selectedValueSenary)) return __state.$t("customReport.runtimeRunNotPublished");
    var matchValue = selectedValueSenary.match(/more than the configured (\d+) detail rows/i);
    return matchValue ? __state.$t("customReport.runtimeRunLimitExceeded", {
      limit: matchValue[1]
    }) : selectedValueSenary || payloadValue;
  }
  function openJsonHelp(fieldValueSecondary: Value) {
    __state.jsonHelpTarget = fieldValueSecondary;
    __state.jsonHelpVisible = true;
  }
  function parameterTypeText(fieldValueTertiary: Value) {
    var normalizedTextSecondary = String(fieldValueTertiary || "text").toLowerCase();
    return ({
      text: __state.$t("customReport.parameterTypeText"),
      number: __state.$t("customReport.parameterTypeNumber"),
      boolean: __state.$t("customReport.parameterTypeBoolean"),
      date: __state.$t("customReport.parameterTypeDate"),
      datetime: __state.$t("customReport.parameterTypeDatetime"),
      select: __state.$t("customReport.parameterTypeSelect"),
      multiselect: __state.$t("customReport.parameterTypeMultiselect")
    } as Record<string, Value>)[normalizedTextSecondary] || __state.$t("customReport.parameterTypeText");
  }
  function parameterOptionsText(optionsValue: Value) {
    return optionsValue.options.map(function (entryItemDenary?: Value) {
      return entryItemDenary && "object" === typeOfValue(entryItemDenary) ? String(void 0 !== entryItemDenary.label ? entryItemDenary.label : entryItemDenary.value) : String(entryItemDenary);
    }).join("、");
  }
  function parameterDefault(defaultValueValue: Value) {
    return void 0 !== defaultValueValue.defaultValue ? defaultValueValue.defaultValue : defaultValueValue.default;
  }
  function parameterExampleValue(recordEntry: Value) {
    var normalizedTextTertiary = String(recordEntry.type || "text").toLowerCase(),
      selectedValueSeptenary = Array.isArray(recordEntry.options) && recordEntry.options.length ? recordEntry.options[0] && "object" === typeOfValue(recordEntry.options[0]) ? recordEntry.options[0].value : recordEntry.options[0] : void 0,
      parameterDefaultValue = __state.parameterDefault(recordEntry);
    return "number" === normalizedTextTertiary ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedTextTertiary ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedTextTertiary ? [void 0 !== selectedValueSeptenary ? selectedValueSeptenary : __state.$t("customReport.parameterValueOptionOne")] : "select" === normalizedTextTertiary ? void 0 !== selectedValueSeptenary ? selectedValueSeptenary : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : __state.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : __state.$t("customReport.parameterValueExample");
  }
  const __state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
    get visible() {return visible.value;},
    set visible(v: Value) {visible.value = v;},
    get activeTab() {return activeTab.value;},
    set activeTab(v: Value) {activeTab.value = v;},
    get templateUuid() {return templateUuid.value;},
    set templateUuid(v: Value) {templateUuid.value = v;},
    get templateName() {return templateName.value;},
    set templateName(v: Value) {templateName.value = v;},
    get events() {return events.value;},
    set events(v: Value) {events.value = v;},
    get runs() {return runs.value;},
    set runs(v: Value) {runs.value = v;},
    get retention() {return retention.value;},
    set retention(v: Value) {retention.value = v;},
    get eventsLoading() {return eventsLoading.value;},
    set eventsLoading(v: Value) {eventsLoading.value = v;},
    get runsLoading() {return runsLoading.value;},
    set runsLoading(v: Value) {runsLoading.value = v;},
    get retentionSaving() {return retentionSaving.value;},
    set retentionSaving(v: Value) {retentionSaving.value = v;},
    get eventVisible() {return eventVisible.value;},
    set eventVisible(v: Value) {eventVisible.value = v;},
    get eventSaving() {return eventSaving.value;},
    set eventSaving(v: Value) {eventSaving.value = v;},
    get editingEvent() {return editingEvent.value;},
    set editingEvent(v: Value) {editingEvent.value = v;},
    get executing() {return executing.value;},
    set executing(v: Value) {executing.value = v;},
    get runFormat() {return runFormat.value;},
    set runFormat(v: Value) {runFormat.value = v;},
    get runParametersText() {return runParametersText.value;},
    set runParametersText(v: Value) {runParametersText.value = v;},
    get runParameterVisible() {return runParameterVisible.value;},
    set runParameterVisible(v: Value) {runParameterVisible.value = v;},
    get runParameterDefinitions() {return runParameterDefinitions.value;},
    set runParameterDefinitions(v: Value) {runParameterDefinitions.value = v;},
    get runParameterValues() {return runParameterValues.value;},
    set runParameterValues(v: Value) {runParameterValues.value = v;},
    get supportedFormats() {return supportedFormats.value;},
    set supportedFormats(v: Value) {supportedFormats.value = v;},
    get requestGeneration() {return requestGeneration.value;},
    set requestGeneration(v: Value) {requestGeneration.value = v;},
    get fillTargetPath() {return fillTargetPath.value;},
    set fillTargetPath(v: Value) {fillTargetPath.value = v;},
    get eventPeriodOffset() {return eventPeriodOffset.value;},
    set eventPeriodOffset(v: Value) {eventPeriodOffset.value = v;},
    get eventTogglingUuid() {return eventTogglingUuid.value;},
    set eventTogglingUuid(v: Value) {eventTogglingUuid.value = v;},
    get jsonHelpVisible() {return jsonHelpVisible.value;},
    set jsonHelpVisible(v: Value) {jsonHelpVisible.value = v;},
    get jsonHelpTarget() {return jsonHelpTarget.value;},
    set jsonHelpTarget(v: Value) {jsonHelpTarget.value = v;},
    get runsPagination() {return runsPagination.value;},
    set runsPagination(v: Value) {runsPagination.value = v;},
    get archiveDirs() {return archiveDirs.value;},
    set archiveDirs(v: Value) {archiveDirs.value = v;},
    get archiveParent() {return archiveParent.value;},
    set archiveParent(v: Value) {archiveParent.value = v;},
    get archiveDirsLoading() {return archiveDirsLoading.value;},
    set archiveDirsLoading(v: Value) {archiveDirsLoading.value = v;},
    get scheduleMode() {return scheduleMode.value;},
    set scheduleMode(v: Value) {scheduleMode.value = v;},
    get scheduleTime() {return scheduleTime.value;},
    set scheduleTime(v: Value) {scheduleTime.value = v;},
    get scheduleWeekdays() {return scheduleWeekdays.value;},
    set scheduleWeekdays(v: Value) {scheduleWeekdays.value = v;},
    get scheduleMonthDay() {return scheduleMonthDay.value;},
    set scheduleMonthDay(v: Value) {scheduleMonthDay.value = v;},
    get eventFormats() {return eventFormats.value;},
    set eventFormats(v: Value) {eventFormats.value = v;},
    get eventDraft() {return eventDraft.value;},
    set eventDraft(v: Value) {eventDraft.value = v;},
    get form() {return form;},
    get weekdayOptions() {return weekdayOptions.value;},
    get eventColumns() {return eventColumns.value;},
    get runColumns() {return runColumns.value;},
    get jsonHelpExampleText() {return jsonHelpExampleText.value;},
    get timeZoneOptions() {return timeZoneOptions.value;},
    open: open,
    loadRunParameters: loadRunParameters,
    loadEvents: loadEvents,
    loadRuns: loadRuns,
    loadRetention: loadRetention,
    loadArchiveDirs: loadArchiveDirs,
    changeArchivePath: changeArchivePath,
    changeRunsPage: changeRunsPage,
    openEvent: openEvent,
    editEvent: editEvent,
    parseSchedule: parseSchedule,
    scheduleLabel: scheduleLabel,
    buildSchedule: buildSchedule,
    saveEvent: saveEvent,
    toggleEvent: toggleEvent,
    removeEvent: removeEvent,
    retry: retry,
    download: download,
    execute: execute,
    saveRetention: saveRetention,
    runColor: runColor,
    runText: runText,
    friendlyError: friendlyError,
    openJsonHelp: openJsonHelp,
    parameterTypeText: parameterTypeText,
    parameterOptionsText: parameterOptionsText,
    parameterDefault: parameterDefault,
    parameterExampleValue: parameterExampleValue
  };
  const __refsList: Record<string, Value> = {};
  const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: Value = { get locale() { return __locale.value; }, set locale(v: Value) { __locale.value = v; }, t: (...args: Value[]) => (__t as Value)(...args) };
  visible.value = false;
  activeTab.value = "events";
  templateUuid.value = "";
  templateName.value = "";
  events.value = [];
  runs.value = [];
  retention.value = {
    outputDays: 30,
    runDays: 90,
    fillDays: 90,
    archiveEnabled: false,
    archivePath: ""
  };
  eventsLoading.value = false;
  runsLoading.value = false;
  retentionSaving.value = false;
  eventVisible.value = false;
  eventSaving.value = false;
  editingEvent.value = false;
  executing.value = false;
  runFormat.value = "xlsx";
  runParametersText.value = "";
  runParameterVisible.value = false;
  runParameterDefinitions.value = [];
  runParameterValues.value = {};
  supportedFormats.value = ["xlsx", "csv", "json", "html", "pdf"];
  requestGeneration.value = 0;
  fillTargetPath.value = "";
  eventPeriodOffset.value = 0;
  eventTogglingUuid.value = "";
  jsonHelpVisible.value = false;
  jsonHelpTarget.value = "event";
  runsPagination.value = {
    current: 1,
    pageSize: 8,
    total: 0,
    showSizeChanger: true,
    pageSizeOptions: ["8", "16", "32"]
  };
  archiveDirs.value = [];
  archiveParent.value = "";
  archiveDirsLoading.value = false;
  scheduleMode.value = "daily";
  scheduleTime.value = "08:00";
  scheduleWeekdays.value = [1];
  scheduleMonthDay.value = 1;
  eventFormats.value = ["xlsx"];
  eventDraft.value = {
    uuid: "",
    templateUuid: "",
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
  __onBeforeUnmount(function () {
    __state.requestGeneration += 1;
  });

  return {
    __getPath,
    __route,
    __router,
    __t,
    __te,
    __locale,
    __vuex,
    __form_ref_form,
    form,
    visible,
    activeTab,
    templateUuid,
    templateName,
    events,
    runs,
    retention,
    eventsLoading,
    runsLoading,
    retentionSaving,
    eventVisible,
    eventSaving,
    editingEvent,
    executing,
    runFormat,
    runParametersText,
    runParameterVisible,
    runParameterDefinitions,
    runParameterValues,
    supportedFormats,
    requestGeneration,
    fillTargetPath,
    eventPeriodOffset,
    eventTogglingUuid,
    jsonHelpVisible,
    jsonHelpTarget,
    runsPagination,
    archiveDirs,
    archiveParent,
    archiveDirsLoading,
    scheduleMode,
    scheduleTime,
    scheduleWeekdays,
    scheduleMonthDay,
    eventFormats,
    eventDraft,
    weekdayOptions,
    eventColumns,
    runColumns,
    jsonHelpExampleText,
    timeZoneOptions,
    open,
    loadRunParameters,
    loadEvents,
    loadRuns,
    loadRetention,
    loadArchiveDirs,
    changeArchivePath,
    changeRunsPage,
    openEvent,
    editEvent,
    parseSchedule,
    scheduleLabel,
    buildSchedule,
    saveEvent,
    toggleEvent,
    removeEvent,
    retry,
    download,
    execute,
    saveRetention,
    runColor,
    runText,
    friendlyError,
    openJsonHelp,
    parameterTypeText,
    parameterOptionsText,
    parameterDefault,
    parameterExampleValue,
    __refsList,
    __refs,
    __i18nProxy,
    __state,
  };
}
