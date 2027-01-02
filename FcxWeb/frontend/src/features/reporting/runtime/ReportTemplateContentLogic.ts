/* eslint-disable */
// Extracted setup logic for frontend/src/views/reporting/ReportTemplateContent.vue
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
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
  const __route: DynamicValue = useRoute();
  const __router: DynamicValue = useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex: DynamicValue = createPiniaCompat();
  const __form_ref_form: DynamicValue = ref(null);
  const form: DynamicValue = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, Value>;
  const visible: DynamicValue = ref<Value>(undefined);
  const activeTab: DynamicValue = ref<Value>(undefined);
  const templateUuid: DynamicValue = ref<Value>(undefined);
  const templateName: DynamicValue = ref<Value>(undefined);
  const events: DynamicValue = ref<Value>(undefined);
  const runs: DynamicValue = ref<Value>(undefined);
  const retention: DynamicValue = ref<Value>(undefined);
  const eventsLoading: DynamicValue = ref<Value>(undefined);
  const runsLoading: DynamicValue = ref<Value>(undefined);
  const retentionSaving: DynamicValue = ref<Value>(undefined);
  const eventVisible: DynamicValue = ref<Value>(undefined);
  const eventSaving: DynamicValue = ref<Value>(undefined);
  const editingEvent: DynamicValue = ref<Value>(undefined);
  const executing: DynamicValue = ref<Value>(undefined);
  const runFormat: DynamicValue = ref<Value>(undefined);
  const runParametersText: DynamicValue = ref<Value>(undefined);
  const runParameterVisible: DynamicValue = ref<Value>(undefined);
  const runParameterDefinitions: DynamicValue = ref<Value>(undefined);
  const runParameterValues: DynamicValue = ref<Value>(undefined);
  const supportedFormats: DynamicValue = ref<Value>(undefined);
  const requestGeneration: DynamicValue = ref<Value>(undefined);
  const fillTargetPath: DynamicValue = ref<Value>(undefined);
  const eventPeriodOffset: DynamicValue = ref<Value>(undefined);
  const eventTogglingUuid: DynamicValue = ref<Value>(undefined);
  const jsonHelpVisible: DynamicValue = ref<Value>(undefined);
  const jsonHelpTarget: DynamicValue = ref<Value>(undefined);
  const runsPagination: DynamicValue = ref<Value>(undefined);
  const archiveDirs: DynamicValue = ref<Value>(undefined);
  const archiveParent: DynamicValue = ref<Value>(undefined);
  const archiveDirsLoading: DynamicValue = ref<Value>(undefined);
  const scheduleMode: DynamicValue = ref<Value>(undefined);
  const scheduleTime: DynamicValue = ref<Value>(undefined);
  const scheduleWeekdays: DynamicValue = ref<Value>(undefined);
  const scheduleMonthDay: DynamicValue = ref<Value>(undefined);
  const eventFormats: DynamicValue = ref<Value>(undefined);
  const eventDraft: DynamicValue = ref<Value>(undefined);
  const weekdayOptions: DynamicValue = computed(function () {
    return [{
      value: 1,
      label: state.$t("customReport.runtimeMonday")
    }, {
      value: 2,
      label: state.$t("customReport.runtimeTuesday")
    }, {
      value: 3,
      label: state.$t("customReport.runtimeWednesday")
    }, {
      value: 4,
      label: state.$t("customReport.runtimeThursday")
    }, {
      value: 5,
      label: state.$t("customReport.runtimeFriday")
    }, {
      value: 6,
      label: state.$t("customReport.runtimeSaturday")
    }, {
      value: 7,
      label: state.$t("customReport.runtimeSunday")
    }];
  });
  const eventColumns: DynamicValue = computed(function () {
    return [{
      title: state.$t("customReport.runtimeEventName"),
      dataIndex: "name",
      key: "name",
      width: 180,
      ellipsis: true
    }, {
      title: state.$t("customReport.runtimeEventType"),
      dataIndex: "eventType",
      key: "eventType",
      width: 100,
      align: "center"
    }, {
      title: state.$t("customReport.runtimeSchedule"),
      key: "schedule",
      customRender: function (itemValue?: Value, fieldValue?: DynamicValue) {
        return state.scheduleLabel(fieldValue);
      },
      width: 120,
      align: "center"
    }, {
      title: state.$t("customReport.runtimeEnable"),
      dataIndex: "enabled",
      key: "enabled",
      scopedSlots: {
        customRender: "enabled"
      },
      width: 70,
      align: "center"
    }, {
      title: state.$t("customReport.operation"),
      key: "actions",
      scopedSlots: {
        customRender: "actions"
      },
      width: 130,
      align: "center"
    }];
  });
  const runColumns: DynamicValue = computed(function () {
    return [{
      title: state.$t("customReport.runtimeStartTime"),
      dataIndex: "startedAt",
      key: "startedAt",
      width: 170,
      customRender: function (fieldValue?: Value) {
        return fieldValue ? new Date(fieldValue).toLocaleString() : "-";
      }
    }, {
      title: state.$t("customReport.runtimeStatus"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      },
      width: 80,
      align: "center"
    }, {
      title: state.$t("customReport.runtimeFormat"),
      dataIndex: "outputFormat",
      key: "outputFormat",
      width: 80,
      align: "center"
    }, {
      title: state.$t("customReport.runtimeRows"),
      dataIndex: "rows",
      key: "rows",
      width: 70,
      align: "center"
    }, {
      title: state.$t("customReport.runtimeDuration"),
      dataIndex: "durationMs",
      key: "durationMs",
      width: 90,
      align: "center",
      customRender: function (entryValue?: Value) {
        return "".concat(entryValue || 0, " ms");
      }
    }, {
      title: state.$t("customReport.runtimeOutput"),
      key: "output",
      scopedSlots: {
        customRender: "output"
      },
      width: 70,
      align: "center"
    }, {
      title: state.$t("customReport.runtimeError"),
      dataIndex: "error",
      key: "error",
      scopedSlots: {
        customRender: "error"
      },
      ellipsis: true
    }];
  });
  const jsonHelpExampleText: DynamicValue = computed(function () {
    if (!state.runParameterDefinitions.length) return null;
    var derivedList: DynamicValue = state.runParameterDefinitions.map(function (entryItem?: Value) {
      return "    ".concat(JSON.stringify(entryItem.name), ": ").concat(JSON.stringify(state.parameterExampleValue(entryItem)));
    });
    return "event" === state.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(derivedList.join(",\n"), "\n  }\n}") : "{\n".concat(derivedList.join(",\n"), ",\n  \"periodOffset\": -1\n}");
  });
  const timeZoneOptions: DynamicValue = computed(function () {
    return [{
      value: "Asia/Shanghai",
      label: state.$t("customReport.timezoneAsiaShanghai")
    }, {
      value: "Asia/Hong_Kong",
      label: state.$t("customReport.timezoneAsiaHongKong")
    }, {
      value: "Asia/Taipei",
      label: state.$t("customReport.timezoneAsiaTaipei")
    }, {
      value: "Asia/Singapore",
      label: state.$t("customReport.timezoneAsiaSingapore")
    }, {
      value: "Asia/Tokyo",
      label: state.$t("customReport.timezoneAsiaTokyo")
    }, {
      value: "Asia/Seoul",
      label: state.$t("customReport.timezoneAsiaSeoul")
    }, {
      value: "Asia/Bangkok",
      label: state.$t("customReport.timezoneAsiaBangkok")
    }, {
      value: "Asia/Dubai",
      label: state.$t("customReport.timezoneAsiaDubai")
    }, {
      value: "Asia/Kolkata",
      label: state.$t("customReport.timezoneAsiaKolkata")
    }, {
      value: "UTC",
      label: state.$t("customReport.timezoneUTC")
    }, {
      value: "Europe/London",
      label: state.$t("customReport.timezoneEuropeLondon")
    }, {
      value: "Europe/Paris",
      label: state.$t("customReport.timezoneEuropeParis")
    }, {
      value: "Europe/Berlin",
      label: state.$t("customReport.timezoneEuropeBerlin")
    }, {
      value: "Europe/Moscow",
      label: state.$t("customReport.timezoneEuropeMoscow")
    }, {
      value: "America/New_York",
      label: state.$t("customReport.timezoneAmericaNewYork")
    }, {
      value: "America/Chicago",
      label: state.$t("customReport.timezoneAmericaChicago")
    }, {
      value: "America/Denver",
      label: state.$t("customReport.timezoneAmericaDenver")
    }, {
      value: "America/Los_Angeles",
      label: state.$t("customReport.timezoneAmericaLosAngeles")
    }, {
      value: "America/Sao_Paulo",
      label: state.$t("customReport.timezoneAmericaSaoPaulo")
    }, {
      value: "Australia/Sydney",
      label: state.$t("customReport.timezoneAustraliaSydney")
    }];
  });
  function open(dataValue: Value, optionValue: Value) {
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
            return state.requestGeneration += 1, state.templateUuid = dataValue, state.templateName = optionValue || "", state.events = [], state.runs = [], state.runsPagination = mergeRecords(mergeRecords({}, state.runsPagination), {}, {
              current: 1,
              total: 0
            }), state.runParametersText = "", state.runParameterVisible = false, state.runParameterDefinitions = [], state.runParameterValues = {}, state.eventVisible = false, state.visible = true, prevValue.next = 16, Promise.all([state.loadEvents(), state.loadRuns(), state.loadRetention(), state.loadRunParameters()]);
          case 16:
          case "end":
            return prevValue.stop();
        }
      }, resolveValue);
    }))();
  }
  function loadRunParameters() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var localValue: Value, fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValue5: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return localValue = state.requestGeneration, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.getCustomReportTemplatePublishedVersion(state.templateUuid);
          case 4:
            if (fieldValue = loopCursor.sent, localValue === state.requestGeneration) {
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
            state.runParameterDefinitions = fieldValue4;
            state.runParameterValues = fieldValue5;
            loopCursor.next = 21;
            break;
          case 18:
            loopCursor.prev = 18;
            loopCursor.t0 = loopCursor.catch(1);
            localValue === state.requestGeneration && message.warning(state.$t("customReport.runtimeParamsLoadFailed"));
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 18]]);
    }))();
  }
  function loadEvents() {
    return reportscheduleMod.loadEvents.apply(state, arguments as Value);
  }
  function loadRuns() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValue = state.requestGeneration, state.runsLoading = true, loopCursor.prev = 2, loopCursor.next = 5, customReportApi.customReportRuns(state.templateUuid, state.runsPagination.current, state.runsPagination.pageSize);
          case 5:
            if (fieldValue2 = loopCursor.sent, fieldValue === state.requestGeneration) {
              loopCursor.next = 8;
              break;
            }
            return loopCursor.abrupt("return");
          case 8:
            if ((fieldValue3 = fieldValue2 && fieldValue2.data) && Number(fieldValue3.code) === 0) {
              loopCursor.next = 11;
              break;
            }
            throw new Error(fieldValue3 && fieldValue3.error || state.$t("customReport.runtimeRunsLoadFailed"));
          case 11:
            state.runs = Array.isArray(fieldValue3.list) ? fieldValue3.list : [];
            state.runsPagination = mergeRecords(mergeRecords({}, state.runsPagination), {}, {
              current: Number(fieldValue3.page) || state.runsPagination.current,
              pageSize: Number(fieldValue3.pageSize) || state.runsPagination.pageSize,
              total: Number(fieldValue3.total) || 0
            });
            loopCursor.next = 18;
            break;
          case 15:
            loopCursor.prev = 15;
            loopCursor.t0 = loopCursor.catch(2);
            fieldValue === state.requestGeneration && message.error(loopCursor.t0.message || state.$t("customReport.runtimeRunsLoadFailed"));
          case 18:
            return loopCursor.prev = 18, fieldValue === state.requestGeneration && (state.runsLoading = false), loopCursor.finish(18);
          case 21:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[2, 15, 18, 21]]);
    }))();
  }
  function loadRetention() {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return loopCursor.prev = 0, loopCursor.next = 3, customReportApi.customReportRetention();
          case 3:
            fieldValue = loopCursor.sent;
            (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0 && fieldValue2.data && (state.retention = mergeRecords(mergeRecords({}, state.retention), fieldValue2.data));
            loopCursor.next = 11;
            break;
          case 8:
            loopCursor.prev = 8;
            loopCursor.t0 = loopCursor.catch(0);
            message.error(loopCursor.t0.message || state.$t("customReport.runtimeRetentionLoadFailed"));
          case 11:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[0, 8]]);
    }))();
  }
  function loadArchiveDirs(inputValue: Value) {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return state.archiveDirsLoading = true, loopCursor.prev = 1, loopCursor.next = 4, customReportApi.customReportArchiveDirs(inputValue || "");
          case 4:
            if (fieldValue = loopCursor.sent, (fieldValue2 = fieldValue && fieldValue.data) && Number(fieldValue2.code) === 0) {
              loopCursor.next = 8;
              break;
            }
            throw new Error(fieldValue2 && fieldValue2.error ? fieldValue2.error : state.$t("customReport.runtimeDirLoadFailed"));
          case 8:
            fieldValue3 = fieldValue2.data || {};
            state.archiveDirs = Array.isArray(fieldValue3.dirs) ? fieldValue3.dirs : [];
            state.archiveParent = fieldValue3.parent || "";
            loopCursor.next = 17;
            break;
          case 13:
            loopCursor.prev = 13;
            loopCursor.t0 = loopCursor.catch(1);
            state.archiveDirs = [];
            state.archiveParent = "";
          case 17:
            return loopCursor.prev = 17, state.archiveDirsLoading = false, loopCursor.finish(17);
          case 20:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[1, 13, 17, 20]]);
    }))();
  }
  function changeArchivePath(resultValue: Value) {
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: DynamicValue;
      return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (void 0 !== resultValue && "" !== resultValue) {
              loopCursor.next = 5;
              break;
            }
            return state.retention.archivePath = "", loopCursor.next = 4, state.loadArchiveDirs("");
          case 4:
          case 10:
            return loopCursor.abrupt("return");
          case 5:
            if ("__parent__" !== resultValue) {
              loopCursor.next = 11;
              break;
            }
            return fieldValue = state.archiveParent, state.retention.archivePath = "static/customReport" === fieldValue ? "" : fieldValue, loopCursor.next = 10, state.loadArchiveDirs(fieldValue);
          case 11:
            return state.retention.archivePath = resultValue, loopCursor.next = 14, state.loadArchiveDirs(resultValue);
          case 14:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  }
  function changeRunsPage(pagination: Value) {
    state.runsPagination = mergeRecords(mergeRecords({}, state.runsPagination), {}, {
      current: pagination.current,
      pageSize: pagination.pageSize
    });
    state.loadRuns();
  }
  function openEvent() {
    return reportscheduleMod.openEvent.apply(state, arguments as Value);
  }
  function editEvent(timeZoneValue: Value) {
    return reportscheduleMod.editEvent.apply(state, arguments as Value);
  }
  function parseSchedule() {
    return reportscheduleMod.parseSchedule.apply(state, arguments as Value);
  }
  function scheduleLabel() {
    return reportscheduleMod.scheduleLabel.apply(state, arguments as Value);
  }
  function buildSchedule() {
    return reportscheduleMod.buildSchedule.apply(state, arguments as Value);
  }
  function saveEvent() {
    return reportscheduleMod.saveEvent.apply(state, arguments as Value);
  }
  function toggleEvent(recordItem?: DynamicValue) {
    return reportscheduleMod.toggleEvent.apply(state, arguments as Value);
  }
  function removeEvent(recordData: Value) {
    return reportscheduleMod.removeEvent.apply(state, arguments as Value);
  }
  function retry(recordItem: Value) {
    return reportruntimeserviceMod.retry.apply(state, arguments as Value);
  }
  function download(recordInfo: Value) {
    return reportruntimeexportMod.download.apply(state, arguments as Value);
  }
  function execute() {
    return reportruntimeserviceMod.execute.apply(state, arguments as Value);
  }
  function saveRetention() {
    return reportruntimeserviceMod.saveRetention.apply(state, arguments as Value);
  }
  function runColor(cellValue: Value) {
    return "success" === cellValue ? "green" : "running" === cellValue ? "blue" : "red";
  }
  function runText(rowValue: Value) {
    return "success" === rowValue ? state.$t("customReport.runtimeRunStatusSuccess") : "running" === rowValue ? state.$t("customReport.runtimeRunStatusRunning") : state.$t("customReport.runtimeRunStatusFailed");
  }
  function friendlyError(messageValue: Value, payloadValue: Value) {
    var selectedValue: DynamicValue = messageValue && messageValue.message || messageValue || "";
    if (/published version/i.test(selectedValue)) return state.$t("customReport.runtimeRunNotPublished");
    var matchValue: DynamicValue = selectedValue.match(/more than the configured (\d+) detail rows/i);
    return matchValue ? state.$t("customReport.runtimeRunLimitExceeded", {
      limit: matchValue[1]
    }) : selectedValue || payloadValue;
  }
  function openJsonHelp(fieldValue?: DynamicValue) {
    state.jsonHelpTarget = fieldValue;
    state.jsonHelpVisible = true;
  }
  function parameterTypeText(fieldValue?: DynamicValue) {
    var normalizedText: DynamicValue = String(fieldValue || "text").toLowerCase();
    return ({
      text: state.$t("customReport.parameterTypeText"),
      number: state.$t("customReport.parameterTypeNumber"),
      boolean: state.$t("customReport.parameterTypeBoolean"),
      date: state.$t("customReport.parameterTypeDate"),
      datetime: state.$t("customReport.parameterTypeDatetime"),
      select: state.$t("customReport.parameterTypeSelect"),
      multiselect: state.$t("customReport.parameterTypeMultiselect")
    } as Record<string, Value>)[normalizedText] || state.$t("customReport.parameterTypeText");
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
      parameterDefaultValue: DynamicValue = state.parameterDefault(recordEntry);
    return "number" === normalizedText ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedText ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedText ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedText ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedText ? [void 0 !== selectedValue ? selectedValue : state.$t("customReport.parameterValueOptionOne")] : "select" === normalizedText ? void 0 !== selectedValue ? selectedValue : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : state.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : state.$t("customReport.parameterValueExample");
  }
  const state: Record<string, Value> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  const refsList: Record<string, Value> = {};
  const refs: DynamicValue = new Proxy({}, { get(_target?: DynamicValue, key?: DynamicValue) {if (typeof key !== "string") return undefined;const holder: DynamicValue = refsList[key];return holder ? holder.value : undefined;}, set(_target?: DynamicValue, key?: DynamicValue, value?: DynamicValue) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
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
  onBeforeUnmount(function () {
    state.requestGeneration += 1;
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
    refsList,
    refs,
    __i18nProxy,
    state,
  };
}
