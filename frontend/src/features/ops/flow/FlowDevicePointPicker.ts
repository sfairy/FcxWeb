import type { DynamicValue } from "@/types/dynamic";
import { createIterator } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import * as monitorApi from "@/api/services/MonitorApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { setProperty as __setProperty, deleteProperty as __deleteProperty } from "@/utils/common/collection";
export function openDevicePointSelector(this: DynamicValue) {
  var componentInstanceOutgoing = this;
  return runTask(getTaskRuntime().mark(function resolveValueCandidate(this: DynamicValue) {
    var currentFieldValuePrepared: DynamicValue, currentFieldValuePrimary: DynamicValue, currentFieldValueQueued: DynamicValue, currentFieldValueReceived: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorAlternate?: DynamicValue) {
      for (;;) switch (loopCursorAlternate.prev = loopCursorAlternate.next) {
        case 0:
          if (currentFieldValuePrepared = componentInstanceOutgoing.nodeForm.configuration || {}, currentFieldValuePrimary = componentInstanceOutgoing.nodeForm.additionalInfo || {}, currentFieldValueQueued = currentFieldValuePrimary.deviceDataBinding || currentFieldValuePrimary.deviceOutputBinding || {}, currentFieldValueReceived = Array.isArray(currentFieldValuePrepared.dataUuids) ? currentFieldValuePrepared.dataUuids : currentFieldValuePrepared.dataUuid ? [currentFieldValuePrepared.dataUuid] : [], componentInstanceOutgoing.devicePointForm = {
            deviceUuid: currentFieldValuePrepared.deviceUuid || "",
            dataUuid: componentInstanceOutgoing.deviceDataMultiSelect ? "" : currentFieldValueReceived[0] || "",
            dataUuids: componentInstanceOutgoing.deviceDataMultiSelect ? toArray(currentFieldValueReceived) : [],
            deviceName: currentFieldValueQueued.deviceName || "",
            dataName: currentFieldValueQueued.dataName || "",
            unit: currentFieldValueQueued.unit || "",
            dataPoints: Array.isArray(currentFieldValueQueued.dataPoints) ? toArray(currentFieldValueQueued.dataPoints) : []
          }, componentInstanceOutgoing.devicePointVisible = true, componentInstanceOutgoing.outputDeviceTree.length) {
            loopCursorAlternate.next = 9;
            break;
          }
          return loopCursorAlternate.next = 9, componentInstanceOutgoing.loadOutputDeviceTree();
        case 9:
          if (!componentInstanceOutgoing.devicePointForm.deviceUuid || componentInstanceOutgoing.deviceOnlyBindingNode) {
            loopCursorAlternate.next = 12;
            break;
          }
          return loopCursorAlternate.next = 12, componentInstanceOutgoing.loadOutputDataPoints(componentInstanceOutgoing.devicePointForm.deviceUuid);
        case 12:
        case "end":
          return loopCursorAlternate.stop();
      }
    }, resolveValueCandidate);
  }))();
}
export function loadOutputDeviceTree(this: DynamicValue) {
  var componentInstancePending = this;
  return runTask(getTaskRuntime().mark(function resolveValueCaptured(this: DynamicValue) {
    var currentFieldValueResolved: DynamicValue, currentFieldValueSelected: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorBackup?: DynamicValue) {
      for (;;) switch (loopCursorBackup.prev = loopCursorBackup.next) {
        case 0:
          return componentInstancePending.deviceCatalogLoading = true, loopCursorBackup.prev = 1, loopCursorBackup.next = 4, monitorApi.monitorTree();
        case 4:
          currentFieldValueResolved = loopCursorBackup.sent;
          currentFieldValueSelected = currentFieldValueResolved.data && currentFieldValueResolved.data.code === 0 && currentFieldValueResolved.data.list || [];
          componentInstancePending.outputDeviceTree = componentInstancePending.prepareOutputDeviceTree(currentFieldValueSelected);
        case 7:
          return loopCursorBackup.prev = 7, componentInstancePending.deviceCatalogLoading = false, loopCursorBackup.finish(7);
        case 10:
        case "end":
          return loopCursorBackup.stop();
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
  var currentFieldValueShared: DynamicValue,
    computedValueSeptenary = createIterator(fieldValuePrimary || []);
  try {
    for (computedValueSeptenary.s(); !(currentFieldValueShared = computedValueSeptenary.n()).done;) {
      var fieldValue = currentFieldValueShared.value;
      if (fieldValue.key === fieldValueQueued) return fieldValue;
      var findOutputDeviceValueTertiary = this.findOutputDevice(fieldValue.children || [], fieldValueQueued);
      if (findOutputDeviceValueTertiary) return findOutputDeviceValueTertiary;
    }
  } catch (currentFieldValueSource: DynamicValue) {
    computedValueSeptenary.e(currentFieldValueSource);
  } finally {
    computedValueSeptenary.f();
  }
  return null;
}
export function selectOutputDevice(this: DynamicValue, fieldValueReceived?: DynamicValue) {
  var componentInstancePrepared = this;
  return runTask(getTaskRuntime().mark(function resolveValueCombined(this: DynamicValue) {
    var currentFieldValueStaged: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCached?: DynamicValue) {
      for (;;) switch (loopCursorCached.prev = loopCursorCached.next) {
        case 0:
          if (currentFieldValueStaged = componentInstancePrepared.findOutputDevice(componentInstancePrepared.outputDeviceTree, fieldValueReceived), componentInstancePrepared.devicePointForm = {
            deviceUuid: fieldValueReceived || "",
            dataUuid: "",
            dataUuids: [],
            deviceName: currentFieldValueStaged ? currentFieldValueStaged.text : "",
            dataName: "",
            unit: "",
            dataPoints: []
          }, componentInstancePrepared.outputDataPoints = [], !fieldValueReceived || componentInstancePrepared.deviceOnlyBindingNode) {
            loopCursorCached.next = 6;
            break;
          }
          return loopCursorCached.next = 6, componentInstancePrepared.loadOutputDataPoints(fieldValueReceived);
        case 6:
        case "end":
          return loopCursorCached.stop();
      }
    }, resolveValueCombined);
  }))();
}
export function loadOutputDataPoints(this: DynamicValue, fieldValueResolved?: DynamicValue) {
  var componentInstancePrimary = this;
  return runTask(getTaskRuntime().mark(function resolveValueCompact(this: DynamicValue) {
    var currentFieldValueTarget: DynamicValue, currentFieldValueTemporary: DynamicValue, currentFieldValueUpdated: DynamicValue, currentFieldValueValidated: DynamicValue, currentFieldValueWorking: DynamicValue, currentFieldValueSecondaryEntry: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorCandidate?: DynamicValue) {
      for (;;) switch (loopCursorCandidate.prev = loopCursorCandidate.next) {
        case 0:
          if (currentFieldValueTarget = componentInstancePrimary.findOutputDevice(componentInstancePrimary.outputDeviceTree, fieldValueResolved)) {
            loopCursorCandidate.next = 3;
            break;
          }
          return loopCursorCandidate.abrupt("return");
        case 3:
          return currentFieldValueTemporary = componentInstancePrimary.deviceDataMultiSelect ? toArray(componentInstancePrimary.devicePointForm.dataUuids || []) : componentInstancePrimary.devicePointForm.dataUuid ? [componentInstancePrimary.devicePointForm.dataUuid] : [], componentInstancePrimary.deviceCatalogLoading = true, loopCursorCandidate.prev = 5, currentFieldValueUpdated = currentFieldValueTarget.value || {}, loopCursorCandidate.next = 9, monitorApi.fetchMonitorRealData({
            uuid: fieldValueResolved,
            IsRemoveGW: Boolean(currentFieldValueUpdated.IsRemoteGw),
            ProjectUuid: currentFieldValueUpdated.ProjectUUID || ""
          });
        case 9:
          currentFieldValueValidated = loopCursorCandidate.sent;
          currentFieldValueWorking = currentFieldValueValidated.data && currentFieldValueValidated.data.code === 0 && currentFieldValueValidated.data.realData || [];
          componentInstancePrimary.outputDataPoints = currentFieldValueWorking.map(function (this: DynamicValue, entryItemSecondaryContext?: DynamicValue) {
            return {
              dataUuid: entryItemSecondaryContext.mduid,
              name: entryItemSecondaryContext.name,
              value: entryItemSecondaryContext.value,
              unit: entryItemSecondaryContext.unit || ""
            };
          });
          currentFieldValueSecondaryEntry = componentInstancePrimary.outputDataPoints.filter(function (this: DynamicValue, entryItemSecondaryReference?: DynamicValue) {
            return currentFieldValueTemporary.includes(entryItemSecondaryReference.dataUuid);
          });
          componentInstancePrimary.devicePointForm = mergeRecords(mergeRecords({}, componentInstancePrimary.devicePointForm), {}, {
            deviceName: currentFieldValueTarget.text,
            dataUuid: componentInstancePrimary.deviceDataMultiSelect ? "" : currentFieldValueSecondaryEntry[0] ? currentFieldValueSecondaryEntry[0].dataUuid : "",
            dataUuids: componentInstancePrimary.deviceDataMultiSelect ? currentFieldValueSecondaryEntry.map(function (this: DynamicValue, entryItemSecondarySummary?: DynamicValue) {
              return entryItemSecondarySummary.dataUuid;
            }) : [],
            dataName: currentFieldValueSecondaryEntry[0] ? currentFieldValueSecondaryEntry[0].name : "",
            unit: currentFieldValueSecondaryEntry[0] ? currentFieldValueSecondaryEntry[0].unit : "",
            dataPoints: currentFieldValueSecondaryEntry.map(function (this: DynamicValue, entryItemSecondaryDetail?: DynamicValue) {
              return {
                dataUuid: entryItemSecondaryDetail.dataUuid,
                dataName: entryItemSecondaryDetail.name,
                unit: entryItemSecondaryDetail.unit
              };
            })
          });
        case 14:
          return loopCursorCandidate.prev = 14, componentInstancePrimary.deviceCatalogLoading = false, loopCursorCandidate.finish(14);
        case 17:
        case "end":
          return loopCursorCandidate.stop();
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