/* eslint-disable */
// Extracted setup logic for frontend/src/views/ops/FlowManager.vue
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import * as flowApi from "@/api/services/FlowApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as endpointI18nMessages from "@/utils/modules/EndpointI18nMessages";
import * as endpointLabels from "@/utils/modules/EndpointLabels";
import FlowFieldEditor from "@/components/flow/FlowFieldEditor.vue";
import * as flowdebugplaybackMod from "@/features/ops/flow/FlowDebugPlayback";
import * as flowdevicepointpickerMod from "@/features/ops/flow/FlowDevicePointPicker";
import * as flowgraphMod from "@/features/ops/flow/FlowGraph";
import * as flowdslMod from "@/features/ops/flow/FlowDsl";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
import { getLocale as __getLocale } from "@/locales";

export 
type Value = ReturnType<typeof JSON.parse>;

export function openDebug(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceContextual = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueSeptenary() {
      return getTaskRuntime().wrap(function (iteratorStateQuaternary?: Value) {
        for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
          case 0:
            return componentInstanceContextual.debugVisible = true, componentInstanceContextual.debugTrace = "debug-".concat(Date.now()), componentInstanceContextual.debugStatus = "", componentInstanceContextual.debugEvents = [], componentInstanceContextual.debugResponse = null, componentInstanceContextual.clearDebugPlayback(), iteratorStateQuaternary.next = 8, componentInstanceContextual.refreshDebugInputs();
          case 8:
            componentInstanceContextual.debugVisible && componentInstanceContextual.startDebugRealtimeListener();
          case 9:
          case "end":
            return iteratorStateQuaternary.stop();
        }
      }, resolveValueSeptenary);
    }))();
  
}

export function closeDebug(this: Value) {
  const __viewContext: Value = this;
    __viewContext.debugging || (__viewContext.debugVisible = false, __viewContext.stopDebugRealtimeListener());
  
}

export function startDebugRealtimeListener(this: Value) {
  const __viewContext: Value = this;
    __viewContext.$EventBus && (__viewContext.$EventBus.$off("readDataPush", __viewContext.handleDebugRealtimePush), __viewContext.$EventBus.$off("RealAlarm", __viewContext.handleDebugRealtimeAlarm), __viewContext.$EventBus.$on("readDataPush", __viewContext.handleDebugRealtimePush), __viewContext.$EventBus.$on("RealAlarm", __viewContext.handleDebugRealtimeAlarm));
  
}

export function stopDebugRealtimeListener(this: Value) {
  const __viewContext: Value = this;
    __viewContext.$EventBus && (__viewContext.$EventBus.$off("readDataPush", __viewContext.handleDebugRealtimePush), __viewContext.$EventBus.$off("RealAlarm", __viewContext.handleDebugRealtimeAlarm));
  
}

export function handleDebugRealtimePush(this: Value, deviceUuidValue: Value) {
  const __viewContext: Value = this;
    var componentInstanceCurrent = __viewContext,
      selectedValueKeyed = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
      selectedValueLinked = deviceUuidValue && (deviceUuidValue.Data || deviceUuidValue.data);
    if (selectedValueKeyed && Array.isArray(selectedValueLinked) && __viewContext.debugInputs.length) {
      var formatDateTimeValue = __viewContext.formatDateTime(new Date());
      __viewContext.debugInputs = __viewContext.debugInputs.map(function (entryItemCurrent?: Value) {
        if (entryItemCurrent.deviceUuid !== selectedValueKeyed) return entryItemCurrent;
        var findValue = selectedValueLinked.find(function (entryItemDerived?: Value) {
          return (entryItemDerived && (entryItemDerived.ModelDataUuid || entryItemDerived.modelDataUuid || entryItemDerived.Uuid || entryItemDerived.uuid)) === entryItemCurrent.dataUuid || entryItemDerived && (entryItemDerived.Uuid === entryItemCurrent.dataUuid || entryItemDerived.uuid === entryItemCurrent.dataUuid);
        });
        if (!findValue) return entryItemCurrent;
        var selectedValueLocal = Object.prototype.hasOwnProperty.call(findValue, "Value") ? findValue.Value : findValue.value;
        return mergeRecords(mergeRecords({}, entryItemCurrent), {}, {
          value: componentInstanceCurrent.normalizeRealtimeValue(selectedValueLocal),
          rawValue: selectedValueLocal,
          updatedAt: formatDateTimeValue,
          available: true,
          error: ""
        });
      });
    }
  
}

