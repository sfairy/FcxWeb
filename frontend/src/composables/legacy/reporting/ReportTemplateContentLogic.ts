// @ts-nocheck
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
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import * as customReportApi from "@/api/services/CustomReportApi";
import * as reportscheduleMod from "@/features/reporting/runtime/ReportSchedule";
import * as reportruntimeserviceMod from "@/features/reporting/runtime/ReportRuntimeService";
import type { DynamicValue } from "@/types/dynamic";

export function useReportingReportTemplateContentLogic(__emitDecl?: DynamicValue) {
  function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
  const __route = __useRoute();
  const __router = __useRouter();
  const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
  const __vuex = __createPiniaCompat();
  const __form_ref_form = __ref(null);
  const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
  const visible = __ref(undefined);
  const activeTab = __ref(undefined);
  const templateUuid = __ref(undefined);
  const templateName = __ref(undefined);
  const events = __ref(undefined);
  const runs = __ref(undefined);
  const retention = __ref(undefined);
  const eventsLoading = __ref(undefined);
  const runsLoading = __ref(undefined);
  const retentionSaving = __ref(undefined);
  const eventVisible = __ref(undefined);
  const eventSaving = __ref(undefined);
  const editingEvent = __ref(undefined);
  const executing = __ref(undefined);
  const runFormat = __ref(undefined);
  const runParametersText = __ref(undefined);
  const runParameterVisible = __ref(undefined);
  const runParameterDefinitions = __ref(undefined);
  const runParameterValues = __ref(undefined);
  const supportedFormats = __ref(undefined);
  const requestGeneration = __ref(undefined);
  const fillTargetPath = __ref(undefined);
  const eventPeriodOffset = __ref(undefined);
  const eventTogglingUuid = __ref(undefined);
  const jsonHelpVisible = __ref(undefined);
  const jsonHelpTarget = __ref(undefined);
  const runsPagination = __ref(undefined);
  const archiveDirs = __ref(undefined);
  const archiveParent = __ref(undefined);
  const archiveDirsLoading = __ref(undefined);
  const scheduleMode = __ref(undefined);
  const scheduleTime = __ref(undefined);
  const scheduleWeekdays = __ref(undefined);
  const scheduleMonthDay = __ref(undefined);
  const eventFormats = __ref(undefined);
  const eventDraft = __ref(undefined);
  const weekdayOptions = __computed(function () {
    return [{
      value: 1,
      label: sfcVm.$t("customReport.runtimeMonday")
    }, {
      value: 2,
      label: sfcVm.$t("customReport.runtimeTuesday")
    }, {
      value: 3,
      label: sfcVm.$t("customReport.runtimeWednesday")
    }, {
      value: 4,
      label: sfcVm.$t("customReport.runtimeThursday")
    }, {
      value: 5,
      label: sfcVm.$t("customReport.runtimeFriday")
    }, {
      value: 6,
      label: sfcVm.$t("customReport.runtimeSaturday")
    }, {
      value: 7,
      label: sfcVm.$t("customReport.runtimeSunday")
    }];
  });
  const eventColumns = __computed(function () {
    var componentInstance = sfcVm;
    return [{
      title: sfcVm.$t("customReport.runtimeEventName"),
      dataIndex: "name",
      key: "name",
      width: 180,
      ellipsis: true
    }, {
      title: sfcVm.$t("customReport.runtimeEventType"),
      dataIndex: "eventType",
      key: "eventType",
      width: 100,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.runtimeSchedule"),
      key: "schedule",
      customRender: function (itemValue?: DynamicValue, currentValue?: DynamicValue) {
        return componentInstance.scheduleLabel(currentValue);
      },
      width: 120,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.runtimeEnable"),
      dataIndex: "enabled",
      key: "enabled",
      scopedSlots: {
        customRender: "enabled"
      },
      width: 70,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.operation"),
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
      title: sfcVm.$t("customReport.runtimeStartTime"),
      dataIndex: "startedAt",
      key: "startedAt",
      width: 170,
      customRender: function (fieldValue?: DynamicValue) {
        return fieldValue ? new Date(fieldValue).toLocaleString() : "-";
      }
    }, {
      title: sfcVm.$t("customReport.runtimeStatus"),
      dataIndex: "status",
      key: "status",
      scopedSlots: {
        customRender: "status"
      },
      width: 80,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.runtimeFormat"),
      dataIndex: "outputFormat",
      key: "outputFormat",
      width: 80,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.runtimeRows"),
      dataIndex: "rows",
      key: "rows",
      width: 70,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.runtimeDuration"),
      dataIndex: "durationMs",
      key: "durationMs",
      width: 90,
      align: "center",
      customRender: function (entryValue?: DynamicValue) {
        return "".concat(entryValue || 0, " ms");
      }
    }, {
      title: sfcVm.$t("customReport.runtimeOutput"),
      key: "output",
      scopedSlots: {
        customRender: "output"
      },
      width: 70,
      align: "center"
    }, {
      title: sfcVm.$t("customReport.runtimeError"),
      dataIndex: "error",
      key: "error",
      scopedSlots: {
        customRender: "error"
      },
      ellipsis: true
    }];
  });
  const jsonHelpExampleText = __computed(function () {
    var componentInstanceSecondary = sfcVm;
    if (!sfcVm.runParameterDefinitions.length) return null;
    var derivedList = sfcVm.runParameterDefinitions.map(function (entryItem?: DynamicValue) {
      return "    ".concat(JSON.stringify(entryItem.name), ": ").concat(JSON.stringify(componentInstanceSecondary.parameterExampleValue(entryItem)));
    });
    return "event" === sfcVm.jsonHelpTarget ? "{\n  \"parameters\": {\n".concat(derivedList.join(",\n"), "\n  }\n}") : "{\n".concat(derivedList.join(",\n"), ",\n  \"periodOffset\": -1\n}");
  });
  const timeZoneOptions = __computed(function () {
    return [{
      value: "Asia/Shanghai",
      label: sfcVm.$t("customReport.timezoneAsiaShanghai")
    }, {
      value: "Asia/Hong_Kong",
      label: sfcVm.$t("customReport.timezoneAsiaHongKong")
    }, {
      value: "Asia/Taipei",
      label: sfcVm.$t("customReport.timezoneAsiaTaipei")
    }, {
      value: "Asia/Singapore",
      label: sfcVm.$t("customReport.timezoneAsiaSingapore")
    }, {
      value: "Asia/Tokyo",
      label: sfcVm.$t("customReport.timezoneAsiaTokyo")
    }, {
      value: "Asia/Seoul",
      label: sfcVm.$t("customReport.timezoneAsiaSeoul")
    }, {
      value: "Asia/Bangkok",
      label: sfcVm.$t("customReport.timezoneAsiaBangkok")
    }, {
      value: "Asia/Dubai",
      label: sfcVm.$t("customReport.timezoneAsiaDubai")
    }, {
      value: "Asia/Kolkata",
      label: sfcVm.$t("customReport.timezoneAsiaKolkata")
    }, {
      value: "UTC",
      label: sfcVm.$t("customReport.timezoneUTC")
    }, {
      value: "Europe/London",
      label: sfcVm.$t("customReport.timezoneEuropeLondon")
    }, {
      value: "Europe/Paris",
      label: sfcVm.$t("customReport.timezoneEuropeParis")
    }, {
      value: "Europe/Berlin",
      label: sfcVm.$t("customReport.timezoneEuropeBerlin")
    }, {
      value: "Europe/Moscow",
      label: sfcVm.$t("customReport.timezoneEuropeMoscow")
    }, {
      value: "America/New_York",
      label: sfcVm.$t("customReport.timezoneAmericaNewYork")
    }, {
      value: "America/Chicago",
      label: sfcVm.$t("customReport.timezoneAmericaChicago")
    }, {
      value: "America/Denver",
      label: sfcVm.$t("customReport.timezoneAmericaDenver")
    }, {
      value: "America/Los_Angeles",
      label: sfcVm.$t("customReport.timezoneAmericaLosAngeles")
    }, {
      value: "America/Sao_Paulo",
      label: sfcVm.$t("customReport.timezoneAmericaSaoPaulo")
    }, {
      value: "Australia/Sydney",
      label: sfcVm.$t("customReport.timezoneAustraliaSydney")
    }];
  });
  function open(dataValue, optionValue) {
    var componentInstanceTertiary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValue() {
      return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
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
    var componentInstanceQuaternary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
      var localValue: DynamicValue, currentValueSecondary: DynamicValue, currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue, currentValueSenary: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
        for (;;) switch (iteratorState.prev = iteratorState.next) {
          case 0:
            return localValue = componentInstanceQuaternary.requestGeneration, iteratorState.prev = 1, iteratorState.next = 4, customReportApi.customReportTemplateSeptenary(componentInstanceQuaternary.templateUuid);
          case 4:
            if (currentValueSecondary = iteratorState.sent, localValue === componentInstanceQuaternary.requestGeneration) {
              iteratorState.next = 7;
              break;
            }
            return iteratorState.abrupt("return");
          case 7:
            if ((currentValueTertiary = currentValueSecondary && currentValueSecondary.data) && Number(currentValueTertiary.code) === 0 && currentValueTertiary.data) {
              iteratorState.next = 10;
              break;
            }
            return iteratorState.abrupt("return");
          case 10:
            currentValueQuaternary = "string" == typeof currentValueTertiary.data.schema ? JSON.parse(currentValueTertiary.data.schema) : currentValueTertiary.data.schema;
            currentValueQuinary = Array.isArray(currentValueQuaternary && currentValueQuaternary.parameters) ? currentValueQuaternary.parameters.filter(function (entryItemSecondary?: DynamicValue) {
              return entryItemSecondary && entryItemSecondary.name;
            }) : [];
            currentValueSenary = {};
            currentValueQuinary.forEach(function (entryItemTertiary?: DynamicValue) {
              var selectedValue = void 0 !== entryItemTertiary.defaultValue ? entryItemTertiary.defaultValue : void 0 !== entryItemTertiary.default ? entryItemTertiary.default : entryItemTertiary.value,
                normalizedText = String(entryItemTertiary.type || "").toLowerCase();
              currentValueSenary[entryItemTertiary.name] = "multiselect" === normalizedText ? Array.isArray(selectedValue) ? selectedValue : selectedValue ? String(selectedValue).split(",").map(function (entryItemQuaternary?: DynamicValue) {
                return entryItemQuaternary.trim();
              }).filter(Boolean) : [] : "boolean" === normalizedText ? true === selectedValue || selectedValue === 1 || "true" === selectedValue || "1" === selectedValue : "number" === normalizedText && void 0 !== selectedValue && "" !== selectedValue ? Number(selectedValue) : void 0 !== selectedValue ? selectedValue : "";
            });
            componentInstanceQuaternary.runParameterDefinitions = currentValueQuinary;
            componentInstanceQuaternary.runParameterValues = currentValueSenary;
            iteratorState.next = 21;
            break;
          case 18:
            iteratorState.prev = 18;
            iteratorState.t0 = iteratorState.catch(1);
            localValue === componentInstanceQuaternary.requestGeneration && __message.warning(componentInstanceQuaternary.$t("customReport.runtimeParamsLoadFailed"));
          case 21:
          case "end":
            return iteratorState.stop();
        }
      }, resolveValueSecondary, null, [[1, 18]]);
    }))();
  }
  function loadEvents() {
    return reportscheduleMod.loadEvents.apply(sfcVm, arguments as DynamicValue);
  }
  function loadRuns() {
    var componentInstanceSenary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary() {
      var currentValueDenary: DynamicValue, currentValueAuxiliary: DynamicValue, currentValueAlternate: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateTertiary?: DynamicValue) {
        for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
          case 0:
            return currentValueDenary = componentInstanceSenary.requestGeneration, componentInstanceSenary.runsLoading = true, iteratorStateTertiary.prev = 2, iteratorStateTertiary.next = 5, customReportApi.customReportRuns(componentInstanceSenary.templateUuid, componentInstanceSenary.runsPagination.current, componentInstanceSenary.runsPagination.pageSize);
          case 5:
            if (currentValueAuxiliary = iteratorStateTertiary.sent, currentValueDenary === componentInstanceSenary.requestGeneration) {
              iteratorStateTertiary.next = 8;
              break;
            }
            return iteratorStateTertiary.abrupt("return");
          case 8:
            if ((currentValueAlternate = currentValueAuxiliary && currentValueAuxiliary.data) && Number(currentValueAlternate.code) === 0) {
              iteratorStateTertiary.next = 11;
              break;
            }
            throw new Error(currentValueAlternate && currentValueAlternate.error || componentInstanceSenary.$t("customReport.runtimeRunsLoadFailed"));
          case 11:
            componentInstanceSenary.runs = Array.isArray(currentValueAlternate.list) ? currentValueAlternate.list : [];
            componentInstanceSenary.runsPagination = mergeRecords(mergeRecords({}, componentInstanceSenary.runsPagination), {}, {
              current: Number(currentValueAlternate.page) || componentInstanceSenary.runsPagination.current,
              pageSize: Number(currentValueAlternate.pageSize) || componentInstanceSenary.runsPagination.pageSize,
              total: Number(currentValueAlternate.total) || 0
            });
            iteratorStateTertiary.next = 18;
            break;
          case 15:
            iteratorStateTertiary.prev = 15;
            iteratorStateTertiary.t0 = iteratorStateTertiary.catch(2);
            currentValueDenary === componentInstanceSenary.requestGeneration && __message.error(iteratorStateTertiary.t0.message || componentInstanceSenary.$t("customReport.runtimeRunsLoadFailed"));
          case 18:
            return iteratorStateTertiary.prev = 18, currentValueDenary === componentInstanceSenary.requestGeneration && (componentInstanceSenary.runsLoading = false), iteratorStateTertiary.finish(18);
          case 21:
          case "end":
            return iteratorStateTertiary.stop();
        }
      }, resolveValueQuaternary, null, [[2, 15, 18, 21]]);
    }))();
  }
  function loadRetention() {
    var componentInstanceSeptenary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueQuinary() {
      var currentValueBackup: DynamicValue, currentValueCached: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateQuaternary?: DynamicValue) {
        for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
          case 0:
            return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, customReportApi.customReportRetention();
          case 3:
            currentValueBackup = iteratorStateQuaternary.sent;
            (currentValueCached = currentValueBackup && currentValueBackup.data) && Number(currentValueCached.code) === 0 && currentValueCached.data && (componentInstanceSeptenary.retention = mergeRecords(mergeRecords({}, componentInstanceSeptenary.retention), currentValueCached.data));
            iteratorStateQuaternary.next = 11;
            break;
          case 8:
            iteratorStateQuaternary.prev = 8;
            iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
            __message.error(iteratorStateQuaternary.t0.message || componentInstanceSeptenary.$t("customReport.runtimeRetentionLoadFailed"));
          case 11:
          case "end":
            return iteratorStateQuaternary.stop();
        }
      }, resolveValueQuinary, null, [[0, 8]]);
    }))();
  }
  function loadArchiveDirs(inputValue) {
    var componentInstanceOctonary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueSenary() {
      var currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue, currentValueCombined: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateQuinary?: DynamicValue) {
        for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
          case 0:
            return componentInstanceOctonary.archiveDirsLoading = true, iteratorStateQuinary.prev = 1, iteratorStateQuinary.next = 4, customReportApi.customReportArchiveDirs(inputValue || "");
          case 4:
            if (currentValueCandidate = iteratorStateQuinary.sent, (currentValueCaptured = currentValueCandidate && currentValueCandidate.data) && Number(currentValueCaptured.code) === 0) {
              iteratorStateQuinary.next = 8;
              break;
            }
            throw new Error(currentValueCaptured && currentValueCaptured.error ? currentValueCaptured.error : componentInstanceOctonary.$t("customReport.runtimeDirLoadFailed"));
          case 8:
            currentValueCombined = currentValueCaptured.data || {};
            componentInstanceOctonary.archiveDirs = Array.isArray(currentValueCombined.dirs) ? currentValueCombined.dirs : [];
            componentInstanceOctonary.archiveParent = currentValueCombined.parent || "";
            iteratorStateQuinary.next = 17;
            break;
          case 13:
            iteratorStateQuinary.prev = 13;
            iteratorStateQuinary.t0 = iteratorStateQuinary.catch(1);
            componentInstanceOctonary.archiveDirs = [];
            componentInstanceOctonary.archiveParent = "";
          case 17:
            return iteratorStateQuinary.prev = 17, componentInstanceOctonary.archiveDirsLoading = false, iteratorStateQuinary.finish(17);
          case 20:
          case "end":
            return iteratorStateQuinary.stop();
        }
      }, resolveValueSenary, null, [[1, 13, 17, 20]]);
    }))();
  }
  function changeArchivePath(resultValue) {
    var componentInstanceNonary = sfcVm;
    return runAsync(getAsyncRuntime().mark(function resolveValueSeptenary() {
      var currentValueCompact: DynamicValue;
      return getAsyncRuntime().wrap(function (iteratorStateSenary?: DynamicValue) {
        for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
          case 0:
            if (void 0 !== resultValue && "" !== resultValue) {
              iteratorStateSenary.next = 5;
              break;
            }
            return componentInstanceNonary.retention.archivePath = "", iteratorStateSenary.next = 4, componentInstanceNonary.loadArchiveDirs("");
          case 4:
          case 10:
            return iteratorStateSenary.abrupt("return");
          case 5:
            if ("__parent__" !== resultValue) {
              iteratorStateSenary.next = 11;
              break;
            }
            return currentValueCompact = componentInstanceNonary.archiveParent, componentInstanceNonary.retention.archivePath = "static/customReport" === currentValueCompact ? "" : currentValueCompact, iteratorStateSenary.next = 10, componentInstanceNonary.loadArchiveDirs(currentValueCompact);
          case 11:
            return componentInstanceNonary.retention.archivePath = resultValue, iteratorStateSenary.next = 14, componentInstanceNonary.loadArchiveDirs(resultValue);
          case 14:
          case "end":
            return iteratorStateSenary.stop();
        }
      }, resolveValueSeptenary);
    }))();
  }
  function changeRunsPage(pagination) {
    sfcVm.runsPagination = mergeRecords(mergeRecords({}, sfcVm.runsPagination), {}, {
      current: pagination.current,
      pageSize: pagination.pageSize
    });
    sfcVm.loadRuns();
  }
  function openEvent() {
    return reportscheduleMod.openEvent.apply(sfcVm, arguments as DynamicValue);
  }
  function editEvent(timeZoneValue) {
    return reportscheduleMod.editEvent.apply(sfcVm, arguments as DynamicValue);
  }
  function parseSchedule(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
    return reportscheduleMod.parseSchedule.apply(sfcVm, arguments as DynamicValue);
  }
  function scheduleLabel(_extraArg1, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
    return reportscheduleMod.scheduleLabel.apply(sfcVm, arguments as DynamicValue);
  }
  function buildSchedule() {
    return reportscheduleMod.buildSchedule.apply(sfcVm, arguments as DynamicValue);
  }
  function saveEvent() {
    return reportscheduleMod.saveEvent.apply(sfcVm, arguments as DynamicValue);
  }
  function toggleEvent(recordItemSecondary) {
    return reportscheduleMod.toggleEvent.apply(sfcVm, arguments as DynamicValue);
  }
  function removeEvent(recordData) {
    return reportscheduleMod.removeEvent.apply(sfcVm, arguments as DynamicValue);
  }
  function retry(recordItem) {
    return reportruntimeserviceMod.retry.apply(sfcVm, arguments as DynamicValue);
  }
  function download(recordInfo) {
    return reportruntimeserviceMod.download.apply(sfcVm, arguments as DynamicValue);
  }
  function execute() {
    return reportruntimeserviceMod.execute.apply(sfcVm, arguments as DynamicValue);
  }
  function saveRetention() {
    return reportruntimeserviceMod.saveRetention.apply(sfcVm, arguments as DynamicValue);
  }
  function runColor(cellValue) {
    return "success" === cellValue ? "green" : "running" === cellValue ? "blue" : "red";
  }
  function runText(rowValue) {
    return "success" === rowValue ? sfcVm.$t("customReport.runtimeRunStatusSuccess") : "running" === rowValue ? sfcVm.$t("customReport.runtimeRunStatusRunning") : sfcVm.$t("customReport.runtimeRunStatusFailed");
  }
  function friendlyError(messageValue, payloadValue) {
    var selectedValueSenary = messageValue && messageValue.message || messageValue || "";
    if (/published version/i.test(selectedValueSenary)) return sfcVm.$t("customReport.runtimeRunNotPublished");
    var matchValue = selectedValueSenary.match(/more than the configured (\d+) detail rows/i);
    return matchValue ? sfcVm.$t("customReport.runtimeRunLimitExceeded", {
      limit: matchValue[1]
    }) : selectedValueSenary || payloadValue;
  }
  function openJsonHelp(fieldValueSecondary) {
    sfcVm.jsonHelpTarget = fieldValueSecondary;
    sfcVm.jsonHelpVisible = true;
  }
  function parameterTypeText(fieldValueTertiary) {
    var normalizedTextSecondary = String(fieldValueTertiary || "text").toLowerCase();
    return ({
      text: sfcVm.$t("customReport.parameterTypeText"),
      number: sfcVm.$t("customReport.parameterTypeNumber"),
      boolean: sfcVm.$t("customReport.parameterTypeBoolean"),
      date: sfcVm.$t("customReport.parameterTypeDate"),
      datetime: sfcVm.$t("customReport.parameterTypeDatetime"),
      select: sfcVm.$t("customReport.parameterTypeSelect"),
      multiselect: sfcVm.$t("customReport.parameterTypeMultiselect")
    } as Record<string, DynamicValue>)[normalizedTextSecondary] || sfcVm.$t("customReport.parameterTypeText");
  }
  function parameterOptionsText(optionsValue) {
    return optionsValue.options.map(function (entryItemDenary?: DynamicValue) {
      return entryItemDenary && "object" === typeOfValue(entryItemDenary) ? String(void 0 !== entryItemDenary.label ? entryItemDenary.label : entryItemDenary.value) : String(entryItemDenary);
    }).join("、");
  }
  function parameterDefault(defaultValueValue) {
    return void 0 !== defaultValueValue.defaultValue ? defaultValueValue.defaultValue : defaultValueValue.default;
  }
  function parameterExampleValue(recordEntry) {
    var normalizedTextTertiary = String(recordEntry.type || "text").toLowerCase(),
      selectedValueSeptenary = Array.isArray(recordEntry.options) && recordEntry.options.length ? recordEntry.options[0] && "object" === typeOfValue(recordEntry.options[0]) ? recordEntry.options[0].value : recordEntry.options[0] : void 0,
      parameterDefaultValue = sfcVm.parameterDefault(recordEntry);
    return "number" === normalizedTextTertiary ? "number" == typeof parameterDefaultValue ? parameterDefaultValue : 100 : "boolean" === normalizedTextTertiary ? "boolean" != typeof parameterDefaultValue || parameterDefaultValue : "date" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23" : "datetime" === normalizedTextTertiary ? "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : "2026-10-23 08:00:00" : "multiselect" === normalizedTextTertiary ? [void 0 !== selectedValueSeptenary ? selectedValueSeptenary : sfcVm.$t("customReport.parameterValueOptionOne")] : "select" === normalizedTextTertiary ? void 0 !== selectedValueSeptenary ? selectedValueSeptenary : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : sfcVm.$t("customReport.parameterValueOptionOne") : "string" == typeof parameterDefaultValue && parameterDefaultValue ? parameterDefaultValue : sfcVm.$t("customReport.parameterValueExample");
  }
  const __state: Record<string, DynamicValue> = {
    get visible() {return visible.value;},
    set visible(v: DynamicValue) {visible.value = v;},
    get activeTab() {return activeTab.value;},
    set activeTab(v: DynamicValue) {activeTab.value = v;},
    get templateUuid() {return templateUuid.value;},
    set templateUuid(v: DynamicValue) {templateUuid.value = v;},
    get templateName() {return templateName.value;},
    set templateName(v: DynamicValue) {templateName.value = v;},
    get events() {return events.value;},
    set events(v: DynamicValue) {events.value = v;},
    get runs() {return runs.value;},
    set runs(v: DynamicValue) {runs.value = v;},
    get retention() {return retention.value;},
    set retention(v: DynamicValue) {retention.value = v;},
    get eventsLoading() {return eventsLoading.value;},
    set eventsLoading(v: DynamicValue) {eventsLoading.value = v;},
    get runsLoading() {return runsLoading.value;},
    set runsLoading(v: DynamicValue) {runsLoading.value = v;},
    get retentionSaving() {return retentionSaving.value;},
    set retentionSaving(v: DynamicValue) {retentionSaving.value = v;},
    get eventVisible() {return eventVisible.value;},
    set eventVisible(v: DynamicValue) {eventVisible.value = v;},
    get eventSaving() {return eventSaving.value;},
    set eventSaving(v: DynamicValue) {eventSaving.value = v;},
    get editingEvent() {return editingEvent.value;},
    set editingEvent(v: DynamicValue) {editingEvent.value = v;},
    get executing() {return executing.value;},
    set executing(v: DynamicValue) {executing.value = v;},
    get runFormat() {return runFormat.value;},
    set runFormat(v: DynamicValue) {runFormat.value = v;},
    get runParametersText() {return runParametersText.value;},
    set runParametersText(v: DynamicValue) {runParametersText.value = v;},
    get runParameterVisible() {return runParameterVisible.value;},
    set runParameterVisible(v: DynamicValue) {runParameterVisible.value = v;},
    get runParameterDefinitions() {return runParameterDefinitions.value;},
    set runParameterDefinitions(v: DynamicValue) {runParameterDefinitions.value = v;},
    get runParameterValues() {return runParameterValues.value;},
    set runParameterValues(v: DynamicValue) {runParameterValues.value = v;},
    get supportedFormats() {return supportedFormats.value;},
    set supportedFormats(v: DynamicValue) {supportedFormats.value = v;},
    get requestGeneration() {return requestGeneration.value;},
    set requestGeneration(v: DynamicValue) {requestGeneration.value = v;},
    get fillTargetPath() {return fillTargetPath.value;},
    set fillTargetPath(v: DynamicValue) {fillTargetPath.value = v;},
    get eventPeriodOffset() {return eventPeriodOffset.value;},
    set eventPeriodOffset(v: DynamicValue) {eventPeriodOffset.value = v;},
    get eventTogglingUuid() {return eventTogglingUuid.value;},
    set eventTogglingUuid(v: DynamicValue) {eventTogglingUuid.value = v;},
    get jsonHelpVisible() {return jsonHelpVisible.value;},
    set jsonHelpVisible(v: DynamicValue) {jsonHelpVisible.value = v;},
    get jsonHelpTarget() {return jsonHelpTarget.value;},
    set jsonHelpTarget(v: DynamicValue) {jsonHelpTarget.value = v;},
    get runsPagination() {return runsPagination.value;},
    set runsPagination(v: DynamicValue) {runsPagination.value = v;},
    get archiveDirs() {return archiveDirs.value;},
    set archiveDirs(v: DynamicValue) {archiveDirs.value = v;},
    get archiveParent() {return archiveParent.value;},
    set archiveParent(v: DynamicValue) {archiveParent.value = v;},
    get archiveDirsLoading() {return archiveDirsLoading.value;},
    set archiveDirsLoading(v: DynamicValue) {archiveDirsLoading.value = v;},
    get scheduleMode() {return scheduleMode.value;},
    set scheduleMode(v: DynamicValue) {scheduleMode.value = v;},
    get scheduleTime() {return scheduleTime.value;},
    set scheduleTime(v: DynamicValue) {scheduleTime.value = v;},
    get scheduleWeekdays() {return scheduleWeekdays.value;},
    set scheduleWeekdays(v: DynamicValue) {scheduleWeekdays.value = v;},
    get scheduleMonthDay() {return scheduleMonthDay.value;},
    set scheduleMonthDay(v: DynamicValue) {scheduleMonthDay.value = v;},
    get eventFormats() {return eventFormats.value;},
    set eventFormats(v: DynamicValue) {eventFormats.value = v;},
    get eventDraft() {return eventDraft.value;},
    set eventDraft(v: DynamicValue) {eventDraft.value = v;},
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
    sfcVm.requestGeneration += 1;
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
    __state,
    __refsList,
    __refs,
    __i18nProxy,
    sfcVm,
  };
}
