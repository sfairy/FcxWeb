// any-boundary: extracted report AI planning logic
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as bindingExpressionResolver from "@/utils/modules/BindingExpressionResolver";
import * as aiApi from "@/api/services/AiApi";
export function buildAiContext(this: any) {
      var derivedList = (this.fields || []).map(function(this: any, entryItemContextual?: any) {
          return {
            name: entryItemContextual.name,
            label: entryItemContextual.label || entryItemContextual.name,
            type: entryItemContextual.type || ""
          };
        }),
        derivedListSecondary = (this.parameters || []).map(function(this: any, entryItemCurrent?: any) {
          return entryItemCurrent.name;
        }).filter(Boolean),
        itemListTertiary: any[] = ["数据集：".concat(this.dataset || "history"), "明细起始行：第 ".concat(this.detailRowNumber, " 行"), "字段数量：".concat(derivedList.length), "已有参数：".concat(derivedListSecondary.length ? derivedListSecondary.join("、") : "无"), "已有图表：".concat((this.charts || []).length, " 个"), "已有条件格式：".concat((this.conditionRules || []).length, " 条")];
      return {
        reportName: this.report && this.report.name ? this.report.name : "",
        detailStartRow: this.detailRowNumber,
        fields: derivedList,
        currentSummary: itemListTertiary.join("；")
      };
}
export function generateAiReport(this: any) {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueAuxiliary: any, currentValueAlternate: any, currentValueBackup: any, currentValueCached: any, currentValueCandidate: any, currentValueCaptured: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              if (currentValueAuxiliary = (componentInstanceNonary.aiPrompt || "").trim(), componentInstanceNonary.aiError = "", componentInstanceNonary.aiApplied = "", currentValueAuxiliary) {
                iteratorStateSecondary.next = 6;
                break;
              }
              return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiEmptyPrompt"), iteratorStateSecondary.abrupt("return");
            case 6:
              return componentInstanceNonary.aiLoading = true, componentInstanceNonary.aiPlan = null, currentValueAlternate = componentInstanceNonary.aiPendingImages.map(function(this: any, entryItemDerived?: any) {
                return entryItemDerived.dataUrl;
              }), iteratorStateSecondary.prev = 9, iteratorStateSecondary.next = 12, aiApi.aiReportGenerate({
                prompt: currentValueAuxiliary,
                context: componentInstanceNonary.buildAiContext(),
                images: currentValueAlternate
              });
            case 12:
              if (currentValueBackup = iteratorStateSecondary.sent, !(currentValueCached = currentValueBackup && currentValueBackup.data ? currentValueBackup.data : currentValueBackup) || void 0 === currentValueCached.code || Number(currentValueCached.code) === 0) {
                iteratorStateSecondary.next = 17;
                break;
              }
              return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiFail") + (currentValueCached.msg || ""), iteratorStateSecondary.abrupt("return");
            case 17:
              if (currentValueCandidate = currentValueCached && "string" == typeof currentValueCached.result ? currentValueCached.result : JSON.stringify(currentValueCached && currentValueCached.result || {}), currentValueCaptured = componentInstanceNonary.parseAiPlan(currentValueCandidate)) {
                iteratorStateSecondary.next = 22;
                break;
              }
              return componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiParseFail"), iteratorStateSecondary.abrupt("return");
            case 22:
              componentInstanceNonary.aiPlan = currentValueCaptured;
              componentInstanceNonary.aiPendingImages = [];
              iteratorStateSecondary.next = 29;
              break;
            case 26:
              iteratorStateSecondary.prev = 26;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(9);
              componentInstanceNonary.aiError = componentInstanceNonary.$t("customReport.designerAiFail") + (iteratorStateSecondary.t0 && iteratorStateSecondary.t0.message ? iteratorStateSecondary.t0.message : iteratorStateSecondary.t0);
            case 29:
              return iteratorStateSecondary.prev = 29, componentInstanceNonary.aiLoading = false, iteratorStateSecondary.finish(29);
            case 32:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[9, 26, 29, 32]]);
      }))();
}
export function parseAiPlan(this: any, rowValue?: any) {
      if (!rowValue) return null;
      var normalizedTextQuaternary = String(rowValue).trim(),
        matchValue = normalizedTextQuaternary.match(/```(?:json)?\s*([\s\S]*?)```/i);
      matchValue && (normalizedTextQuaternary = matchValue[1].trim());
      var indexOfValue = normalizedTextQuaternary.indexOf("{"),
        lastIndexOfValue = normalizedTextQuaternary.lastIndexOf("}");
      if (-1 === indexOfValue || lastIndexOfValue <= indexOfValue) return null;
      try {
        var parsedDataSecondary = JSON.parse(normalizedTextQuaternary.substring(indexOfValue, lastIndexOfValue + 1));
        return parsedDataSecondary && "object" === typeofValue(parsedDataSecondary) ? parsedDataSecondary : null;
      } catch (currentValueCombined: any) {
        return null;
      }
}
export function applyAiReport(this: any) {
      var componentInstanceDenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueCompact: any, currentValueComputed: any, currentValueContextual: any, currentValueCurrent: any, currentValueDerived: any, currentValueDetailed: any, currentValueEffective: any, currentValueExpanded: any, currentValueExtended: any, currentValueFallback: any, currentValueFiltered: any, currentValueGrouped: any, currentValueHandled: any, currentValueIncoming: any, currentValueIndexed: any, currentValueJoined: any, currentValueKeyed: any, currentValueLinked: any, currentValueLocal: any, currentValueMapped: any, currentValueMerged: any, currentValueNested: any, currentValueNormalized: any, currentValueOrdered: any, currentValueOutgoing: any, currentValuePending: any, currentValuePreferred: any, currentValuePrepared: any, currentValuePrimary: any, currentValueQueued: any, currentValueReceived: any, currentValueResolved: any, currentValueSelected: any, currentValueShared: any, currentValueSource: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (currentValueCompact = componentInstanceDenary.aiPlan) {
                iteratorStateTertiary.next = 3;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 3:
              if (currentValueCompact.layout || !Array.isArray(currentValueCompact.cells)) {
                iteratorStateTertiary.next = 8;
                break;
              }
              if (!currentValueCompact.cells.some(function(this: any, entryItemDetailed?: any) {
                if (!entryItemDetailed || "string" != typeof entryItemDetailed.value) return false;
                var numericValueTertiary = Number((String(entryItemDetailed.cell || "").match(/(\d+)\s*$/) || [])[1] || 0);
                return numericValueTertiary > 0 && numericValueTertiary <= 2 && /^\{\{[\s\S]+\}\}$/.test(entryItemDetailed.value.trim());
              })) {
                iteratorStateTertiary.next = 8;
                break;
              }
              return componentInstanceDenary.aiError = "AI 返回的是旧版逐格格式，表头会被写成变量。请重启后端服务加载新版提示词后重新生成。", iteratorStateTertiary.abrupt("return");
            case 8:
              if ("matrix" === currentValueCompact.layout && Array.isArray(componentInstanceDenary.previewRows) && componentInstanceDenary.previewRows.length && (currentValueComputed = Array.isArray(componentInstanceDenary.fields) ? componentInstanceDenary.fields : [], currentValueContextual = (currentValueComputed.find(function(this: any, entryItemEffective?: any) {
                return /time|date/i.test(String(entryItemEffective.type || "")) || /time/i.test(String(entryItemEffective.name || ""));
              }) || {}).name || "recordTime", currentValueCurrent = currentValueCompact.bucketPattern || {}, (currentValueDerived = bindingExpressionResolver.buildBindingHourBuckets(componentInstanceDenary.previewRows, {
                hourField: currentValueContextual,
                keyPrefix: currentValueCurrent.keyPrefix || "h",
                labelPrefix: currentValueCurrent.labelPrefix || "",
                labelSuffix: void 0 === currentValueCurrent.labelSuffix ? "h" : currentValueCurrent.labelSuffix,
                width: currentValueCurrent.width
              })) && (currentValueDetailed = Number(currentValueCurrent.from), currentValueEffective = Number(currentValueCurrent.to), currentValueExpanded = Number.isFinite(currentValueDetailed) && Number.isFinite(currentValueEffective), currentValueExtended = currentValueDerived.from, currentValueFallback = currentValueDerived.to, currentValueExpanded && (currentValueExtended = Math.min(currentValueDetailed, currentValueExtended), currentValueFallback = Math.max(currentValueEffective, currentValueFallback)), currentValueCompact.bucketPattern = {
                from: currentValueExtended,
                to: currentValueFallback,
                keyPrefix: currentValueCurrent.keyPrefix || "h",
                labelPrefix: currentValueCurrent.labelPrefix || "",
                labelSuffix: void 0 === currentValueCurrent.labelSuffix ? "h" : currentValueCurrent.labelSuffix,
                width: currentValueCurrent.width
              }, delete currentValueCompact.buckets)), !Array.isArray(componentInstanceDenary.fields) || !componentInstanceDenary.fields.length) {
                iteratorStateTertiary.next = 20;
                break;
              }
              if (currentValueFiltered = new Set(componentInstanceDenary.fields.map(function(this: any, entryItemExpanded?: any) {
                return entryItemExpanded.name;
              })), currentValueGrouped = [], !Array.isArray(currentValueCompact.columns)) {
                iteratorStateTertiary.next = 17;
                break;
              }
              if (currentValueCompact.columns = currentValueCompact.columns.filter(function(this: any, entryItemExtended?: any) {
                return !(entryItemExtended && entryItemExtended.key && !currentValueFiltered.has(String(entryItemExtended.key))) || (currentValueGrouped.push(String(entryItemExtended.key)), false);
              }), currentValueCompact.columns.length) {
                iteratorStateTertiary.next = 17;
                break;
              }
              return componentInstanceDenary.aiError = "AI 生成的列全部引用了不存在的字段（".concat(Array.from(new Set(currentValueGrouped)).join("、"), "），已中止应用。请重新生成或先用「获取字段」确认数据集字段。"), iteratorStateTertiary.abrupt("return");
            case 17:
              Array.isArray(currentValueCompact.rowFields) && (currentValueCompact.rowFields = currentValueCompact.rowFields.filter(function(this: any, entryItemFallback?: any) {
                return !(entryItemFallback && entryItemFallback.key && !currentValueFiltered.has(String(entryItemFallback.key))) || (currentValueGrouped.push(String(entryItemFallback.key)), false);
              }));
              Array.isArray(currentValueCompact.cards) && (currentValueCompact.cards = currentValueCompact.cards.filter(function(this: any, entryItemFiltered?: any) {
                return !(entryItemFiltered && entryItemFiltered.key && !currentValueFiltered.has(String(entryItemFiltered.key)) && !entryItemFiltered.formula) || (currentValueGrouped.push(String(entryItemFiltered.key)), false);
              }));
              currentValueGrouped.length && (currentValueHandled = Array.from(new Set(currentValueGrouped)), componentInstanceDenary.aiError = "已剔除不存在的字段：".concat(currentValueHandled.join("、"), "（这些列不会出现在报表中）"));
            case 20:
              if (!componentInstanceDenary.editor || "number" == typeof componentInstanceDenary.editor.layoutVersion || "function" != typeof componentInstanceDenary.mountEditor) {
                iteratorStateTertiary.next = 33;
                break;
              }
              try {
                "function" == typeof componentInstanceDenary.editor.destroy && componentInstanceDenary.editor.destroy();
              } catch (currentValueStaged: any) {}
              return componentInstanceDenary.editor = null, componentInstanceDenary.editorReady = false, (currentValueIncoming = componentInstanceDenary.$refs && componentInstanceDenary.$refs.univerContainer) && (currentValueIncoming.innerHTML = ""), iteratorStateTertiary.prev = 26, iteratorStateTertiary.next = 29, componentInstanceDenary.mountEditor();
            case 29:
              iteratorStateTertiary.next = 33;
              break;
            case 31:
              iteratorStateTertiary.prev = 31;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(26);
            case 33:
              if (componentInstanceDenary.editor && "function" == typeof componentInstanceDenary.editor.applyAICells) {
                iteratorStateTertiary.next = 36;
                break;
              }
              return componentInstanceDenary.aiError = componentInstanceDenary.$t("customReport.designerAiNoEditor"), iteratorStateTertiary.abrupt("return");
            case 36:
              if (currentValueIndexed = 0, iteratorStateTertiary.prev = 37, !currentValueCompact.layout) {
                iteratorStateTertiary.next = 47;
                break;
              }
              if ("function" == typeof componentInstanceDenary.editor.applyLayout) {
                iteratorStateTertiary.next = 42;
                break;
              }
              return componentInstanceDenary.aiError = "当前编辑器不支持新版布局渲染，请重新构建前端（npm run build）后重试。", iteratorStateTertiary.abrupt("return");
            case 42:
              currentValueJoined = componentInstanceDenary.editor.applyLayout(currentValueCompact);
              (currentValueIndexed = currentValueJoined && currentValueJoined.cells ? currentValueJoined.cells : 0) ? currentValueJoined && currentValueJoined.error : (currentValueKeyed = currentValueJoined && currentValueJoined.error ? "（".concat(currentValueJoined.error, "）") : "", componentInstanceDenary.aiError = "AI 结构已解析，但未写入任何单元格，请检查返回的列配置后重试。" + currentValueKeyed);
              iteratorStateTertiary.next = 48;
              break;
            case 47:
              "function" == typeof componentInstanceDenary.editor.applyAICells && (currentValueLinked = componentInstanceDenary.editor.applyAICells(currentValueCompact), currentValueIndexed = currentValueLinked && currentValueLinked.cells ? currentValueLinked.cells : 0);
            case 48:
              iteratorStateTertiary.next = 55;
              break;
            case 50:
              iteratorStateTertiary.prev = 50;
              iteratorStateTertiary.t1 = iteratorStateTertiary.catch(37);
              currentValueLocal = iteratorStateTertiary.t1 && iteratorStateTertiary.t1.message ? iteratorStateTertiary.t1.message : String(iteratorStateTertiary.t1);
              componentInstanceDenary.aiError = "AI 结构已生成，但写入表格时出错：".concat(currentValueLocal, "。请按 F12 查看 Console 中 [AI 报表] 的调用栈。");
              currentValueIndexed = 0;
            case 55:
              currentValueCompact.reportName && !String(componentInstanceDenary.report.name || "").trim() && (componentInstanceDenary.report.name = currentValueCompact.reportName);
              currentValueCompact.description && !String(componentInstanceDenary.report.description || "").trim() && (componentInstanceDenary.report.description = currentValueCompact.description);
              currentValueMapped = 0;
              Array.isArray(currentValueCompact.parameters) && currentValueCompact.parameters.forEach(function(this: any, entryItemGrouped?: any) {
                if (entryItemGrouped && entryItemGrouped.name) {
                  var normalizedTextQuinary = String(entryItemGrouped.name).trim();
                  /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/.test(normalizedTextQuinary) && ((componentInstanceDenary.parameters || []).some(function(this: any, entryItemHandled?: any) {
                    return entryItemHandled.name === normalizedTextQuinary;
                  }) || (componentInstanceDenary.parameters.push({
                    name: normalizedTextQuinary,
                    label: entryItemGrouped.label || normalizedTextQuinary,
                    type: entryItemGrouped.type || "text",
                    required: true === entryItemGrouped.required,
                    defaultValue: void 0 !== entryItemGrouped.defaultValue && null !== entryItemGrouped.defaultValue ? String(entryItemGrouped.defaultValue) : "",
                    optionsText: Array.isArray(entryItemGrouped.options) ? entryItemGrouped.options.join("\n") : "",
                    _key: "parameter-ai-".concat(Date.now(), "-").concat(currentValueMapped)
                  }), currentValueMapped++));
                }
              });
              currentValueMerged = 0;
              Array.isArray(currentValueCompact.conditionalRules) && currentValueCompact.conditionalRules.forEach(function(this: any, entryItemIncoming?: any) {
                if (entryItemIncoming && entryItemIncoming.field) {
                  var selectedValueSenary = entryItemIncoming.style && "object" === typeofValue(entryItemIncoming.style) ? entryItemIncoming.style : {};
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
                    _key: "condition-ai-".concat(Date.now(), "-").concat(currentValueMerged)
                  });
                  currentValueMerged++;
                }
              });
              currentValueNested = 0;
              Array.isArray(currentValueCompact.charts) && "function" == typeof componentInstanceDenary.editor.insertChart && (currentValueCompact.charts.forEach(function(this: any, entryItemIndexed?: any) {
                if (entryItemIndexed && "object" === typeofValue(entryItemIndexed)) try {
                  componentInstanceDenary.editor.insertChart({
                    type: entryItemIndexed.type || "line",
                    title: entryItemIndexed.title || "",
                    categoryField: entryItemIndexed.categoryField || "recordTime",
                    valueFields: Array.isArray(entryItemIndexed.valueFields) ? entryItemIndexed.valueFields : []
                  });
                  currentValueNested++;
                } catch (currentValueTarget: any) {}
              }), currentValueNested && "function" == typeof componentInstanceDenary.editor.getCharts && (componentInstanceDenary.charts = componentInstanceDenary.editor.getCharts()));
              currentValueNormalized = false;
              currentValueCompact.datasetOptions && "object" === typeofValue(currentValueCompact.datasetOptions) && (currentValueOrdered = ["day", "week", "month", "quarter", "year", "shift", "custom"], currentValueOutgoing = ["none", "device", "data", "hour", "day"], currentValuePending = ["none", "count", "sum", "avg", "min", "max", "first", "last", "delta"], currentValuePreferred = new Set((componentInstanceDenary.numericFields || []).map(function(this: any, entryItemJoined?: any) {
                return entryItemJoined.name;
              })), currentValuePrepared = {}, currentValueCompact.datasetOptions.periodType && -1 !== currentValueOrdered.indexOf(currentValueCompact.datasetOptions.periodType) && (currentValuePrepared.periodType = currentValueCompact.datasetOptions.periodType, currentValueNormalized = true), void 0 !== currentValueCompact.datasetOptions.periodOffset && null !== currentValueCompact.datasetOptions.periodOffset && (currentValuePrimary = Number(currentValueCompact.datasetOptions.periodOffset), Number.isFinite(currentValuePrimary) && (currentValuePrepared.periodOffset = currentValuePrimary, currentValueNormalized = true)), currentValueCompact.datasetOptions.groupBy && -1 !== currentValueOutgoing.indexOf(currentValueCompact.datasetOptions.groupBy) && (currentValuePrepared.groupBy = currentValueCompact.datasetOptions.groupBy, currentValueNormalized = true), currentValueCompact.datasetOptions.aggregate && -1 !== currentValuePending.indexOf(currentValueCompact.datasetOptions.aggregate) && (currentValuePrepared.aggregate = currentValueCompact.datasetOptions.aggregate, currentValueNormalized = true), currentValueCompact.datasetOptions.aggregateField && "string" == typeof currentValueCompact.datasetOptions.aggregateField && currentValuePreferred.has(currentValueCompact.datasetOptions.aggregateField) && (currentValuePrepared.aggregateField = currentValueCompact.datasetOptions.aggregateField, currentValueNormalized = true), void 0 !== currentValueCompact.datasetOptions.limit && null !== currentValueCompact.datasetOptions.limit && (currentValueQueued = Number(currentValueCompact.datasetOptions.limit), Number.isFinite(currentValueQueued) && currentValueQueued >= 1 && currentValueQueued <= 1000 && (currentValuePrepared.limit = currentValueQueued, currentValueNormalized = true)), void 0 !== currentValueCompact.datasetOptions.sampleIntervalSeconds && null !== currentValueCompact.datasetOptions.sampleIntervalSeconds && (currentValueReceived = Number(currentValueCompact.datasetOptions.sampleIntervalSeconds), Number.isFinite(currentValueReceived) && currentValueReceived >= 0 && currentValueReceived <= 86400 && (currentValuePrepared.sampleIntervalSeconds = currentValueReceived, currentValueNormalized = true)), Object.keys(currentValuePrepared).length && (componentInstanceDenary.datasetOptions = Object.assign({}, componentInstanceDenary.datasetOptions, currentValuePrepared)));
              currentValueCompact.printOptions && "object" === typeofValue(currentValueCompact.printOptions) && (currentValueResolved = ["A2", "A3", "A4", "A5", "A6", "Letter"], currentValueSelected = ["portrait", "landscape"], currentValueShared = {}, currentValueCompact.printOptions.paperSize && -1 !== currentValueResolved.indexOf(currentValueCompact.printOptions.paperSize) && (currentValueShared.paperSize = currentValueCompact.printOptions.paperSize), currentValueCompact.printOptions.orientation && -1 !== currentValueSelected.indexOf(currentValueCompact.printOptions.orientation) && (currentValueShared.orientation = currentValueCompact.printOptions.orientation), "boolean" == typeof currentValueCompact.printOptions.repeatHeader && (currentValueShared.repeatHeader = currentValueCompact.printOptions.repeatHeader), void 0 !== currentValueCompact.printOptions.rowsPerPage && null !== currentValueCompact.printOptions.rowsPerPage && (currentValueSource = Number(currentValueCompact.printOptions.rowsPerPage), Number.isFinite(currentValueSource) && currentValueSource >= 0 && currentValueSource <= 10000 && (currentValueShared.rowsPerPage = currentValueSource)), "string" == typeof currentValueCompact.printOptions.headerText && (currentValueShared.headerText = currentValueCompact.printOptions.headerText), "string" == typeof currentValueCompact.printOptions.footerText && (currentValueShared.footerText = currentValueCompact.printOptions.footerText), Object.keys(currentValueShared).length && (componentInstanceDenary.printOptions = Object.assign({}, componentInstanceDenary.printOptions, currentValueShared)));
              currentValueNormalized && "function" == typeof componentInstanceDenary.loadPreviewRows && componentInstanceDenary.$nextTick(function(this: any) {
                try {
                  componentInstanceDenary.loadPreviewRows();
                } catch (currentValueTemporary: any) {}
              });
              componentInstanceDenary.aiApplied = componentInstanceDenary.$t("customReport.designerAiApplied", {
                cells: currentValueIndexed,
                charts: currentValueNested,
                params: currentValueMapped,
                rules: currentValueMerged
              });
              componentInstanceDenary.$message.success(componentInstanceDenary.aiApplied);
            case 69:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[26, 31], [37, 50]]);
      }))();
}