export function handleDebugRealtimeAlarm(this: Value, deviceUuidValueSecondary: Value) {
  const __viewContext: Value = this;
    var componentInstanceDerived = __viewContext,
      selectedValueMapped = deviceUuidValueSecondary && (deviceUuidValueSecondary.DeviceUuid || deviceUuidValueSecondary.deviceUuid),
      selectedValueMerged = deviceUuidValueSecondary && (deviceUuidValueSecondary.ModelDataUuid || deviceUuidValueSecondary.modelDataUuid || deviceUuidValueSecondary.DataUuid || deviceUuidValueSecondary.dataUuid);
    selectedValueMapped && selectedValueMerged && __viewContext.debugInputs.length && (__viewContext.debugInputs = __viewContext.debugInputs.map(function (entryItemDetailed?: Value) {
      if ("alarm" !== entryItemDetailed.sourceType || entryItemDetailed.deviceUuid !== selectedValueMapped || entryItemDetailed.dataUuid !== selectedValueMerged) return entryItemDetailed;
      var alarmDebugPayloadValue = componentInstanceDerived.alarmDebugPayload(deviceUuidValueSecondary, entryItemDetailed);
      return mergeRecords(mergeRecords({}, entryItemDetailed), {}, {
        deviceName: alarmDebugPayloadValue.deviceName || entryItemDetailed.deviceName,
        dataName: alarmDebugPayloadValue.dataName || entryItemDetailed.dataName,
        value: componentInstanceDerived.normalizeRealtimeValue(alarmDebugPayloadValue.realValue),
        rawValue: alarmDebugPayloadValue.realValue,
        updatedAt: alarmDebugPayloadValue.happenTime || componentInstanceDerived.formatDateTime(new Date()),
        available: true,
        eventPayload: alarmDebugPayloadValue,
        error: ""
      });
    }));
  
}

export function alarmDebugPayload(this: Value, fieldValueBackup: Value, dataUuidValue: Value, fieldValueCached: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var handleAction = function (fieldValueCandidate?: Value, fieldValueCaptured?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        var selectedValueNested = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return fieldValueBackup && Object.prototype.hasOwnProperty.call(fieldValueBackup, fieldValueCandidate) ? fieldValueBackup[fieldValueCandidate] : fieldValueBackup && Object.prototype.hasOwnProperty.call(fieldValueBackup, fieldValueCaptured) ? fieldValueBackup[fieldValueCaptured] : selectedValueNested;
      },
      computedValueSecondary = handleAction("ModelDataUuid", "modelDataUuid", handleAction("DataUuid", "dataUuid", dataUuidValue.dataUuid)),
      computedValueTertiary = handleAction("RealValue", "realValue", null == fieldValueCached ? "" : fieldValueCached);
    return {
      deviceUuid: handleAction("DeviceUuid", "deviceUuid", dataUuidValue.deviceUuid),
      deviceName: handleAction("DeviceName", "deviceName", dataUuidValue.deviceName || ""),
      dataUuid: computedValueSecondary,
      dataName: handleAction("DataName", "dataName", dataUuidValue.dataName || ""),
      value: String(handleAction("Value", "value", "1")),
      alarmId: handleAction("ID", "id", handleAction("AlarmID", "alarmId", 0)),
      alarmLevel: handleAction("AlarmLevel", "alarmLevel", 0),
      alarmMessage: handleAction("AlarmMessage", "alarmMessage", ""),
      alarmClearMessage: handleAction("AlarmClearMessage", "alarmClearMessage", ""),
      realValue: null == computedValueTertiary ? "" : String(computedValueTertiary),
      happenTime: handleAction("HappenTime", "happenTime", "")
    };
  
}

