import type { DynamicValue } from "@/types/dynamic";
import { copyProperties } from "@/utils/common/collection";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
export function normaliseParameterOptions(this: DynamicValue, mapValue?: DynamicValue) {
  return Array.isArray(mapValue) ? mapValue.map(function (this: DynamicValue, entryItemComputed?: DynamicValue) {
    return entryItemComputed && "object" === typeOfValue(entryItemComputed) ? entryItemComputed : {
      value: entryItemComputed,
      label: entryItemComputed
    };
  }) : [];
}
export function initialiseParameters(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueCompact = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    resultRecord: Record<string, DynamicValue> = {};
  this.parameterDefinitions.forEach(function (this: DynamicValue, entryItemContextual?: DynamicValue) {
    var selectedValueComputed = void 0 !== selectedValueCompact[entryItemContextual.name] ? selectedValueCompact[entryItemContextual.name] : void 0 !== entryItemContextual.defaultValue ? entryItemContextual.defaultValue : void 0 !== entryItemContextual.default ? entryItemContextual.default : entryItemContextual.value;
    "multiselect" === String(entryItemContextual.type || "").toLowerCase() && "string" == typeof selectedValueComputed ? resultRecord[entryItemContextual.name] = selectedValueComputed.split(/[,，\n]/).map(function (this: DynamicValue, entryItemCurrent?: DynamicValue) {
      return entryItemCurrent.trim();
    }).filter(Boolean) : resultRecord[entryItemContextual.name] = void 0 === selectedValueComputed ? "boolean" !== String(entryItemContextual.type || "").toLowerCase() && "" : selectedValueComputed;
  });
  this.parameters = resultRecord;
}
export function parameterizedQuery(this: DynamicValue) {
  var componentInstanceQuaternary = this;
  return Object.keys(this.parameters || {}).reduce(function (this: DynamicValue, accumulator?: DynamicValue, currentItem?: DynamicValue) {
    var currentItemValue = componentInstanceQuaternary.parameters[currentItem];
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
  var componentInstanceQuinary = this;
  return runAsync(getAsyncRuntime().mark(function resolveValueQuaternary(this: DynamicValue) {
    var currentValueAuxiliary: DynamicValue;
    return getAsyncRuntime().wrap(function (this: DynamicValue, iteratorStateSecondary?: DynamicValue) {
      for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
        case 0:
          return currentValueAuxiliary = componentInstanceQuinary.queryDialogSnapshot, iteratorStateSecondary.next = 3, componentInstanceQuinary.loadData();
        case 3:
          if (iteratorStateSecondary.t0 = iteratorStateSecondary.sent, !iteratorStateSecondary.t0) {
            iteratorStateSecondary.next = 6;
            break;
          }
          iteratorStateSecondary.t0 = componentInstanceQuinary.queryDialogSnapshot === currentValueAuxiliary;
        case 6:
          if (!iteratorStateSecondary.t0) {
            iteratorStateSecondary.next = 9;
            break;
          }
          componentInstanceQuinary.queryDialogSnapshot = null;
          componentInstanceQuinary.showQueryModal = false;
        case 9:
        case "end":
          return iteratorStateSecondary.stop();
      }
    }, resolveValueQuaternary);
  }))();
}