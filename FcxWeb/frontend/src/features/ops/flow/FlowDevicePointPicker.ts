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
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = componentInstance.nodeForm.configuration || {}, fieldValue2 = componentInstance.nodeForm.additionalInfo || {}, fieldValue3 = fieldValue2.deviceDataBinding || fieldValue2.deviceOutputBinding || {}, fieldValue4 = Array.isArray(fieldValue.dataUuids) ? fieldValue.dataUuids : fieldValue.dataUuid ? [fieldValue.dataUuid] : [], componentInstance.devicePointForm = {
            deviceUuid: fieldValue.deviceUuid || "",
            dataUuid: componentInstance.deviceDataMultiSelect ? "" : fieldValue4[0] || "",
            dataUuids: componentInstance.deviceDataMultiSelect ? toArray(fieldValue4) : [],
            deviceName: fieldValue3.deviceName || "",
            dataName: fieldValue3.dataName || "",
            unit: fieldValue3.unit || "",
            dataPoints: Array.isArray(fieldValue3.dataPoints) ? toArray(fieldValue3.dataPoints) : []
          }, componentInstance.devicePointVisible = true, componentInstance.outputDeviceTree.length) {
            loopCursor.next = 9;
            break;
          }
          return loopCursor.next = 9, componentInstance.loadOutputDeviceTree();
        case 9:
          if (!componentInstance.devicePointForm.deviceUuid || componentInstance.deviceOnlyBindingNode) {
            loopCursor.next = 12;
            break;
          }
          return loopCursor.next = 12, componentInstance.loadOutputDataPoints(componentInstance.devicePointForm.deviceUuid);
        case 12:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function loadOutputDeviceTree(this: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue, fieldValue2: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return componentInstance.deviceCatalogLoading = true, loopCursor.prev = 1, loopCursor.next = 4, monitorApi.monitorTree();
        case 4:
          fieldValue = loopCursor.sent;
          fieldValue2 = fieldValue.data && fieldValue.data.code === 0 && fieldValue.data.list || [];
          componentInstance.outputDeviceTree = componentInstance.prepareOutputDeviceTree(fieldValue2);
        case 7:
          return loopCursor.prev = 7, componentInstance.deviceCatalogLoading = false, loopCursor.finish(7);
        case 10:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[1,, 7, 10]]);
  }))();
}
export function prepareOutputDeviceTree(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return (fieldValue || []).map(function (this: DynamicValue, entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      selectable: Boolean(entryItem.value && entryItem.value.type === 1),
      children: componentInstance.prepareOutputDeviceTree(entryItem.children || [])
    });
  });
}
export function findOutputDevice(this: DynamicValue, fieldValue3?: DynamicValue, fieldValue4?: DynamicValue) {
  var fieldValue2: DynamicValue,
    computedValue: DynamicValue = createIterator(fieldValue3 || []);
  try {
    for (computedValue.s(); !(fieldValue2 = computedValue.n()).done;) {
      var fieldValue: DynamicValue = fieldValue2.value;
      if (fieldValue.key === fieldValue4) return fieldValue;
      var findOutputDeviceValue: DynamicValue = this.findOutputDevice(fieldValue.children || [], fieldValue4);
      if (findOutputDeviceValue) return findOutputDeviceValue;
    }
  } catch (fieldValueSource) {
    computedValue.e(fieldValueSource);
  } finally {
    computedValue.f();
  }
  return null;
}
export function selectOutputDevice(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValue = componentInstance.findOutputDevice(componentInstance.outputDeviceTree, fieldValue), componentInstance.devicePointForm = {
            deviceUuid: fieldValue || "",
            dataUuid: "",
            dataUuids: [],
            deviceName: fieldValue ? fieldValue.text : "",
            dataName: "",
            unit: "",
            dataPoints: []
          }, componentInstance.outputDataPoints = [], !fieldValue || componentInstance.deviceOnlyBindingNode) {
            loopCursor.next = 6;
            break;
          }
          return loopCursor.next = 6, componentInstance.loadOutputDataPoints(fieldValue);
        case 6:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}
