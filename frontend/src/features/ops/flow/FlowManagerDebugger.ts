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
      return getTaskRuntime().wrap(function (loopCursorQuaternary?: Value) {
        for (;;) switch (loopCursorQuaternary.prev = loopCursorQuaternary.next) {
          case 0:
            return componentInstanceContextual.debugVisible = true, componentInstanceContextual.debugTrace = "debug-".concat(Date.now()), componentInstanceContextual.debugStatus = "", componentInstanceContextual.debugEvents = [], componentInstanceContextual.debugResponse = null, componentInstanceContextual.clearDebugPlayback(), loopCursorQuaternary.next = 8, componentInstanceContextual.refreshDebugInputs();
          case 8:
            componentInstanceContextual.debugVisible && componentInstanceContextual.startDebugRealtimeListener();
          case 9:
          case "end":
            return loopCursorQuaternary.stop();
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
      var currentFieldValueQuinary: Value, currentFieldValueSenary: Value, currentFieldValueSeptenary: Value, currentFieldValueOctonary: Value, currentFieldValueNonary: Value, currentFieldValueDenary: Value, currentFieldValueAuxiliary: Value, currentFieldValueAlternate: Value, currentFieldValueBackup: Value, currentFieldValueCached: Value, currentFieldValueCandidate: Value, currentFieldValueCaptured: Value, currentFieldValueCombined: Value;
      return getTaskRuntime().wrap(function (loopCursorQuinary?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
        for (;;) switch (loopCursorQuinary.prev = loopCursorQuinary.next) {
          case 0:
            if (!componentInstanceEffective.debugInputLoading) {
              loopCursorQuinary.next = 2;
              break;
            }
            return loopCursorQuinary.abrupt("return");
          case 2:
            if ((currentFieldValueQuinary = componentInstanceEffective.debugInputBindings()).length) {
              loopCursorQuinary.next = 7;
              break;
            }
            return componentInstanceEffective.debugInputs = [], componentInstanceEffective.debugInputKey = "", loopCursorQuinary.abrupt("return");
          case 7:
            if (currentFieldValueSenary = componentInstanceEffective.debugInputKey, componentInstanceEffective.debugInputLoading = true, loopCursorQuinary.prev = 9, componentInstanceEffective.outputDeviceTree.length) {
              loopCursorQuinary.next = 13;
              break;
            }
            return loopCursorQuinary.next = 13, componentInstanceEffective.loadOutputDeviceTree();
          case 13:
            return currentFieldValueSeptenary = {}, currentFieldValueOctonary = currentFieldValueQuinary.filter(function (entryItemGrouped?: Value) {
              return ["device", "alarm"].includes(entryItemGrouped.sourceType);
            }), loopCursorQuinary.next = 17, Promise.all(toArray(new Set(currentFieldValueOctonary.map(function (entryItemHandled?: Value) {
              return entryItemHandled.deviceUuid;
            }))).map(function (_extraArg1?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
              var resolvedValue = runTask(getTaskRuntime().mark(function resolveValueNonary(fieldValueCombined?: Value) {
                var currentFieldValueCompact: Value, currentFieldValueComputed: Value, currentFieldValueContextual: Value, currentFieldValueCurrent: Value, currentFieldValueDerived: Value;
                return getTaskRuntime().wrap(function (loopCursorSenary?: Value) {
                  for (;;) switch (loopCursorSenary.prev = loopCursorSenary.next) {
                    case 0:
                      return currentFieldValueCompact = componentInstanceEffective.findOutputDevice(componentInstanceEffective.outputDeviceTree, fieldValueCombined), currentFieldValueComputed = currentFieldValueCompact && currentFieldValueCompact.value || {}, loopCursorSenary.prev = 2, loopCursorSenary.next = 5, monitorApi.fetchMonitorRealData({
                        uuid: fieldValueCombined,
                        IsRemoveGW: Boolean(currentFieldValueComputed.IsRemoteGw),
                        ProjectUuid: currentFieldValueComputed.ProjectUUID || ""
                      });
                    case 5:
                      currentFieldValueContextual = loopCursorSenary.sent;
                      currentFieldValueCurrent = currentFieldValueContextual.data && currentFieldValueContextual.data.code === 0;
                      currentFieldValueSeptenary[fieldValueCombined] = {
                        device: currentFieldValueCompact,
                        data: currentFieldValueCurrent && currentFieldValueContextual.data.realData || [],
                        error: currentFieldValueCurrent ? "" : currentFieldValueContextual.data && currentFieldValueContextual.data.msg || componentInstanceEffective.$t("FlowManager.realtimeReadFailed")
                      };
                      loopCursorSenary.next = 14;
                      break;
                    case 10:
                      loopCursorSenary.prev = 10;
                      loopCursorSenary.t0 = loopCursorSenary.catch(2);
                      currentFieldValueDerived = loopCursorSenary.t0.response && loopCursorSenary.t0.response.data;
                      currentFieldValueSeptenary[fieldValueCombined] = {
                        device: currentFieldValueCompact,
                        data: [],
                        error: currentFieldValueDerived && currentFieldValueDerived.msg || loopCursorSenary.t0.message || componentInstanceEffective.$t("FlowManager.realtimeReadFailed")
                      };
                    case 14:
                    case "end":
                      return loopCursorSenary.stop();
                  }
                }, resolveValueNonary, null, [[2, 10]]);
              }));
              return function (fieldValueCompact?: Value, _extraArg2?: Value, _extraArg3?: Value, _extraArg4?: Value, _extraArg5?: Value, _extraArg6?: Value, _extraArg7?: Value, _extraArg8?: Value) {
                return resolvedValue.apply(__viewContext, arguments as Value);
              };
            }()));
          case 17:
            if (currentFieldValueNonary = currentFieldValueQuinary.filter(function (entryItemIncoming?: Value) {
              return "alarm" === entryItemIncoming.sourceType;
            }), currentFieldValueDenary = [], currentFieldValueAuxiliary = "", !currentFieldValueNonary.length) {
              loopCursorQuinary.next = 32;
              break;
            }
            return loopCursorQuinary.prev = 21, loopCursorQuinary.next = 24, alarmApi.getCurrentAlarmList({
              deviceList: toArray(new Set(currentFieldValueNonary.map(function (entryItemIndexed?: Value) {
                return entryItemIndexed.deviceUuid;
              }))),
              dataList: toArray(new Set(currentFieldValueNonary.map(function (entryItemJoined?: Value) {
                return entryItemJoined.dataUuid;
              })))
            });
          case 24:
            (currentFieldValueAlternate = loopCursorQuinary.sent).data && currentFieldValueAlternate.data.code === 0 ? currentFieldValueDenary = currentFieldValueAlternate.data.list || [] : currentFieldValueAuxiliary = currentFieldValueAlternate.data && currentFieldValueAlternate.data.msg || componentInstanceEffective.$t("FlowManager.alarmReadFailed");
            loopCursorQuinary.next = 32;
            break;
          case 28:
            loopCursorQuinary.prev = 28;
            loopCursorQuinary.t0 = loopCursorQuinary.catch(21);
            currentFieldValueBackup = loopCursorQuinary.t0.response && loopCursorQuinary.t0.response.data;
            currentFieldValueAuxiliary = currentFieldValueBackup && currentFieldValueBackup.msg || loopCursorQuinary.t0.message || componentInstanceEffective.$t("FlowManager.alarmReadFailed");
          case 32:
            componentInstanceEffective.debugInputs = currentFieldValueQuinary.map(function (entryItemKeyed?: Value) {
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
              var selectedValueReceived = currentFieldValueSeptenary[entryItemKeyed.deviceUuid] || {
                  data: []
                },
                selectedValueResolved = selectedValueReceived.data.find(function (entryItemLinked?: Value) {
                  return entryItemLinked.mduid === entryItemKeyed.dataUuid || entryItemLinked.uuid === entryItemKeyed.dataUuid || entryItemLinked.ModelDataUuid === entryItemKeyed.dataUuid;
                }) || null,
                selectedValueSelected = selectedValueResolved && Object.prototype.hasOwnProperty.call(selectedValueResolved, "value") ? selectedValueResolved.value : selectedValueResolved && selectedValueResolved.Value,
                selectedValueShared = "alarm" === entryItemKeyed.sourceType && currentFieldValueDenary.find(function (entryItemLocal?: Value) {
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
                error: "alarm" === entryItemKeyed.sourceType ? currentFieldValueAuxiliary || (selectedValueShared ? "" : componentInstanceEffective.$t("FlowManager.noActiveAlarm")) : selectedValueReceived.error || ""
              });
            });
            currentFieldValueCached = componentInstanceEffective.debugInputs.find(function (entryItemMapped?: Value) {
              return entryItemMapped.key === currentFieldValueSenary && entryItemMapped.available;
            });
            currentFieldValueCandidate = componentInstanceEffective.debugInputs.find(function (entryItemMerged?: Value) {
              return entryItemMerged.available;
            });
            componentInstanceEffective.debugInputKey = (currentFieldValueCached || currentFieldValueCandidate || componentInstanceEffective.debugInputs[0] || {}).key || "";
            loopCursorQuinary.next = 44;
            break;
          case 38:
            loopCursorQuinary.prev = 38;
            loopCursorQuinary.t1 = loopCursorQuinary.catch(9);
            currentFieldValueCaptured = loopCursorQuinary.t1.response && loopCursorQuinary.t1.response.data;
            currentFieldValueCombined = currentFieldValueCaptured && currentFieldValueCaptured.msg || loopCursorQuinary.t1.message || componentInstanceEffective.$t("FlowManager.realtimeReadFailed");
            componentInstanceEffective.debugInputs = currentFieldValueQuinary.map(function (entryItemNested?: Value) {
              return mergeRecords(mergeRecords({}, entryItemNested), {}, {
                value: null,
                rawValue: null,
                updatedAt: "",
                available: false,
                error: currentFieldValueCombined
              });
            });
            componentInstanceEffective.debugInputKey = (componentInstanceEffective.debugInputs[0] || {}).key || "";
          case 44:
            return loopCursorQuinary.prev = 44, componentInstanceEffective.debugInputLoading = false, loopCursorQuinary.finish(44);
          case 47:
          case "end":
            return loopCursorQuinary.stop();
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
    var currentFieldValueDetailed = arguments,
      componentInstanceExpanded = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValueDenary() {
      var currentFieldValueEffective: Value, currentFieldValueExpanded: Value, currentFieldValueExtended: Value, currentFieldValueFallback: Value, currentFieldValueFiltered: Value, currentFieldValueGrouped: Value;
      return getTaskRuntime().wrap(function (loopCursorSeptenary?: Value) {
        for (;;) switch (loopCursorSeptenary.prev = loopCursorSeptenary.next) {
          case 0:
            return currentFieldValueEffective = currentFieldValueDetailed.length > 0 && void 0 !== currentFieldValueDetailed[0] ? currentFieldValueDetailed[0] : "debug", loopCursorSeptenary.next = 3, componentInstanceExpanded.refreshDebugInputs();
          case 3:
            if (currentFieldValueExpanded = componentInstanceExpanded.debugSelectedInput) {
              loopCursorSeptenary.next = 7;
              break;
            }
            return __message.warning(componentInstanceExpanded.$t("FlowManager.noConfiguredRealtimeInput")), loopCursorSeptenary.abrupt("return", null);
          case 7:
            if (currentFieldValueExpanded.available) {
              loopCursorSeptenary.next = 10;
              break;
            }
            return __message.error(currentFieldValueExpanded.error || componentInstanceExpanded.$t("FlowManager.realtimeUnavailable")), loopCursorSeptenary.abrupt("return", null);
          case 10:
            return currentFieldValueExtended = "".concat(currentFieldValueEffective, "-").concat(currentFieldValueExpanded.dataUuid, "-").concat(Date.now()), componentInstanceExpanded.debugTrace = currentFieldValueExtended, currentFieldValueFallback = ["historyData", "historyAlarm", "historyStats"].includes(currentFieldValueExpanded.sourceType), currentFieldValueFiltered = ["status", "stale"].includes(currentFieldValueExpanded.sourceType), currentFieldValueGrouped = {
              msgType: "alarm" === currentFieldValueExpanded.sourceType ? "ISM_REALTIME_ALARM" : currentFieldValueFallback ? "ISM_CONFIGURED_QUERY" : "status" === currentFieldValueExpanded.sourceType ? "ISM_DEVICE_STATUS" : "stale" === currentFieldValueExpanded.sourceType ? "ISM_DATA_STALE" : "ISM_DEVICE_DATA",
              traceId: currentFieldValueExtended,
              deviceUuid: currentFieldValueExpanded.deviceUuid,
              deviceName: currentFieldValueExpanded.deviceName || "",
              dataUuid: currentFieldValueExpanded.dataUuid,
              dataName: currentFieldValueExpanded.dataName || "",
              value: currentFieldValueExpanded.value
            }, ("alarm" === currentFieldValueExpanded.sourceType || currentFieldValueFallback || currentFieldValueFiltered) && (currentFieldValueGrouped.payload = currentFieldValueExpanded.eventPayload), currentFieldValueGrouped.startNodeId = currentFieldValueExpanded.nodeId, loopCursorSeptenary.abrupt("return", currentFieldValueGrouped);
          case 18:
          case "end":
            return loopCursorSeptenary.stop();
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
      var currentFieldValueHandled: Value, currentFieldValueIncoming: Value, currentFieldValueIndexed: Value, currentFieldValueJoined: Value, currentFieldValueKeyed: Value, currentFieldValueLinked: Value, currentFieldValueLocal: Value;
      return getTaskRuntime().wrap(function (loopCursorOctonary?: Value) {
        for (;;) switch (loopCursorOctonary.prev = loopCursorOctonary.next) {
          case 0:
            if (componentInstanceExtended.current && !componentInstanceExtended.debugging) {
              loopCursorOctonary.next = 2;
              break;
            }
            return loopCursorOctonary.abrupt("return");
          case 2:
            return loopCursorOctonary.next = 4, componentInstanceExtended.realtimeDebugRequest("debug");
          case 4:
            if (currentFieldValueHandled = loopCursorOctonary.sent) {
              loopCursorOctonary.next = 7;
              break;
            }
            return loopCursorOctonary.abrupt("return");
          case 7:
            return componentInstanceExtended.debugging = true, componentInstanceExtended.debugStatus = "", componentInstanceExtended.debugEvents = [], componentInstanceExtended.debugResponse = null, componentInstanceExtended.clearDebugPlayback(), loopCursorOctonary.prev = 12, currentFieldValueIncoming = componentInstanceExtended.aggregateDebugRequests(currentFieldValueHandled), loopCursorOctonary.next = 16, flowApi.flowTrigger(componentInstanceExtended.current.FlowUuid || "", currentFieldValueHandled, componentInstanceExtended.buildDSL(), currentFieldValueIncoming);
          case 16:
            currentFieldValueIndexed = loopCursorOctonary.sent;
            currentFieldValueJoined = currentFieldValueIndexed.data || {};
            currentFieldValueKeyed = currentFieldValueJoined.data || {};
            componentInstanceExtended.debugEvents = Array.isArray(currentFieldValueKeyed.events) ? currentFieldValueKeyed.events : [];
            currentFieldValueJoined.code === 0 ? (currentFieldValueLinked = componentInstanceExtended.debugEvents.slice().reverse().find(function (entryItemPending?: Value) {
              return "OUT" === String(entryItemPending.flowType || "").toUpperCase();
            }), componentInstanceExtended.debugStatus = "success", componentInstanceExtended.debugResponse = {
              message: currentFieldValueJoined.msg || componentInstanceExtended.$t("FlowManager.debugSuccess"),
              output: currentFieldValueLinked ? componentInstanceExtended.parseDebugPayload(currentFieldValueLinked.messageData) : null,
              writes: currentFieldValueKeyed.writes || []
            }) : (componentInstanceExtended.debugStatus = "failed", componentInstanceExtended.debugResponse = {
              code: currentFieldValueJoined.code,
              message: currentFieldValueJoined.msg || componentInstanceExtended.$t("FlowManager.requestFailed")
            });
            loopCursorOctonary.next = 28;
            break;
          case 23:
            loopCursorOctonary.prev = 23;
            loopCursorOctonary.t0 = loopCursorOctonary.catch(12);
            currentFieldValueLocal = loopCursorOctonary.t0.response && loopCursorOctonary.t0.response.data;
            componentInstanceExtended.debugStatus = "failed";
            componentInstanceExtended.debugResponse = {
              message: currentFieldValueLocal && currentFieldValueLocal.msg || loopCursorOctonary.t0.message || componentInstanceExtended.$t("FlowManager.requestFailed")
            };
          case 28:
            return loopCursorOctonary.prev = 28, componentInstanceExtended.debugging = false, componentInstanceExtended.startDebugPlayback(), loopCursorOctonary.finish(28);
          case 32:
          case "end":
            return loopCursorOctonary.stop();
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
    } catch (currentFieldValueMapped: Value) {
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
    } catch (currentFieldValueMerged: Value) {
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
