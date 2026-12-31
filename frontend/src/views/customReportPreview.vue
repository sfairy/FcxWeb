<template>
<div class="report-preview">
  <div class="preview-toolbar">
    <a-button icon="arrow-left" @click="$router.push('/CustomReport')">
      {{ $t('customReport.back') }}</a-button>
      <strong>
        {{ report.name||$t('customReport.previewTitle') }}</strong>
        <a-button icon="filter" @click="openQueryDialog">
          {{ $t('customReport.menuData') }}</a-button>
          <a-button icon="reload" :loading="loading" :disabled="showQueryModal" @click="loadData">
            {{ $t('customReport.previewQuery') }}</a-button>
            <span class="preview-toolbar-divider" aria-hidden="true">
            </span>
            <template v-if="isUniverSchema">
              <a-button :icon="runtimeEditing?'lock':'edit'" @click="toggleRuntimeEditing">
                {{ runtimeEditing?$t('customReport.previewFinishAdjust'):$t('customReport.previewAdjustLayout') }}
              </a-button>
            </template>
            <template v-if="isUniverSchema&amp;&amp;!publishedMode">
              <a-button icon="save" :loading="savingLayout" :disabled="runtimeEditing||!layoutDirty" @click="saveRuntimeLayout">
                {{ $t('customReport.previewSaveLayout') }}</a-button>
              </template>
              <a-dropdown>
                <a-button icon="download" :loading="exporting" :disabled="!canOutput">
                  {{ $t('customReport.previewExportBtn') }}
                  <a-icon type="down">
                  </a-icon>
                </a-button>
                <a-menu slot="overlay" @click="handleExportMenu">
                  <a-menu-item key="xlsx">
                    {{ $t('customReport.previewExportExcel') }}</a-menu-item>
                    <a-menu-item key="csv">
                      {{ $t('customReport.previewExportCSV') }}</a-menu-item>
                      <a-menu-item key="json">
                        {{ $t('customReport.previewExportJSON') }}</a-menu-item>
                        <a-menu-item key="pdf">
                          {{ $t('customReport.previewExportPDF') }}</a-menu-item>
                        </a-menu>
                      </a-dropdown>
                      <a-button icon="printer" :disabled="!canOutput" @click="printReport">
                        {{ $t('customReport.previewPrint') }}</a-button>
                      </div>
                      <a-modal :title="$t('customReport.menuData')" width="min(980px, calc(100vw - 32px))" :footer="null" wrap-class-name="custom-report-dialog" v-model="showQueryModal" @cancel="cancelQueryDialog">
                        <template v-if="parameterDefinitions.length">
                          <div class="preview-parameters">
                            <div class="preview-parameters-title">
                              {{ $t('customReport.runtimeRunParams') }}</div>
                              <div class="preview-parameters-grid">
                                <template v-for="item in parameterDefinitions">
                                  <div class="preview-parameter" :key="item.name">
                                    <span class="preview-parameter-label">
                                      {{ item.label||item.name }}
                                      <template v-if="item.required">
                                        <em>
                                          *</em>
                                        </template>
                                      </span>
                                      <template v-if="item.options&amp;&amp;item.options.length">
                                        <a-select class="preview-parameter-control" size="small" allow-clear="" :mode="'multiselect'===String(item.type||'').toLowerCase()?'multiple':void 0" v-model="parameters[item.name]">
                                          <template v-for="item in item.options">
                                            <a-select-option :value="void 0!==item.value?item.value:item" :key="String(void 0!==item.value?item.value:item)">
                                              {{ void 0!==item.label?item.label:item }}</a-select-option>
                                            </template>
                                          </a-select>
                                        </template>
                                        <template v-else>
                                          <template v-if="'boolean'===String(item.type||'').toLowerCase()">
                                            <a-switch size="small" v-model="parameters[item.name]">
                                            </a-switch>
                                          </template>
                                          <template v-else>
                                            <template v-if="['number','integer','float'].includes(String(item.type||'').toLowerCase())">
                                              <a-input-number class="preview-parameter-control" size="small" v-model="parameters[item.name]">
                                              </a-input-number>
                                            </template>
                                            <template v-else>
                                              <template v-if="['date','datetime','date-time'].includes(String(item.type||'').toLowerCase())">
                                                <a-date-picker class="preview-parameter-control" size="small" :show-time="'date'!==String(item.type||'').toLowerCase()" :value-format="'date'===String(item.type||'').toLowerCase()?'YYYY-MM-DD':'YYYY-MM-DD HH:mm:ss'" v-model="parameters[item.name]">
                                                </a-date-picker>
                                              </template>
                                              <template v-else>
                                                <a-input class="preview-parameter-control" size="small" v-model="parameters[item.name]">
                                                </a-input>
                                              </template>
                                            </template>
                                          </template>
                                        </template>
                                      </div>
                                    </template>
                                  </div>
                                </div>
                              </template>
                              <div class="preview-filters">
                                <report-query-controls :dataset="dataset" v-model="query">
                                </report-query-controls>
                              </div>
                              <template v-if="isExternalDataset">
                                <custom-report-external-controls :dataset="dataset" v-model="query" @fields="(event) => { fieldCatalog=event; }">
                                </custom-report-external-controls>
                              </template>
                              <template v-if="isUniverSchema||isExternalDataset">
                                <div class="preview-aggregation">
                                  <div class="preview-aggregate-control">
                                    <label>
                                      {{ $t('customReport.previewGroupBy') }}</label>
                                      <a-select size="small" :disabled="'none'===query.aggregate" v-model="query.groupBy">
                                        <a-select-option value="none">
                                          {{ $t('customReport.groupByNone') }}</a-select-option>
                                          <a-select-option value="device">
                                            {{ $t('customReport.previewGroupByDevice') }}</a-select-option>
                                            <a-select-option value="data">
                                              {{ $t('customReport.previewGroupByData') }}</a-select-option>
                                              <a-select-option value="hour">
                                                {{ $t('customReport.groupByHour') }}</a-select-option>
                                                <a-select-option value="day">
                                                  {{ $t('customReport.groupByDay') }}</a-select-option>
                                                </a-select>
                                              </div>
                                              <div class="preview-aggregate-control">
                                                <label>
                                                  {{ $t('customReport.previewAggregate') }}</label>
                                                  <a-select size="small" v-model="query.aggregate">
                                                    <a-select-option value="none">
                                                      {{ $t('customReport.previewDetail') }}</a-select-option>
                                                      <a-select-option value="count">
                                                        {{ $t('customReport.aggregateCount') }}</a-select-option>
                                                        <a-select-option value="sum">
                                                          {{ $t('customReport.aggregateSum') }}</a-select-option>
                                                          <a-select-option value="avg">
                                                            {{ $t('customReport.aggregateAvg') }}</a-select-option>
                                                            <a-select-option value="min">
                                                              {{ $t('customReport.aggregateMin') }}</a-select-option>
                                                              <a-select-option value="max">
                                                                {{ $t('customReport.aggregateMax') }}</a-select-option>
                                                                <a-select-option value="first">
                                                                  {{ $t('customReport.aggregateFirst') }}</a-select-option>
                                                                  <a-select-option value="last">
                                                                    {{ $t('customReport.aggregateLast') }}</a-select-option>
                                                                    <a-select-option value="delta">
                                                                      {{ $t('customReport.previewAggregateDelta') }}</a-select-option>
                                                                    </a-select>
                                                                  </div>
                                                                  <div class="preview-aggregate-control">
                                                                    <label>
                                                                      {{ $t('customReport.previewAggregateField') }}</label>
                                                                      <a-select size="small" :disabled="'none'===query.aggregate||'count'===query.aggregate" v-model="query.aggregateField">
                                                                        <template v-for="item in numericFields">
                                                                          <a-select-option :value="item.name" :key="item.name">
                                                                            {{ item.label||item.name }}</a-select-option>
                                                                          </template>
                                                                        </a-select>
                                                                      </div>
                                                                    </div>
                                                                  </template>
                                                                  <div class="query-modal-footer">
                                                                    <span>
                                                                      {{ queryStatus }}</span>
                                                                      <div class="query-modal-actions">
                                                                        <a-button @click="cancelQueryDialog">
                                                                          {{ $t('customReport.cancel') }}</a-button>
                                                                          <a-button type="primary" icon="reload" :loading="loading" @click="applyQueryDialog">
                                                                            {{ $t('customReport.previewQueryData') }}</a-button>
                                                                          </div>
                                                                        </div>
                                                                      </a-modal>
                                                                      <div class="preview-query-status" :aria-live="loading?'off':'polite'">
                                                                        {{ queryStatus }}</div>
                                                                        <template v-if="queryError">
                                                                          <a-alert class="preview-result-alert" type="error" show-icon="" :message="queryError">
                                                                          </a-alert>
                                                                        </template>
                                                                        <template v-else>
                                                                          <template v-if="queryTruncated">
                                                                            <a-alert class="preview-result-alert" type="warning" show-icon="" :message="$t('customReport.previewQueryTruncated')">
                                                                            </a-alert>
                                                                          </template>
                                                                          <template v-else>
                                                                            <template v-if="queryDirty">
                                                                              <a-alert class="preview-result-alert" type="info" show-icon="" :message="$t('customReport.previewQueryDirty')">
                                                                              </a-alert>
                                                                            </template>
                                                                          </template>
                                                                        </template>
                                                                        <div class="preview-page">
                                                                          <template v-if="isBandSchema">
                                                                            <section class="preview-band preview-header-band">
                                                                              <h1>
                                                                                {{ header.title||report.name }}</h1>
                                                                                <template v-if="header.subtitle">
                                                                                  <p>
                                                                                    {{ header.subtitle }}</p>
                                                                                  </template>
                                                                                </section>
                                                                                <section class="preview-band detail-preview-band">
                                                                                  <template v-if="detailColumns.length">
                                                                                    <table class="preview-table">
                                                                                      <thead>
                                                                                        <tr>
                                                                                          <template v-for="item in detailColumns">
                                                                                            <th :style="{width:''.concat(item.width,'px'),textAlign:item.align}" :key="item.id">
                                                                                              {{ item.label||item.field }}</th>
                                                                                            </template>
                                                                                          </tr>
                                                                                        </thead>
                                                                                        <tbody>
                                                                                          <template v-for="item in rows">
                                                                                            <tr :key="item._row">
                                                                                              <template v-for="item in detailColumns">
                                                                                                <td :style="{textAlign:item.align}" :key="''.concat(item._row,'-').concat(item.id)">
                                                                                                  {{ formatValue(item[item.field]) }}</td>
                                                                                                </template>
                                                                                              </tr>
                                                                                            </template>
                                                                                            <template v-if="!(rows.length)">
                                                                                              <tr>
                                                                                                <td class="empty-cell" :colspan="detailColumns.length">
                                                                                                  {{ $t('customReport.noData') }}</td>
                                                                                                </tr>
                                                                                              </template>
                                                                                            </tbody>
                                                                                          </table>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <a-empty :description="$t('customReport.previewNoDetailFields')">
                                                                                          </a-empty>
                                                                                        </template>
                                                                                      </section>
                                                                                      <template v-if="footer.text">
                                                                                        <section class="preview-band preview-footer-band">
                                                                                          {{ footer.text }}</section>
                                                                                        </template>
                                                                                      </template>
                                                                                      <template v-else>
                                                                                        <template v-if="isUniverSchema">
                                                                                          <section class="univer-preview">
                                                                                            <div class="univer-preview-stage">
                                                                                              <div class="univer-preview-container" ref="univerPreviewContainer">
                                                                                              </div>
                                                                                              <div class="univer-preview-overlay" ref="univerPreviewOverlay">
                                                                                              </div>
                                                                                            </div>
                                                                                            <template v-if="!(univerReady||loading)">
                                                                                              <a-empty :description="$t('customReport.previewNoContent')">
                                                                                              </a-empty>
                                                                                            </template>
                                                                                          </section>
                                                                                        </template>
                                                                                        <template v-else>
                                                                                          <template v-if="staticCells.length">
                                                                                            <div class="report-sheet" :style="sheetStyle">
                                                                                              <template v-for="item in staticCells">
                                                                                                <div class="report-cell" :style="cellStyle(item)" :key="item.key">
                                                                                                  <template v-if="'line'===item.type">
                                                                                                    <span class="cell-line">
                                                                                                    </span>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                    <span>
                                                                                                      {{ renderCell(item) }}</span>
                                                                                                    </template>
                                                                                                  </div>
                                                                                                </template>
                                                                                              </div>
                                                                                            </template>
                                                                                            <template v-if="legacyColumns.length">
                                                                                              <a-table bordered="" size="small" :columns="legacyColumns" :data-source="rows" row-key="_row">
                                                                                              </a-table>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                              <template v-if="!(staticCells.length)">
                                                                                                <a-empty :description="$t('customReport.previewNoContent')">
                                                                                                </a-empty>
                                                                                              </template>
                                                                                            </template>
                                                                                          </template>
                                                                                        </template>
                                                                                      </div>
                                                                                    </div>
