import type { DynamicValue } from "@/types/dynamic";
var a2Record: Record<string, DynamicValue> = {
    A2: 420,
    A3: 297,
    A4: 210,
    A5: 148,
    A6: 105,
    Letter: 216
  },
  a2RecordSecondary: Record<string, DynamicValue> = {
    A2: 594,
    A3: 420,
    A4: 297,
    A5: 210,
    A6: 148,
    Letter: 279
  };
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { toArray } from "@/utils/common/collection";
import * as spreadsheetFormulaEngine from "@/utils/modules/SpreadsheetFormulaEngine";
import * as reportExcelExporter from "@/utils/modules/ReportExcelExporter";
import { mergeRecords } from "@/utils/common/collection";
import { typeOfValue } from "@/utils/common/collection";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
function numberResult(this: DynamicValue, rowHeaderValue?: DynamicValue, freeformValue?: DynamicValue, cellValue?: DynamicValue, rowValue?: DynamicValue, payloadValue?: DynamicValue, fieldValueSecondary?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var selectedValueSeptenary = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
  if (!freeformValue || freeformValue.freeform) {
    if (!freeformValue) return "left:0;top:0;width:".concat(payloadValue, "px;height:").concat(fieldValueSecondary, "px");
    var maxValue = Math.max(Number(rowHeaderValue.rowHeader && rowHeaderValue.rowHeader.width) || 46, 0),
      maxValueSecondary = Math.max(Number(rowHeaderValue.columnHeader && rowHeaderValue.columnHeader.height) || 20, 0),
      computedValueQuaternary = Number(freeformValue.left) - maxValue,
      computedValueQuinary = Number(freeformValue.top) - maxValueSecondary,
      selectedValueOctonary = Number(freeformValue.width) || payloadValue,
      selectedValueNonary = Number(freeformValue.height) || fieldValueSecondary;
    return "left:".concat(computedValueQuaternary, "px;top:").concat(computedValueQuinary, "px;width:").concat(selectedValueOctonary, "px;height:").concat(selectedValueNonary, "px");
  }
  var selectedValueDenary = rowHeaderValue.rowData || {},
    selectedValueAuxiliary = rowHeaderValue.columnData || {},
    maxValueTertiary = Math.max(Number(freeformValue.row) || 0, 0),
    maxValueQuaternary = Math.max(Number(cellValue) || 0, 0);
  !selectedValueSeptenary && maxValueTertiary > maxValueQuaternary && (maxValueTertiary += Math.max((Number(rowValue) || 1) - 1, 0));
  for (var maxValueQuinary = Math.max(Number(freeformValue.column) || 0, 0), maxValueSenary = Math.max(Number(freeformValue.rowSpan) || 1, 1), maxValueSeptenary = Math.max(Number(freeformValue.columnSpan) || 1, 1), handleAction = function (this: DynamicValue, fieldValueTertiary?: DynamicValue) {
      var selectedValueCached = selectedValueDenary[fieldValueTertiary] || selectedValueDenary[String(fieldValueTertiary)] || {};
      return Number(selectedValueCached.hd) === 1 ? 0 : Math.max(Number(selectedValueCached.h || rowHeaderValue.defaultRowHeight) || 28, 1);
    }, handleActionSecondary = function (this: DynamicValue, fieldValueQuaternary?: DynamicValue) {
      return Math.max(Number((selectedValueAuxiliary[fieldValueQuaternary] || {}).w || rowHeaderValue.defaultColumnWidth) || 120, 1);
    }, numericValue = 0, numericValueSecondary = 0, numericValueTertiary = 0, numericValueQuaternary = 0, numericValueQuinary = 0; numericValueQuinary < maxValueTertiary; numericValueQuinary += 1) numericValue += handleAction(numericValueQuinary);
  for (var numericValueSenary = 0; numericValueSenary < maxValueSenary; numericValueSenary += 1) numericValueTertiary += handleAction(maxValueTertiary + numericValueSenary);
  for (var numericValueSeptenary = 0; numericValueSeptenary < maxValueQuinary; numericValueSeptenary += 1) numericValueSecondary += handleActionSecondary(numericValueSeptenary);
  for (var numericValueOctonary = 0; numericValueOctonary < maxValueSeptenary; numericValueOctonary += 1) numericValueQuaternary += handleActionSecondary(maxValueQuinary + numericValueOctonary);
  var selectedValueAlternate = Number(freeformValue.width) || numericValueQuaternary || payloadValue,
    selectedValueBackup = Number(freeformValue.height) || numericValueTertiary || fieldValueSecondary;
  return "left:".concat(numericValueSecondary, "px;top:").concat(numericValue, "px;width:").concat(selectedValueAlternate, "px;height:").concat(selectedValueBackup, "px");
}
function resolveValue(this: DynamicValue, vValue?: DynamicValue) {
  return vValue ? Object.prototype.hasOwnProperty.call(vValue, "v") && null !== vValue.v && void 0 !== vValue.v ? "object" === typeOfValue(vValue.v) ? JSON.stringify(vValue.v) : String(vValue.v) : vValue.p && vValue.p.body && "string" == typeof vValue.p.body.dataStream ? vValue.p.body.dataStream.replace(/\r\n$/, "") : vValue.f || "" : "";
}
function keysResultSecondary(this: DynamicValue, dataValue?: DynamicValue, optionValue?: DynamicValue, inputValue?: DynamicValue, resultValue?: DynamicValue) {
  var computedValue = mergeRecords(mergeRecords(mergeRecords({}, functionResult(dataValue, resultValue)), functionResult(dataValue, inputValue)), functionResult(dataValue, optionValue)),
    itemList: DynamicValue[] = [],
    selectedValueQuaternary = computedValue.ff || computedValue.eastAsiaFontFamily,
    computedValueSecondary = formattedText(computedValue.cl),
    computedValueTertiary = formattedText(computedValue.bg),
    memberValue = ({
      1: "left",
      2: "center",
      3: "right"
    } as Record<string, DynamicValue>)[computedValue.ht],
    memberValueSecondary = ({
      1: "top",
      2: "middle",
      3: "bottom"
    } as Record<string, DynamicValue>)[computedValue.vt];
  selectedValueQuaternary && itemList.push("font-family:".concat(stringResult(selectedValueQuaternary)));
  computedValue.fs && itemList.push("font-size:".concat(Number(computedValue.fs), "pt"));
  computedValue.bl === 1 && itemList.push("font-weight:700");
  computedValue.it === 1 && itemList.push("font-style:italic");
  computedValueSecondary && itemList.push("color:".concat(stringResult(computedValueSecondary)));
  computedValueTertiary && itemList.push("background-color:".concat(stringResult(computedValueTertiary)));
  memberValue && itemList.push("text-align:".concat(memberValue));
  memberValueSecondary && itemList.push("vertical-align:".concat(memberValueSecondary));
  computedValue.tb === 3 && itemList.push("white-space:normal;word-break:break-word");
  computedValue.ul && computedValue.ul.s === 1 && itemList.push("text-decoration:underline");
  computedValue.st && computedValue.st.s === 1 && itemList.push("text-decoration:line-through");
  var tRecord: Record<string, DynamicValue> = {
    t: "top",
    r: "right",
    b: "bottom",
    l: "left"
  };
  return Object.keys(tRecord).forEach(function (this: DynamicValue, entryItemQuinary?: DynamicValue) {
    var selectedValueQuinary = computedValue.bd && computedValue.bd[entryItemQuinary];
    if (selectedValueQuinary && selectedValueQuinary.s) {
      var selectedValueSenary = formattedText(selectedValueQuinary.cl) || "#d9dfe8";
      itemList.push("border-".concat(tRecord[entryItemQuinary], ":1px solid ").concat(stringResult(selectedValueSenary)));
    }
  }), itemList.join(";");
}
function functionResult(this: DynamicValue, fieldValue?: DynamicValue, entryValue?: DynamicValue) {
  return function (this: DynamicValue, stylesValue?: DynamicValue, itemIndexSecondary?: DynamicValue) {
    if (!itemIndexSecondary) return {};
    if ("object" === typeOfValue(itemIndexSecondary)) return itemIndexSecondary;
    var selectedValueTertiary = stylesValue.styles || {};
    return Array.isArray(selectedValueTertiary) ? selectedValueTertiary[Number(itemIndexSecondary)] || {} : selectedValueTertiary[itemIndexSecondary] || selectedValueTertiary[String(itemIndexSecondary)] || selectedValueTertiary[Number(itemIndexSecondary)] || {};
  }(fieldValue, entryValue);
}
function formattedText(this: DynamicValue, rgbValue?: DynamicValue) {
  var selectedValue = rgbValue && "object" === typeOfValue(rgbValue) ? rgbValue.rgb : rgbValue;
  return "string" == typeof selectedValue ? selectedValue : "";
}
function stringResult(this: DynamicValue, itemValue?: DynamicValue) {
  return String(null == itemValue ? "" : itemValue).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&" + "quot;").replace(/'/g, "&#39;");
}
function keysResult(this: DynamicValue, columnDataValue?: DynamicValue) {
  var selectedValueSecondary = columnDataValue && columnDataValue.columnData ? columnDataValue.columnData : {},
    localValue = -1;
  return Object.keys(columnDataValue && columnDataValue.cellData ? columnDataValue.cellData : {}).forEach(function (this: DynamicValue, entryItem?: DynamicValue) {
    Object.keys(columnDataValue.cellData[entryItem] || {}).forEach(function (this: DynamicValue, entryItemSecondary?: DynamicValue) {
      localValue = Math.max(localValue, Number(entryItemSecondary));
    });
  }), Object.keys(selectedValueSecondary).forEach(function (this: DynamicValue, entryItemTertiary?: DynamicValue) {
    localValue = Math.max(localValue, Number(entryItemTertiary));
  }), (Array.isArray(columnDataValue && columnDataValue.mergeData) ? columnDataValue.mergeData : []).forEach(function (this: DynamicValue, entryItemQuaternary?: DynamicValue) {
    localValue = Math.max(localValue, Number(entryItemQuaternary.endColumn));
  }), localValue < 0 ? [] : Array.from({
    length: localValue + 1
  }, function (this: DynamicValue, currentFieldValue, itemIndex?: DynamicValue) {
    return Math.max(Number((selectedValueSecondary[itemIndex] || selectedValueSecondary[String(itemIndex)] || {}).w || columnDataValue && columnDataValue.defaultColumnWidth || 120), 48);
  });
}
export function handleExportMenu(this: DynamicValue, recordData?: DynamicValue) {
  "pdf" === recordData.key ? this.printReport() : this.exportReport(recordData.key);
}
export function downloadText(this: DynamicValue, fieldValueOctonary?: DynamicValue, fieldValueNonary?: DynamicValue, fieldValueDenary?: DynamicValue) {
  var blobInstance = new Blob([fieldValueOctonary], {
      type: fieldValueDenary
    }),
    createObjectURLValue = window.URL.createObjectURL(blobInstance),
    createElementValue = document.createElement("a");
  createElementValue.href = createObjectURLValue;
  createElementValue.download = "".concat((this.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".").concat(fieldValueNonary);
  document.body.appendChild(createElementValue);
  createElementValue.click();
  document.body.removeChild(createElementValue);
  window.setTimeout(function (this: DynamicValue) {
    return window.URL.revokeObjectURL(createObjectURLValue);
  }, 0);
}
export function exportMatrixForText(this: DynamicValue) {
  return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.tableRows) : this.exportMatrix;
}
export function exportReport(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var currentFieldValueHandled = arguments,
    componentInstanceBackup = this;
  return runTask(getTaskRuntime().mark(function resolveValueDenary(this: DynamicValue) {
    var currentFieldValueIncoming: DynamicValue, currentFieldValueIndexed: DynamicValue, currentFieldValueJoined: DynamicValue, currentFieldValueKeyed: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorOctonary?: DynamicValue) {
      for (;;) switch (loopCursorOctonary.prev = loopCursorOctonary.next) {
        case 0:
          if (currentFieldValueIncoming = currentFieldValueHandled.length > 0 && void 0 !== currentFieldValueHandled[0] ? currentFieldValueHandled[0] : "xlsx", componentInstanceBackup.exporting = true, loopCursorOctonary.prev = 2, currentFieldValueIndexed = componentInstanceBackup.exportMatrixForText(), "json" !== currentFieldValueIncoming) {
            loopCursorOctonary.next = 8;
            break;
          }
          return componentInstanceBackup.downloadText(JSON.stringify(currentFieldValueIndexed, null, 2), "json", "application/json;charset=utf-8"), __message.success(componentInstanceBackup.$t("customReport.previewJsonExportSuccess")), loopCursorOctonary.abrupt("return");
        case 8:
          if ("csv" !== currentFieldValueIncoming) {
            loopCursorOctonary.next = 13;
            break;
          }
          return currentFieldValueJoined = currentFieldValueIndexed.map(function (this: DynamicValue, entryItemFallback?: DynamicValue) {
            return (Array.isArray(entryItemFallback) ? entryItemFallback : [entryItemFallback]).map(function (this: DynamicValue, entryItemFiltered?: DynamicValue) {
              var selectedValueDetailed = null == entryItemFiltered ? "" : String(entryItemFiltered);
              return "\"".concat(selectedValueDetailed.replace(/"/g, "\"\""), "\"");
            }).join(",");
          }).join("\n"), componentInstanceBackup.downloadText("﻿".concat(currentFieldValueJoined), "csv", "text/csv;charset=utf-8"), __message.success(componentInstanceBackup.$t("customReport.previewCsvExportSuccess")), loopCursorOctonary.abrupt("return");
        case 13:
          return loopCursorOctonary.next = 15, Promise.resolve(reportExcelExporter);
        case 15:
          if (currentFieldValueKeyed = loopCursorOctonary.sent, !componentInstanceBackup.isUniverSchema) {
            loopCursorOctonary.next = 21;
            break;
          }
          return loopCursorOctonary.next = 19, currentFieldValueKeyed.exportReportWorkbook(componentInstanceBackup.report.name || "custom-report", componentInstanceBackup.runtimeSchema(), componentInstanceBackup.tableRows);
        case 19:
          loopCursorOctonary.next = 23;
          break;
        case 21:
          return loopCursorOctonary.next = 23, currentFieldValueKeyed.exportReportTable(componentInstanceBackup.report.name || "custom-report", componentInstanceBackup.exportMatrix);
        case 23:
          __message.success(componentInstanceBackup.$t("customReport.previewExportSuccess"));
          loopCursorOctonary.next = 29;
          break;
        case 26:
          loopCursorOctonary.prev = 26;
          loopCursorOctonary.t0 = loopCursorOctonary.catch(2);
          __message.error(componentInstanceBackup.$t("customReport.previewExportFailed"));
        case 29:
          return loopCursorOctonary.prev = 29, componentInstanceBackup.exporting = false, loopCursorOctonary.finish(29);
        case 32:
        case "end":
          return loopCursorOctonary.stop();
      }
    }, resolveValueDenary, null, [[2, 26, 29, 32]]);
  }))();
}
export function printReport(this: DynamicValue, _extraArg1?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
  var cachedComponentState = this,
    querySelectorValue = this.$el.querySelector(".preview-page"),
    openValue: DynamicValue = window.open("", "_blank");
  if (openValue) {
    openValue.opener = null;
    var documentValue = openValue.document;
    documentValue.open();
    documentValue.write("<!doctype html><html><head><meta charset=\"utf-8\"><title></title></head><body></body></html>");
    documentValue.close();
    document.querySelectorAll("link[rel=\"stylesheet\"], style").forEach(function (this: DynamicValue, entryItemGrouped?: DynamicValue) {
      documentValue.head.appendChild(entryItemGrouped.cloneNode(true));
    });
    var createElementValueSecondary = documentValue.createElement("style"),
      selectedValueEffective = new Set(["A2", "A3", "A4", "A5", "A6", "Letter"]).has(this.schema.print && this.schema.print.paperSize) ? this.schema.print.paperSize : "A4",
      selectedValueExpanded = this.schema.print && "portrait" === this.schema.print.orientation ? "portrait" : "landscape",
      computedValueSenary = function (this: DynamicValue, fieldValueAuxiliary?: DynamicValue, itemIndexQuaternary?: DynamicValue) {
        var selectedValueKeyed = "portrait" === itemIndexQuaternary ? a2Record[fieldValueAuxiliary] || 210 : a2RecordSecondary[fieldValueAuxiliary] || 297;
        return Math.max(96 * (selectedValueKeyed - 20) / 25.4, 1);
      }(selectedValueEffective, selectedValueExpanded);
    createElementValueSecondary.textContent = "\n        @page { size: ".concat(selectedValueEffective, " ").concat(selectedValueExpanded, "; margin: 0 !important; }\n        html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }\n        .preview-page { min-height: 0 !important; padding: 10mm !important; overflow: visible !important; }\n        .univer-preview, .univer-preview-container { height: auto !important; min-height: 0 !important; overflow: visible !important; }\n        html, body, .print-workbook-table, .print-workbook-table td {\n          -webkit-print-color-adjust: exact !important;\n          print-color-adjust: exact !important;\n        }\n        .print-workbook-table { width: 100%; min-width: 100%; border-collapse: collapse; table-layout: fixed; }\n        .print-workbook-table td { min-height: 28px; padding: 6px 8px; border: 1px solid #d9dfe8; white-space: nowrap; overflow: hidden; }\n        .print-sheet { position: relative; padding: 10mm; overflow: hidden; break-after: page; page-break-after: always; min-height: 100%;}\n        .print-sheet:last-child { break-after: auto; page-break-after: auto; }\n        .print-sheet-inner { position: relative; }\n        .print-chart { margin: 16px 0; break-inside: avoid; page-break-inside: avoid; text-align: center; }\n        .print-chart img { display: block; width: 100%; height: 100%; object-fit: contain; }\n        .print-page-header, .print-page-footer { color: #52606d; font-size: 10pt; text-align: center; padding-left: 10mm; padding-right: 10mm; }\n.print-page-header { padding-top: 6mm; margin-bottom: 6mm; }\n.print-page-footer { margin-top: 6mm; padding-bottom: 6mm; }\n        .print-empty { padding: 24px; color: #8c8c8c; text-align: center; }\n      ");
    documentValue.head.appendChild(createElementValueSecondary);
    var createElementValueTertiary = documentValue.createElement("div");
    if (this.isUniverSchema) {
      var runtimeSchemaValue = this.runtimeSchema(),
        buildSheetRenderStateValue = spreadsheetFormulaEngine.buildSheetRenderState(runtimeSchemaValue, this.tableRows),
        selectedValueExtended = buildSheetRenderStateValue && Array.isArray(buildSheetRenderStateValue.sheetOrder) && buildSheetRenderStateValue.sheetOrder.length ? buildSheetRenderStateValue.sheetOrder : buildSheetRenderStateValue && buildSheetRenderStateValue.sheets ? Object.keys(buildSheetRenderStateValue.sheets) : [],
        selectedValueFallback = Number(runtimeSchemaValue.bindings && runtimeSchemaValue.bindings.detailRow) || 2,
        selectedValueFiltered = !runtimeSchemaValue.print || false !== runtimeSchemaValue.print.repeatHeader,
        selectedValueGrouped = Number(runtimeSchemaValue.print && runtimeSchemaValue.print.rowsPerPage) || 0;
      createElementValueTertiary.innerHTML = selectedValueExtended.length ? selectedValueExtended.map(function (this: DynamicValue, entryItemHandled?: DynamicValue, _extraArg2?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
        var item30Value = buildSheetRenderStateValue.sheets[entryItemHandled];
        if (!item30Value) return "";
        var computedValueOctonary = function (this: DynamicValue, fieldValueAlternate?: DynamicValue) {
            return keysResult(fieldValueAlternate).reduce(function (this: DynamicValue, accumulatorSecondary?: DynamicValue, currentItemSecondary?: DynamicValue) {
              return accumulatorSecondary + currentItemSecondary;
            }, 0);
          }(item30Value),
          selectedValueLinked = computedValueOctonary > 0 ? computedValueSenary / computedValueOctonary : 1;
        return "<section class=\"print-sheet\" data-sheet-id=\"".concat(stringResult(entryItemHandled), "\" data-scale=\"").concat(selectedValueLinked, "\"><div class=\"print-sheet-inner\" style=\"width:").concat(computedValueOctonary, "px\">").concat(function (this: DynamicValue, fieldValueBackup?: DynamicValue, itemIndexQuinary?: DynamicValue, _extraArg3?: DynamicValue, _extraArg4?: DynamicValue, _extraArg5?: DynamicValue, _extraArg6?: DynamicValue, _extraArg7?: DynamicValue, _extraArg8?: DynamicValue) {
          var selectedValueLocal = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
            selectedValueMapped = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
            selectedValueMerged = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
            selectedValueNested = arguments.length > 5 ? arguments[5] : void 0,
            selectedValueNormalized = itemIndexQuinary.cellData || {},
            selectedValueOrdered = itemIndexQuinary.rowData || {},
            selectedValueOutgoing = itemIndexQuinary.columnData || {},
            selectedValuePending = itemIndexQuinary.mergeData || [],
            resultRecordSecondary: Record<string, DynamicValue> = {},
            currentFieldValueLinked = -1,
            currentFieldValueLocal = -1;
          if (Object.keys(selectedValueNormalized).forEach(function (this: DynamicValue, entryItemIncoming?: DynamicValue) {
            var numericValueAlternate = Number(entryItemIncoming);
            currentFieldValueLinked = Math.max(currentFieldValueLinked, numericValueAlternate);
            Object.keys(selectedValueNormalized[entryItemIncoming] || {}).forEach(function (this: DynamicValue, entryItemIndexed?: DynamicValue) {
              currentFieldValueLocal = Math.max(currentFieldValueLocal, Number(entryItemIndexed));
            });
          }), Object.keys(selectedValueOrdered).forEach(function (this: DynamicValue, entryItemJoined?: DynamicValue) {
            currentFieldValueLinked = Math.max(currentFieldValueLinked, Number(entryItemJoined));
          }), Object.keys(selectedValueOutgoing).forEach(function (this: DynamicValue, entryItemKeyed?: DynamicValue) {
            currentFieldValueLocal = Math.max(currentFieldValueLocal, Number(entryItemKeyed));
          }), selectedValuePending.forEach(function (this: DynamicValue, entryItemLinked?: DynamicValue) {
            var numericValueBackup = Number(entryItemLinked.startRow),
              numericValueCached = Number(entryItemLinked.startColumn),
              numericValueCandidate = Number(entryItemLinked.endRow),
              numericValueCaptured = Number(entryItemLinked.endColumn);
            if (Number.isFinite(numericValueBackup) && Number.isFinite(numericValueCached)) {
              currentFieldValueLinked = Math.max(currentFieldValueLinked, numericValueCandidate);
              currentFieldValueLocal = Math.max(currentFieldValueLocal, numericValueCaptured);
              resultRecordSecondary["".concat(numericValueBackup, ":").concat(numericValueCached)] = {
                rowspan: Math.max(numericValueCandidate - numericValueBackup + 1, 1),
                colspan: Math.max(numericValueCaptured - numericValueCached + 1, 1)
              };
              for (var currentFieldValueMapped = numericValueBackup; currentFieldValueMapped <= numericValueCandidate; currentFieldValueMapped += 1) for (var currentFieldValueMerged = numericValueCached; currentFieldValueMerged <= numericValueCaptured; currentFieldValueMerged += 1) currentFieldValueMapped === numericValueBackup && currentFieldValueMerged === numericValueCached || (resultRecordSecondary["".concat(currentFieldValueMapped, ":").concat(currentFieldValueMerged)] = null);
            }
          }), currentFieldValueLinked < 0 || currentFieldValueLocal < 0) return "<div class=\"print-empty\">".concat(selectedValueNested("customReport.previewTemplateEmpty"), "</div>");
          var computedValueNonary = keysResult(itemIndexQuinary);
          if (!computedValueNonary.length) return "<div class=\"print-empty\">".concat(selectedValueNested("customReport.previewTemplateEmpty"), "</div>");
          for (var joinedText = computedValueNonary.map(function (this: DynamicValue, entryItemLocal?: DynamicValue) {
              return "<col style=\"width:".concat(entryItemLocal, "px\">");
            }).join(""), itemListTertiary: DynamicValue[] = [], itemListQuaternary: DynamicValue[] = [], numericValueNonary = 0; numericValueNonary <= currentFieldValueLinked; numericValueNonary += 1) {
            var selectedValuePreferred = selectedValueOrdered[numericValueNonary] || selectedValueOrdered[String(numericValueNonary)] || {};
            if (Number(selectedValuePreferred.hd) !== 1) {
              for (var selectedValuePrepared = selectedValueNormalized[numericValueNonary] || {}, numericValueDenary = Number(selectedValuePreferred.h || itemIndexQuinary.defaultRowHeight || 28), itemListQuinary: DynamicValue[] = [], numericValueAuxiliary = 0; numericValueAuxiliary <= currentFieldValueLocal; numericValueAuxiliary += 1) {
                var memberValueTertiary = resultRecordSecondary["".concat(numericValueNonary, ":").concat(numericValueAuxiliary)];
                if (null !== memberValueTertiary) {
                  var selectedValuePrimary = selectedValuePrepared[numericValueAuxiliary] || selectedValuePrepared[String(numericValueAuxiliary)] || {},
                    selectedValueQueued = selectedValueOutgoing[numericValueAuxiliary] || selectedValueOutgoing[String(numericValueAuxiliary)] || {},
                    computedValueDenary = keysResultSecondary(fieldValueBackup, selectedValuePrimary.s, selectedValuePreferred.s, selectedValueQueued.s),
                    selectedValueReceived = memberValueTertiary || {
                      colspan: 1,
                      rowspan: 1
                    },
                    joinedTextSecondary = ["style=\"".concat(computedValueDenary, "\""), selectedValueReceived.colspan > 1 ? "colspan=\"".concat(selectedValueReceived.colspan, "\"") : "", selectedValueReceived.rowspan > 1 ? "rowspan=\"".concat(selectedValueReceived.rowspan, "\"") : ""].filter(Boolean).join(" ");
                  itemListQuinary.push("<td ".concat(joinedTextSecondary, ">").concat(stringResult(resolveValue(selectedValuePrimary)), "</td>"));
                }
              }
              var computedValueAuxiliary = numericValueNonary - selectedValueLocal,
                selectedValueResolved = numericValueNonary >= selectedValueLocal && selectedValueMerged > 0 && computedValueAuxiliary > 0 && computedValueAuxiliary % selectedValueMerged == 0 ? ";break-before:page;page-break-before:always" : "",
                derivedListSecondary = "<tr style=\"height:".concat(numericValueDenary, "px").concat(selectedValueResolved, "\">").concat(itemListQuinary.join(""), "</tr>");
              selectedValueMapped && numericValueNonary < selectedValueLocal ? itemListTertiary.push(derivedListSecondary) : itemListQuaternary.push(derivedListSecondary);
            }
          }
          return "<table class=\"print-workbook-table\"><colgroup>".concat(joinedText, "</colgroup>").concat(itemListTertiary.length ? "<thead>".concat(itemListTertiary.join(""), "</thead>") : "", "<tbody>").concat(itemListQuaternary.join(""), "</tbody></table>");
        }(buildSheetRenderStateValue, item30Value, selectedValueFallback, selectedValueFiltered, selectedValueGrouped, cachedComponentState.$t), "</div></section>");
      }).join("") : "<div class=\"print-empty\">".concat(this.$t("customReport.previewTemplateEmpty"), "</div>");
      var selectedValueHandled = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getChartImages ? this.univerPreviewEditor.getChartImages() : [],
        handleActionTertiary = function (this: DynamicValue, fieldValueCached?: DynamicValue) {
          var selectedValueSelected = fieldValueCached || selectedValueExtended[0];
          return selectedValueSelected ? createElementValueTertiary.querySelector(".print-sheet[data-sheet-id=\"".concat(stringResult(selectedValueSelected), "\"] .print-sheet-inner")) : null;
        };
      selectedValueHandled.forEach(function (this: DynamicValue, entryItemMapped?: DynamicValue) {
        if (entryItemMapped && entryItemMapped.dataUrl) {
          var createElementValueSenary = documentValue.createElement("div");
          createElementValueSenary.className = "print-chart";
          var selectedValueShared = entryItemMapped.sheetId ? buildSheetRenderStateValue.sheets[entryItemMapped.sheetId] : buildSheetRenderStateValue.sheets[selectedValueExtended[0]];
          createElementValueSenary.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValueShared || {}, entryItemMapped.chart && entryItemMapped.chart.anchor, selectedValueFallback, cachedComponentState.tableRows.length, 560, 300, runtimeSchemaValue.previewExpanded));
          var createElementValueSeptenary = documentValue.createElement("img");
          createElementValueSeptenary.src = entryItemMapped.dataUrl;
          createElementValueSeptenary.alt = entryItemMapped.chart && entryItemMapped.chart.title ? entryItemMapped.chart.title : "";
          createElementValueSenary.appendChild(createElementValueSeptenary);
          (handleActionTertiary(entryItemMapped.sheetId) || createElementValueTertiary).appendChild(createElementValueSenary);
        }
      });
      (this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getImages ? this.univerPreviewEditor.getImages() : []).forEach(function (this: DynamicValue, entryItemMerged?: DynamicValue) {
        if (entryItemMerged && entryItemMerged.dataUrl) {
          var createElementValueOctonary = documentValue.createElement("div");
          createElementValueOctonary.className = "print-chart";
          var selectedValueSource = entryItemMerged.sheetId || selectedValueExtended[0],
            selectedValue52Value = buildSheetRenderStateValue.sheets[selectedValueSource];
          createElementValueOctonary.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValue52Value || {}, entryItemMerged.anchor, selectedValueFallback, cachedComponentState.tableRows.length, 360, 240, runtimeSchemaValue.previewExpanded));
          var createElementValueNonary = documentValue.createElement("img");
          createElementValueNonary.src = entryItemMerged.dataUrl;
          createElementValueNonary.alt = entryItemMerged.name || cachedComponentState.$t("customReport.previewReportImage");
          createElementValueOctonary.appendChild(createElementValueNonary);
          (handleActionTertiary(selectedValueSource) || createElementValueTertiary).appendChild(createElementValueOctonary);
        }
      });
    } else createElementValueTertiary.appendChild(querySelectorValue.cloneNode(true));
    if (documentValue.body.appendChild(createElementValueTertiary), this.isUniverSchema) {
      var computedValueSeptenary = function (this: DynamicValue, fieldValueCandidate?: DynamicValue, itemIndexSenary?: DynamicValue) {
          var selectedValueStaged = "portrait" === itemIndexSenary ? a2RecordSecondary[fieldValueCandidate] || 297 : a2Record[fieldValueCandidate] || 210;
          return Math.max(96 * (selectedValueStaged - 20) / 25.4, 1);
        }(selectedValueEffective, selectedValueExpanded),
        secondaryUuidList: DynamicValue[] = [];
      Array.from(createElementValueTertiary.querySelectorAll(".print-sheet")).forEach(function (this: DynamicValue, entryItemNested?: DynamicValue) {
        var querySelectorValueSecondary = entryItemNested.querySelector(".print-sheet-inner");
        if (querySelectorValueSecondary) {
          var selectedValueTarget = Number(entryItemNested.dataset.scale) || 1,
            selectedValueTemporary = Number(querySelectorValueSecondary.offsetHeight) || 0;
          Array.from(querySelectorValueSecondary.children).forEach(function (this: DynamicValue, entryItemNormalized?: DynamicValue) {
            selectedValueTemporary = Math.max(selectedValueTemporary, (Number(entryItemNormalized.offsetTop) || 0) + (Number(entryItemNormalized.offsetHeight) || 0));
          });
          var computedValueAlternate = computedValueSeptenary / selectedValueTarget,
            maxValueOctonary = Math.max(Math.ceil(selectedValueTemporary / computedValueAlternate), 1);
          entryItemNested.innerHTML = "";
          for (var numericValueCombined = 0; numericValueCombined < maxValueOctonary; numericValueCombined += 1) {
            var createElementValueDenary = documentValue.createElement("section");
            createElementValueDenary.className = "print-sheet";
            createElementValueDenary.style.height = "".concat(computedValueSeptenary, "px");
            var cloneNodeValue = querySelectorValueSecondary.cloneNode(true);
            cloneNodeValue.style.transform = "scale(".concat(selectedValueTarget, ") translateY(-").concat(numericValueCombined * computedValueAlternate, "px)");
            createElementValueDenary.appendChild(cloneNodeValue);
            secondaryUuidList.push(createElementValueDenary);
          }
          entryItemNested.remove();
        }
      });
      secondaryUuidList.forEach(function (this: DynamicValue, entryItemOrdered?: DynamicValue) {
        return createElementValueTertiary.appendChild(entryItemOrdered);
      });
    }
    var selectedValueIncoming = this.schema.print && this.schema.print.headerText,
      selectedValueIndexed = this.schema.print && this.schema.print.footerText;
    if (selectedValueIncoming) {
      var createElementValueQuaternary = documentValue.createElement("div");
      createElementValueQuaternary.className = "print-page-header";
      createElementValueQuaternary.textContent = selectedValueIncoming;
      createElementValueTertiary.insertBefore(createElementValueQuaternary, createElementValueTertiary.firstChild);
    }
    if (selectedValueIndexed) {
      var createElementValueQuinary = documentValue.createElement("div");
      createElementValueQuinary.className = "print-page-footer";
      createElementValueQuinary.textContent = selectedValueIndexed;
      createElementValueTertiary.appendChild(createElementValueQuinary);
    }
    documentValue.body.appendChild(createElementValueTertiary);
    openValue.addEventListener("afterprint", function (this: DynamicValue) {
      openValue.closed || openValue.close();
    }, {
      once: true
    });
    var selectedValueJoined = documentValue.fonts && documentValue.fonts.ready ? documentValue.fonts.ready : Promise.resolve();
    Promise.all([selectedValueJoined].concat(toArray(Array.from(documentValue.images).map(function (this: DynamicValue, entryItemOutgoing?: DynamicValue) {
      return entryItemOutgoing.complete ? Promise.resolve() : new Promise(function (this: DynamicValue, fieldValueCaptured?: DynamicValue) {
        entryItemOutgoing.addEventListener("load", fieldValueCaptured, {
          once: true
        });
        entryItemOutgoing.addEventListener("error", fieldValueCaptured, {
          once: true
        });
      });
    })))).then(function (this: DynamicValue) {
      return window.setTimeout(function (this: DynamicValue) {
        openValue.closed || (openValue.focus(), openValue.print());
      }, 100);
    });
  } else __message.warning(this.$t("customReport.previewPrintBlocked"));
}