export function debugInputBindings(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceDetailed = __viewContext;
    if (!__viewContext.graph) return [];
    var itemListQuaternary: Value[] = [];
    return __viewContext.graph.getNodes().forEach(function (entryItemEffective?: Value) {
      var selectedValueNormalized = entryItemEffective.getData() || {},
        selectedValueOrdered = selectedValueNormalized.configuration || {},
        selectedValueOutgoing = Array.isArray(selectedValueOrdered.dataUuids) ? selectedValueOrdered.dataUuids : selectedValueOrdered.dataUuid ? [selectedValueOrdered.dataUuid] : [],
        selectedValuePending = selectedValueNormalized.additionalInfo || {},
        selectedValuePreferred = selectedValuePending.deviceDataBinding || selectedValuePending.deviceOutputBinding || {};
      if (["ism/historyData", "ism/historyAlarm", "ism/historyStats"].includes(selectedValueNormalized.type)) {
        if ((componentInstanceDetailed.graph.getIncomingEdges(entryItemEffective) || []).length || !selectedValueOrdered.deviceUuid || !selectedValueOutgoing.filter(Boolean).length) return;
        itemListQuaternary.push({
          key: "".concat(entryItemEffective.id, ":").concat(selectedValueOrdered.deviceUuid, ":query"),
          nodeId: entryItemEffective.id,
          sourceType: "ism/historyAlarm" === selectedValueNormalized.type ? "historyAlarm" : "ism/historyStats" === selectedValueNormalized.type ? "historyStats" : "historyData",
          deviceUuid: selectedValueOrdered.deviceUuid,
          deviceName: selectedValuePreferred.deviceName || "",
          dataUuid: selectedValueOutgoing.filter(Boolean)[0],
          dataUuids: selectedValueOutgoing.filter(Boolean),
          dataName: (selectedValuePreferred.dataPoints || []).map(function (entryItemExpanded?: Value) {
            return entryItemExpanded && entryItemExpanded.dataName;
          }).filter(Boolean).join("、"),
          unit: "",
          queryConfiguration: mergeRecords({}, selectedValueOrdered)
        });
      } else "ism/deviceStatusInput" === selectedValueNormalized.type && selectedValueOrdered.deviceUuid ? itemListQuaternary.push({
        key: "".concat(entryItemEffective.id, ":").concat(selectedValueOrdered.deviceUuid, ":status"),
        nodeId: entryItemEffective.id,
        sourceType: "status",
        deviceUuid: selectedValueOrdered.deviceUuid,
        deviceName: selectedValuePreferred.deviceName || "",
        dataUuid: "device-status",
        dataName: componentInstanceDetailed.$t("FlowManager.deviceStatusSource"),
        unit: ""
      }) : ["ism/deviceInput", "ism/realtimeAlarm", "ism/staleDetector"].includes(selectedValueNormalized.type) && selectedValueOutgoing.filter(Boolean).forEach(function (entryItemExtended?: Value) {
        var selectedValuePrepared = (selectedValuePreferred.dataPoints || []).find(function (entryItemFallback?: Value) {
          return entryItemFallback && entryItemFallback.dataUuid === entryItemExtended;
        }) || {};
        itemListQuaternary.push({
          key: "".concat(entryItemEffective.id, ":").concat(selectedValueOrdered.deviceUuid, ":").concat(entryItemExtended),
          nodeId: entryItemEffective.id,
          sourceType: "ism/realtimeAlarm" === selectedValueNormalized.type ? "alarm" : "ism/staleDetector" === selectedValueNormalized.type ? "stale" : "device",
          deviceUuid: selectedValueOrdered.deviceUuid,
          deviceName: selectedValuePreferred.deviceName || "",
          dataUuid: entryItemExtended,
          dataName: selectedValuePrepared.dataName || (selectedValueOutgoing.length === 1 ? selectedValuePreferred.dataName : "") || "",
          unit: selectedValuePrepared.unit || (selectedValueOutgoing.length === 1 ? selectedValuePreferred.unit : "") || ""
        });
      });
    }), itemListQuaternary.filter(function (entryItemFiltered?: Value) {
      return entryItemFiltered.deviceUuid && entryItemFiltered.dataUuid;
    });
  
}

