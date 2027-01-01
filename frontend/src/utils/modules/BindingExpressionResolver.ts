// any-boundary: restored decompiled module surface
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray"; // Recovered webpack module ce9d from chunk-113db975.
// Extracted shared module ce9d
var  literalValue: any = /^\{\{\s*([A-Za-z_$][\w$.]*)\s*\}\}$/, 
  literalValueSecondary: any = /^([A-Za-z_$][\w$]*?)(\d+)$/;
function getHoursResult(getHoursValue?: any) {
  if (null == getHoursValue || "" === getHoursValue) return null;
  if (getHoursValue instanceof Date) return getHoursValue.getHours();
  var  normalizedText: any = String(getHoursValue).trim(), 
    matchValue: any = normalizedText.match(/(?:^|[\sT])(\d{1,2}):\d{2}/);
  if (matchValue) {
    var  numericValue: any = Number(matchValue[1]);
    return numericValue >= 0 && numericValue <= 23 ? numericValue : null;
  }
  if (/^\d{10,13}$/.test(normalizedText)) {
    var  numericValueSecondary: any = Number(normalizedText), 
      dateValue: any = new Date(normalizedText.length > 10 ? numericValueSecondary : 1000 * numericValueSecondary);
    return Number.isNaN(dateValue.getTime()) ? null : dateValue.getHours();
  }
  return null;
}
function collectBindingCellTargets(workbookValue?: any, itemValue?: any) {
  var  selectedValue: any = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[(workbookValue.workbook.sheetOrder || [])[0]] || Object.values(workbookValue.workbook.sheets)[0] : null, 
    selectedValueSecondary: any = selectedValue && selectedValue.cellData && selectedValue.cellData[itemValue] || {}, 
    itemList: any = [], 
    itemListSecondary: any = [];
  if (Object.keys(selectedValueSecondary).sort(function(leftItem?: any, leftItemSecondary?: any) {
    return Number(leftItem) - Number(leftItemSecondary);
  }).forEach(function(entryItem?: any) {
    var  localValue: any, 
      matchValueSecondary: any = (localValue = selectedValueSecondary[entryItem], localValue ? "string" == typeof localValue.v ? localValue.v : "string" != typeof localValue.f || localValue.f.startsWith("=") ? "" : localValue.f : "").trim().match(literalValue);
    if (matchValueSecondary) {
      var  memberValue: any = matchValueSecondary[1], 
        matchValueTertiary: any = memberValue.match(literalValueSecondary);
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
  var  normalizedTextSecondary: any = itemList[0].key.replace(/\d+$/, "");
  if (!/^h(our)?$|^t$/i.test(normalizedTextSecondary)) return null;
  if (!itemList.every(function(entryItemSecondary?: any) {
    return entryItemSecondary.key === "".concat(normalizedTextSecondary).concat(entryItemSecondary.hour);
  })) return null;
  var  selectedValueTertiary: any = workbookValue && workbookValue.datasetOptions || {}, 
    selectedValueQuaternary: any = Array.isArray(workbookValue && workbookValue.datasetFields) ? workbookValue.datasetFields : [], 
    selectedValueQuinary: any = String(selectedValueTertiary.matrixTimeField || "").trim() || (selectedValueQuaternary.find(function(entryItemTertiary?: any) {
      return "time" === String(entryItemTertiary.type || "").toLowerCase();
    }) || {}).name || "recordTime", 
    selectedValueSenary: any = String(selectedValueTertiary.aggregateField || "").trim() || (selectedValueQuaternary.find(function(entryItemQuaternary?: any) {
      return /value|num|val/i.test(String(entryItemQuaternary.name || ""));
    }) || {}).name || "dataValue", 
    normalizedTextTertiary: any = String(selectedValueTertiary.aggregate || "avg").toLowerCase();
  return {
    buckets: itemList.sort(function(leftItemTertiary?: any, leftItemQuaternary?: any) {
      return leftItemTertiary.hour - leftItemQuaternary.hour;
    }),
    dimensions: itemListSecondary,
    hourField: selectedValueQuinary,
    valueField: selectedValueSenary,
    aggregate: normalizedTextTertiary
  };
}
function resolveBindingBucketExpression(lengthValue?: any, bucketsValue?: any) {
  if (!(Array.isArray(lengthValue) && lengthValue.length && bucketsValue && bucketsValue.buckets.length)) return null;
  var  keyValue: any = bucketsValue.buckets[0].key;
  if (lengthValue[0] && void 0 !== lengthValue[0][keyValue]) return null;
  var  valueMap: any = new Map();
  return lengthValue.forEach(function(entryItemQuinary?: any) {
    if (entryItemQuinary) {
      var  computedValue: any = getHoursResult(entryItemQuinary[bucketsValue.hourField]);
      if (null !== computedValue) {
        var  findValue: any = bucketsValue.buckets.find(function(entryItemSenary?: any) {
          return entryItemSenary.hour === computedValue;
        });
        if (findValue) {
          var  joinedText: any = bucketsValue.dimensions.map(function(entryItemSeptenary?: any) {
              return String(void 0 === entryItemQuinary[entryItemSeptenary.key] ? "" : entryItemQuinary[entryItemSeptenary.key]);
            }).join(""), 
            getValue: any = valueMap.get(joinedText);
          getValue || (getValue = {
            values: {}
          }, bucketsValue.dimensions.forEach(function(entryItemOctonary?: any) {
            getValue[entryItemOctonary.key] = entryItemQuinary[entryItemOctonary.key];
          }), valueMap.set(joinedText, getValue));
          var  selectedValueSeptenary: any = getValue.values[findValue.key] || (getValue.values[findValue.key] = []), 
            numericValueTertiary: any = Number(entryItemQuinary[bucketsValue.valueField]);
          Number.isFinite(numericValueTertiary) && selectedValueSeptenary.push(numericValueTertiary);
        }
      }
    }
  }), valueMap.size ? Array.from(valueMap.values()).map(function(entryItemNonary?: any) {
    var  resultRecord: any = {};
    return bucketsValue.dimensions.forEach(function(entryItemDenary?: any) {
      resultRecord[entryItemDenary.key] = entryItemNonary[entryItemDenary.key];
    }), bucketsValue.buckets.forEach(function(entryItemAuxiliary?: any) {
      var  computedValueSecondary: any = function(lengthValueSecondary?: any, itemIndex?: any) {
        if (!lengthValueSecondary.length) return null;
        switch (itemIndex) {
          case "sum":
            return lengthValueSecondary.reduce(function(accumulator?: any, currentItem?: any) {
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
            return lengthValueSecondary.reduce(function(accumulatorSecondary?: any, currentItemSecondary?: any) {
              return accumulatorSecondary + currentItemSecondary;
            }, 0) / lengthValueSecondary.length;
        }
      }(entryItemNonary.values[entryItemAuxiliary.key] || [], bucketsValue.aggregate);
      resultRecord[entryItemAuxiliary.key] = null === computedValueSecondary ? "" : Math.round(10000 * computedValueSecondary) / 10000;
    }), resultRecord;
  }) : null;
}
function buildBindingHourBuckets(lengthValueTertiary?: any, ..._extraArgs: any[]) {
  var  selectedValueOctonary: any = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!Array.isArray(lengthValueTertiary) || !lengthValueTertiary.length) return null;
  var  selectedValueNonary: any = selectedValueOctonary.hourField || "recordTime", 
    selectedValueDenary: any = selectedValueOctonary.keyPrefix || "h", 
    selectedValueAuxiliary: any = selectedValueOctonary.labelPrefix || "", 
    selectedValueAlternate: any = void 0 === selectedValueOctonary.labelSuffix ? "h" : selectedValueOctonary.labelSuffix, 
    selectedValueBackup: any = Number(selectedValueOctonary.width) || 64, 
    valueSet: any = new Set();
  if (lengthValueTertiary.forEach(function(entryItemAlternate?: any) {
    var  computedValueTertiary: any = getHoursResult(entryItemAlternate && entryItemAlternate[selectedValueNonary]);
    null !== computedValueTertiary && valueSet.add(computedValueTertiary);
  }), valueSet.size < 2) return null;
  var  sortValue: any = Array.from(valueSet).sort(function(leftItemQuinary?: any, leftItemSenary?: any) {
      return leftItemQuinary - leftItemSenary;
    }), 
    memberValueSecondary: any = sortValue[0], 
    memberValueTertiary: any = sortValue[sortValue.length - 1];
  if (memberValueTertiary - memberValueSecondary + 1 > 48) return null;
  for (var  itemListTertiary: any[] = [], currentValue = memberValueSecondary; currentValue <= memberValueTertiary; currentValue += 1) itemListTertiary.push({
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