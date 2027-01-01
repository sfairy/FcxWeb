import type { DynamicValue } from "@/types/dynamic";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import { typeOfValue } from "@/utils/common/collection";
import * as bindingExpressionResolver from "@/utils/modules/BindingExpressionResolver";
import * as aiApi from "@/api/services/AiApi";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { nextTick as __nextTick } from "vue";
export function buildAiContext(this: DynamicValue) {
  var derivedList = (this.fields || []).map(function (this: DynamicValue, entryItemContextual?: DynamicValue) {
      return {
        name: entryItemContextual.name,
        label: entryItemContextual.label || entryItemContextual.name,
        type: entryItemContextual.type || ""
      };
    }),
    derivedListSecondary = (this.parameters || []).map(function (this: DynamicValue, entryItemCurrent?: DynamicValue) {
      return entryItemCurrent.name;
    }).filter(Boolean),
    itemListTertiary: DynamicValue[] = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(derivedList.length), "已有参数：".concat(derivedListSecondary.length ? derivedListSecondary.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
  return {
    reportName: this.report && this.report.name ? this.report.name : "",
    detailStartRow: this.detailRowNumber,
    fields: derivedList,
    currentSummary: itemListTertiary.join("；")
  };
}
export function generateAiReport(this: DynamicValue) {
  var componentInstanceNonary = this;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary(this: DynamicValue) {
    var currentFieldValueAuxiliary: DynamicValue, currentFieldValueAlternate: DynamicValue, currentFieldValueBackup: DynamicValue, currentFieldValueCached: DynamicValue, currentFieldValueCandidate: DynamicValue, currentFieldValueCaptured: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          if (currentFieldValueAuxiliary = (componentInstanceNonary.aiPrompt || "").trim(), componentInstanceNonary.aiError = "", componentInstanceNonary.aiApplied = "", currentFieldValueAuxiliary) {
            loopCursorSecondary.next = 6;
            break;
          }
          return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiEmptyPrompt"), loopCursorSecondary.abrupt("return");
        case 6:
          return componentInstanceNonary.aiLoading = true, componentInstanceNonary.aiPlan = null, currentFieldValueAlternate = componentInstanceNonary.aiPendingImages.map(function (this: DynamicValue, entryItemDerived?: DynamicValue) {
            return entryItemDerived.dataUrl;
          }), loopCursorSecondary.prev = 9, loopCursorSecondary.next = 12, aiApi.aiReportGenerate({
            prompt: currentFieldValueAuxiliary,
            context: componentInstanceNonary.buildAiContext(),
            images: currentFieldValueAlternate
          });
        case 12:
          if (currentFieldValueBackup = loopCursorSecondary.sent, !(currentFieldValueCached = currentFieldValueBackup && currentFieldValueBackup.data ? currentFieldValueBackup.data : currentFieldValueBackup) || void 0 === currentFieldValueCached.code || Number(currentFieldValueCached.code) === 0) {
            loopCursorSecondary.next = 17;
            break;
          }
          return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiFail") + (currentFieldValueCached.msg || ""), loopCursorSecondary.abrupt("return");
        case 17:
          if (currentFieldValueCandidate = currentFieldValueCached && "string" == typeof currentFieldValueCached.result ? currentFieldValueCached.result : JSON.stringify(currentFieldValueCached && currentFieldValueCached.result || {}), currentFieldValueCaptured = componentInstanceNonary.parseAiPlan(currentFieldValueCandidate)) {
            loopCursorSecondary.next = 22;
            break;
          }
          return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiParseFail"), loopCursorSecondary.abrupt("return");
        case 22:
          componentInstanceNonary.aiPlan = currentFieldValueCaptured;
          componentInstanceNonary.aiPendingImages = [];
          loopCursorSecondary.next = 29;
          break;
        case 26:
          loopCursorSecondary.prev = 26;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(9);
          componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiFail") + (loopCursorSecondary.t0 && loopCursorSecondary.t0.message ? loopCursorSecondary.t0.message : loopCursorSecondary.t0);
        case 29:
          return loopCursorSecondary.prev = 29, componentInstanceNonary.aiLoading = false, loopCursorSecondary.finish(29);
        case 32:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[9, 26, 29, 32]]);
  }))();
}
export function parseAiPlan(this: DynamicValue, rowValue?: DynamicValue) {
  if (!rowValue) return null;
  var normalizedTextQuaternary = String(rowValue).trim(),
    matchValue = normalizedTextQuaternary.match(/```(?:json)?\s*([\s\S]*?)```/i);
  matchValue && (normalizedTextQuaternary = matchValue[1].trim());
  var indexOfValue = normalizedTextQuaternary.indexOf("{"),
    lastIndexOfValue = normalizedTextQuaternary.lastIndexOf("}");
  if (-1 === indexOfValue || lastIndexOfValue <= indexOfValue) return null;
  try {
    var parsedDataSecondary = JSON.parse(normalizedTextQuaternary.substring(indexOfValue, lastIndexOfValue + 1));
    return parsedDataSecondary && "object" === typeOfValue(parsedDataSecondary) ? parsedDataSecondary : null;
  } catch (currentFieldValueCombined: DynamicValue) {
    return null;
  }
}
export function applyAiReport(this: DynamicValue) {
  var componentInstanceDenary = this;
  return runTask(getTaskRuntime().mark(function resolveValueQuaternary(this: DynamicValue) {
    var currentFieldValueCompact: DynamicValue, currentFieldValueComputed: DynamicValue, currentFieldValueContextual: DynamicValue, currentFieldValueCurrent: DynamicValue, currentFieldValueDerived: DynamicValue, currentFieldValueDetailed: DynamicValue, currentFieldValueEffective: DynamicValue, currentFieldValueExpanded: DynamicValue, currentFieldValueExtended: DynamicValue, currentFieldValueFallback: DynamicValue, currentFieldValueFiltered: DynamicValue, currentFieldValueGrouped: DynamicValue, currentFieldValueHandled: DynamicValue, currentFieldValueIncoming: DynamicValue, currentFieldValueIndexed: DynamicValue, currentFieldValueJoined: DynamicValue, currentFieldValueKeyed: DynamicValue, currentFieldValueLinked: DynamicValue, currentFieldValueLocal: DynamicValue, currentFieldValueMapped: DynamicValue, currentFieldValueMerged: DynamicValue, currentFieldValueNested: DynamicValue, currentFieldValueNormalized: DynamicValue, currentFieldValueOrdered: DynamicValue, currentFieldValueOutgoing: DynamicValue, currentFieldValuePending: DynamicValue, currentFieldValuePreferred: DynamicValue, currentFieldValuePrepared: DynamicValue, currentFieldValuePrimary: DynamicValue, currentFieldValueQueued: DynamicValue, currentFieldValueReceived: DynamicValue, currentFieldValueResolved: DynamicValue, currentFieldValueSelected: DynamicValue, currentFieldValueShared: DynamicValue, currentFieldValueSource: DynamicValue;
    return getTaskRuntime().wrap(function (this: DynamicValue, loopCursorTertiary?: DynamicValue) {
      for (;;) switch (loopCursorTertiary.prev = loopCursorTertiary.next) {
        case 0:
          if (currentFieldValueCompact = componentInstanceDenary.aiPlan) {
            loopCursorTertiary.next = 3;
            break;
          }
          return loopCursorTertiary.abrupt("return");
        case 3:
          if (currentFieldValueCompact.layout || !Array.isArray(currentFieldValueCompact.cells)) {
            loopCursorTertiary.next = 8;
            break;
          }
          if (!currentFieldValueCompact.cells.some(function (this: DynamicValue, entryItemDetailed?: DynamicValue) {
            if (!entryItemDetailed || "string" != typeof entryItemDetailed.value) return false;
            var numericValueTertiary = Number((String(entryItemDetailed.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
            return numericValueTertiary > 0 && numericValueTertiary <= 2 && /^\{\{[\s\S]+\}\}$/.test(entryItemDetailed.value.trim());
          })) {
            loopCursorTertiary.next = 8;
            break;
          }
          return componentInstanceDenary.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", loopCursorTertiary.abrupt("return");
        case 8:
          if ("matrix" === currentFieldValueCompact.layout && Array.isArray(componentInstanceDenary.previewRows) && componentInstanceDenary.previewRows.length && (currentFieldValueComputed = Array.isArray(componentInstanceDenary.fields) ? componentInstanceDenary.fields : [], currentFieldValueContextual = (currentFieldValueComputed.find(function (this: DynamicValue, entryItemEffective?: DynamicValue) {
            return /time|date/i.test(String(entryItemEffective.type || "")) || /time/i.test(String(entryItemEffective.name || ""));
          }) || {}).name || "recordTime", currentFieldValueCurrent = currentFieldValueCompact.bucketPattern || {}, (currentFieldValueDerived = bindingExpressionResolver.buildBindingHourBuckets(componentInstanceDenary.previewRows, {
            hourField: currentFieldValueContextual,
            keyPrefix: currentFieldValueCurrent.keyPrefix || "h",
            labelPrefix: currentFieldValueCurrent.labelPrefix || "",
            labelSuffix: void 0 === currentFieldValueCurrent.labelSuffix ? "h" : currentFieldValueCurrent.labelSuffix,
            width: currentFieldValueCurrent.width
          })) && (currentFieldValueDetailed = Number(currentFieldValueCurrent.from), currentFieldValueEffective = Number(currentFieldValueCurrent.to), currentFieldValueExpanded = Number.isFinite(currentFieldValueDetailed) && Number.isFinite(currentFieldValueEffective), currentFieldValueExtended = currentFieldValueDerived.from, currentFieldValueFallback = currentFieldValueDerived.to, currentFieldValueExpanded && (currentFieldValueExtended = Math.min(currentFieldValueDetailed, currentFieldValueExtended), currentFieldValueFallback = Math.max(currentFieldValueEffective, currentFieldValueFallback)), currentFieldValueCompact.bucketPattern = {
            from: currentFieldValueExtended,
            to: currentFieldValueFallback,
            keyPrefix: currentFieldValueCurrent.keyPrefix || "h",
            labelPrefix: currentFieldValueCurrent.labelPrefix || "",
            labelSuffix: void 0 === currentFieldValueCurrent.labelSuffix ? "h" : currentFieldValueCurrent.labelSuffix,
            width: currentFieldValueCurrent.width
          }, delete currentFieldValueCompact.buckets)), !Array.isArray(componentInstanceDenary.fields) || !componentInstanceDenary.fields.length) {
            loopCursorTertiary.next = 20;
            break;
          }
          if (currentFieldValueFiltered = new Set(componentInstanceDenary.fields.map(function (this: DynamicValue, entryItemExpanded?: DynamicValue) {
            return entryItemExpanded.name;
          })), currentFieldValueGrouped = [], !Array.isArray(currentFieldValueCompact.columns)) {
            loopCursorTertiary.next = 17;
            break;
          }
          if (currentFieldValueCompact.columns = currentFieldValueCompact.columns.filter(function (this: DynamicValue, entryItemExtended?: DynamicValue) {
            return !(entryItemExtended && entryItemExtended.key && !currentFieldValueFiltered.has(String(entryItemExtended.key))) || (currentFieldValueGrouped.push(String(entryItemExtended.key)), false);
          }), currentFieldValueCompact.columns.length) {
            loopCursorTertiary.next = 17;
            break;
          }
          return componentInstanceDenary.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(currentFieldValueGrouped)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), loopCursorTertiary.abrupt("return");
        case 17:
          Array.isArray(currentFieldValueCompact.rowFields) && (currentFieldValueCompact.rowFields = currentFieldValueCompact.rowFields.filter(function (this: DynamicValue, entryItemFallback?: DynamicValue) {
            return !(entryItemFallback && entryItemFallback.key && !currentFieldValueFiltered.has(String(entryItemFallback.key))) || (currentFieldValueGrouped.push(String(entryItemFallback.key)), false);
          }));
          Array.isArray(currentFieldValueCompact.cards) && (currentFieldValueCompact.cards = currentFieldValueCompact.cards.filter(function (this: DynamicValue, entryItemFiltered?: DynamicValue) {
            return !(entryItemFiltered && entryItemFiltered.key && !currentFieldValueFiltered.has(String(entryItemFiltered.key)) && !entryItemFiltered.formula) || (currentFieldValueGrouped.push(String(entryItemFiltered.key)), false);
          }));
          currentFieldValueGrouped.length && (currentFieldValueHandled = Array.from(new Set(currentFieldValueGrouped)), componentInstanceDenary.aiError = "已剔除不存在的字段：".concat(currentFieldValueHandled.join("、"), "（这些列不会出现在报表中）"));
        case 20:
          if (!componentInstanceDenary.editor || "number" == typeof componentInstanceDenary.editor.layoutVersion || "function" != typeof componentInstanceDenary.mountEditor) {
            loopCursorTertiary.next = 33;
            break;
          }
          try {
            "function" == typeof componentInstanceDenary.editor.destroy && componentInstanceDenary.editor.destroy();
          } catch (currentFieldValueStaged: DynamicValue) {}
          return componentInstanceDenary.editor = null, componentInstanceDenary.editorReady = false, (currentFieldValueIncoming = componentInstanceDenary.$refs && componentInstanceDenary.$refs.univerContainer) && (currentFieldValueIncoming.innerHTML = ""), loopCursorTertiary.prev = 26, loopCursorTertiary.next = 29, componentInstanceDenary.mountEditor();
        case 29:
          loopCursorTertiary.next = 33;
          break;
        case 31:
          loopCursorTertiary.prev = 31;
          loopCursorTertiary.t0 = loopCursorTertiary.catch(26);
        case 33:
          if (componentInstanceDenary.editor && "function" == typeof componentInstanceDenary.editor.applyAICells) {
            loopCursorTertiary.next = 36;
            break;
          }
          return componentInstanceDenary.aiError = componentInstanceDenary.$t("customReport.designerAiNoEditor"), loopCursorTertiary.abrupt("return");
        case 36:
          if (currentFieldValueIndexed = 0, loopCursorTertiary.prev = 37, !currentFieldValueCompact.layout) {
            loopCursorTertiary.next = 47;
            break;
          }
          if ("function" == typeof componentInstanceDenary.editor.applyLayout) {
            loopCursorTertiary.next = 42;
            break;
          }
          return componentInstanceDenary.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", loopCursorTertiary.abrupt("return");
        case 42:
          currentFieldValueJoined = componentInstanceDenary.editor.applyLayout(currentFieldValueCompact);
          (currentFieldValueIndexed = currentFieldValueJoined && currentFieldValueJoined.cells ? currentFieldValueJoined.cells : 0) ? currentFieldValueJoined && currentFieldValueJoined.error : (currentFieldValueKeyed = currentFieldValueJoined && currentFieldValueJoined.error ? "（".concat(currentFieldValueJoined.error, "）") : "", componentInstanceDenary.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + currentFieldValueKeyed);
          loopCursorTertiary.next = 48;
          break;
        case 47:
          "function" == typeof componentInstanceDenary.editor.applyAICells && (currentFieldValueLinked = componentInstanceDenary.editor.applyAICells(currentFieldValueCompact), currentFieldValueIndexed = currentFieldValueLinked && currentFieldValueLinked.cells ? currentFieldValueLinked.cells : 0);
        case 48:
          loopCursorTertiary.next = 55;
          break;
        case 50:
          loopCursorTertiary.prev = 50;
          loopCursorTertiary.t1 = loopCursorTertiary.catch(37);
          currentFieldValueLocal = loopCursorTertiary.t1 && loopCursorTertiary.t1.message ? loopCursorTertiary.t1.message : String(loopCursorTertiary.t1);
          componentInstanceDenary.aiError = "AI 结构已生成，但写入表格时出错：".concat(currentFieldValueLocal, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。");
          currentFieldValueIndexed = 0;
        case 55:
          currentFieldValueCompact.reportName && !String(componentInstanceDenary.report.name || "").trim() && (componentInstanceDenary.report.name = currentFieldValueCompact.reportName);
          currentFieldValueCompact.description && !String(componentInstanceDenary.report.description || "").trim() && (componentInstanceDenary.report.description = currentFieldValueCompact.description);
          currentFieldValueMapped = 0;
          Array.isArray(currentFieldValueCompact.parameters) && currentFieldValueCompact.parameters.forEach(function (this: DynamicValue, entryItemGrouped?: DynamicValue) {
            if (entryItemGrouped && entryItemGrouped.name) {
              var normalizedTextQuinary = String(entryItemGrouped.name).trim();
              /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedTextQuinary) && ((componentInstanceDenary.parameters || []).some(function (this: DynamicValue, entryItemHandled?: DynamicValue) {
                return entryItemHandled.name === normalizedTextQuinary;
              }) || (componentInstanceDenary.parameters.push({
                name: normalizedTextQuinary,
                label: entryItemGrouped.label || normalizedTextQuinary,
                type: entryItemGrouped.type || "text",
                required: true === entryItemGrouped.required,
                defaultValue: void 0 !== entryItemGrouped.defaultValue && null !== entryItemGrouped.defaultValue ? String(entryItemGrouped.defaultValue) : "",
                optionsText: Array.isArray(entryItemGrouped.options) ? entryItemGrouped.options.join("\n") : "",
                _key: "parameter-ai-".concat(Date.now(), "-").concat(currentFieldValueMapped)
              }), currentFieldValueMapped++));
            }
          });
          currentFieldValueMerged = 0;
          Array.isArray(currentFieldValueCompact.conditionalRules) && currentFieldValueCompact.conditionalRules.forEach(function (this: DynamicValue, entryItemIncoming?: DynamicValue) {
            if (entryItemIncoming && entryItemIncoming.field) {
              var selectedValueSenary = entryItemIncoming.style && "object" === typeOfValue(entryItemIncoming.style) ? entryItemIncoming.style : {};
              componentInstanceDenary.conditionRules.push({
                field: String(entryItemIncoming.field),
                operator: entryItemIncoming.operator || "eq",
                value: void 0 === entryItemIncoming.value || null === entryItemIncoming.value ? "" : String(entryItemIncoming.value),
                style: {
                  color: selectedValueSenary.color || "#cf1322",
                  background: selectedValueSenary.background || "#fff1f0",
                  bold: Boolean(selectedValueSenary.bold),
                  italic: Boolean(selectedValueSenary.italic)
                },
                hideRow: Boolean(entryItemIncoming.hideRow),
                stopIfTrue: Boolean(entryItemIncoming.stopIfTrue),
                _key: "condition-ai-".concat(Date.now(), "-").concat(currentFieldValueMerged)
              });
              currentFieldValueMerged++;
            }
          });
          currentFieldValueNested = 0;
          Array.isArray(currentFieldValueCompact.charts) && "function" == typeof componentInstanceDenary.editor.insertChart && (currentFieldValueCompact.charts.forEach(function (this: DynamicValue, entryItemIndexed?: DynamicValue) {
            if (entryItemIndexed && "object" === typeOfValue(entryItemIndexed)) try {
              componentInstanceDenary.editor.insertChart({
                type: entryItemIndexed.type || "line",
                title: entryItemIndexed.title || "",
                categoryField: entryItemIndexed.categoryField || "recordTime",
                valueFields: Array.isArray(entryItemIndexed.valueFields) ? entryItemIndexed.valueFields : []
              });
              currentFieldValueNested++;
            } catch (currentFieldValueTarget: DynamicValue) {}
          }), currentFieldValueNested && "function" == typeof componentInstanceDenary.editor.getCharts && (componentInstanceDenary.charts = componentInstanceDenary.editor.getCharts()));
          currentFieldValueNormalized = false;
          currentFieldValueCompact.datasetOptions && "object" === typeOfValue(currentFieldValueCompact.datasetOptions) && (currentFieldValueOrdered = ["day", "week", "month", "quarter", "year", "shift", "custom"], currentFieldValueOutgoing = ["none", "device", "data", "hour", "day"], currentFieldValuePending = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], currentFieldValuePreferred = new Set((componentInstanceDenary.numericFields || []).map(function (this: DynamicValue, entryItemJoined?: DynamicValue) {
            return entryItemJoined.name;
          })), currentFieldValuePrepared = {}, currentFieldValueCompact.datasetOptions.periodType && -1 !== currentFieldValueOrdered.indexOf(currentFieldValueCompact.datasetOptions.periodType) && (currentFieldValuePrepared.periodType = currentFieldValueCompact.datasetOptions.periodType, currentFieldValueNormalized = true), void 0 !== currentFieldValueCompact.datasetOptions.periodOffset && null !== currentFieldValueCompact.datasetOptions.periodOffset && (currentFieldValuePrimary = Number(currentFieldValueCompact.datasetOptions.periodOffset), Number.isFinite(currentFieldValuePrimary) && (currentFieldValuePrepared.periodOffset = currentFieldValuePrimary, currentFieldValueNormalized = true)), currentFieldValueCompact.datasetOptions.groupBy && -1 !== currentFieldValueOutgoing.indexOf(currentFieldValueCompact.datasetOptions.groupBy) && (currentFieldValuePrepared.groupBy = currentFieldValueCompact.datasetOptions.groupBy, currentFieldValueNormalized = true), currentFieldValueCompact.datasetOptions.aggregate && -1 !== currentFieldValuePending.indexOf(currentFieldValueCompact.datasetOptions.aggregate) && (currentFieldValuePrepared.aggregate = currentFieldValueCompact.datasetOptions.aggregate, currentFieldValueNormalized = true), currentFieldValueCompact.datasetOptions.aggregateField && "string" == typeof currentFieldValueCompact.datasetOptions.aggregateField && currentFieldValuePreferred.has(currentFieldValueCompact.datasetOptions.aggregateField) && (currentFieldValuePrepared.aggregateField = currentFieldValueCompact.datasetOptions.aggregateField, currentFieldValueNormalized = true), void 0 !== currentFieldValueCompact.datasetOptions.limit && null !== currentFieldValueCompact.datasetOptions.limit && (currentFieldValueQueued = Number(currentFieldValueCompact.datasetOptions.limit), Number.isFinite(currentFieldValueQueued) && currentFieldValueQueued >= 1 && currentFieldValueQueued <= 1000 && (currentFieldValuePrepared.limit = currentFieldValueQueued, currentFieldValueNormalized = true)), void 0 !== currentFieldValueCompact.datasetOptions.sampleIntervalSeconds && null !== currentFieldValueCompact.datasetOptions.sampleIntervalSeconds && (currentFieldValueReceived = Number(currentFieldValueCompact.datasetOptions.sampleIntervalSeconds), Number.isFinite(currentFieldValueReceived) && currentFieldValueReceived >= 0 && currentFieldValueReceived <= 86400 && (currentFieldValuePrepared.sampleIntervalSeconds = currentFieldValueReceived, currentFieldValueNormalized = true)), Object.keys(currentFieldValuePrepared).length && (componentInstanceDenary.datasetOptions = Object.assign({}, componentInstanceDenary.datasetOptions, currentFieldValuePrepared)));
          currentFieldValueCompact.printOptions && "object" === typeOfValue(currentFieldValueCompact.printOptions) && (currentFieldValueResolved = ["A2", "A3", "A4", "A5", "A6", "Letter"], currentFieldValueSelected = ["portrait", "landscape"], currentFieldValueShared = {}, currentFieldValueCompact.printOptions.paperSize && -1 !== currentFieldValueResolved.indexOf(currentFieldValueCompact.printOptions.paperSize) && (currentFieldValueShared.paperSize = currentFieldValueCompact.printOptions.paperSize), currentFieldValueCompact.printOptions.orientation && -1 !== currentFieldValueSelected.indexOf(currentFieldValueCompact.printOptions.orientation) && (currentFieldValueShared.orientation = currentFieldValueCompact.printOptions.orientation), "boolean" == typeof currentFieldValueCompact.printOptions.repeatHeader && (currentFieldValueShared.repeatHeader = currentFieldValueCompact.printOptions.repeatHeader), void 0 !== currentFieldValueCompact.printOptions.rowsPerPage && null !== currentFieldValueCompact.printOptions.rowsPerPage && (currentFieldValueSource = Number(currentFieldValueCompact.printOptions.rowsPerPage), Number.isFinite(currentFieldValueSource) && currentFieldValueSource >= 0 && currentFieldValueSource <= 10000 && (currentFieldValueShared.rowsPerPage = currentFieldValueSource)), "string" == typeof currentFieldValueCompact.printOptions.headerText && (currentFieldValueShared.headerText = currentFieldValueCompact.printOptions.headerText), "string" == typeof currentFieldValueCompact.printOptions.footerText && (currentFieldValueShared.footerText = currentFieldValueCompact.printOptions.footerText), Object.keys(currentFieldValueShared).length && (componentInstanceDenary.printOptions = Object.assign({}, componentInstanceDenary.printOptions, currentFieldValueShared)));
          currentFieldValueNormalized && "function" == typeof componentInstanceDenary.loadPreviewRows && __nextTick(function (this: DynamicValue) {
            try {
              componentInstanceDenary.loadPreviewRows();
            } catch (currentFieldValueTemporary: DynamicValue) {}
          });
          componentInstanceDenary.aiApplied = componentInstanceDenary.$t("customReport.designerAiApplied", {
            cells: currentFieldValueIndexed,
            charts: currentFieldValueNested,
            params: currentFieldValueMapped,
            rules: currentFieldValueMerged
          });
          __message.success(componentInstanceDenary.aiApplied);
        case 69:
        case "end":
          return loopCursorTertiary.stop();
      }
    }, resolveValueQuaternary, null, [[26, 31], [37, 50]]);
  }))();
}