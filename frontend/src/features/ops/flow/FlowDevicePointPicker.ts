import type { DynamicValue } from "@/types/dynamic";
import { createIterator } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
export function openDevicePointSelector(this: DynamicValue) {
  var componentInstanceOutgoing = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueCandidate(this: DynamicValue) {
    var currentValuePrepared: DynamicValue, currentValuePrimary: DynamicValue, currentValueQueued: DynamicValue, currentValueReceived: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateAlternate?: DynamicValue) {
      for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
        case 0:
          if (currentValuePrepared = componentInstanceOutgoing.nodeForm.configuration || {}, currentValuePrimary = componentInstanceOutgoing.nodeForm.additionalInfo || {}, currentValueQueued = currentValuePrimary.deviceDataBinding || currentValuePrimary.deviceOutputBinding || {}, currentValueReceived = Array.isArray(currentValuePrepared.dataUuids) ? currentValuePrepared.dataUuids : currentValuePrepared.dataUuid ? [currentValuePrepared.dataUuid] : [], componentInstanceOutgoing.devicePointForm = {
            deviceUuid: currentValuePrepared.deviceUuid || "",
            dataUuid: componentInstanceOutgoing.deviceDataMultiSelect ? "" : currentValueReceived[0] || "",
            dataUuids: componentInstanceOutgoing.deviceDataMultiSelect ? toArray(currentValueReceived) : [],
            deviceName: currentValueQueued.deviceName || "",
            dataName: currentValueQueued.dataName || "",
            unit: currentValueQueued.unit || "",
            dataPoints: Array.isArray(currentValueQueued.dataPoints) ? toArray(currentValueQueued.dataPoints) : []
          }, componentInstanceOutgoing.devicePointVisible = true, componentInstanceOutgoing.outputDeviceTree.length) {
            iteratorStateAlternate.next = 9;
            break;
          }
          return iteratorStateAlternate.next = 9, componentInstanceOutgoing.loadOutputDeviceTree();
        case 9:
          if (!componentInstanceOutgoing.devicePointForm.deviceUuid || componentInstanceOutgoing.deviceOnlyBindingNode) {
            iteratorStateAlternate.next = 12;
            break;
          }
          return iteratorStateAlternate.next = 12, componentInstanceOutgoing.loadOutputDataPoints(componentInstanceOutgoing.devicePointForm.deviceUuid);
        case 12:
        case "end":
          return iteratorStateAlternate.stop();
      }
    }, resolveValueCandidate);
  }))();
}
export function loadOutputDeviceTree(this: DynamicValue) {
  var componentInstancePending = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueCaptured(this: DynamicValue) {
    var currentValueResolved: DynamicValue, currentValueSelected: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateBackup?: DynamicValue) {
      for (;;) switch (iteratorStateBackup.prev = iteratorStateBackup.next) {
        case 0:
          return componentInstancePending.deviceCatalogLoading = true, iteratorStateBackup.prev = 1, iteratorStateBackup.next = 4, monitorApi.monitorTree();
        case 4:
          currentValueResolved = iteratorStateBackup.sent;
          currentValueSelected = currentValueResolved.data && currentValueResolved.data.code === 0 && currentValueResolved.data.list || [];
          componentInstancePending.outputDeviceTree = componentInstancePending.prepareOutputDeviceTree(currentValueSelected);
        case 7:
          return iteratorStateBackup.prev = 7, componentInstancePending.deviceCatalogLoading = false, iteratorStateBackup.finish(7);
        case 10:
        case "end":
          return iteratorStateBackup.stop();
      }
    }, resolveValueCaptured, null, [[1,, 7, 10]]);
  }))();
}
export function prepareOutputDeviceTree(this: DynamicValue, fieldValuePrepared?: DynamicValue) {
  var componentInstancePreferred = this;
  return (fieldValuePrepared || []).map(function (this: DynamicValue, entryItemSecondaryCandidate?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItemSecondaryCandidate), {}, {
      selectable: Boolean(entryItemSecondaryCandidate.value && entryItemSecondaryCandidate.value.type === 1),
      children: componentInstancePreferred.prepareOutputDeviceTree(entryItemSecondaryCandidate.children || [])
    });
  });
}
export function findOutputDevice(this: DynamicValue, fieldValuePrimary?: DynamicValue, fieldValueQueued?: DynamicValue) {
  var currentValueShared: DynamicValue,
    computedValueSeptenary = createIterator(fieldValuePrimary || []);
  try {
    for (computedValueSeptenary.s(); !(currentValueShared = computedValueSeptenary.n()).done;) {
      var fieldValue = currentValueShared.value;
      if (fieldValue.key === fieldValueQueued) return fieldValue;
      var findOutputDeviceValueTertiary = this.findOutputDevice(fieldValue.children || [], fieldValueQueued);
      if (findOutputDeviceValueTertiary) return findOutputDeviceValueTertiary;
    }
  } catch (currentValueSource: DynamicValue) {
    computedValueSeptenary.e(currentValueSource);
  } finally {
    computedValueSeptenary.f();
  }
  return null;
}
export function selectOutputDevice(this: DynamicValue, fieldValueReceived?: DynamicValue) {
  var componentInstancePrepared = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueCombined(this: DynamicValue) {
    var currentValueStaged: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateCached?: DynamicValue) {
      for (;;) switch (iteratorStateCached.prev = iteratorStateCached.next) {
        case 0:
          if (currentValueStaged = componentInstancePrepared.findOutputDevice(componentInstancePrepared.outputDeviceTree, fieldValueReceived), componentInstancePrepared.devicePointForm = {
            deviceUuid: fieldValueReceived || "",
            dataUuid: "",
            dataUuids: [],
            deviceName: currentValueStaged ? currentValueStaged.text : "",
            dataName: "",
            unit: "",
            dataPoints: []
          }, componentInstancePrepared.outputDataPoints = [], !fieldValueReceived || componentInstancePrepared.deviceOnlyBindingNode) {
            iteratorStateCached.next = 6;
            break;
          }
          return iteratorStateCached.next = 6, componentInstancePrepared.loadOutputDataPoints(fieldValueReceived);
        case 6:
        case "end":
          return iteratorStateCached.stop();
      }
    }, resolveValueCombined);
  }))();
}
export function loadOutputDataPoints(this: DynamicValue, fieldValueResolved?: DynamicValue) {
  var componentInstancePrimary = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueCompact(this: DynamicValue) {
    var currentValueTarget: DynamicValue, currentValueTemporary: DynamicValue, currentValueUpdated: DynamicValue, currentValueValidated: DynamicValue, currentValueWorking: DynamicValue, currentValueSecondaryEntry: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateCandidate?: DynamicValue) {
      for (;;) switch (iteratorStateCandidate.prev = iteratorStateCandidate.next) {
        case 0:
          if (currentValueTarget = componentInstancePrimary.findOutputDevice(componentInstancePrimary.outputDeviceTree, fieldValueResolved)) {
            iteratorStateCandidate.next = 3;
            break;
          }
          return iteratorStateCandidate.abrupt("return");
        case 3:
          return currentValueTemporary = componentInstancePrimary.deviceDataMultiSelect ? toArray(componentInstancePrimary.devicePointForm.dataUuids || []) : componentInstancePrimary.devicePointForm.dataUuid ? [componentInstancePrimary.devicePointForm.dataUuid] : [], componentInstancePrimary.deviceCatalogLoading = true, iteratorStateCandidate.prev = 5, currentValueUpdated = currentValueTarget.value || {}, iteratorStateCandidate.next = 9, monitorApi.fetchMonitorRealData({
            uuid: fieldValueResolved,
            IsRemoveGW: Boolean(currentValueUpdated.IsRemoteGw),
            ProjectUuid: currentValueUpdated.ProjectUUID || ""
          });
        case 9:
          currentValueValidated = iteratorStateCandidate.sent;
          currentValueWorking = currentValueValidated.data && currentValueValidated.data.code === 0 && currentValueValidated.data.realData || [];
          componentInstancePrimary.outputDataPoints = currentValueWorking.map(function (this: DynamicValue, entryItemSecondaryContext?: DynamicValue) {
            return {
              dataUuid: entryItemSecondaryContext.mduid,
              name: entryItemSecondaryContext.name,
              value: entryItemSecondaryContext.value,
              unit: entryItemSecondaryContext.unit || ""
            };
          });
          currentValueSecondaryEntry = componentInstancePrimary.outputDataPoints.filter(function (this: DynamicValue, entryItemSecondaryReference?: DynamicValue) {
            return currentValueTemporary.includes(entryItemSecondaryReference.dataUuid);
          });
          componentInstancePrimary.devicePointForm = mergeRecords(mergeRecords({}, componentInstancePrimary.devicePointForm), {}, {
            deviceName: currentValueTarget.text,
            dataUuid: componentInstancePrimary.deviceDataMultiSelect ? "" : currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].dataUuid : "",
            dataUuids: componentInstancePrimary.deviceDataMultiSelect ? currentValueSecondaryEntry.map(function (this: DynamicValue, entryItemSecondarySummary?: DynamicValue) {
              return entryItemSecondarySummary.dataUuid;
            }) : [],
            dataName: currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].name : "",
            unit: currentValueSecondaryEntry[0] ? currentValueSecondaryEntry[0].unit : "",
            dataPoints: currentValueSecondaryEntry.map(function (this: DynamicValue, entryItemSecondaryDetail?: DynamicValue) {
              return {
                dataUuid: entryItemSecondaryDetail.dataUuid,
                dataName: entryItemSecondaryDetail.name,
                unit: entryItemSecondaryDetail.unit
              };
            })
          });
        case 14:
          return iteratorStateCandidate.prev = 14, componentInstancePrimary.deviceCatalogLoading = false, iteratorStateCandidate.finish(14);
        case 17:
        case "end":
          return iteratorStateCandidate.stop();
      }
    }, resolveValueCompact, null, [[5,, 14, 17]]);
  }))();
}
export function selectOutputPoint(this: DynamicValue, fieldValueSelected?: DynamicValue) {
  var selectedValueSecondarySnapshot = this.deviceDataMultiSelect ? Array.isArray(fieldValueSelected) ? fieldValueSelected : [] : fieldValueSelected ? [fieldValueSelected] : [],
    derivedListSeptenary = this.outputDataPoints.filter(function (this: DynamicValue, entryItemSecondaryPayload?: DynamicValue) {
      return selectedValueSecondarySnapshot.includes(entryItemSecondaryPayload.dataUuid);
    });
  this.devicePointForm = mergeRecords(mergeRecords({}, this.devicePointForm), {}, {
    dataUuid: this.deviceDataMultiSelect ? "" : selectedValueSecondarySnapshot[0] || "",
    dataUuids: this.deviceDataMultiSelect ? selectedValueSecondarySnapshot : [],
    dataName: derivedListSeptenary[0] ? derivedListSeptenary[0].name : "",
    unit: derivedListSeptenary[0] ? derivedListSeptenary[0].unit : "",
    dataPoints: derivedListSeptenary.map(function (this: DynamicValue, entryItemSecondaryResponse?: DynamicValue) {
      return {
        dataUuid: entryItemSecondaryResponse.dataUuid,
        dataName: entryItemSecondaryResponse.name,
        unit: entryItemSecondaryResponse.unit
      };
    })
  });
}
export function confirmDevicePoint(this: DynamicValue) {
  var devicePointFormValue = this.devicePointForm,
    selectedValueSecondaryHandle = this.deviceDataMultiSelect ? devicePointFormValue.dataUuids || [] : devicePointFormValue.dataUuid ? [devicePointFormValue.dataUuid] : [];
  if (!devicePointFormValue.deviceUuid || !this.deviceOnlyBindingNode && !selectedValueSecondaryHandle.length) return __message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
  __setProperty(this.nodeForm.configuration, "deviceUuid", devicePointFormValue.deviceUuid);
  this.deviceOnlyBindingNode ? (__deleteProperty(this.nodeForm.configuration, "dataUuid"), __deleteProperty(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (__setProperty(this.nodeForm.configuration, "dataUuids", toArray(selectedValueSecondaryHandle)), __deleteProperty(this.nodeForm.configuration, "dataUuid")) : (__setProperty(this.nodeForm.configuration, "dataUuid", selectedValueSecondaryHandle[0]), __deleteProperty(this.nodeForm.configuration, "dataUuids"));
  this.nodeForm.additionalInfo || __setProperty(this.nodeForm, "additionalInfo", {});
  __setProperty(this.nodeForm.additionalInfo, "deviceDataBinding", {
    deviceName: devicePointFormValue.deviceName,
    dataName: devicePointFormValue.dataName,
    unit: devicePointFormValue.unit,
    dataPoints: devicePointFormValue.dataPoints || []
  });
  this.nodeForm.additionalInfo.deviceOutputBinding && __deleteProperty(this.nodeForm.additionalInfo, "deviceOutputBinding");
  this.applyNodeForm();
  this.devicePointVisible = false;
}