export function refreshDebugInputs(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var componentInstanceEffective = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueOctonary(_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
      var currentValueQuinary: Value, currentValueSenary: Value, currentValueSeptenary: Value, currentValueOctonary: Value, currentValueNonary: Value, currentValueDenary: Value, currentValueAuxiliary: Value, currentValueAlternate: Value, currentValueBackup: Value, currentValueCached: Value, currentValueCandidate: Value, currentValueCaptured: Value, currentValueCombined: Value;
      return getTaskRuntime().wrap(function (iteratorStateQuinary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
          case 0:
            if (!componentInstanceEffective.debugInputLoading) {
              iteratorStateQuinary.next = 2;
              break;
            }
            return iteratorStateQuinary.abrupt("return");
          case 2:
            if ((currentValueQuinary = componentInstanceEffective.debugInputBindings()).length) {
              iteratorStateQuinary.next = 7;
              break;
            }
            return componentInstanceEffective.debugInputs = [], componentInstanceEffective.debugInputKey = "", iteratorStateQuinary.abrupt("return");
          case 7:
            if (currentValueSenary = componentInstanceEffective.debugInputKey, componentInstanceEffective.debugInputLoading = true, iteratorStateQuinary.prev = 9, componentInstanceEffective.outputDeviceTree.length) {
              iteratorStateQuinary.next = 13;
              break;
            }
            return iteratorStateQuinary.next = 13, componentInstanceEffective.loadOutputDeviceTree();
          case 13:
            return currentValueSeptenary = {}, currentValueOctonary = currentValueQuinary.filter(function (entryItemGrouped?: Value) {
              return ["device", "alarm"].includes(entryItemGrouped.sourceType);
            }), iteratorStateQuinary.next = 17, Promise.all(toArray(new Set(currentValueOctonary.map(function (entryItemHandled?: Value) {
              return entryItemHandled.deviceUuid;
            }))).map(function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
              var resolvedValue = runTask(getTaskRuntime().mark(function resolveValueNonary(fieldValueCombined?: Value) {
                var currentValueCompact: Value, currentValueComputed: Value, currentValueContextual: Value, currentValueCurrent: Value, currentValueDerived: Value;
                return getTaskRuntime().wrap(function (iteratorStateSenary?: Value) {
                  for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
                    case 0:
                      return currentValueCompact = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, fieldValueCombined), currentValueComputed = currentValueCompact && currentValueCompact.value || {}, iteratorStateSenary.prev = 2, iteratorStateSenary.next = 5, monitorApi.fetchMonitorRealData({
                        uuid: fieldValueCombined,
                        IsRemoveGW: Boolean(currentValueComputed.IsRemoteGw),
                        ProjectUuid: currentValueComputed.ProjectUUID || ""
                      });
                    case 5:
                      currentValueContextual = iteratorStateSenary.sent;
                      currentValueCurrent = currentValueContextual.data && currentValueContextual.data.code === 0;
                      currentValueSeptenary[fieldValueCombined] = {
                        device: currentValueCompact,
                        data: currentValueCurrent && currentValueContextual.data.realData || [],
                        error: currentValueCurrent ? "" : currentValueContextual.data && currentValueContextual.data.msg || componentInstanceEffective.$t("FlowManager.realtimeReadFailed")
                      };
                      iteratorStateSenary.next = 14;
                      break;
                    case 10:
                      iteratorStateSenary.prev = 10;
                      iteratorStateSenary.t0 = iteratorStateSenary.catch(2);
                      currentValueDerived = iteratorStateSenary.t0.response && iteratorStateSenary.t0.response.data;
                      currentValueSeptenary[fieldValueCombined] = {
                        device: currentValueCompact,
                        data: [],
                        error: currentValueDerived && currentValueDerived.msg || iteratorStateSenary.t0.message || componentInstanceEffective.$t("FlowManager.realtimeReadFailed")
                      };
                    case 14:
                    case "end":
                      return iteratorStateSenary.stop();
                  }
                }, resolveValueNonary, null, [[2, 10]]);
              }));
              return function (fieldValueCompact?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
                return resolvedValue.apply(__viewContext, arguments as Value);
              };
            }()));
          case 17:
            if (currentValueNonary = currentValueQuinary.filter(function (entryItemIncoming?: Value) {
              return "alarm" === entryItemIncoming.sourceType;
            }), currentValueDenary = [], currentValueAuxiliary = "", !currentValueNonary.length) {
              iteratorStateQuinary.next = 32;
              break;
            }
            return iteratorStateQuinary.prev = 21, iteratorStateQuinary.next = 24, alarmApi.getCurrentAlarmList({
              deviceList: toArray(new Set(currentValueNonary.map(function (entryItemIndexed?: Value) {
                return entryItemIndexed.deviceUuid;
              }))),
              dataList: toArray(new Set(currentValueNonary.map(function (entryItemJoined?: Value) {
                return entryItemJoined.dataUuid;
              })))
            });
          case 24:
            (currentValueAlternate = iteratorStateQuinary.sent).data && currentValueAlternate.data.code === 0 ? currentValueDenary = currentValueAlternate.data.list || [] : currentValueAuxiliary = currentValueAlternate.data && currentValueAlternate.data.msg || componentInstanceEffective.$t("FlowManager.alarmReadFailed");
            iteratorStateQuinary.next = 32;
            break;
          case 28:
            iteratorStateQuinary.prev = 28;
            iteratorStateQuinary.t0 = iteratorStateQuinary.catch(21);
            currentValueBackup = iteratorStateQuinary.t0.response && iteratorStateQuinary.t0.response.data;
            currentValueAuxiliary = currentValueBackup && currentValueBackup.msg || iteratorStateQuinary.t0.message || componentInstanceEffective.$t("FlowManager.alarmReadFailed");
          case 32:
            componentInstanceEffective.debugInputs = currentValueQuinary.map(function (entryItemKeyed?: Value) {
              if (["historyData", "historyAlarm", "historyStats"].includes(entryItemKeyed.sourceType)) {
                var findOutputDeviceValue = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, entryItemKeyed.deviceUuid);
                return mergeRecords(mergeRecords({}, entryItemKeyed), {}, {
                  deviceName: entryItemKeyed.deviceName || findOutputDeviceValue && findOutputDeviceValue.text || entryItemKeyed.deviceUuid,
                  dataName: entryItemKeyed.dataName || componentInstanceEffective.$t("FlowManager.selectedDataPoints", {
                    count: entryItemKeyed.dataUuids.length
                  }),
                  value: componentInstanceEffective.$t("FlowManager.queryOnExecution"),
                  rawValue: null,
                  updatedAt: componentInstanceEffective.$t("FlowManager.queryUsesCurrentTime"),
                  available: true,
                  eventPayload: {},
                  error: ""
                });
              }
              if (["status", "stale"].includes(entryItemKeyed.sourceType)) {
                var findOutputDeviceValueSecondary = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, entryItemKeyed.deviceUuid),
                  selectedValuePrimary = entryItemKeyed.deviceName || findOutputDeviceValueSecondary && findOutputDeviceValueSecondary.text || entryItemKeyed.deviceUuid,
                  selectedValueQueued = "status" === entryItemKeyed.sourceType ? {
                    deviceUuid: entryItemKeyed.deviceUuid,
                    deviceName: selectedValuePrimary,
                    status: "online",
                    statusCode: 1
                  } : {
                    deviceUuid: entryItemKeyed.deviceUuid,
                    deviceName: selectedValuePrimary,
                    dataUuid: entryItemKeyed.dataUuid,
                    dataName: entryItemKeyed.dataName,
                    status: "stale"
                  };
                return mergeRecords(mergeRecords({}, entryItemKeyed), {}, {
                  deviceName: selectedValuePrimary,
                  value: "status" === entryItemKeyed.sourceType ? "online" : "stale",
                  rawValue: null,
                  updatedAt: componentInstanceEffective.$t("FlowManager.queryUsesCurrentTime"),
                  available: true,
                  eventPayload: selectedValueQueued,
                  error: ""
                });
              }
              var selectedValueReceived = currentValueSeptenary[entryItemKeyed.deviceUuid] || {
                  data: []
                },
                selectedValueResolved = selectedValueReceived.data.find(function (entryItemLinked?: Value) {
                  return entryItemLinked.mduid === entryItemKeyed.dataUuid || entryItemLinked.uuid === entryItemKeyed.dataUuid || entryItemLinked.ModelDataUuid === entryItemKeyed.dataUuid;
                }) || null,
                selectedValueSelected = selectedValueResolved && Object.prototype.hasOwnProperty.call(selectedValueResolved, "value") ? selectedValueResolved.value : selectedValueResolved && selectedValueResolved.Value,
                selectedValueShared = "alarm" === entryItemKeyed.sourceType && currentValueDenary.find(function (entryItemLocal?: Value) {
                  var selectedValueTarget = entryItemLocal.DeviceUuid || entryItemLocal.deviceUuid,
                    selectedValueTemporary = entryItemLocal.ModelDataUuid || entryItemLocal.modelDataUuid || entryItemLocal.DataUuid || entryItemLocal.dataUuid;
                  return selectedValueTarget === entryItemKeyed.deviceUuid && selectedValueTemporary === entryItemKeyed.dataUuid;
                }) || null,
                selectedValueSource = selectedValueShared ? componentInstanceEffective.alarmDebugPayload(selectedValueShared, entryItemKeyed, selectedValueSelected) : null,
                selectedValueStaged = "alarm" === entryItemKeyed.sourceType ? Boolean(selectedValueShared) : Boolean(selectedValueResolved);
              return mergeRecords(mergeRecords({}, entryItemKeyed), {}, {
                deviceName: entryItemKeyed.deviceName || selectedValueReceived.device && selectedValueReceived.device.text || entryItemKeyed.deviceUuid,
                dataName: selectedValueResolved && (selectedValueResolved.name || selectedValueResolved.DataName) || entryItemKeyed.dataName || entryItemKeyed.dataUuid,
                unit: selectedValueResolved && (selectedValueResolved.unit || selectedValueResolved.Unit) || entryItemKeyed.unit || "",
                value: selectedValueResolved ? componentInstanceEffective.normalizeRealtimeValue(selectedValueSelected) : selectedValueSource ? componentInstanceEffective.normalizeRealtimeValue(selectedValueSource.realValue) : null,
                rawValue: selectedValueResolved ? selectedValueSelected : null,
                updatedAt: selectedValueSource ? selectedValueSource.happenTime : selectedValueResolved && (selectedValueResolved.UpdatedAt || selectedValueResolved.updatedAt || selectedValueResolved.UpdateTime) || "",
                available: selectedValueStaged,
                eventPayload: selectedValueSource,
                error: "alarm" === entryItemKeyed.sourceType ? currentValueAuxiliary || (selectedValueShared ? "" : componentInstanceEffective.$t("FlowManager.noActiveAlarm")) : selectedValueReceived.error || ""
              });
            });
            currentValueCached = componentInstanceEffective.debugInputs.find(function (entryItemMapped?: Value) {
              return entryItemMapped.key === currentValueSenary && entryItemMapped.available;
            });
            currentValueCandidate = componentInstanceEffective.debugInputs.find(function (entryItemMerged?: Value) {
              return entryItemMerged.available;
            });
            componentInstanceEffective.debugInputKey = (currentValueCached || currentValueCandidate || componentInstanceEffective.debugInputs[0] || {}).key || "";
            iteratorStateQuinary.next = 44;
            break;
          case 38:
            iteratorStateQuinary.prev = 38;
            iteratorStateQuinary.t1 = iteratorStateQuinary.catch(9);
            currentValueCaptured = iteratorStateQuinary.t1.response && iteratorStateQuinary.t1.response.data;
            currentValueCombined = currentValueCaptured && currentValueCaptured.msg || iteratorStateQuinary.t1.message || componentInstanceEffective.$t("FlowManager.realtimeReadFailed");
            componentInstanceEffective.debugInputs = currentValueQuinary.map(function (entryItemNested?: Value) {
              return mergeRecords(mergeRecords({}, entryItemNested), {}, {
                value: null,
                rawValue: null,
                updatedAt: "",
                available: false,
                error: currentValueCombined
              });
            });
            componentInstanceEffective.debugInputKey = (componentInstanceEffective.debugInputs[0] || {}).key || "";
          case 44:
            return iteratorStateQuinary.prev = 44, componentInstanceEffective.debugInputLoading = false, iteratorStateQuinary.finish(44);
          case 47:
          case "end":
            return iteratorStateQuinary.stop();
        }
      }, resolveValueOctonary, null, [[9, 38, 44, 47], [21, 28]]);
    }))();
  
}

