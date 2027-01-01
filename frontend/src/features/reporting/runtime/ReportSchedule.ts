// any-boundary: extracted report schedule and template-event logic
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
export function openEvent(this: any) {
      this.editingEvent = false;
      this.eventFormats = ["xlsx"];
      this.fillTargetPath = "";
      this.eventPeriodOffset = 0;
      this.eventDraft = {
        uuid: "",
        templateUuid: this.templateUuid,
        name: "",
        eventType: "output",
        cronExpression: "0 0 8 * * *",
        intervalSeconds: 0,
        timeZone: "Asia/Shanghai",
        enabled: true,
        outputFormats: "[]",
        recipients: "",
        config: ""
      };
      this.scheduleMode = "daily";
      this.scheduleTime = "08:00";
      this.scheduleWeekdays = [1];
      this.scheduleMonthDay = 1;
      this.eventVisible = true;
}
export function editEvent(this: any, timeZoneValue?: any) {
      var componentInstanceDenary = this;
      this.editingEvent = true;
      this.eventDraft = extendsHelper(extendsHelper({}, timeZoneValue), {}, {
        timeZone: timeZoneValue.timeZone || "Asia/Shanghai",
        templateUuid: this.templateUuid
      });
      try {
        var parsedData = JSON.parse(timeZoneValue.outputFormats || "[]");
        this.eventFormats = Array.isArray(parsedData) ? parsedData.filter(function(this: any, entryItemQuinary?: any) {
          return componentInstanceDenary.supportedFormats.includes(entryItemQuinary);
        }) : ["xlsx"];
      } catch (currentValueComputed: any) {
        this.eventFormats = ["xlsx"];
      }
      try {
        var selectedValueSecondary = JSON.parse(timeZoneValue.config || "{}") || {};
        this.fillTargetPath = selectedValueSecondary.fill && selectedValueSecondary.fill.targetPath || selectedValueSecondary.target && selectedValueSecondary.target.path || selectedValueSecondary.fillTargetPath || selectedValueSecondary.targetPath || "";
        this.eventPeriodOffset = Number((selectedValueSecondary.parameters || selectedValueSecondary).periodOffset) || 0;
      } catch (currentValueContextual: any) {
        this.fillTargetPath = "";
        this.eventPeriodOffset = 0;
      }
      this.parseSchedule(timeZoneValue);
      this.eventVisible = true;
}
export function parseSchedule(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueTertiary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        selectedValueQuaternary = Number(selectedValueTertiary.intervalSeconds) || 0,
        derivedListSecondary = String(selectedValueTertiary.cronExpression || "").trim().split(/\s+/);
      if (!selectedValueTertiary.cronExpression && selectedValueQuaternary > 0) this.scheduleMode = "interval";else {
        if (derivedListSecondary.length === 6 && "0" === derivedListSecondary[0] && "*" === derivedListSecondary[3] && "*" === derivedListSecondary[4]) {
          var derivedListTertiary = "".concat(String(derivedListSecondary[1]).padStart(2, "0"), ":").concat(String(derivedListSecondary[2]).padStart(2, "0")),
            sUNRecord: Record<string, any> = {
              SUN: 7,
              MON: 1,
              TUE: 2,
              WED: 3,
              THU: 4,
              FRI: 5,
              SAT: 6
            };
          if ("*" === derivedListSecondary[5] && /^\d+$/.test(derivedListSecondary[1]) && /^\d+$/.test(derivedListSecondary[2])) return this.scheduleMode = "daily", void (this.scheduleTime = derivedListTertiary);
          if ("*" !== derivedListSecondary[5]) {
            var derivedListQuaternary = derivedListSecondary[5].split(",").map(function(this: any, entryItemSenary?: any) {
              return /^\d+$/.test(entryItemSenary) ? Number(entryItemSenary) === 0 ? 7 : Number(entryItemSenary) : sUNRecord[String(entryItemSenary).toUpperCase()];
            }).filter(function(this: any, entryItemSeptenary?: any) {
              return entryItemSeptenary >= 1 && entryItemSeptenary <= 7;
            });
            if (derivedListQuaternary.length) return this.scheduleMode = "weekly", this.scheduleWeekdays = toConsumableArray(new Set(derivedListQuaternary)).sort(function(this: any, leftItem?: any, leftItemSecondary?: any) {
              return leftItem - leftItemSecondary;
            }), void (this.scheduleTime = derivedListTertiary);
          }
        }
        if (derivedListSecondary.length === 6 && "0" === derivedListSecondary[0] && "*" === derivedListSecondary[5] && "*" === derivedListSecondary[4] && /^\d+$/.test(derivedListSecondary[3]) && /^\d+$/.test(derivedListSecondary[1]) && /^\d+$/.test(derivedListSecondary[2])) return this.scheduleMode = "monthly", this.scheduleMonthDay = Math.min(Math.max(Number(derivedListSecondary[3]), 1), 31), void (this.scheduleTime = "".concat(String(derivedListSecondary[1]).padStart(2, "0"), ":").concat(String(derivedListSecondary[2]).padStart(2, "0")));
        this.scheduleMode = "advanced";
      }
}
export function scheduleLabel(this: any, _extraArg1?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var selectedValueQuinary = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (!selectedValueQuinary.cronExpression && Number(selectedValueQuinary.intervalSeconds) > 0) return this.$t("customReport.runtimeScheduleLabelInterval", {
        seconds: selectedValueQuinary.intervalSeconds
      });
      var derivedListQuinary = String(selectedValueQuinary.cronExpression || "").trim().split(/\s+/);
      if (derivedListQuinary.length === 6 && "0" === derivedListQuinary[0] && "*" === derivedListQuinary[3] && "*" === derivedListQuinary[4] && /^\d+$/.test(derivedListQuinary[1]) && /^\d+$/.test(derivedListQuinary[2])) {
        var derivedListSenary = "".concat(String(derivedListQuinary[1]).padStart(2, "0"), ":").concat(String(derivedListQuinary[2]).padStart(2, "0"));
        if ("*" === derivedListQuinary[5]) return this.$t("customReport.runtimeScheduleLabelDaily", {
          time: derivedListSenary
        });
        var resultRecord: Record<string, any> = {
            1: this.$t("customReport.monday"),
            2: this.$t("customReport.tuesday"),
            3: this.$t("customReport.wednesday"),
            4: this.$t("customReport.thursday"),
            5: this.$t("customReport.friday"),
            6: this.$t("customReport.saturday"),
            0: this.$t("customReport.sunday")
          },
          derivedListSeptenary = derivedListQuinary[5].split(",").map(function(this: any, entryItemOctonary?: any) {
            return /^\d+$/.test(entryItemOctonary) ? resultRecord[Number(entryItemOctonary) === 0 ? 0 : Number(entryItemOctonary)] : void 0;
          }).filter(Boolean);
        if (derivedListSeptenary.length) return this.$t("customReport.runtimeScheduleLabelWeekly", {
          days: derivedListSeptenary.join("、"),
          time: derivedListSenary
        });
      }
      return derivedListQuinary.length === 6 && "0" === derivedListQuinary[0] && "*" === derivedListQuinary[5] && "*" === derivedListQuinary[4] && /^\d+$/.test(derivedListQuinary[3]) && /^\d+$/.test(derivedListQuinary[1]) && /^\d+$/.test(derivedListQuinary[2]) ? this.$t("customReport.runtimeScheduleLabelMonthly", {
        day: Number(derivedListQuinary[3]),
        time: "".concat(String(derivedListQuinary[1]).padStart(2, "0"), ":").concat(String(derivedListQuinary[2]).padStart(2, "0"))
      }) : selectedValueQuinary.cronExpression || this.$t("customReport.runtimeScheduleLabelNone");
}
export function buildSchedule(this: any) {
      if ("interval" === this.scheduleMode) return Number(this.eventDraft.intervalSeconds) >= 1 ? (this.eventDraft.cronExpression = "", this.eventDraft.intervalSeconds = Math.floor(Number(this.eventDraft.intervalSeconds)), true) : (this.$message.warning(this.$t("customReport.runtimeIntervalInvalid")), false);
      if (this.eventDraft.intervalSeconds = 0, "advanced" === this.scheduleMode) return !!this.eventDraft.cronExpression || (this.$message.warning(this.$t("customReport.runtimeCronInvalid")), false);
      var execValue = /^(\d{1,2}):(\d{1,2})$/.exec(String(this.scheduleTime || ""));
      if (!execValue || Number(execValue[1]) > 23 || Number(execValue[2]) > 59) return this.$message.warning(this.$t("customReport.runtimeTimeInvalid")), false;
      var padStartValue = String(Number(execValue[2])).padStart(2, "0"),
        padStartValueSecondary = String(Number(execValue[1])).padStart(2, "0");
      if ("daily" === this.scheduleMode) return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " * * *"), true;
      if ("weekly" === this.scheduleMode) {
        if (!this.scheduleWeekdays.length) return this.$message.warning(this.$t("customReport.runtimeWeekdayRequired")), false;
        var joinedText = toConsumableArray(new Set(this.scheduleWeekdays)).sort(function(this: any, leftItemTertiary?: any, leftItemQuaternary?: any) {
          return leftItemTertiary - leftItemQuaternary;
        }).map(function(this: any, entryItemNonary?: any) {
          return entryItemNonary === 7 ? 0 : entryItemNonary;
        }).join(",");
        return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " * * ").concat(joinedText), true;
      }
      if ("monthly" === this.scheduleMode) {
        var minValue = Math.min(Math.max(Number(this.scheduleMonthDay) || 1, 1), 31);
        return this.eventDraft.cronExpression = "0 ".concat(padStartValue, " ").concat(padStartValueSecondary, " ").concat(minValue, " * *"), true;
      }
      return true;
}
export function loadEvents(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueSeptenary: any, currentValueOctonary: any, currentValueNonary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return currentValueSeptenary = componentInstanceQuinary.requestGeneration, componentInstanceQuinary.eventsLoading = true, iteratorStateSecondary.prev = 2, iteratorStateSecondary.next = 5, customReportApi.customReportEvents(componentInstanceQuinary.templateUuid);
            case 5:
              if (currentValueOctonary = iteratorStateSecondary.sent, currentValueSeptenary === componentInstanceQuinary.requestGeneration) {
                iteratorStateSecondary.next = 8;
                break;
              }
              return iteratorStateSecondary.abrupt("return");
            case 8:
              if ((currentValueNonary = currentValueOctonary && currentValueOctonary.data) && Number(currentValueNonary.code) === 0) {
                iteratorStateSecondary.next = 11;
                break;
              }
              throw new Error(currentValueNonary && currentValueNonary.error || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
            case 11:
              componentInstanceQuinary.events = Array.isArray(currentValueNonary.list) ? currentValueNonary.list : [];
              iteratorStateSecondary.next = 17;
              break;
            case 14:
              iteratorStateSecondary.prev = 14;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(2);
              currentValueSeptenary === componentInstanceQuinary.requestGeneration && componentInstanceQuinary.$message.error(iteratorStateSecondary.t0.message || componentInstanceQuinary.$t("customReport.runtimeEventsLoadFailed"));
            case 17:
              return iteratorStateSecondary.prev = 17, currentValueSeptenary === componentInstanceQuinary.requestGeneration && (componentInstanceQuinary.eventsLoading = false), iteratorStateSecondary.finish(17);
            case 20:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[2, 14, 17, 20]]);
      }))();
}
export function saveEvent(this: any) {
      var componentInstanceAuxiliary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary(this: any) {
        var currentValueCurrent: any, currentValueDerived: any, currentValueDetailed: any, currentValueEffective: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSeptenary?: any) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (!componentInstanceAuxiliary.eventSaving) {
                iteratorStateSeptenary.next = 2;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 2:
              if (componentInstanceAuxiliary.eventDraft.name) {
                iteratorStateSeptenary.next = 5;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeEventNameRequired")), iteratorStateSeptenary.abrupt("return");
            case 5:
              if (componentInstanceAuxiliary.buildSchedule()) {
                iteratorStateSeptenary.next = 7;
                break;
              }
              return iteratorStateSeptenary.abrupt("return");
            case 7:
              if (componentInstanceAuxiliary.eventFormats.length) {
                iteratorStateSeptenary.next = 10;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeOutputFormatRequired")), iteratorStateSeptenary.abrupt("return");
            case 10:
              if ("fill" !== componentInstanceAuxiliary.eventDraft.eventType || componentInstanceAuxiliary.fillTargetPath && !/^(?:[a-z]:|[\\/])|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(componentInstanceAuxiliary.fillTargetPath)) {
                iteratorStateSeptenary.next = 13;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillPathInvalid")), iteratorStateSeptenary.abrupt("return");
            case 13:
              if (!("fill" === componentInstanceAuxiliary.eventDraft.eventType && componentInstanceAuxiliary.eventFormats.length > 1)) {
                iteratorStateSeptenary.next = 16;
                break;
              }
              return componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeFillMultiFormat")), iteratorStateSeptenary.abrupt("return");
            case 16:
              if (iteratorStateSeptenary.prev = 16, (currentValueCurrent = componentInstanceAuxiliary.eventDraft.config ? JSON.parse(componentInstanceAuxiliary.eventDraft.config) : {}) && "object" === typeofValue(currentValueCurrent) && !Array.isArray(currentValueCurrent)) {
                iteratorStateSeptenary.next = 20;
                break;
              }
              throw new Error();
            case 20:
              if (void 0 === currentValueCurrent.parameters || currentValueCurrent.parameters && "object" === typeofValue(currentValueCurrent.parameters) && !Array.isArray(currentValueCurrent.parameters)) {
                iteratorStateSeptenary.next = 22;
                break;
              }
              throw new Error();
            case 22:
              iteratorStateSeptenary.next = 28;
              break;
            case 24:
              return iteratorStateSeptenary.prev = 24, iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(16), componentInstanceAuxiliary.$message.warning(componentInstanceAuxiliary.$t("customReport.runtimeParamInvalid")), iteratorStateSeptenary.abrupt("return");
            case 28:
              if (currentValueCurrent.parameters ? currentValueCurrent.parameters = extendsHelper(extendsHelper({}, currentValueCurrent.parameters), {}, {
                periodOffset: componentInstanceAuxiliary.eventPeriodOffset
              }) : currentValueCurrent.periodOffset = componentInstanceAuxiliary.eventPeriodOffset, "fill" === componentInstanceAuxiliary.eventDraft.eventType && (currentValueCurrent.fill = extendsHelper(extendsHelper({}, currentValueCurrent.fill || {}), {}, {
                targetPath: componentInstanceAuxiliary.fillTargetPath
              })), componentInstanceAuxiliary.eventSaving = true, iteratorStateSeptenary.prev = 31, currentValueDerived = extendsHelper(extendsHelper({}, componentInstanceAuxiliary.eventDraft), {}, {
                config: JSON.stringify(currentValueCurrent),
                templateUuid: componentInstanceAuxiliary.templateUuid,
                intervalSeconds: Number(componentInstanceAuxiliary.eventDraft.intervalSeconds) || 0,
                outputFormats: JSON.stringify(componentInstanceAuxiliary.eventFormats)
              }), !componentInstanceAuxiliary.editingEvent) {
                iteratorStateSeptenary.next = 39;
                break;
              }
              return iteratorStateSeptenary.next = 36, customReportApi.customReportEventSecondary(componentInstanceAuxiliary.eventDraft.uuid, currentValueDerived);
            case 36:
              iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent;
              iteratorStateSeptenary.next = 42;
              break;
            case 39:
              return iteratorStateSeptenary.next = 41, customReportApi.customReportEvent(currentValueDerived);
            case 41:
              iteratorStateSeptenary.t1 = iteratorStateSeptenary.sent;
            case 42:
              if (currentValueDetailed = iteratorStateSeptenary.t1, (currentValueEffective = currentValueDetailed && currentValueDetailed.data) && Number(currentValueEffective.code) === 0) {
                iteratorStateSeptenary.next = 46;
                break;
              }
              throw new Error(currentValueEffective && currentValueEffective.error || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
            case 46:
              return componentInstanceAuxiliary.eventVisible = false, iteratorStateSeptenary.next = 49, componentInstanceAuxiliary.loadEvents();
            case 49:
              componentInstanceAuxiliary.$emit("changed");
              iteratorStateSeptenary.next = 55;
              break;
            case 52:
              iteratorStateSeptenary.prev = 52;
              iteratorStateSeptenary.t2 = iteratorStateSeptenary.catch(31);
              componentInstanceAuxiliary.$message.error(iteratorStateSeptenary.t2.message || componentInstanceAuxiliary.$t("customReport.runtimeEventSaveFailed"));
            case 55:
              return iteratorStateSeptenary.prev = 55, componentInstanceAuxiliary.eventSaving = false, iteratorStateSeptenary.finish(55);
            case 58:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueOctonary, null, [[16, 24], [31, 52, 55, 58]]);
      }))();
}
export function toggleEvent(this: any, recordItemSecondary?: any) {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary(this: any) {
        var currentValueExpanded: any, currentValueExtended: any, currentValueFallback: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateOctonary?: any) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (recordItemSecondary && !componentInstanceAlternate.eventTogglingUuid) {
                iteratorStateOctonary.next = 2;
                break;
              }
              return iteratorStateOctonary.abrupt("return");
            case 2:
              return componentInstanceAlternate.eventTogglingUuid = recordItemSecondary.uuid, iteratorStateOctonary.prev = 3, currentValueExpanded = extendsHelper(extendsHelper({}, recordItemSecondary), {}, {
                enabled: !recordItemSecondary.enabled,
                templateUuid: componentInstanceAlternate.templateUuid
              }), iteratorStateOctonary.next = 7, customReportApi.customReportEventSecondary(recordItemSecondary.uuid, currentValueExpanded);
            case 7:
              if (currentValueExtended = iteratorStateOctonary.sent, (currentValueFallback = currentValueExtended && currentValueExtended.data) && Number(currentValueFallback.code) === 0) {
                iteratorStateOctonary.next = 11;
                break;
              }
              throw new Error(currentValueFallback && currentValueFallback.error || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
            case 11:
              return iteratorStateOctonary.next = 13, componentInstanceAlternate.loadEvents();
            case 13:
              componentInstanceAlternate.$emit("changed");
              componentInstanceAlternate.$message.success(currentValueExpanded.enabled ? componentInstanceAlternate.$t("customReport.runtimeEventEnabled") : componentInstanceAlternate.$t("customReport.runtimeEventDisabled"));
              iteratorStateOctonary.next = 20;
              break;
            case 17:
              iteratorStateOctonary.prev = 17;
              iteratorStateOctonary.t0 = iteratorStateOctonary.catch(3);
              componentInstanceAlternate.$message.error(iteratorStateOctonary.t0.message || componentInstanceAlternate.$t("customReport.runtimeToggleFailed"));
            case 20:
              return iteratorStateOctonary.prev = 20, componentInstanceAlternate.eventTogglingUuid = "", iteratorStateOctonary.finish(20);
            case 23:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueNonary, null, [[3, 17, 20, 23]]);
      }))();
}
export function removeEvent(this: any, recordData?: any) {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary(this: any) {
        var currentValueFiltered: any, currentValueGrouped: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateNonary?: any) {
          for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
            case 0:
              return iteratorStateNonary.prev = 0, iteratorStateNonary.next = 3, customReportApi.customReportEventDelete(recordData.uuid);
            case 3:
              if (currentValueFiltered = iteratorStateNonary.sent, (currentValueGrouped = currentValueFiltered && currentValueFiltered.data) && Number(currentValueGrouped.code) === 0) {
                iteratorStateNonary.next = 7;
                break;
              }
              throw new Error(currentValueGrouped && currentValueGrouped.error ? currentValueGrouped.error : componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
            case 7:
              return iteratorStateNonary.next = 9, componentInstanceBackup.loadEvents();
            case 9:
              componentInstanceBackup.$emit("changed");
              iteratorStateNonary.next = 15;
              break;
            case 12:
              iteratorStateNonary.prev = 12;
              iteratorStateNonary.t0 = iteratorStateNonary.catch(0);
              componentInstanceBackup.$message.error(iteratorStateNonary.t0.message || componentInstanceBackup.$t("customReport.runtimeEventDeleteFailed"));
            case 15:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueDenary, null, [[0, 12]]);
      }))();
}
