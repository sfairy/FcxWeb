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
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return componentInstance.debugVisible = true, componentInstance.debugTrace = "debug-".concat(Date.now()), componentInstance.debugStatus = "", componentInstance.debugEvents = [], componentInstance.debugResponse = null, componentInstance.clearDebugPlayback(), loopCursor.next = 8, componentInstance.refreshDebugInputs();
          case 8:
            componentInstance.debugVisible && componentInstance.startDebugRealtimeListener();
          case 9:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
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
    var componentInstance: Value = __viewContext,
      selectedValue: Value = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
      selectedValue2: Value = deviceUuidValue && (deviceUuidValue.Data || deviceUuidValue.data);
    if (selectedValue && Array.isArray(selectedValue2) && __viewContext.debugInputs.length) {
      var formatDateTimeValue: Value = __viewContext.formatDateTime(new Date());
      __viewContext.debugInputs = __viewContext.debugInputs.map(function (entryItem?: Value) {
        if (entryItem.deviceUuid !== selectedValue) return entryItem;
        var findValue: Value = selectedValue2.find(function (entryItem?: Value) {
          return (entryItem && (entryItem.ModelDataUuid || entryItem.modelDataUuid || entryItem.Uuid || entryItem.uuid)) === entryItem.dataUuid || entryItem && (entryItem.Uuid === entryItem.dataUuid || entryItem.uuid === entryItem.dataUuid);
        });
        if (!findValue) return entryItem;
        var selectedValue: Value = Object.prototype.hasOwnProperty.call(findValue, "Value") ? findValue.Value : findValue.value;
        return mergeRecords(mergeRecords({}, entryItem), {}, {
          value: componentInstance.normalizeRealtimeValue(selectedValue),
          rawValue: selectedValue,
          updatedAt: formatDateTimeValue,
          available: true,
          error: ""
        });
      });
    }
  
}

export function handleDebugRealtimeAlarm(this: Value, deviceUuidValue?: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext,
      selectedValue: Value = deviceUuidValue && (deviceUuidValue.DeviceUuid || deviceUuidValue.deviceUuid),
      selectedValue2: Value = deviceUuidValue && (deviceUuidValue.ModelDataUuid || deviceUuidValue.modelDataUuid || deviceUuidValue.DataUuid || deviceUuidValue.dataUuid);
    selectedValue && selectedValue2 && __viewContext.debugInputs.length && (__viewContext.debugInputs = __viewContext.debugInputs.map(function (entryItem?: Value) {
      if ("alarm" !== entryItem.sourceType || entryItem.deviceUuid !== selectedValue || entryItem.dataUuid !== selectedValue2) return entryItem;
      var alarmDebugPayloadValue: Value = componentInstance.alarmDebugPayload(deviceUuidValue, entryItem);
      return mergeRecords(mergeRecords({}, entryItem), {}, {
        deviceName: alarmDebugPayloadValue.deviceName || entryItem.deviceName,
        dataName: alarmDebugPayloadValue.dataName || entryItem.dataName,
        value: componentInstance.normalizeRealtimeValue(alarmDebugPayloadValue.realValue),
        rawValue: alarmDebugPayloadValue.realValue,
        updatedAt: alarmDebugPayloadValue.happenTime || componentInstance.formatDateTime(new Date()),
        available: true,
        eventPayload: alarmDebugPayloadValue,
        error: ""
      });
    }));
  
}