export function normalizeRealtimeValue(this: Value, trimValue: Value) {
  const __viewContext: Value = this;
    if ("string" != typeof trimValue) return trimValue;
    var normalizedTextTertiary = trimValue.trim();
    return "true" === normalizedTextTertiary || "false" !== normalizedTextTertiary && (/^-?\d+$/.test(normalizedTextTertiary) ? Number.parseInt(normalizedTextTertiary, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(normalizedTextTertiary) ? Number.parseFloat(normalizedTextTertiary) : trimValue);
  
}

export function debugInputLabel(this: Value, deviceNameValue: Value) {
  const __viewContext: Value = this;
    var derivedListSecondary = "".concat(deviceNameValue.deviceName || deviceNameValue.deviceUuid, " / ").concat(deviceNameValue.dataName || deviceNameValue.dataUuid),
      selectedValueUpdated = ({
        alarm: "realtimeAlarmSource",
        historyData: "historyDataSource",
        historyAlarm: "historyAlarmSource",
        historyStats: "historyStatsSource",
        status: "deviceStatusSource",
        stale: "staleSource"
      } as Record<string, Value>)[deviceNameValue.sourceType] || "deviceDataSource",
      $tValue = __viewContext.$t("FlowManager.".concat(selectedValueUpdated));
    return deviceNameValue.available ? "[".concat($tValue, "] ").concat(derivedListSecondary, " = ").concat(__viewContext.displayRealtimeValue(deviceNameValue)).concat(deviceNameValue.unit ? " ".concat(deviceNameValue.unit) : "") : "[".concat($tValue, "] ").concat(derivedListSecondary, " (").concat(deviceNameValue.error || __viewContext.$t("FlowManager.realtimeUnavailable"), ")");
  
}

export function displayRealtimeValue(this: Value, selectedRecord: Value) {
  const __viewContext: Value = this;
    return selectedRecord && selectedRecord.available ? null === selectedRecord.value ? "null" : "object" === typeOfValue(selectedRecord.value) ? __viewContext.formatDebugValue(selectedRecord.value) : String(selectedRecord.value) : "-";
  
}

export function debugInputValueLabel(this: Value, sourceTypeValue: Value) {
  const __viewContext: Value = this;
    return __viewContext.$t(["historyData", "historyAlarm", "historyStats"].includes(sourceTypeValue && sourceTypeValue.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
  
}

export function realtimeDebugRequest(this: Value, _extraArg1: Value, _extraArg2: Value, _extraArg3: Value, _extraArg4: Value, _extraArg5: Value, _extraArg6: Value, _extraArg7: Value, _extraArg8: Value) {
  const __viewContext: Value = this;
    var currentValueDetailed = arguments,
      componentInstanceExpanded = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDenary() {
      var currentValueEffective: Value, currentValueExpanded: Value, currentValueExtended: Value, currentValueFallback: Value, currentValueFiltered: Value, currentValueGrouped: Value;
      return getTaskRuntime().wrap(function (iteratorStateSeptenary?: Value) {
        for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
          case 0:
            return currentValueEffective = currentValueDetailed.length > 0 && void 0 !== currentValueDetailed[0] ? currentValueDetailed[0] : "debug", iteratorStateSeptenary.next = 3, componentInstanceExpanded.refreshDebugInputs();
          case 3:
            if (currentValueExpanded = componentInstanceExpanded.debugSelectedInput) {
              iteratorStateSeptenary.next = 7;
              break;
            }
            return __message.warning(componentInstanceExpanded.$t("FlowManager.noConfiguredRealtimeInput")), iteratorStateSeptenary.abrupt("return", null);
          case 7:
            if (currentValueExpanded.available) {
              iteratorStateSeptenary.next = 10;
              break;
            }
            return __message.error(currentValueExpanded.error || componentInstanceExpanded.$t("FlowManager.realtimeUnavailable")), iteratorStateSeptenary.abrupt("return", null);
          case 10:
            return currentValueExtended = "".concat(currentValueEffective, "-").concat(currentValueExpanded.dataUuid, "-").concat(Date.now()), componentInstanceExpanded.debugTrace = currentValueExtended, currentValueFallback = ["historyData", "historyAlarm", "historyStats"].includes(currentValueExpanded.sourceType), currentValueFiltered = ["status", "stale"].includes(currentValueExpanded.sourceType), currentValueGrouped = {
              msgType: "alarm" === currentValueExpanded.sourceType ? "ISM_REALTIME_ALARM" : currentValueFallback ? "ISM_CONFIGURED_QUERY" : "status" === currentValueExpanded.sourceType ? "ISM_DEVICE_STATUS" : "stale" === currentValueExpanded.sourceType ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
              traceId: currentValueExtended,
              deviceUuid: currentValueExpanded.deviceUuid,
              deviceName: currentValueExpanded.deviceName || "",
              dataUuid: currentValueExpanded.dataUuid,
              dataName: currentValueExpanded.dataName || "",
              value: currentValueExpanded.value
            }, ("alarm" === currentValueExpanded.sourceType || currentValueFallback || currentValueFiltered) && (currentValueGrouped.payload = currentValueExpanded.eventPayload), currentValueGrouped.startNodeId = currentValueExpanded.nodeId, iteratorStateSeptenary.abrupt("return", currentValueGrouped);
          case 18:
          case "end":
            return iteratorStateSeptenary.stop();
        }
      }, resolveValueDenary);
    }))();
  
}

