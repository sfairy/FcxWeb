// any-boundary: extracted report query dialog logic
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
export function normaliseParameterOptions(this: any, mapValue?: any) {
      return Array.isArray(mapValue) ? mapValue.map(function(this: any, entryItemComputed?: any) {
        return entryItemComputed && "object" === typeofValue(entryItemComputed) ? entryItemComputed : {
          value: entryItemComputed,
          label: entryItemComputed
        };
      }) : [];
}
export function initialiseParameters(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueCompact = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        resultRecord: Record<string, any> = {};
      this.parameterDefinitions.forEach(function(this: any, entryItemContextual?: any) {
        var selectedValueComputed = void 0 !== selectedValueCompact[entryItemContextual.name] ? selectedValueCompact[entryItemContextual.name] : void 0 !== entryItemContextual.defaultValue ? entryItemContextual.defaultValue : void 0 !== entryItemContextual.default ? entryItemContextual.default : entryItemContextual.value;
        "multiselect" === String(entryItemContextual.type || "").toLowerCase() && "string" == typeof selectedValueComputed ? resultRecord[entryItemContextual.name] = selectedValueComputed.split(/[,，\n]/).map(function(this: any, entryItemCurrent?: any) {
          return entryItemCurrent.trim();
        }).filter(Boolean) : resultRecord[entryItemContextual.name] = void 0 === selectedValueComputed ? "boolean" !== String(entryItemContextual.type || "").toLowerCase() && "" : selectedValueComputed;
      });
      this.parameters = resultRecord;
}
export function parameterizedQuery(this: any) {
      var componentInstanceQuaternary = this;
      return Object.keys(this.parameters || {}).reduce(function(this: any, accumulator?: any, currentItem?: any) {
        var currentItemValue = componentInstanceQuaternary.parameters[currentItem];
        return null == currentItemValue || "" === currentItemValue ? accumulator : extendsHelper(extendsHelper({}, accumulator), {}, objectSpread({}, currentItem, currentItemValue));
      }, extendsHelper({}, this.query));
}
export function openQueryDialog(this: any) {
      this.queryDialogSnapshot = {
        query: JSON.parse(JSON.stringify(this.query)),
        parameters: JSON.parse(JSON.stringify(this.parameters))
      };
      this.showQueryModal = true;
}
export function cancelQueryDialog(this: any) {
      this.loading && (this.dataGeneration += 1, this.loading = false);
      this.queryDialogSnapshot && (this.query = this.queryDialogSnapshot.query, this.parameters = this.queryDialogSnapshot.parameters);
      this.queryDialogSnapshot = null;
      this.showQueryModal = false;
}
export function applyQueryDialog(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueAuxiliary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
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