export function alarmDebugPayload(this: Value, fieldValue?: Value, dataUuidValue?: Value, fieldValue2?: Value) {
  const __viewContext: Value = this;
    var handleAction: Value = function (fieldValue?: Value, fieldValue2?: Value) {
        var selectedValue: Value = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return fieldValue && Object.prototype.hasOwnProperty.call(fieldValue, fieldValue) ? fieldValue[fieldValue] : fieldValue && Object.prototype.hasOwnProperty.call(fieldValue, fieldValue2) ? fieldValue[fieldValue2] : selectedValue;
      },
      computedValue: Value = handleAction("ModelDataUuid", "modelDataUuid", handleAction("DataUuid", "dataUuid", dataUuidValue.dataUuid)),
      computedValue2: Value = handleAction("RealValue", "realValue", null == fieldValue2 ? "" : fieldValue2);
    return {
      deviceUuid: handleAction("DeviceUuid", "deviceUuid", dataUuidValue.deviceUuid),
      deviceName: handleAction("DeviceName", "deviceName", dataUuidValue.deviceName || ""),
      dataUuid: computedValue,
      dataName: handleAction("DataName", "dataName", dataUuidValue.dataName || ""),
      value: String(handleAction("Value", "value", "1")),
      alarmId: handleAction("ID", "id", handleAction("AlarmID", "alarmId", 0)),
      alarmLevel: handleAction("AlarmLevel", "alarmLevel", 0),
      alarmMessage: handleAction("AlarmMessage", "alarmMessage", ""),
      alarmClearMessage: handleAction("AlarmClearMessage", "alarmClearMessage", ""),
      realValue: null == computedValue2 ? "" : String(computedValue2),
      happenTime: handleAction("HappenTime", "happenTime", "")
    };
  
}

export function debugInputBindings(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    if (!__viewContext.graph) return [];
    var aiEmbeddingProviders: Value = [];
    return __viewContext.graph.getNodes().forEach(function (entryItem?: Value) {
      var selectedValue: Value = entryItem.getData() || {},
        selectedValue2: Value = selectedValue.configuration || {},
        selectedValue3: Value = Array.isArray(selectedValue2.dataUuids) ? selectedValue2.dataUuids : selectedValue2.dataUuid ? [selectedValue2.dataUuid] : [],
        selectedValue4: Value = selectedValue.additionalInfo || {},
        selectedValue5: Value = selectedValue4.deviceDataBinding || selectedValue4.deviceOutputBinding || {};
      if (["fcxweb/historyData", "fcxweb/historyAlarm", "fcxweb/historyStats"].includes(selectedValue.type)) {
        if ((componentInstance.graph.getIncomingEdges(entryItem) || []).length || !selectedValue2.deviceUuid || !selectedValue3.filter(Boolean).length) return;
        aiEmbeddingProviders.push({
          key: "".concat(entryItem.id, ":").concat(selectedValue2.deviceUuid, ":query"),
          nodeId: entryItem.id,
          sourceType: "fcxweb/historyAlarm" === selectedValue.type ? "historyAlarm" : "fcxweb/historyStats" === selectedValue.type ? "historyStats" : "historyData",
          deviceUuid: selectedValue2.deviceUuid,
          deviceName: selectedValue5.deviceName || "",
          dataUuid: selectedValue3.filter(Boolean)[0],
          dataUuids: selectedValue3.filter(Boolean),
          dataName: (selectedValue5.dataPoints || []).map(function (entryItem?: Value) {
            return entryItem && entryItem.dataName;
          }).filter(Boolean).join("、"),
          unit: "",
          queryConfiguration: mergeRecords({}, selectedValue2)
        });
      } else "fcxweb/deviceStatusInput" === selectedValue.type && selectedValue2.deviceUuid ? aiEmbeddingProviders.push({
        key: "".concat(entryItem.id, ":").concat(selectedValue2.deviceUuid, ":status"),
        nodeId: entryItem.id,
        sourceType: "status",
        deviceUuid: selectedValue2.deviceUuid,
        deviceName: selectedValue5.deviceName || "",
        dataUuid: "device-status",
        dataName: componentInstance.$t("FlowManager.deviceStatusSource"),
        unit: ""
      }) : ["fcxweb/deviceInput", "fcxweb/realtimeAlarm", "fcxweb/staleDetector"].includes(selectedValue.type) && selectedValue3.filter(Boolean).forEach(function (entryItem?: Value) {
        var selectedValue: Value = (selectedValue5.dataPoints || []).find(function (entryItem?: Value) {
          return entryItem && entryItem.dataUuid === entryItem;
        }) || {};
        aiEmbeddingProviders.push({
          key: "".concat(entryItem.id, ":").concat(selectedValue2.deviceUuid, ":").concat(entryItem),
          nodeId: entryItem.id,
          sourceType: "fcxweb/realtimeAlarm" === selectedValue.type ? "alarm" : "fcxweb/staleDetector" === selectedValue.type ? "stale" : "device",
          deviceUuid: selectedValue2.deviceUuid,
          deviceName: selectedValue5.deviceName || "",
          dataUuid: entryItem,
          dataName: selectedValue.dataName || (selectedValue3.length === 1 ? selectedValue5.dataName : "") || "",
          unit: selectedValue.unit || (selectedValue3.length === 1 ? selectedValue5.unit : "") || ""
        });
      });
    }), aiEmbeddingProviders.filter(function (entryItem?: Value) {
      return entryItem.deviceUuid && entryItem.dataUuid;
    });
  
}

