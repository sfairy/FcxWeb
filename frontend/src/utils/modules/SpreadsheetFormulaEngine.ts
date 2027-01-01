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
function resolveValue(itemValue?: DynamicValue, fieldValue?: DynamicValue) {
  return Object.prototype.hasOwnProperty.call(itemValue || {}, fieldValue);
}
function cloneValue(entryValue?: DynamicValue) {
  return entryValue ? JSON.parse(JSON.stringify(entryValue)) : entryValue;
}
function isFiniteResult(dataValue?: DynamicValue, optionValue?: DynamicValue) {
  var numericValue: DynamicValue = Number(dataValue);
  return Number.isFinite(numericValue) ? numericValue : optionValue;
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
        findValue: DynamicValue = Object.keys(selectedValue).find(function (entryItem?: DynamicValue) {
          return entryItem.toLowerCase() === execValue[1].toLowerCase();
        });
      return findValue ? selectedValue[findValue] : void 0;
    }
    var findValue2: DynamicValue = Object.keys(resultValue || {}).find(function (entryItem?: DynamicValue) {
      return entryItem.toLowerCase() === toLowerCaseValue.toLowerCase();
    });
    return findValue2 ? resultValue[findValue2] : String(toLowerCaseValue).split(".").reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
      if (null != accumulator) {
        if (resolveValue(accumulator, currentItem)) return accumulator[currentItem];
        var findValue: DynamicValue = Object.keys(accumulator).find(function (entryItem?: DynamicValue) {
          return entryItem.toLowerCase() === currentItem.toLowerCase();
        });
        return findValue ? accumulator[findValue] : accumulator[currentItem];
      }
    }, resultValue);
  }
}
function formatCellDisplayValue(vValue?: DynamicValue) {
  if (!vValue) return "";
  var localValue: DynamicValue,
    derivedList: DynamicValue = [vValue.v, vValue.f, resolveValue2(vValue)].filter(function (entryItem?: DynamicValue) {
      return "string" == typeof entryItem;
    }),
    computedValue: DynamicValue = createIterator(derivedList);
  try {
    for (computedValue.s(); !(localValue = computedValue.n()).done;) {
      var fieldValue: DynamicValue = localValue.value,
        execValue: DynamicValue = /\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/.exec(fieldValue);
      if (execValue) return execValue[1];
    }
  } catch (fieldValue) {
    computedValue.e(fieldValue);
  } finally {
    computedValue.f();
  }
  return "";
}
function formattedText(vValue?: DynamicValue) {
  if (!vValue) return "";
  var fieldValue: DynamicValue,
    derivedList: DynamicValue = [vValue.v, vValue.f, resolveValue2(vValue)].filter(function (entryItem?: DynamicValue) {
      return "string" == typeof entryItem;
    }),
    computedValue: DynamicValue = createIterator(derivedList);
  try {
    for (computedValue.s(); !(fieldValue = computedValue.n()).done;) {
      var fieldValue2: DynamicValue = fieldValue.value,
        execValue: DynamicValue = /^\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}$/.exec(fieldValue2);
      if (execValue) return execValue[1];
    }
  } catch (fieldValue) {
    computedValue.e(fieldValue);
  } finally {
    computedValue.f();
  }
  return "";
}
function resolveValue2(vValue?: DynamicValue) {
  return vValue ? "string" == typeof vValue.v ? vValue.v : vValue.p && vValue.p.body && "string" == typeof vValue.p.body.dataStream ? vValue.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
}
function maxResult(bindingsValue?: DynamicValue) {
  var endpointMap: DynamicValue = bindingsValue && bindingsValue.bindings || {};
  return Math.max(Math.floor(isFiniteResult(endpointMap.detailRow, numericValue)), 0);
}
function getCellDataByAddress(cellValue?: DynamicValue, rowValue?: DynamicValue) {
  return keysResult(((cellValue || {}).cellData || {})[maxResult(rowValue)] || {});
}
function getSheetIdList(sheetsValue?: DynamicValue) {
  var selectedValue: DynamicValue = sheetsValue && sheetsValue.sheets || {};
  return toArray(new Set(([] as DynamicValue[]).concat(toArray(Array.isArray(sheetsValue && sheetsValue.sheetOrder) ? sheetsValue.sheetOrder : []), toArray(Object.keys(selectedValue))))).filter(function (entryItem?: DynamicValue) {
    return selectedValue[entryItem];
  });
}
function keysResult2(payloadValue?: DynamicValue, fieldsValue?: DynamicValue) {
  var resultRecord: DynamicValue = {};
  (fieldsValue.fields || []).forEach(function (entryItem?: DynamicValue) {
    var computedValue: DynamicValue = isFiniteResult(entryItem.column, -1),
      computedValue2: DynamicValue = function (recordItem?: DynamicValue) {
        return recordItem && (recordItem.field || recordItem.name || recordItem.key);
      }(entryItem);
    computedValue >= 0 && computedValue2 && (resultRecord[String(computedValue)] = entryItem);
  });
  var itemList: DynamicValue[] = [];
  return Object.keys(payloadValue || {}).forEach(function (entryItem?: DynamicValue) {
    var computedValue: DynamicValue = formatCellDisplayValue(payloadValue[entryItem]);
    if (computedValue) {
      var selectedValue: DynamicValue = resultRecord[entryItem] || {};
      itemList.push(mergeRecords(mergeRecords({}, selectedValue), {}, {
        field: computedValue,
        column: isFiniteResult(entryItem, selectedValue.column)
      }));
    }
  }), itemList;
}
function resolveCellFieldDetail(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
  var computedValue: DynamicValue = resolveValue3(fieldValue);
  if (!computedValue || !computedValue.sheet) return mergeRecords(mergeRecords({}, fieldValue3), {}, {
    fields: []
  });
  var computedValue2: DynamicValue = maxResult(fieldValue2),
    selectedValue: DynamicValue = (computedValue.sheet.cellData || {})[computedValue2] || {};
  return mergeRecords(mergeRecords({}, fieldValue3), {}, {
    detailRow: computedValue2,
    fields: keysResult2(selectedValue, fieldValue3)
  });
}
function isBuiltinFormulaSuffix(fieldValue?: DynamicValue) {
  var popValue: DynamicValue = String(fieldValue || "").split(".").pop();
  return valueSet.has(popValue);
}
function stringResult(fieldValue?: DynamicValue) {
  if (null == fieldValue || "" === fieldValue) return "";
  var selectedValue: DynamicValue = fieldValue instanceof Date ? fieldValue : new Date(fieldValue);
  if (Number.isNaN(selectedValue.getTime())) return String(fieldValue);
  var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
    return String(fieldValue).padStart(2, "0");
  };
  return [selectedValue.getFullYear(), handleAction(selectedValue.getMonth() + 1), handleAction(selectedValue.getDate())].join("-") + " ".concat(handleAction(selectedValue.getHours()), ":").concat(handleAction(selectedValue.getMinutes()), ":").concat(handleAction(selectedValue.getSeconds()));
}
function resolveValue4(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return null == fieldValue ? "" : fieldValue instanceof Date || fieldValue2 && isBuiltinFormulaSuffix(fieldValue2) ? stringResult(fieldValue) : "object" === typeOfValue(fieldValue) ? JSON.stringify(fieldValue) : fieldValue;
}
function resolveValue5(replaceValue?: DynamicValue, fieldValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  if ("string" != typeof replaceValue) return replaceValue;
  var execValue: DynamicValue = /^\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}$/.exec(replaceValue);
  return execValue && !selectedValue ? resolveValue4(toLowerCaseResult(fieldValue, execValue[1]), execValue[1]) : replaceValue.replace(/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g, function (leftItem?: DynamicValue, leftItem2?: DynamicValue) {
    var computedValue: DynamicValue = toLowerCaseResult(fieldValue, leftItem2);
    if (null == computedValue) return selectedValue ? "\"\"" : "";
    var computedValue2: DynamicValue = resolveValue4(computedValue, leftItem2);
    return selectedValue ? "number" == typeof computedValue2 && Number.isFinite(computedValue2) ? String(computedValue2) : JSON.stringify(String(computedValue2)) : String(computedValue2);
  });
}
function resolveValue3(sheetsValue?: DynamicValue) {
  if (!sheetsValue || !sheetsValue.sheets) return null;
  var selectedValue: DynamicValue = Array.isArray(sheetsValue.sheetOrder) ? sheetsValue.sheetOrder : [],
    findValue: DynamicValue = ([] as DynamicValue[]).concat(toArray(selectedValue), toArray(Object.keys(sheetsValue.sheets))).find(function (entryItem?: DynamicValue) {
      return entryItem && sheetsValue.sheets[entryItem];
    });
  return findValue ? {
    id: findValue,
    sheet: sheetsValue.sheets[findValue]
  } : null;
}
function keysResult3(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
  var resultRecord: DynamicValue = {};
  return Object.keys(fieldValue || {}).forEach(function (entryItem?: DynamicValue) {
    var computedValue: DynamicValue = isFiniteResult(entryItem, -1);
    computedValue < 0 || (resultRecord[computedValue > fieldValue2 ? computedValue + fieldValue3 : computedValue] = cloneValue(fieldValue[entryItem]));
  }), resultRecord;
}
function keysResult4(fieldValue?: DynamicValue) {
  return Object.keys(fieldValue || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, isFiniteResult(currentItem, -1));
  }, -1);
}
function keysResult5(fieldValue?: DynamicValue) {
  return Object.keys(fieldValue || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Object.keys(fieldValue[currentItem] || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
      return Math.max(accumulator, isFiniteResult(currentItem, -1));
    }, accumulator);
  }, -1);
}
function maxResult2(fieldValue?: DynamicValue) {
  return (fieldValue || []).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, isFiniteResult(currentItem && currentItem.endRow, -1));
  }, -1);
}
function maxResult3(fieldValue?: DynamicValue) {
  return (fieldValue || []).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return Math.max(accumulator, isFiniteResult(currentItem && currentItem.endColumn, -1));
  }, -1);
}
function stringResult2(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return String(fieldValue).split(/("(?:[^"]|"")*")/g).map(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
    if (itemIndex % 2) return entryItem;
    var textPayload: DynamicValue = "";
    return entryItem.replace(/(?:(?:'((?:(?:[\0-&\(-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|'')+)'|((?:[A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])(?:[\.0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])*))!)?(\$?[A-Z]{1,3})(\$?)([1-9][0-9]*)(?![\(\.0-9A-Z_a-z])/g, function (leftItem?: DynamicValue, leftItem2?: DynamicValue, leftItem3?: DynamicValue, leftItem4?: DynamicValue, leftItem5?: DynamicValue, leftItem6?: DynamicValue, leftItem7?: DynamicValue) {
      var memberValue: DynamicValue = entryItem[leftItem7 - 1];
      if (memberValue && /(?:[\$\.0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])/.test(memberValue)) return leftItem;
      var computedValue: DynamicValue = leftItem.length - leftItem4.length - leftItem5.length - leftItem6.length,
        derivedList: DynamicValue = leftItem.slice(0, computedValue),
        computedValue2: DynamicValue = ":" === memberValue,
        normalizedText: DynamicValue = (leftItem2 || leftItem3 || (computedValue2 ? textPayload : "")).replace(/''/g, "'");
      return textPayload = normalizedText, "".concat(derivedList).concat(leftItem4).concat(leftItem5).concat(fieldValue2(Number(leftItem6), "$" === leftItem5, normalizedText, computedValue2));
    });
  }).join("");
}
function keysResult6(fieldValue?: DynamicValue, fieldValue2?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
    resultRecord: DynamicValue = {};
  return Object.keys(fieldValue || {}).forEach(function (entryItem?: DynamicValue) {
    var item13Value: DynamicValue = fieldValue[entryItem];
    if (item13Value) {
      var fieldValue: DynamicValue,
        fieldValue2: DynamicValue,
        computedValue: DynamicValue = cloneValue(item13Value),
        computedValue2: DynamicValue = formattedText(computedValue);
      computedValue2 ? (computedValue.v = resolveValue4(toLowerCaseResult(fieldValue2, computedValue2), computedValue2), delete computedValue.t, delete computedValue.f, computedValue.p && (computedValue.p = null)) : (resolveValue(computedValue, "v") && (computedValue.v = resolveValue5(computedValue.v, fieldValue2)), resolveValue(computedValue, "f") && (computedValue.f = (fieldValue = computedValue.f, fieldValue2 = selectedValue, fieldValue && fieldValue2 ? stringResult2(fieldValue, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
        return itemIndex ? fieldValue : fieldValue + fieldValue2;
      }) : fieldValue)), computedValue.p && formatCellDisplayValue(computedValue) && (computedValue.v = resolveValue5(resolveValue2(computedValue), fieldValue2), computedValue.p = null));
      resultRecord[entryItem] = computedValue;
    } else resultRecord[entryItem] = item13Value;
  }), resultRecord;
}
function isArrayResult(lengthValue?: DynamicValue) {
  return Array.isArray(lengthValue) && lengthValue.length ? lengthValue : [{}];
}
function extendsHelperResult(mapValue?: DynamicValue, parameterValuesValue?: DynamicValue) {
  var selectedValue: DynamicValue = parameterValuesValue && parameterValuesValue.parameterValues && "object" === typeOfValue(parameterValuesValue.parameterValues) ? parameterValuesValue.parameterValues : {};
  return mapValue.map(function (entryItem?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      param: selectedValue,
      parameters: selectedValue
    });
  });
}
function toLowerCaseResult2(fieldValue?: DynamicValue, recordData?: DynamicValue) {
  var fieldValue2: DynamicValue = recordData.value,
    selectedValue: DynamicValue = null == fieldValue ? "" : String(fieldValue),
    selectedValue2: DynamicValue = null == fieldValue2 ? "" : String(fieldValue2),
    numericValue: DynamicValue = Number(fieldValue),
    numericValue2: DynamicValue = Number(fieldValue2),
    selectedValue3: DynamicValue = "" !== selectedValue && "" !== selectedValue2 && Number.isFinite(numericValue) && Number.isFinite(numericValue2);
  switch (recordData.operator || "eq") {
    case "ne":
      return selectedValue.toLowerCase() !== selectedValue2.toLowerCase();
    case "gt":
      return selectedValue3 && numericValue > numericValue2;
    case "gte":
      return selectedValue3 && numericValue >= numericValue2;
    case "lt":
      return selectedValue3 && numericValue < numericValue2;
    case "lte":
      return selectedValue3 && numericValue <= numericValue2;
    case "contains":
      return selectedValue.toLowerCase().includes(selectedValue2.toLowerCase());
    case "notEmpty":
      return "" !== selectedValue.trim();
    case "empty":
      return "" === selectedValue.trim();
    default:
      return selectedValue3 ? numericValue === numericValue2 : selectedValue.toLowerCase() === selectedValue2.toLowerCase();
  }
}
function toLowerCaseResult3(replaceValue?: DynamicValue, fieldValue?: DynamicValue) {
  return "string" == typeof replaceValue && replaceValue ? replaceValue.replace(/\{\{\s*(?:param|parameters)\.([^{}]+?)\s*\}\}/gi, function (leftItem?: DynamicValue, leftItem2?: DynamicValue) {
    var fieldValue: DynamicValue,
      findValue: DynamicValue = Object.keys(fieldValue || {}).find(function (entryItem?: DynamicValue) {
        return entryItem.toLowerCase() === leftItem2.trim().toLowerCase();
      });
    return void 0 === findValue ? leftItem : "number" == typeof (fieldValue = fieldValue[findValue]) && Number.isFinite(fieldValue) ? String(fieldValue) : "boolean" == typeof fieldValue ? fieldValue ? "TRUE()" : "FALSE()" : null == fieldValue ? "\"\"" : "\"".concat(String(fieldValue).replace(/"/g, "\"\""), "\"");
  }) : replaceValue;
}
function resolveValue6(sheetsValue?: DynamicValue, fieldValue?: DynamicValue) {
  Object.values(sheetsValue && sheetsValue.sheets || {}).forEach(function (entryItem?: DynamicValue) {
    Object.values(entryItem && entryItem.cellData || {}).forEach(function (entryItem?: DynamicValue) {
      Object.values(entryItem || {}).forEach(function (entryItem?: DynamicValue) {
        entryItem && "string" == typeof entryItem.f && (entryItem.f = toLowerCaseResult3(entryItem.f, fieldValue));
      });
    });
  });
}
function buildSheetExportRows(workbookValue?: DynamicValue, fieldValue?: DynamicValue) {
  if (!workbookValue || !workbookValue.workbook || !workbookValue.workbook.sheets) return [];
  if (workbookValue.previewExpanded) return [];
  var workbookValue2: DynamicValue = workbookValue.workbook,
    computedValue: DynamicValue = maxResult(workbookValue),
    maxValue: DynamicValue = Math.max(isArrayResult(fieldValue).length - 1, 0),
    selectedValue: DynamicValue = workbookValue.parameterValues || {},
    memberValue: DynamicValue = extendsHelperResult(isArrayResult(fieldValue), workbookValue)[0],
    secondaryUuidList: DynamicValue = [];
  return getSheetIdList(workbookValue2).forEach(function (entryItem?: DynamicValue) {
    var item19Value: DynamicValue = workbookValue2.sheets[entryItem];
    if (item19Value) {
      var selectedValue: DynamicValue = getCellDataByAddress(item19Value, workbookValue) ? maxValue : 0;
      Object.keys(item19Value.cellData || {}).forEach(function (entryItem?: DynamicValue) {
        var computedValue: DynamicValue = isFiniteResult(entryItem, -1);
        computedValue < 0 || computedValue === computedValue || Object.keys(item19Value.cellData[entryItem] || {}).forEach(function (entryItem?: DynamicValue) {
          var item21Value: DynamicValue = item19Value.cellData[entryItem][entryItem],
            computedValue: DynamicValue = formatCellDisplayValue(item21Value);
          if (function (vValue?: DynamicValue) {
            return !!vValue && (!(!resolveValue(vValue, "v") || void 0 === vValue.v || null === vValue.v || "" === vValue.v) || Boolean(vValue.p && vValue.p.body && vValue.p.body.dataStream));
          }(item21Value) && ("string" != typeof item21Value.f || computedValue)) {
            var computedValue2: DynamicValue = cloneValue(item21Value),
              computedValue3: DynamicValue = formattedText(computedValue2);
            computedValue3 ? (computedValue2.v = resolveValue4(toLowerCaseResult(memberValue, computedValue3), computedValue3), delete computedValue2.f, computedValue2.p && (computedValue2.p = null)) : computedValue && ("string" == typeof computedValue2.v ? computedValue2.v = resolveValue5(computedValue2.v, memberValue) : (computedValue2.v = resolveValue5(resolveValue2(computedValue2), memberValue), computedValue2.p && (computedValue2.p = null)), "string" == typeof computedValue2.f && (computedValue2.f = toLowerCaseResult3(spreadsheetFormulaFunctions.createFormulaFunctionDefinition(computedValue2.f, workbookValue.bindings || {}, {
              detailRow: computedValue,
              row: computedValue > computedValue ? computedValue + selectedValue : computedValue
            }), selectedValue)));
            secondaryUuidList.push({
              sheetId: entryItem,
              row: computedValue > computedValue ? computedValue + selectedValue : computedValue,
              column: isFiniteResult(entryItem, -1),
              cellData: computedValue2
            });
          }
        });
      });
    }
  }), secondaryUuidList.filter(function (entryItem?: DynamicValue) {
    return entryItem.column >= 0;
  });
}
function buildSheetRenderState(workbookValue?: DynamicValue, fieldValue?: DynamicValue) {
  if (!workbookValue || !workbookValue.workbook || !workbookValue.workbook.sheets) return null;
  var workbookValue2: DynamicValue = workbookValue.workbook,
    computedValue: DynamicValue = cloneValue(workbookValue.workbook),
    selectedValue: DynamicValue = workbookValue.bindings || {},
    computedValue2: DynamicValue = maxResult(workbookValue),
    collectBindingCellTargetsValue: DynamicValue = bindingExpressionResolver.collectBindingCellTargets(workbookValue, computedValue2),
    computedValue3: DynamicValue = extendsHelperResult((collectBindingCellTargetsValue ? bindingExpressionResolver.resolveBindingBucketExpression(isArrayResult(fieldValue), collectBindingCellTargetsValue) : null) || isArrayResult(fieldValue), workbookValue),
    computedValue4: DynamicValue = getSheetIdList(computedValue);
  if (workbookValue.previewExpanded) return resolveValue6(computedValue, workbookValue.parameterValues || {}), formulaParser.createWorkbookReferenceResolver(computedValue, mergeRecords(mergeRecords({}, formulaParser.createFieldDisplayResolver(computedValue3, computedValue2, {
    identityFields: [(workbookValue.datasetOptions || {}).externalDataColumn]
  })), {}, {
    getName: function (fieldValue?: DynamicValue) {
      var normalizedText: DynamicValue = String(fieldValue || "").replace(/^(?:param|parameters)\./i, ""),
        findValue: DynamicValue = Object.keys(workbookValue.parameterValues || {}).find(function (entryItem?: DynamicValue) {
          return entryItem.toLowerCase() === normalizedText.toLowerCase();
        });
      return void 0 !== findValue ? workbookValue.parameterValues[findValue] : "#NAME?";
    }
  }));
  var valueSet: DynamicValue = new Set(computedValue4.filter(function (entryItem?: DynamicValue) {
      return getCellDataByAddress(computedValue.sheets[entryItem], workbookValue);
    })),
    maxValue: DynamicValue = Math.max(computedValue3.length - 1, 0);
  return maxValue && computedValue4.forEach(function (entryItem?: DynamicValue) {
    var item25Value: DynamicValue = computedValue.sheets[entryItem];
    Object.keys(item25Value.cellData || {}).forEach(function (entryItem?: DynamicValue) {
      Object.values(item25Value.cellData[entryItem] || {}).forEach(function (entryItem?: DynamicValue) {
        entryItem && entryItem.f && (entryItem.f = stringResult2(entryItem.f, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue) {
          var selectedValue: DynamicValue = itemIndex2 ? computedValue4.find(function (entryItem?: DynamicValue) {
            return entryItem === itemIndex2 || computedValue.sheets[entryItem].name === itemIndex2;
          }) : entryItem;
          return valueSet.has(selectedValue) && (fieldValue > computedValue2 + 1 || itemIndex3 && fieldValue === computedValue2 + 1) ? fieldValue + maxValue : fieldValue;
        }));
      });
    });
  }), computedValue4.forEach(function (entryItem?: DynamicValue) {
    var item29Value: DynamicValue = computedValue.sheets[entryItem];
    item29Value && (valueSet.has(entryItem) ? function (cellDataValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
      var maxValue: DynamicValue = Math.max(itemIndex2.length - 1, 0);
      cellDataValue.cellData = cellDataValue.cellData || {};
      cellDataValue.rowData = cellDataValue.rowData || {};
      cellDataValue.mergeData = cellDataValue.mergeData || [];
      var computedValue: DynamicValue = cloneValue((cellDataValue.cellData || {})[itemIndex] || {});
      if (maxValue > 0) {
        cellDataValue.cellData = keysResult3(cellDataValue.cellData, itemIndex, maxValue);
        cellDataValue.rowData = keysResult3(cellDataValue.rowData, itemIndex, maxValue);
        for (var computedValue2: DynamicValue = cloneValue((cellDataValue.rowData || {})[itemIndex] || {}), numericValue: DynamicValue = 1; numericValue < itemIndex2.length; numericValue += 1) cellDataValue.rowData[itemIndex + numericValue] = cloneValue(computedValue2);
        var derivedList: DynamicValue = (cellDataValue.mergeData || []).filter(function (entryItem?: DynamicValue) {
          return Number(entryItem.startRow) === itemIndex && Number(entryItem.endRow) === itemIndex;
        }).map(function (entryItem?: DynamicValue) {
          return cloneValue(entryItem);
        });
        cellDataValue.mergeData = (cellDataValue.mergeData || []).map(function (entryItem?: DynamicValue) {
          return function (fieldValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
            var computedValue: DynamicValue = cloneValue(fieldValue),
              computedValue2: DynamicValue = isFiniteResult(computedValue.startRow, -1),
              computedValue3: DynamicValue = isFiniteResult(computedValue.endRow, -1),
              computedValue4: DynamicValue = isFiniteResult(computedValue.startColumn, -1),
              computedValue5: DynamicValue = isFiniteResult(computedValue.endColumn, -1);
            return computedValue.startRow = computedValue2, computedValue.endRow = computedValue3, computedValue.startColumn = computedValue4, computedValue.endColumn = computedValue5, computedValue2 > itemIndex ? (computedValue.startRow = computedValue2 + itemIndex2, computedValue.endRow = computedValue3 + itemIndex2) : computedValue3 > itemIndex && (computedValue.endRow = computedValue3 + itemIndex2), computedValue;
          }(entryItem, itemIndex, maxValue);
        });
        for (var handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
            derivedList.forEach(function (entryItem?: DynamicValue) {
              cellDataValue.mergeData.push(mergeRecords(mergeRecords({}, entryItem), {}, {
                startRow: Number(entryItem.startRow) + fieldValue,
                endRow: Number(entryItem.endRow) + fieldValue
              }));
            });
          }, numericValue2: DynamicValue = 1; numericValue2 < itemIndex2.length; numericValue2 += 1) handleAction(numericValue2);
      }
      (function (cellDataValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
        Object.keys(cellDataValue.cellData || {}).forEach(function (entryItem?: DynamicValue) {
          isFiniteResult(entryItem, -1) !== itemIndex && (cellDataValue.cellData[entryItem] = keysResult6(cellDataValue.cellData[entryItem], itemIndex2));
        });
      })(cellDataValue, itemIndex, itemIndex2[0]);
      itemIndex2.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
        cellDataValue.cellData[itemIndex + itemIndex] = keysResult6(computedValue, entryItem, itemIndex);
      });
      var computedValue3: DynamicValue = isFiniteResult(cellDataValue.rowCount, 0),
        maxValue2: DynamicValue = Math.max(itemIndex + itemIndex2.length, keysResult4(cellDataValue.cellData) + 1, keysResult4(cellDataValue.rowData) + 1, maxResult2(cellDataValue.mergeData) + 1);
      cellDataValue.rowCount = Math.max(computedValue3 + maxValue, maxValue2);
      cellDataValue.columnCount = Math.max(isFiniteResult(cellDataValue.columnCount, 0), keysResult5(cellDataValue.cellData) + 1, keysResult5(cellDataValue.rowData) + 1, (fieldValue = cellDataValue.columnData, Object.keys(fieldValue || {}).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
        return Math.max(accumulator, isFiniteResult(currentItem, -1));
      }, -1) + 1), maxResult3(cellDataValue.mergeData) + 1);
      var fieldValue: DynamicValue;
    }(item29Value, computedValue2, computedValue3) : Object.keys(item29Value.cellData || {}).forEach(function (entryItem?: DynamicValue) {
      item29Value.cellData[entryItem] = keysResult6(item29Value.cellData[entryItem], computedValue3[0]);
    }));
  }), function (stylesValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue, itemIndex3?: DynamicValue, itemIndex4?: DynamicValue) {
    var derivedList: DynamicValue = (Array.isArray(itemIndex3) ? itemIndex3 : []).filter(function (entryItem?: DynamicValue) {
      return entryItem && entryItem.field && entryItem.style;
    });
    if (derivedList.length) {
      var selectedValue: DynamicValue = stylesValue.styles || (stylesValue.styles = {}),
        valueMap: DynamicValue = new Map(Object.keys(selectedValue).map(function (entryItem?: DynamicValue) {
          return [JSON.stringify(selectedValue[entryItem]), entryItem];
        })),
        combinedText: DynamicValue = Object.keys(selectedValue).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
          return Math.max(accumulator, /^\d+$/.test(currentItem) ? Number(currentItem) : -1);
        }, -1) + 1;
      getSheetIdList(stylesValue).forEach(function (entryItem?: DynamicValue) {
        var selectedValue: DynamicValue = itemIndex.sheets && itemIndex.sheets[entryItem],
          selectedValue2: DynamicValue = stylesValue.sheets && stylesValue.sheets[entryItem];
        if (selectedValue && selectedValue2 && getCellDataByAddress(selectedValue, {
          bindings: {
            detailRow: itemIndex4
          }
        })) {
          var selectedValue3: DynamicValue = selectedValue.cellData && selectedValue.cellData[itemIndex4] || {},
            reduceValue: DynamicValue = Object.keys(selectedValue3).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
              var computedValue: DynamicValue = formatCellDisplayValue(selectedValue3[currentItem]);
              return computedValue && (accumulator[currentItem] = computedValue), accumulator;
            }, {});
          itemIndex2.forEach(function (entryItem?: DynamicValue, itemIndex?: DynamicValue) {
            var combinedText: DynamicValue = itemIndex4 + itemIndex,
              selectedValue: DynamicValue = (selectedValue2.cellData || {})[combinedText] || {};
            Object.keys(reduceValue).forEach(function (entryItem?: DynamicValue) {
              var fieldValue: DynamicValue,
                item41Value: DynamicValue = reduceValue[entryItem],
                computedValue: DynamicValue = toLowerCaseResult(entryItem, item41Value),
                aiProviders: DynamicValue = [],
                computedValue2: DynamicValue = createIterator(derivedList);
              try {
                for (computedValue2.s(); !(fieldValue = computedValue2.n()).done;) {
                  var fieldValue2: DynamicValue = fieldValue.value;
                  if (String(fieldValue2.field).toLowerCase() === String(item41Value).toLowerCase() && toLowerCaseResult2(computedValue, fieldValue2) && (aiProviders.push(fieldValue2), fieldValue2.stopIfTrue)) break;
                }
              } catch (fieldValue) {
                computedValue2.e(fieldValue);
              } finally {
                computedValue2.f();
              }
              if (aiProviders.length) {
                if (aiProviders.some(function (entryItem?: DynamicValue) {
                  return entryItem.hideRow;
                })) {
                  selectedValue2.rowData = selectedValue2.rowData || {};
                  var selectedValue: DynamicValue = selectedValue2.rowData[combinedText] || selectedValue2.rowData[String(combinedText)] || {};
                  selectedValue.hd = 1;
                  selectedValue2.rowData[combinedText] = selectedValue;
                }
                var item41Value2: DynamicValue = selectedValue[entryItem];
                if (item41Value2) {
                  var computedValue3: DynamicValue = mergeRecords({}, selectedValue[String(item41Value2.s)] || selectedValue[item41Value2.s] || {});
                  aiProviders.forEach(function (entryItem?: DynamicValue) {
                    var styleValue: DynamicValue = entryItem.style;
                    styleValue.background && (computedValue3.bg = {
                      rgb: styleValue.background
                    });
                    styleValue.color && (computedValue3.cl = {
                      rgb: styleValue.color
                    });
                    void 0 !== styleValue.bold && (computedValue3.bl = styleValue.bold ? 1 : 0);
                    void 0 !== styleValue.italic && (computedValue3.it = styleValue.italic ? 1 : 0);
                  });
                  var serializedData: DynamicValue = JSON.stringify(computedValue3),
                    getValue: DynamicValue = valueMap.get(serializedData);
                  void 0 === getValue && (getValue = String(combinedText++), selectedValue[getValue] = computedValue3, valueMap.set(serializedData, getValue));
                  item41Value2.s = getValue;
                }
              }
            });
          });
        }
      });
    }
  }(computedValue, workbookValue2, computedValue3, workbookValue.conditionalRules, computedValue2), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(computedValue, mergeRecords(mergeRecords({}, selectedValue), {}, {
    detailRow: computedValue2
  })), resolveValue6(computedValue, workbookValue.parameterValues || {}), formulaParser.createWorkbookReferenceResolver(computedValue, mergeRecords(mergeRecords({}, formulaParser.createFieldDisplayResolver(computedValue3, computedValue2, {
    identityFields: [(workbookValue.datasetOptions || {}).externalDataColumn]
  })), {}, {
    getName: function (fieldValue?: DynamicValue) {
      var normalizedText: DynamicValue = String(fieldValue || "").replace(/^(?:param|parameters)\./i, ""),
        findValue: DynamicValue = Object.keys(workbookValue.parameterValues || {}).find(function (entryItem?: DynamicValue) {
          return entryItem.toLowerCase() === normalizedText.toLowerCase();
        });
      return void 0 !== findValue ? workbookValue.parameterValues[findValue] : "#NAME?";
    }
  }));
}
function getFirstSheetTableModel(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return keysResult7(fieldValue, fieldValue2)[0] || {
    rows: [],
    columnCount: 0,
    detailRow: numericValue
  };
}
function keysResult7(workbookValue?: DynamicValue, fieldValue?: DynamicValue) {
  var computedValue: DynamicValue = cloneValue(workbookValue && workbookValue.workbook);
  if (!computedValue || !computedValue.sheets) return [];
  var selectedValue: DynamicValue = workbookValue && workbookValue.bindings || {},
    computedValue2: DynamicValue = maxResult(workbookValue),
    computedValue3: DynamicValue = buildSheetRenderState(workbookValue, fieldValue),
    computedValue4: DynamicValue = extendsHelperResult(isArrayResult(fieldValue), workbookValue);
  return getSheetIdList(computedValue3).map(function (entryItem?: DynamicValue) {
    var selectedValue: DynamicValue = computedValue.sheets[entryItem] || {},
      selectedValue2: DynamicValue = computedValue3 && computedValue3.sheets ? computedValue3.sheets[entryItem] : null;
    if (!selectedValue2) return null;
    for (var computedValue: DynamicValue = keysResult2((selectedValue.cellData || {})[computedValue2] || {}, selectedValue), computedValue2: DynamicValue = mergeRecords(mergeRecords({}, selectedValue), {}, {
        fields: computedValue
      }), computedValue3: DynamicValue = function (cellDataValue?: DynamicValue, itemIndex?: DynamicValue) {
        var fieldValue: DynamicValue = -1;
        return Object.keys(cellDataValue.cellData || {}).forEach(function (entryItem?: DynamicValue) {
          Object.keys(cellDataValue.cellData[entryItem] || {}).forEach(function (entryItem?: DynamicValue) {
            fieldValue = Math.max(fieldValue, isFiniteResult(entryItem, -1));
          });
        }), (itemIndex.fields || []).forEach(function (entryItem?: DynamicValue) {
          fieldValue = Math.max(fieldValue, isFiniteResult(entryItem.column, -1));
        }), fieldValue = Math.max(fieldValue, maxResult3(cellDataValue.mergeData)), Math.max(fieldValue + 1, 1);
      }(selectedValue2, computedValue2), aiEmbeddingProviders: DynamicValue = [], memberValue: DynamicValue = computedValue4[0], selectedValue3: DynamicValue = workbookValue.previewExpanded || !getCellDataByAddress(selectedValue, workbookValue) ? Math.max(keysResult4(selectedValue2.cellData), keysResult4(selectedValue2.rowData), maxResult2(selectedValue2.mergeData)) : function (cellDataValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
        return Math.max(itemIndex + itemIndex2 - 1, keysResult4(cellDataValue && cellDataValue.cellData), keysResult4(cellDataValue && cellDataValue.rowData), maxResult2(cellDataValue && cellDataValue.mergeData));
      }(selectedValue2, computedValue2, computedValue4.length), handleAction: DynamicValue = function (fieldValue?: DynamicValue) {
        var selectedValue: DynamicValue = (selectedValue2.rowData || {})[fieldValue] || (selectedValue2.rowData || {})[String(fieldValue)] || {};
        if (Number(selectedValue.hd) === 1) return 1;
        var computedValue: DynamicValue = fieldValue - computedValue2,
          selectedValue2: DynamicValue = (selectedValue2.cellData || {})[fieldValue] || {},
          selectedValue3: DynamicValue = computedValue >= 0 && computedValue < computedValue4.length ? computedValue4[computedValue] : keysResult(selectedValue2) ? memberValue : {};
        aiEmbeddingProviders.push(Array.from({
          length: computedValue3
        }, function (fieldValue?: DynamicValue, itemIndex?: DynamicValue) {
          return function (vValue?: DynamicValue, itemIndex?: DynamicValue) {
            return vValue ? resolveValue(vValue, "v") && void 0 !== vValue.v && null !== vValue.v && "" !== vValue.v ? resolveValue5(vValue.v, itemIndex) : resolveValue(vValue, "f") && void 0 !== vValue.f && null !== vValue.f && "" !== vValue.f ? resolveValue5(vValue.f, itemIndex, true) : resolveValue5(resolveValue2(vValue), itemIndex) : "";
          }(function (cellDataValue?: DynamicValue, itemIndex?: DynamicValue, itemIndex2?: DynamicValue) {
            var selectedValue: DynamicValue = (cellDataValue.cellData || {})[itemIndex] || {};
            return selectedValue[itemIndex2] || selectedValue[String(itemIndex2)] || null;
          }(selectedValue2, fieldValue, itemIndex), selectedValue3);
        }));
      }, numericValue: DynamicValue = 0; numericValue <= selectedValue3; numericValue += 1) handleAction(numericValue);
    return {
      id: entryItem,
      name: selectedValue2.name || entryItem,
      rows: aiEmbeddingProviders,
      columnCount: computedValue3,
      detailRow: computedValue2
    };
  }).filter(Boolean);
}
function flattenSheetRowsToArray(fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
  return keysResult7(fieldValue, fieldValue2).reduce(function (accumulator?: DynamicValue, currentItem?: DynamicValue) {
    return accumulator.concat([[currentItem.name]].concat(toArray(currentItem.rows), [[]]));
  }, []);
}
function resolveSheetCellAtAnchor(workbookValue?: DynamicValue, sheetIdValue?: DynamicValue, ...args: DynamicValue[]) {
  var selectedValue: DynamicValue = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    selectedValue2: DynamicValue = (arguments.length > 3 ? arguments[3] : void 0) || workbookValue && workbookValue.workbook || {},
    selectedValue3: DynamicValue = sheetIdValue.sheetId || getSheetIdList(selectedValue2)[0],
    selectedValue34Value: DynamicValue = (selectedValue2.sheets || {})[selectedValue3];
  if (!selectedValue34Value) return null;
  var selectedValue4: DynamicValue = (((workbookValue || {}).workbook || {}).sheets || {})[selectedValue3] || selectedValue34Value,
    selectedValue5: DynamicValue = sheetIdValue.anchor || {},
    computedValue: DynamicValue = maxResult(workbookValue),
    selectedValue6: DynamicValue = !workbookValue.previewExpanded && getCellDataByAddress(selectedValue4, workbookValue) ? Math.max(selectedValue.length - 1, 0) : 0,
    handleAction: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      var selectedValue: DynamicValue = (selectedValue34Value["row" === fieldValue ? "rowData" : "columnData"] || {})[fieldValue2] || {};
      return selectedValue.hd === 1 ? 0 : Math.max(isFiniteResult(selectedValue["row" === fieldValue ? "h" : "w"], isFiniteResult(selectedValue34Value["row" === fieldValue ? "defaultRowHeight" : "defaultColumnWidth"], "row" === fieldValue ? 28 : 120)), 0);
    },
    handleAction2: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      for (var numericValue: DynamicValue = 0, floorValue: DynamicValue = Math.floor(Math.max(fieldValue2, 0)), numericValue2: DynamicValue = 0; numericValue2 < floorValue; numericValue2 += 1) numericValue += handleAction(fieldValue, numericValue2);
      return numericValue + handleAction(fieldValue, floorValue) * (Math.max(fieldValue2, 0) - floorValue);
    },
    maxValue: DynamicValue = Math.max(isFiniteResult(selectedValue5.row, 0), 0),
    maxValue2: DynamicValue = Math.max(isFiniteResult(selectedValue5.column, 0), 0),
    selectedValue7: DynamicValue = maxValue > computedValue ? maxValue + selectedValue6 : maxValue,
    selectedValue8: DynamicValue = sheetIdValue.dataUrl ? 320 : 560,
    selectedValue9: DynamicValue = sheetIdValue.dataUrl ? 180 : 300,
    selectedValue10: DynamicValue = !selectedValue5.freeform && selectedValue5.columnSpan ? handleAction2("column", maxValue2 + Number(selectedValue5.columnSpan)) - handleAction2("column", maxValue2) : null,
    selectedValue11: DynamicValue = !selectedValue5.freeform && selectedValue5.rowSpan ? handleAction2("row", selectedValue7 + Number(selectedValue5.rowSpan)) - handleAction2("row", selectedValue7) : null,
    maxValue3: DynamicValue = Math.max(isFiniteResult(selectedValue5.width, selectedValue8), isFiniteResult(selectedValue10, 0), 1),
    maxValue4: DynamicValue = Math.max(isFiniteResult(selectedValue5.height, selectedValue9), isFiniteResult(selectedValue11, 0), 1),
    selectedValue12: DynamicValue = selectedValue5.freeform ? Math.max(isFiniteResult(selectedValue5.left, 0) - isFiniteResult(selectedValue34Value.rowHeader && selectedValue34Value.rowHeader.width, 46), 0) : handleAction2("column", maxValue2),
    selectedValue13: DynamicValue = selectedValue5.freeform ? Math.max(isFiniteResult(selectedValue5.top, 0) - isFiniteResult(selectedValue34Value.columnHeader && selectedValue34Value.columnHeader.height, 20), 0) + (maxValue > computedValue ? selectedValue6 * handleAction("row", computedValue) : 0) : handleAction2("row", selectedValue7),
    handleAction3: DynamicValue = function (fieldValue2?: DynamicValue, fieldValue3?: DynamicValue) {
      for (var fieldValue: DynamicValue = fieldValue3, numericValue: DynamicValue = 0; numericValue < 100000; numericValue += 1) {
        var computedValue: DynamicValue = handleAction(fieldValue2, numericValue);
        if (computedValue > 0 && fieldValue < computedValue) return numericValue + fieldValue / computedValue;
        fieldValue -= computedValue;
      }
      return 0;
    },
    handleAction4: DynamicValue = function (fieldValue?: DynamicValue, fieldValue2?: DynamicValue) {
      for (var maxValue: DynamicValue = Math.max(fieldValue2, 0), numericValue: DynamicValue = 0; numericValue < 100000; numericValue += 1) {
        var computedValue: DynamicValue = handleAction(fieldValue, numericValue);
        if (computedValue > 0 && maxValue < computedValue) return {
          index: numericValue,
          offset: Math.round(9525 * maxValue)
        };
        maxValue -= computedValue;
      }
      return {
        index: 0,
        offset: 0
      };
    },
    computedValue2: DynamicValue = handleAction4("column", selectedValue12),
    computedValue3: DynamicValue = handleAction4("row", selectedValue13);
  return {
    sheetId: selectedValue3,
    left: selectedValue12,
    top: selectedValue13,
    width: maxValue3,
    height: maxValue4,
    row: handleAction3("row", selectedValue13),
    column: handleAction3("column", selectedValue12),
    native: {
      nativeCol: computedValue2.index,
      nativeColOff: computedValue2.offset,
      nativeRow: computedValue3.index,
      nativeRowOff: computedValue3.offset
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