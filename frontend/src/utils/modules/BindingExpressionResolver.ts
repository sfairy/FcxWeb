import type { DynamicValue } from "@/types/dynamic";
import { toArray } from "@/utils/common/collection"; // Recovered webpack module ce9d from chunk-113db975.
// Extracted shared module ce9d
var literalValue: DynamicValue = /^\{\{\s*([A-Za-z_$][\w$.]*)\s*\}\}$/,
  literalValue2 = /^([A-Za-z_$][\w$]*?)(\d+)$/;
function getHoursResult(getHoursValue?: DynamicValue) {
  if (null == getHoursValue || "" === getHoursValue) return null;
  if (getHoursValue instanceof Date) return getHoursValue.getHours();
  var normalizedText: DynamicValue = String(getHoursValue).trim(),
    matchValue: DynamicValue = normalizedText.match(/(?:^|[\sT])(\d{1,2}):\d{2}/);
  if (matchValue) {
    var numericValue: DynamicValue = Number(matchValue[1]);
    return numericValue >= 0 && numericValue <= 23 ? numericValue : null;
  }
  if (/^\d{10,13}$/.test(normalizedText)) {
    var numericValue2 = Number(normalizedText),
      dateValue: DynamicValue = new Date(normalizedText.length > 10 ? numericValue2 : 1000 * numericValue2);
    return Number.isNaN(dateValue.getTime()) ? null : dateValue.getHours();
  }
  return null;
}
function collectBindingCellTargets(workbookValue?: DynamicValue, itemValue?: DynamicValue) {
  var selectedValue: DynamicValue = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[(workbookValue.workbook.sheetOrder || [])[0]] || Object.values(workbookValue.workbook.sheets)[0] : null,
    endpointMap = selectedValue && selectedValue.cellData && selectedValue.cellData[itemValue] || {},
    itemList: DynamicValue = [],
    secondaryUuidList: DynamicValue = [];
  if (Object.keys(endpointMap).sort(function (leftItem?: DynamicValue, leftItem2) {
    return Number(leftItem) - Number(leftItem2);
  }).forEach(function (entryItem?: DynamicValue) {
    var localValue: DynamicValue,
      matchValue = (localValue = endpointMap[entryItem], localValue ? "string" == typeof localValue.v ? localValue.v : "string" != typeof localValue.f || localValue.f.startsWith("=") ? "" : localValue.f : "").trim().match(literalValue);
    if (matchValue) {
      var memberValue: DynamicValue = matchValue[1],
        matchValue2 = memberValue.match(literalValue2);
      matchValue2 ? itemList.push({
        key: memberValue,
        hour: Number(matchValue2[2]),
        column: Number(entryItem)
      }) : secondaryUuidList.push({
        key: memberValue,
        column: Number(entryItem)
      });
    }
  }), itemList.length < 2 || !secondaryUuidList.length) return null;
  var normalizedText = itemList[0].key.replace(/\d+$/, "");
  if (!/^h(our)?$|^t$/i.test(normalizedText)) return null;
  if (!itemList.every(function (entryItem) {
    return entryItem.key === "".concat(normalizedText).concat(entryItem.hour);
  })) return null;
  var selectedValue2 = workbookValue && workbookValue.datasetOptions || {},
    selectedValue3 = Array.isArray(workbookValue && workbookValue.datasetFields) ? workbookValue.datasetFields : [],
    selectedValue4 = String(selectedValue2.matrixTimeField || "").trim() || (selectedValue3.find(function (entryItem) {
      return "time" === String(entryItem.type || "").toLowerCase();
    }) || {}).name || "recordTime",
    selectedValue5 = String(selectedValue2.aggregateField || "").trim() || (selectedValue3.find(function (entryItem) {
      return /value|num|val/i.test(String(entryItem.name || ""));
    }) || {}).name || "dataValue",
    normalizedText2 = String(selectedValue2.aggregate || "avg").toLowerCase();
  return {
    buckets: itemList.sort(function (leftItem, leftItem2) {
      return leftItem.hour - leftItem2.hour;
    }),
    dimensions: secondaryUuidList,
    hourField: selectedValue4,
    valueField: selectedValue5,
    aggregate: normalizedText2
  };
}
function resolveBindingBucketExpression(lengthValue?: DynamicValue, bucketsValue?: DynamicValue) {
  if (!(Array.isArray(lengthValue) && lengthValue.length && bucketsValue && bucketsValue.buckets.length)) return null;
  var keyValue: DynamicValue = bucketsValue.buckets[0].key;
  if (lengthValue[0] && void 0 !== lengthValue[0][keyValue]) return null;
  var valueMap: DynamicValue = new Map();
  return lengthValue.forEach(function (entryItem) {
    if (entryItem) {
      var computedValue: DynamicValue = getHoursResult(entryItem[bucketsValue.hourField]);
      if (null !== computedValue) {
        var findValue: DynamicValue = bucketsValue.buckets.find(function (entryItem) {
          return entryItem.hour === computedValue;
        });
        if (findValue) {
          var joinedText: DynamicValue = bucketsValue.dimensions.map(function (entryItem) {
              return String(void 0 === entryItem[entryItem.key] ? "" : entryItem[entryItem.key]);
            }).join(""),
            getValue: DynamicValue = valueMap.get(joinedText);
          getValue || (getValue = {
            values: {}
          }, bucketsValue.dimensions.forEach(function (entryItem) {
            getValue[entryItem.key] = entryItem[entryItem.key];
          }), valueMap.set(joinedText, getValue));
          var selectedValue = getValue.values[findValue.key] || (getValue.values[findValue.key] = []),
            numericValue = Number(entryItem[bucketsValue.valueField]);
          Number.isFinite(numericValue) && selectedValue.push(numericValue);
        }
      }
    }
  }), valueMap.size ? Array.from(valueMap.values()).map(function (entryItem) {
    var resultRecord: DynamicValue = {};
    return bucketsValue.dimensions.forEach(function (entryItem) {
      resultRecord[entryItem.key] = entryItem[entryItem.key];
    }), bucketsValue.buckets.forEach(function (entryItem) {
      var computedValue = function (lengthValue, itemIndex?: DynamicValue) {
        if (!lengthValue.length) return null;
        switch (itemIndex) {
          case "sum":
            return lengthValue.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
              return accumulator + currentItem;
            }, 0);
          case "max":
            return Math.max.apply(Math, toArray(lengthValue));
          case "min":
            return Math.min.apply(Math, toArray(lengthValue));
          case "count":
            return lengthValue.length;
          case "first":
            return lengthValue[0];
          case "last":
            return lengthValue[lengthValue.length - 1];
          default:
            return lengthValue.reduce(function (accumulator, currentItem) {
              return accumulator + currentItem;
            }, 0) / lengthValue.length;
        }
      }(entryItem.values[entryItem.key] || [], bucketsValue.aggregate);
      resultRecord[entryItem.key] = null === computedValue ? "" : Math.round(10000 * computedValue) / 10000;
    }), resultRecord;
  }) : null;
}
function buildBindingHourBuckets(lengthValue, ..._extraArgs: DynamicValue[]) {
  var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!Array.isArray(lengthValue) || !lengthValue.length) return null;
  var selectedValue2 = selectedValue.hourField || "recordTime",
    selectedValue3 = selectedValue.keyPrefix || "h",
    selectedValue4 = selectedValue.labelPrefix || "",
    selectedValue5 = void 0 === selectedValue.labelSuffix ? "h" : selectedValue.labelSuffix,
    selectedValue6 = Number(selectedValue.width) || 64,
    valueSet: DynamicValue = new Set();
  if (lengthValue.forEach(function (entryItem) {
    var computedValue = getHoursResult(entryItem && entryItem[selectedValue2]);
    null !== computedValue && valueSet.add(computedValue);
  }), valueSet.size < 2) return null;
  var sortValue: DynamicValue = Array.from(valueSet).sort(function (leftItem, leftItem2) {
      return leftItem - leftItem2;
    }),
    memberValue = sortValue[0],
    memberValue2 = sortValue[sortValue.length - 1];
  if (memberValue2 - memberValue + 1 > 48) return null;
  for (var aiProviders = [], fieldValue = memberValue; fieldValue <= memberValue2; fieldValue += 1) aiProviders.push({
    key: "".concat(selectedValue3).concat(fieldValue),
    label: "".concat(selectedValue4).concat(fieldValue).concat(selectedValue5),
    width: selectedValue6,
    empty: !valueSet.has(fieldValue)
  });
  return {
    buckets: aiProviders,
    from: memberValue,
    to: memberValue2,
    hours: sortValue.length
  };
}
export { collectBindingCellTargets };
export { resolveBindingBucketExpression };
export { buildBindingHourBuckets };