import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray"; // Recovered webpack module ce9d from chunk-113db975.
// Extracted shared module ce9d
var literalValue = /^\{\{\s*([A-Za-z_$][\w$.]*)\s*\}\}$/,
  literalValue2 = /^([A-Za-z_$][\w$]*?)(\d+)$/;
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
    var numericValue2 = Number(normalizedText),
      dateValue = new Date(normalizedText.length > 10 ? numericValue2 : 1000 * numericValue2);
    return Number.isNaN(dateValue.getTime()) ? null : dateValue.getHours();
  }
  return null;
}
function collectBindingCellTargets2(workbookValue, itemValue) {
  var selectedValue = workbookValue && workbookValue.workbook && workbookValue.workbook.sheets ? workbookValue.workbook.sheets[(workbookValue.workbook.sheetOrder || [])[0]] || Object.values(workbookValue.workbook.sheets)[0] : null,
    selectedValue2 = selectedValue && selectedValue.cellData && selectedValue.cellData[itemValue] || {},
    itemList = [],
    itemList2 = [];
  if (Object.keys(selectedValue2).sort(function (leftItem, leftItem2) {
    return Number(leftItem) - Number(leftItem2);
  }).forEach(function (item) {
    var localValue,
      matchValue2 = (localValue = selectedValue2[item], localValue ? "string" == typeof localValue.v ? localValue.v : "string" != typeof localValue.f || localValue.f.startsWith("=") ? "" : localValue.f : "").trim().match(literalValue);
    if (matchValue2) {
      var memberValue = matchValue2[1],
        matchValue3 = memberValue.match(literalValue2);
      matchValue3 ? itemList.push({
        key: memberValue,
        hour: Number(matchValue3[2]),
        column: Number(item)
      }) : itemList2.push({
        key: memberValue,
        column: Number(item)
      });
    }
  }), itemList.length < 2 || !itemList2.length) return null;
  var normalizedText2 = itemList[0].key.replace(/\d+$/, "");
  if (!/^h(our)?$|^t$/i.test(normalizedText2)) return null;
  if (!itemList.every(function (item2) {
    return item2.key === "".concat(normalizedText2).concat(item2.hour);
  })) return null;
  var selectedValue3 = workbookValue && workbookValue.datasetOptions || {},
    selectedValue4 = Array.isArray(workbookValue && workbookValue.datasetFields) ? workbookValue.datasetFields : [],
    selectedValue5 = String(selectedValue3.matrixTimeField || "").trim() || (selectedValue4.find(function (item3) {
      return "time" === String(item3.type || "").toLowerCase();
    }) || {}).name || "recordTime",
    selectedValue6 = String(selectedValue3.aggregateField || "").trim() || (selectedValue4.find(function (item4) {
      return /value|num|val/i.test(String(item4.name || ""));
    }) || {}).name || "dataValue",
    normalizedText3 = String(selectedValue3.aggregate || "avg").toLowerCase();
  return {
    buckets: itemList.sort(function (leftItem3, leftItem4) {
      return leftItem3.hour - leftItem4.hour;
    }),
    dimensions: itemList2,
    hourField: selectedValue5,
    valueField: selectedValue6,
    aggregate: normalizedText3
  };
}
function resolveBindingBucketExpression2(lengthValue, bucketsValue) {
  if (!(Array.isArray(lengthValue) && lengthValue.length && bucketsValue && bucketsValue.buckets.length)) return null;
  var keyValue = bucketsValue.buckets[0].key;
  if (lengthValue[0] && void 0 !== lengthValue[0][keyValue]) return null;
  var valueMap = new Map();
  return lengthValue.forEach(function (item5) {
    if (item5) {
      var computedValue = getHoursResult(item5[bucketsValue.hourField]);
      if (null !== computedValue) {
        var findValue = bucketsValue.buckets.find(function (item6) {
          return item6.hour === computedValue;
        });
        if (findValue) {
          var joinedText = bucketsValue.dimensions.map(function (item7) {
              return String(void 0 === item5[item7.key] ? "" : item5[item7.key]);
            }).join(""),
            getValue = valueMap.get(joinedText);
          getValue || (getValue = {
            values: {}
          }, bucketsValue.dimensions.forEach(function (item8) {
            getValue[item8.key] = item5[item8.key];
          }), valueMap.set(joinedText, getValue));
          var selectedValue7 = getValue.values[findValue.key] || (getValue.values[findValue.key] = []),
            numericValue3 = Number(item5[bucketsValue.valueField]);
          Number.isFinite(numericValue3) && selectedValue7.push(numericValue3);
        }
      }
    }
  }), valueMap.size ? Array.from(valueMap.values()).map(function (item9) {
    var resultRecord = {};
    return bucketsValue.dimensions.forEach(function (item10) {
      resultRecord[item10.key] = item9[item10.key];
    }), bucketsValue.buckets.forEach(function (item11) {
      var computedValue2 = function (lengthValue2, itemIndex) {
        if (!lengthValue2.length) return null;
        switch (itemIndex) {
          case "sum":
            return lengthValue2.reduce(function (accumulator, currentItem) {
              return accumulator + currentItem;
            }, 0);
          case "max":
            return Math.max.apply(Math, toConsumableArray(lengthValue2));
          case "min":
            return Math.min.apply(Math, toConsumableArray(lengthValue2));
          case "count":
            return lengthValue2.length;
          case "first":
            return lengthValue2[0];
          case "last":
            return lengthValue2[lengthValue2.length - 1];
          default:
            return lengthValue2.reduce(function (accumulator2, currentItem2) {
              return accumulator2 + currentItem2;
            }, 0) / lengthValue2.length;
        }
      }(item9.values[item11.key] || [], bucketsValue.aggregate);
      resultRecord[item11.key] = null === computedValue2 ? "" : Math.round(10000 * computedValue2) / 10000;
    }), resultRecord;
  }) : null;
}
function buildBindingHourBuckets2(lengthValue3) {
  var selectedValue8 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (!Array.isArray(lengthValue3) || !lengthValue3.length) return null;
  var selectedValue9 = selectedValue8.hourField || "recordTime",
    selectedValue10 = selectedValue8.keyPrefix || "h",
    selectedValue11 = selectedValue8.labelPrefix || "",
    selectedValue12 = void 0 === selectedValue8.labelSuffix ? "h" : selectedValue8.labelSuffix,
    selectedValue13 = Number(selectedValue8.width) || 64,
    valueSet = new Set();
  if (lengthValue3.forEach(function (item12) {
    var computedValue3 = getHoursResult(item12 && item12[selectedValue9]);
    null !== computedValue3 && valueSet.add(computedValue3);
  }), valueSet.size < 2) return null;
  var sortValue = Array.from(valueSet).sort(function (leftItem5, leftItem6) {
      return leftItem5 - leftItem6;
    }),
    memberValue2 = sortValue[0],
    memberValue3 = sortValue[sortValue.length - 1];
  if (memberValue3 - memberValue2 + 1 > 48) return null;
  for (var itemList3 = [], localValue2 = memberValue2; localValue2 <= memberValue3; localValue2 += 1) itemList3.push({
    key: "".concat(selectedValue10).concat(localValue2),
    label: "".concat(selectedValue11).concat(localValue2).concat(selectedValue12),
    width: selectedValue13,
    empty: !valueSet.has(localValue2)
  });
  return {
    buckets: itemList3,
    from: memberValue2,
    to: memberValue3,
    hours: sortValue.length
  };
}
export { collectBindingCellTargets2 as collectBindingCellTargets };
export { resolveBindingBucketExpression2 as resolveBindingBucketExpression };
export { buildBindingHourBuckets2 as buildBindingHourBuckets };