import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray"; // Recovered webpack module ce9d from chunk-113db975.
// Extracted shared module ce9d
var literalValue = /^\{\{\s*([A-Za-z_$][\w$.]*)\s*\}\}$/,
  literalValueSecondary = /^([A-Za-z_$][\w$]*?)(\d+)$/;
function getHoursResult(getHoursValue) {
  if (null == getHoursValue || "" === getHoursValue) return null;
  if (getHoursValue instanceof Date) return getHoursValue.getHours();
  var normalizedText = String(getHoursValue).trim(),
    matchValue = normalizedText.match(/(?:^|[\sT])(\d{1,2}):\d{2}/);
  if (matchValue) {
    var numericValue = Number(matchValue[1]);
    return numericValue >= 0 && numericValue <= 23 ? numericValue : null;
  }
  if (/^\d{10,13}$/.test(normalizedText)) {
    var numericValueSecondary = Number(normalizedText),
      dateValue = new Date(normalizedText.length > 10 ? numericValueSecondary : 1000 * numericValueSecondary);
    return Number.isNaN(dateValue.getTime()) ? null : dateValue.getHours();
  }
  return null;
}
function collectBindingCellTargets(workbookValue, itemValue) {
  var selectedValue = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[(workbookValue.workbook.sheetOrder || [])[0]] || Object.values(workbookValue.workbook.sheets)[0] : null,
    selectedValueSecondary = selectedValue && selectedValue.cellData && selectedValue.cellData[itemValue] || {},
    itemList = [],
    itemListSecondary = [];
  if (Object.keys(selectedValueSecondary).sort(function (leftItem, leftItemSecondary) {
    return Number(leftItem) - Number(leftItemSecondary);
  }).forEach(function (entryItem) {
    var localValue,
      matchValueSecondary = (localValue = selectedValueSecondary[entryItem], localValue ? "string" == typeof localValue.v ? localValue.v : "string" != typeof localValue.f || localValue.f.startsWith("=") ? "" : localValue.f : "").trim().match(literalValue);
    if (matchValueSecondary) {
      var memberValue = matchValueSecondary[1],
        matchValueTertiary = memberValue.match(literalValueSecondary);
      matchValueTertiary ? itemList.push({
        key: memberValue,
        hour: Number(matchValueTertiary[2]),
        column: Number(entryItem)
      }) : itemListSecondary.push({
        key: memberValue,
        column: Number(entryItem)
      });
    }
  }), itemList.length < 2 || !itemListSecondary.length) return null;
  var normalizedTextSecondary = itemList[0].key.replace(/\d+$/, "");
  if (!/^h(our)?$|^t$/i.test(normalizedTextSecondary)) return null;
  if (!itemList.every(function (entryItemSecondary) {
    return entryItemSecondary.key === "".concat(normalizedTextSecondary).concat(entryItemSecondary.hour);
  })) return null;
  var selectedValueTertiary = workbookValue && workbookValue.datasetOptions || {},
    selectedValueQuaternary = Array.isArray(workbookValue && workbookValue.datasetFields) ? workbookValue.datasetFields : [],
    selectedValueQuinary = String(selectedValueTertiary.matrixTimeField || "").trim() || (selectedValueQuaternary.find(function (entryItemTertiary) {
      return "time" === String(entryItemTertiary.type || "").toLowerCase();
    }) || {}).name || "recordTime",
    selectedValueSenary = String(selectedValueTertiary.aggregateField || "").trim() || (selectedValueQuaternary.find(function (entryItemQuaternary) {
      return /value|num|val/i.test(String(entryItemQuaternary.name || ""));
    }) || {}).name || "dataValue",
    normalizedTextTertiary = String(selectedValueTertiary.aggregate || "avg").toLowerCase();
  return {
    buckets: itemList.sort(function (leftItemTertiary, leftItemQuaternary) {
      return leftItemTertiary.hour - leftItemQuaternary.hour;
    }),
    dimensions: itemListSecondary,
    hourField: selectedValueQuinary,
    valueField: selectedValueSenary,
    aggregate: normalizedTextTertiary
  };
}
function resolveBindingBucketExpression(lengthValue, bucketsValue) {
  if (!(Array.isArray(lengthValue) && lengthValue.length && bucketsValue && bucketsValue.buckets.length)) return null;
  var keyValue = bucketsValue.buckets[0].key;
  if (lengthValue[0] && void 0 !== lengthValue[0][keyValue]) return null;
  var valueMap = new Map();
  return lengthValue.forEach(function (entryItemQuinary) {
    if (entryItemQuinary) {
      var computedValue = getHoursResult(entryItemQuinary[bucketsValue.hourField]);
      if (null !== computedValue) {
        var findValue = bucketsValue.buckets.find(function (entryItemSenary) {
          return entryItemSenary.hour === computedValue;
        });
        if (findValue) {
          var joinedText = bucketsValue.dimensions.map(function (entryItemSeptenary) {
              return String(void 0 === entryItemQuinary[entryItemSeptenary.key] ? "" : entryItemQuinary[entryItemSeptenary.key]);
            }).join(""),
            getValue = valueMap.get(joinedText);
          getValue || (getValue = {
            values: {}
          }, bucketsValue.dimensions.forEach(function (entryItemOctonary) {
            getValue[entryItemOctonary.key] = entryItemQuinary[entryItemOctonary.key];
          }), valueMap.set(joinedText, getValue));
          var selectedValueSeptenary = getValue.values[findValue.key] || (getValue.values[findValue.key] = []),
            numericValueTertiary = Number(entryItemQuinary[bucketsValue.valueField]);
          Number.isFinite(numericValueTertiary) && selectedValueSeptenary.push(numericValueTertiary);
        }
      }
    }
  }), valueMap.size ? Array.from(valueMap.values()).map(function (entryItemNonary) {
    var resultRecord = {};
    return bucketsValue.dimensions.forEach(function (entryItemDenary) {
      resultRecord[entryItemDenary.key] = entryItemNonary[entryItemDenary.key];
    }), bucketsValue.buckets.forEach(function (entryItemAuxiliary) {
      var computedValueSecondary = function (lengthValueSecondary, itemIndex) {
        if (!lengthValueSecondary.length) return null;
        switch (itemIndex) {
          case "sum":
            return lengthValueSecondary.reduce(function (accumulator, currentItem) {
              return accumulator + currentItem;
            }, 0);
          case "max":
            return Math.max.apply(Math, toConsumableArray(lengthValueSecondary));
          case "min":
            return Math.min.apply(Math, toConsumableArray(lengthValueSecondary));
          case "count":
            return lengthValueSecondary.length;
          case "first":
            return lengthValueSecondary[0];
          case "last":
            return lengthValueSecondary[lengthValueSecondary.length - 1];
          default:
            return lengthValueSecondary.reduce(function (accumulatorSecondary, currentItemSecondary) {
              return accumulatorSecondary + currentItemSecondary;
            }, 0) / lengthValueSecondary.length;
        }
      }(entryItemNonary.values[entryItemAuxiliary.key] || [], bucketsValue.aggregate);
      resultRecord[entryItemAuxiliary.key] = null === computedValueSecondary ? "" : Math.round(10000 * computedValueSecondary) / 10000;
    }), resultRecord;
  }) : null;
}
function buildBindingHourBuckets(lengthValueTertiary) {
  var selectedValueOctonary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!Array.isArray(lengthValueTertiary) || !lengthValueTertiary.length) return null;
  var selectedValueNonary = selectedValueOctonary.hourField || "recordTime",
    selectedValueDenary = selectedValueOctonary.keyPrefix || "h",
    selectedValueAuxiliary = selectedValueOctonary.labelPrefix || "",
    selectedValueAlternate = void 0 === selectedValueOctonary.labelSuffix ? "h" : selectedValueOctonary.labelSuffix,
    selectedValueBackup = Number(selectedValueOctonary.width) || 64,
    valueSet = new Set();
  if (lengthValueTertiary.forEach(function (entryItemAlternate) {
    var computedValueTertiary = getHoursResult(entryItemAlternate && entryItemAlternate[selectedValueNonary]);
    null !== computedValueTertiary && valueSet.add(computedValueTertiary);
  }), valueSet.size < 2) return null;
  var sortValue = Array.from(valueSet).sort(function (leftItemQuinary, leftItemSenary) {
      return leftItemQuinary - leftItemSenary;
    }),
    memberValueSecondary = sortValue[0],
    memberValueTertiary = sortValue[sortValue.length - 1];
  if (memberValueTertiary - memberValueSecondary + 1 > 48) return null;
  for (var itemListTertiary = [], currentValue = memberValueSecondary; currentValue <= memberValueTertiary; currentValue += 1) itemListTertiary.push({
    key: "".concat(selectedValueDenary).concat(currentValue),
    label: "".concat(selectedValueAuxiliary).concat(currentValue).concat(selectedValueAlternate),
    width: selectedValueBackup,
    empty: !valueSet.has(currentValue)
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