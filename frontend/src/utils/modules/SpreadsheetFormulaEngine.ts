import type { DynamicValue } from "@/types/dynamic";
import { typeOfValue } from "@/utils/common/collection"; // Recovered webpack module 1f00 from chunk-113db975.
// Extracted shared module 1f00
import { mergeRecords } from "@/utils/common/collection";
import { toArray } from "@/utils/common/collection";
import { createIterator } from "@/utils/common/collection";
import * as formulaParser from "@/utils/modules/FormulaParser";
import * as spreadsheetFormulaFunctions from "@/utils/modules/SpreadsheetFormulaFunctions";
import * as bindingExpressionResolver from "@/utils/modules/BindingExpressionResolver";
var numericValue: DynamicValue = 2,
  valueSet: DynamicValue = new Set(["recordTime", "record_time", "happenTime", "happen_time", "clearTime", "clear_time", "createTime", "create_time", "updateTime", "update_time", "startTime", "start_time", "endTime", "end_time", "createdAt", "created_at", "updatedAt", "updated_at", "deletedAt", "deleted_at"]);
function resolveValue(itemValue?: DynamicValue, currentFieldValue?: DynamicValue) {
  return Object.prototype.hasOwnProperty.call(itemValue || {}, currentFieldValue);
}
function cloneValue(entryValue?: DynamicValue) {
  return entryValue ? JSON.parse(JSON.stringify(entryValue)) : entryValue;
}
function isFiniteResult(dataValue?: DynamicValue, optionValue?: DynamicValue) {
  var numericValueSecondary: DynamicValue = Number(dataValue);
  return Number.isFinite(numericValueSecondary) ? numericValueSecondary : optionValue;
}
function keysResult(inputValue?: DynamicValue) {
  return Object.keys(inputValue || {}).some(function (entryItem?: DynamicValue) {
    return formatCellDisplayValue(inputValue[entryItem]);
  });
}
function toLowerCaseResult(resultValue?: DynamicValue, toLowerCaseValue?: DynamicValue) {
  if (toLowerCaseValue) {
    if (resolveValue(resultValue, toLowerCaseValue)) return resultValue[toLowerCaseValue];
    var execValue: DynamicValue = /^(?:param|parameters)\.(.+)$/i.exec(String(toLowerCaseValue));
    if (execValue) {
      var selectedValue: DynamicValue = resultValue[String(toLowerCaseValue).slice(0, String(toLowerCaseValue).indexOf("."))] || {},
        findValue: DynamicValue = Object.keys(selectedValue).find(function (entryItemSecondary?: DynamicValue) {
          return entryItemSecondary.toLowerCase() === execValue[1].toLowerCase();
        });
      return findValue ? selectedValue[findValue] : void 0;
    }
    var findValueSecondary: DynamicValue = Object.keys(resultValue || {}).find(function (entryItemTertiary?: DynamicValue) {
      return entryItemTertiary.toLowerCase() === toLowerCaseValue.toLowerCase();
    });
    return findValueSecondary ? resultValue[findValueSecondary] : String(toLowerCaseValue).split(".").reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
      if (null != accumulator) {
        if (resolveValue(accumulator, currentItem)) return accumulator[currentItem];
        var findValueTertiary: DynamicValue = Object.keys(accumulator).find(function (entryItemQuaternary?: DynamicValue) {
          return entryItemQuaternary.toLowerCase() === currentItem.toLowerCase();
        });
        return findValueTertiary ? accumulator[findValueTertiary] : accumulator[currentItem];
      }
    }, resultValue);
  }
}
function formatCellDisplayValue(vValue?: DynamicValue) {
  if (!vValue) return "";
  var localValue: DynamicValue,
    derivedList: DynamicValue = [vValue.v, vValue.f, resolveValueSecondary(vValue)].filter(function (entryItemQuinary?: DynamicValue) {
      return "string" == typeof entryItemQuinary;
    }),
    computedValue: DynamicValue = createIterator(derivedList);
  try {
    for (computedValue.s(); !(localValue = computedValue.n()).done;) {
      var fieldValue: DynamicValue = localValue.value,
        execValueSecondary: DynamicValue = /\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/.exec(fieldValue);
      if (execValueSecondary) return execValueSecondary[1];
    }
  } catch (currentFieldValueSecondary: DynamicValue) {
    computedValue.e(currentFieldValueSecondary);
  } finally {
    computedValue.f();
  }
  return "";
}
function formattedText(vValueSecondary?: DynamicValue) {
  if (!vValueSecondary) return "";
  var currentFieldValueTertiary: DynamicValue,
    derivedListSecondary: DynamicValue = [vValueSecondary.v, vValueSecondary.f, resolveValueSecondary(vValueSecondary)].filter(function (entryItemSenary?: DynamicValue) {
      return "string" == typeof entryItemSenary;
    }),
    computedValueSecondary: DynamicValue = createIterator(derivedListSecondary);
  try {
    for (computedValueSecondary.s(); !(currentFieldValueTertiary = computedValueSecondary.n()).done;) {
      var fieldValueSecondary: DynamicValue = currentFieldValueTertiary.value,
        execValueTertiary: DynamicValue = /^\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}$/.exec(fieldValueSecondary);
      if (execValueTertiary) return execValueTertiary[1];
    }
  } catch (currentFieldValueQuaternary: DynamicValue) {
    computedValueSecondary.e(currentFieldValueQuaternary);
  } finally {
    computedValueSecondary.f();
  }
  return "";
}
function resolveValueSecondary(vValueTertiary?: DynamicValue) {
  return vValueTertiary ? "string" == typeof vValueTertiary.v ? vValueTertiary.v : vValueTertiary.p && vValueTertiary.p.body && "string" == typeof vValueTertiary.p.body.dataStream ? vValueTertiary.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
}
function maxResult(bindingsValue?: DynamicValue) {
  var selectedValueSecondary: DynamicValue = bindingsValue && bindingsValue.bindings || {};
  return Math.max(Math.floor(isFiniteResult(selectedValueSecondary.detailRow, numericValue)), 0);
}
function getCellDataByAddress(cellValue?: DynamicValue, rowValue?: DynamicValue) {
  return keysResult(((cellValue || {}).cellData || {})[maxResult(rowValue)] || {});
}
function getSheetIdList(sheetsValue?: DynamicValue) {
  var selectedValueTertiary: DynamicValue = sheetsValue && sheetsValue.sheets || {};
  return toArray(new Set(([] as DynamicValue[]).concat(toArray(Array.isArray(sheetsValue && sheetsValue.sheetOrder) ? sheetsValue.sheetOrder : []), toArray(Object.keys(selectedValueTertiary))))).filter(function (entryItemSeptenary?: DynamicValue) {
    return selectedValueTertiary[entryItemSeptenary];
  });
}
function keysResultSecondary(payloadValue?: DynamicValue, fieldsValue?: DynamicValue) {
  var resultRecord: DynamicValue = {};
  (fieldsValue.fields || []).forEach(function (entryItemOctonary?: DynamicValue) {
    var computedValueTertiary: DynamicValue = isFiniteResult(entryItemOctonary.column, -1),
      computedValueQuaternary: DynamicValue = function (recordItem?: DynamicValue) {
        return recordItem && (recordItem.field || recordItem.name || recordItem.key);
      }(entryItemOctonary);
    computedValueTertiary >= 0 && computedValueQuaternary && (resultRecord[String(computedValueTertiary)] = entryItemOctonary);
  });
  var itemList: DynamicValue[] = [];
  return Object.keys(payloadValue || {}).forEach(function (entryItemNonary?: DynamicValue) {
    var computedValueQuinary: DynamicValue = formatCellDisplayValue(payloadValue[entryItemNonary]);
    if (computedValueQuinary) {
      var selectedValueQuaternary: DynamicValue = resultRecord[entryItemNonary] || {};
      itemList.push(mergeRecords(mergeRecords({}, selectedValueQuaternary), {}, {
        field: computedValueQuinary,
        column: isFiniteResult(entryItemNonary, selectedValueQuaternary.column)
      }));
    }
  }), itemList;
}
function resolveCellFieldDetail(fieldValueTertiary?: DynamicValue, fieldValueQuaternary?: DynamicValue, fieldValueQuinary?: DynamicValue) {
  var computedValueSenary: DynamicValue = resolveValueQuinary(fieldValueTertiary);
  if (!computedValueSenary || !computedValueSenary.sheet) return mergeRecords(mergeRecords({}, fieldValueQuinary), {}, {
    fields: []
  });
  var computedValueSeptenary: DynamicValue = maxResult(fieldValueQuaternary),
    selectedValueQuinary: DynamicValue = (computedValueSenary.sheet.cellData || {})[computedValueSeptenary] || {};
  return mergeRecords(mergeRecords({}, fieldValueQuinary), {}, {
    detailRow: computedValueSeptenary,
    fields: keysResultSecondary(selectedValueQuinary, fieldValueQuinary)
  });
}
function isBuiltinFormulaSuffix(fieldValueSenary?: DynamicValue) {
  var popValue: DynamicValue = String(fieldValueSenary || "").split(".").pop();
  return valueSet.has(popValue);
}
function stringResult(fieldValueSeptenary?: DynamicValue) {
  if (null == fieldValueSeptenary || "" === fieldValueSeptenary) return "";
  var selectedValueSenary: DynamicValue = fieldValueSeptenary instanceof Date ? fieldValueSeptenary : new Date(fieldValueSeptenary);
  if (Number.isNaN(selectedValueSenary.getTime())) return String(fieldValueSeptenary);
  var handleAction: DynamicValue = function (fieldValueOctonary?: DynamicValue) {
    return String(fieldValueOctonary).padStart(2, "0");
  };
  return [selectedValueSenary.getFullYear(), handleAction(selectedValueSenary.getMonth() + 1), handleAction(selectedValueSenary.getDate())].join("-") + " ".concat(handleAction(selectedValueSenary.getHours()), ":").concat(handleAction(selectedValueSenary.getMinutes()), ":").concat(handleAction(selectedValueSenary.getSeconds()));
}
function resolveValueTertiary(fieldValueNonary?: DynamicValue, fieldValueDenary?: DynamicValue) {
  return null == fieldValueNonary ? "" : fieldValueNonary instanceof Date || fieldValueDenary && isBuiltinFormulaSuffix(fieldValueDenary) ? stringResult(fieldValueNonary) : "object" === typeOfValue(fieldValueNonary) ? JSON.stringify(fieldValueNonary) : fieldValueNonary;
}
function resolveValueQuaternary(replaceValue?: DynamicValue, fieldValueAuxiliary?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueSeptenary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  if ("string" != typeof replaceValue) return replaceValue;
  var execValueQuaternary: DynamicValue = /^\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}$/.exec(replaceValue);
  return execValueQuaternary && !selectedValueSeptenary ? resolveValueTertiary(toLowerCaseResult(fieldValueAuxiliary, execValueQuaternary[1]), execValueQuaternary[1]) : replaceValue.replace(/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g, function (leftItem?: DynamicValue, leftItemSecondary?: DynamicValue) {
    var computedValueOctonary: DynamicValue = toLowerCaseResult(fieldValueAuxiliary, leftItemSecondary);
    if (null == computedValueOctonary) return selectedValueSeptenary ? "\"\"" : "";
    var computedValueNonary: DynamicValue = resolveValueTertiary(computedValueOctonary, leftItemSecondary);
    return selectedValueSeptenary ? "number" == typeof computedValueNonary && Number.isFinite(computedValueNonary) ? String(computedValueNonary) : JSON.stringify(String(computedValueNonary)) : String(computedValueNonary);
  });
}
function resolveValueQuinary(sheetsValueSecondary?: DynamicValue) {
  if (!sheetsValueSecondary || !sheetsValueSecondary.sheets) return null;
  var selectedValueOctonary: DynamicValue = Array.isArray(sheetsValueSecondary.sheetOrder) ? sheetsValueSecondary.sheetOrder : [],
    findValueQuaternary: DynamicValue = ([] as DynamicValue[]).concat(toArray(selectedValueOctonary), toArray(Object.keys(sheetsValueSecondary.sheets))).find(function (entryItemDenary?: DynamicValue) {
      return entryItemDenary && sheetsValueSecondary.sheets[entryItemDenary];
    });
  return findValueQuaternary ? {
    id: findValueQuaternary,
    sheet: sheetsValueSecondary.sheets[findValueQuaternary]
  } : null;
}
function keysResultTertiary(fieldValueAlternate?: DynamicValue, fieldValueBackup?: DynamicValue, fieldValueCached?: DynamicValue) {
  var resultRecordSecondary: DynamicValue = {};
  return Object.keys(fieldValueAlternate || {}).forEach(function (entryItemAuxiliary?: DynamicValue) {
    var computedValueDenary: DynamicValue = isFiniteResult(entryItemAuxiliary, -1);
    computedValueDenary < 0 || (resultRecordSecondary[computedValueDenary > fieldValueBackup ? computedValueDenary + fieldValueCached : computedValueDenary] = cloneValue(fieldValueAlternate[entryItemAuxiliary]));
  }), resultRecordSecondary;
}
function keysResultQuaternary(fieldValueCandidate?: DynamicValue) {
  return Object.keys(fieldValueCandidate || {}).reduce(function (accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
    return Math.max(accumulatorSecondary, isFiniteResult(currentItemSecondary, -1));
  }, -1);
}
function keysResultQuinary(fieldValueCaptured?: DynamicValue) {
  return Object.keys(fieldValueCaptured || {}).reduce(function (accumulatorTertiary?: DynamicValue, currentItemTertiary?: DynamicValue) {
    return Object.keys(fieldValueCaptured[currentItemTertiary] || {}).reduce(function (accumulatorQuaternary?: DynamicValue, currentItemQuaternary?: DynamicValue) {
      return Math.max(accumulatorQuaternary, isFiniteResult(currentItemQuaternary, -1));
    }, accumulatorTertiary);
  }, -1);
}
function maxResultSecondary(fieldValueCombined?: DynamicValue) {
  return (fieldValueCombined || []).reduce(function (accumulatorQuinary?: DynamicValue, currentItemQuinary?: DynamicValue) {
    return Math.max(accumulatorQuinary, isFiniteResult(currentItemQuinary && currentItemQuinary.endRow, -1));
  }, -1);
}
function maxResultTertiary(fieldValueCompact?: DynamicValue) {
  return (fieldValueCompact || []).reduce(function (accumulatorSenary?: DynamicValue, currentItemSenary?: DynamicValue) {
    return Math.max(accumulatorSenary, isFiniteResult(currentItemSenary && currentItemSenary.endColumn, -1));
  }, -1);
}
function stringResultSecondary(fieldValueComputed?: DynamicValue, fieldValueContextual?: DynamicValue) {
  return String(fieldValueComputed).split(/("(?:[^"]|"")*")/g).map(function (entryItemAlternate?: DynamicValue, itemIndex?: DynamicValue) {
    if (itemIndex % 2) return entryItemAlternate;
    var textPayload: DynamicValue = "";
    return entryItemAlternate.replace(/(?:(?:'((?:(?:[\0-&\(-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|'')+)'|((?:[A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])(?:[\.0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])*))!)?(\$?[A-Z]{1,3})(\$?)([1-9][0-9]*)(?![\(\.0-9A-Z_a-z])/g, function (leftItemTertiary?: DynamicValue, leftItemQuaternary?: DynamicValue, leftItemQuinary?: DynamicValue, leftItemSenary?: DynamicValue, leftItemSeptenary?: DynamicValue, leftItemOctonary?: DynamicValue, leftItemNonary?: DynamicValue) {
      var memberValue: DynamicValue = entryItemAlternate[leftItemNonary - 1];
      if (memberValue && /(?:[\$\.0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])/.test(memberValue)) return leftItemTertiary;
      var computedValueAuxiliary: DynamicValue = leftItemTertiary.length - leftItemSenary.length - leftItemSeptenary.length - leftItemOctonary.length,
        derivedListTertiary: DynamicValue = leftItemTertiary.slice(0, computedValueAuxiliary),
        computedValueAlternate: DynamicValue = ":" === memberValue,
        normalizedText: DynamicValue = (leftItemQuaternary || leftItemQuinary || (computedValueAlternate ? textPayload : "")).replace(/''/g, "'");
      return textPayload = normalizedText, "".concat(derivedListTertiary).concat(leftItemSenary).concat(leftItemSeptenary).concat(fieldValueContextual(Number(leftItemOctonary), "$" === leftItemSeptenary, normalizedText, computedValueAlternate));
    });
  }).join("");
}
function keysResultSenary(fieldValueCurrent?: DynamicValue, fieldValueDerived?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueNonary: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
    resultRecordTertiary: DynamicValue = {};
  return Object.keys(fieldValueCurrent || {}).forEach(function (entryItemBackup?: DynamicValue) {
    var item13Value: DynamicValue = fieldValueCurrent[entryItemBackup];
    if (item13Value) {
      var currentFieldValueQuinary: DynamicValue,
        currentFieldValueSenary: DynamicValue,
        computedValueBackup: DynamicValue = cloneValue(item13Value),
        computedValueCached: DynamicValue = formattedText(computedValueBackup);
      computedValueCached ? (computedValueBackup.v = resolveValueTertiary(toLowerCaseResult(fieldValueDerived, computedValueCached), computedValueCached), delete computedValueBackup.t, delete computedValueBackup.f, computedValueBackup.p && (computedValueBackup.p = null)) : (resolveValue(computedValueBackup, "v") && (computedValueBackup.v = resolveValueQuaternary(computedValueBackup.v, fieldValueDerived)), resolveValue(computedValueBackup, "f") && (computedValueBackup.f = (currentFieldValueQuinary = computedValueBackup.f, currentFieldValueSenary = selectedValueNonary, currentFieldValueQuinary && currentFieldValueSenary ? stringResultSecondary(currentFieldValueQuinary, function (fieldValueDetailed?: DynamicValue, itemIndexSecondary?: DynamicValue) {
        return itemIndexSecondary ? fieldValueDetailed : fieldValueDetailed + currentFieldValueSenary;
      }) : currentFieldValueQuinary)), computedValueBackup.p && formatCellDisplayValue(computedValueBackup) && (computedValueBackup.v = resolveValueQuaternary(resolveValueSecondary(computedValueBackup), fieldValueDerived), computedValueBackup.p = null));
      resultRecordTertiary[entryItemBackup] = computedValueBackup;
    } else resultRecordTertiary[entryItemBackup] = item13Value;
  }), resultRecordTertiary;
}
function isArrayResult(lengthValue?: DynamicValue) {
  return Array.isArray(lengthValue) && lengthValue.length ? lengthValue : [{}];
}
function extendsHelperResult(mapValue?: DynamicValue, parameterValuesValue?: DynamicValue) {
  var selectedValueDenary: DynamicValue = parameterValuesValue && parameterValuesValue.parameterValues && "object" === typeOfValue(parameterValuesValue.parameterValues) ? parameterValuesValue.parameterValues : {};
  return mapValue.map(function (entryItemCached?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItemCached), {}, {
      param: selectedValueDenary,
      parameters: selectedValueDenary
    });
  });
}
function toLowerCaseResultSecondary(fieldValueEffective?: DynamicValue, recordData?: DynamicValue) {
  var fieldValueExpanded: DynamicValue = recordData.value,
    selectedValueAuxiliary: DynamicValue = null == fieldValueEffective ? "" : String(fieldValueEffective),
    selectedValueAlternate: DynamicValue = null == fieldValueExpanded ? "" : String(fieldValueExpanded),
    numericValueTertiary: DynamicValue = Number(fieldValueEffective),
    numericValueQuaternary: DynamicValue = Number(fieldValueExpanded),
    selectedValueBackup: DynamicValue = "" !== selectedValueAuxiliary && "" !== selectedValueAlternate && Number.isFinite(numericValueTertiary) && Number.isFinite(numericValueQuaternary);
  switch (recordData.operator || "eq") {
    case "ne":
      return selectedValueAuxiliary.toLowerCase() !== selectedValueAlternate.toLowerCase();
    case "gt":
      return selectedValueBackup && numericValueTertiary > numericValueQuaternary;
    case "gte":
      return selectedValueBackup && numericValueTertiary >= numericValueQuaternary;
    case "lt":
      return selectedValueBackup && numericValueTertiary < numericValueQuaternary;
    case "lte":
      return selectedValueBackup && numericValueTertiary <= numericValueQuaternary;
    case "contains":
      return selectedValueAuxiliary.toLowerCase().includes(selectedValueAlternate.toLowerCase());
    case "notEmpty":
      return "" !== selectedValueAuxiliary.trim();
    case "empty":
      return "" === selectedValueAuxiliary.trim();
    default:
      return selectedValueBackup ? numericValueTertiary === numericValueQuaternary : selectedValueAuxiliary.toLowerCase() === selectedValueAlternate.toLowerCase();
  }
}
function toLowerCaseResultTertiary(replaceValueSecondary?: DynamicValue, fieldValueExtended?: DynamicValue) {
  return "string" == typeof replaceValueSecondary && replaceValueSecondary ? replaceValueSecondary.replace(/\{\{\s*(?:param|parameters)\.([^{}]+?)\s*\}\}/gi, function (leftItemDenary?: DynamicValue, leftItemAuxiliary?: DynamicValue) {
    var currentFieldValueSeptenary: DynamicValue,
      findValueQuinary: DynamicValue = Object.keys(fieldValueExtended || {}).find(function (entryItemCandidate?: DynamicValue) {
        return entryItemCandidate.toLowerCase() === leftItemAuxiliary.trim().toLowerCase();
      });
    return void 0 === findValueQuinary ? leftItemDenary : "number" == typeof (currentFieldValueSeptenary = fieldValueExtended[findValueQuinary]) && Number.isFinite(currentFieldValueSeptenary) ? String(currentFieldValueSeptenary) : "boolean" == typeof currentFieldValueSeptenary ? currentFieldValueSeptenary ? "TRUE()" : "FALSE()" : null == currentFieldValueSeptenary ? "\"\"" : "\"".concat(String(currentFieldValueSeptenary).replace(/"/g, "\"\""), "\"");
  }) : replaceValueSecondary;
}
function resolveValueSenary(sheetsValueTertiary?: DynamicValue, fieldValueFallback?: DynamicValue) {
  Object.values(sheetsValueTertiary && sheetsValueTertiary.sheets || {}).forEach(function (entryItemCaptured?: DynamicValue) {
    Object.values(entryItemCaptured && entryItemCaptured.cellData || {}).forEach(function (entryItemCombined?: DynamicValue) {
      Object.values(entryItemCombined || {}).forEach(function (entryItemCompact?: DynamicValue) {
        entryItemCompact && "string" == typeof entryItemCompact.f && (entryItemCompact.f = toLowerCaseResultTertiary(entryItemCompact.f, fieldValueFallback));
      });
    });
  });
}
function buildSheetExportRows(workbookValue?: DynamicValue, fieldValueFiltered?: DynamicValue) {
  if (!workbookValue || !workbookValue.workbook || !workbookValue.workbook.sheets) return [];
  if (workbookValue.previewExpanded) return [];
  var workbookValueSecondary: DynamicValue = workbookValue.workbook,
    computedValueCandidate: DynamicValue = maxResult(workbookValue),
    maxValue: DynamicValue = Math.max(isArrayResult(fieldValueFiltered).length - 1, 0),
    selectedValueCached: DynamicValue = workbookValue.parameterValues || {},
    memberValueSecondary: DynamicValue = extendsHelperResult(isArrayResult(fieldValueFiltered), workbookValue)[0],
    secondaryUuidList: DynamicValue = [];
  return getSheetIdList(workbookValueSecondary).forEach(function (entryItemComputed?: DynamicValue) {
    var item19Value: DynamicValue = workbookValueSecondary.sheets[entryItemComputed];
    if (item19Value) {
      var selectedValueCandidate: DynamicValue = getCellDataByAddress(item19Value, workbookValue) ? maxValue : 0;
      Object.keys(item19Value.cellData || {}).forEach(function (entryItemContextual?: DynamicValue) {
        var computedValueCaptured: DynamicValue = isFiniteResult(entryItemContextual, -1);
        computedValueCaptured < 0 || computedValueCaptured === computedValueCandidate || Object.keys(item19Value.cellData[entryItemContextual] || {}).forEach(function (entryItemCurrent?: DynamicValue) {
          var item21Value: DynamicValue = item19Value.cellData[entryItemContextual][entryItemCurrent],
            computedValueCombined: DynamicValue = formatCellDisplayValue(item21Value);
          if (function (vValueQuaternary?: DynamicValue) {
            return !!vValueQuaternary && (!(!resolveValue(vValueQuaternary, "v") || void 0 === vValueQuaternary.v || null === vValueQuaternary.v || "" === vValueQuaternary.v) || Boolean(vValueQuaternary.p && vValueQuaternary.p.body && vValueQuaternary.p.body.dataStream));
          }(item21Value) && ("string" != typeof item21Value.f || computedValueCombined)) {
            var computedValueCompact: DynamicValue = cloneValue(item21Value),
              computedValueComputed: DynamicValue = formattedText(computedValueCompact);
            computedValueComputed ? (computedValueCompact.v = resolveValueTertiary(toLowerCaseResult(memberValueSecondary, computedValueComputed), computedValueComputed), delete computedValueCompact.f, computedValueCompact.p && (computedValueCompact.p = null)) : computedValueCombined && ("string" == typeof computedValueCompact.v ? computedValueCompact.v = resolveValueQuaternary(computedValueCompact.v, memberValueSecondary) : (computedValueCompact.v = resolveValueQuaternary(resolveValueSecondary(computedValueCompact), memberValueSecondary), computedValueCompact.p && (computedValueCompact.p = null)), "string" == typeof computedValueCompact.f && (computedValueCompact.f = toLowerCaseResultTertiary(spreadsheetFormulaFunctions.createFormulaFunctionDefinition(computedValueCompact.f, workbookValue.bindings || {}, {
              detailRow: computedValueCandidate,
              row: computedValueCaptured > computedValueCandidate ? computedValueCaptured + selectedValueCandidate : computedValueCaptured
            }), selectedValueCached)));
            secondaryUuidList.push({
              sheetId: entryItemComputed,
              row: computedValueCaptured > computedValueCandidate ? computedValueCaptured + selectedValueCandidate : computedValueCaptured,
              column: isFiniteResult(entryItemCurrent, -1),
              cellData: computedValueCompact
            });
          }
        });
      });
    }
  }), secondaryUuidList.filter(function (entryItemDerived?: DynamicValue) {
    return entryItemDerived.column >= 0;
  });
}
function buildSheetRenderState(workbookValueTertiary?: DynamicValue, fieldValueGrouped?: DynamicValue) {
  if (!workbookValueTertiary || !workbookValueTertiary.workbook || !workbookValueTertiary.workbook.sheets) return null;
  var workbookValueQuaternary: DynamicValue = workbookValueTertiary.workbook,
    computedValueContextual: DynamicValue = cloneValue(workbookValueTertiary.workbook),
    selectedValueCaptured: DynamicValue = workbookValueTertiary.bindings || {},
    computedValueCurrent: DynamicValue = maxResult(workbookValueTertiary),
    collectBindingCellTargetsValue: DynamicValue = bindingExpressionResolver.collectBindingCellTargets(workbookValueTertiary, computedValueCurrent),
    computedValueDerived: DynamicValue = extendsHelperResult((collectBindingCellTargetsValue ? bindingExpressionResolver.resolveBindingBucketExpression(isArrayResult(fieldValueGrouped), collectBindingCellTargetsValue) : null) || isArrayResult(fieldValueGrouped), workbookValueTertiary),
    computedValueDetailed: DynamicValue = getSheetIdList(computedValueContextual);
  if (workbookValueTertiary.previewExpanded) return resolveValueSenary(computedValueContextual, workbookValueTertiary.parameterValues || {}), formulaParser.createWorkbookReferenceResolver(computedValueContextual, mergeRecords(mergeRecords({}, formulaParser.createFieldDisplayResolver(computedValueDerived, computedValueCurrent, {
    identityFields: [(workbookValueTertiary.datasetOptions || {}).externalDataColumn]
  })), {}, {
    getName: function (fieldValueHandled?: DynamicValue) {
      var normalizedTextSecondary: DynamicValue = String(fieldValueHandled || "").replace(/^(?:param|parameters)\./i, ""),
        findValueSenary: DynamicValue = Object.keys(workbookValueTertiary.parameterValues || {}).find(function (entryItemDetailed?: DynamicValue) {
          return entryItemDetailed.toLowerCase() === normalizedTextSecondary.toLowerCase();
        });
      return void 0 !== findValueSenary ? workbookValueTertiary.parameterValues[findValueSenary] : "#NAME?";
    }
  }));
  var valueSetSecondary: DynamicValue = new Set(computedValueDetailed.filter(function (entryItemEffective?: DynamicValue) {
      return getCellDataByAddress(computedValueContextual.sheets[entryItemEffective], workbookValueTertiary);
    })),
    maxValueSecondary: DynamicValue = Math.max(computedValueDerived.length - 1, 0);
  return maxValueSecondary && computedValueDetailed.forEach(function (entryItemExpanded?: DynamicValue) {
    var item25Value: DynamicValue = computedValueContextual.sheets[entryItemExpanded];
    Object.keys(item25Value.cellData || {}).forEach(function (entryItemExtended?: DynamicValue) {
      Object.values(item25Value.cellData[entryItemExtended] || {}).forEach(function (entryItemFallback?: DynamicValue) {
        entryItemFallback && entryItemFallback.f && (entryItemFallback.f = stringResultSecondary(entryItemFallback.f, function (fieldValueIncoming?: DynamicValue, itemIndexTertiary?: DynamicValue, itemIndexQuaternary?: DynamicValue, itemIndexQuinary?: DynamicValue) {
          var selectedValueCombined: DynamicValue = itemIndexQuaternary ? computedValueDetailed.find(function (entryItemFiltered?: DynamicValue) {
            return entryItemFiltered === itemIndexQuaternary || computedValueContextual.sheets[entryItemFiltered].name === itemIndexQuaternary;
          }) : entryItemExpanded;
          return valueSetSecondary.has(selectedValueCombined) && (fieldValueIncoming > computedValueCurrent + 1 || itemIndexQuinary && fieldValueIncoming === computedValueCurrent + 1) ? fieldValueIncoming + maxValueSecondary : fieldValueIncoming;
        }));
      });
    });
  }), computedValueDetailed.forEach(function (entryItemGrouped?: DynamicValue) {
    var item29Value: DynamicValue = computedValueContextual.sheets[entryItemGrouped];
    item29Value && (valueSetSecondary.has(entryItemGrouped) ? function (cellDataValue?: DynamicValue, itemIndexSenary?: DynamicValue, itemIndexSeptenary?: DynamicValue) {
      var maxValueTertiary: DynamicValue = Math.max(itemIndexSeptenary.length - 1, 0);
      cellDataValue.cellData = cellDataValue.cellData || {};
      cellDataValue.rowData = cellDataValue.rowData || {};
      cellDataValue.mergeData = cellDataValue.mergeData || [];
      var computedValueEffective: DynamicValue = cloneValue((cellDataValue.cellData || {})[itemIndexSenary] || {});
      if (maxValueTertiary > 0) {
        cellDataValue.cellData = keysResultTertiary(cellDataValue.cellData, itemIndexSenary, maxValueTertiary);
        cellDataValue.rowData = keysResultTertiary(cellDataValue.rowData, itemIndexSenary, maxValueTertiary);
        for (var computedValueExpanded: DynamicValue = cloneValue((cellDataValue.rowData || {})[itemIndexSenary] || {}), numericValueQuinary = 1; numericValueQuinary < itemIndexSeptenary.length; numericValueQuinary += 1) cellDataValue.rowData[itemIndexSenary + numericValueQuinary] = cloneValue(computedValueExpanded);
        var derivedListQuaternary: DynamicValue = (cellDataValue.mergeData || []).filter(function (entryItemHandled?: DynamicValue) {
          return Number(entryItemHandled.startRow) === itemIndexSenary && Number(entryItemHandled.endRow) === itemIndexSenary;
        }).map(function (entryItemIncoming?: DynamicValue) {
          return cloneValue(entryItemIncoming);
        });
        cellDataValue.mergeData = (cellDataValue.mergeData || []).map(function (entryItemIndexed?: DynamicValue) {
          return function (fieldValueIndexed?: DynamicValue, itemIndexOctonary?: DynamicValue, itemIndexNonary?: DynamicValue) {
            var computedValueFallback: DynamicValue = cloneValue(fieldValueIndexed),
              computedValueFiltered: DynamicValue = isFiniteResult(computedValueFallback.startRow, -1),
              computedValueGrouped: DynamicValue = isFiniteResult(computedValueFallback.endRow, -1),
              computedValueHandled: DynamicValue = isFiniteResult(computedValueFallback.startColumn, -1),
              computedValueIncoming: DynamicValue = isFiniteResult(computedValueFallback.endColumn, -1);
            return computedValueFallback.startRow = computedValueFiltered, computedValueFallback.endRow = computedValueGrouped, computedValueFallback.startColumn = computedValueHandled, computedValueFallback.endColumn = computedValueIncoming, computedValueFiltered > itemIndexOctonary ? (computedValueFallback.startRow = computedValueFiltered + itemIndexNonary, computedValueFallback.endRow = computedValueGrouped + itemIndexNonary) : computedValueGrouped > itemIndexOctonary && (computedValueFallback.endRow = computedValueGrouped + itemIndexNonary), computedValueFallback;
          }(entryItemIndexed, itemIndexSenary, maxValueTertiary);
        });
        for (var handleActionSecondary: DynamicValue = function (fieldValueJoined?: DynamicValue) {
            derivedListQuaternary.forEach(function (entryItemJoined?: DynamicValue) {
              cellDataValue.mergeData.push(mergeRecords(mergeRecords({}, entryItemJoined), {}, {
                startRow: Number(entryItemJoined.startRow) + fieldValueJoined,
                endRow: Number(entryItemJoined.endRow) + fieldValueJoined
              }));
            });
          }, numericValueSenary = 1; numericValueSenary < itemIndexSeptenary.length; numericValueSenary += 1) handleActionSecondary(numericValueSenary);
      }
      (function (cellDataValueSecondary?: DynamicValue, itemIndexDenary?: DynamicValue, itemIndexAuxiliary?: DynamicValue) {
        Object.keys(cellDataValueSecondary.cellData || {}).forEach(function (entryItemKeyed?: DynamicValue) {
          isFiniteResult(entryItemKeyed, -1) !== itemIndexDenary && (cellDataValueSecondary.cellData[entryItemKeyed] = keysResultSenary(cellDataValueSecondary.cellData[entryItemKeyed], itemIndexAuxiliary));
        });
      })(cellDataValue, itemIndexSenary, itemIndexSeptenary[0]);
      itemIndexSeptenary.forEach(function (entryItemLinked?: DynamicValue, itemIndexAlternate?: DynamicValue) {
        cellDataValue.cellData[itemIndexSenary + itemIndexAlternate] = keysResultSenary(computedValueEffective, entryItemLinked, itemIndexAlternate);
      });
      var computedValueExtended: DynamicValue = isFiniteResult(cellDataValue.rowCount, 0),
        maxValueQuaternary: DynamicValue = Math.max(itemIndexSenary + itemIndexSeptenary.length, keysResultQuaternary(cellDataValue.cellData) + 1, keysResultQuaternary(cellDataValue.rowData) + 1, maxResultSecondary(cellDataValue.mergeData) + 1);
      cellDataValue.rowCount = Math.max(computedValueExtended + maxValueTertiary, maxValueQuaternary);
      cellDataValue.columnCount = Math.max(isFiniteResult(cellDataValue.columnCount, 0), keysResultQuinary(cellDataValue.cellData) + 1, keysResultQuinary(cellDataValue.rowData) + 1, (currentFieldValueOctonary = cellDataValue.columnData, Object.keys(currentFieldValueOctonary || {}).reduce(function (accumulatorSeptenary?: DynamicValue, currentItemSeptenary?: DynamicValue) {
        return Math.max(accumulatorSeptenary, isFiniteResult(currentItemSeptenary, -1));
      }, -1) + 1), maxResultTertiary(cellDataValue.mergeData) + 1);
      var currentFieldValueOctonary: DynamicValue;
    }(item29Value, computedValueCurrent, computedValueDerived) : Object.keys(item29Value.cellData || {}).forEach(function (entryItemLocal?: DynamicValue) {
      item29Value.cellData[entryItemLocal] = keysResultSenary(item29Value.cellData[entryItemLocal], computedValueDerived[0]);
    }));
  }), function (stylesValue?: DynamicValue, itemIndexBackup?: DynamicValue, itemIndexCached?: DynamicValue, itemIndexCandidate?: DynamicValue, itemIndexCaptured?: DynamicValue) {
    var derivedListQuinary: DynamicValue = (Array.isArray(itemIndexCandidate) ? itemIndexCandidate : []).filter(function (entryItemMapped?: DynamicValue) {
      return entryItemMapped && entryItemMapped.field && entryItemMapped.style;
    });
    if (derivedListQuinary.length) {
      var selectedValueCompact: DynamicValue = stylesValue.styles || (stylesValue.styles = {}),
        valueMap: DynamicValue = new Map(Object.keys(selectedValueCompact).map(function (entryItemMerged?: DynamicValue) {
          return [JSON.stringify(selectedValueCompact[entryItemMerged]), entryItemMerged];
        })),
        combinedText: DynamicValue = Object.keys(selectedValueCompact).reduce(function (accumulatorOctonary?: DynamicValue, currentItemOctonary?: DynamicValue) {
          return Math.max(accumulatorOctonary, /^\d+$/.test(currentItemOctonary) ? Number(currentItemOctonary) : -1);
        }, -1) + 1;
      getSheetIdList(stylesValue).forEach(function (entryItemNested?: DynamicValue) {
        var selectedValueComputed: DynamicValue = itemIndexBackup.sheets && itemIndexBackup.sheets[entryItemNested],
          selectedValueContextual: DynamicValue = stylesValue.sheets && stylesValue.sheets[entryItemNested];
        if (selectedValueComputed && selectedValueContextual && getCellDataByAddress(selectedValueComputed, {
          bindings: {
            detailRow: itemIndexCaptured
          }
        })) {
          var selectedValueCurrent: DynamicValue = selectedValueComputed.cellData && selectedValueComputed.cellData[itemIndexCaptured] || {},
            reduceValue: DynamicValue = Object.keys(selectedValueCurrent).reduce(function (accumulatorNonary?: DynamicValue, currentItemNonary?: DynamicValue) {
              var computedValueIndexed: DynamicValue = formatCellDisplayValue(selectedValueCurrent[currentItemNonary]);
              return computedValueIndexed && (accumulatorNonary[currentItemNonary] = computedValueIndexed), accumulatorNonary;
            }, {});
          itemIndexCached.forEach(function (entryItemNormalized?: DynamicValue, itemIndexCombined?: DynamicValue) {
            var combinedTextSecondary: DynamicValue = itemIndexCaptured + itemIndexCombined,
              selectedValueDerived: DynamicValue = (selectedValueContextual.cellData || {})[combinedTextSecondary] || {};
            Object.keys(reduceValue).forEach(function (entryItemOrdered?: DynamicValue) {
              var currentFieldValueNonary: DynamicValue,
                item41Value: DynamicValue = reduceValue[entryItemOrdered],
                computedValueJoined: DynamicValue = toLowerCaseResult(entryItemNormalized, item41Value),
                itemListTertiary: DynamicValue = [],
                computedValueKeyed: DynamicValue = createIterator(derivedListQuinary);
              try {
                for (computedValueKeyed.s(); !(currentFieldValueNonary = computedValueKeyed.n()).done;) {
                  var fieldValueKeyed: DynamicValue = currentFieldValueNonary.value;
                  if (String(fieldValueKeyed.field).toLowerCase() === String(item41Value).toLowerCase() && toLowerCaseResultSecondary(computedValueJoined, fieldValueKeyed) && (itemListTertiary.push(fieldValueKeyed), fieldValueKeyed.stopIfTrue)) break;
                }
              } catch (currentFieldValueDenary: DynamicValue) {
                computedValueKeyed.e(currentFieldValueDenary);
              } finally {
                computedValueKeyed.f();
              }
              if (itemListTertiary.length) {
                if (itemListTertiary.some(function (entryItemOutgoing?: DynamicValue) {
                  return entryItemOutgoing.hideRow;
                })) {
                  selectedValueContextual.rowData = selectedValueContextual.rowData || {};
                  var selectedValueDetailed: DynamicValue = selectedValueContextual.rowData[combinedTextSecondary] || selectedValueContextual.rowData[String(combinedTextSecondary)] || {};
                  selectedValueDetailed.hd = 1;
                  selectedValueContextual.rowData[combinedTextSecondary] = selectedValueDetailed;
                }
                var item41ValueSecondary: DynamicValue = selectedValueDerived[entryItemOrdered];
                if (item41ValueSecondary) {
                  var computedValueLinked: DynamicValue = mergeRecords({}, selectedValueCompact[String(item41ValueSecondary.s)] || selectedValueCompact[item41ValueSecondary.s] || {});
                  itemListTertiary.forEach(function (entryItemPending?: DynamicValue) {
                    var styleValue: DynamicValue = entryItemPending.style;
                    styleValue.background && (computedValueLinked.bg = {
                      rgb: styleValue.background
                    });
                    styleValue.color && (computedValueLinked.cl = {
                      rgb: styleValue.color
                    });
                    void 0 !== styleValue.bold && (computedValueLinked.bl = styleValue.bold ? 1 : 0);
                    void 0 !== styleValue.italic && (computedValueLinked.it = styleValue.italic ? 1 : 0);
                  });
                  var serializedData: DynamicValue = JSON.stringify(computedValueLinked),
                    getValue: DynamicValue = valueMap.get(serializedData);
                  void 0 === getValue && (getValue = String(combinedText++), selectedValueCompact[getValue] = computedValueLinked, valueMap.set(serializedData, getValue));
                  item41ValueSecondary.s = getValue;
                }
              }
            });
          });
        }
      });
    }
  }(computedValueContextual, workbookValueQuaternary, computedValueDerived, workbookValueTertiary.conditionalRules, computedValueCurrent), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(computedValueContextual, mergeRecords(mergeRecords({}, selectedValueCaptured), {}, {
    detailRow: computedValueCurrent
  })), resolveValueSenary(computedValueContextual, workbookValueTertiary.parameterValues || {}), formulaParser.createWorkbookReferenceResolver(computedValueContextual, mergeRecords(mergeRecords({}, formulaParser.createFieldDisplayResolver(computedValueDerived, computedValueCurrent, {
    identityFields: [(workbookValueTertiary.datasetOptions || {}).externalDataColumn]
  })), {}, {
    getName: function (fieldValueLinked?: DynamicValue) {
      var normalizedTextTertiary: DynamicValue = String(fieldValueLinked || "").replace(/^(?:param|parameters)\./i, ""),
        findValueSeptenary: DynamicValue = Object.keys(workbookValueTertiary.parameterValues || {}).find(function (entryItemPreferred?: DynamicValue) {
          return entryItemPreferred.toLowerCase() === normalizedTextTertiary.toLowerCase();
        });
      return void 0 !== findValueSeptenary ? workbookValueTertiary.parameterValues[findValueSeptenary] : "#NAME?";
    }
  }));
}
function getFirstSheetTableModel(fieldValueLocal?: DynamicValue, fieldValueMapped?: DynamicValue) {
  return keysResultSeptenary(fieldValueLocal, fieldValueMapped)[0] || {
    rows: [],
    columnCount: 0,
    detailRow: numericValue
  };
}
function keysResultSeptenary(workbookValueQuinary?: DynamicValue, fieldValueMerged?: DynamicValue) {
  var computedValueLocal: DynamicValue = cloneValue(workbookValueQuinary && workbookValueQuinary.workbook);
  if (!computedValueLocal || !computedValueLocal.sheets) return [];
  var selectedValueEffective: DynamicValue = workbookValueQuinary && workbookValueQuinary.bindings || {},
    computedValueMapped: DynamicValue = maxResult(workbookValueQuinary),
    computedValueMerged: DynamicValue = buildSheetRenderState(workbookValueQuinary, fieldValueMerged),
    computedValueNested: DynamicValue = extendsHelperResult(isArrayResult(fieldValueMerged), workbookValueQuinary);
  return getSheetIdList(computedValueMerged).map(function (entryItemPrepared?: DynamicValue) {
    var selectedValueExpanded: DynamicValue = computedValueLocal.sheets[entryItemPrepared] || {},
      selectedValueExtended: DynamicValue = computedValueMerged && computedValueMerged.sheets ? computedValueMerged.sheets[entryItemPrepared] : null;
    if (!selectedValueExtended) return null;
    for (var computedValueNormalized: DynamicValue = keysResultSecondary((selectedValueExpanded.cellData || {})[computedValueMapped] || {}, selectedValueEffective), computedValueOrdered = mergeRecords(mergeRecords({}, selectedValueEffective), {}, {
        fields: computedValueNormalized
      }), computedValueOutgoing = function (cellDataValueTertiary?: DynamicValue, itemIndexCompact?: DynamicValue) {
        var currentFieldValueAuxiliary: DynamicValue = -1;
        return Object.keys(cellDataValueTertiary.cellData || {}).forEach(function (entryItemPrimary?: DynamicValue) {
          Object.keys(cellDataValueTertiary.cellData[entryItemPrimary] || {}).forEach(function (entryItemQueued?: DynamicValue) {
            currentFieldValueAuxiliary = Math.max(currentFieldValueAuxiliary, isFiniteResult(entryItemQueued, -1));
          });
        }), (itemIndexCompact.fields || []).forEach(function (entryItemReceived?: DynamicValue) {
          currentFieldValueAuxiliary = Math.max(currentFieldValueAuxiliary, isFiniteResult(entryItemReceived.column, -1));
        }), currentFieldValueAuxiliary = Math.max(currentFieldValueAuxiliary, maxResultTertiary(cellDataValueTertiary.mergeData)), Math.max(currentFieldValueAuxiliary + 1, 1);
      }(selectedValueExtended, computedValueOrdered), itemListQuaternary: DynamicValue[] = [], memberValueTertiary = computedValueNested[0], selectedValueFallback = workbookValueQuinary.previewExpanded || !getCellDataByAddress(selectedValueExpanded, workbookValueQuinary) ? Math.max(keysResultQuaternary(selectedValueExtended.cellData), keysResultQuaternary(selectedValueExtended.rowData), maxResultSecondary(selectedValueExtended.mergeData)) : function (cellDataValueQuaternary?: DynamicValue, itemIndexComputed?: DynamicValue, itemIndexContextual?: DynamicValue) {
        return Math.max(itemIndexComputed + itemIndexContextual - 1, keysResultQuaternary(cellDataValueQuaternary && cellDataValueQuaternary.cellData), keysResultQuaternary(cellDataValueQuaternary && cellDataValueQuaternary.rowData), maxResultSecondary(cellDataValueQuaternary && cellDataValueQuaternary.mergeData));
      }(selectedValueExtended, computedValueMapped, computedValueNested.length), handleActionTertiary = function (fieldValueNested?: DynamicValue) {
        var selectedValueFiltered: DynamicValue = (selectedValueExtended.rowData || {})[fieldValueNested] || (selectedValueExtended.rowData || {})[String(fieldValueNested)] || {};
        if (Number(selectedValueFiltered.hd) === 1) return 1;
        var computedValuePending: DynamicValue = fieldValueNested - computedValueMapped,
          selectedValueGrouped: DynamicValue = (selectedValueExtended.cellData || {})[fieldValueNested] || {},
          selectedValueHandled: DynamicValue = computedValuePending >= 0 && computedValuePending < computedValueNested.length ? computedValueNested[computedValuePending] : keysResult(selectedValueGrouped) ? memberValueTertiary : {};
        itemListQuaternary.push(Array.from({
          length: computedValueOutgoing
        }, function (fieldValueNormalized?: DynamicValue, itemIndexCurrent?: DynamicValue) {
          return function (vValueQuinary?: DynamicValue, itemIndexDerived?: DynamicValue) {
            return vValueQuinary ? resolveValue(vValueQuinary, "v") && void 0 !== vValueQuinary.v && null !== vValueQuinary.v && "" !== vValueQuinary.v ? resolveValueQuaternary(vValueQuinary.v, itemIndexDerived) : resolveValue(vValueQuinary, "f") && void 0 !== vValueQuinary.f && null !== vValueQuinary.f && "" !== vValueQuinary.f ? resolveValueQuaternary(vValueQuinary.f, itemIndexDerived, true) : resolveValueQuaternary(resolveValueSecondary(vValueQuinary), itemIndexDerived) : "";
          }(function (cellDataValueQuinary?: DynamicValue, itemIndexDetailed?: DynamicValue, itemIndexEffective?: DynamicValue) {
            var selectedValueIncoming: DynamicValue = (cellDataValueQuinary.cellData || {})[itemIndexDetailed] || {};
            return selectedValueIncoming[itemIndexEffective] || selectedValueIncoming[String(itemIndexEffective)] || null;
          }(selectedValueExtended, fieldValueNested, itemIndexCurrent), selectedValueHandled);
        }));
      }, numericValueSeptenary = 0; numericValueSeptenary <= selectedValueFallback; numericValueSeptenary += 1) handleActionTertiary(numericValueSeptenary);
    return {
      id: entryItemPrepared,
      name: selectedValueExtended.name || entryItemPrepared,
      rows: itemListQuaternary,
      columnCount: computedValueOutgoing,
      detailRow: computedValueMapped
    };
  }).filter(Boolean);
}
function flattenSheetRowsToArray(fieldValueOrdered?: DynamicValue, fieldValueOutgoing?: DynamicValue) {
  return keysResultSeptenary(fieldValueOrdered, fieldValueOutgoing).reduce(function (accumulatorDenary?: DynamicValue, currentItemDenary?: DynamicValue) {
    return accumulatorDenary.concat([[currentItemDenary.name]].concat(toArray(currentItemDenary.rows), [[]]));
  }, []);
}
function resolveSheetCellAtAnchor(workbookValueSenary?: DynamicValue, sheetIdValue?: DynamicValue, ..._extraArgs: DynamicValue[]) {
  var selectedValueIndexed: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    selectedValueJoined: DynamicValue = (arguments.length > 3 ? arguments[3] : void 0) || workbookValueSenary && workbookValueSenary.workbook || {},
    selectedValueKeyed: DynamicValue = sheetIdValue.sheetId || getSheetIdList(selectedValueJoined)[0],
    selectedValue34Value: DynamicValue = (selectedValueJoined.sheets || {})[selectedValueKeyed];
  if (!selectedValue34Value) return null;
  var selectedValueLinked: DynamicValue = (((workbookValueSenary || {}).workbook || {}).sheets || {})[selectedValueKeyed] || selectedValue34Value,
    selectedValueLocal: DynamicValue = sheetIdValue.anchor || {},
    computedValuePreferred: DynamicValue = maxResult(workbookValueSenary),
    selectedValueMapped: DynamicValue = !workbookValueSenary.previewExpanded && getCellDataByAddress(selectedValueLinked, workbookValueSenary) ? Math.max(selectedValueIndexed.length - 1, 0) : 0,
    handleActionQuaternary: DynamicValue = function (fieldValuePending?: DynamicValue, fieldValuePreferred?: DynamicValue) {
      var selectedValuePrepared: DynamicValue = (selectedValue34Value["row" === fieldValuePending ? "rowData" : "columnData"] || {})[fieldValuePreferred] || {};
      return selectedValuePrepared.hd === 1 ? 0 : Math.max(isFiniteResult(selectedValuePrepared["row" === fieldValuePending ? "h" : "w"], isFiniteResult(selectedValue34Value["row" === fieldValuePending ? "defaultRowHeight" : "defaultColumnWidth"], "row" === fieldValuePending ? 28 : 120)), 0);
    },
    handleActionQuinary: DynamicValue = function (fieldValuePrepared?: DynamicValue, fieldValuePrimary?: DynamicValue) {
      for (var numericValueOctonary: DynamicValue = 0, floorValue = Math.floor(Math.max(fieldValuePrimary, 0)), numericValueNonary = 0; numericValueNonary < floorValue; numericValueNonary += 1) numericValueOctonary += handleActionQuaternary(fieldValuePrepared, numericValueNonary);
      return numericValueOctonary + handleActionQuaternary(fieldValuePrepared, floorValue) * (Math.max(fieldValuePrimary, 0) - floorValue);
    },
    maxValueQuinary: DynamicValue = Math.max(isFiniteResult(selectedValueLocal.row, 0), 0),
    maxValueSenary: DynamicValue = Math.max(isFiniteResult(selectedValueLocal.column, 0), 0),
    selectedValueMerged: DynamicValue = maxValueQuinary > computedValuePreferred ? maxValueQuinary + selectedValueMapped : maxValueQuinary,
    selectedValueNested: DynamicValue = sheetIdValue.dataUrl ? 320 : 560,
    selectedValueNormalized: DynamicValue = sheetIdValue.dataUrl ? 180 : 300,
    selectedValueOrdered: DynamicValue = !selectedValueLocal.freeform && selectedValueLocal.columnSpan ? handleActionQuinary("column", maxValueSenary + Number(selectedValueLocal.columnSpan)) - handleActionQuinary("column", maxValueSenary) : null,
    selectedValueOutgoing: DynamicValue = !selectedValueLocal.freeform && selectedValueLocal.rowSpan ? handleActionQuinary("row", selectedValueMerged + Number(selectedValueLocal.rowSpan)) - handleActionQuinary("row", selectedValueMerged) : null,
    maxValueSeptenary: DynamicValue = Math.max(isFiniteResult(selectedValueLocal.width, selectedValueNested), isFiniteResult(selectedValueOrdered, 0), 1),
    maxValueOctonary: DynamicValue = Math.max(isFiniteResult(selectedValueLocal.height, selectedValueNormalized), isFiniteResult(selectedValueOutgoing, 0), 1),
    selectedValuePending: DynamicValue = selectedValueLocal.freeform ? Math.max(isFiniteResult(selectedValueLocal.left, 0) - isFiniteResult(selectedValue34Value.rowHeader && selectedValue34Value.rowHeader.width, 46), 0) : handleActionQuinary("column", maxValueSenary),
    selectedValuePreferred: DynamicValue = selectedValueLocal.freeform ? Math.max(isFiniteResult(selectedValueLocal.top, 0) - isFiniteResult(selectedValue34Value.columnHeader && selectedValue34Value.columnHeader.height, 20), 0) + (maxValueQuinary > computedValuePreferred ? selectedValueMapped * handleActionQuaternary("row", computedValuePreferred) : 0) : handleActionQuinary("row", selectedValueMerged),
    handleActionSenary: DynamicValue = function (fieldValueQueued?: DynamicValue, fieldValueReceived?: DynamicValue) {
      for (var currentFieldValueAlternate: DynamicValue = fieldValueReceived, numericValueDenary = 0; numericValueDenary < 100000; numericValueDenary += 1) {
        var computedValueQueued: DynamicValue = handleActionQuaternary(fieldValueQueued, numericValueDenary);
        if (computedValueQueued > 0 && currentFieldValueAlternate < computedValueQueued) return numericValueDenary + currentFieldValueAlternate / computedValueQueued;
        currentFieldValueAlternate -= computedValueQueued;
      }
      return 0;
    },
    handleActionSeptenary: DynamicValue = function (fieldValueResolved?: DynamicValue, fieldValueSelected?: DynamicValue) {
      for (var maxValueNonary: DynamicValue = Math.max(fieldValueSelected, 0), numericValueAuxiliary = 0; numericValueAuxiliary < 100000; numericValueAuxiliary += 1) {
        var computedValueReceived: DynamicValue = handleActionQuaternary(fieldValueResolved, numericValueAuxiliary);
        if (computedValueReceived > 0 && maxValueNonary < computedValueReceived) return {
          index: numericValueAuxiliary,
          offset: Math.round(9525 * maxValueNonary)
        };
        maxValueNonary -= computedValueReceived;
      }
      return {
        index: 0,
        offset: 0
      };
    },
    computedValuePrepared: DynamicValue = handleActionSeptenary("column", selectedValuePending),
    computedValuePrimary: DynamicValue = handleActionSeptenary("row", selectedValuePreferred);
  return {
    sheetId: selectedValueKeyed,
    left: selectedValuePending,
    top: selectedValuePreferred,
    width: maxValueSeptenary,
    height: maxValueOctonary,
    row: handleActionSenary("row", selectedValuePreferred),
    column: handleActionSenary("column", selectedValuePending),
    native: {
      nativeCol: computedValuePrepared.index,
      nativeColOff: computedValuePrepared.offset,
      nativeRow: computedValuePrimary.index,
      nativeRowOff: computedValuePrimary.offset
    }
  };
}
export { formatCellDisplayValue };
export { getCellDataByAddress };
export { getSheetIdList };
export { resolveCellFieldDetail };
export { isBuiltinFormulaSuffix };
export { buildSheetExportRows };
export { buildSheetRenderState };
export { getFirstSheetTableModel };
export { flattenSheetRowsToArray };
export { resolveSheetCellAtAnchor };