export function refreshDebugInputs(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value, fieldValue2: Value, fieldValue3: Value, fieldValue4: Value, fieldValue5: Value, fieldValue6: Value, fieldValue7: Value, fieldValue8: Value, fieldValue9: Value, fieldValue10: Value, fieldValue11: Value, fieldValue12: Value, fieldValue13: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (!componentInstance.debugInputLoading) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            if ((fieldValue = componentInstance.debugInputBindings()).length) {
              loopCursor.next = 7;
              break;
            }
            return componentInstance.debugInputs = [], componentInstance.debugInputKey = "", loopCursor.abrupt("return");
          case 7:
            if (fieldValue2 = componentInstance.debugInputKey, componentInstance.debugInputLoading = true, loopCursor.prev = 9, componentInstance.outputDeviceTree.length) {
              loopCursor.next = 13;
              break;
            }
            return loopCursor.next = 13, componentInstance.loadOutputDeviceTree();
          case 13:
            return fieldValue3 = {}, fieldValue4 = fieldValue.filter(function (entryItem?: Value) {
              return ["device", "alarm"].includes(entryItem.sourceType);
            }), loopCursor.next = 17, Promise.all(toArray(new Set(fieldValue4.map(function (entryItem?: Value) {
              return entryItem.deviceUuid;
            }))).map(function () {
              var resolvedValue: Value = runTask(getTaskRuntime().mark(function resolveValue(fieldValue6?: Value) {
                var fieldValue: Value, fieldValue2: Value, fieldValue3: Value, fieldValue4: Value, fieldValue5: Value;
                return getTaskRuntime().wrap(function (loopCursor?: Value) {
                  for (;;) switch (loopCursor.prev = loopCursor.next) {
                    case 0:
                      return fieldValue = componentInstance.findOutputDevice(componentInstance.outputDeviceTree, fieldValue6), fieldValue2 = fieldValue && fieldValue.value || {}, loopCursor.prev = 2, loopCursor.next = 5, monitorApi.fetchMonitorRealData({
                        uuid: fieldValue6,
                        IsRemoveGW: Boolean(fieldValue2.IsRemoteGw),
                        ProjectUuid: fieldValue2.ProjectUUID || ""
                      });
                    case 5:
                      fieldValue3 = loopCursor.sent;
                      fieldValue4 = fieldValue3.data && fieldValue3.data.code === 0;
                      fieldValue3[fieldValue6] = {
                        device: fieldValue,
                        data: fieldValue4 && fieldValue3.data.realData || [],
                        error: fieldValue4 ? "" : fieldValue3.data && fieldValue3.data.msg || componentInstance.$t("FlowManager.realtimeReadFailed")
                      };
                      loopCursor.next = 14;
                      break;
                    case 10:
                      loopCursor.prev = 10;
                      loopCursor.t0 = loopCursor.catch(2);
                      fieldValue5 = loopCursor.t0.response && loopCursor.t0.response.data;
                      fieldValue3[fieldValue6] = {
                        device: fieldValue,
                        data: [],
                        error: fieldValue5 && fieldValue5.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.realtimeReadFailed")
                      };
                    case 14:
                    case "end":
                      return loopCursor.stop();
                  }
                }, resolveValue, null, [[2, 10]]);
              }));
              return function (fieldValue?: Value) {
                return resolvedValue.apply(__viewContext, arguments as Value);
              };
            }()));
          case 17:
            if (fieldValue5 = fieldValue.filter(function (entryItem?: Value) {
              return "alarm" === entryItem.sourceType;
            }), fieldValue6 = [], fieldValue7 = "", !fieldValue5.length) {
              loopCursor.next = 32;
              break;
            }
            return loopCursor.prev = 21, loopCursor.next = 24, alarmApi.getCurrentAlarmList({
              deviceList: toArray(new Set(fieldValue5.map(function (entryItem?: Value) {
                return entryItem.deviceUuid;
              }))),
              dataList: toArray(new Set(fieldValue5.map(function (entryItem?: Value) {
                return entryItem.dataUuid;
              })))
            });
          case 24:
            (fieldValue8 = loopCursor.sent).data && fieldValue8.data.code === 0 ? fieldValue6 = fieldValue8.data.list || [] : fieldValue7 = fieldValue8.data && fieldValue8.data.msg || componentInstance.$t("FlowManager.alarmReadFailed");
            loopCursor.next = 32;
            break;
          case 28:
            loopCursor.prev = 28;
            loopCursor.t0 = loopCursor.catch(21);
            fieldValue9 = loopCursor.t0.response && loopCursor.t0.response.data;
            fieldValue7 = fieldValue9 && fieldValue9.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.alarmReadFailed");
          case 32:
            componentInstance.debugInputs = fieldValue.map(function (entryItem?: Value) {
              if (["historyData", "historyAlarm", "historyStats"].includes(entryItem.sourceType)) {
                var findOutputDeviceValue: Value = componentInstance.findOutputDevice(componentInstance.outputDeviceTree, entryItem.deviceUuid);
                return mergeRecords(mergeRecords({}, entryItem), {}, {
                  deviceName: entryItem.deviceName || findOutputDeviceValue && findOutputDeviceValue.text || entryItem.deviceUuid,
                  dataName: entryItem.dataName || componentInstance.$t("FlowManager.selectedDataPoints", {
                    count: entryItem.dataUuids.length
                  }),
                  value: componentInstance.$t("FlowManager.queryOnExecution"),
                  rawValue: null,
                  updatedAt: componentInstance.$t("FlowManager.queryUsesCurrentTime"),
                  available: true,
                  eventPayload: {},
                  error: ""
                });
              }
              if (["status", "stale"].includes(entryItem.sourceType)) {
                var findOutputDeviceValue2: Value = componentInstance.findOutputDevice(componentInstance.outputDeviceTree, entryItem.deviceUuid),
                  selectedValue: Value = entryItem.deviceName || findOutputDeviceValue2 && findOutputDeviceValue2.text || entryItem.deviceUuid,
                  selectedValue2: Value = "status" === entryItem.sourceType ? {
                    deviceUuid: entryItem.deviceUuid,
                    deviceName: selectedValue,
                    status: "online",
                    statusCode: 1
                  } : {
                    deviceUuid: entryItem.deviceUuid,
                    deviceName: selectedValue,
                    dataUuid: entryItem.dataUuid,
                    dataName: entryItem.dataName,
                    status: "stale"
                  };
                return mergeRecords(mergeRecords({}, entryItem), {}, {
                  deviceName: selectedValue,
                  value: "status" === entryItem.sourceType ? "online" : "stale",
                  rawValue: null,
                  updatedAt: componentInstance.$t("FlowManager.queryUsesCurrentTime"),
                  available: true,
                  eventPayload: selectedValue2,
                  error: ""
                });
              }
              var selectedValue3: Value = fieldValue3[entryItem.deviceUuid] || {
                  data: []
                },
                selectedValue4: Value = selectedValue3.data.find(function (entryItem?: Value) {
                  return entryItem.mduid === entryItem.dataUuid || entryItem.uuid === entryItem.dataUuid || entryItem.ModelDataUuid === entryItem.dataUuid;
                }) || null,
                selectedValue5: Value = selectedValue4 && Object.prototype.hasOwnProperty.call(selectedValue4, "value") ? selectedValue4.value : selectedValue4 && selectedValue4.Value,
                selectedValue6: Value = "alarm" === entryItem.sourceType && fieldValue6.find(function (entryItem?: Value) {
                  var selectedValueTarget: Value = entryItem.DeviceUuid || entryItem.deviceUuid,
                    selectedValue: Value = entryItem.ModelDataUuid || entryItem.modelDataUuid || entryItem.DataUuid || entryItem.dataUuid;
                  return selectedValueTarget === entryItem.deviceUuid && selectedValue === entryItem.dataUuid;
                }) || null,
                selectedValueSource: Value = selectedValue6 ? componentInstance.alarmDebugPayload(selectedValue6, entryItem, selectedValue5) : null,
                selectedValue7: Value = "alarm" === entryItem.sourceType ? Boolean(selectedValue6) : Boolean(selectedValue4);
              return mergeRecords(mergeRecords({}, entryItem), {}, {
                deviceName: entryItem.deviceName || selectedValue3.device && selectedValue3.device.text || entryItem.deviceUuid,
                dataName: selectedValue4 && (selectedValue4.name || selectedValue4.DataName) || entryItem.dataName || entryItem.dataUuid,
                unit: selectedValue4 && (selectedValue4.unit || selectedValue4.Unit) || entryItem.unit || "",
                value: selectedValue4 ? componentInstance.normalizeRealtimeValue(selectedValue5) : selectedValueSource ? componentInstance.normalizeRealtimeValue(selectedValueSource.realValue) : null,
                rawValue: selectedValue4 ? selectedValue5 : null,
                updatedAt: selectedValueSource ? selectedValueSource.happenTime : selectedValue4 && (selectedValue4.UpdatedAt || selectedValue4.updatedAt || selectedValue4.UpdateTime) || "",
                available: selectedValue7,
                eventPayload: selectedValueSource,
                error: "alarm" === entryItem.sourceType ? fieldValue7 || (selectedValue6 ? "" : componentInstance.$t("FlowManager.noActiveAlarm")) : selectedValue3.error || ""
              });
            });
            fieldValue10 = componentInstance.debugInputs.find(function (entryItem?: Value) {
              return entryItem.key === fieldValue2 && entryItem.available;
            });
            fieldValue11 = componentInstance.debugInputs.find(function (entryItem?: Value) {
              return entryItem.available;
            });
            componentInstance.debugInputKey = (fieldValue10 || fieldValue11 || componentInstance.debugInputs[0] || {}).key || "";
            loopCursor.next = 44;
            break;
          case 38:
            loopCursor.prev = 38;
            loopCursor.t1 = loopCursor.catch(9);
            fieldValue12 = loopCursor.t1.response && loopCursor.t1.response.data;
            fieldValue13 = fieldValue12 && fieldValue12.msg || loopCursor.t1.message || componentInstance.$t("FlowManager.realtimeReadFailed");
            componentInstance.debugInputs = fieldValue.map(function (entryItem?: Value) {
              return mergeRecords(mergeRecords({}, entryItem), {}, {
                value: null,
                rawValue: null,
                updatedAt: "",
                available: false,
                error: fieldValue13
              });
            });
            componentInstance.debugInputKey = (componentInstance.debugInputs[0] || {}).key || "";
          case 44:
            return loopCursor.prev = 44, componentInstance.debugInputLoading = false, loopCursor.finish(44);
          case 47:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[9, 38, 44, 47], [21, 28]]);
    }))();
  
}

