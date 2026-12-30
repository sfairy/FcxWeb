import typeofValue from "@babel/runtime/helpers/esm/typeof"; // Recovered webpack module 1f00 from chunk-113db975.
// Extracted shared module 1f00
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import * as formulaParser from "@/utils/modules/formulaParser";
import * as spreadsheetFormulaFunctions from "@/utils/modules/spreadsheetFormulaFunctions";
import * as bindingExpressionResolver from "@/utils/modules/bindingExpressionResolver";
var numericValue = 2,
  valueSet = new Set(["recordTime", "record_time", "happenTime", "happen_time", "clearTime", "clear_time", "createTime", "create_time", "updateTime", "update_time", "startTime", "start_time", "endTime", "end_time", "createdAt", "created_at", "updatedAt", "updated_at", "deletedAt", "deleted_at"]);
function resolveValue(itemValue, currentValue) {
  return Object.prototype.hasOwnProperty.call(itemValue || {}, currentValue);
}
function cloneValue(entryValue) {
  return entryValue ? JSON.parse(JSON.stringify(entryValue)) : entryValue;
}
function isFiniteResult(dataValue, optionValue) {
  var numericValue2 = Number(dataValue);
  return Number.isFinite(numericValue2) ? numericValue2 : optionValue;
}
function keysResult(inputValue) {
  return Object.keys(inputValue || {}).some(function (item) {
    return formatCellDisplayValue2(inputValue[item]);
  });
}
function toLowerCaseResult(resultValue, toLowerCaseValue) {
  if (toLowerCaseValue) {
    if (resolveValue(resultValue, toLowerCaseValue)) return resultValue[toLowerCaseValue];
    var execValue = /^(?:param|parameters)\.(.+)$/i.exec(String(toLowerCaseValue));
    if (execValue) {
      var selectedValue = resultValue[String(toLowerCaseValue).slice(0, String(toLowerCaseValue).indexOf("."))] || {},
        findValue = Object.keys(selectedValue).find(function (item2) {
          return item2.toLowerCase() === execValue[1].toLowerCase();
        });
      return findValue ? selectedValue[findValue] : void 0;
    }
    var findValue2 = Object.keys(resultValue || {}).find(function (item3) {
      return item3.toLowerCase() === toLowerCaseValue.toLowerCase();
    });
    return findValue2 ? resultValue[findValue2] : String(toLowerCaseValue).split(".").reduce(function (accumulator, currentItem) {
      if (null != accumulator) {
        if (resolveValue(accumulator, currentItem)) return accumulator[currentItem];
        var findValue3 = Object.keys(accumulator).find(function (item4) {
          return item4.toLowerCase() === currentItem.toLowerCase();
        });
        return findValue3 ? accumulator[findValue3] : accumulator[currentItem];
      }
    }, resultValue);
  }
}
function formatCellDisplayValue2(vValue) {
  if (!vValue) return "";
  var localValue,
    derivedList = [vValue.v, vValue.f, resolveValue2(vValue)].filter(function (item5) {
      return "string" == typeof item5;
    }),
    computedValue = createForOfIteratorHelper(derivedList);
  try {
    for (computedValue.s(); !(localValue = computedValue.n()).done;) {
      var fieldValue = localValue.value,
        execValue2 = /\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/.exec(fieldValue);
      if (execValue2) return execValue2[1];
    }
  } catch (localValue2) {
    computedValue.e(localValue2);
  } finally {
    computedValue.f();
  }
  return "";
}
function formattedText(vValue2) {
  if (!vValue2) return "";
  var localValue3,
    derivedList2 = [vValue2.v, vValue2.f, resolveValue2(vValue2)].filter(function (item6) {
      return "string" == typeof item6;
    }),
    computedValue2 = createForOfIteratorHelper(derivedList2);
  try {
    for (computedValue2.s(); !(localValue3 = computedValue2.n()).done;) {
      var fieldValue2 = localValue3.value,
        execValue3 = /^\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}$/.exec(fieldValue2);
      if (execValue3) return execValue3[1];
    }
  } catch (localValue4) {
    computedValue2.e(localValue4);
  } finally {
    computedValue2.f();
  }
  return "";
}
function resolveValue2(vValue3) {
  return vValue3 ? "string" == typeof vValue3.v ? vValue3.v : vValue3.p && vValue3.p.body && "string" == typeof vValue3.p.body.dataStream ? vValue3.p.body.dataStream.replace(/\r\n$/, "") : "" : "";
}
function maxResult(bindingsValue) {
  var selectedValue2 = bindingsValue && bindingsValue.bindings || {};
  return Math.max(Math.floor(isFiniteResult(selectedValue2.detailRow, numericValue)), 0);
}
function getCellDataByAddress2(cellValue, rowValue) {
  return keysResult(((cellValue || {}).cellData || {})[maxResult(rowValue)] || {});
}
function getSheetIdList2(sheetsValue) {
  var selectedValue3 = sheetsValue && sheetsValue.sheets || {};
  return toConsumableArray(new Set([].concat(toConsumableArray(Array.isArray(sheetsValue && sheetsValue.sheetOrder) ? sheetsValue.sheetOrder : []), toConsumableArray(Object.keys(selectedValue3))))).filter(function (item7) {
    return selectedValue3[item7];
  });
}
function keysResult2(payloadValue, fieldsValue) {
  var resultRecord = {};
  (fieldsValue.fields || []).forEach(function (item8) {
    var computedValue3 = isFiniteResult(item8.column, -1),
      computedValue4 = function (record) {
        return record && (record.field || record.name || record.key);
      }(item8);
    computedValue3 >= 0 && computedValue4 && (resultRecord[String(computedValue3)] = item8);
  });
  var itemList = [];
  return Object.keys(payloadValue || {}).forEach(function (item9) {
    var computedValue5 = formatCellDisplayValue2(payloadValue[item9]);
    if (computedValue5) {
      var selectedValue4 = resultRecord[item9] || {};
      itemList.push(extendsHelper(extendsHelper({}, selectedValue4), {}, {
        field: computedValue5,
        column: isFiniteResult(item9, selectedValue4.column)
      }));
    }
  }), itemList;
}
function resolveCellFieldDetail2(valueA, valueB, valueC) {
  var computedValue6 = resolveValue5(valueA);
  if (!computedValue6 || !computedValue6.sheet) return extendsHelper(extendsHelper({}, valueC), {}, {
    fields: []
  });
  var computedValue7 = maxResult(valueB),
    selectedValue5 = (computedValue6.sheet.cellData || {})[computedValue7] || {};
  return extendsHelper(extendsHelper({}, valueC), {}, {
    detailRow: computedValue7,
    fields: keysResult2(selectedValue5, valueC)
  });
}
function isBuiltinFormulaSuffix2(valueD) {
  var popValue = String(valueD || "").split(".").pop();
  return valueSet.has(popValue);
}
function stringResult(valueE) {
  if (null == valueE || "" === valueE) return "";
  var selectedValue6 = valueE instanceof Date ? valueE : new Date(valueE);
  if (Number.isNaN(selectedValue6.getTime())) return String(valueE);
  var handleAction = function (valueF) {
    return String(valueF).padStart(2, "0");
  };
  return [selectedValue6.getFullYear(), handleAction(selectedValue6.getMonth() + 1), handleAction(selectedValue6.getDate())].join("-") + " ".concat(handleAction(selectedValue6.getHours()), ":").concat(handleAction(selectedValue6.getMinutes()), ":").concat(handleAction(selectedValue6.getSeconds()));
}
function resolveValue3(valueG, valueH) {
  return null == valueG ? "" : valueG instanceof Date || valueH && isBuiltinFormulaSuffix2(valueH) ? stringResult(valueG) : "object" === typeofValue(valueG) ? JSON.stringify(valueG) : valueG;
}
function resolveValue4(replaceValue, valueJ) {
  var selectedValue7 = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  if ("string" != typeof replaceValue) return replaceValue;
  var execValue4 = /^\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}$/.exec(replaceValue);
  return execValue4 && !selectedValue7 ? resolveValue3(toLowerCaseResult(valueJ, execValue4[1]), execValue4[1]) : replaceValue.replace(/\{\{\s*([A-Za-z0-9_.-]+)\s*\}\}/g, function (leftItem, leftItem2) {
    var computedValue8 = toLowerCaseResult(valueJ, leftItem2);
    if (null == computedValue8) return selectedValue7 ? "\"\"" : "";
    var computedValue9 = resolveValue3(computedValue8, leftItem2);
    return selectedValue7 ? "number" == typeof computedValue9 && Number.isFinite(computedValue9) ? String(computedValue9) : JSON.stringify(String(computedValue9)) : String(computedValue9);
  });
}
function resolveValue5(sheetsValue2) {
  if (!sheetsValue2 || !sheetsValue2.sheets) return null;
  var selectedValue8 = Array.isArray(sheetsValue2.sheetOrder) ? sheetsValue2.sheetOrder : [],
    findValue4 = [].concat(toConsumableArray(selectedValue8), toConsumableArray(Object.keys(sheetsValue2.sheets))).find(function (item10) {
      return item10 && sheetsValue2.sheets[item10];
    });
  return findValue4 ? {
    id: findValue4,
    sheet: sheetsValue2.sheets[findValue4]
  } : null;
}
function keysResult3(valueK, valueL, valueM) {
  var resultRecord2 = {};
  return Object.keys(valueK || {}).forEach(function (item11) {
    var computedValue10 = isFiniteResult(item11, -1);
    computedValue10 < 0 || (resultRecord2[computedValue10 > valueL ? computedValue10 + valueM : computedValue10] = cloneValue(valueK[item11]));
  }), resultRecord2;
}
function keysResult4(valueN) {
  return Object.keys(valueN || {}).reduce(function (accumulator2, currentItem2) {
    return Math.max(accumulator2, isFiniteResult(currentItem2, -1));
  }, -1);
}
function keysResult5(valueP) {
  return Object.keys(valueP || {}).reduce(function (accumulator3, currentItem3) {
    return Object.keys(valueP[currentItem3] || {}).reduce(function (accumulator4, currentItem4) {
      return Math.max(accumulator4, isFiniteResult(currentItem4, -1));
    }, accumulator3);
  }, -1);
}
function maxResult2(valueQ) {
  return (valueQ || []).reduce(function (accumulator5, currentItem5) {
    return Math.max(accumulator5, isFiniteResult(currentItem5 && currentItem5.endRow, -1));
  }, -1);
}
function maxResult3(valueR) {
  return (valueR || []).reduce(function (accumulator6, currentItem6) {
    return Math.max(accumulator6, isFiniteResult(currentItem6 && currentItem6.endColumn, -1));
  }, -1);
}
function stringResult2(valueS, valueT) {
  return String(valueS).split(/("(?:[^"]|"")*")/g).map(function (item12, itemIndex) {
    if (itemIndex % 2) return item12;
    var textValue = "";
    return item12.replace(/(?:(?:'((?:(?:[\0-&\(-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])|'')+)'|((?:[A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])(?:[\.0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])*))!)?(\$?[A-Z]{1,3})(\$?)([1-9][0-9]*)(?![\(\.0-9A-Z_a-z])/g, function (leftItem3, leftItem4, leftItem5, leftItem6, leftItem7, leftItem8, leftItem9) {
      var memberValue = item12[leftItem9 - 1];
      if (memberValue && /(?:[\$\.0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CD\uA7D0\uA7D1\uA7D3\uA7D5-\uA7DC\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC4\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF])/.test(memberValue)) return leftItem3;
      var computedValue11 = leftItem3.length - leftItem6.length - leftItem7.length - leftItem8.length,
        derivedList3 = leftItem3.slice(0, computedValue11),
        computedValue12 = ":" === memberValue,
        normalizedText = (leftItem4 || leftItem5 || (computedValue12 ? textValue : "")).replace(/''/g, "'");
      return textValue = normalizedText, "".concat(derivedList3).concat(leftItem6).concat(leftItem7).concat(valueT(Number(leftItem8), "$" === leftItem7, normalizedText, computedValue12));
    });
  }).join("");
}
function keysResult6(valueU, valueV) {
  var selectedValue9 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
    resultRecord3 = {};
  return Object.keys(valueU || {}).forEach(function (item13) {
    var item13Value = valueU[item13];
    if (item13Value) {
      var localValue5,
        localValue6,
        computedValue13 = cloneValue(item13Value),
        computedValue14 = formattedText(computedValue13);
      computedValue14 ? (computedValue13.v = resolveValue3(toLowerCaseResult(valueV, computedValue14), computedValue14), delete computedValue13.t, delete computedValue13.f, computedValue13.p && (computedValue13.p = null)) : (resolveValue(computedValue13, "v") && (computedValue13.v = resolveValue4(computedValue13.v, valueV)), resolveValue(computedValue13, "f") && (computedValue13.f = (localValue5 = computedValue13.f, localValue6 = selectedValue9, localValue5 && localValue6 ? stringResult2(localValue5, function (valueW, itemIndex2) {
        return itemIndex2 ? valueW : valueW + localValue6;
      }) : localValue5)), computedValue13.p && formatCellDisplayValue2(computedValue13) && (computedValue13.v = resolveValue4(resolveValue2(computedValue13), valueV), computedValue13.p = null));
      resultRecord3[item13] = computedValue13;
    } else resultRecord3[item13] = item13Value;
  }), resultRecord3;
}
function isArrayResult(lengthValue) {
  return Array.isArray(lengthValue) && lengthValue.length ? lengthValue : [{}];
}
function extendsHelperResult(mapValue, parameterValuesValue) {
  var selectedValue10 = parameterValuesValue && parameterValuesValue.parameterValues && "object" === typeofValue(parameterValuesValue.parameterValues) ? parameterValuesValue.parameterValues : {};
  return mapValue.map(function (item14) {
    return extendsHelper(extendsHelper({}, item14), {}, {
      param: selectedValue10,
      parameters: selectedValue10
    });
  });
}
function toLowerCaseResult2(valueX, recordData) {
  var fieldValue3 = recordData.value,
    selectedValue11 = null == valueX ? "" : String(valueX),
    selectedValue12 = null == fieldValue3 ? "" : String(fieldValue3),
    numericValue3 = Number(valueX),
    numericValue4 = Number(fieldValue3),
    selectedValue13 = "" !== selectedValue11 && "" !== selectedValue12 && Number.isFinite(numericValue3) && Number.isFinite(numericValue4);
  switch (recordData.operator || "eq") {
    case "ne":
      return selectedValue11.toLowerCase() !== selectedValue12.toLowerCase();
    case "gt":
      return selectedValue13 && numericValue3 > numericValue4;
    case "gte":
      return selectedValue13 && numericValue3 >= numericValue4;
    case "lt":
      return selectedValue13 && numericValue3 < numericValue4;
    case "lte":
      return selectedValue13 && numericValue3 <= numericValue4;
    case "contains":
      return selectedValue11.toLowerCase().includes(selectedValue12.toLowerCase());
    case "notEmpty":
      return "" !== selectedValue11.trim();
    case "empty":
      return "" === selectedValue11.trim();
    default:
      return selectedValue13 ? numericValue3 === numericValue4 : selectedValue11.toLowerCase() === selectedValue12.toLowerCase();
  }
}
function toLowerCaseResult3(replaceValue2, valueY) {
  return "string" == typeof replaceValue2 && replaceValue2 ? replaceValue2.replace(/\{\{\s*(?:param|parameters)\.([^{}]+?)\s*\}\}/gi, function (leftItem10, leftItem11) {
    var localValue7,
      findValue5 = Object.keys(valueY || {}).find(function (item15) {
        return item15.toLowerCase() === leftItem11.trim().toLowerCase();
      });
    return void 0 === findValue5 ? leftItem10 : "number" == typeof (localValue7 = valueY[findValue5]) && Number.isFinite(localValue7) ? String(localValue7) : "boolean" == typeof localValue7 ? localValue7 ? "TRUE()" : "FALSE()" : null == localValue7 ? "\"\"" : "\"".concat(String(localValue7).replace(/"/g, "\"\""), "\"");
  }) : replaceValue2;
}
function resolveValue6(sheetsValue3, valueZ) {
  Object.values(sheetsValue3 && sheetsValue3.sheets || {}).forEach(function (item16) {
    Object.values(item16 && item16.cellData || {}).forEach(function (item17) {
      Object.values(item17 || {}).forEach(function (item18) {
        item18 && "string" == typeof item18.f && (item18.f = toLowerCaseResult3(item18.f, valueZ));
      });
    });
  });
}
function buildSheetExportRows2(workbookValue, valueAA) {
  if (!workbookValue || !workbookValue.workbook || !workbookValue.workbook.sheets) return [];
  if (workbookValue.previewExpanded) return [];
  var workbookValue2 = workbookValue.workbook,
    computedValue15 = maxResult(workbookValue),
    maxValue = Math.max(isArrayResult(valueAA).length - 1, 0),
    selectedValue14 = workbookValue.parameterValues || {},
    memberValue2 = extendsHelperResult(isArrayResult(valueAA), workbookValue)[0],
    itemList2 = [];
  return getSheetIdList2(workbookValue2).forEach(function (item19) {
    var item19Value = workbookValue2.sheets[item19];
    if (item19Value) {
      var selectedValue15 = getCellDataByAddress2(item19Value, workbookValue) ? maxValue : 0;
      Object.keys(item19Value.cellData || {}).forEach(function (item20) {
        var computedValue16 = isFiniteResult(item20, -1);
        computedValue16 < 0 || computedValue16 === computedValue15 || Object.keys(item19Value.cellData[item20] || {}).forEach(function (item21) {
          var item21Value = item19Value.cellData[item20][item21],
            computedValue17 = formatCellDisplayValue2(item21Value);
          if (function (vValue4) {
            return !!vValue4 && (!(!resolveValue(vValue4, "v") || void 0 === vValue4.v || null === vValue4.v || "" === vValue4.v) || Boolean(vValue4.p && vValue4.p.body && vValue4.p.body.dataStream));
          }(item21Value) && ("string" != typeof item21Value.f || computedValue17)) {
            var computedValue18 = cloneValue(item21Value),
              computedValue19 = formattedText(computedValue18);
            computedValue19 ? (computedValue18.v = resolveValue3(toLowerCaseResult(memberValue2, computedValue19), computedValue19), delete computedValue18.f, computedValue18.p && (computedValue18.p = null)) : computedValue17 && ("string" == typeof computedValue18.v ? computedValue18.v = resolveValue4(computedValue18.v, memberValue2) : (computedValue18.v = resolveValue4(resolveValue2(computedValue18), memberValue2), computedValue18.p && (computedValue18.p = null)), "string" == typeof computedValue18.f && (computedValue18.f = toLowerCaseResult3(spreadsheetFormulaFunctions.createFormulaFunctionDefinition(computedValue18.f, workbookValue.bindings || {}, {
              detailRow: computedValue15,
              row: computedValue16 > computedValue15 ? computedValue16 + selectedValue15 : computedValue16
            }), selectedValue14)));
            itemList2.push({
              sheetId: item19,
              row: computedValue16 > computedValue15 ? computedValue16 + selectedValue15 : computedValue16,
              column: isFiniteResult(item21, -1),
              cellData: computedValue18
            });
          }
        });
      });
    }
  }), itemList2.filter(function (item22) {
    return item22.column >= 0;
  });
}
function buildSheetRenderState2(workbookValue3, valueAB) {
  if (!workbookValue3 || !workbookValue3.workbook || !workbookValue3.workbook.sheets) return null;
  var workbookValue4 = workbookValue3.workbook,
    computedValue20 = cloneValue(workbookValue3.workbook),
    selectedValue16 = workbookValue3.bindings || {},
    computedValue21 = maxResult(workbookValue3),
    collectBindingCellTargetsValue = bindingExpressionResolver.collectBindingCellTargets(workbookValue3, computedValue21),
    computedValue22 = extendsHelperResult((collectBindingCellTargetsValue ? bindingExpressionResolver.resolveBindingBucketExpression(isArrayResult(valueAB), collectBindingCellTargetsValue) : null) || isArrayResult(valueAB), workbookValue3),
    computedValue23 = getSheetIdList2(computedValue20);
  if (workbookValue3.previewExpanded) return resolveValue6(computedValue20, workbookValue3.parameterValues || {}), formulaParser.createWorkbookReferenceResolver(computedValue20, extendsHelper(extendsHelper({}, formulaParser.createFieldDisplayResolver(computedValue22, computedValue21, {
    identityFields: [(workbookValue3.datasetOptions || {}).externalDataColumn]
  })), {}, {
    getName: function (valueAC) {
      var normalizedText2 = String(valueAC || "").replace(/^(?:param|parameters)\./i, ""),
        findValue6 = Object.keys(workbookValue3.parameterValues || {}).find(function (item23) {
          return item23.toLowerCase() === normalizedText2.toLowerCase();
        });
      return void 0 !== findValue6 ? workbookValue3.parameterValues[findValue6] : "#NAME?";
    }
  }));
  var valueSet2 = new Set(computedValue23.filter(function (item24) {
      return getCellDataByAddress2(computedValue20.sheets[item24], workbookValue3);
    })),
    maxValue2 = Math.max(computedValue22.length - 1, 0);
  return maxValue2 && computedValue23.forEach(function (item25) {
    var item25Value = computedValue20.sheets[item25];
    Object.keys(item25Value.cellData || {}).forEach(function (item26) {
      Object.values(item25Value.cellData[item26] || {}).forEach(function (item27) {
        item27 && item27.f && (item27.f = stringResult2(item27.f, function (valueAD, itemIndex3, itemIndex4, itemIndex5) {
          var selectedValue17 = itemIndex4 ? computedValue23.find(function (item28) {
            return item28 === itemIndex4 || computedValue20.sheets[item28].name === itemIndex4;
          }) : item25;
          return valueSet2.has(selectedValue17) && (valueAD > computedValue21 + 1 || itemIndex5 && valueAD === computedValue21 + 1) ? valueAD + maxValue2 : valueAD;
        }));
      });
    });
  }), computedValue23.forEach(function (item29) {
    var item29Value = computedValue20.sheets[item29];
    item29Value && (valueSet2.has(item29) ? function (cellDataValue, itemIndex6, itemIndex7) {
      var maxValue3 = Math.max(itemIndex7.length - 1, 0);
      cellDataValue.cellData = cellDataValue.cellData || {};
      cellDataValue.rowData = cellDataValue.rowData || {};
      cellDataValue.mergeData = cellDataValue.mergeData || [];
      var computedValue24 = cloneValue((cellDataValue.cellData || {})[itemIndex6] || {});
      if (maxValue3 > 0) {
        cellDataValue.cellData = keysResult3(cellDataValue.cellData, itemIndex6, maxValue3);
        cellDataValue.rowData = keysResult3(cellDataValue.rowData, itemIndex6, maxValue3);
        for (var computedValue25 = cloneValue((cellDataValue.rowData || {})[itemIndex6] || {}), numericValue5 = 1; numericValue5 < itemIndex7.length; numericValue5 += 1) cellDataValue.rowData[itemIndex6 + numericValue5] = cloneValue(computedValue25);
        var derivedList4 = (cellDataValue.mergeData || []).filter(function (item30) {
          return Number(item30.startRow) === itemIndex6 && Number(item30.endRow) === itemIndex6;
        }).map(function (item31) {
          return cloneValue(item31);
        });
        cellDataValue.mergeData = (cellDataValue.mergeData || []).map(function (item32) {
          return function (valueAE, itemIndex8, itemIndex9) {
            var computedValue27 = cloneValue(valueAE),
              computedValue28 = isFiniteResult(computedValue27.startRow, -1),
              computedValue29 = isFiniteResult(computedValue27.endRow, -1),
              computedValue30 = isFiniteResult(computedValue27.startColumn, -1),
              computedValue31 = isFiniteResult(computedValue27.endColumn, -1);
            return computedValue27.startRow = computedValue28, computedValue27.endRow = computedValue29, computedValue27.startColumn = computedValue30, computedValue27.endColumn = computedValue31, computedValue28 > itemIndex8 ? (computedValue27.startRow = computedValue28 + itemIndex9, computedValue27.endRow = computedValue29 + itemIndex9) : computedValue29 > itemIndex8 && (computedValue27.endRow = computedValue29 + itemIndex9), computedValue27;
          }(item32, itemIndex6, maxValue3);
        });
        for (var handleAction2 = function (valueAF) {
            derivedList4.forEach(function (item33) {
              cellDataValue.mergeData.push(extendsHelper(extendsHelper({}, item33), {}, {
                startRow: Number(item33.startRow) + valueAF,
                endRow: Number(item33.endRow) + valueAF
              }));
            });
          }, numericValue6 = 1; numericValue6 < itemIndex7.length; numericValue6 += 1) handleAction2(numericValue6);
      }
      (function (cellDataValue2, itemIndex10, itemIndex11) {
        Object.keys(cellDataValue2.cellData || {}).forEach(function (item34) {
          isFiniteResult(item34, -1) !== itemIndex10 && (cellDataValue2.cellData[item34] = keysResult6(cellDataValue2.cellData[item34], itemIndex11));
        });
      })(cellDataValue, itemIndex6, itemIndex7[0]);
      itemIndex7.forEach(function (item35, itemIndex12) {
        cellDataValue.cellData[itemIndex6 + itemIndex12] = keysResult6(computedValue24, item35, itemIndex12);
      });
      var computedValue26 = isFiniteResult(cellDataValue.rowCount, 0),
        maxValue4 = Math.max(itemIndex6 + itemIndex7.length, keysResult4(cellDataValue.cellData) + 1, keysResult4(cellDataValue.rowData) + 1, maxResult2(cellDataValue.mergeData) + 1);
      cellDataValue.rowCount = Math.max(computedValue26 + maxValue3, maxValue4);
      cellDataValue.columnCount = Math.max(isFiniteResult(cellDataValue.columnCount, 0), keysResult5(cellDataValue.cellData) + 1, keysResult5(cellDataValue.rowData) + 1, (localValue8 = cellDataValue.columnData, Object.keys(localValue8 || {}).reduce(function (accumulator7, currentItem7) {
        return Math.max(accumulator7, isFiniteResult(currentItem7, -1));
      }, -1) + 1), maxResult3(cellDataValue.mergeData) + 1);
      var localValue8;
    }(item29Value, computedValue21, computedValue22) : Object.keys(item29Value.cellData || {}).forEach(function (item36) {
      item29Value.cellData[item36] = keysResult6(item29Value.cellData[item36], computedValue22[0]);
    }));
  }), function (stylesValue, itemIndex13, itemIndex14, itemIndex15, itemIndex16) {
    var derivedList5 = (Array.isArray(itemIndex15) ? itemIndex15 : []).filter(function (item37) {
      return item37 && item37.field && item37.style;
    });
    if (derivedList5.length) {
      var selectedValue18 = stylesValue.styles || (stylesValue.styles = {}),
        valueMap = new Map(Object.keys(selectedValue18).map(function (item38) {
          return [JSON.stringify(selectedValue18[item38]), item38];
        })),
        combinedText = Object.keys(selectedValue18).reduce(function (accumulator8, currentItem8) {
          return Math.max(accumulator8, /^\d+$/.test(currentItem8) ? Number(currentItem8) : -1);
        }, -1) + 1;
      getSheetIdList2(stylesValue).forEach(function (item39) {
        var selectedValue19 = itemIndex13.sheets && itemIndex13.sheets[item39],
          selectedValue20 = stylesValue.sheets && stylesValue.sheets[item39];
        if (selectedValue19 && selectedValue20 && getCellDataByAddress2(selectedValue19, {
          bindings: {
            detailRow: itemIndex16
          }
        })) {
          var selectedValue21 = selectedValue19.cellData && selectedValue19.cellData[itemIndex16] || {},
            reduceValue = Object.keys(selectedValue21).reduce(function (accumulator9, currentItem9) {
              var computedValue32 = formatCellDisplayValue2(selectedValue21[currentItem9]);
              return computedValue32 && (accumulator9[currentItem9] = computedValue32), accumulator9;
            }, {});
          itemIndex14.forEach(function (item40, itemIndex17) {
            var combinedText2 = itemIndex16 + itemIndex17,
              selectedValue22 = (selectedValue20.cellData || {})[combinedText2] || {};
            Object.keys(reduceValue).forEach(function (item41) {
              var localValue9,
                item41Value = reduceValue[item41],
                computedValue33 = toLowerCaseResult(item40, item41Value),
                itemList3 = [],
                computedValue34 = createForOfIteratorHelper(derivedList5);
              try {
                for (computedValue34.s(); !(localValue9 = computedValue34.n()).done;) {
                  var fieldValue4 = localValue9.value;
                  if (String(fieldValue4.field).toLowerCase() === String(item41Value).toLowerCase() && toLowerCaseResult2(computedValue33, fieldValue4) && (itemList3.push(fieldValue4), fieldValue4.stopIfTrue)) break;
                }
              } catch (localValue10) {
                computedValue34.e(localValue10);
              } finally {
                computedValue34.f();
              }
              if (itemList3.length) {
                if (itemList3.some(function (item42) {
                  return item42.hideRow;
                })) {
                  selectedValue20.rowData = selectedValue20.rowData || {};
                  var selectedValue23 = selectedValue20.rowData[combinedText2] || selectedValue20.rowData[String(combinedText2)] || {};
                  selectedValue23.hd = 1;
                  selectedValue20.rowData[combinedText2] = selectedValue23;
                }
                var item41Value2 = selectedValue22[item41];
                if (item41Value2) {
                  var computedValue35 = extendsHelper({}, selectedValue18[String(item41Value2.s)] || selectedValue18[item41Value2.s] || {});
                  itemList3.forEach(function (item43) {
                    var styleValue = item43.style;
                    styleValue.background && (computedValue35.bg = {
                      rgb: styleValue.background
                    });
                    styleValue.color && (computedValue35.cl = {
                      rgb: styleValue.color
                    });
                    void 0 !== styleValue.bold && (computedValue35.bl = styleValue.bold ? 1 : 0);
                    void 0 !== styleValue.italic && (computedValue35.it = styleValue.italic ? 1 : 0);
                  });
                  var serializedData = JSON.stringify(computedValue35),
                    getValue = valueMap.get(serializedData);
                  void 0 === getValue && (getValue = String(combinedText++), selectedValue18[getValue] = computedValue35, valueMap.set(serializedData, getValue));
                  item41Value2.s = getValue;
                }
              }
            });
          });
        }
      });
    }
  }(computedValue20, workbookValue4, computedValue22, workbookValue3.conditionalRules, computedValue21), spreadsheetFormulaFunctions.normalizeWorkbookFormulaRows(computedValue20, extendsHelper(extendsHelper({}, selectedValue16), {}, {
    detailRow: computedValue21
  })), resolveValue6(computedValue20, workbookValue3.parameterValues || {}), formulaParser.createWorkbookReferenceResolver(computedValue20, extendsHelper(extendsHelper({}, formulaParser.createFieldDisplayResolver(computedValue22, computedValue21, {
    identityFields: [(workbookValue3.datasetOptions || {}).externalDataColumn]
  })), {}, {
    getName: function (valueAG) {
      var normalizedText3 = String(valueAG || "").replace(/^(?:param|parameters)\./i, ""),
        findValue7 = Object.keys(workbookValue3.parameterValues || {}).find(function (item44) {
          return item44.toLowerCase() === normalizedText3.toLowerCase();
        });
      return void 0 !== findValue7 ? workbookValue3.parameterValues[findValue7] : "#NAME?";
    }
  }));
}
function getFirstSheetTableModel2(valueAH, valueAJ) {
  return keysResult7(valueAH, valueAJ)[0] || {
    rows: [],
    columnCount: 0,
    detailRow: numericValue
  };
}
function keysResult7(workbookValue5, valueAK) {
  var computedValue36 = cloneValue(workbookValue5 && workbookValue5.workbook);
  if (!computedValue36 || !computedValue36.sheets) return [];
  var selectedValue24 = workbookValue5 && workbookValue5.bindings || {},
    computedValue37 = maxResult(workbookValue5),
    computedValue38 = buildSheetRenderState2(workbookValue5, valueAK),
    computedValue39 = extendsHelperResult(isArrayResult(valueAK), workbookValue5);
  return getSheetIdList2(computedValue38).map(function (item45) {
    var selectedValue25 = computedValue36.sheets[item45] || {},
      selectedValue26 = computedValue38 && computedValue38.sheets ? computedValue38.sheets[item45] : null;
    if (!selectedValue26) return null;
    for (var computedValue40 = keysResult2((selectedValue25.cellData || {})[computedValue37] || {}, selectedValue24), computedValue41 = extendsHelper(extendsHelper({}, selectedValue24), {}, {
        fields: computedValue40
      }), computedValue42 = function (cellDataValue3, itemIndex18) {
        var localValue11 = -1;
        return Object.keys(cellDataValue3.cellData || {}).forEach(function (item46) {
          Object.keys(cellDataValue3.cellData[item46] || {}).forEach(function (item47) {
            localValue11 = Math.max(localValue11, isFiniteResult(item47, -1));
          });
        }), (itemIndex18.fields || []).forEach(function (item48) {
          localValue11 = Math.max(localValue11, isFiniteResult(item48.column, -1));
        }), localValue11 = Math.max(localValue11, maxResult3(cellDataValue3.mergeData)), Math.max(localValue11 + 1, 1);
      }(selectedValue26, computedValue41), itemList4 = [], memberValue3 = computedValue39[0], selectedValue27 = workbookValue5.previewExpanded || !getCellDataByAddress2(selectedValue25, workbookValue5) ? Math.max(keysResult4(selectedValue26.cellData), keysResult4(selectedValue26.rowData), maxResult2(selectedValue26.mergeData)) : function (cellDataValue4, itemIndex19, itemIndex20) {
        return Math.max(itemIndex19 + itemIndex20 - 1, keysResult4(cellDataValue4 && cellDataValue4.cellData), keysResult4(cellDataValue4 && cellDataValue4.rowData), maxResult2(cellDataValue4 && cellDataValue4.mergeData));
      }(selectedValue26, computedValue37, computedValue39.length), handleAction3 = function (valueAL) {
        var selectedValue28 = (selectedValue26.rowData || {})[valueAL] || (selectedValue26.rowData || {})[String(valueAL)] || {};
        if (Number(selectedValue28.hd) === 1) return 1;
        var computedValue43 = valueAL - computedValue37,
          selectedValue29 = (selectedValue26.cellData || {})[valueAL] || {},
          selectedValue30 = computedValue43 >= 0 && computedValue43 < computedValue39.length ? computedValue39[computedValue43] : keysResult(selectedValue29) ? memberValue3 : {};
        itemList4.push(Array.from({
          length: computedValue42
        }, function (valueAM, itemIndex21) {
          return function (vValue5, itemIndex22) {
            return vValue5 ? resolveValue(vValue5, "v") && void 0 !== vValue5.v && null !== vValue5.v && "" !== vValue5.v ? resolveValue4(vValue5.v, itemIndex22) : resolveValue(vValue5, "f") && void 0 !== vValue5.f && null !== vValue5.f && "" !== vValue5.f ? resolveValue4(vValue5.f, itemIndex22, true) : resolveValue4(resolveValue2(vValue5), itemIndex22) : "";
          }(function (cellDataValue5, itemIndex23, itemIndex24) {
            var selectedValue31 = (cellDataValue5.cellData || {})[itemIndex23] || {};
            return selectedValue31[itemIndex24] || selectedValue31[String(itemIndex24)] || null;
          }(selectedValue26, valueAL, itemIndex21), selectedValue30);
        }));
      }, numericValue7 = 0; numericValue7 <= selectedValue27; numericValue7 += 1) handleAction3(numericValue7);
    return {
      id: item45,
      name: selectedValue26.name || item45,
      rows: itemList4,
      columnCount: computedValue42,
      detailRow: computedValue37
    };
  }).filter(Boolean);
}
function flattenSheetRowsToArray2(valueAN, valueAP) {
  return keysResult7(valueAN, valueAP).reduce(function (accumulator10, currentItem10) {
    return accumulator10.concat([[currentItem10.name]].concat(toConsumableArray(currentItem10.rows), [[]]));
  }, []);
}
function resolveSheetCellAtAnchor2(workbookValue6, sheetIdValue) {
  var selectedValue32 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    selectedValue33 = (arguments.length > 3 ? arguments[3] : void 0) || workbookValue6 && workbookValue6.workbook || {},
    selectedValue34 = sheetIdValue.sheetId || getSheetIdList2(selectedValue33)[0],
    selectedValue34Value = (selectedValue33.sheets || {})[selectedValue34];
  if (!selectedValue34Value) return null;
  var selectedValue35 = (((workbookValue6 || {}).workbook || {}).sheets || {})[selectedValue34] || selectedValue34Value,
    selectedValue36 = sheetIdValue.anchor || {},
    computedValue44 = maxResult(workbookValue6),
    selectedValue37 = !workbookValue6.previewExpanded && getCellDataByAddress2(selectedValue35, workbookValue6) ? Math.max(selectedValue32.length - 1, 0) : 0,
    handleAction4 = function (valueAQ, valueAR) {
      var selectedValue45 = (selectedValue34Value["row" === valueAQ ? "rowData" : "columnData"] || {})[valueAR] || {};
      return selectedValue45.hd === 1 ? 0 : Math.max(isFiniteResult(selectedValue45["row" === valueAQ ? "h" : "w"], isFiniteResult(selectedValue34Value["row" === valueAQ ? "defaultRowHeight" : "defaultColumnWidth"], "row" === valueAQ ? 28 : 120)), 0);
    },
    handleAction5 = function (valueAS, valueAT) {
      for (var numericValue8 = 0, floorValue = Math.floor(Math.max(valueAT, 0)), numericValue9 = 0; numericValue9 < floorValue; numericValue9 += 1) numericValue8 += handleAction4(valueAS, numericValue9);
      return numericValue8 + handleAction4(valueAS, floorValue) * (Math.max(valueAT, 0) - floorValue);
    },
    maxValue5 = Math.max(isFiniteResult(selectedValue36.row, 0), 0),
    maxValue6 = Math.max(isFiniteResult(selectedValue36.column, 0), 0),
    selectedValue38 = maxValue5 > computedValue44 ? maxValue5 + selectedValue37 : maxValue5,
    selectedValue39 = sheetIdValue.dataUrl ? 320 : 560,
    selectedValue40 = sheetIdValue.dataUrl ? 180 : 300,
    selectedValue41 = !selectedValue36.freeform && selectedValue36.columnSpan ? handleAction5("column", maxValue6 + Number(selectedValue36.columnSpan)) - handleAction5("column", maxValue6) : null,
    selectedValue42 = !selectedValue36.freeform && selectedValue36.rowSpan ? handleAction5("row", selectedValue38 + Number(selectedValue36.rowSpan)) - handleAction5("row", selectedValue38) : null,
    maxValue7 = Math.max(isFiniteResult(selectedValue36.width, selectedValue39), isFiniteResult(selectedValue41, 0), 1),
    maxValue8 = Math.max(isFiniteResult(selectedValue36.height, selectedValue40), isFiniteResult(selectedValue42, 0), 1),
    selectedValue43 = selectedValue36.freeform ? Math.max(isFiniteResult(selectedValue36.left, 0) - isFiniteResult(selectedValue34Value.rowHeader && selectedValue34Value.rowHeader.width, 46), 0) : handleAction5("column", maxValue6),
    selectedValue44 = selectedValue36.freeform ? Math.max(isFiniteResult(selectedValue36.top, 0) - isFiniteResult(selectedValue34Value.columnHeader && selectedValue34Value.columnHeader.height, 20), 0) + (maxValue5 > computedValue44 ? selectedValue37 * handleAction4("row", computedValue44) : 0) : handleAction5("row", selectedValue38),
    handleAction6 = function (valueAU, valueAV) {
      for (var localValue12 = valueAV, numericValue10 = 0; numericValue10 < 100000; numericValue10 += 1) {
        var computedValue47 = handleAction4(valueAU, numericValue10);
        if (computedValue47 > 0 && localValue12 < computedValue47) return numericValue10 + localValue12 / computedValue47;
        localValue12 -= computedValue47;
      }
      return 0;
    },
    handleAction7 = function (valueAW, valueAX) {
      for (var maxValue9 = Math.max(valueAX, 0), numericValue11 = 0; numericValue11 < 100000; numericValue11 += 1) {
        var computedValue48 = handleAction4(valueAW, numericValue11);
        if (computedValue48 > 0 && maxValue9 < computedValue48) return {
          index: numericValue11,
          offset: Math.round(9525 * maxValue9)
        };
        maxValue9 -= computedValue48;
      }
      return {
        index: 0,
        offset: 0
      };
    },
    computedValue45 = handleAction7("column", selectedValue43),
    computedValue46 = handleAction7("row", selectedValue44);
  return {
    sheetId: selectedValue34,
    left: selectedValue43,
    top: selectedValue44,
    width: maxValue7,
    height: maxValue8,
    row: handleAction6("row", selectedValue44),
    column: handleAction6("column", selectedValue43),
    native: {
      nativeCol: computedValue45.index,
      nativeColOff: computedValue45.offset,
      nativeRow: computedValue46.index,
      nativeRowOff: computedValue46.offset
    }
  };
}
export { formatCellDisplayValue2 as formatCellDisplayValue };
export { getCellDataByAddress2 as getCellDataByAddress };
export { getSheetIdList2 as getSheetIdList };
export { resolveCellFieldDetail2 as resolveCellFieldDetail };
export { isBuiltinFormulaSuffix2 as isBuiltinFormulaSuffix };
export { buildSheetExportRows2 as buildSheetExportRows };
export { buildSheetRenderState2 as buildSheetRenderState };
export { getFirstSheetTableModel2 as getFirstSheetTableModel };
export { flattenSheetRowsToArray2 as flattenSheetRowsToArray };
export { resolveSheetCellAtAnchor2 as resolveSheetCellAtAnchor };