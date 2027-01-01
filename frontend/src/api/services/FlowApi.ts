// Recovered webpack module a069 from chunk-2d2073e8.
// Extracted shared module a069
import type { DynamicValue } from "@/types/dynamic";
import { toArray } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as routes from "@/constants/Routes";
import * as request from "@/api/services/Request";
import { toPair } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import { aiToolsRecord, itemListSecondary, itemListTertiary, itemListQuaternary, valueMap, selectedValue, selectedValueSecondary, valueSet, groupActionRecord } from "@/data/flow/FlowComponentMeta";
function entriesResult(itemValue?: DynamicValue, currentValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  if (!currentValue || "object" !== typeOfValue(currentValue) || Array.isArray(currentValue)) return void 0 === currentValue ? itemValue : currentValue;
  var computedValueSecondary: DynamicValue = mergeRecords({}, itemValue || {});
  return Object.entries(currentValue).forEach(function (entryItem?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var computedValueTertiary: DynamicValue = toPair(entryItem, 2),
      memberValue: DynamicValue = computedValueTertiary[0],
      memberValueSecondary: DynamicValue = computedValueTertiary[1];
    computedValueSecondary[memberValue] = memberValueSecondary && "object" === typeOfValue(memberValueSecondary) && !Array.isArray(memberValueSecondary) ? entriesResult(computedValueSecondary[memberValue], memberValueSecondary) : memberValueSecondary;
  }), computedValueSecondary;
}
function resolveValue(componentValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueTertiary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    computedValueQuaternary: DynamicValue = mergeRecords({}, componentValue);
  ["type", "widget", "ref", "tableColumn", "placeholder", "hide", "rows", "caseType", "refCanvasEndpoints", "showWhenRef", "strategy", "providerType", "unique"].forEach(function (entryItemSecondary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    void 0 !== selectedValueTertiary[entryItemSecondary] && (computedValueQuaternary[entryItemSecondary] = selectedValueTertiary[entryItemSecondary]);
  });
  selectedValueTertiary.label && (computedValueQuaternary.labelCn = selectedValueTertiary.label);
  selectedValueTertiary.desc && (computedValueQuaternary.descCn = selectedValueTertiary.desc);
  selectedValueTertiary.component && (computedValueQuaternary.component = entriesResult(componentValue.component, selectedValueTertiary.component));
  selectedValueTertiary.rules && (computedValueQuaternary.rules = selectedValueTertiary.rules);
  void 0 !== selectedValueTertiary.defaultValue && (computedValueQuaternary.defaultValue = selectedValueTertiary.defaultValue);
  void 0 !== selectedValueTertiary.group && (computedValueQuaternary.group = selectedValueTertiary.group);
  void 0 !== selectedValueTertiary.dependsOn && (computedValueQuaternary.dependsOn = selectedValueTertiary.dependsOn);
  void 0 !== selectedValueTertiary.disabled && (computedValueQuaternary.disabled = selectedValueTertiary.disabled);
  void 0 !== selectedValueTertiary.required && (computedValueQuaternary.required = selectedValueTertiary.required);
  !computedValueQuaternary.rules && /int/i.test(computedValueQuaternary.type || "") && (computedValueQuaternary.rules = [{
    type: "number",
    message: "必须是数值类型"
  }]);
  !computedValueQuaternary.rules && /float/i.test(computedValueQuaternary.type || "") && (computedValueQuaternary.rules = [{
    pattern: "^-?\\d+(\\.\\d+)?$",
    message: "必须是浮点类型"
  }]);
  var selectedValueQuaternary: DynamicValue = Array.isArray(selectedValueTertiary.fields) ? selectedValueTertiary.fields : null;
  if (componentValue.fields || selectedValueQuaternary) {
    var selectedValueQuinary: DynamicValue = componentValue.fields && componentValue.fields.length ? componentValue.fields : selectedValueQuaternary;
    computedValueQuaternary.fields = function (fieldValue?: DynamicValue, itemIndex?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return (fieldValue || []).map(function (entryItemTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        return resolveValue(entryItemTertiary, itemIndex && itemIndex[entryItemTertiary.name]);
      });
    }(selectedValueQuinary, selectedValueTertiary);
  }
  return computedValueQuaternary;
}
function entriesResultSecondary(entryValue?: DynamicValue, dataValue?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var derivedList: DynamicValue = (entryValue || []).map(function (entryItemQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return resolveValue(entryItemQuaternary, dataValue && dataValue[entryItemQuaternary.name]);
    }),
    valueSetSecondary: DynamicValue = new Set(derivedList.map(function (entryItemQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return entryItemQuinary.name;
    }));
  return Object.entries(dataValue || {}).forEach(function (entryItemSenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var computedValueQuinary: DynamicValue = toPair(entryItemSenary, 2),
      memberValueTertiary: DynamicValue = computedValueQuinary[0],
      memberValueQuaternary: DynamicValue = computedValueQuinary[1];
    if (!valueSetSecondary.has(memberValueTertiary)) {
      var computedValueSenary: DynamicValue = function (optionValue?: DynamicValue, recordItem?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        if (!recordItem || "object" !== typeOfValue(recordItem) || Array.isArray(recordItem) || !recordItem.component) return null;
        var entityRecord: DynamicValue = {
          name: optionValue,
          type: recordItem.type || "string",
          label: recordItem.label || optionValue,
          desc: recordItem.desc || ""
        };
        return ["defaultValue", "rules", "required", "disabled", "group", "dependsOn", "fields", "component"].forEach(function (entryItemSeptenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          void 0 !== recordItem[entryItemSeptenary] && (entityRecord[entryItemSeptenary] = recordItem[entryItemSeptenary]);
        }), resolveValue(entityRecord, recordItem);
      }(memberValueTertiary, memberValueQuaternary);
      computedValueSenary && derivedList.push(computedValueSenary);
    }
  }), derivedList;
}
function isArrayResult(inputValue?: DynamicValue, resultValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueSenary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
  return (resultValue || []).map(function (entryItemOctonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var localValue: DynamicValue,
      currentValueSecondary: DynamicValue,
      currentValueTertiary: DynamicValue,
      currentValueQuaternary: DynamicValue,
      selectedValueSeptenary: DynamicValue = selectedValueSenary ? "".concat(selectedValueSenary, ".").concat(entryItemOctonary.name) : entryItemOctonary.name,
      currentValueQuinary: DynamicValue = (localValue = inputValue, currentValueSecondary = entryItemOctonary.name, currentValueQuaternary = (currentValueTertiary = aiToolsRecord && aiToolsRecord[localValue]) && currentValueTertiary[currentValueSecondary], (Array.isArray(currentValueQuaternary) && currentValueQuaternary.length ? currentValueQuaternary.map(function (entryItemNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        return "object" === typeOfValue(entryItemNonary) ? entryItemNonary : {
          label: entryItemNonary,
          value: entryItemNonary
        };
      }) : null) || function (cellValue?: DynamicValue, itemIndexSecondary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        var selectedValueNonary: DynamicValue = groupActionRecord[cellValue] && groupActionRecord[cellValue][itemIndexSecondary];
        return Array.isArray(selectedValueNonary) && selectedValueNonary.length ? selectedValueNonary.map(function (entryItemDenary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          return "object" === typeOfValue(entryItemDenary) ? entryItemDenary : {
            label: String(entryItemDenary),
            value: entryItemDenary
          };
        }) : null;
      }(inputValue, selectedValueSeptenary) || function (rowValue?: DynamicValue, itemIndexTertiary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        if (!["x/opcuaRead", "x/opcuaWrite"].includes(rowValue)) return null;
        var selectedValueDenary: DynamicValue = selectedValueSecondary["endpoint/opcua"] && selectedValueSecondary["endpoint/opcua"][itemIndexTertiary],
          selectedValueAuxiliary: DynamicValue = selectedValueDenary && selectedValueDenary.component && selectedValueDenary.component.options;
        return Array.isArray(selectedValueAuxiliary) && selectedValueAuxiliary.length ? selectedValueAuxiliary : null;
      }(inputValue, selectedValueSeptenary)),
      selectedValueOctonary: DynamicValue = currentValueQuinary ? mergeRecords(mergeRecords({}, entryItemOctonary), {}, {
        component: entriesResult(entryItemOctonary.component, {
          type: "select",
          filterable: true,
          allowCreate: valueSet.has("".concat(inputValue, ".").concat(selectedValueSeptenary)),
          multiple: false,
          options: currentValueQuinary
        })
      }) : entryItemOctonary;
    return Array.isArray(selectedValueOctonary.fields) && selectedValueOctonary.fields.length && (selectedValueOctonary = mergeRecords(mergeRecords({}, selectedValueOctonary), {}, {
      fields: isArrayResult(inputValue, selectedValueOctonary.fields, selectedValueSeptenary)
    })), selectedValueOctonary;
  });
}
function extendsHelperResult(payloadValue?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return (payloadValue || []).map(function (entryItemAuxiliary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    var getValue: DynamicValue = valueMap.get(entryItemAuxiliary.type);
    if (!getValue) return entryItemAuxiliary;
    var currentValueSenary: DynamicValue,
      currentValueSeptenary: DynamicValue,
      currentValueOctonary: DynamicValue,
      selectedValueAlternate: DynamicValue = getValue.componentKind || entryItemAuxiliary.componentKind,
      selectedValueBackup: DynamicValue = function (fieldValueSecondary?: DynamicValue, itemIndexQuaternary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        return "ec" === itemIndexQuaternary ? selectedValueSecondary[fieldValueSecondary] : selectedValue[fieldValueSecondary];
      }(entryItemAuxiliary.type, selectedValueAlternate) || {},
      currentValueNonary: DynamicValue = (currentValueSenary = getValue.router || entryItemAuxiliary.routerForm, currentValueSeptenary = selectedValueBackup.router, currentValueOctonary = entriesResult(currentValueSenary || {}, currentValueSeptenary || {}), ["from", "to"].forEach(function (entryItemAlternate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        var selectedValueCompact: DynamicValue = currentValueSenary && currentValueSenary[entryItemAlternate],
          selectedValueComputed: DynamicValue = currentValueSeptenary && currentValueSeptenary[entryItemAlternate];
        (selectedValueCompact || selectedValueComputed) && (currentValueOctonary[entryItemAlternate] = currentValueOctonary[entryItemAlternate] || {}, ["path", "desc", "inputSchema"].forEach(function (entryItemBackup?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          var selectedValueContextual: DynamicValue = selectedValueCompact && selectedValueCompact[entryItemBackup],
            selectedValueCurrent: DynamicValue = selectedValueComputed && selectedValueComputed[entryItemBackup];
          if (selectedValueContextual || selectedValueCurrent) {
            var item14Value: DynamicValue = ({ path: "Path", desc: "Description", inputSchema: "Input JSON Schema" } as Record<string, DynamicValue>)[entryItemBackup];
            currentValueOctonary[entryItemAlternate][entryItemBackup] = resolveValue(mergeRecords(mergeRecords({}, selectedValueContextual || {
              name: entryItemBackup,
              type: "string",
              label: item14Value,
              desc: ""
            }), {}, {
              name: selectedValueContextual && selectedValueContextual.name || entryItemBackup
            }), selectedValueCurrent || {});
          }
        }));
      }), currentValueSenary && currentValueSenary.params && (currentValueOctonary.params = resolveValue(mergeRecords(mergeRecords({}, currentValueSenary.params), {}, {
        name: currentValueSenary.params.name || "params"
      }), currentValueSeptenary && currentValueSeptenary.params || {})), currentValueOctonary);
    selectedValueBackup.router && selectedValueBackup.router.hide && (currentValueNonary = entriesResult(currentValueNonary, {
      hide: true
    }));
    "ec" === selectedValueAlternate && aiToolsRecord && aiToolsRecord.endpoints && (currentValueNonary = entriesResult(currentValueNonary || {}, {
      options: aiToolsRecord.endpoints
    }));
    var selectedValueCached: DynamicValue = selectedValueBackup.relationTypes || getValue.relationTypes || entryItemAuxiliary.relationTypes,
      selectedValueCandidate: DynamicValue = Array.isArray(selectedValueCached) ? selectedValueCached.map(function (entryItemCached?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        return "object" === typeOfValue(entryItemCached) ? entryItemCached.value : entryItemCached;
      }).filter(Boolean) : selectedValueCached,
      selectedValueCaptured: DynamicValue = Array.isArray(selectedValueCached) ? selectedValueCached.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        return currentItem && "object" === typeOfValue(currentItem) && null != currentItem.value && null != currentItem.label && (accumulator[currentItem.value] = currentItem.label), accumulator;
      }, {}) : {},
      reduceValue: DynamicValue = Object.entries(selectedValueBackup).reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        var computedValueOctonary: DynamicValue = toPair(currentItemSecondary, 2),
          memberValueQuinary: DynamicValue = computedValueOctonary[0],
          memberValueSenary: DynamicValue = computedValueOctonary[1];
        return ["fields", "relationTypes", "label", "desc"].includes(memberValueQuinary) || memberValueSenary && "object" === typeOfValue(memberValueSenary) && !Array.isArray(memberValueSenary) && memberValueQuinary in (getValue.fields || []).reduce(function (accumulatorTertiary?: DynamicValue, currentItemTertiary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          return accumulatorTertiary[currentItemTertiary.name] = true, accumulatorTertiary;
        }, {}) || (accumulatorSecondary[memberValueQuinary] = memberValueSenary), accumulatorSecondary;
      }, {}),
      computedValueSeptenary: DynamicValue = isArrayResult(entryItemAuxiliary.type, entriesResultSecondary(getValue.fields, selectedValueBackup));
    if (!computedValueSeptenary.some(function (entryItemCandidate?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return "provider" === entryItemCandidate.name;
    }) && computedValueSeptenary.some(function (entryItemCaptured?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return "url" === entryItemCaptured.name;
    }) && computedValueSeptenary.some(function (entryItemCombined?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return "model" === entryItemCombined.name;
    })) {
      var findIndexValue: DynamicValue = computedValueSeptenary.findIndex(function (entryItemCompact?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          return "url" === entryItemCompact.name;
        }),
        selectedValueCombined: DynamicValue = "embedding" === (selectedValueBackup.provider && selectedValueBackup.provider.providerType) ? itemListQuaternary : itemListTertiary;
      computedValueSeptenary.splice(findIndexValue, 0, {
        name: "provider",
        type: "string",
        label: "Provider",
        labelCn: "AI服务商",
        desc: "",
        component: {
          type: "select",
          filterable: false,
          allowCreate: false,
          multiple: false,
          clearable: true,
          options: [{
            label: "自定义",
            value: "custom"
          }].concat(toArray((selectedValueCombined || []).map(function (entryItemComputed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
            return {
              label: entryItemComputed.label,
              value: entryItemComputed.id
            };
          })))
        }
      });
    }
    return mergeRecords(mergeRecords(mergeRecords(mergeRecords({}, entryItemAuxiliary), getValue), reduceValue), {}, {
      category: entryItemAuxiliary.category || getValue.category,
      sourceCategory: entryItemAuxiliary.sourceCategory || getValue.category,
      componentKind: selectedValueAlternate,
      labelCn: selectedValueBackup.label || entryItemAuxiliary.labelCn,
      descCn: selectedValueBackup.desc || entryItemAuxiliary.descCn,
      routerForm: currentValueNonary,
      unsafe: entryItemAuxiliary.unsafe,
      relationTypes: selectedValueCandidate,
      relationTypeLabels: selectedValueCaptured,
      toolOptions: aiToolsRecord && aiToolsRecord["ai/tools"] && aiToolsRecord["ai/tools"].tools || itemListSecondary || [],
      aiProviders: itemListTertiary || [],
      aiEmbeddingProviders: itemListQuaternary || [],
      fields: computedValueSeptenary
    });
  });
}
var handleAction: DynamicValue = function (_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  return request.request(routes.FLOWLIST, request.httpMethods.POST);
};
async function flowComponents(_extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var currentValueAuxiliary: DynamicValue, currentValueAlternate: DynamicValue, currentValueBackup: DynamicValue, currentValueCached: DynamicValue, currentValueCandidate: DynamicValue, currentValueCaptured: DynamicValue, currentValueCombined: DynamicValue, currentValueCompact: DynamicValue, currentValueComputed: DynamicValue, currentValueContextual: DynamicValue, currentValueCurrent: DynamicValue, currentValueDerived: DynamicValue;
  const currentValueDenary: DynamicValue = await request.request(routes.FLOWCOMPONENTS, request.httpMethods.POST);
  return currentValueAuxiliary = currentValueDenary.data && Array.isArray(currentValueDenary.data.data) ? currentValueDenary.data.data : [], currentValueAlternate = extendsHelperResult(currentValueAuxiliary), currentValueBackup = currentValueAlternate.find(function (entryItemContextual?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return "ism/deviceOutput" === entryItemContextual.type;
  }) || {}, currentValueCached = (currentValueBackup.fields || [{
    name: "deviceUuid",
    type: "string",
    label: "Device UUID",
    required: true
  }, {
    name: "dataUuid",
    type: "string",
    label: "Data point UUID",
    required: true
  }]).filter(function (entryItemCurrent?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return ["deviceUuid", "dataUuid"].includes(entryItemCurrent.name);
  }).map(function (entryItemDerived?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return mergeRecords({}, entryItemDerived);
  }), currentValueCandidate = currentValueCached.find(function (entryItemDetailed?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return "deviceUuid" === entryItemDetailed.name;
  }) || {
    name: "deviceUuid",
    type: "string",
    label: "Device UUID",
    required: true
  }, currentValueCaptured = [mergeRecords({}, currentValueCandidate), {
    name: "dataUuids",
    type: "[]string",
    label: "Data point UUIDs",
    required: true
  }], currentValueCombined = [{
    type: "exprFilter",
    category: "filter",
    label: "Condition",
    desc: "Evaluate a boolean expression and route to True or False",
    fields: [{
      name: "expr",
      type: "string",
      label: "Expression",
      required: true,
      rules: [{
        required: true,
        message: "This field is required"
      }],
      defaultValue: "msg.value > 80"
    }],
    relationTypes: ["True", "False", "Failure"]
  }, {
    type: "ism/deviceInput",
    label: "Device data input",
    desc: "Receive real-time data from selected ISM device data points",
    fields: currentValueCaptured,
    notInput: true
  }, {
    type: "ism/realtimeAlarm",
    label: "Real-time alarm input",
    desc: "Receive real-time alarms from selected ISM device data points",
    fields: currentValueCaptured,
    notInput: true
  }, {
    type: "ism/historyData",
    label: "History data",
    desc: "Query historical values for selected ISM device data points",
    fields: ([] as DynamicValue[]).concat(currentValueCaptured, [{
      name: "lookbackMinutes",
      type: "int",
      label: "Lookback minutes",
      defaultValue: 60
    }, {
      name: "limit",
      type: "int",
      label: "Maximum records",
      defaultValue: 100
    }])
  }, {
    type: "ism/historyAlarm",
    label: "History alarm",
    desc: "Query historical alarms for selected ISM device data points",
    fields: ([] as DynamicValue[]).concat(currentValueCaptured, [{
      name: "lookbackMinutes",
      type: "int",
      label: "Lookback minutes",
      defaultValue: 1440
    }, {
      name: "limit",
      type: "int",
      label: "Maximum records",
      defaultValue: 100
    }])
  }, {
    type: "ism/dataAggregate",
    label: "Multi-point data aggregate",
    desc: "Cache selected input values and emit a complete latest-value snapshot",
    fields: [],
    relationTypes: ["Success", "Pending", "Failure"]
  }, {
    type: "ism/deviceOutput",
    label: "Device data output",
    desc: "Write a static value or forward ${msg.value} to a selected ISM device data point",
    fields: [{
      name: "deviceUuid",
      type: "string",
      label: "Device UUID",
      required: true
    }, {
      name: "dataUuid",
      type: "string",
      label: "Data point UUID",
      required: true
    }, {
      name: "value",
      type: "string",
      label: "Write value or ${msg.value}",
      desc: "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload",
      defaultValue: "${msg.value}"
    }]
  }, {
    type: "ism/deviceBatchOutput",
    label: "Device batch output",
    desc: "Write values to multiple device data points",
    fields: [{
      name: "outputs",
      type: "array",
      label: "Output targets",
      required: true,
      component: {
        type: "table"
      },
      fields: [{
        name: "deviceUuid",
        type: "string",
        label: "Device UUID",
        required: true
      }, {
        name: "dataUuid",
        type: "string",
        label: "Data point UUID",
        required: true
      }, {
        name: "value",
        type: "string",
        label: "Value expression",
        required: true,
        defaultValue: "${msg.value}"
      }]
    }, {
      name: "continueOnError",
      type: "bool",
      label: "Continue on error",
      defaultValue: true
    }],
    relationTypes: ["Success", "PartialFailure", "Failure"]
  }, {
    type: "ism/changeFilter",
    label: "Data change filter",
    desc: "Pass meaningful changes using deadband and interval rules",
    fields: [{
      name: "absoluteDeadband",
      type: "float64",
      label: "Absolute deadband",
      defaultValue: 0
    }, {
      name: "percentDeadband",
      type: "float64",
      label: "Percent deadband",
      defaultValue: 0
    }, {
      name: "minIntervalMs",
      type: "int64",
      label: "Minimum interval (ms)",
      defaultValue: 0
    }, {
      name: "maxSilenceMs",
      type: "int64",
      label: "Maximum silence (ms)",
      defaultValue: 0
    }],
    relationTypes: ["Changed", "Unchanged", "Failure"]
  }, {
    type: "ism/windowAggregate",
    label: "Time window aggregate",
    desc: "Calculate numeric statistics over a time window",
    fields: [{
      name: "mode",
      type: "string",
      label: "Window mode",
      defaultValue: "sliding",
      component: {
        type: "select",
        options: [{
          label: "Sliding",
          value: "sliding"
        }, {
          label: "Tumbling",
          value: "tumbling"
        }]
      }
    }, {
      name: "windowSeconds",
      type: "int",
      label: "Window seconds",
      defaultValue: 60,
      required: true
    }, {
      name: "minSamples",
      type: "int",
      label: "Minimum samples",
      defaultValue: 1
    }, {
      name: "maxSamples",
      type: "int",
      label: "Maximum samples",
      defaultValue: 1000
    }],
    relationTypes: ["Ready", "Pending", "Failure"]
  }, {
    type: "ism/writeAndConfirm",
    label: "Write and confirm",
    desc: "Write a command and wait for feedback confirmation",
    fields: ([] as DynamicValue[]).concat(toArray(currentValueCached), [{
      name: "value",
      type: "string",
      label: "Command value",
      defaultValue: "${msg.value}",
      required: true
    }, {
      name: "feedbackDeviceUuid",
      type: "string",
      label: "Feedback device UUID"
    }, {
      name: "feedbackDataUuid",
      type: "string",
      label: "Feedback data point UUID"
    }, {
      name: "expectedValue",
      type: "string",
      label: "Expected value"
    }, {
      name: "tolerance",
      type: "float64",
      label: "Numeric tolerance",
      defaultValue: 0
    }, {
      name: "timeoutMs",
      type: "int",
      label: "Confirmation timeout (ms)",
      defaultValue: 3000
    }, {
      name: "pollIntervalMs",
      type: "int",
      label: "Polling interval (ms)",
      defaultValue: 100
    }, {
      name: "retries",
      type: "int",
      label: "Retry count",
      defaultValue: 0
    }, {
      name: "retryDelayMs",
      type: "int",
      label: "Retry delay (ms)",
      defaultValue: 200
    }]),
    relationTypes: ["Confirmed", "Timeout", "Failure"]
  }, {
    type: "ism/deviceStatusInput",
    label: "Device status input",
    desc: "Trigger when a device status changes",
    fields: [mergeRecords({}, currentValueCandidate), {
      name: "emitInitial",
      type: "bool",
      label: "Emit initial status",
      defaultValue: false
    }],
    relationTypes: ["Online", "Offline", "Inactive", "Disabled", "Failure"],
    notInput: true
  }, {
    type: "ism/staleDetector",
    label: "Data stale detector",
    desc: "Trigger when selected points stop updating or recover",
    fields: ([] as DynamicValue[]).concat(currentValueCaptured, [{
      name: "timeoutSeconds",
      type: "int",
      label: "Stale timeout (seconds)",
      defaultValue: 60,
      required: true
    }]),
    relationTypes: ["Stale", "Recovered", "Failure"],
    notInput: true
  }, {
    type: "ism/derivedDataOutput",
    label: "Derived data output",
    desc: "Write a calculated value to a device data point",
    fields: ([] as DynamicValue[]).concat(toArray(currentValueCached), [{
      name: "value",
      type: "string",
      label: "Derived value",
      defaultValue: "${msg.value}",
      required: true
    }])
  }, {
    type: "ism/dataQuality",
    label: "Data quality",
    desc: "Classify values by type, range, freshness and rate",
    fields: [{
      name: "allowNull",
      type: "bool",
      label: "Allow null",
      defaultValue: false
    }, {
      name: "requireNumeric",
      type: "bool",
      label: "Require numeric value",
      defaultValue: false
    }, {
      name: "min",
      type: "string",
      label: "Minimum value"
    }, {
      name: "max",
      type: "string",
      label: "Maximum value"
    }, {
      name: "maxAgeSeconds",
      type: "int",
      label: "Maximum data age (seconds)",
      defaultValue: 0
    }, {
      name: "maxRatePerSecond",
      type: "float64",
      label: "Maximum rate per second",
      defaultValue: 0
    }],
    relationTypes: ["Good", "Bad", "Uncertain", "Failure"]
  }, {
    type: "ism/alarmAction",
    label: "Alarm action",
    desc: "Clear, shield or unshield an alarm data point",
    fields: ([] as DynamicValue[]).concat(toArray(currentValueCached), [{
      name: "action",
      type: "string",
      label: "Action",
      defaultValue: "clear",
      component: {
        type: "select",
        options: [{
          label: "Clear",
          value: "clear"
        }, {
          label: "Shield",
          value: "shield"
        }, {
          label: "Unshield",
          value: "unshield"
        }]
      }
    }]),
    relationTypes: ["Success", "NotFound", "Failure"]
  }, {
    type: "ism/historyStats",
    label: "History statistics",
    desc: "Calculate numeric statistics from history data",
    fields: ([] as DynamicValue[]).concat(currentValueCaptured, [{
      name: "lookbackMinutes",
      type: "int",
      label: "Lookback minutes",
      defaultValue: 60
    }, {
      name: "limit",
      type: "int",
      label: "Maximum records",
      defaultValue: 1000
    }]),
    relationTypes: ["Success", "Empty", "Failure"]
  }], currentValueCompact = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/staleDetector", "ism/historyStats"]), currentValueComputed = new Set(["ism/deviceInput", "ism/realtimeAlarm", "ism/deviceStatusInput", "ism/staleDetector"]), currentValueContextual = new Set(["ism/deviceOutput", "ism/derivedDataOutput", "ism/writeAndConfirm"]), currentValueCurrent = currentValueAlternate.map(function (entryItemEffective?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    if (!currentValueCompact.has(entryItemEffective.type)) {
      var selectedValueDerived: DynamicValue = currentValueComputed.has(entryItemEffective.type) ? mergeRecords(mergeRecords({}, entryItemEffective), {}, {
        notInput: true
      }) : entryItemEffective;
      return currentValueContextual.has(entryItemEffective.type) ? mergeRecords(mergeRecords({}, selectedValueDerived), {}, {
        fields: (selectedValueDerived.fields || []).map(function (entryItemExpanded?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          return "value" === entryItemExpanded.name ? mergeRecords(mergeRecords({}, entryItemExpanded), {}, {
            defaultValue: "${msg.value}",
            desc: entryItemExpanded.desc || "Static value or ${msg.value} / ${metadata.key}; empty forwards the message payload"
          }) : entryItemExpanded;
        })
      }) : selectedValueDerived;
    }
    var derivedListSecondary: DynamicValue = (entryItemEffective.fields || []).filter(function (entryItemExtended?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return !["deviceUuid", "dataUuid", "dataUuids"].includes(entryItemExtended.name);
    });
    return mergeRecords(mergeRecords({}, entryItemEffective), {}, {
      notInput: currentValueComputed.has(entryItemEffective.type) || entryItemEffective.notInput,
      fields: ([] as DynamicValue[]).concat(toArray(currentValueCaptured.map(function (entryItemFallback?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        return mergeRecords({}, entryItemFallback);
      })), toArray(derivedListSecondary))
    });
  }), currentValueDerived = currentValueCombined.filter(function (entryItemFiltered?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return !currentValueCurrent.some(function (entryItemGrouped?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
      return entryItemGrouped.type === entryItemFiltered.type;
    });
  }).map(function (entryItemHandled?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return mergeRecords(mergeRecords(mergeRecords({}, currentValueBackup), entryItemHandled), {}, {
      category: entryItemHandled.category || "ism",
      sourceCategory: entryItemHandled.category || "ism",
      componentKind: "nc",
      unsafe: false
    });
  }), currentValueDenary.data.data = ([] as DynamicValue[]).concat(toArray(currentValueCurrent), toArray(currentValueDerived)), currentValueDenary;
}