export function normalizeRealtimeValue(this: Value, trimValue: Value) {
  const __viewContext: Value = this;
    if ("string" != typeof trimValue) return trimValue;
    var normalizedText: Value = trimValue.trim();
    return "true" === normalizedText || "false" !== normalizedText && (/^-?\d+$/.test(normalizedText) ? Number.parseInt(normalizedText, 10) : /^-?(?:\d+\.\d*|\d*\.\d+)(?:e[+-]?\d+)?$/i.test(normalizedText) ? Number.parseFloat(normalizedText) : trimValue);
  
}

export function debugInputLabel(this: Value, deviceNameValue: Value) {
  const __viewContext: Value = this;
    var derivedList: Value = "".concat(deviceNameValue.deviceName || deviceNameValue.deviceUuid, " / ").concat(deviceNameValue.dataName || deviceNameValue.dataUuid),
      selectedValue: Value = ({
        alarm: "realtimeAlarmSource",
        historyData: "historyDataSource",
        historyAlarm: "historyAlarmSource",
        historyStats: "historyStatsSource",
        status: "deviceStatusSource",
        stale: "staleSource"
      } as Record<string, Value>)[deviceNameValue.sourceType] || "deviceDataSource",
      $tValue: Value = __viewContext.$t("FlowManager.".concat(selectedValue));
    return deviceNameValue.available ? "[".concat($tValue, "] ").concat(derivedList, " = ").concat(__viewContext.displayRealtimeValue(deviceNameValue)).concat(deviceNameValue.unit ? " ".concat(deviceNameValue.unit) : "") : "[".concat($tValue, "] ").concat(derivedList, " (").concat(deviceNameValue.error || __viewContext.$t("FlowManager.realtimeUnavailable"), ")");
  
}