</template>

<script>import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import typeofValue from "@babel/runtime/helpers/esm/typeof";
import ReportQueryControlsComponent from "@/components/report/ReportQueryControls.vue";
import CustomReportExternalControlsComponent from "@/components/report/CustomReportExternalControls.vue";
import * as customReportApi from "@/api/services/customReportApi.js";
import * as spreadsheetFormulaEngine from "@/utils/modules/spreadsheetFormulaEngine.js";
import * as chartRangeOptions from "@/utils/modules/chartRangeOptions.js";
import * as historyDataSeries from "@/utils/modules/historyDataSeries.js";
import * as formulaParser from "@/utils/modules/formulaParser.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as reportExcelExporter from "@/utils/modules/reportExcelExporter.js";
function stringResult(itemValue) {
  return String(null == itemValue ? "" : itemValue).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function formattedText(rgbValue) {
  var selectedValue = rgbValue && "object" === typeofValue(rgbValue) ? rgbValue.rgb : rgbValue;
  return "string" == typeof selectedValue ? selectedValue : "";
}
var a2Record = {
    A2: 420,
    A3: 297,
    A4: 210,
    A5: 148,
    A6: 105,
    Letter: 216
  },
  a2Record2 = {
    A2: 594,
    A3: 420,
    A4: 297,
    A5: 210,
    A6: 148,
    Letter: 279
  };
function keysResult(columnDataValue) {
  var selectedValue2 = columnDataValue && columnDataValue.columnData ? columnDataValue.columnData : {},
    localValue = -1;
  return Object.keys(columnDataValue && columnDataValue.cellData ? columnDataValue.cellData : {}).forEach(function (item) {
    Object.keys(columnDataValue.cellData[item] || {}).forEach(function (item2) {
      localValue = Math.max(localValue, Number(item2));
    });
  }), Object.keys(selectedValue2).forEach(function (item3) {
    localValue = Math.max(localValue, Number(item3));
  }), (Array.isArray(columnDataValue && columnDataValue.mergeData) ? columnDataValue.mergeData : []).forEach(function (item4) {
    localValue = Math.max(localValue, Number(item4.endColumn));
  }), localValue < 0 ? [] : Array.from({
    length: localValue + 1
  }, function (currentValue, itemIndex) {
    return Math.max(Number((selectedValue2[itemIndex] || selectedValue2[String(itemIndex)] || {}).w || columnDataValue && columnDataValue.defaultColumnWidth || 120), 48);
  });
}
function functionResult(fieldValue, entryValue) {
  return function (stylesValue, itemIndex2) {
    if (!itemIndex2) return {};
    if ("object" === typeofValue(itemIndex2)) return itemIndex2;
    var selectedValue3 = stylesValue.styles || {};
    return Array.isArray(selectedValue3) ? selectedValue3[Number(itemIndex2)] || {} : selectedValue3[itemIndex2] || selectedValue3[String(itemIndex2)] || selectedValue3[Number(itemIndex2)] || {};
  }(fieldValue, entryValue);
}
function keysResult2(dataValue, optionValue, inputValue, resultValue) {
  var computedValue = extendsHelper(extendsHelper(extendsHelper({}, functionResult(dataValue, resultValue)), functionResult(dataValue, inputValue)), functionResult(dataValue, optionValue)),
    itemList = [],
    selectedValue4 = computedValue.ff || computedValue.eastAsiaFontFamily,
    computedValue2 = formattedText(computedValue.cl),
    computedValue3 = formattedText(computedValue.bg),
    memberValue = {
      1: "left",
      2: "center",
      3: "right"
    }[computedValue.ht],
    memberValue2 = {
      1: "top",
      2: "middle",
      3: "bottom"
    }[computedValue.vt];
  selectedValue4 && itemList.push("font-family:".concat(stringResult(selectedValue4)));
  computedValue.fs && itemList.push("font-size:".concat(Number(computedValue.fs), "pt"));
  computedValue.bl === 1 && itemList.push("font-weight:700");
  computedValue.it === 1 && itemList.push("font-style:italic");
  computedValue2 && itemList.push("color:".concat(stringResult(computedValue2)));
  computedValue3 && itemList.push("background-color:".concat(stringResult(computedValue3)));
  memberValue && itemList.push("text-align:".concat(memberValue));
  memberValue2 && itemList.push("vertical-align:".concat(memberValue2));
  computedValue.tb === 3 && itemList.push("white-space:normal;word-break:break-word");
  computedValue.ul && computedValue.ul.s === 1 && itemList.push("text-decoration:underline");
  computedValue.st && computedValue.st.s === 1 && itemList.push("text-decoration:line-through");
  var tRecord = {
    t: "top",
    r: "right",
    b: "bottom",
    l: "left"
  };
  return Object.keys(tRecord).forEach(function (item5) {
    var selectedValue5 = computedValue.bd && computedValue.bd[item5];
    if (selectedValue5 && selectedValue5.s) {
      var selectedValue6 = formattedText(selectedValue5.cl) || "#d9dfe8";
      itemList.push("border-".concat(tRecord[item5], ":1px solid ").concat(stringResult(selectedValue6)));
    }
  }), itemList.join(";");
}
function resolveValue(vValue) {
  return vValue ? Object.prototype.hasOwnProperty.call(vValue, "v") && null !== vValue.v && void 0 !== vValue.v ? "object" === typeofValue(vValue.v) ? JSON.stringify(vValue.v) : String(vValue.v) : vValue.p && vValue.p.body && "string" == typeof vValue.p.body.dataStream ? vValue.p.body.dataStream.replace(/\r\n$/, "") : vValue.f || "" : "";
}
function numberResult(rowHeaderValue, freeformValue, cellValue, rowValue, payloadValue, valueA) {
  var selectedValue7 = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
  if (!freeformValue || freeformValue.freeform) {
    if (!freeformValue) return "left:0;top:0;width:".concat(payloadValue, "px;height:").concat(valueA, "px");
    var maxValue = Math.max(Number(rowHeaderValue.rowHeader && rowHeaderValue.rowHeader.width) || 46, 0),
      maxValue2 = Math.max(Number(rowHeaderValue.columnHeader && rowHeaderValue.columnHeader.height) || 20, 0),
      computedValue4 = Number(freeformValue.left) - maxValue,
      computedValue5 = Number(freeformValue.top) - maxValue2,
      selectedValue8 = Number(freeformValue.width) || payloadValue,
      selectedValue9 = Number(freeformValue.height) || valueA;
    return "left:".concat(computedValue4, "px;top:").concat(computedValue5, "px;width:").concat(selectedValue8, "px;height:").concat(selectedValue9, "px");
  }
  var selectedValue10 = rowHeaderValue.rowData || {},
    selectedValue11 = rowHeaderValue.columnData || {},
    maxValue3 = Math.max(Number(freeformValue.row) || 0, 0),
    maxValue4 = Math.max(Number(cellValue) || 0, 0);
  !selectedValue7 && maxValue3 > maxValue4 && (maxValue3 += Math.max((Number(rowValue) || 1) - 1, 0));
  for (var maxValue5 = Math.max(Number(freeformValue.column) || 0, 0), maxValue6 = Math.max(Number(freeformValue.rowSpan) || 1, 1), maxValue7 = Math.max(Number(freeformValue.columnSpan) || 1, 1), handleAction = function (valueB) {
      var selectedValue14 = selectedValue10[valueB] || selectedValue10[String(valueB)] || {};
      return Number(selectedValue14.hd) === 1 ? 0 : Math.max(Number(selectedValue14.h || rowHeaderValue.defaultRowHeight) || 28, 1);
    }, handleAction2 = function (valueC) {
      return Math.max(Number((selectedValue11[valueC] || {}).w || rowHeaderValue.defaultColumnWidth) || 120, 1);
    }, numericValue = 0, numericValue2 = 0, numericValue3 = 0, numericValue4 = 0, numericValue5 = 0; numericValue5 < maxValue3; numericValue5 += 1) numericValue += handleAction(numericValue5);
  for (var numericValue6 = 0; numericValue6 < maxValue6; numericValue6 += 1) numericValue3 += handleAction(maxValue3 + numericValue6);
  for (var numericValue7 = 0; numericValue7 < maxValue5; numericValue7 += 1) numericValue2 += handleAction2(numericValue7);
  for (var numericValue8 = 0; numericValue8 < maxValue7; numericValue8 += 1) numericValue4 += handleAction2(maxValue5 + numericValue8);
  var selectedValue12 = Number(freeformValue.width) || numericValue4 || payloadValue,
    selectedValue13 = Number(freeformValue.height) || numericValue3 || valueA;
  return "left:".concat(numericValue2, "px;top:").concat(numericValue, "px;width:").concat(selectedValue12, "px;height:").concat(selectedValue13, "px");
}
export default {
  name: "CustomReportPreview",
  components: {
    ReportQueryControls: ReportQueryControlsComponent,
    CustomReportExternalControls: CustomReportExternalControlsComponent
  },
  data: function () {
    return {
      report: {},
      schema: {},
      fieldCatalog: [],
      rawRows: [],
      rows: [],
      dataset: "history",
      loading: false,
      exporting: false,
      runtimeEditing: false,
      savingLayout: false,
      refreshTimer: null,
      univerPreviewEditor: null,
      univerReady: false,
      previewGeneration: 0,
      reportLoaded: false,
      reportLoadingPromise: null,
      reportLoadGeneration: 0,
      dataGeneration: 0,
      viewActive: true,
      loadedReportKey: "",
      dataLoaded: false,
      queryError: "",
      queryTruncated: false,
      sourceRows: 0,
      resultSignature: "",
      runtimeWorkbook: null,
      runtimeLayoutSnapshot: null,
      runtimeLayoutBaseline: "",
      showQueryModal: false,
      queryDialogSnapshot: null,
      query: {
        deviceUuids: [],
        dataUuids: [],
        range: "last24h",
        limit: 200,
        groupBy: "none",
        aggregate: "none",
        aggregateField: "dataValue",
        sampleIntervalSeconds: 0
      },
      parameters: {}
    };
  },
  computed: {
    queryDirty: function () {
      return this.dataLoaded && this.resultSignature !== JSON.stringify([this.query, this.parameters]);
    },
    canOutput: function () {
      return this.dataLoaded && !this.loading && !this.queryError && !this.queryDirty && !this.exporting;
    },
    queryStatus: function () {
      if (this.loading) return this.$t("customReport.previewQuerying");
      if (this.queryError) return this.$t("customReport.previewQueryFailed");
      if (!this.dataLoaded) return this.$t("customReport.previewNotQueried");
      var selectedValue15 = this.queryTruncated ? this.$t("customReport.previewLoadedPartial") : this.$t("customReport.previewLoadedComplete"),
        derivedList = "".concat(selectedValue15, "：").concat(this.rows.length, " ").concat(this.$t("customReport.previewRows"));
      return this.sourceRows > this.rows.length && (derivedList += "，".concat(this.$t("customReport.previewFromSource"), " ").concat(this.sourceRows, " ").concat(this.$t("customReport.previewRecords"))), derivedList;
    },
    numericFields: function () {
      return this.fields.filter(function (item6) {
        return ["number", "numeric", "integer", "float"].includes(String(item6.type).toLowerCase());
      });
    },
    parameterDefinitions: function () {
      var componentInstance = this,
        selectedValue16 = this.schema.parameters || this.schema.parameterDefinitions || [];
      return Array.isArray(selectedValue16) ? selectedValue16.filter(function (item7) {
        return item7 && item7.name;
      }).map(function (item8) {
        return extendsHelper(extendsHelper({}, item8), {}, {
          options: componentInstance.normaliseParameterOptions(item8.options)
        });
      }) : selectedValue16 && "object" === typeofValue(selectedValue16) ? Object.keys(selectedValue16).map(function (item9) {
        var item9Value = selectedValue16[item9];
        return item9Value && "object" === typeofValue(item9Value) && !Array.isArray(item9Value) ? extendsHelper(extendsHelper({}, item9Value), {}, {
          name: item9,
          options: componentInstance.normaliseParameterOptions(item9Value.options)
        }) : {
          name: item9,
          label: item9,
          default: item9Value,
          options: []
        };
      }) : [];
    },
    fields: function () {
      return Array.isArray(this.schema.datasetFields) ? this.schema.datasetFields : this.fieldCatalog.length ? this.fieldCatalog : this.schema.bindings && this.schema.bindings.fields || [];
    },
    isBandSchema: function () {
      return Number(this.schema.version) >= 2 && !(!this.schema.bands || !this.schema.bands.detail);
    },
    isUniverSchema: function () {
      return "univer" === this.schema.editor && !!this.schema.workbook;
    },
    publishedMode: function () {
      return "published" === this.$route.query.mode;
    },
    layoutDirty: function () {
      if (!this.runtimeLayoutSnapshot || !this.runtimeLayoutBaseline) return false;
      try {
        return JSON.stringify(this.runtimeLayoutSnapshot) !== this.runtimeLayoutBaseline;
      } catch (localValue2) {
        return true;
      }
    },
    isExternalDataset: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    header: function () {
      return extendsHelper(extendsHelper({}, {
        title: "",
        subtitle: ""
      }), this.schema.bands && this.schema.bands.pageHeader || {});
    },
    footer: function () {
      return extendsHelper(extendsHelper({}, {
        text: ""
      }), this.schema.bands && this.schema.bands.pageFooter || {});
    },
    detailColumns: function () {
      return this.isBandSchema && ((this.schema.bands || {}).detail || {}).columns || [];
    },
    staticCells: function () {
      return (this.schema.cells || []).filter(function (item10) {
        return "field" !== item10.type;
      });
    },
    sheetStyle: function () {
      var selectedValue17 = this.schema.page || {};
      return {
        gridTemplateColumns: "repeat(".concat(selectedValue17.columns || 12, ", ").concat(selectedValue17.colWidth || 120, "px)"),
        gridTemplateRows: "repeat(".concat(selectedValue17.rows || 22, ", ").concat(selectedValue17.rowHeight || 28, "px)")
      };
    },
    legacyColumns: function () {
      return (this.schema.cells || []).filter(function (item11) {
        return "field" === item11.type && item11.field;
      }).sort(function (leftItem, leftItem2) {
        return leftItem.col - leftItem2.col;
      }).map(function (item12) {
        return {
          title: item12.field,
          dataIndex: item12.field,
          key: "".concat(item12.field, "-").concat(item12.col)
        };
      });
    },
    univerPreview: function () {
      return this.isUniverSchema ? spreadsheetFormulaEngine.getFirstSheetTableModel(this.runtimeSchema(), this.rows) : {
        rows: [],
        columnCount: 0
      };
    },
    exportMatrix: function () {
      var componentInstance2 = this;
      return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.rows) : this.isBandSchema ? [[this.header.title || this.report.name || ""], this.detailColumns.map(function (item13) {
        return item13.label || item13.field;
      })].concat(toConsumableArray(this.rows.map(function (item14) {
        return componentInstance2.detailColumns.map(function (item15) {
          return item14[item15.field];
        });
      }))) : [[this.report.name || ""], this.legacyColumns.map(function (item16) {
        return item16.title;
      })].concat(toConsumableArray(this.rows.map(function (item17) {
        return componentInstance2.legacyColumns.map(function (item18) {
          return item17[item18.dataIndex];
        });
      })));
    }
  },
  mounted: function () {
    this.loadReport();
  },
  activated: function () {
    this.reportLoaded && this.loadReport();
  },
  watch: {
    "$route.params.uuid": function () {
      this.loadReport();
    },
    "$route.query.mode": function () {
      this.loadReport();
    }
  },
  beforeDestroy: function () {
    this.reportLoadGeneration += 1;
    this.dataGeneration += 1;
    this.clearRefreshTimer();
    this.destroyUniverPreview();
  },
  methods: {
    loadReport: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue3, localValue4;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return localValue3 = componentInstance3.reportLoadGeneration + 1, componentInstance3.reportLoadGeneration = localValue3, componentInstance3.dataGeneration += 1, componentInstance3.loading = false, componentInstance3.clearRefreshTimer(), componentInstance3.runtimeEditing = false, componentInstance3.runtimeWorkbook = null, componentInstance3.runtimeLayoutSnapshot = null, componentInstance3.runtimeLayoutBaseline = "", componentInstance3.showQueryModal = false, componentInstance3.queryDialogSnapshot = null, localValue4 = asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
                var localValue5, localValue6, localValue7, localValue8, localValue9;
                return regeneratorRuntime.a().wrap(function (prevValue2) {
                  for (;;) switch (prevValue2.prev = prevValue2.next) {
                    case 0:
                      return componentInstance3.reportLoaded = false, componentInstance3.dataLoaded = false, componentInstance3.queryError = "", componentInstance3.queryTruncated = false, componentInstance3.sourceRows = 0, componentInstance3.resultSignature = "", componentInstance3.rawRows = [], componentInstance3.rows = [], componentInstance3.destroyUniverPreview(), prevValue2.next = 11, customReportApi.customReportTemplate2(componentInstance3.$route.params.uuid);
                    case 11:
                      if (localValue5 = prevValue2.sent, localValue3 === componentInstance3.reportLoadGeneration) {
                        prevValue2.next = 14;
                        break;
                      }
                      return prevValue2.abrupt("return");
                    case 14:
                      componentInstance3.report = localValue5.data && localValue5.data.data ? localValue5.data.data : {};
                      try {
                        componentInstance3.schema = JSON.parse(componentInstance3.report.schema || "{}");
                      } catch (localValue10) {
                        componentInstance3.schema = {};
                      }
                      if ("published" !== componentInstance3.$route.query.mode) {
                        prevValue2.next = 26;
                        break;
                      }
                      return prevValue2.next = 19, customReportApi.customReportTemplate7(componentInstance3.report.uuid);
                    case 19:
                      if (localValue6 = prevValue2.sent, localValue3 === componentInstance3.reportLoadGeneration) {
                        prevValue2.next = 22;
                        break;
                      }
                      return prevValue2.abrupt("return");
                    case 22:
                      if ((localValue7 = localValue6 && localValue6.data) && Number(localValue7.code) === 0 && localValue7.data) {
                        prevValue2.next = 25;
                        break;
                      }
                      throw new Error(componentInstance3.$t("customReport.previewVersionReadFailed"));
                    case 25:
                      componentInstance3.schema = "string" == typeof localValue7.data.schema ? JSON.parse(localValue7.data.schema) : localValue7.data.schema;
                    case 26:
                      return componentInstance3.savedWorkbookSnapshot = "", localValue8 = componentInstance3.schema.datasetOptions || {}, componentInstance3.dataset = componentInstance3.schema.dataset || "history", componentInstance3.initialiseParameters(localValue8), componentInstance3.query = extendsHelper(extendsHelper(extendsHelper({}, componentInstance3.query), localValue8), {}, {
                        deviceUuids: localValue8.deviceUuids || localValue8.deviceUuidsText || [],
                        dataUuids: localValue8.dataUuids || localValue8.dataUuidsText || [],
                        range: localValue8.range || "last24h",
                        limit: Number(localValue8.limit) || 200
                      }), delete componentInstance3.query.deviceUuidsText, delete componentInstance3.query.dataUuidsText, prevValue2.prev = 33, prevValue2.next = 36, customReportApi.customReportDatasetFields(componentInstance3.dataset, {
                        table: componentInstance3.query.externalTable
                      });
                    case 36:
                      localValue9 = prevValue2.sent;
                      componentInstance3.fieldCatalog = localValue9.data && Array.isArray(localValue9.data.fields) ? localValue9.data.fields : [];
                      prevValue2.next = 43;
                      break;
                    case 40:
                      prevValue2.prev = 40;
                      prevValue2.t0 = prevValue2.catch(33);
                      componentInstance3.fieldCatalog = [];
                    case 43:
                      if (localValue3 === componentInstance3.reportLoadGeneration) {
                        prevValue2.next = 45;
                        break;
                      }
                      return prevValue2.abrupt("return");
                    case 45:
                      return prevValue2.next = 47, componentInstance3.loadData();
                    case 47:
                      if (localValue3 === componentInstance3.reportLoadGeneration) {
                        prevValue2.next = 49;
                        break;
                      }
                      return prevValue2.abrupt("return");
                    case 49:
                      componentInstance3.scheduleRefresh();
                      componentInstance3.reportLoaded = true;
                    case 51:
                    case "end":
                      return prevValue2.stop();
                  }
                }, resolveValue3, null, [[33, 40]]);
              }))(), componentInstance3.reportLoadingPromise = localValue4, prevValue.prev = 13, prevValue.next = 16, localValue4;
            case 16:
              prevValue.next = 21;
              break;
            case 18:
              prevValue.prev = 18;
              prevValue.t0 = prevValue.catch(13);
              componentInstance3.$message.error(componentInstance3.$t("customReport.previewLoadFailed"));
            case 21:
              return prevValue.prev = 21, componentInstance3.reportLoadingPromise === localValue4 && (componentInstance3.reportLoadingPromise = null), prevValue.finish(21);
            case 24:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue2, null, [[13, 18, 21, 24]]);
      }))();
    },
    normaliseParameterOptions: function (mapValue) {
      return Array.isArray(mapValue) ? mapValue.map(function (item19) {
        return item19 && "object" === typeofValue(item19) ? item19 : {
          value: item19,
          label: item19
        };
      }) : [];
    },
    initialiseParameters: function () {
      var selectedValue18 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        resultRecord = {};
      this.parameterDefinitions.forEach(function (item20) {
        var selectedValue19 = void 0 !== selectedValue18[item20.name] ? selectedValue18[item20.name] : void 0 !== item20.defaultValue ? item20.defaultValue : void 0 !== item20.default ? item20.default : item20.value;
        "multiselect" === String(item20.type || "").toLowerCase() && "string" == typeof selectedValue19 ? resultRecord[item20.name] = selectedValue19.split(/[,，\n]/).map(function (item21) {
          return item21.trim();
        }).filter(Boolean) : resultRecord[item20.name] = void 0 === selectedValue19 ? "boolean" !== String(item20.type || "").toLowerCase() && "" : selectedValue19;
      });
      this.parameters = resultRecord;
    },
    parameterizedQuery: function () {
      var componentInstance4 = this;
      return Object.keys(this.parameters || {}).reduce(function (accumulator, currentItem) {
        var currentItemValue = componentInstance4.parameters[currentItem];
        return null == currentItemValue || "" === currentItemValue ? accumulator : extendsHelper(extendsHelper({}, accumulator), {}, objectSpread({}, currentItem, currentItemValue));
      }, extendsHelper({}, this.query));
    },
    openQueryDialog: function () {
      this.queryDialogSnapshot = {
        query: JSON.parse(JSON.stringify(this.query)),
        parameters: JSON.parse(JSON.stringify(this.parameters))
      };
      this.showQueryModal = true;
    },
    cancelQueryDialog: function () {
      this.loading && (this.dataGeneration += 1, this.loading = false);
      this.queryDialogSnapshot && (this.query = this.queryDialogSnapshot.query, this.parameters = this.queryDialogSnapshot.parameters);
      this.queryDialogSnapshot = null;
      this.showQueryModal = false;
    },
    applyQueryDialog: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue11;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return localValue11 = componentInstance5.queryDialogSnapshot, prevValue3.next = 3, componentInstance5.loadData();
            case 3:
              if (prevValue3.t0 = prevValue3.sent, !prevValue3.t0) {
                prevValue3.next = 6;
                break;
              }
              prevValue3.t0 = componentInstance5.queryDialogSnapshot === localValue11;
            case 6:
              if (!prevValue3.t0) {
                prevValue3.next = 9;
                break;
              }
              componentInstance5.queryDialogSnapshot = null;
              componentInstance5.showQueryModal = false;
            case 9:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue4);
      }))();
    },
    destroyUniverPreview: function () {
      this.previewGeneration += 1;
      this.univerPreviewEditor && (this.univerPreviewEditor.destroy(), this.univerPreviewEditor = null);
      this.univerReady = false;
    },
    mountUniverPreview: function () {
      var componentInstance6 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue12, localValue13, localValue14, localValue15;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (componentInstance6.isUniverSchema) {
                prevValue4.next = 2;
                break;
              }
              return prevValue4.abrupt("return");
            case 2:
              return prevValue4.next = 4, componentInstance6.$nextTick();
            case 4:
              if (componentInstance6.$refs.univerPreviewContainer) {
                prevValue4.next = 6;
                break;
              }
              return prevValue4.abrupt("return");
            case 6:
              return localValue12 = componentInstance6.previewGeneration + 1, componentInstance6.previewGeneration = localValue12, componentInstance6.univerPreviewEditor && (componentInstance6.univerPreviewEditor.destroy(), componentInstance6.univerPreviewEditor = null), componentInstance6.univerReady = false, componentInstance6.$refs.univerPreviewContainer.innerHTML = "", prevValue4.prev = 11, prevValue4.next = 14, Promise.resolve(module_447a);
            case 14:
              return localValue13 = prevValue4.sent, localValue14 = localValue13.createReportPreview, prevValue4.next = 18, localValue14(componentInstance6.$refs.univerPreviewContainer, componentInstance6.runtimeLayoutSnapshot || componentInstance6.runtimeWorkbook ? extendsHelper(extendsHelper(extendsHelper({}, componentInstance6.schema), componentInstance6.runtimeLayoutSnapshot || {}), {}, {
                workbook: componentInstance6.runtimeWorkbook || componentInstance6.runtimeLayoutSnapshot && componentInstance6.runtimeLayoutSnapshot.workbook || componentInstance6.schema.workbook,
                previewExpanded: true
              }) : componentInstance6.schema, componentInstance6.rows, {
                overlayContainer: componentInstance6.$refs.univerPreviewOverlay,
                editable: componentInstance6.runtimeEditing,
                onWarn: function (valueD) {
                  return componentInstance6.$message.warning(String(valueD || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
            case 18:
              if (localValue15 = prevValue4.sent, localValue12 === componentInstance6.previewGeneration) {
                prevValue4.next = 22;
                break;
              }
              return localValue15.destroy(), prevValue4.abrupt("return");
            case 22:
              componentInstance6.univerPreviewEditor = localValue15;
              componentInstance6.univerReady = true;
              prevValue4.next = 29;
              break;
            case 26:
              prevValue4.prev = 26;
              prevValue4.t0 = prevValue4.catch(11);
              componentInstance6.$message.error(componentInstance6.$t("customReport.previewPreviewLoadFailed"));
            case 29:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue5, null, [[11, 26]]);
      }))();
    },
    cellStyle: function (colValue) {
      return {
        gridColumn: (colValue.col || 0) + 1,
        gridRow: (colValue.row || 0) + 1,
        fontSize: "".concat(colValue.fontSize || 13, "px"),
        textAlign: colValue.align || "left",
        fontWeight: colValue.bold ? 700 : 400,
        color: colValue.color || "#262626",
        background: colValue.background || "#fff"
      };
    },
    renderCell: function (record) {
      return "formula" === record.type ? this.evaluate(record.expression) : record.text || "";
    },
    evaluate: function (valueE) {
      var componentInstance7 = this;
      return valueE ? formulaParser.evaluateFormulaExpression(valueE, extendsHelper(extendsHelper({}, formulaParser.createFieldDisplayResolver(this.rows, Number(this.schema.bindings && this.schema.bindings.detailRow) || 2, {
        identityFields: [(this.schema.datasetOptions || {}).externalDataColumn]
      })), {}, {
        getName: function (valueF) {
          var execValue = /^(?:param|parameters)\.(.+)$/i.exec(String(valueF || ""));
          if (execValue) {
            var findValue = Object.keys(componentInstance7.parameters || {}).find(function (item22) {
              return item22.toLowerCase() === execValue[1].toLowerCase();
            });
            return void 0 === findValue ? "#NAME?" : componentInstance7.parameters[findValue];
          }
          return componentInstance7.rows.map(function (item23) {
            return item23[valueF];
          }).filter(function (item24) {
            return null != item24 && "" !== item24;
          });
        }
      })) : "";
    },
    formatValue: function (toLocaleStringValue) {
      return null == toLocaleStringValue || "" === toLocaleStringValue ? "-" : "object" === typeofValue(toLocaleStringValue) ? toLocaleStringValue instanceof Date ? toLocaleStringValue.toLocaleString() : JSON.stringify(toLocaleStringValue) : String(toLocaleStringValue);
    },
    toggleRuntimeEditing: function () {
      var componentInstance8 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue6() {
        var localValue16;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              if (componentInstance8.runtimeEditing) {
                prevValue5.next = 13;
                break;
              }
              return componentInstance8.runtimeWorkbook = JSON.parse(JSON.stringify(componentInstance8.schema.workbook)), componentInstance8.runtimeLayoutSnapshot = JSON.parse(JSON.stringify(componentInstance8.schema)), componentInstance8.runtimeEditing = true, prevValue5.next = 6, componentInstance8.mountUniverPreview();
            case 6:
              return prevValue5.next = 8, componentInstance8.captureRuntimeLayout();
            case 8:
              return localValue16 = prevValue5.sent, componentInstance8.runtimeLayoutSnapshot = localValue16, componentInstance8.runtimeWorkbook = localValue16.workbook, componentInstance8.runtimeLayoutBaseline = JSON.stringify(localValue16), prevValue5.abrupt("return");
            case 13:
              return prevValue5.next = 15, componentInstance8.captureRuntimeLayout();
            case 15:
              if (componentInstance8.runtimeLayoutSnapshot = prevValue5.sent, componentInstance8.runtimeWorkbook = componentInstance8.runtimeLayoutSnapshot.workbook, componentInstance8.runtimeEditing = !componentInstance8.runtimeEditing, !componentInstance8.isUniverSchema) {
                prevValue5.next = 21;
                break;
              }
              return prevValue5.next = 21, componentInstance8.mountUniverPreview();
            case 21:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue6);
      }))();
    },
    captureRuntimeLayout: function () {
      var componentInstance9 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue17, localValue18, localValue19;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              if (!componentInstance9.univerPreviewEditor || "function" != typeof componentInstance9.univerPreviewEditor.save) {
                prevValue6.next = 6;
                break;
              }
              return prevValue6.next = 3, componentInstance9.univerPreviewEditor.save({
                dataset: componentInstance9.dataset,
                datasetOptions: componentInstance9.schema.datasetOptions,
                parameters: componentInstance9.schema.parameters,
                print: componentInstance9.schema.print,
                runtime: componentInstance9.schema.runtime
              });
            case 3:
              if (!(localValue17 = prevValue6.sent) || !localValue17.workbook) {
                prevValue6.next = 6;
                break;
              }
              return prevValue6.abrupt("return", localValue17);
            case 6:
              return localValue18 = componentInstance9.univerPreviewEditor && componentInstance9.univerPreviewEditor.getWorkbook(), localValue19 = localValue18 && "function" == typeof localValue18.save ? localValue18.save() : componentInstance9.runtimeWorkbook, prevValue6.abrupt("return", extendsHelper(extendsHelper({}, componentInstance9.runtimeLayoutSnapshot || componentInstance9.schema), {}, {
                workbook: localValue19
              }));
            case 9:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue7);
      }))();
    },
    saveRuntimeLayout: function () {
      var componentInstance10 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        var localValue20, localValue21, localValue22;
        return regeneratorRuntime.a().wrap(function (prevValue7) {
          for (;;) switch (prevValue7.prev = prevValue7.next) {
            case 0:
              if (!componentInstance10.savingLayout && !componentInstance10.runtimeEditing && componentInstance10.layoutDirty && !componentInstance10.publishedMode && componentInstance10.report.uuid) {
                prevValue7.next = 2;
                break;
              }
              return prevValue7.abrupt("return");
            case 2:
              return delete (localValue20 = extendsHelper(extendsHelper(extendsHelper({}, componentInstance10.schema), componentInstance10.runtimeLayoutSnapshot || {}), {}, {
                workbook: componentInstance10.runtimeWorkbook
              })).previewExpanded, componentInstance10.savingLayout = true, prevValue7.prev = 5, prevValue7.next = 8, customReportApi.customReportTemplate3(componentInstance10.report.uuid, {
                name: componentInstance10.report.name,
                description: componentInstance10.report.description || "",
                groupUuid: componentInstance10.report.groupUuid || "",
                status: "draft",
                schema: localValue20
              });
            case 8:
              if (localValue21 = prevValue7.sent, (localValue22 = localValue21 && localValue21.data) && Number(localValue22.code) === 0 && localValue22.data) {
                prevValue7.next = 12;
                break;
              }
              throw new Error(localValue22 && (localValue22.error || localValue22.msg) || componentInstance10.$t("customReport.previewLayoutSaveFailed"));
            case 12:
              return componentInstance10.report = localValue22.data, componentInstance10.schema = localValue20, componentInstance10.runtimeWorkbook = null, componentInstance10.runtimeLayoutSnapshot = null, componentInstance10.runtimeLayoutBaseline = "", prevValue7.next = 19, componentInstance10.mountUniverPreview();
            case 19:
              componentInstance10.$message.success(componentInstance10.$t("customReport.previewLayoutSavedAsDraft"));
              prevValue7.next = 25;
              break;
            case 22:
              prevValue7.prev = 22;
              prevValue7.t0 = prevValue7.catch(5);
              componentInstance10.$message.error(prevValue7.t0.message || componentInstance10.$t("customReport.previewLayoutSaveFailed"));
            case 25:
              return prevValue7.prev = 25, componentInstance10.savingLayout = false, prevValue7.finish(25);
            case 28:
            case "end":
              return prevValue7.stop();
          }
        }, resolveValue8, null, [[5, 22, 25, 28]]);
      }))();
    },
    handleExportMenu: function (recordData) {
      "pdf" === recordData.key ? this.printReport() : this.exportReport(recordData.key);
    },
    runtimeSchema: function () {
      if (!this.isUniverSchema) return extendsHelper(extendsHelper({}, this.schema), {}, {
        parameterValues: extendsHelper({}, this.parameters)
      });
      var selectedValue20 = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getWorkbook ? this.univerPreviewEditor.getWorkbook() : null,
        selectedValue21 = selectedValue20 && "function" == typeof selectedValue20.save ? selectedValue20.save() : this.runtimeWorkbook;
      return selectedValue21 ? extendsHelper(extendsHelper({}, this.schema), {}, {
        parameterValues: extendsHelper({}, this.parameters),
        workbook: selectedValue21,
        previewExpanded: true
      }) : extendsHelper(extendsHelper({}, this.schema), {}, {
        parameterValues: extendsHelper({}, this.parameters)
      });
    },
    loadData: function () {
      var componentInstance11 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue23, localValue24, localValue25, localValue26, localValue27, localValue28, localValue29;
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              if (!componentInstance11.loading) {
                prevValue8.next = 2;
                break;
              }
              return prevValue8.abrupt("return", false);
            case 2:
              if (localValue23 = ++componentInstance11.dataGeneration, localValue24 = componentInstance11.parameterizedQuery(), !(localValue25 = componentInstance11.parameterDefinitions.find(function (item25) {
                return item25.required && (void 0 === componentInstance11.parameters[item25.name] || null === componentInstance11.parameters[item25.name] || "" === componentInstance11.parameters[item25.name] || Array.isArray(componentInstance11.parameters[item25.name]) && componentInstance11.parameters[item25.name].length === 0);
              }))) {
                prevValue8.next = 8;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.previewPleaseFill", {
                name: localValue25.label || localValue25.name
              })), prevValue8.abrupt("return", false);
            case 8:
              if (!componentInstance11.isExternalDataset || localValue24.externalTable || localValue24.externalSql) {
                prevValue8.next = 11;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.previewSelectExternalTable")), prevValue8.abrupt("return", false);
            case 11:
              if ("realtime" === componentInstance11.dataset || "custom" !== localValue24.periodType || localValue24.startTime && localValue24.endTime) {
                prevValue8.next = 14;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.previewSelectTimeRange")), prevValue8.abrupt("return", false);
            case 14:
              if (!(localValue24.sampleIntervalSeconds > 0 && localValue24.aggregate && "none" !== localValue24.aggregate)) {
                prevValue8.next = 17;
                break;
              }
              return componentInstance11.$message.warning(componentInstance11.$t("customReport.previewSampleAndAggExclusive")), prevValue8.abrupt("return", false);
            case 17:
              return componentInstance11.loading = true, componentInstance11.queryError = "", prevValue8.prev = 19, prevValue8.next = 22, customReportApi.customReportDatasetPreview(chartRangeOptions.buildChartRangeParams(componentInstance11.dataset, localValue24, {
                range: localValue24.range
              }));
            case 22:
              if (localValue26 = prevValue8.sent, localValue23 === componentInstance11.dataGeneration) {
                prevValue8.next = 25;
                break;
              }
              return prevValue8.abrupt("return");
            case 25:
              if ((localValue27 = localValue26 && localValue26.data) && Number(localValue27.code) === 0) {
                prevValue8.next = 29;
                break;
              }
              throw localValue28 = localValue27 && void 0 !== localValue27.code ? componentInstance11.$t("customReport.previewFailedCode", {
                code: localValue27.code
              }) : "", new Error(localValue28 || componentInstance11.$t("customReport.previewDataQueryFailed"));
            case 29:
              if (Array.isArray(localValue27.rows)) {
                prevValue8.next = 31;
                break;
              }
              throw new Error(componentInstance11.$t("customReport.previewDataQueryNoRows"));
            case 31:
              if (localValue29 = localValue27.rows.map(function (item26, itemIndex3) {
                return extendsHelper(extendsHelper({}, item26), {}, {
                  _row: itemIndex3
                });
              }), !localValue24.aggregate || "none" === localValue24.aggregate || localValue27.aggregated) {
                prevValue8.next = 34;
                break;
              }
              throw new Error(componentInstance11.$t("customReport.previewStatsIncomplete"));
            case 34:
              if (componentInstance11.rawRows = localValue29, componentInstance11.runtimeWorkbook = null, componentInstance11.query = extendsHelper(extendsHelper({}, componentInstance11.query), localValue24), componentInstance11.rows = localValue27.aggregated ? localValue29 : historyDataSeries.buildHistoryDataSeries(localValue29, localValue24), componentInstance11.sourceRows = Number(localValue27.sourceRows) || localValue29.length, componentInstance11.queryTruncated = Boolean(localValue27.truncated || false === localValue27.complete), componentInstance11.dataLoaded = true, componentInstance11.resultSignature = JSON.stringify([componentInstance11.query, componentInstance11.parameters]), !componentInstance11.isUniverSchema) {
                prevValue8.next = 45;
                break;
              }
              return prevValue8.next = 45, componentInstance11.mountUniverPreview();
            case 45:
              return prevValue8.abrupt("return", true);
            case 48:
              if (prevValue8.prev = 48, prevValue8.t0 = prevValue8.catch(19), localValue23 === componentInstance11.dataGeneration) {
                prevValue8.next = 52;
                break;
              }
              return prevValue8.abrupt("return");
            case 52:
              return componentInstance11.rawRows = [], componentInstance11.rows = [], componentInstance11.sourceRows = 0, componentInstance11.queryTruncated = false, componentInstance11.dataLoaded = false, componentInstance11.resultSignature = "", componentInstance11.queryError = prevValue8.t0.message || componentInstance11.$t("customReport.previewDataQueryFailed"), componentInstance11.isUniverSchema && componentInstance11.destroyUniverPreview(), componentInstance11.$message.error(prevValue8.t0.message || componentInstance11.$t("customReport.previewDataLoadFailed")), prevValue8.abrupt("return", false);
            case 62:
              return prevValue8.prev = 62, localValue23 === componentInstance11.dataGeneration && (componentInstance11.loading = false), prevValue8.finish(62);
            case 65:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue9, null, [[19, 48, 62, 65]]);
      }))();
    },
    scheduleRefresh: function () {
      var componentInstance12 = this;
      this.clearRefreshTimer();
      var selectedValue22 = this.schema.runtime || {};
      if (selectedValue22.autoRefresh) {
        var minValue = Math.min(Math.max(Number(selectedValue22.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function () {
          componentInstance12.showQueryModal || componentInstance12.loading || componentInstance12.loadData();
        }, 1000 * minValue);
      }
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    downloadText: function (valueG, valueH, valueJ) {
      var blobInstance = new Blob([valueG], {
          type: valueJ
        }),
        createObjectURLValue = window.URL.createObjectURL(blobInstance),
        createElementValue = document.createElement("a");
      createElementValue.href = createObjectURLValue;
      createElementValue.download = "".concat((this.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".").concat(valueH);
      document.body.appendChild(createElementValue);
      createElementValue.click();
      document.body.removeChild(createElementValue);
      window.setTimeout(function () {
        return window.URL.revokeObjectURL(createObjectURLValue);
      }, 0);
    },
    exportMatrixForText: function () {
      return this.isUniverSchema ? spreadsheetFormulaEngine.flattenSheetRowsToArray(this.runtimeSchema(), this.rows) : this.exportMatrix;
    },
    exportReport: function () {
      var localValue30 = arguments,
        componentInstance13 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10() {
        var localValue31, localValue32, localValue33, localValue34;
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              if (localValue31 = localValue30.length > 0 && void 0 !== localValue30[0] ? localValue30[0] : "xlsx", componentInstance13.exporting = true, prevValue9.prev = 2, localValue32 = componentInstance13.exportMatrixForText(), "json" !== localValue31) {
                prevValue9.next = 8;
                break;
              }
              return componentInstance13.downloadText(JSON.stringify(localValue32, null, 2), "json", "application/json;charset=utf-8"), componentInstance13.$message.success(componentInstance13.$t("customReport.previewJsonExportSuccess")), prevValue9.abrupt("return");
            case 8:
              if ("csv" !== localValue31) {
                prevValue9.next = 13;
                break;
              }
              return localValue33 = localValue32.map(function (item27) {
                return (Array.isArray(item27) ? item27 : [item27]).map(function (item28) {
                  var selectedValue23 = null == item28 ? "" : String(item28);
                  return "\"".concat(selectedValue23.replace(/"/g, "\"\""), "\"");
                }).join(",");
              }).join("\n"), componentInstance13.downloadText("﻿".concat(localValue33), "csv", "text/csv;charset=utf-8"), componentInstance13.$message.success(componentInstance13.$t("customReport.previewCsvExportSuccess")), prevValue9.abrupt("return");
            case 13:
              return prevValue9.next = 15, Promise.resolve(reportExcelExporter);
            case 15:
              if (localValue34 = prevValue9.sent, !componentInstance13.isUniverSchema) {
                prevValue9.next = 21;
                break;
              }
              return prevValue9.next = 19, localValue34.exportReportWorkbook(componentInstance13.report.name || "custom-report", componentInstance13.runtimeSchema(), componentInstance13.rows);
            case 19:
              prevValue9.next = 23;
              break;
            case 21:
              return prevValue9.next = 23, localValue34.exportReportTable(componentInstance13.report.name || "custom-report", componentInstance13.exportMatrix);
            case 23:
              componentInstance13.$message.success(componentInstance13.$t("customReport.previewExportSuccess"));
              prevValue9.next = 29;
              break;
            case 26:
              prevValue9.prev = 26;
              prevValue9.t0 = prevValue9.catch(2);
              componentInstance13.$message.error(componentInstance13.$t("customReport.previewExportFailed"));
            case 29:
              return prevValue9.prev = 29, componentInstance13.exporting = false, prevValue9.finish(29);
            case 32:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue10, null, [[2, 26, 29, 32]]);
      }))();
    },
    printReport: function () {
      var componentInstance14 = this,
        querySelectorValue = this.$el.querySelector(".preview-page"),
        openValue = window.open("", "_blank");
      if (openValue) {
        openValue.opener = null;
        var documentValue = openValue.document;
        documentValue.open();
        documentValue.write("<!doctype html><html><head><meta charset=\"utf-8\"><title></title></head><body></body></html>");
        documentValue.close();
        document.querySelectorAll("link[rel=\"stylesheet\"], style").forEach(function (item29) {
          documentValue.head.appendChild(item29.cloneNode(true));
        });
        var createElementValue2 = documentValue.createElement("style"),
          selectedValue24 = new Set(["A2", "A3", "A4", "A5", "A6", "Letter"]).has(this.schema.print && this.schema.print.paperSize) ? this.schema.print.paperSize : "A4",
          selectedValue25 = this.schema.print && "portrait" === this.schema.print.orientation ? "portrait" : "landscape",
          computedValue6 = function (valueK, itemIndex4) {
            var selectedValue34 = "portrait" === itemIndex4 ? a2Record[valueK] || 210 : a2Record2[valueK] || 297;
            return Math.max(96 * (selectedValue34 - 20) / 25.4, 1);
          }(selectedValue24, selectedValue25);
        createElementValue2.textContent = "\n        @page { size: ".concat(selectedValue24, " ").concat(selectedValue25, "; margin: 0 !important; }\n        html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }\n        .preview-page { min-height: 0 !important; padding: 10mm !important; overflow: visible !important; }\n        .univer-preview, .univer-preview-container { height: auto !important; min-height: 0 !important; overflow: visible !important; }\n        html, body, .print-workbook-table, .print-workbook-table td {\n          -webkit-print-color-adjust: exact !important;\n          print-color-adjust: exact !important;\n        }\n        .print-workbook-table { width: 100%; min-width: 100%; border-collapse: collapse; table-layout: fixed; }\n        .print-workbook-table td { min-height: 28px; padding: 6px 8px; border: 1px solid #d9dfe8; white-space: nowrap; overflow: hidden; }\n        .print-sheet { position: relative; padding: 10mm; overflow: hidden; break-after: page; page-break-after: always; min-height: 100%;}\n        .print-sheet:last-child { break-after: auto; page-break-after: auto; }\n        .print-sheet-inner { position: relative; }\n        .print-chart { margin: 16px 0; break-inside: avoid; page-break-inside: avoid; text-align: center; }\n        .print-chart img { display: block; width: 100%; height: 100%; object-fit: contain; }\n        .print-page-header, .print-page-footer { color: #52606d; font-size: 10pt; text-align: center; padding-left: 10mm; padding-right: 10mm; }\n.print-page-header { padding-top: 6mm; margin-bottom: 6mm; }\n.print-page-footer { margin-top: 6mm; padding-bottom: 6mm; }\n        .print-empty { padding: 24px; color: #8c8c8c; text-align: center; }\n      ");
        documentValue.head.appendChild(createElementValue2);
        var createElementValue3 = documentValue.createElement("div");
        if (this.isUniverSchema) {
          var runtimeSchemaValue = this.runtimeSchema(),
            buildSheetRenderStateValue = spreadsheetFormulaEngine.buildSheetRenderState(runtimeSchemaValue, this.rows),
            selectedValue26 = buildSheetRenderStateValue && Array.isArray(buildSheetRenderStateValue.sheetOrder) && buildSheetRenderStateValue.sheetOrder.length ? buildSheetRenderStateValue.sheetOrder : buildSheetRenderStateValue && buildSheetRenderStateValue.sheets ? Object.keys(buildSheetRenderStateValue.sheets) : [],
            selectedValue27 = Number(runtimeSchemaValue.bindings && runtimeSchemaValue.bindings.detailRow) || 2,
            selectedValue28 = !runtimeSchemaValue.print || false !== runtimeSchemaValue.print.repeatHeader,
            selectedValue29 = Number(runtimeSchemaValue.print && runtimeSchemaValue.print.rowsPerPage) || 0;
          createElementValue3.innerHTML = selectedValue26.length ? selectedValue26.map(function (item30) {
            var item30Value = buildSheetRenderStateValue.sheets[item30];
            if (!item30Value) return "";
            var computedValue8 = function (valueL) {
                return keysResult(valueL).reduce(function (accumulator2, currentItem2) {
                  return accumulator2 + currentItem2;
                }, 0);
              }(item30Value),
              selectedValue35 = computedValue8 > 0 ? computedValue6 / computedValue8 : 1;
            return "<section class=\"print-sheet\" data-sheet-id=\"".concat(stringResult(item30), "\" data-scale=\"").concat(selectedValue35, "\"><div class=\"print-sheet-inner\" style=\"width:").concat(computedValue8, "px\">").concat(function (valueM, itemIndex5) {
              var selectedValue36 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
                selectedValue37 = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
                selectedValue38 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
                selectedValue39 = arguments.length > 5 ? arguments[5] : void 0,
                selectedValue40 = itemIndex5.cellData || {},
                selectedValue41 = itemIndex5.rowData || {},
                selectedValue42 = itemIndex5.columnData || {},
                selectedValue43 = itemIndex5.mergeData || [],
                resultRecord2 = {},
                localValue35 = -1,
                localValue36 = -1;
              if (Object.keys(selectedValue40).forEach(function (item31) {
                var numericValue12 = Number(item31);
                localValue35 = Math.max(localValue35, numericValue12);
                Object.keys(selectedValue40[item31] || {}).forEach(function (item32) {
                  localValue36 = Math.max(localValue36, Number(item32));
                });
              }), Object.keys(selectedValue41).forEach(function (item33) {
                localValue35 = Math.max(localValue35, Number(item33));
              }), Object.keys(selectedValue42).forEach(function (item34) {
                localValue36 = Math.max(localValue36, Number(item34));
              }), selectedValue43.forEach(function (item35) {
                var numericValue13 = Number(item35.startRow),
                  numericValue14 = Number(item35.startColumn),
                  numericValue15 = Number(item35.endRow),
                  numericValue16 = Number(item35.endColumn);
                if (Number.isFinite(numericValue13) && Number.isFinite(numericValue14)) {
                  localValue35 = Math.max(localValue35, numericValue15);
                  localValue36 = Math.max(localValue36, numericValue16);
                  resultRecord2["".concat(numericValue13, ":").concat(numericValue14)] = {
                    rowspan: Math.max(numericValue15 - numericValue13 + 1, 1),
                    colspan: Math.max(numericValue16 - numericValue14 + 1, 1)
                  };
                  for (var localValue37 = numericValue13; localValue37 <= numericValue15; localValue37 += 1) for (var localValue38 = numericValue14; localValue38 <= numericValue16; localValue38 += 1) localValue37 === numericValue13 && localValue38 === numericValue14 || (resultRecord2["".concat(localValue37, ":").concat(localValue38)] = null);
                }
              }), localValue35 < 0 || localValue36 < 0) return "<div class=\"print-empty\">".concat(selectedValue39("customReport.previewTemplateEmpty"), "</div>");
              var computedValue9 = keysResult(itemIndex5);
              if (!computedValue9.length) return "<div class=\"print-empty\">".concat(selectedValue39("customReport.previewTemplateEmpty"), "</div>");
              for (var joinedText = computedValue9.map(function (item36) {
                  return "<col style=\"width:".concat(item36, "px\">");
                }).join(""), itemList3 = [], itemList4 = [], numericValue9 = 0; numericValue9 <= localValue35; numericValue9 += 1) {
                var selectedValue44 = selectedValue41[numericValue9] || selectedValue41[String(numericValue9)] || {};
                if (Number(selectedValue44.hd) !== 1) {
                  for (var selectedValue45 = selectedValue40[numericValue9] || {}, numericValue10 = Number(selectedValue44.h || itemIndex5.defaultRowHeight || 28), itemList5 = [], numericValue11 = 0; numericValue11 <= localValue36; numericValue11 += 1) {
                    var memberValue3 = resultRecord2["".concat(numericValue9, ":").concat(numericValue11)];
                    if (null !== memberValue3) {
                      var selectedValue46 = selectedValue45[numericValue11] || selectedValue45[String(numericValue11)] || {},
                        selectedValue47 = selectedValue42[numericValue11] || selectedValue42[String(numericValue11)] || {},
                        computedValue10 = keysResult2(valueM, selectedValue46.s, selectedValue44.s, selectedValue47.s),
                        selectedValue48 = memberValue3 || {
                          colspan: 1,
                          rowspan: 1
                        },
                        joinedText2 = ["style=\"".concat(computedValue10, "\""), selectedValue48.colspan > 1 ? "colspan=\"".concat(selectedValue48.colspan, "\"") : "", selectedValue48.rowspan > 1 ? "rowspan=\"".concat(selectedValue48.rowspan, "\"") : ""].filter(Boolean).join(" ");
                      itemList5.push("<td ".concat(joinedText2, ">").concat(stringResult(resolveValue(selectedValue46)), "</td>"));
                    }
                  }
                  var computedValue11 = numericValue9 - selectedValue36,
                    selectedValue49 = numericValue9 >= selectedValue36 && selectedValue38 > 0 && computedValue11 > 0 && computedValue11 % selectedValue38 == 0 ? ";break-before:page;page-break-before:always" : "",
                    derivedList2 = "<tr style=\"height:".concat(numericValue10, "px").concat(selectedValue49, "\">").concat(itemList5.join(""), "</tr>");
                  selectedValue37 && numericValue9 < selectedValue36 ? itemList3.push(derivedList2) : itemList4.push(derivedList2);
                }
              }
              return "<table class=\"print-workbook-table\"><colgroup>".concat(joinedText, "</colgroup>").concat(itemList3.length ? "<thead>".concat(itemList3.join(""), "</thead>") : "", "<tbody>").concat(itemList4.join(""), "</tbody></table>");
            }(buildSheetRenderStateValue, item30Value, selectedValue27, selectedValue28, selectedValue29, componentInstance14.$t), "</div></section>");
          }).join("") : "<div class=\"print-empty\">".concat(this.$t("customReport.previewTemplateEmpty"), "</div>");
          var selectedValue30 = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getChartImages ? this.univerPreviewEditor.getChartImages() : [],
            handleAction3 = function (valueN) {
              var selectedValue50 = valueN || selectedValue26[0];
              return selectedValue50 ? createElementValue3.querySelector(".print-sheet[data-sheet-id=\"".concat(stringResult(selectedValue50), "\"] .print-sheet-inner")) : null;
            };
          selectedValue30.forEach(function (item37) {
            if (item37 && item37.dataUrl) {
              var createElementValue6 = documentValue.createElement("div");
              createElementValue6.className = "print-chart";
              var selectedValue51 = item37.sheetId ? buildSheetRenderStateValue.sheets[item37.sheetId] : buildSheetRenderStateValue.sheets[selectedValue26[0]];
              createElementValue6.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValue51 || {}, item37.chart && item37.chart.anchor, selectedValue27, componentInstance14.rows.length, 560, 300, runtimeSchemaValue.previewExpanded));
              var createElementValue7 = documentValue.createElement("img");
              createElementValue7.src = item37.dataUrl;
              createElementValue7.alt = item37.chart && item37.chart.title ? item37.chart.title : "";
              createElementValue6.appendChild(createElementValue7);
              (handleAction3(item37.sheetId) || createElementValue3).appendChild(createElementValue6);
            }
          });
          (this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getImages ? this.univerPreviewEditor.getImages() : []).forEach(function (item38) {
            if (item38 && item38.dataUrl) {
              var createElementValue8 = documentValue.createElement("div");
              createElementValue8.className = "print-chart";
              var selectedValue52 = item38.sheetId || selectedValue26[0],
                selectedValue52Value = buildSheetRenderStateValue.sheets[selectedValue52];
              createElementValue8.style.cssText = "position:absolute;margin:0;".concat(numberResult(selectedValue52Value || {}, item38.anchor, selectedValue27, componentInstance14.rows.length, 360, 240, runtimeSchemaValue.previewExpanded));
              var createElementValue9 = documentValue.createElement("img");
              createElementValue9.src = item38.dataUrl;
              createElementValue9.alt = item38.name || componentInstance14.$t("customReport.previewReportImage");
              createElementValue8.appendChild(createElementValue9);
              (handleAction3(selectedValue52) || createElementValue3).appendChild(createElementValue8);
            }
          });
        } else createElementValue3.appendChild(querySelectorValue.cloneNode(true));
        if (documentValue.body.appendChild(createElementValue3), this.isUniverSchema) {
          var computedValue7 = function (valueP, itemIndex6) {
              var selectedValue53 = "portrait" === itemIndex6 ? a2Record2[valueP] || 297 : a2Record[valueP] || 210;
              return Math.max(96 * (selectedValue53 - 20) / 25.4, 1);
            }(selectedValue24, selectedValue25),
            itemList2 = [];
          Array.from(createElementValue3.querySelectorAll(".print-sheet")).forEach(function (item39) {
            var querySelectorValue2 = item39.querySelector(".print-sheet-inner");
            if (querySelectorValue2) {
              var selectedValue54 = Number(item39.dataset.scale) || 1,
                selectedValue55 = Number(querySelectorValue2.offsetHeight) || 0;
              Array.from(querySelectorValue2.children).forEach(function (item40) {
                selectedValue55 = Math.max(selectedValue55, (Number(item40.offsetTop) || 0) + (Number(item40.offsetHeight) || 0));
              });
              var computedValue12 = computedValue7 / selectedValue54,
                maxValue8 = Math.max(Math.ceil(selectedValue55 / computedValue12), 1);
              item39.innerHTML = "";
              for (var numericValue17 = 0; numericValue17 < maxValue8; numericValue17 += 1) {
                var createElementValue10 = documentValue.createElement("section");
                createElementValue10.className = "print-sheet";
                createElementValue10.style.height = "".concat(computedValue7, "px");
                var cloneNodeValue = querySelectorValue2.cloneNode(true);
                cloneNodeValue.style.transform = "scale(".concat(selectedValue54, ") translateY(-").concat(numericValue17 * computedValue12, "px)");
                createElementValue10.appendChild(cloneNodeValue);
                itemList2.push(createElementValue10);
              }
              item39.remove();
            }
          });
          itemList2.forEach(function (item41) {
            return createElementValue3.appendChild(item41);
          });
        }
        var selectedValue31 = this.schema.print && this.schema.print.headerText,
          selectedValue32 = this.schema.print && this.schema.print.footerText;
        if (selectedValue31) {
          var createElementValue4 = documentValue.createElement("div");
          createElementValue4.className = "print-page-header";
          createElementValue4.textContent = selectedValue31;
          createElementValue3.insertBefore(createElementValue4, createElementValue3.firstChild);
        }
        if (selectedValue32) {
          var createElementValue5 = documentValue.createElement("div");
          createElementValue5.className = "print-page-footer";
          createElementValue5.textContent = selectedValue32;
          createElementValue3.appendChild(createElementValue5);
        }
        documentValue.body.appendChild(createElementValue3);
        openValue.addEventListener("afterprint", function () {
          openValue.closed || openValue.close();
        }, {
          once: true
        });
        var selectedValue33 = documentValue.fonts && documentValue.fonts.ready ? documentValue.fonts.ready : Promise.resolve();
        Promise.all([selectedValue33].concat(toConsumableArray(Array.from(documentValue.images).map(function (item42) {
          return item42.complete ? Promise.resolve() : new Promise(function (valueQ) {
            item42.addEventListener("load", valueQ, {
              once: true
            });
            item42.addEventListener("error", valueQ, {
              once: true
            });
          });
        })))).then(function () {
          return window.setTimeout(function () {
            openValue.closed || (openValue.focus(), openValue.print());
          }, 100);
        });
      } else this.$message.warning(this.$t("customReport.previewPrintBlocked"));
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-f30b4c2c.css */
.custom-report-dialog .ant-modal {
  top: 6vh;
  padding-bottom: 24px;
}
.custom-report-dialog .ant-modal-content {
  overflow: hidden;
  border-radius: 8px;
  -webkit-box-shadow: 0 18px 48px rgba(20, 42, 51, 0.18);
  box-shadow: 0 18px 48px rgba(20, 42, 51, 0.18);
}
.custom-report-dialog .ant-modal-header {
  min-height: 52px;
  padding: 14px 20px;
  border-bottom: 1px solid #e6ecef;
  background: #fff;
}
.custom-report-dialog .ant-modal-title {
  color: #1f323b;
  font-size: 15px;
  font-weight: 600;
  line-height: 24px;
}
.custom-report-dialog .ant-modal-close-x {
  width: 52px;
  height: 52px;
  color: #7c8b93;
  line-height: 52px;
}
.custom-report-dialog .ant-modal-close:hover .ant-modal-close-x {
  color: #0f8a80;
}
.custom-report-dialog .ant-modal-body {
  max-height: calc(100vh - 168px);
  padding: 18px 20px 20px;
  overflow-y: auto;
  color: #32424c;
}
.custom-report-dialog .ant-modal-footer {
  padding: 12px 20px;
  border-top: 1px solid #e6ecef;
  background: #fbfcfd;
}
.custom-report-dialog .ant-modal-footer .ant-btn + .ant-btn {
  margin-left: 8px;
}
.custom-report-dialog .ant-calendar-picker-input,
.custom-report-dialog .ant-input,
.custom-report-dialog .ant-input-number,
.custom-report-dialog .ant-select-selection--multiple,
.custom-report-dialog .ant-select-selection--single,
.custom-report-dialog .ant-time-picker-input {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-radius: 4px;
}
.custom-report-dialog .ant-input {
  padding: 4px 11px;
  line-height: 22px;
}
.custom-report-dialog textarea.ant-input {
  height: auto;
  min-height: 0;
  max-height: none;
  padding: 6px 11px;
  line-height: 20px;
}
.custom-report-dialog .ant-input-number-input {
  height: 30px;
  line-height: 30px;
}
.custom-report-dialog .ant-input-number-handler-wrap {
  height: 32px;
}
.custom-report-dialog .ant-input-number-sm,
.custom-report-dialog .ant-input-sm,
.custom-report-dialog .ant-select-sm .ant-select-selection,
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple,
.custom-report-dialog .ant-select-sm .ant-select-selection--single {
  height: 32px;
  min-height: 32px;
  max-height: 32px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.custom-report-dialog .ant-input-sm {
  padding: 4px 11px;
  line-height: 22px;
}
.custom-report-dialog .ant-input-number-sm .ant-input-number-input {
  height: 30px;
  line-height: 30px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--single,
.custom-report-dialog .ant-select-sm .ant-select-selection__rendered {
  line-height: 30px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple {
  padding: 1px 26px 1px 4px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  line-height: 28px;
}
.custom-report-dialog .ant-select-sm .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  margin-top: 2px;
  line-height: 22px;
}
.custom-report-dialog .ant-calendar-picker-input.ant-input-sm {
  height: 32px;
  line-height: 30px;
}
.custom-report-dialog .ant-select-selection--single,
.custom-report-dialog .ant-select-selection__rendered {
  line-height: 30px;
}
.custom-report-dialog .ant-select-selection__placeholder {
  height: 20px;
  margin-top: -10px;
  line-height: 20px;
}
.custom-report-dialog .ant-select-selection--multiple {
  padding: 1px 26px 1px 4px;
  overflow: hidden;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__rendered {
  height: 28px;
  margin: 0 4px 0 0;
  line-height: 28px;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__rendered > ul {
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
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__rendered > ul > li {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-selection__choice {
  height: 24px;
  max-width: 180px;
  margin: 2px 4px 0 0;
  overflow: hidden;
  line-height: 22px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.custom-report-dialog .ant-select-selection--multiple .ant-select-search__field__wrap {
  height: 26px;
}
.custom-report-dialog .ant-calendar-picker,
.custom-report-dialog .ant-time-picker {
  width: 100%;
}
.custom-report-dialog .ant-calendar-range-picker-input {
  height: 22px;
  line-height: 22px;
}
.custom-report-dialog .ant-form-item {
  margin-bottom: 12px;
}
.custom-report-dialog .ant-form-item-label {
  padding: 0 0 4px;
  line-height: 20px;
}
.custom-report-dialog .ant-form-item-label > label {
  height: auto;
  color: #5b6a73;
  font-size: 12px;
}
.custom-report-dialog .ant-form-explain {
  margin-top: 3px;
  font-size: 11px;
}
.custom-report-dialog .ant-modal-body .ant-btn:not(.ant-btn-link):not(.ant-btn-text),
.custom-report-dialog .ant-modal-footer .ant-btn {
  height: 32px;
  padding: 0 15px;
  border-radius: 4px;
  font-size: 13px;
  line-height: 30px;
}
.custom-report-dialog .ant-btn-sm {
  height: 28px;
  padding: 0 11px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 26px;
}
.custom-report-dialog .ant-btn-link {
  height: 28px;
  padding: 0 6px;
  line-height: 28px;
}
.custom-report-dialog .ant-table-small .ant-table-thead > tr > th {
  padding: 9px 10px;
  font-size: 12px;
}
.custom-report-dialog .ant-table-small .ant-table-tbody > tr > td {
  padding: 8px 10px;
  font-size: 12px;
}
.custom-report-dialog .ant-tabs-small .ant-tabs-bar {
  margin-bottom: 14px;
}
.custom-report-dialog .ant-tabs-small .ant-tabs-tab {
  padding: 8px 12px;
  font-size: 13px;
}
.custom-report-dialog .ant-alert {
  margin-top: 12px;
  padding: 8px 12px 8px 36px;
}
.custom-report-dialog .ant-alert .ant-alert-icon {
  top: 50%;
  left: 12px;
  -webkit-transform: translateY(-50%);
  transform: translateY(-50%);
}
.custom-report-dialog .ant-alert .ant-alert-message {
  font-size: 12px;
}
.custom-report-dialog .ant-modal-body > .ant-alert:first-child {
  margin-top: 0;
}
.custom-report-dialog .ant-empty {
  margin: 16px 0;
}
@media (max-width: 760px) {
  .custom-report-dialog .ant-modal {
    top: 0;
    margin: 8px auto;
  }
  .custom-report-dialog .ant-modal-body {
    max-height: calc(100vh - 132px);
    padding: 14px;
  }
}
.custom-report-dialog .event-form .ant-form-item {
  margin-bottom: 12px;
}
.custom-report-dialog .event-form .event-type-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  width: 100%;
}
.custom-report-dialog .event-form .event-type-group .ant-radio-button-wrapper {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  text-align: center;
}
.custom-report-dialog .event-form .event-form-hint {
  margin: -6px 0 12px;
  font-size: 12px;
  line-height: 16px;
  color: #8fa4b0;
}
.custom-report-dialog .event-form .ant-checkbox-wrapper {
  margin-bottom: 4px;
}
.custom-report-dialog .json-help-trigger {
  margin-left: 4px;
  font-size: 13px;
  vertical-align: -2px;
  color: #8c9aa5;
  cursor: pointer;
}
.custom-report-dialog .json-help-trigger:hover {
  color: #13c2c2;
}
.custom-report-dialog .json-help-body h4 {
  margin: 14px 0 4px;
  font-size: 13px;
  color: #2f3b44;
}
.custom-report-dialog .json-help-body h4:first-child {
  margin-top: 0;
}
.custom-report-dialog .json-help-body p,
.custom-report-dialog .json-help-body ul {
  margin: 0 0 6px;
  font-size: 12px;
  line-height: 20px;
  color: #5b6a73;
}
.custom-report-dialog .json-help-body ul {
  padding-left: 18px;
}
.custom-report-dialog .json-help-body pre {
  margin: 6px 0;
  padding: 8px 10px;
  background: #f6f8f9;
  border-radius: 4px;
  font-family: Consolas, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  color: #4a5b66;
  white-space: pre-wrap;
}
.custom-report-dialog .json-help-params {
  margin-bottom: 4px;
}
.custom-report-dialog .json-help-param {
  margin-bottom: 8px;
  padding: 6px 8px;
  background: #f6f8f9;
  border-radius: 4px;
}
.custom-report-dialog .json-help-param-head {
  font-size: 12px;
  line-height: 18px;
  color: #2f3b44;
}
.custom-report-dialog .json-help-param-head b {
  font-weight: 600;
}
.custom-report-dialog .json-help-param-name {
  margin-left: 6px;
  font-family: Consolas, Menlo, monospace;
  color: #8c9aa5;
}
.custom-report-dialog .json-help-param-tag {
  margin: 0 0 0 6px;
  line-height: 16px;
}
.custom-report-dialog .json-help-param-desc {
  margin-top: 2px;
  font-size: 11px;
  line-height: 16px;
  color: #5b6a73;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar {
  width: 1px;
  height: 1px;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar-thumb {
  border-radius: 1px;
  background: #13c2c2;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #e6fffb;
}
.custom-report-dialog .ant-modal-body::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-2c16622c.css */
.report-preview {
  min-height: calc(100vh - 120px);
  padding: 0 12px 12px;
  background: #fff;
}
.preview-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px 10px;
  min-height: 56px;
  margin-bottom: 8px;
  border-bottom: 1px solid #e3e9e8;
}
.preview-toolbar strong {
  min-width: 140px;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 220px;
  flex: 1 1 220px;
  overflow: hidden;
  font-size: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preview-toolbar-divider {
  width: 1px;
  height: 20px;
  background: #dce3e2;
}
.preview-page {
  min-height: 0;
  padding: 0;
  background: #fff;
}
.preview-band {
  border: 1px solid #d9e2ec;
}
.preview-header-band {
  padding: 22px 16px;
  text-align: center;
}
.preview-header-band h1 {
  margin: 0;
  font-size: 24px;
}
.preview-header-band p {
  margin: 8px 0 0;
  color: #8c8c8c;
}
.detail-preview-band {
  margin-top: 14px;
  padding: 16px;
}
.preview-footer-band {
  margin-top: 14px;
  padding: 12px 16px;
  color: #8c8c8c;
  text-align: center;
}
.preview-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.preview-table td,
.preview-table th {
  height: 38px;
  padding: 8px 10px;
  border: 1px solid #d9dfe8;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.preview-table th {
  background: #f5f8fb;
  font-weight: 600;
}
.empty-cell {
  color: #bfbfbf;
  text-align: center;
}
.report-sheet {
  display: grid;
  width: -webkit-max-content;
  width: -moz-max-content;
  width: max-content;
  min-width: 100%;
  margin-bottom: 24px;
  border-left: 1px solid #d9d9d9;
  border-top: 1px solid #d9d9d9;
}
.report-cell {
  min-width: 120px;
  min-height: 28px;
  padding: 4px 7px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-right: 1px solid #d9d9d9;
  border-bottom: 1px solid #d9d9d9;
  overflow: hidden;
  white-space: nowrap;
}
.cell-line {
  display: block;
  border-top: 1px solid #595959;
  margin-top: 8px;
}
.univer-preview {
  width: 100%;
  overflow: hidden;
}
.univer-preview-stage {
  position: relative;
  width: 100%;
  height: calc(100vh - 180px);
  min-height: 520px;
  overflow: hidden;
}
.univer-preview-container {
  position: absolute;
  z-index: 1;
  inset: 0;
  width: 100%;
  height: 100%;
  background: #fff;
}
.univer-preview-overlay {
  position: absolute;
  z-index: 30;
  inset: 0;
  pointer-events: none;
}
.preview-parameters {
  margin-bottom: 14px;
  padding: 14px;
  border: 1px solid #e8eef0;
  border-radius: 6px;
  background: #fbfcfd;
}
.preview-parameters-title {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
  margin-bottom: 12px;
  color: #35474f;
  font-size: 12px;
  font-weight: 600;
}
.preview-parameters-title:before {
  width: 3px;
  height: 12px;
  border-radius: 2px;
  background: #17a197;
  content: "";
}
.preview-parameters-grid {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 10px 16px;
}
.preview-parameter {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  min-width: 190px;
  max-width: 320px;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 220px;
  flex: 1 1 220px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.preview-parameter-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  max-width: 120px;
  overflow: hidden;
  color: #5b6a73;
  font-size: 12px;
  line-height: 32px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preview-parameter-label em {
  margin-left: 2px;
  color: #d4380d;
  font-style: normal;
}
.preview-parameter-control {
  min-width: 0;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
}
.preview-filters {
  margin-bottom: 14px;
}
.preview-filters,
.preview-aggregation {
  padding: 14px;
  border: 1px solid #e8eef0;
  border-radius: 6px;
  background: #fbfcfd;
}
.preview-aggregation {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.preview-aggregate-control {
  min-width: 0;
}
.preview-aggregate-control label {
  display: block;
  margin-bottom: 2px;
  color: #5b6a73;
  font-size: 12px;
  line-height: 18px;
}
.preview-aggregate-control > .ant-select {
  width: 100%;
}
.preview-aggregate-control > .ant-select .ant-select-selection--single {
  height: 32px;
  line-height: 30px;
}
.preview-aggregate-control > .ant-select .ant-select-selection__rendered {
  line-height: 30px;
}
.query-modal-footer {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 8px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #e4e9ef;
  color: #7a878d;
  font-size: 12px;
}
.query-modal-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  margin-left: auto;
}
.preview-query-status {
  min-height: 22px;
  margin: 0 0 5px;
  color: #77858b;
  font-size: 12px;
  line-height: 22px;
}
@media (max-width: 760px) {
  .preview-toolbar strong {
    -webkit-box-ordinal-group: 0;
    -ms-flex-order: -1;
    order: -1;
    -ms-flex-preferred-size: 100%;
    flex-basis: 100%;
  }
  .preview-toolbar-divider {
    display: none;
  }
  .preview-aggregation {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .univer-preview-stage {
    height: min(70vh, 560px);
    min-height: 420px;
  }
}
@media (max-width: 480px) {
  .preview-aggregation {
    grid-template-columns: 1fr;
  }
  .preview-parameter {
    min-width: 0;
    -ms-flex-preferred-size: 100%;
    flex-basis: 100%;
  }
}
@media print {
  .report-preview {
    -webkit-box-shadow: none !important;
    box-shadow: none !important;
  }
  .preview-page {
    padding: 0;
  }
  .print-workbook-table thead {
    display: table-header-group;
  }
  .print-workbook-table tfoot {
    display: table-footer-group;
  }
}
</style>