export function loadOutputDataPoints(this: DynamicValue, fieldValue?: DynamicValue) {
  var componentInstance: DynamicValue = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValueTarget: DynamicValue, fieldValue: DynamicValue, fieldValue2: DynamicValue, fieldValue3: DynamicValue, fieldValue4: DynamicValue, fieldValueEntry: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (fieldValueTarget = componentInstance.findOutputDevice(componentInstance.outputDeviceTree, fieldValue)) {
            loopCursor.next = 3;
            break;
          }
          return loopCursor.abrupt("return");
        case 3:
          return fieldValue = componentInstance.deviceDataMultiSelect ? toArray(componentInstance.devicePointForm.dataUuids || []) : componentInstance.devicePointForm.dataUuid ? [componentInstance.devicePointForm.dataUuid] : [], componentInstance.deviceCatalogLoading = true, loopCursor.prev = 5, fieldValue2 = fieldValueTarget.value || {}, loopCursor.next = 9, monitorApi.fetchMonitorRealData({
            uuid: fieldValue,
            IsRemoveGW: Boolean(fieldValue2.IsRemoteGw),
            ProjectUuid: fieldValue2.ProjectUUID || ""
          });
        case 9:
          fieldValue3 = loopCursor.sent;
          fieldValue4 = fieldValue3.data && fieldValue3.data.code === 0 && fieldValue3.data.realData || [];
          componentInstance.outputDataPoints = fieldValue4.map(function (this: DynamicValue, entryItemContext?: DynamicValue) {
            return {
              dataUuid: entryItemContext.mduid,
              name: entryItemContext.name,
              value: entryItemContext.value,
              unit: entryItemContext.unit || ""
            };
          });
          fieldValueEntry = componentInstance.outputDataPoints.filter(function (this: DynamicValue, entryItemReference?: DynamicValue) {
            return fieldValue.includes(entryItemReference.dataUuid);
          });
          componentInstance.devicePointForm = mergeRecords(mergeRecords({}, componentInstance.devicePointForm), {}, {
            deviceName: fieldValueTarget.text,
            dataUuid: componentInstance.deviceDataMultiSelect ? "" : fieldValueEntry[0] ? fieldValueEntry[0].dataUuid : "",
            dataUuids: componentInstance.deviceDataMultiSelect ? fieldValueEntry.map(function (this: DynamicValue, entryItemSummary?: DynamicValue) {
              return entryItemSummary.dataUuid;
            }) : [],
            dataName: fieldValueEntry[0] ? fieldValueEntry[0].name : "",
            unit: fieldValueEntry[0] ? fieldValueEntry[0].unit : "",
            dataPoints: fieldValueEntry.map(function (this: DynamicValue, entryItemDetail?: DynamicValue) {
              return {
                dataUuid: entryItemDetail.dataUuid,
                dataName: entryItemDetail.name,
                unit: entryItemDetail.unit
              };
            })
          });
        case 14:
          return loopCursor.prev = 14, componentInstance.deviceCatalogLoading = false, loopCursor.finish(14);
        case 17:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[5,, 14, 17]]);
  }))();
}
export function selectOutputPoint(this: DynamicValue, fieldValue?: DynamicValue) {
  var selectedValue: DynamicValue = this.deviceDataMultiSelect ? Array.isArray(fieldValue) ? fieldValue : [] : fieldValue ? [fieldValue] : [],
    derivedList: DynamicValue = this.outputDataPoints.filter(function (this: DynamicValue, entryItemPayload?: DynamicValue) {
      return selectedValue.includes(entryItemPayload.dataUuid);
    });
  this.devicePointForm = mergeRecords(mergeRecords({}, this.devicePointForm), {}, {
    dataUuid: this.deviceDataMultiSelect ? "" : selectedValue[0] || "",
    dataUuids: this.deviceDataMultiSelect ? selectedValue : [],
    dataName: derivedList[0] ? derivedList[0].name : "",
    unit: derivedList[0] ? derivedList[0].unit : "",
    dataPoints: derivedList.map(function (this: DynamicValue, entryItemResponse?: DynamicValue) {
      return {
        dataUuid: entryItemResponse.dataUuid,
        dataName: entryItemResponse.name,
        unit: entryItemResponse.unit
      };
    })
  });
}
export function confirmDevicePoint(this: DynamicValue) {
  var devicePointFormValue: DynamicValue = this.devicePointForm,
    selectedValueHandle: DynamicValue = this.deviceDataMultiSelect ? devicePointFormValue.dataUuids || [] : devicePointFormValue.dataUuid ? [devicePointFormValue.dataUuid] : [];
  if (!devicePointFormValue.deviceUuid || !this.deviceOnlyBindingNode && !selectedValueHandle.length) return __message.warning(this.$t(this.deviceOnlyBindingNode ? "FlowManager.deviceRequired" : "FlowManager.dataPointRequired"));
  __setProperty(this.nodeForm.configuration, "deviceUuid", devicePointFormValue.deviceUuid);
  this.deviceOnlyBindingNode ? (__deleteProperty(this.nodeForm.configuration, "dataUuid"), __deleteProperty(this.nodeForm.configuration, "dataUuids")) : this.deviceDataMultiSelect ? (__setProperty(this.nodeForm.configuration, "dataUuids", toArray(selectedValueHandle)), __deleteProperty(this.nodeForm.configuration, "dataUuid")) : (__setProperty(this.nodeForm.configuration, "dataUuid", selectedValueHandle[0]), __deleteProperty(this.nodeForm.configuration, "dataUuids"));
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