export function displayRealtimeValue(this: Value, selectedRecord: Value) {
  const __viewContext: Value = this;
    return selectedRecord && selectedRecord.available ? null === selectedRecord.value ? "null" : "object" === typeOfValue(selectedRecord.value) ? __viewContext.formatDebugValue(selectedRecord.value) : String(selectedRecord.value) : "-";
  
}

export function debugInputValueLabel(this: Value, sourceTypeValue: Value) {
  const __viewContext: Value = this;
    return __viewContext.$t(["historyData", "historyAlarm", "historyStats"].includes(sourceTypeValue && sourceTypeValue.sourceType) ? "FlowManager.realtimeInput" : "FlowManager.currentValue");
  
}

export function realtimeDebugRequest(this: Value) {
  const __viewContext: Value = this;
    var fieldValue: Value = arguments,
      componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value, fieldValue2: Value, fieldValue3: Value, fieldValue4: Value, fieldValue5: Value, fieldValue6: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            return fieldValue = fieldValue.length > 0 && void 0 !== fieldValue[0] ? fieldValue[0] : "debug", loopCursor.next = 3, componentInstance.refreshDebugInputs();
          case 3:
            if (fieldValue2 = componentInstance.debugSelectedInput) {
              loopCursor.next = 7;
              break;
            }
            return __message.warning(componentInstance.$t("FlowManager.noConfiguredRealtimeInput")), loopCursor.abrupt("return", null);
          case 7:
            if (fieldValue2.available) {
              loopCursor.next = 10;
              break;
            }
            return __message.error(fieldValue2.error || componentInstance.$t("FlowManager.realtimeUnavailable")), loopCursor.abrupt("return", null);
          case 10:
            return fieldValue3 = "".concat(fieldValue, "-").concat(fieldValue2.dataUuid, "-").concat(Date.now()), componentInstance.debugTrace = fieldValue3, fieldValue4 = ["historyData", "historyAlarm", "historyStats"].includes(fieldValue2.sourceType), fieldValue5 = ["status", "stale"].includes(fieldValue2.sourceType), fieldValue6 = {
              msgType: "alarm" === fieldValue2.sourceType ? "FCXWEB_REALTIME_ALARM" : fieldValue4 ? "FCXWEB_CONFIGURED_QUERY" : "status" === fieldValue2.sourceType ? "FCXWEB_DEVICE_STATUS" : "stale" === fieldValue2.sourceType ? "FCXWEB_DATA_STALE" : "FCXWEB_DEVICE_DATA",
              traceId: fieldValue3,
              deviceUuid: fieldValue2.deviceUuid,
              deviceName: fieldValue2.deviceName || "",
              dataUuid: fieldValue2.dataUuid,
              dataName: fieldValue2.dataName || "",
              value: fieldValue2.value
            }, ("alarm" === fieldValue2.sourceType || fieldValue4 || fieldValue5) && (fieldValue6.payload = fieldValue2.eventPayload), fieldValue6.startNodeId = fieldValue2.nodeId, loopCursor.abrupt("return", fieldValue6);
          case 18:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue);
    }))();
  
}