var handleActionSecondary: DynamicValue = function (fieldValueTertiary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FLOWGET, request.httpMethods.POST, {
      FlowUuid: fieldValueTertiary
    });
  },
  handleActionTertiary: DynamicValue = function (fieldValueQuaternary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FLOWSAVE, request.httpMethods.POST, fieldValueQuaternary);
  },
  handleActionQuaternary: DynamicValue = function (fieldValueQuinary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FLOWDELETE, request.httpMethods.POST, {
      FlowUuid: fieldValueQuinary
    });
  },
  handleActionQuinary: DynamicValue = function (fieldValueSenary?: DynamicValue, fieldValueSeptenary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FLOWVALIDATE, request.httpMethods.POST, {
      FlowUuid: fieldValueSenary,
      Definition: fieldValueSeptenary
    });
  },
  handleActionSenary: DynamicValue = function (fieldValueOctonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FLOWPUBLISH, request.httpMethods.POST, {
      FlowUuid: fieldValueOctonary
    });
  },
  handleActionSeptenary: DynamicValue = function (fieldValueNonary?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
    return request.request(routes.FLOWDISABLE, request.httpMethods.POST, {
      FlowUuid: fieldValueNonary
    });
  },
  handleActionOctonary: DynamicValue = function (fieldValueDenary?: DynamicValue, fieldValueAuxiliary?: DynamicValue, ..._extraArgs: DynamicValue[]) {
    var selectedValueDetailed: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "",
      selectedValueEffective: DynamicValue = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    return request.request(routes.FLOWTRIGGER, request.httpMethods.POST, {
      FlowUuid: fieldValueDenary,
      Input: fieldValueAuxiliary,
      Definition: selectedValueDetailed,
      Inputs: selectedValueEffective
    });
  };
export { handleAction as flowList };
export { flowComponents };
export { handleActionSecondary as flowGet };
export { handleActionTertiary as flowSave };
export { handleActionQuaternary as flowDelete };
export { handleActionQuinary as flowValidate };
export { handleActionSenary as flowPublish };
export { handleActionSeptenary as flowDisable };
export { handleActionOctonary as flowTrigger };