import type { DynamicValue } from "@/types/dynamic";
import { copyProperties } from "@/utils/common/collection";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
export function normaliseParameterOptions(this: DynamicValue, mapValue?: DynamicValue) {
  return Array.isArray(mapValue) ? mapValue.map(function (this: DynamicValue, entryItem) {
    return entryItem && "object" === typeOfValue(entryItem) ? entryItem : {
      value: entryItem,
      label: entryItem
    };
  }) : [];
}
export function initialiseParameters(this: DynamicValue) {
  var selectedValue = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    resultRecord: Record<string, DynamicValue> = {};
  this.parameterDefinitions.forEach(function (this: DynamicValue, entryItem) {
    var selectedValue = void 0 !== selectedValue[entryItem.name] ? selectedValue[entryItem.name] : void 0 !== entryItem.defaultValue ? entryItem.defaultValue : void 0 !== entryItem.default ? entryItem.default : entryItem.value;
    "multiselect" === String(entryItem.type || "").toLowerCase() && "string" == typeof selectedValue ? resultRecord[entryItem.name] = selectedValue.split(/[,，\n]/).map(function (this: DynamicValue, entryItem) {
      return entryItem.trim();
    }).filter(Boolean) : resultRecord[entryItem.name] = void 0 === selectedValue ? "boolean" !== String(entryItem.type || "").toLowerCase() && "" : selectedValue;
  });
  this.parameters = resultRecord;
}
export function parameterizedQuery(this: DynamicValue) {
  var componentInstance = this;
  return Object.keys(this.parameters || {}).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
    var currentItemValue = componentInstance.parameters[currentItem];
    return null == currentItemValue || "" === currentItemValue ? accumulator : mergeRecords(mergeRecords({}, accumulator), {}, copyProperties({}, currentItem, currentItemValue));
  }, mergeRecords({}, this.query));
}
export function openQueryDialog(this: DynamicValue) {
  this.queryDialogSnapshot = {
    query: JSON.parse(JSON.stringify(this.query)),
    parameters: JSON.parse(JSON.stringify(this.parameters))
  };
  this.showQueryModal = true;
}
export function cancelQueryDialog(this: DynamicValue) {
  this.loading && (this.dataGeneration += 1, this.loading = false);
  this.queryDialogSnapshot && (this.query = this.queryDialogSnapshot.query, this.parameters = this.queryDialogSnapshot.parameters);
  this.queryDialogSnapshot = null;
  this.showQueryModal = false;
}
export function applyQueryDialog(this: DynamicValue) {
  var componentInstance = this;
  return runTask(getTaskRuntime().mark(function resolveValue(this: DynamicValue) {
    var fieldValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return fieldValue = componentInstance.queryDialogSnapshot, loopCursor.next = 3, componentInstance.loadData();
        case 3:
          if (loopCursor.t0 = loopCursor.sent, !loopCursor.t0) {
            loopCursor.next = 6;
            break;
          }
          loopCursor.t0 = componentInstance.queryDialogSnapshot === fieldValue;
        case 6:
          if (!loopCursor.t0) {
            loopCursor.next = 9;
            break;
          }
          componentInstance.queryDialogSnapshot = null;
          componentInstance.showQueryModal = false;
        case 9:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue);
  }))();
}