<template>
<section v-if="isExternal" class="external-controls">
  <div class="external-mode-row">
    <a-radio-group :value="sqlMode?'sql':'table'" size="small" @change="changeMode">
      <a-radio-button value="table">
        {{ $t('customReport.externalDataTable') }}</a-radio-button>
        <a-radio-button value="sql">
          {{ $t('customReport.externalSqlQuery') }}</a-radio-button>
        </a-radio-group>
        <template v-if="sqlMode">
          <span class="sql-hint">
            {{ $t('customReport.externalSqlHint') }}</span>
          </template>
        </div>
        <template v-if="sqlMode">
          <div class="external-control">
            <label>
              {{ $t('customReport.externalSqlLabel') }}</label>
              <a-textarea :value="externalControlsValue.externalSql" :rows="7" :placeholder="$t('customReport.externalSqlPlaceholder')" @input="changeSQL">
              </a-textarea>
            </div>
            <div class="sql-toolbar">
              <a-button size="small" icon="search" :loading="sqlPreviewLoading" @click="runSQLPreview">
                {{ $t('customReport.externalParseFields') }}</a-button>
                <span class="sql-hint">
                  {{ $t('customReport.externalParseFieldsHint') }}</span>
                </div>
                <template v-if="sqlMessage">
                  <div :class="'success'===sqlState?'sql-success':'sql-error'">
                    {{ sqlMessage }}</div>
                  </template>
                </template>
                <template v-else>
                  <div class="external-control-row">
                    <div class="external-control">
                      <label>
                        {{ $t('customReport.externalDataTable') }}</label>
                        <a-select :value="externalControlsValue.externalTable||void 0" :loading="tablesLoading" show-search="" option-filter-prop="children" :placeholder="$t('customReport.externalSelectTable')" @change="changeTable">
                          <template v-for="item in tables">
                            <a-select-option :value="item.name" :key="item.name">
                              {{ item.label||item.name }}</a-select-option>
                            </template>
                          </a-select>
                        </div>
                        <div class="external-control external-columns">
                          <label>
                            {{ $t('customReport.externalReportFields') }}</label>
                            <a-select :value="externalControlsValue.externalColumns||[]" mode="multiple" :loading="columnsLoading" show-search="" option-filter-prop="children" :max-tag-count="3" :placeholder="$t('customReport.externalSelectColumns')" @change="changeColumns">
                              <template v-for="item in outputFields">
                                <a-select-option :value="item.name" :key="item.name">
                                  {{ item.label||item.name }}</a-select-option>
                                </template>
                              </a-select>
                            </div>
                          </div>
                          <template v-if="fields.length">
                            <div class="external-control-row mappings-row">
                              <div class="external-control">
                                <label>
                                  {{ $t('customReport.externalTimeColumn') }}</label>
                                  <a-select :value="externalControlsValue.externalTimeColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoTimeFilter')" @change="(event) => { return changeMapping('externalTimeColumn',event); }">
                                    <template v-for="item in fields">
                                      <a-select-option :value="item.name" :key="'time-'.concat(item.name)">
                                        {{ item.label||item.name }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </div>
                                  <div class="external-control">
                                    <label>
                                      {{ $t('customReport.externalDeviceColumn') }}</label>
                                      <a-select :value="externalControlsValue.externalDeviceColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoDeviceFilter')" @change="(event) => { return changeMapping('externalDeviceColumn',event); }">
                                        <template v-for="item in fields">
                                          <a-select-option :value="item.name" :key="'device-'.concat(item.name)">
                                            {{ item.label||item.name }}</a-select-option>
                                          </template>
                                        </a-select>
                                      </div>
                                      <div class="external-control">
                                        <label>
                                          {{ $t('customReport.externalDataColumn') }}</label>
                                          <a-select :value="externalControlsValue.externalDataColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoDataFilter')" @change="(event) => { return changeMapping('externalDataColumn',event); }">
                                            <template v-for="item in fields">
                                              <a-select-option :value="item.name" :key="'data-'.concat(item.name)">
                                                {{ item.label||item.name }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </div>
                                        </div>
                                      </template>
                                      <template v-if="externalControlsValue.externalDeviceColumn||externalControlsValue.externalDataColumn">
                                        <div class="external-control-row values-row">
                                          <template v-if="externalControlsValue.externalDeviceColumn">
                                            <div class="external-control">
                                              <label>
                                                {{ $t('customReport.externalDeviceFilterValue') }}</label>
                                                <a-select :value="externalControlsValue.deviceUuids||[]" mode="multiple" show-search="" option-filter-prop="children" :loading="deviceValuesLoading" :max-tag-count="2" :placeholder="$t('customReport.externalAllDevices')" @change="(event) => { return changeValues('deviceUuids',event); }">
                                                  <template v-for="item in deviceValues">
                                                    <a-select-option :value="item" :key="item">
                                                      {{ item }}</a-select-option>
                                                    </template>
                                                  </a-select>
                                                </div>
                                              </template>
                                              <template v-if="externalControlsValue.externalDataColumn">
                                                <div class="external-control">
                                                  <label>
                                                    {{ $t('customReport.externalDataFilterValue') }}</label>
                                                    <a-select :value="externalControlsValue.dataUuids||[]" mode="multiple" show-search="" option-filter-prop="children" :loading="dataValuesLoading" :max-tag-count="2" :placeholder="$t('customReport.externalAllDataPoints')" @change="(event) => { return changeValues('dataUuids',event); }">
                                                      <template v-for="item in dataValues">
                                                        <a-select-option :value="item" :key="item">
                                                          {{ item }}</a-select-option>
                                                        </template>
                                                      </a-select>
                                                    </div>
                                                  </template>
                                                </div>
                                              </template>
                                              <template v-if="!(!tables.length||fields.length||columnsLoading)">
                                                <div class="external-empty">
                                                  {{ $t('customReport.externalNoAvailableColumns') }}</div>
                                                </template>
                                              </template>
                                            </section>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/CustomReportApi";
export default defineLooseComponent({
  model: {
    prop: "externalControlsValue",
    event: "input"
  },
  name: "CustomReportExternalControls",
  props: {
    dataset: {
      type: String,
      default: ""
    },
    externalControlsValue: {
      type: Object,
      default: function(this: any) {
        return {};
      }
    }
  },
  data: function(this: any) {
    return {
      tables: [],
      fields: [],
      deviceValues: [],
      dataValues: [],
      tablesLoading: false,
      columnsLoading: false,
      deviceValuesLoading: false,
      dataValuesLoading: false,
      requestGeneration: 0,
      activeTable: "",
      sqlPreviewLoading: false,
      sqlState: "",
      sqlMessage: ""
    };
  },
  computed: {
    isExternal: function(this: any) {
      return String(this.dataset || "").startsWith("external:");
    },
    sourceUuid: function(this: any) {
      return this.isExternal ? this.dataset.slice(9) : "";
    },
    outputFields: function(this: any) {
      return this.fields.filter(function(this: any, entryItem?: any) {
        return !entryItem.filterOnly;
      });
    },
    sqlMode: function(this: any) {
      return this.isExternal && Boolean(this.externalControlsValue.externalSqlMode);
    }
  },
  watch: {
    "externalControlsValue.externalTable": function(this: any, itemValue?: any) {
      this.isExternal && !this.sqlMode && itemValue && itemValue !== this.activeTable && this.loadColumns(itemValue, ++this.requestGeneration);
    },
    dataset: function(this: any, currentValue?: any, fieldValue?: any) {
      this.requestGeneration += 1;
      this.tables = [];
      this.fields = [];
      this.deviceValues = [];
      this.dataValues = [];
      this.activeTable = "";
      this.tablesLoading = false;
      this.columnsLoading = false;
      this.resetSQLState();
      String(fieldValue || "").startsWith("external:") && String(currentValue || "").startsWith("external:") && fieldValue !== currentValue ? (this.emitValue({
        externalTable: "",
        externalColumns: [],
        externalTimeColumn: "",
        externalDeviceColumn: "",
        externalDataColumn: "",
        deviceUuids: [],
        dataUuids: [],
        externalSql: this.externalControlsValue.externalSql || "",
        externalSqlMode: Boolean(this.externalControlsValue.externalSqlMode)
      }), this.externalControlsValue.externalSqlMode ? this.$emit("fields", []) : this.$nextTick(this.loadTables)) : this.isExternal && !this.sqlMode && this.loadTables();
    }
  },
  mounted: function(this: any) {
    this.isExternal && !this.sqlMode && this.loadTables();
  },
  beforeDestroy: function(this: any) {
    this.requestGeneration += 1;
  },
  methods: {
    emitValue: function(this: any, entryValue?: any) {
      this.$emit("input", extendsHelper(extendsHelper({}, this.externalControlsValue), entryValue));
    },
    loadTables: function(this: any) {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue(this: any) {
        var localValue: any, currentValueSecondary: any, currentValueTertiary: any, currentValueQuaternary: any, currentValueQuinary: any;
        return regeneratorRuntime.a().wrap(function(this: any, prevValue?: any) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              if (componentInstance.sourceUuid) {
                prevValue.next = 2;
                break;
              }
              return prevValue.abrupt("return");
            case 2:
              return localValue = ++componentInstance.requestGeneration, componentInstance.tablesLoading = true, prevValue.prev = 4, prevValue.next = 7, customReportApi.customReportDataSourceTables(componentInstance.sourceUuid);
            case 7:
              if (currentValueSecondary = prevValue.sent, (currentValueTertiary = currentValueSecondary && currentValueSecondary.data) && Number(currentValueTertiary.code) === 0) {
                prevValue.next = 11;
                break;
              }
              throw new Error(currentValueTertiary && currentValueTertiary.error ? currentValueTertiary.error : componentInstance.$t("customReport.operationFailed"));
            case 11:
              if (localValue === componentInstance.requestGeneration) {
                prevValue.next = 13;
                break;
              }
              return prevValue.abrupt("return");
            case 13:
              if (componentInstance.tables = Array.isArray(currentValueTertiary.tables) ? currentValueTertiary.tables : [], currentValueQuaternary = componentInstance.tables.find(function(this: any, entryItemSecondary?: any) {
                return entryItemSecondary.name === componentInstance.externalControlsValue.externalTable;
              }), currentValueQuinary = currentValueQuaternary ? currentValueQuaternary.name : componentInstance.externalControlsValue.externalTable || componentInstance.tables[0] && componentInstance.tables[0].name || "", componentInstance.activeTable = currentValueQuinary, currentValueQuinary !== componentInstance.externalControlsValue.externalTable && componentInstance.emitValue({
                externalTable: currentValueQuinary,
                externalColumns: [],
                externalDeviceColumn: "",
                externalDataColumn: "",
                externalTimeColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), !currentValueQuinary) {
                prevValue.next = 23;
                break;
              }
              return prevValue.next = 21, componentInstance.loadColumns(currentValueQuinary, localValue);
            case 21:
              prevValue.next = 24;
              break;
            case 23:
              componentInstance.$emit("fields", []);
            case 24:
              prevValue.next = 29;
              break;
            case 26:
              prevValue.prev = 26;
              prevValue.t0 = prevValue.catch(4);
              localValue === componentInstance.requestGeneration && (componentInstance.tables = [], componentInstance.$emit("fields", []), componentInstance.$message.error(prevValue.t0.message || componentInstance.$t("customReport.operationFailed")));
            case 29:
              return prevValue.prev = 29, localValue === componentInstance.requestGeneration && (componentInstance.tablesLoading = false), prevValue.finish(29);
            case 32:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[4, 26, 29, 32]]);
      }))();
    },
    changeTable: function(this: any, dataValue?: any) {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary(this: any) {
        var currentValueSenary: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorState?: any) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (componentInstanceSecondary.activeTable = dataValue || "", componentInstanceSecondary.emitValue({
                externalTable: dataValue || "",
                externalColumns: [],
                externalDeviceColumn: "",
                externalDataColumn: "",
                externalTimeColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), componentInstanceSecondary.fields = [], componentInstanceSecondary.deviceValues = [], componentInstanceSecondary.dataValues = [], currentValueSenary = ++componentInstanceSecondary.requestGeneration, !dataValue) {
                iteratorState.next = 11;
                break;
              }
              return iteratorState.next = 9, componentInstanceSecondary.loadColumns(dataValue, currentValueSenary);
            case 9:
              iteratorState.next = 12;
              break;
            case 11:
              componentInstanceSecondary.$emit("fields", []);
            case 12:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary);
      }))();
    },
    loadColumns: function(this: any, optionValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueSeptenary = arguments,
        componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary(this: any) {
        var currentValueOctonary: any, currentValueNonary: any, currentValueDenary: any, currentValueAuxiliary: any, currentValueAlternate: any, currentValueBackup: any, currentValueCached: any, currentValueCandidate: any, currentValueCaptured: any, currentValueCombined: any, currentValueCompact: any, currentValueComputed: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateSecondary?: any) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return currentValueOctonary = currentValueSeptenary.length > 1 && void 0 !== currentValueSeptenary[1] ? currentValueSeptenary[1] : componentInstanceTertiary.requestGeneration, componentInstanceTertiary.activeTable = optionValue, componentInstanceTertiary.columnsLoading = true, iteratorStateSecondary.prev = 3, iteratorStateSecondary.next = 6, customReportApi.customReportDataSourceColumns(componentInstanceTertiary.sourceUuid, optionValue);
            case 6:
              if (currentValueNonary = iteratorStateSecondary.sent, (currentValueDenary = currentValueNonary && currentValueNonary.data) && Number(currentValueDenary.code) === 0) {
                iteratorStateSecondary.next = 10;
                break;
              }
              throw new Error(currentValueDenary && currentValueDenary.error ? currentValueDenary.error : componentInstanceTertiary.$t("customReport.operationFailed"));
            case 10:
              if (currentValueOctonary === componentInstanceTertiary.requestGeneration) {
                iteratorStateSecondary.next = 12;
                break;
              }
              return iteratorStateSecondary.abrupt("return");
            case 12:
              return componentInstanceTertiary.fields = Array.isArray(currentValueDenary.columns) ? currentValueDenary.columns : [], currentValueAuxiliary = new Set(componentInstanceTertiary.fields.map(function(this: any, entryItemTertiary?: any) {
                return entryItemTertiary.name;
              })), currentValueAlternate = (componentInstanceTertiary.externalControlsValue.externalColumns || []).filter(function(this: any, entryItemQuaternary?: any) {
                var findValue = componentInstanceTertiary.fields.find(function(this: any, entryItemQuinary?: any) {
                  return entryItemQuinary.name === entryItemQuaternary;
                });
                return currentValueAuxiliary.has(entryItemQuaternary) && findValue && !findValue.filterOnly;
              }), currentValueBackup = currentValueAlternate.length ? currentValueAlternate : componentInstanceTertiary.outputFields.map(function(this: any, entryItemSenary?: any) {
                return entryItemSenary.name;
              }), currentValueCached = componentInstanceTertiary.fields.find(function(this: any, entryItemSeptenary?: any) {
                return "datetime" === String(entryItemSeptenary.type).toLowerCase() || /time|date/i.test(entryItemSeptenary.name);
              }), currentValueCandidate = componentInstanceTertiary.fields.find(function(this: any, entryItemOctonary?: any) {
                return /device|equipment|asset|machine/i.test(entryItemOctonary.name);
              }), currentValueCaptured = componentInstanceTertiary.fields.find(function(this: any, entryItemNonary?: any) {
                return entryItemNonary.filterOnly;
              }) || componentInstanceTertiary.fields.find(function(this: any, entryItemDenary?: any) {
                return /point|tag|data/i.test(entryItemDenary.name);
              }), currentValueCombined = currentValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalTimeColumn) ? componentInstanceTertiary.externalControlsValue.externalTimeColumn : currentValueCached ? currentValueCached.name : "", currentValueCompact = currentValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalDeviceColumn) ? componentInstanceTertiary.externalControlsValue.externalDeviceColumn : currentValueCandidate ? currentValueCandidate.name : "", currentValueComputed = currentValueAuxiliary.has(componentInstanceTertiary.externalControlsValue.externalDataColumn) ? componentInstanceTertiary.externalControlsValue.externalDataColumn : currentValueCaptured ? currentValueCaptured.name : "", componentInstanceTertiary.emitValue({
                externalColumns: currentValueBackup,
                externalTimeColumn: currentValueCombined,
                externalDeviceColumn: currentValueCompact,
                externalDataColumn: currentValueComputed
              }), componentInstanceTertiary.$emit("fields", componentInstanceTertiary.outputFields), iteratorStateSecondary.next = 26, componentInstanceTertiary.loadFilterValues(currentValueOctonary, {
                table: optionValue,
                deviceColumn: currentValueCompact,
                dataColumn: currentValueComputed
              });
            case 26:
              iteratorStateSecondary.next = 31;
              break;
            case 28:
              iteratorStateSecondary.prev = 28;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(3);
              currentValueOctonary === componentInstanceTertiary.requestGeneration && (componentInstanceTertiary.fields = [], componentInstanceTertiary.$emit("fields", []), componentInstanceTertiary.$message.error(iteratorStateSecondary.t0.message || componentInstanceTertiary.$t("customReport.operationFailed")));
            case 31:
              return iteratorStateSecondary.prev = 31, currentValueOctonary === componentInstanceTertiary.requestGeneration && (componentInstanceTertiary.columnsLoading = false), iteratorStateSecondary.finish(31);
            case 34:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[3, 28, 31, 34]]);
      }))();
    },
    changeColumns: function(this: any, inputValue?: any) {
      this.emitValue({
        externalColumns: inputValue || []
      });
    },
    changeMapping: function(this: any, resultValue?: any, selectedValue?: any) {
      var computedValue = objectSpread({}, resultValue, selectedValue || "");
      "externalDeviceColumn" === resultValue && (computedValue.deviceUuids = []);
      "externalDataColumn" === resultValue && (computedValue.dataUuids = []);
      this.emitValue(computedValue);
      this.loadFilterValues(this.requestGeneration, {
        deviceColumn: "externalDeviceColumn" === resultValue ? selectedValue : this.externalControlsValue.externalDeviceColumn,
        dataColumn: "externalDataColumn" === resultValue ? selectedValue : this.externalControlsValue.externalDataColumn
      });
    },
    loadFilterValues: function(this: any, cellValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var currentValueContextual = arguments,
        componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary(this: any) {
        var currentValueCurrent: any, currentValueDerived: any, currentValueDetailed: any, currentValueEffective: any, currentValueExpanded: any, currentValueExtended: any, currentValueFallback: any, currentValueFiltered: any, currentValueGrouped: any, currentValueHandled: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateTertiary?: any) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (currentValueDerived = (currentValueCurrent = currentValueContextual.length > 1 && void 0 !== currentValueContextual[1] ? currentValueContextual[1] : {}).table || componentInstanceQuaternary.externalControlsValue.externalTable, currentValueDetailed = void 0 !== currentValueCurrent.deviceColumn ? currentValueCurrent.deviceColumn : componentInstanceQuaternary.externalControlsValue.externalDeviceColumn, currentValueEffective = void 0 !== currentValueCurrent.dataColumn ? currentValueCurrent.dataColumn : componentInstanceQuaternary.externalControlsValue.externalDataColumn, currentValueDerived) {
                iteratorStateTertiary.next = 6;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 6:
              if (currentValueDetailed || (componentInstanceQuaternary.deviceValues = []), currentValueEffective || (componentInstanceQuaternary.dataValues = []), !currentValueDetailed) {
                iteratorStateTertiary.next = 24;
                break;
              }
              return componentInstanceQuaternary.deviceValuesLoading = true, iteratorStateTertiary.prev = 10, iteratorStateTertiary.next = 13, customReportApi.customReportDataSourceValues(componentInstanceQuaternary.sourceUuid, currentValueDerived, currentValueDetailed);
            case 13:
              currentValueExpanded = iteratorStateTertiary.sent;
              currentValueExtended = currentValueExpanded && currentValueExpanded.data;
              cellValue === componentInstanceQuaternary.requestGeneration && currentValueDetailed === componentInstanceQuaternary.externalControlsValue.externalDeviceColumn && currentValueDerived === componentInstanceQuaternary.externalControlsValue.externalTable && currentValueExtended && Number(currentValueExtended.code) === 0 && (currentValueFallback = Array.isArray(componentInstanceQuaternary.externalControlsValue.deviceUuids) ? componentInstanceQuaternary.externalControlsValue.deviceUuids : [], componentInstanceQuaternary.deviceValues = Array.from(new Set(([] as any[]).concat(toConsumableArray(currentValueFallback), toConsumableArray(Array.isArray(currentValueExtended.values) ? currentValueExtended.values : [])))));
              iteratorStateTertiary.next = 21;
              break;
            case 18:
              iteratorStateTertiary.prev = 18;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(10);
              cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.deviceValues = []);
            case 21:
              return iteratorStateTertiary.prev = 21, cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.deviceValuesLoading = false), iteratorStateTertiary.finish(21);
            case 24:
              if (!currentValueEffective) {
                iteratorStateTertiary.next = 40;
                break;
              }
              return componentInstanceQuaternary.dataValuesLoading = true, iteratorStateTertiary.prev = 26, iteratorStateTertiary.next = 29, customReportApi.customReportDataSourceValues(componentInstanceQuaternary.sourceUuid, currentValueDerived, currentValueEffective);
            case 29:
              currentValueFiltered = iteratorStateTertiary.sent;
              currentValueGrouped = currentValueFiltered && currentValueFiltered.data;
              cellValue === componentInstanceQuaternary.requestGeneration && currentValueEffective === componentInstanceQuaternary.externalControlsValue.externalDataColumn && currentValueDerived === componentInstanceQuaternary.externalControlsValue.externalTable && currentValueGrouped && Number(currentValueGrouped.code) === 0 && (currentValueHandled = Array.isArray(componentInstanceQuaternary.externalControlsValue.dataUuids) ? componentInstanceQuaternary.externalControlsValue.dataUuids : [], componentInstanceQuaternary.dataValues = Array.from(new Set(([] as any[]).concat(toConsumableArray(currentValueHandled), toConsumableArray(Array.isArray(currentValueGrouped.values) ? currentValueGrouped.values : [])))));
              iteratorStateTertiary.next = 37;
              break;
            case 34:
              iteratorStateTertiary.prev = 34;
              iteratorStateTertiary.t1 = iteratorStateTertiary.catch(26);
              cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.dataValues = []);
            case 37:
              return iteratorStateTertiary.prev = 37, cellValue === componentInstanceQuaternary.requestGeneration && (componentInstanceQuaternary.dataValuesLoading = false), iteratorStateTertiary.finish(37);
            case 40:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueQuaternary, null, [[10, 18, 21, 24], [26, 34, 37, 40]]);
      }))();
    },
    changeValues: function(this: any, rowValue?: any, payloadValue?: any) {
      this.emitValue(objectSpread({}, rowValue, payloadValue || []));
    },
    resetSQLState: function(this: any) {
      this.sqlState = "";
      this.sqlMessage = "";
    },
    changeMode: function(this: any, event?: any) {
      var computedValueSecondary = "sql" === event.target.value;
      if (computedValueSecondary !== this.sqlMode) {
        this.requestGeneration += 1;
        this.tablesLoading = false;
        this.columnsLoading = false;
        var stringValue = String(this.externalControlsValue.externalSql || "");
        computedValueSecondary ? (this.emitValue({
          externalSqlMode: true,
          externalSql: stringValue,
          externalTable: "",
          externalColumns: [],
          externalTimeColumn: "",
          externalDeviceColumn: "",
          externalDataColumn: "",
          deviceUuids: [],
          dataUuids: []
        }), this.fields = [], this.deviceValues = [], this.dataValues = [], this.tables = [], this.activeTable = "", this.resetSQLState(), this.$emit("fields", [])) : (this.emitValue({
          externalSqlMode: false,
          externalSql: stringValue,
          deviceUuids: [],
          dataUuids: []
        }), this.fields = [], this.deviceValues = [], this.dataValues = [], this.tables = [], this.activeTable = "", this.resetSQLState(), this.loadTables());
      }
    },
    changeSQL: function(this: any, eventInfo?: any) {
      this.emitValue({
        externalSql: eventInfo.target.value
      });
      this.resetSQLState();
    },
    runSQLPreview: function(this: any) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary(this: any) {
        var currentValueIncoming: any, currentValueIndexed: any, currentValueJoined: any, currentValueKeyed: any, currentValueLinked: any, currentValueLocal: any;
        return regeneratorRuntime.a().wrap(function(this: any, iteratorStateQuaternary?: any) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              if (currentValueIncoming = String(componentInstanceQuinary.externalControlsValue.externalSql || "").trim()) {
                iteratorStateQuaternary.next = 4;
                break;
              }
              return componentInstanceQuinary.$message.warning(componentInstanceQuinary.$t("customReport.externalSqlRequired")), iteratorStateQuaternary.abrupt("return");
            case 4:
              return componentInstanceQuinary.sqlPreviewLoading = true, iteratorStateQuaternary.prev = 5, iteratorStateQuaternary.next = 8, customReportApi.customReportDataSourceSQLPreview({
                uuid: componentInstanceQuinary.sourceUuid,
                sql: currentValueIncoming,
                deviceUuids: Array.isArray(componentInstanceQuinary.externalControlsValue.deviceUuids) ? componentInstanceQuinary.externalControlsValue.deviceUuids : [],
                dataUuids: Array.isArray(componentInstanceQuinary.externalControlsValue.dataUuids) ? componentInstanceQuinary.externalControlsValue.dataUuids : []
              });
            case 8:
              if (currentValueIndexed = iteratorStateQuaternary.sent, (currentValueJoined = currentValueIndexed && currentValueIndexed.data) && Number(currentValueJoined.code) === 0) {
                iteratorStateQuaternary.next = 12;
                break;
              }
              throw new Error(currentValueJoined && currentValueJoined.error ? currentValueJoined.error : componentInstanceQuinary.$t("customReport.externalSqlExecuteFailed"));
            case 12:
              currentValueKeyed = Array.isArray(currentValueJoined.columns) ? currentValueJoined.columns : [];
              currentValueLinked = currentValueKeyed.map(function(this: any, entryItemAuxiliary?: any) {
                return {
                  name: entryItemAuxiliary.name,
                  label: entryItemAuxiliary.label || entryItemAuxiliary.name,
                  type: entryItemAuxiliary.type || "string"
                };
              });
              componentInstanceQuinary.fields = currentValueLinked;
              componentInstanceQuinary.$emit("fields", currentValueLinked);
              componentInstanceQuinary.sqlState = "success";
              currentValueLocal = Array.isArray(currentValueJoined.rows) ? currentValueJoined.rows.length : 0;
              componentInstanceQuinary.sqlMessage = componentInstanceQuinary.$t("customReport.externalSqlSuccess", {
                rowCount: currentValueLocal,
                fieldCount: currentValueLinked.length
              });
              iteratorStateQuaternary.next = 27;
              break;
            case 21:
              iteratorStateQuaternary.prev = 21;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(5);
              componentInstanceQuinary.fields = [];
              componentInstanceQuinary.$emit("fields", []);
              componentInstanceQuinary.sqlState = "error";
              componentInstanceQuinary.sqlMessage = iteratorStateQuaternary.t0.message || componentInstanceQuinary.$t("customReport.externalSqlExecuteFailed");
            case 27:
              return iteratorStateQuaternary.prev = 27, componentInstanceQuinary.sqlPreviewLoading = false, iteratorStateQuaternary.finish(27);
            case 30:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueQuinary, null, [[5, 21, 27, 30]]);
      }))();
    }
  }
});
</script>
<style>
/* 反编译自原项目编译样式 chunk-113db975.css */
.report-query-controls {
  display: grid;
  width: 100%;
  max-width: 100%;
  gap: 10px 12px;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: start;
  min-width: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.report-query-controls.is-standard-dataset {
  grid-template-columns: repeat(12, minmax(0, 1fr));
}
.report-query-controls.is-other-dataset {
  grid-template-columns: minmax(280px, 1fr) 112px;
}
.query-control {
  display: grid;
  min-width: 0;
  grid-template-rows: 18px 32px;
  -ms-flex-line-pack: start;
  align-content: start;
  align-self: start;
}
.query-control label {
  display: block;
  height: 18px;
  margin: 0 0 2px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.query-control .ant-calendar-picker,
.query-control .ant-input-number,
.query-control .ant-select,
.query-control .ant-time-picker {
  width: 100%;
  min-width: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  display: block;
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  -ms-flex-item-align: start;
  align-self: start;
}
.query-control .ant-select-selection {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.query-control .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.query-control .ant-select-selection--multiple {
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  overflow: hidden;
  padding: 1px 26px 1px 4px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.query-control .ant-select-selection__rendered {
  line-height: 30px;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  max-height: 28px;
  margin-right: 4px;
  margin-left: 0;
  overflow: hidden;
  line-height: 28px;
  white-space: nowrap;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  height: 28px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  overflow: hidden;
  white-space: nowrap;
}
.query-control .ant-select-selection--multiple .ant-select-selection__rendered > ul > li {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.query-control .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  max-width: 180px;
  margin: 2px 4px 0 0;
  overflow: hidden;
  line-height: 22px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.query-device .ant-select-selection--multiple .ant-select-selection__choice {
  max-width: min(240px, calc(100% - 58px));
}
.query-control .ant-calendar-picker-input,
.query-control .ant-time-picker-input {
  height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.query-control .ant-input-number-input {
  height: 30px !important;
  line-height: 30px;
}
.period-controls {
  display: grid;
  grid-template-columns: minmax(84px, 0.72fr) minmax(128px, 1.28fr) minmax(100px, 0.9fr);
  gap: 8px;
  min-width: 0;
}
.period-controls > {
  min-width: 0;
}
.query-device {
  grid-column: span 4;
}
.query-data {
  grid-column: span 8;
}
.query-range {
  grid-column: span 8;
  grid-template-rows: 18px auto;
}
.query-limit,
.query-sampling {
  grid-column: span 2;
  width: auto;
  max-width: none;
}
.query-limit .ant-input-number {
  width: 100% !important;
}
@media (max-width: 1040px) {
  .report-query-controls.is-other-dataset,
  .report-query-controls.is-standard-dataset {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .query-data,
  .query-device,
  .query-limit,
  .query-range,
  .query-sampling {
    grid-column: span 1;
  }
  .query-limit .ant-input-number {
    width: 100% !important;
  }
  .period-controls {
    grid-template-columns: minmax(78px, 0.7fr) minmax(120px, 1.3fr);
  }
}
@media (max-width: 560px) {
  .report-query-controls.is-other-dataset,
  .report-query-controls.is-standard-dataset {
    grid-template-columns: minmax(0, 1fr);
  }
}
.external-controls {
  display: grid;
  gap: 10px;
  margin-top: 12px;
  padding: 12px 0 0;
  background: transparent;
  border: 0;
  border-top: 1px dashed #dde6e9;
  border-radius: 0;
}
.external-mode-row {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.external-mode-row,
.sql-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.sql-hint {
  color: #8a949c;
  font-size: 12px;
}
.sql-success {
  color: #2f855a;
  font-size: 12px;
}
.sql-error {
  color: #c53030;
  font-size: 12px;
}
.external-control textarea.ant-input {
  font-family: Consolas, Monaco, monospace;
  font-size: 12px;
}
.external-control-row {
  display: grid;
  grid-template-columns: minmax(150px, 0.8fr) minmax(240px, 1.7fr);
  gap: 12px;
  min-width: 0;
}
.mappings-row,
.values-row {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.values-row {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.external-control {
  min-width: 0;
}
.external-control label {
  display: block;
  height: 18px;
  margin-bottom: 2px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-control .ant-select {
  width: 100%;
}
.external-control .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.external-control .ant-select-selection--multiple {
  height: 32px !important;
  min-height: 32px;
  max-height: 32px;
  overflow: hidden;
  padding: 1px 24px 1px 4px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.external-control .ant-select-selection__rendered {
  line-height: 30px;
}
.external-control .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 30px;
  max-height: 30px;
  margin-right: 4px;
  margin-left: 0;
  overflow: hidden;
  line-height: 30px;
  white-space: nowrap;
}
.external-control .ant-select-selection--multiple .ant-select-selection__rendered > ul {
  height: 30px;
  overflow: hidden;
  white-space: nowrap;
}
.external-control .ant-select-selection__choice {
  max-width: 112px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-control .ant-select-selection__choice__content {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.external-empty {
  color: #8a949c;
  font-size: 12px;
}
@media (max-width: 760px) {
  .external-control-row,
  .mappings-row,
  .values-row {
    grid-template-columns: 1fr;
  }
}
</style>
