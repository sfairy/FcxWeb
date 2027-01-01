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
  function __getPath(obj: Value, pathValue: string): Value {const parts: DynamicValue = pathValue.split(".");let cur: DynamicValue = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route: DynamicValue = __useRoute();
  const __router: DynamicValue = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = __createPiniaCompat();
  const __form_ref_form: DynamicValue = __ref(null);
  const form: DynamicValue = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const visible: DynamicValue = __ref<Value>(undefined);
  const activeTab: DynamicValue = __ref<Value>(undefined);
  const templateUuid: DynamicValue = __ref<Value>(undefined);
  const templateName: DynamicValue = __ref<Value>(undefined);
  const events: DynamicValue = __ref<Value>(undefined);
  const runs: DynamicValue = __ref<Value>(undefined);
  const retention: DynamicValue = __ref<Value>(undefined);
  const eventsLoading: DynamicValue = __ref<Value>(undefined);
  const runsLoading: DynamicValue = __ref<Value>(undefined);
  const retentionSaving: DynamicValue = __ref<Value>(undefined);
  const eventVisible: DynamicValue = __ref<Value>(undefined);
  const eventSaving: DynamicValue = __ref<Value>(undefined);
  const editingEvent: DynamicValue = __ref<Value>(undefined);
  const executing: DynamicValue = __ref<Value>(undefined);
  const runFormat: DynamicValue = __ref<Value>(undefined);
  const runParametersText: DynamicValue = __ref<Value>(undefined);
  const runParameterVisible: DynamicValue = __ref<Value>(undefined);
  const runParameterDefinitions: DynamicValue = __ref<Value>(undefined);
  const runParameterValues: DynamicValue = __ref<Value>(undefined);
  const supportedFormats: DynamicValue = __ref<Value>(undefined);
  const requestGeneration: DynamicValue = __ref<Value>(undefined);
  const fillTargetPath: DynamicValue = __ref<Value>(undefined);
  const eventPeriodOffset: DynamicValue = __ref<Value>(undefined);
  const eventTogglingUuid: DynamicValue = __ref<Value>(undefined);
  const jsonHelpVisible: DynamicValue = __ref<Value>(undefined);
  const jsonHelpTarget: DynamicValue = __ref<Value>(undefined);
  const runsPagination: DynamicValue = __ref<Value>(undefined);
  const archiveDirs: DynamicValue = __ref<Value>(undefined);
  const archiveParent: DynamicValue = __ref<Value>(undefined);
  const archiveDirsLoading: DynamicValue = __ref<Value>(undefined);
  const scheduleMode: DynamicValue = __ref<Value>(undefined);
  const scheduleTime: DynamicValue = __ref<Value>(undefined);
  const scheduleWeekdays: DynamicValue = __ref<Value>(undefined);
  const scheduleMonthDay: DynamicValue = __ref<Value>(undefined);
  const eventFormats: DynamicValue = __ref<Value>(undefined);
  const eventDraft: DynamicValue = __ref<Value>(undefined);
  const weekdayOptions: DynamicValue = __computed(function () {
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
  const eventColumns: DynamicValue = __computed(function () {
    var componentInstance: DynamicValue = __state;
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
      customRender: function (itemValue?: Value, fieldValue?: DynamicValue) {
        return componentInstance.scheduleLabel(fieldValue);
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
  const runColumns: DynamicValue = __computed(function () {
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
  const jsonHelpExampleText: DynamicValue = __computed(function () {
    var componentInstance: DynamicValue = __state;
    if (!__state.runParameterDefinitions.length) return null;
    var derivedList: DynamicValue = __state.runParameterDefinitions.map(function (entryItem?: Value) {
      return "    ".concat(JSON.stringify(entryItem.name), ": ").concat(JSON.stringify(componentInstance.parameterExampleValue(entryItem)));
    });
    return "event" === __state.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(derivedList.join(",\n"), "\n  }\n}") : "{\n".concat(derivedList.join(",\n"), ",\n  \"periodOffset\": -1\n}");
  });
  const timeZoneOptions: DynamicValue = __computed(function () {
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
    var componentInstance: DynamicValue = __state;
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
            return componentInstance.requestGeneration += 1, componentInstance.templateUuid = dataValue, componentInstance.templateName = optionValue || "", componentInstance.events = [], componentInstance.runs = [], componentInstance.runsPagination = mergeRecords(mergeRecords({}, componentInstance.runsPagination), {}, {
              current: 1,
              total: 0
            }), componentInstance.runParametersText = "", componentInstance.runParameterVisible = false, componentInstance.runParameterDefinitions = [], componentInstance.runParameterValues = {}, componentInstance.eventVisible = false, componentInstance.visible = true, prevValue.next = 16, Promise.all([componentInstance.loadEvents(), componentInstance.loadRuns(), componentInstance.loadRetention(), componentInstance.loadRunParameters()]);
          case 16:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  }
  function loadRunParameters() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value, fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return localValue = componentInstance.requestGeneration, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.getCustomReportTemplatePublishedVersion(componentInstance.templateUuid);
          case 4:
            if (fieldValue = loopCursor.sent, localValue === componentInstance.requestGeneration) {
              loopCursor.next = 7;
              break;
            }
            return loopCursor.abrupt("return");
          case 7:
            if ((fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0 && fieldValue2.data) {
              loopCursor.next = 10;
              break;
            }
            return loopCursor.abrupt("return");
          case 10:
            fieldValue3 = "string" == typeof fieldValue2.data.schema ? JSON.parse(fieldValue2.data.schema) : fieldValue2.data.schema;
            fieldValue4 = Array.isArray(fieldValue3 && fieldValue3.parameters) ? fieldValue3.parameters.filter(function (entryItem?: DynamicValue) {
              return entryItem && entryItem.name;
            }) : [];
            fieldValue5 = {};
            fieldValue4.forEach(function (entryItem?: DynamicValue) {
              var selectedValue: DynamicValue = void 0 !== entryItem.defaultValue ? entryItem.defaultValue : void 0 !== entryItem.default ? entryItem.default : entryItem.value,
                normalizedText: DynamicValue = String(entryItem.type || "").toLowerCase();
              fieldValue5[entryItem.name] = "multiselect" === normalizedText ? Array.isArray(selectedValue) ? selectedValue : selectedValue ? String(selectedValue).split(",").map(function (entryItem?: DynamicValue) {
                return entryItem.trim();
              }).filter(Boolean) : [] : "boolean" === normalizedText ? true === selectedValue || selectedValue === 1 || "true" === selectedValue || "1" === selectedValue : "number" === normalizedText && void 0 !== selectedValue && "" !== selectedValue ? Number(selectedValue) : void 0 !== selectedValue ? selectedValue : "";
            });
            componentInstance.runParameterDefinitions = fieldValue4;
            componentInstance.runParameterValues = fieldValue5;
            loopCursor.next = 21;
            break;
          case 18:
            loopCursor.prev = 18;
            loopCursor.t0 = loopCursor.catch(1);
            localValue === componentInstance.requestGeneration && __message.warning(componentInstance.$t("customReport.runtimeParamsLoadFailed"));
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 18]]);
    }))();
  }
  function loadEvents() {
    return reportscheduleMod.loadEvents.apply(__state, arguments as Value);
  }
  function loadRuns() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValue = componentInstance.requestGeneration, componentInstance.runsLoading = true, loopCursor.prev = 2, loopCursor.next = 5, customReportApi.customReportRuns(componentInstance.templateUuid, componentInstance.runsPagination.current, componentInstance.runsPagination.pageSize);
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
            throw new Error(fieldValue3 && fieldValue3.error || componentInstance.$t("customReport.runtimeRunsLoadFailed"));
          case 11:
            componentInstance.runs = Array.isArray(fieldValue3.list) ? fieldValue3.list : [];
            componentInstance.runsPagination = mergeRecords(mergeRecords({}, componentInstance.runsPagination), {}, {
              current: Number(fieldValue3.page) || componentInstance.runsPagination.current,
              pageSize: Number(fieldValue3.pageSize) || componentInstance.runsPagination.pageSize,
              total: Number(fieldValue3.total) || 0
            });
            loopCursor.next = 18;
            break;
          case 15:
            loopCursor.prev = 15;
            loopCursor.t0 = loopCursor.catch(2);
            fieldValue === componentInstance.requestGeneration && __message.error(loopCursor.t0.message || componentInstance.$t("customReport.runtimeRunsLoadFailed"));
          case 18:
            return loopCursor.prev = 18, fieldValue === componentInstance.requestGeneration && (componentInstance.runsLoading = false), loopCursor.finish(18);
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[2, 15, 18, 21]]);
    }))();
  }
  function loadRetention() {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportRetention();
          case 3:
            fieldValue = loopCursor.sent;
            (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0 && fieldValue2.data && (componentInstance.retention = mergeRecords(mergeRecords({}, componentInstance.retention), fieldValue2.data));
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(0);
            __message.error(loopCursor.t0.message || componentInstance.$t("customReport.runtimeRetentionLoadFailed"));
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 8]]);
    }))();
  }
  function loadArchiveDirs(inputValue: Value) {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return componentInstance.archiveDirsLoading = true, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportArchiveDirs(inputValue || "");
          case 4:
            if (fieldValue = loopCursor.sent, (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0) {
              loopCursor.next = 8;
              break;
            }
            throw new Error(fieldValue2 && fieldValue2.error ? fieldValue2.error : componentInstance.$t("customReport.runtimeDirLoadFailed"));
          case 8:
            fieldValue3 = fieldValue2.data || {};
            componentInstance.archiveDirs = Array.isArray(fieldValue3.dirs) ? fieldValue3.dirs : [];
            componentInstance.archiveParent = fieldValue3.parent || "";
            loopCursor.next = 17;
            break;
          case 13:
            loopCursor.prev = 13;
            loopCursor.t0 = loopCursor.catch(1);
            componentInstance.archiveDirs = [];
            componentInstance.archiveParent = "";
          case 17:
            return loopCursor.prev = 17, componentInstance.archiveDirsLoading = false, loopCursor.finish(17);
          case 20:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 13, 17, 20]]);
    }))();
  }
  function changeArchivePath(resultValue: Value) {
    var componentInstance: DynamicValue = __state;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (void 0 !== resultValue && "" !== resultValue) {
              loopCursor.next = 5;
              break;
            }
            return componentInstance.retention.archivePath = "", loopCursor.next = 4, componentInstance.loadArchiveDirs("");
          case 4:
          case 10:
            return loopCursor.abrupt("return");
          case 5:
            if ("__parent__" !== resultValue) {
              loopCursor.next = 11;
              break;
            }
            return fieldValue = componentInstance.archiveParent, componentInstance.retention.archivePath = "static/customReport" === fieldValue ? "" : fieldValue, loopCursor.next = 10, componentInstance.loadArchiveDirs(fieldValue);
          case 11:
            return componentInstance.retention.archivePath = resultValue, loopCursor.next = 14, componentInstance.loadArchiveDirs(resultValue);
          case 14:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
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
  function parseSchedule() {
    return reportscheduleMod.parseSchedule.apply(__state, arguments as Value);
  }
  function scheduleLabel() {
    return reportscheduleMod.scheduleLabel.apply(__state, arguments as Value);
  }
  function buildSchedule() {
    return reportscheduleMod.buildSchedule.apply(__state, arguments as Value);
  }
  function saveEvent() {
    return reportscheduleMod.saveEvent.apply(__state, arguments as Value);
  }
  function toggleEvent(recordItem?: DynamicValue) {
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
    var selectedValue: DynamicValue = messageValue && messageValue.message || messageValue || "";
    if (/published version/i.test(selectedValue)) return __state.$t("customReport.runtimeRunNotPublished");
    var matchValue: DynamicValue = selectedValue.match(/more than the configured (\d+) detail rows/i);
    return matchValue ? __state.$t("customReport.runtimeRunLimitExceeded", {
      limit: matchValue[1]
    }) : selectedValue || payloadValue;
  }
  function openJsonHelp(fieldValue?: DynamicValue) {
    __state.jsonHelpTarget = fieldValue;
    __state.jsonHelpVisible = true;
  }
  function parameterTypeText(fieldValue?: DynamicValue) {
    var normalizedText: DynamicValue = String(fieldValue || "text").toLowerCase();
    return ({
      text: __state.$t("customReport.parameterTypeText"),
      number: __state.$t("customReport.parameterTypeNumber"),
      boolean: __state.$t("customReport.parameterTypeBoolean"),
      date: __state.$t("customReport.parameterTypeDate"),
      datetime: __state.$t("customReport.parameterTypeDatetime"),
      select: __state.$t("customReport.parameterTypeSelect"),
      multiselect: __state.$t("customReport.parameterTypeMultiselect")
    } as Record<string, Value>)[normalizedText] || __state.$t("customReport.parameterTypeText");
  }
  function parameterOptionsText(optionsValue: Value) {
    return optionsValue.options.map(function (entryItem?: DynamicValue) {
      return entryItem && "object" === typeOfValue(entryItem) ? String(void 0 !== entryItem.label ? entryItem.label : entryItem.value) : String(entryItem);
    }).join("、");
  }
  function parameterDefault(defaultValueValue: Value) {
    return void 0 !== defaultValueValue.defaultValue ? defaultValueValue.defaultValue : defaultValueValue.default;
  }
  function parameterExampleValue(recordEntry: Value) {
    var normalizedText: DynamicValue = String(recordEntry.type || "text").toLowerCase(),
      selectedValue: DynamicValue = Array.isArray(recordEntry.options) && recordEntry.options.length ? recordEntry.options[0] && "object" === typeOfValue(recordEntry.options[0]) ? recordEntry.options[0].value : recordEntry.options[0] : void 0,
      parameterDefaultValue: DynamicValue = __state.parameterDefault(recordEntry);
    return "number" === normalizedText ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedText ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedText ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedText ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedText ? [void 0 !== selectedValue ? selectedValue : __state.$t("customReport.parameterValueOptionOne")] : "select" === normalizedText ? void 0 !== selectedValue ? selectedValue : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : __state.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : __state.$t("customReport.parameterValueExample");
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
  const __refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = __refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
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