export function aggregateDebugRequests(this: Value, traceIdValue: Value) {
  const __viewContext: Value = this;
    var selectedValue: Value = __viewContext.graph && __viewContext.graph.getNodes().some(function (entryItem?: Value) {
        return "fcxweb/dataAggregate" === (entryItem.getData() || {}).type;
      }),
      debugSelectedInputValue: Value = __viewContext.debugSelectedInput;
    if (!selectedValue || !debugSelectedInputValue || !["device", "alarm"].includes(debugSelectedInputValue.sourceType)) return [];
    var derivedList: Value = __viewContext.debugInputs.filter(function (entryItem?: Value) {
      return entryItem.nodeId === debugSelectedInputValue.nodeId && entryItem.sourceType === debugSelectedInputValue.sourceType && entryItem.available;
    });
    return derivedList.length < 2 ? [] : derivedList.map(function (entryItem?: Value) {
      var msgTypeRecord: Record<string, Value> = {
        msgType: "alarm" === entryItem.sourceType ? "FCXWEB_REALTIME_ALARM" : "FCXWEB_DEVICE_DATA",
        traceId: traceIdValue.traceId,
        deviceUuid: entryItem.deviceUuid,
        deviceName: entryItem.deviceName || "",
        dataUuid: entryItem.dataUuid,
        dataName: entryItem.dataName || "",
        value: entryItem.value,
        startNodeId: entryItem.nodeId
      };
      return "alarm" === entryItem.sourceType && (msgTypeRecord.payload = entryItem.eventPayload), msgTypeRecord;
    });
  
}