export function aggregateDebugRequests(this: Value, traceIdValue: Value) {
  const __viewContext: Value = this;
    var selectedValueValidated = __viewContext.graph && __viewContext.graph.getNodes().some(function (entryItemNormalized?: Value) {
        return "ism/dataAggregate" === (entryItemNormalized.getData() || {}).type;
      }),
      debugSelectedInputValueTertiary = __viewContext.debugSelectedInput;
    if (!selectedValueValidated || !debugSelectedInputValueTertiary || !["device", "alarm"].includes(debugSelectedInputValueTertiary.sourceType)) return [];
    var derivedListTertiary = __viewContext.debugInputs.filter(function (entryItemOrdered?: Value) {
      return entryItemOrdered.nodeId === debugSelectedInputValueTertiary.nodeId && entryItemOrdered.sourceType === debugSelectedInputValueTertiary.sourceType && entryItemOrdered.available;
    });
    return derivedListTertiary.length < 2 ? [] : derivedListTertiary.map(function (entryItemOutgoing?: Value) {
      var msgTypeRecord: Record<string, Value> = {
        msgType: "alarm" === entryItemOutgoing.sourceType ? "ISM_REALTIME_ALARM" : "ISM_DEVICE_DATA",
        traceId: traceIdValue.traceId,
        deviceUuid: entryItemOutgoing.deviceUuid,
        deviceName: entryItemOutgoing.deviceName || "",
        dataUuid: entryItemOutgoing.dataUuid,
        dataName: entryItemOutgoing.dataName || "",
        value: entryItemOutgoing.value,
        startNodeId: entryItemOutgoing.nodeId
      };
      return "alarm" === entryItemOutgoing.sourceType && (msgTypeRecord.payload = entryItemOutgoing.eventPayload), msgTypeRecord;
    });
  
}

