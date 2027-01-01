import type { DynamicValue } from "@/types/dynamic";
import { toArray } from "@/utils/common/collection"; // Recovered webpack module ce9d from chunk-113db975.
// Extracted shared module ce9d
var literalValue: DynamicValue = /^\{\{\s*([A-Za-z_$][\w$.]*)\s*\}\}$/,
  literalValueSecondary: DynamicValue = /^([A-Za-z_$][\w$]*?)(\d+)$/;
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
    var numericValueSecondary: DynamicValue = Number(normalizedText),
      dateValue: DynamicValue = new Date(normalizedText.length > 10 ? numericValueSecondary : 1000 * numericValueSecondary);
    return Number.isNaN(dateValue.getTime()) ? null : dateValue.getHours();
  }
  return null;
}
function collectBindingCellTargets(workbookValue?: DynamicValue, itemValue?: DynamicValue) {
  var selectedValue: DynamicValue = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[(workbookValue.workbook.sheetOrder || [])[0]] || Object.values(workbookValue.workbook.sheets)[0] : null,
    selectedValueSecondary: DynamicValue = selectedValue && selectedValue.cellData && selectedValue.cellData[itemValue] || {},
    itemList: DynamicValue = [],
    secondaryUuidList: DynamicValue = [];
  if (Object.keys(selectedValueSecondary).sort(function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
    return Number(leftItem) - Number(leftItemSecondary);
  }).forEach(function (entryItem?: DynamicValue) {
    var localValue: DynamicValue,
      matchValueSecondary: DynamicValue = (localValue = selectedValueSecondary[entryItem], localValue ? "string" == typeof localValue.v ? localValue.v : "string" != typeof localValue.f || localValue.f.startsWith("=") ? "" : localValue.f : "").trim().match(literalValue);
    if (matchValueSecondary) {
      var memberValue: DynamicValue = matchValueSecondary[1],
        matchValueTertiary: DynamicValue = memberValue.match(literalValueSecondary);
      matchValueTertiary ? itemList.push({
        key: memberValue,
        hour: Number(matchValueTertiary[2]),
        column: Number(entryItem)
      }) : secondaryUuidList.push({
        key: memberValue,
        column: Number(entryItem)
      });
    }
  }), itemList.length < 2 || !secondaryUuidList.length) return null;
  var normalizedTextSecondary: DynamicValue = itemList[0].key.replace(/\d+$/, "");
  if (!/^h(our)?$|^t$/i.test(normalizedTextSecondary)) return null;
  if (!itemList.every(function (entryItemSecondary?: DynamicValue) {
    return entryItemSecondary.key === "".concat(normalizedTextSecondary).concat(entryItemSecondary.hour);
  })) return null;
  var selectedValueTertiary: DynamicValue = workbookValue && workbookValue.datasetOptions || {},
    selectedValueQuaternary: DynamicValue = Array.isArray(workbookValue && workbookValue.datasetFields) ? workbookValue.datasetFields : [],
    selectedValueQuinary: DynamicValue = String(selectedValueTertiary.matrixTimeField || "").trim() || (selectedValueQuaternary.find(function (entryItemTertiary?: DynamicValue) {
      return "time" === String(entryItemTertiary.type || "").toLowerCase();
    }) || {}).name || "recordTime",
    selectedValueSenary: DynamicValue = String(selectedValueTertiary.aggregateField || "").trim() || (selectedValueQuaternary.find(function (entryItemQuaternary?: DynamicValue) {
      return /value|num|val/i.test(String(entryItemQuaternary.name || ""));
    }) || {}).name || "dataValue",
    normalizedTextTertiary: DynamicValue = String(selectedValueTertiary.aggregate || "avg").toLowerCase();
  return {
    buckets: itemList.sort(function (leftItemTertiary?: DynamicValue, leftItemQuaternary?: DynamicValue) {
      return leftItemTertiary.hour - leftItemQuaternary.hour;
    }),
    dimensions: secondaryUuidList,
    hourField: selectedValueQuinary,
    valueField: selectedValueSenary,
    aggregate: normalizedTextTertiary
  };
}
function resolveBindingBucketExpression(lengthValue?: DynamicValue, bucketsValue?: DynamicValue) {
  if (!(Array.isArray(lengthValue) && lengthValue.length && bucketsValue && bucketsValue.buckets.length)) return null;
  var keyValue: DynamicValue = bucketsValue.buckets[0].key;
  if (lengthValue[0] && void 0 !== lengthValue[0][keyValue]) return null;
  var valueMap: DynamicValue = new Map();
  return lengthValue.forEach(function (entryItemQuinary?: DynamicValue) {
    if (entryItemQuinary) {
      var computedValue: DynamicValue = getHoursResult(entryItemQuinary[bucketsValue.hourField]);
      if (null !== computedValue) {
        var findValue: DynamicValue = bucketsValue.buckets.find(function (entryItemSenary?: DynamicValue) {
          return entryItemSenary.hour === computedValue;
        });
        if (findValue) {
          var joinedText: DynamicValue = bucketsValue.dimensions.map(function (entryItemSeptenary?: DynamicValue) {
              return String(void 0 === entryItemQuinary[entryItemSeptenary.key] ? "" : entryItemQuinary[entryItemSeptenary.key]);
            }).join(""),
            getValue: DynamicValue = valueMap.get(joinedText);
          getValue || (getValue = {
            values: {}
          }, bucketsValue.dimensions.forEach(function (entryItemOctonary?: DynamicValue) {
            getValue[entryItemOctonary.key] = entryItemQuinary[entryItemOctonary.key];
          }), valueMap.set(joinedText, getValue));
          var selectedValueSeptenary: DynamicValue = getValue.values[findValue.key] || (getValue.values[findValue.key] = []),
            numericValueTertiary: DynamicValue = Number(entryItemQuinary[bucketsValue.valueField]);
          Number.isFinite(numericValueTertiary) && selectedValueSeptenary.push(numericValueTertiary);
        }
      }
    }
  }), valueMap.size ? Array.from(valueMap.values()).map(function (entryItemNonary?: DynamicValue) {
    var resultRecord: DynamicValue = {};
    return bucketsValue.dimensions.forEach(function (entryItemDenary?: DynamicValue) {
      resultRecord[entryItemDenary.key] = entryItemNonary[entryItemDenary.key];
    }), bucketsValue.buckets.forEach(function (entryItemAuxiliary?: DynamicValue) {
      var computedValueSecondary: DynamicValue = function (lengthValueSecondary?: DynamicValue, itemIndex?: DynamicValue) {
        if (!lengthValueSecondary.length) return null;
        switch (itemIndex) {
          case "sum":
            return lengthValueSecondary.reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
              return accumulator + currentItem;
            }, 0);
          case "max":
            return Math.max.apply(Math, toArray(lengthValueSecondary));
          case "min":
            return Math.min.apply(Math, toArray(lengthValueSecondary));
          case "count":
            return lengthValueSecondary.length;
          case "first":
            return lengthValueSecondary[0];
          case "last":
            return lengthValueSecondary[lengthValueSecondary.length - 1];
          default:
            return lengthValueSecondary.reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
              return accumulatorSecondary + currentItemSecondary;
            }, 0) / lengthValueSecondary.length;
        }
      }(entryItemNonary.values[entryItemAuxiliary.key] || [], bucketsValue.aggregate);
      resultRecord[entryItemAuxiliary.key] = null === computedValueSecondary ? "" : Math.round(10000 * computedValueSecondary) / 10000;
    }), resultRecord;
  }) : null;
}
function buildBindingHourBuckets(lengthValueTertiary?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueOctonary: DynamicValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!Array.isArray(lengthValueTertiary) || !lengthValueTertiary.length) return null;
  var selectedValueNonary: DynamicValue = selectedValueOctonary.hourField || "recordTime",
    selectedValueDenary: DynamicValue = selectedValueOctonary.keyPrefix || "h",
    selectedValueAuxiliary: DynamicValue = selectedValueOctonary.labelPrefix || "",
    selectedValueAlternate: DynamicValue = void 0 === selectedValueOctonary.labelSuffix ? "h" : selectedValueOctonary.labelSuffix,
    selectedValueBackup: DynamicValue = Number(selectedValueOctonary.width) || 64,
    valueSet: DynamicValue = new Set();
  if (lengthValueTertiary.forEach(function (entryItemAlternate?: DynamicValue) {
    var computedValueTertiary: DynamicValue = getHoursResult(entryItemAlternate && entryItemAlternate[selectedValueNonary]);
    null !== computedValueTertiary && valueSet.add(computedValueTertiary);
  }), valueSet.size < 2) return null;
  var sortValue: DynamicValue = Array.from(valueSet).sort(function (leftItemQuinary?: DynamicValue, leftItemSenary?: DynamicValue) {
      return leftItemQuinary - leftItemSenary;
    }),
    memberValueSecondary: DynamicValue = sortValue[0],
    memberValueTertiary: DynamicValue = sortValue[sortValue.length - 1];
  if (memberValueTertiary - memberValueSecondary + 1 > 48) return null;
  for (var itemListTertiary: DynamicValue[] = [], currentFieldValue = memberValueSecondary; currentFieldValue <= memberValueTertiary; currentFieldValue += 1) itemListTertiary.push({
    key: "".concat(selectedValueDenary).concat(currentFieldValue),
    label: "".concat(selectedValueAuxiliary).concat(currentFieldValue).concat(selectedValueAlternate),
    width: selectedValueBackup,
    empty: !valueSet.has(currentFieldValue)
  });
  return {
    buckets: itemListTertiary,
    from: memberValueSecondary,
    to: memberValueTertiary,
    hours: sortValue.length
  };
}
export { collectBindingCellTargets };
export { resolveBindingBucketExpression };
export { buildBindingHourBuckets };