export function runDebug(this: Value) {
  const __viewContext: Value = this;
    var componentInstance: Value = __viewContext;
    return runTask(getTaskRuntime().mark(function resolveValue() {
      var fieldValue: Value, fieldValue2: Value, fieldValue3: Value, fieldValue4: Value, fieldValue5: Value, fieldValue6: Value, fieldValue7: Value;
      return getTaskRuntime().wrap(function (loopCursor?: Value) {
        for (;;) switch (loopCursor.prev = loopCursor.next) {
          case 0:
            if (componentInstance.current && !componentInstance.debugging) {
              loopCursor.next = 2;
              break;
            }
            return loopCursor.abrupt("return");
          case 2:
            return loopCursor.next = 4, componentInstance.realtimeDebugRequest("debug");
          case 4:
            if (fieldValue = loopCursor.sent) {
              loopCursor.next = 7;
              break;
            }
            return loopCursor.abrupt("return");
          case 7:
            return componentInstance.debugging = true, componentInstance.debugStatus = "", componentInstance.debugEvents = [], componentInstance.debugResponse = null, componentInstance.clearDebugPlayback(), loopCursor.prev = 12, fieldValue2 = componentInstance.aggregateDebugRequests(fieldValue), loopCursor.next = 16, flowApi.flowTrigger(componentInstance.current.FlowUuid || "", fieldValue, componentInstance.buildDSL(), fieldValue2);
          case 16:
            fieldValue3 = loopCursor.sent;
            fieldValue4 = fieldValue3.data || {};
            fieldValue5 = fieldValue4.data || {};
            componentInstance.debugEvents = Array.isArray(fieldValue5.events) ? fieldValue5.events : [];
            fieldValue4.code === 0 ? (fieldValue6 = componentInstance.debugEvents.slice().reverse().find(function (entryItem?: Value) {
              return "OUT" === String(entryItem.flowType || "").toUpperCase();
            }), componentInstance.debugStatus = "success", componentInstance.debugResponse = {
              message: fieldValue4.msg || componentInstance.$t("FlowManager.debugSuccess"),
              output: fieldValue6 ? componentInstance.parseDebugPayload(fieldValue6.messageData) : null,
              writes: fieldValue5.writes || []
            }) : (componentInstance.debugStatus = "failed", componentInstance.debugResponse = {
              code: fieldValue4.code,
              message: fieldValue4.msg || componentInstance.$t("FlowManager.requestFailed")
            });
            loopCursor.next = 28;
            break;
          case 23:
            loopCursor.prev = 23;
            loopCursor.t0 = loopCursor.catch(12);
            fieldValue7 = loopCursor.t0.response && loopCursor.t0.response.data;
            componentInstance.debugStatus = "failed";
            componentInstance.debugResponse = {
              message: fieldValue7 && fieldValue7.msg || loopCursor.t0.message || componentInstance.$t("FlowManager.requestFailed")
            };
          case 28:
            return loopCursor.prev = 28, componentInstance.debugging = false, componentInstance.startDebugPlayback(), loopCursor.finish(28);
          case 32:
          case "end":
            return loopCursor.stop();
        }
      }, resolveValue, null, [[12, 23, 28, 32]]);
    }))();
  
}

