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
              <a-textarea :value="value.externalSql" :rows="7" :placeholder="$t('customReport.externalSqlPlaceholder')" @input="changeSQL">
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
                        <a-select :value="value.externalTable||void 0" :loading="tablesLoading" show-search="" option-filter-prop="children" :placeholder="$t('customReport.externalSelectTable')" @change="changeTable">
                          <template v-for="item in tables">
                            <a-select-option :value="item.name" :key="item.name">
                              {{ item.label||item.name }}</a-select-option>
                            </template>
                          </a-select>
                        </div>
                        <div class="external-control external-columns">
                          <label>
                            {{ $t('customReport.externalReportFields') }}</label>
                            <a-select :value="value.externalColumns||[]" mode="multiple" :loading="columnsLoading" show-search="" option-filter-prop="children" :max-tag-count="3" :placeholder="$t('customReport.externalSelectColumns')" @change="changeColumns">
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
                                  <a-select :value="value.externalTimeColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoTimeFilter')" @change="(event) => { return changeMapping('externalTimeColumn',event); }">
                                    <template v-for="item in fields">
                                      <a-select-option :value="item.name" :key="'time-'.concat(item.name)">
                                        {{ item.label||item.name }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </div>
                                  <div class="external-control">
                                    <label>
                                      {{ $t('customReport.externalDeviceColumn') }}</label>
                                      <a-select :value="value.externalDeviceColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoDeviceFilter')" @change="(event) => { return changeMapping('externalDeviceColumn',event); }">
                                        <template v-for="item in fields">
                                          <a-select-option :value="item.name" :key="'device-'.concat(item.name)">
                                            {{ item.label||item.name }}</a-select-option>
                                          </template>
                                        </a-select>
                                      </div>
                                      <div class="external-control">
                                        <label>
                                          {{ $t('customReport.externalDataColumn') }}</label>
                                          <a-select :value="value.externalDataColumn||void 0" allow-clear="" :placeholder="$t('customReport.externalNoDataFilter')" @change="(event) => { return changeMapping('externalDataColumn',event); }">
                                            <template v-for="item in fields">
                                              <a-select-option :value="item.name" :key="'data-'.concat(item.name)">
                                                {{ item.label||item.name }}</a-select-option>
                                              </template>
                                            </a-select>
                                          </div>
                                        </div>
                                      </template>
                                      <template v-if="value.externalDeviceColumn||value.externalDataColumn">
                                        <div class="external-control-row values-row">
                                          <template v-if="value.externalDeviceColumn">
                                            <div class="external-control">
                                              <label>
                                                {{ $t('customReport.externalDeviceFilterValue') }}</label>
                                                <a-select :value="value.deviceUuids||[]" mode="multiple" show-search="" option-filter-prop="children" :loading="deviceValuesLoading" :max-tag-count="2" :placeholder="$t('customReport.externalAllDevices')" @change="(event) => { return changeValues('deviceUuids',event); }">
                                                  <template v-for="item in deviceValues">
                                                    <a-select-option :value="item" :key="item">
                                                      {{ item }}</a-select-option>
                                                    </template>
                                                  </a-select>
                                                </div>
                                              </template>
                                              <template v-if="value.externalDataColumn">
                                                <div class="external-control">
                                                  <label>
                                                    {{ $t('customReport.externalDataFilterValue') }}</label>
                                                    <a-select :value="value.dataUuids||[]" mode="multiple" show-search="" option-filter-prop="children" :loading="dataValuesLoading" :max-tag-count="2" :placeholder="$t('customReport.externalAllDataPoints')" @change="(event) => { return changeValues('dataUuids',event); }">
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

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as customReportApi from "@/api/services/customReportApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "CustomReportExternalControls",
  props: {
    dataset: {
      type: String,
      default: ""
    },
    value: {
      type: Object,
      default: function () {
        return {};
      }
    }
  },
  data: function () {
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
    isExternal: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    sourceUuid: function () {
      return this.isExternal ? this.dataset.slice(9) : "";
    },
    outputFields: function () {
      return this.fields.filter(function (item) {
        return !item.filterOnly;
      });
    },
    sqlMode: function () {
      return this.isExternal && Boolean(this.value.externalSqlMode);
    }
  },
  watch: {
    "value.externalTable": function (itemValue) {
      this.isExternal && !this.sqlMode && itemValue && itemValue !== this.activeTable && this.loadColumns(itemValue, ++this.requestGeneration);
    },
    dataset: function (currentValue, fieldValue) {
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
        externalSql: this.value.externalSql || "",
        externalSqlMode: Boolean(this.value.externalSqlMode)
      }), this.value.externalSqlMode ? this.$emit("fields", []) : this.$nextTick(this.loadTables)) : this.isExternal && !this.sqlMode && this.loadTables();
    }
  },
  mounted: function () {
    this.isExternal && !this.sqlMode && this.loadTables();
  },
  beforeDestroy: function () {
    this.requestGeneration += 1;
  },
  methods: {
    emitValue: function (entryValue) {
      this.$emit("input", extendsHelper(extendsHelper({}, this.value), entryValue));
    },
    loadTables: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, localValue2, localValue3, localValue4, localValue5;
        return regeneratorRuntime.a().wrap(function (prevValue) {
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
              if (localValue2 = prevValue.sent, (localValue3 = localValue2 && localValue2.data) && Number(localValue3.code) === 0) {
                prevValue.next = 11;
                break;
              }
              throw new Error(localValue3 && localValue3.error ? localValue3.error : componentInstance.$t("customReport.operationFailed"));
            case 11:
              if (localValue === componentInstance.requestGeneration) {
                prevValue.next = 13;
                break;
              }
              return prevValue.abrupt("return");
            case 13:
              if (componentInstance.tables = Array.isArray(localValue3.tables) ? localValue3.tables : [], localValue4 = componentInstance.tables.find(function (item2) {
                return item2.name === componentInstance.value.externalTable;
              }), localValue5 = localValue4 ? localValue4.name : componentInstance.value.externalTable || componentInstance.tables[0] && componentInstance.tables[0].name || "", componentInstance.activeTable = localValue5, localValue5 !== componentInstance.value.externalTable && componentInstance.emitValue({
                externalTable: localValue5,
                externalColumns: [],
                externalDeviceColumn: "",
                externalDataColumn: "",
                externalTimeColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), !localValue5) {
                prevValue.next = 23;
                break;
              }
              return prevValue.next = 21, componentInstance.loadColumns(localValue5, localValue);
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
    changeTable: function (dataValue) {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue6;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (componentInstance2.activeTable = dataValue || "", componentInstance2.emitValue({
                externalTable: dataValue || "",
                externalColumns: [],
                externalDeviceColumn: "",
                externalDataColumn: "",
                externalTimeColumn: "",
                deviceUuids: [],
                dataUuids: []
              }), componentInstance2.fields = [], componentInstance2.deviceValues = [], componentInstance2.dataValues = [], localValue6 = ++componentInstance2.requestGeneration, !dataValue) {
                prevValue2.next = 11;
                break;
              }
              return prevValue2.next = 9, componentInstance2.loadColumns(dataValue, localValue6);
            case 9:
              prevValue2.next = 12;
              break;
            case 11:
              componentInstance2.$emit("fields", []);
            case 12:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2);
      }))();
    },
    loadColumns: function (optionValue) {
      var localValue7 = arguments,
        componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue8, localValue9, localValue10, localValue11, localValue12, localValue13, localValue14, localValue15, localValue16, localValue17, localValue18, localValue19;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return localValue8 = localValue7.length > 1 && void 0 !== localValue7[1] ? localValue7[1] : componentInstance3.requestGeneration, componentInstance3.activeTable = optionValue, componentInstance3.columnsLoading = true, prevValue3.prev = 3, prevValue3.next = 6, customReportApi.customReportDataSourceColumns(componentInstance3.sourceUuid, optionValue);
            case 6:
              if (localValue9 = prevValue3.sent, (localValue10 = localValue9 && localValue9.data) && Number(localValue10.code) === 0) {
                prevValue3.next = 10;
                break;
              }
              throw new Error(localValue10 && localValue10.error ? localValue10.error : componentInstance3.$t("customReport.operationFailed"));
            case 10:
              if (localValue8 === componentInstance3.requestGeneration) {
                prevValue3.next = 12;
                break;
              }
              return prevValue3.abrupt("return");
            case 12:
              return componentInstance3.fields = Array.isArray(localValue10.columns) ? localValue10.columns : [], localValue11 = new Set(componentInstance3.fields.map(function (item3) {
                return item3.name;
              })), localValue12 = (componentInstance3.value.externalColumns || []).filter(function (item4) {
                var findValue = componentInstance3.fields.find(function (item5) {
                  return item5.name === item4;
                });
                return localValue11.has(item4) && findValue && !findValue.filterOnly;
              }), localValue13 = localValue12.length ? localValue12 : componentInstance3.outputFields.map(function (item6) {
                return item6.name;
              }), localValue14 = componentInstance3.fields.find(function (item7) {
                return "datetime" === String(item7.type).toLowerCase() || /time|date/i.test(item7.name);
              }), localValue15 = componentInstance3.fields.find(function (item8) {
                return /device|equipment|asset|machine/i.test(item8.name);
              }), localValue16 = componentInstance3.fields.find(function (item9) {
                return item9.filterOnly;
              }) || componentInstance3.fields.find(function (item10) {
                return /point|tag|data/i.test(item10.name);
              }), localValue17 = localValue11.has(componentInstance3.value.externalTimeColumn) ? componentInstance3.value.externalTimeColumn : localValue14 ? localValue14.name : "", localValue18 = localValue11.has(componentInstance3.value.externalDeviceColumn) ? componentInstance3.value.externalDeviceColumn : localValue15 ? localValue15.name : "", localValue19 = localValue11.has(componentInstance3.value.externalDataColumn) ? componentInstance3.value.externalDataColumn : localValue16 ? localValue16.name : "", componentInstance3.emitValue({
                externalColumns: localValue13,
                externalTimeColumn: localValue17,
                externalDeviceColumn: localValue18,
                externalDataColumn: localValue19
              }), componentInstance3.$emit("fields", componentInstance3.outputFields), prevValue3.next = 26, componentInstance3.loadFilterValues(localValue8, {
                table: optionValue,
                deviceColumn: localValue18,
                dataColumn: localValue19
              });
            case 26:
              prevValue3.next = 31;
              break;
            case 28:
              prevValue3.prev = 28;
              prevValue3.t0 = prevValue3.catch(3);
              localValue8 === componentInstance3.requestGeneration && (componentInstance3.fields = [], componentInstance3.$emit("fields", []), componentInstance3.$message.error(prevValue3.t0.message || componentInstance3.$t("customReport.operationFailed")));
            case 31:
              return prevValue3.prev = 31, localValue8 === componentInstance3.requestGeneration && (componentInstance3.columnsLoading = false), prevValue3.finish(31);
            case 34:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[3, 28, 31, 34]]);
      }))();
    },
    changeColumns: function (inputValue) {
      this.emitValue({
        externalColumns: inputValue || []
      });
    },
    changeMapping: function (resultValue, selectedValue) {
      var computedValue = objectSpread({}, resultValue, selectedValue || "");
      "externalDeviceColumn" === resultValue && (computedValue.deviceUuids = []);
      "externalDataColumn" === resultValue && (computedValue.dataUuids = []);
      this.emitValue(computedValue);
      this.loadFilterValues(this.requestGeneration, {
        deviceColumn: "externalDeviceColumn" === resultValue ? selectedValue : this.value.externalDeviceColumn,
        dataColumn: "externalDataColumn" === resultValue ? selectedValue : this.value.externalDataColumn
      });
    },
    loadFilterValues: function (cellValue) {
      var localValue20 = arguments,
        componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue21, localValue22, localValue23, localValue24, localValue25, localValue26, localValue27, localValue28, localValue29, localValue30;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (localValue22 = (localValue21 = localValue20.length > 1 && void 0 !== localValue20[1] ? localValue20[1] : {}).table || componentInstance4.value.externalTable, localValue23 = void 0 !== localValue21.deviceColumn ? localValue21.deviceColumn : componentInstance4.value.externalDeviceColumn, localValue24 = void 0 !== localValue21.dataColumn ? localValue21.dataColumn : componentInstance4.value.externalDataColumn, localValue22) {
                prevValue4.next = 6;
                break;
              }
              return prevValue4.abrupt("return");
            case 6:
              if (localValue23 || (componentInstance4.deviceValues = []), localValue24 || (componentInstance4.dataValues = []), !localValue23) {
                prevValue4.next = 24;
                break;
              }
              return componentInstance4.deviceValuesLoading = true, prevValue4.prev = 10, prevValue4.next = 13, customReportApi.customReportDataSourceValues(componentInstance4.sourceUuid, localValue22, localValue23);
            case 13:
              localValue25 = prevValue4.sent;
              localValue26 = localValue25 && localValue25.data;
              cellValue === componentInstance4.requestGeneration && localValue23 === componentInstance4.value.externalDeviceColumn && localValue22 === componentInstance4.value.externalTable && localValue26 && Number(localValue26.code) === 0 && (localValue27 = Array.isArray(componentInstance4.value.deviceUuids) ? componentInstance4.value.deviceUuids : [], componentInstance4.deviceValues = Array.from(new Set([].concat(toConsumableArray(localValue27), toConsumableArray(Array.isArray(localValue26.values) ? localValue26.values : [])))));
              prevValue4.next = 21;
              break;
            case 18:
              prevValue4.prev = 18;
              prevValue4.t0 = prevValue4.catch(10);
              cellValue === componentInstance4.requestGeneration && (componentInstance4.deviceValues = []);
            case 21:
              return prevValue4.prev = 21, cellValue === componentInstance4.requestGeneration && (componentInstance4.deviceValuesLoading = false), prevValue4.finish(21);
            case 24:
              if (!localValue24) {
                prevValue4.next = 40;
                break;
              }
              return componentInstance4.dataValuesLoading = true, prevValue4.prev = 26, prevValue4.next = 29, customReportApi.customReportDataSourceValues(componentInstance4.sourceUuid, localValue22, localValue24);
            case 29:
              localValue28 = prevValue4.sent;
              localValue29 = localValue28 && localValue28.data;
              cellValue === componentInstance4.requestGeneration && localValue24 === componentInstance4.value.externalDataColumn && localValue22 === componentInstance4.value.externalTable && localValue29 && Number(localValue29.code) === 0 && (localValue30 = Array.isArray(componentInstance4.value.dataUuids) ? componentInstance4.value.dataUuids : [], componentInstance4.dataValues = Array.from(new Set([].concat(toConsumableArray(localValue30), toConsumableArray(Array.isArray(localValue29.values) ? localValue29.values : [])))));
              prevValue4.next = 37;
              break;
            case 34:
              prevValue4.prev = 34;
              prevValue4.t1 = prevValue4.catch(26);
              cellValue === componentInstance4.requestGeneration && (componentInstance4.dataValues = []);
            case 37:
              return prevValue4.prev = 37, cellValue === componentInstance4.requestGeneration && (componentInstance4.dataValuesLoading = false), prevValue4.finish(37);
            case 40:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue4, null, [[10, 18, 21, 24], [26, 34, 37, 40]]);
      }))();
    },
    changeValues: function (rowValue, payloadValue) {
      this.emitValue(objectSpread({}, rowValue, payloadValue || []));
    },
    resetSQLState: function () {
      this.sqlState = "";
      this.sqlMessage = "";
    },
    changeMode: function (event) {
      var computedValue2 = "sql" === event.target.value;
      if (computedValue2 !== this.sqlMode) {
        this.requestGeneration += 1;
        this.tablesLoading = false;
        this.columnsLoading = false;
        var stringValue = String(this.value.externalSql || "");
        computedValue2 ? (this.emitValue({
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
    changeSQL: function (eventInfo) {
      this.emitValue({
        externalSql: eventInfo.target.value
      });
      this.resetSQLState();
    },
    runSQLPreview: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue31, localValue32, localValue33, localValue34, localValue35, localValue36;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              if (localValue31 = String(componentInstance5.value.externalSql || "").trim()) {
                prevValue5.next = 4;
                break;
              }
              return componentInstance5.$message.warning(componentInstance5.$t("customReport.externalSqlRequired")), prevValue5.abrupt("return");
            case 4:
              return componentInstance5.sqlPreviewLoading = true, prevValue5.prev = 5, prevValue5.next = 8, customReportApi.customReportDataSourceSQLPreview({
                uuid: componentInstance5.sourceUuid,
                sql: localValue31,
                deviceUuids: Array.isArray(componentInstance5.value.deviceUuids) ? componentInstance5.value.deviceUuids : [],
                dataUuids: Array.isArray(componentInstance5.value.dataUuids) ? componentInstance5.value.dataUuids : []
              });
            case 8:
              if (localValue32 = prevValue5.sent, (localValue33 = localValue32 && localValue32.data) && Number(localValue33.code) === 0) {
                prevValue5.next = 12;
                break;
              }
              throw new Error(localValue33 && localValue33.error ? localValue33.error : componentInstance5.$t("customReport.externalSqlExecuteFailed"));
            case 12:
              localValue34 = Array.isArray(localValue33.columns) ? localValue33.columns : [];
              localValue35 = localValue34.map(function (item11) {
                return {
                  name: item11.name,
                  label: item11.label || item11.name,
                  type: item11.type || "string"
                };
              });
              componentInstance5.fields = localValue35;
              componentInstance5.$emit("fields", localValue35);
              componentInstance5.sqlState = "success";
              localValue36 = Array.isArray(localValue33.rows) ? localValue33.rows.length : 0;
              componentInstance5.sqlMessage = componentInstance5.$t("customReport.externalSqlSuccess", {
                rowCount: localValue36,
                fieldCount: localValue35.length
              });
              prevValue5.next = 27;
              break;
            case 21:
              prevValue5.prev = 21;
              prevValue5.t0 = prevValue5.catch(5);
              componentInstance5.fields = [];
              componentInstance5.$emit("fields", []);
              componentInstance5.sqlState = "error";
              componentInstance5.sqlMessage = prevValue5.t0.message || componentInstance5.$t("customReport.externalSqlExecuteFailed");
            case 27:
              return prevValue5.prev = 27, componentInstance5.sqlPreviewLoading = false, prevValue5.finish(27);
            case 30:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue5, null, [[5, 21, 27, 30]]);
      }))();
    }
  }
};</script>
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