export function runDebug(this: Value) {
  const __viewContext: Value = this;
    var componentInstanceExtended = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueAuxiliary() {
      var currentValueHandled: Value, currentValueIncoming: Value, currentValueIndexed: Value, currentValueJoined: Value, currentValueKeyed: Value, currentValueLinked: Value, currentValueLocal: Value;
      return getTaskRuntime().wrap(function (iteratorStateOctonary?: Value) {
        for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
          case 0:
            if (componentInstanceExtended.current && !componentInstanceExtended.debugging) {
              iteratorStateOctonary.next = 2;
              break;
            }
            return iteratorStateOctonary.abrupt("return");
          case 2:
            return iteratorStateOctonary.next = 4, componentInstanceExtended.realtimeDebugRequest("debug");
          case 4:
            if (currentValueHandled = iteratorStateOctonary.sent) {
              iteratorStateOctonary.next = 7;
              break;
            }
            return iteratorStateOctonary.abrupt("return");
          case 7:
            return componentInstanceExtended.debugging = true, componentInstanceExtended.debugStatus = "", componentInstanceExtended.debugEvents = [], componentInstanceExtended.debugResponse = null, componentInstanceExtended.clearDebugPlayback(), iteratorStateOctonary.prev = 12, currentValueIncoming = componentInstanceExtended.aggregateDebugRequests(currentValueHandled), iteratorStateOctonary.next = 16, flowApi.flowTrigger(componentInstanceExtended.current.FlowUuid || "", currentValueHandled, componentInstanceExtended.buildDSL(), currentValueIncoming);
          case 16:
            currentValueIndexed = iteratorStateOctonary.sent;
            currentValueJoined = currentValueIndexed.data || {};
            currentValueKeyed = currentValueJoined.data || {};
            componentInstanceExtended.debugEvents = Array.isArray(currentValueKeyed.events) ? currentValueKeyed.events : [];
            currentValueJoined.code === 0 ? (currentValueLinked = componentInstanceExtended.debugEvents.slice().reverse().find(function (entryItemPending?: Value) {
              return "OUT" === String(entryItemPending.flowType || "").toUpperCase();
            }), componentInstanceExtended.debugStatus = "success", componentInstanceExtended.debugResponse = {
              message: currentValueJoined.msg || componentInstanceExtended.$t("FlowManager.debugSuccess"),
              output: currentValueLinked ? componentInstanceExtended.parseDebugPayload(currentValueLinked.messageData) : null,
              writes: currentValueKeyed.writes || []
            }) : (componentInstanceExtended.debugStatus = "failed", componentInstanceExtended.debugResponse = {
              code: currentValueJoined.code,
              message: currentValueJoined.msg || componentInstanceExtended.$t("FlowManager.requestFailed")
            });
            iteratorStateOctonary.next = 28;
            break;
          case 23:
            iteratorStateOctonary.prev = 23;
            iteratorStateOctonary.t0 = iteratorStateOctonary.catch(12);
            currentValueLocal = iteratorStateOctonary.t0.response && iteratorStateOctonary.t0.response.data;
            componentInstanceExtended.debugStatus = "failed";
            componentInstanceExtended.debugResponse = {
              message: currentValueLocal && currentValueLocal.msg || iteratorStateOctonary.t0.message || componentInstanceExtended.$t("FlowManager.requestFailed")
            };
          case 28:
            return iteratorStateOctonary.prev = 28, componentInstanceExtended.debugging = false, componentInstanceExtended.startDebugPlayback(), iteratorStateOctonary.finish(28);
          case 32:
          case "end":
            return iteratorStateOctonary.stop();
        }
      }, resolveValueAuxiliary, null, [[12, 23, 28, 32]]);
    }))();
  
}