export function parseDebugPayload(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    if (null == fieldValue || "" === fieldValue) return null == fieldValue ? null : fieldValue;
    if ("string" != typeof fieldValue) return fieldValue;
    try {
      return JSON.parse(fieldValue);
    } catch (fieldValue) {
      return fieldValue;
    }
  
}

export function formatDebugPayload(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return null == fieldValue || "" === fieldValue ? __viewContext.$t("FlowManager.noData") : __viewContext.formatDebugValue(__viewContext.parseDebugPayload(fieldValue));
  
}

export function formatDebugValue(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    try {
      return JSON.stringify(fieldValue, null, 2);
    } catch (fieldValue) {
      return String(null == fieldValue ? "" : fieldValue);
    }
  
}

export function debugNodeData(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    var selectedValue: Value = __viewContext.graph && __viewContext.graph.getCellById(fieldValue);
    return selectedValue && selectedValue.isNode && selectedValue.isNode() && selectedValue.getData() || {};
  
}

export function debugNodeName(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return __viewContext.debugNodeData(fieldValue).name || fieldValue || __viewContext.$t("FlowManager.unknownNode");
  
}

export function debugNodeType(this: Value, fieldValue?: Value) {
  const __viewContext: Value = this;
    return __viewContext.debugNodeData(fieldValue).type || "";
  
}

export function debugDuration(this: Value, inputValue: Value) {
  const __viewContext: Value = this;
    return inputValue.input && inputValue.output && inputValue.input.timestamp && inputValue.output.timestamp ? Math.max(0, inputValue.output.timestamp - inputValue.input.timestamp) : null;
  
}

export function debugTraceIcon(this: Value, errorValue: Value) {
  const __viewContext: Value = this;
    return errorValue.error ? "close-circle" : errorValue.output ? "check-circle" : "loading";
  
}

export function debugTraceClass(this: Value, errorValue?: Value) {
  const __viewContext: Value = this;
    return errorValue.error ? "debug-trace-error" : errorValue.output ? "debug-trace-success" : "debug-trace-running";
  
}

export function debugRelationColor(this: Value, fieldValue?: Value, fieldValue2?: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.debugRelationColor.apply(__viewContext, arguments as Value);
  
}

export function buildDebugPlaybackSteps(this: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.buildDebugPlaybackSteps.apply(__viewContext, arguments as Value);
  
}

export function debugPlaybackColor(this: Value, errorValue?: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.debugPlaybackColor.apply(__viewContext, arguments as Value);
  
}

export function debugCellView(this: Value, fieldValue?: Value) {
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

export function applyDebugPlaybackStep(this: Value, recordItem?: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.applyDebugPlaybackStep.apply(__viewContext, arguments as Value);
  
}

export function settleDebugPlaybackStep(this: Value, nodeIdValue: Value) {
  const __viewContext: Value = this;
    return flowdebugplaybackMod.settleDebugPlaybackStep.apply(__viewContext, arguments as Value);
  
}

export function setDebugPlaybackPaused(this: Value, fieldValue?: Value) {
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