export function parseDebugPayload(this: Value, fieldValueComputed: Value) {
  const __viewContext: Value = this;
    if (null == fieldValueComputed || "" === fieldValueComputed) return null == fieldValueComputed ? null : fieldValueComputed;
    if ("string" != typeof fieldValueComputed) return fieldValueComputed;
    try {
      return JSON.parse(fieldValueComputed);
    } catch (currentValueMapped: Value) {
      return fieldValueComputed;
    }
  
}

export function formatDebugPayload(this: Value, fieldValueContextual: Value) {
  const __viewContext: Value = this;
    return null == fieldValueContextual || "" === fieldValueContextual ? __viewContext.$t("FlowManager.noData") : __viewContext.formatDebugValue(__viewContext.parseDebugPayload(fieldValueContextual));
  
}

export function formatDebugValue(this: Value, fieldValueCurrent: Value) {
  const __viewContext: Value = this;
    try {
      return JSON.stringify(fieldValueCurrent, null, 2);
    } catch (currentValueMerged: Value) {
      return String(null == fieldValueCurrent ? "" : fieldValueCurrent);
    }
  
}

export function debugNodeData(this: Value, fieldValueDerived: Value) {
  const __viewContext: Value = this;
    var selectedValueWorking = __viewContext.graph && __viewContext.graph.getCellById(fieldValueDerived);
    return selectedValueWorking && selectedValueWorking.isNode && selectedValueWorking.isNode() && selectedValueWorking.getData() || {};
  
}

export function debugNodeName(this: Value, fieldValueDetailed: Value) {
  const __viewContext: Value = this;
    return __viewContext.debugNodeData(fieldValueDetailed).name || fieldValueDetailed || __viewContext.$t("FlowManager.unknownNode");
  
}

export function debugNodeType(this: Value, fieldValueEffective: Value) {
  const __viewContext: Value = this;
    return __viewContext.debugNodeData(fieldValueEffective).type || "";
  
}

export function debugDuration(this: Value, inputValue: Value) {
  const __viewContext: Value = this;
    return inputValue.input && inputValue.output && inputValue.input.timestamp && inputValue.output.timestamp ? Math.max(0, inputValue.output.timestamp - inputValue.input.timestamp) : null;
  
}

export function debugTraceIcon(this: Value, errorValue: Value) {
  const __viewContext: Value = this;
    return errorValue.error ? "close-circle" : errorValue.output ? "check-circle" : "loading";
  
}

export function debugTraceClass(this: Value, errorValueSecondary: Value) {
  const __viewContext: Value = this;
    return errorValueSecondary.error ? "debug-trace-error" : errorValueSecondary.output ? "debug-trace-success" : "debug-trace-running";
  
}

export function debugRelationColor(this: Value, fieldValueExpanded: Value, fieldValueExtended: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.debugRelationColor.apply(__viewContext, arguments as Value);
  
}

export function buildDebugPlaybackSteps(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.buildDebugPlaybackSteps.apply(__viewContext, arguments as Value);
  
}

export function debugPlaybackColor(this: Value, errorValueTertiary: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.debugPlaybackColor.apply(__viewContext, arguments as Value);
  
}

export function debugCellView(this: Value, fieldValueFallback: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.debugCellView.apply(__viewContext, arguments as Value);
  
}

export function clearDebugPlaybackClasses(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.clearDebugPlaybackClasses.apply(__viewContext, arguments as Value);
  
}

export function resetDebugPlaybackVisuals(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.resetDebugPlaybackVisuals.apply(__viewContext, arguments as Value);
  
}

export function stopDebugPlaybackTimer(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.stopDebugPlaybackTimer.apply(__viewContext, arguments as Value);
  
}

export function startDebugPlayback(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.startDebugPlayback.apply(__viewContext, arguments as Value);
  
}

export function playNextDebugStep(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.playNextDebugStep.apply(__viewContext, arguments as Value);
  
}

export function applyDebugPlaybackStep(this: Value, recordItemTertiary: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.applyDebugPlaybackStep.apply(__viewContext, arguments as Value);
  
}

export function settleDebugPlaybackStep(this: Value, nodeIdValue: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.settleDebugPlaybackStep.apply(__viewContext, arguments as Value);
  
}

export function setDebugPlaybackPaused(this: Value, fieldValueFiltered: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.setDebugPlaybackPaused.apply(__viewContext, arguments as Value);
  
}

export function toggleDebugPlayback(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.toggleDebugPlayback.apply(__viewContext, arguments as Value);
  
}

export function replayDebugPlayback(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.replayDebugPlayback.apply(__viewContext, arguments as Value);
  
}

export function clearDebugPlayback(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.clearDebugPlayback.apply(__viewContext, arguments as Value);
  
}
