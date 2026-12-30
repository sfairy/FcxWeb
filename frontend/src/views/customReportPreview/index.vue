<template>
<div class="report-preview">
  <div class="preview-toolbar">
    <a-button icon="arrow-left" @click="(event663) => ($router.push(&quot;/CustomReport&quot;))">
      {{ $t("customReport.back") }}</a-button>
      <strong>
        {{ report.name||$t("customReport.previewTitle") }}</strong>
        <a-button icon="filter" @click="openQueryDialog">
          {{ $t("customReport.menuData") }}</a-button>
          <a-button icon="reload" :loading="loading" :disabled="showQueryModal" @click="loadData">
            {{ $t("customReport.previewQuery") }}</a-button>
            <span aria-hidden="true" class="preview-toolbar-divider">
            </span>
            <template v-if="isUniverSchema">
              <a-button :icon="runtimeEditing?&quot;lock&quot;:&quot;edit&quot;" @click="toggleRuntimeEditing">
                {{ " "+(runtimeEditing?$t("customReport.previewFinishAdjust"):$t("customReport.previewAdjustLayout"))+" " }}
              </a-button>
            </template>
            <template v-else>
            </template>
            <template v-if="isUniverSchema&&!publishedMode">
              <a-button icon="save" :loading="savingLayout" :disabled="runtimeEditing||!layoutDirty" @click="saveRuntimeLayout">
                {{ $t("customReport.previewSaveLayout") }}</a-button>
              </template>
              <template v-else>
              </template>
              <a-dropdown>
                <a-button icon="download" :loading="exporting" :disabled="!canOutput">
                  {{ $t("customReport.previewExportBtn") }}
                  <a-icon type="down">
                  </a-icon>
                </a-button>
                <a-menu slot="overlay" @click="handleExportMenu">
                  <a-menu-item key="xlsx">
                    {{ $t("customReport.previewExportExcel") }}</a-menu-item>
                    <a-menu-item key="csv">
                      {{ $t("customReport.previewExportCSV") }}</a-menu-item>
                      <a-menu-item key="json">
                        {{ $t("customReport.previewExportJSON") }}</a-menu-item>
                        <a-menu-item key="pdf">
                          {{ $t("customReport.previewExportPDF") }}</a-menu-item>
                        </a-menu>
                      </a-dropdown>
                      <a-button icon="printer" :disabled="!canOutput" @click="printReport">
                        {{ $t("customReport.previewPrint") }}</a-button>
                      </div>
                      <a-modal :title="$t(&quot;customReport.menuData&quot;)" width="min(980px, calc(100vw - 32px))" footer="" wrap-class-name="custom-report-dialog" v-model="showQueryModal" @cancel="cancelQueryDialog">
                        <template v-if="parameterDefinitions.length">
                          <div class="preview-parameters">
                            <div class="preview-parameters-title">
                              {{ $t("customReport.runtimeRunParams") }}</div>
                              <div class="preview-parameters-grid">
                              </div>
                            </div>
                          </template>
                          <template v-else>
                          </template>
                          <div class="preview-filters">
                            <report-query-controls :dataset="dataset" v-model="query">
                            </report-query-controls>
                          </div>
                          <template v-if="isExternalDataset">
                            <custom-report-external-controls :dataset="dataset" v-model="query" @fields="(event683) => { fieldCatalog=event683; }">
                            </custom-report-external-controls>
                          </template>
                          <template v-else>
                          </template>
                          <template v-if="isUniverSchema||isExternalDataset">
                            <div class="preview-aggregation">
                              <div class="preview-aggregate-control">
                                <label>
                                  {{ $t("customReport.previewGroupBy") }}</label>
                                  <a-select size="small" :disabled="&quot;none&quot;===query.aggregate" v-model="query.groupBy">
                                    <a-select-option value="none">
                                      {{ $t("customReport.groupByNone") }}</a-select-option>
                                      <a-select-option value="device">
                                        {{ $t("customReport.previewGroupByDevice") }}</a-select-option>
                                        <a-select-option value="data">
                                          {{ $t("customReport.previewGroupByData") }}</a-select-option>
                                          <a-select-option value="hour">
                                            {{ $t("customReport.groupByHour") }}</a-select-option>
                                            <a-select-option value="day">
                                              {{ $t("customReport.groupByDay") }}</a-select-option>
                                            </a-select>
                                          </div>
                                          <div class="preview-aggregate-control">
                                            <label>
                                              {{ $t("customReport.previewAggregate") }}</label>
                                              <a-select size="small" v-model="query.aggregate">
                                                <a-select-option value="none">
                                                  {{ $t("customReport.previewDetail") }}</a-select-option>
                                                  <a-select-option value="count">
                                                    {{ $t("customReport.aggregateCount") }}</a-select-option>
                                                    <a-select-option value="sum">
                                                      {{ $t("customReport.aggregateSum") }}</a-select-option>
                                                      <a-select-option value="avg">
                                                        {{ $t("customReport.aggregateAvg") }}</a-select-option>
                                                        <a-select-option value="min">
                                                          {{ $t("customReport.aggregateMin") }}</a-select-option>
                                                          <a-select-option value="max">
                                                            {{ $t("customReport.aggregateMax") }}</a-select-option>
                                                            <a-select-option value="first">
                                                              {{ $t("customReport.aggregateFirst") }}</a-select-option>
                                                              <a-select-option value="last">
                                                                {{ $t("customReport.aggregateLast") }}</a-select-option>
                                                                <a-select-option value="delta">
                                                                  {{ $t("customReport.previewAggregateDelta") }}</a-select-option>
                                                                </a-select>
                                                              </div>
                                                              <div class="preview-aggregate-control">
                                                                <label>
                                                                  {{ $t("customReport.previewAggregateField") }}</label>
                                                                  <a-select size="small" :disabled="&quot;none&quot;===query.aggregate||&quot;count&quot;===query.aggregate" v-model="query.aggregateField">
                                                                  </a-select>
                                                                </div>
                                                              </div>
                                                            </template>
                                                            <template v-else>
                                                            </template>
                                                            <div class="query-modal-footer">
                                                              <span>
                                                                {{ queryStatus }}</span>
                                                                <div class="query-modal-actions">
                                                                  <a-button @click="cancelQueryDialog">
                                                                    {{ $t("customReport.cancel") }}</a-button>
                                                                    <a-button type="primary" icon="reload" :loading="loading" @click="applyQueryDialog">
                                                                      {{ $t("customReport.previewQueryData") }}</a-button>
                                                                    </div>
                                                                  </div>
                                                                </a-modal>
                                                                <div :aria-live="loading?&quot;off&quot;:&quot;polite&quot;" class="preview-query-status">
                                                                  {{ " "+queryStatus+" " }}</div>
                                                                  <template v-if="queryError">
                                                                    <a-alert type="error" show-icon="" :message="queryError" class="preview-result-alert">
                                                                    </a-alert>
                                                                  </template>
                                                                  <template v-else>
                                                                    <template v-if="queryTruncated">
                                                                      <a-alert type="warning" show-icon="" :message="$t(&quot;customReport.previewQueryTruncated&quot;)" class="preview-result-alert">
                                                                      </a-alert>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="queryDirty">
                                                                        <a-alert type="info" show-icon="" :message="$t(&quot;customReport.previewQueryDirty&quot;)" class="preview-result-alert">
                                                                        </a-alert>
                                                                      </template>
                                                                      <template v-else>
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
                                                                            <template v-else>
                                                                            </template>
                                                                          </section>
                                                                          <section class="preview-band detail-preview-band">
                                                                            <template v-if="detailColumns.length">
                                                                              <table class="preview-table">
                                                                                <thead>
                                                                                  <tr>
                                                                                  </tr>
                                                                                </thead>
                                                                                <tbody>
                                                                                  <template v-for="event697 in rows">
                                                                                    <tr :key="event697._row">
                                                                                    </tr>
                                                                                  </template>
                                                                                  <template v-if="rows.length">
                                                                                  </template>
                                                                                  <template v-else>
                                                                                    <tr>
                                                                                      <td :colspan="detailColumns.length" class="empty-cell">
                                                                                        {{ $t("customReport.noData") }}</td>
                                                                                      </tr>
                                                                                    </template>
                                                                                  </tbody>
                                                                                </table>
                                                                              </template>
                                                                              <template v-else>
                                                                                <a-empty :description="$t(&quot;customReport.previewNoDetailFields&quot;)">
                                                                                </a-empty>
                                                                              </template>
                                                                            </section>
                                                                            <template v-if="footer.text">
                                                                              <section class="preview-band preview-footer-band">
                                                                                {{ footer.text }}</section>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                            </template>
                                                                            <template v-else>
                                                                              <template v-if="isUniverSchema">
                                                                                <section class="univer-preview">
                                                                                  <div class="univer-preview-stage">
                                                                                    <div ref="&quot;univerPreviewContainer&quot;" class="univer-preview-container">
                                                                                    </div>
                                                                                    <div ref="&quot;univerPreviewOverlay&quot;" class="univer-preview-overlay">
                                                                                    </div>
                                                                                  </div>
                                                                                  <template v-if="univerReady||loading">
                                                                                  </template>
                                                                                  <template v-else>
                                                                                    <a-empty :description="$t(&quot;customReport.previewNoContent&quot;)">
                                                                                    </a-empty>
                                                                                  </template>
                                                                                </section>
                                                                              </template>
                                                                              <template v-else>
                                                                                <template v-if="staticCells.length">
                                                                                  <div :style="sheetStyle" class="report-sheet">
                                                                                  </div>
                                                                                </template>
                                                                                <template v-else>
                                                                                </template>
                                                                                <template v-if="legacyColumns.length">
                                                                                  <a-table bordered="" size="small" :columns="legacyColumns" :data-source="rows" row-key="_row">
                                                                                  </a-table>
                                                                                </template>
                                                                                <template v-else>
                                                                                  <template v-if="staticCells.length">
                                                                                  </template>
                                                                                  <template v-else>
                                                                                    <a-empty :description="$t(&quot;customReport.previewNoContent&quot;)">
                                                                                    </a-empty>
                                                                                  </template>
                                                                                </template>
                                                                              </template>
                                                                            </template>
                                                                          </div>
                                                                        </div>
</template>

<script>import * as module_10 from "@/utils/modules/ade3.js";
import * as module_11 from "@/utils/runtime/c7eb.js";
import * as module_12 from "@/utils/runtime/1da1.js";
import * as module_13 from "@/utils/modules/2909.js";
import * as module_14 from "@/constants/modules/5530.js";
import * as module_15 from "@/utils/modules/53ca.js";
import * as module_16 from "@/constants/modules/comp_8f16.js";
import * as module_17 from "@/constants/modules/comp_913d.js";
import * as module_18 from "@/api/services/41b1.js";
import * as module_19 from "@/utils/modules/1f00.js";
import * as module_20 from "@/utils/modules/45d4.js";
import * as module_21 from "@/utils/modules/2a66.js";
import * as module_22 from "@/utils/modules/18df.js";
import * as module_34 from "@/utils/modules/2877.js";
import * as __inline_8f16 from "@/utils/modules/8f16.js";
import * as __inline_913d from "@/utils/modules/913d.js";
import * as __inline_8ea8 from "@/constants/modules/8ea8.js";
import * as __inline_41b1 from "@/api/services/41b1.js";
import * as __inline_1f00 from "@/utils/modules/1f00.js";
import * as __inline_45d4 from "@/utils/modules/45d4.js";
import * as __inline_2a66 from "@/utils/modules/2a66.js";
import * as __inline_18df from "@/utils/modules/18df.js";
import * as __inline_2e97 from "@/utils/modules/2e97.js";
import * as __inline_3982 from "@/constants/modules/3982.js";
function fn23(param65) {
  return String(null == param65 ? "" : param65).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function fn24(param67) {
  var local68 = param67 && "object" === module_15.a(param67) ? param67.rgb : param67;
  return "string" == typeof local68 ? local68 : "";
}
var record25 = {
    A2: 420,
    A3: 297,
    A4: 210,
    A5: 148,
    A6: 105,
    Letter: 216
  },
  record26 = {
    A2: 594,
    A3: 420,
    A4: 297,
    A5: 210,
    A6: 148,
    Letter: 279
  };
function fn27(param71) {
  var local72 = param71 && param71.columnData ? param71.columnData : {},
    local73 = -1;
  return Object.keys(param71 && param71.cellData ? param71.cellData : {}).forEach(function (param77) {
    Object.keys(param71.cellData[param77] || {}).forEach(function (param79) {
      local73 = Math.max(local73, Number(param79));
    });
  }), Object.keys(local72).forEach(function (param81) {
    local73 = Math.max(local73, Number(param81));
  }), (Array.isArray(param71 && param71.mergeData) ? param71.mergeData : []).forEach(function (param83) {
    local73 = Math.max(local73, Number(param83.endColumn));
  }), local73 < 0 ? [] : Array.from({
    length: local73 + 1
  }, function (param85, param86) {
    return Math.max(Number((local72[param86] || local72[String(param86)] || {}).w || param71 && param71.defaultColumnWidth || 120), 48);
  });
}
function fn28(param89, param90) {
  return function (param93, param94) {
    if (!param94) return {};
    if ("object" === module_15.a(param94)) return param94;
    var local95 = param93.styles || {};
    return Array.isArray(local95) ? local95[Number(param94)] || {} : local95[param94] || local95[String(param94)] || local95[Number(param94)] || {};
  }(param89, param90);
}
function fn29(param99, param100, param101, param102) {
  var local103 = module_14.a(module_14.a(module_14.a({}, fn28(param99, param102)), fn28(param99, param101)), fn28(param99, param100)),
    list104 = [],
    local105 = local103.ff || local103.eastAsiaFontFamily,
    local106 = fn24(local103.cl),
    local107 = fn24(local103.bg),
    local108 = {
      1: "left",
      2: "center",
      3: "right"
    }[local103.ht],
    local109 = {
      1: "top",
      2: "middle",
      3: "bottom"
    }[local103.vt];
  local105 && list104.push("font-family:".concat(fn23(local105)));
  local103.fs && list104.push("font-size:".concat(Number(local103.fs), "pt"));
  local103.bl === 1 && list104.push("font-weight:700");
  local103.it === 1 && list104.push("font-style:italic");
  local106 && list104.push("color:".concat(fn23(local106)));
  local107 && list104.push("background-color:".concat(fn23(local107)));
  local108 && list104.push("text-align:".concat(local108));
  local109 && list104.push("vertical-align:".concat(local109));
  local103.tb === 3 && list104.push("white-space:normal;word-break:break-word");
  local103.ul && local103.ul.s === 1 && list104.push("text-decoration:underline");
  local103.st && local103.st.s === 1 && list104.push("text-decoration:line-through");
  var record110 = {
    t: "top",
    r: "right",
    b: "bottom",
    l: "left"
  };
  return Object.keys(record110).forEach(function (param123) {
    var local124 = local103.bd && local103.bd[param123];
    if (local124 && local124.s) {
      var local125 = fn24(local124.cl) || "#d9dfe8";
      list104.push("border-".concat(record110[param123], ":1px solid ").concat(fn23(local125)));
    }
  }), list104.join(";");
}
function fn30(param129) {
  return param129 ? Object.prototype.hasOwnProperty.call(param129, "v") && null !== param129.v && void 0 !== param129.v ? "object" === module_15.a(param129.v) ? JSON.stringify(param129.v) : String(param129.v) : param129.p && param129.p.body && "string" == typeof param129.p.body.dataStream ? param129.p.body.dataStream.replace(/\r\n$/, "") : param129.f || "" : "";
}
function fn31(param131, param132, param133, param134, param135, param136) {
  var local137 = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
  if (!param132 || param132.freeform) {
    if (!param132) return "left:0;top:0;width:".concat(param135, "px;height:").concat(param136, "px");
    var local138 = Math.max(Number(param131.rowHeader && param131.rowHeader.width) || 46, 0),
      local139 = Math.max(Number(param131.columnHeader && param131.columnHeader.height) || 20, 0),
      local140 = Number(param132.left) - local138,
      local141 = Number(param132.top) - local139,
      local142 = Number(param132.width) || param135,
      local143 = Number(param132.height) || param136;
    return "left:".concat(local140, "px;top:").concat(local141, "px;width:").concat(local142, "px;height:").concat(local143, "px");
  }
  var local144 = param131.rowData || {},
    local145 = param131.columnData || {},
    local146 = Math.max(Number(param132.row) || 0, 0),
    local147 = Math.max(Number(param133) || 0, 0);
  !local137 && local146 > local147 && (local146 += Math.max((Number(param134) || 1) - 1, 0));
  for (var local148 = Math.max(Number(param132.column) || 0, 0), local149 = Math.max(Number(param132.rowSpan) || 1, 1), local150 = Math.max(Number(param132.columnSpan) || 1, 1), handler151 = function (param195) {
      var local196 = local144[param195] || local144[String(param195)] || {};
      return Number(local196.hd) === 1 ? 0 : Math.max(Number(local196.h || param131.defaultRowHeight) || 28, 1);
    }, handler152 = function (param199) {
      return Math.max(Number((local145[param199] || {}).w || param131.defaultColumnWidth) || 120, 1);
    }, local153 = 0, local154 = 0, local155 = 0, local156 = 0, local157 = 0; local157 < local146; local157 += 1) local153 += handler151(local157);
  for (var local158 = 0; local158 < local149; local158 += 1) local155 += handler151(local146 + local158);
  for (var local159 = 0; local159 < local148; local159 += 1) local154 += handler152(local159);
  for (var local160 = 0; local160 < local150; local160 += 1) local156 += handler152(local148 + local160);
  var local161 = Number(param132.width) || local156 || param135,
    local162 = Number(param132.height) || local155 || param136;
  return "left:".concat(local154, "px;top:").concat(local153, "px;width:").concat(local161, "px;height:").concat(local162, "px");
}
export default {
  name: "CustomReportPreview",
  components: {
    ReportQueryControls: module_16.a,
    CustomReportExternalControls: module_17.a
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
      var local201 = this.queryTruncated ? this.$t("customReport.previewLoadedPartial") : this.$t("customReport.previewLoadedComplete"),
        local202 = "".concat(local201, "：").concat(this.rows.length, " ").concat(this.$t("customReport.previewRows"));
      return this.sourceRows > this.rows.length && (local202 += "，".concat(this.$t("customReport.previewFromSource"), " ").concat(this.sourceRows, " ").concat(this.$t("customReport.previewRecords"))), local202;
    },
    numericFields: function () {
      return this.fields.filter(function (param205) {
        return ["number", "numeric", "integer", "float"].includes(String(param205.type).toLowerCase());
      });
    },
    parameterDefinitions: function () {
      var vm207 = this,
        local208 = this.schema.parameters || this.schema.parameterDefinitions || [];
      return Array.isArray(local208) ? local208.filter(function (param211) {
        return param211 && param211.name;
      }).map(function (param213) {
        return module_14.a(module_14.a({}, param213), {}, {
          options: vm207.normaliseParameterOptions(param213.options)
        });
      }) : local208 && "object" === module_15.a(local208) ? Object.keys(local208).map(function (param215) {
        var local216 = local208[param215];
        return local216 && "object" === module_15.a(local216) && !Array.isArray(local216) ? module_14.a(module_14.a({}, local216), {}, {
          name: param215,
          options: vm207.normaliseParameterOptions(local216.options)
        }) : {
          name: param215,
          label: param215,
          default: local216,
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
      } catch (local219) {
        return true;
      }
    },
    isExternalDataset: function () {
      return String(this.dataset || "").startsWith("external:");
    },
    header: function () {
      return module_14.a(module_14.a({}, {
        title: "",
        subtitle: ""
      }), this.schema.bands && this.schema.bands.pageHeader || {});
    },
    footer: function () {
      return module_14.a(module_14.a({}, {
        text: ""
      }), this.schema.bands && this.schema.bands.pageFooter || {});
    },
    detailColumns: function () {
      return this.isBandSchema && ((this.schema.bands || {}).detail || {}).columns || [];
    },
    staticCells: function () {
      return (this.schema.cells || []).filter(function (param221) {
        return "field" !== param221.type;
      });
    },
    sheetStyle: function () {
      var local223 = this.schema.page || {};
      return {
        gridTemplateColumns: "repeat(".concat(local223.columns || 12, ", ").concat(local223.colWidth || 120, "px)"),
        gridTemplateRows: "repeat(".concat(local223.rows || 22, ", ").concat(local223.rowHeight || 28, "px)")
      };
    },
    legacyColumns: function () {
      return (this.schema.cells || []).filter(function (param225) {
        return "field" === param225.type && param225.field;
      }).sort(function (param227, param228) {
        return param227.col - param228.col;
      }).map(function (param231) {
        return {
          title: param231.field,
          dataIndex: param231.field,
          key: "".concat(param231.field, "-").concat(param231.col)
        };
      });
    },
    univerPreview: function () {
      return this.isUniverSchema ? module_19.a(this.runtimeSchema(), this.rows) : {
        rows: [],
        columnCount: 0
      };
    },
    exportMatrix: function () {
      var vm233 = this;
      return this.isUniverSchema ? module_19.b(this.runtimeSchema(), this.rows) : this.isBandSchema ? [[this.header.title || this.report.name || ""], this.detailColumns.map(function (param235) {
        return param235.label || param235.field;
      })].concat(module_13.a(this.rows.map(function (param237) {
        return vm233.detailColumns.map(function (param239) {
          return param237[param239.field];
        });
      }))) : [[this.report.name || ""], this.legacyColumns.map(function (param241) {
        return param241.title;
      })].concat(module_13.a(this.rows.map(function (param243) {
        return vm233.legacyColumns.map(function (param245) {
          return param243[param245.dataIndex];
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
      var vm247 = this;
      return module_12.a(module_11.a().mark(function fn249() {
        var local250, local251;
        return module_11.a().wrap(function (param255) {
          for (;;) switch (param255.prev = param255.next) {
            case 0:
              return local250 = vm247.reportLoadGeneration + 1, vm247.reportLoadGeneration = local250, vm247.dataGeneration += 1, vm247.loading = false, vm247.clearRefreshTimer(), vm247.runtimeEditing = false, vm247.runtimeWorkbook = null, vm247.runtimeLayoutSnapshot = null, vm247.runtimeLayoutBaseline = "", vm247.showQueryModal = false, vm247.queryDialogSnapshot = null, local251 = module_12.a(module_11.a().mark(function fn257() {
                var local258, local259, local260, local261, local262;
                return module_11.a().wrap(function (param269) {
                  for (;;) switch (param269.prev = param269.next) {
                    case 0:
                      return vm247.reportLoaded = false, vm247.dataLoaded = false, vm247.queryError = "", vm247.queryTruncated = false, vm247.sourceRows = 0, vm247.resultSignature = "", vm247.rawRows = [], vm247.rows = [], vm247.destroyUniverPreview(), param269.next = 11, module_18.l(vm247.$route.params.uuid);
                    case 11:
                      if (local258 = param269.sent, local250 === vm247.reportLoadGeneration) {
                        param269.next = 14;
                        break;
                      }
                      return param269.abrupt("return");
                    case 14:
                      vm247.report = local258.data && local258.data.data ? local258.data.data : {};
                      try {
                        vm247.schema = JSON.parse(vm247.report.schema || "{}");
                      } catch (local271) {
                        vm247.schema = {};
                      }
                      if ("published" !== vm247.$route.query.mode) {
                        param269.next = 26;
                        break;
                      }
                      return param269.next = 19, module_18.p(vm247.report.uuid);
                    case 19:
                      if (local259 = param269.sent, local250 === vm247.reportLoadGeneration) {
                        param269.next = 22;
                        break;
                      }
                      return param269.abrupt("return");
                    case 22:
                      if ((local260 = local259 && local259.data) && Number(local260.code) === 0 && local260.data) {
                        param269.next = 25;
                        break;
                      }
                      throw new Error(vm247.$t("customReport.previewVersionReadFailed"));
                    case 25:
                      vm247.schema = "string" == typeof local260.data.schema ? JSON.parse(local260.data.schema) : local260.data.schema;
                    case 26:
                      return vm247.savedWorkbookSnapshot = "", local261 = vm247.schema.datasetOptions || {}, vm247.dataset = vm247.schema.dataset || "history", vm247.initialiseParameters(local261), vm247.query = module_14.a(module_14.a(module_14.a({}, vm247.query), local261), {}, {
                        deviceUuids: local261.deviceUuids || local261.deviceUuidsText || [],
                        dataUuids: local261.dataUuids || local261.dataUuidsText || [],
                        range: local261.range || "last24h",
                        limit: Number(local261.limit) || 200
                      }), delete vm247.query.deviceUuidsText, delete vm247.query.dataUuidsText, param269.prev = 33, param269.next = 36, module_18.m(vm247.dataset, {
                        table: vm247.query.externalTable
                      });
                    case 36:
                      local262 = param269.sent;
                      vm247.fieldCatalog = local262.data && Array.isArray(local262.data.fields) ? local262.data.fields : [];
                      param269.next = 43;
                      break;
                    case 40:
                      param269.prev = 40;
                      param269.t0 = param269.catch(33);
                      vm247.fieldCatalog = [];
                    case 43:
                      if (local250 === vm247.reportLoadGeneration) {
                        param269.next = 45;
                        break;
                      }
                      return param269.abrupt("return");
                    case 45:
                      return param269.next = 47, vm247.loadData();
                    case 47:
                      if (local250 === vm247.reportLoadGeneration) {
                        param269.next = 49;
                        break;
                      }
                      return param269.abrupt("return");
                    case 49:
                      vm247.scheduleRefresh();
                      vm247.reportLoaded = true;
                    case 51:
                    case "end":
                      return param269.stop();
                  }
                }, fn257, null, [[33, 40]]);
              }))(), vm247.reportLoadingPromise = local251, param255.prev = 13, param255.next = 16, local251;
            case 16:
              param255.next = 21;
              break;
            case 18:
              param255.prev = 18;
              param255.t0 = param255.catch(13);
              vm247.$message.error(vm247.$t("customReport.previewLoadFailed"));
            case 21:
              return param255.prev = 21, vm247.reportLoadingPromise === local251 && (vm247.reportLoadingPromise = null), param255.finish(21);
            case 24:
            case "end":
              return param255.stop();
          }
        }, fn249, null, [[13, 18, 21, 24]]);
      }))();
    },
    normaliseParameterOptions: function (param273) {
      return Array.isArray(param273) ? param273.map(function (param275) {
        return param275 && "object" === module_15.a(param275) ? param275 : {
          value: param275,
          label: param275
        };
      }) : [];
    },
    initialiseParameters: function () {
      var local277 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        record278 = {};
      this.parameterDefinitions.forEach(function (param281) {
        var local282 = void 0 !== local277[param281.name] ? local277[param281.name] : void 0 !== param281.defaultValue ? param281.defaultValue : void 0 !== param281.default ? param281.default : param281.value;
        "multiselect" === String(param281.type || "").toLowerCase() && "string" == typeof local282 ? record278[param281.name] = local282.split(/[,，\n]/).map(function (param285) {
          return param285.trim();
        }).filter(Boolean) : record278[param281.name] = void 0 === local282 ? "boolean" !== String(param281.type || "").toLowerCase() && "" : local282;
      });
      this.parameters = record278;
    },
    parameterizedQuery: function () {
      var vm287 = this;
      return Object.keys(this.parameters || {}).reduce(function (param289, param290) {
        var local291 = vm287.parameters[param290];
        return null == local291 || "" === local291 ? param289 : module_14.a(module_14.a({}, param289), {}, module_10.a({}, param290, local291));
      }, module_14.a({}, this.query));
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
      var vm295 = this;
      return module_12.a(module_11.a().mark(function fn297() {
        var local298;
        return module_11.a().wrap(function (param301) {
          for (;;) switch (param301.prev = param301.next) {
            case 0:
              return local298 = vm295.queryDialogSnapshot, param301.next = 3, vm295.loadData();
            case 3:
              if (param301.t0 = param301.sent, !param301.t0) {
                param301.next = 6;
                break;
              }
              param301.t0 = vm295.queryDialogSnapshot === local298;
            case 6:
              if (!param301.t0) {
                param301.next = 9;
                break;
              }
              vm295.queryDialogSnapshot = null;
              vm295.showQueryModal = false;
            case 9:
            case "end":
              return param301.stop();
          }
        }, fn297);
      }))();
    },
    destroyUniverPreview: function () {
      this.previewGeneration += 1;
      this.univerPreviewEditor && (this.univerPreviewEditor.destroy(), this.univerPreviewEditor = null);
      this.univerReady = false;
    },
    mountUniverPreview: function () {
      var vm303 = this;
      return module_12.a(module_11.a().mark(function fn305() {
        var local306, local307, local308, local309;
        return module_11.a().wrap(function (param315) {
          for (;;) switch (param315.prev = param315.next) {
            case 0:
              if (vm303.isUniverSchema) {
                param315.next = 2;
                break;
              }
              return param315.abrupt("return");
            case 2:
              return param315.next = 4, vm303.$nextTick();
            case 4:
              if (vm303.$refs.univerPreviewContainer) {
                param315.next = 6;
                break;
              }
              return param315.abrupt("return");
            case 6:
              return local306 = vm303.previewGeneration + 1, vm303.previewGeneration = local306, vm303.univerPreviewEditor && (vm303.univerPreviewEditor.destroy(), vm303.univerPreviewEditor = null), vm303.univerReady = false, vm303.$refs.univerPreviewContainer.innerHTML = "", param315.prev = 11, param315.next = 14, Promise.resolve(module_447a);
            case 14:
              return local307 = param315.sent, local308 = local307.createReportPreview, param315.next = 18, local308(vm303.$refs.univerPreviewContainer, vm303.runtimeLayoutSnapshot || vm303.runtimeWorkbook ? module_14.a(module_14.a(module_14.a({}, vm303.schema), vm303.runtimeLayoutSnapshot || {}), {}, {
                workbook: vm303.runtimeWorkbook || vm303.runtimeLayoutSnapshot && vm303.runtimeLayoutSnapshot.workbook || vm303.schema.workbook,
                previewExpanded: true
              }) : vm303.schema, vm303.rows, {
                overlayContainer: vm303.$refs.univerPreviewOverlay,
                editable: vm303.runtimeEditing,
                onWarn: function (param317) {
                  return vm303.$message.warning(String(param317 || "").replace(/^\[Univer\] /, ""), 3);
                }
              });
            case 18:
              if (local309 = param315.sent, local306 === vm303.previewGeneration) {
                param315.next = 22;
                break;
              }
              return local309.destroy(), param315.abrupt("return");
            case 22:
              vm303.univerPreviewEditor = local309;
              vm303.univerReady = true;
              param315.next = 29;
              break;
            case 26:
              param315.prev = 26;
              param315.t0 = param315.catch(11);
              vm303.$message.error(vm303.$t("customReport.previewPreviewLoadFailed"));
            case 29:
            case "end":
              return param315.stop();
          }
        }, fn305, null, [[11, 26]]);
      }))();
    },
    cellStyle: function (param319) {
      return {
        gridColumn: (param319.col || 0) + 1,
        gridRow: (param319.row || 0) + 1,
        fontSize: "".concat(param319.fontSize || 13, "px"),
        textAlign: param319.align || "left",
        fontWeight: param319.bold ? 700 : 400,
        color: param319.color || "#262626",
        background: param319.background || "#fff"
      };
    },
    renderCell: function (param321) {
      return "formula" === param321.type ? this.evaluate(param321.expression) : param321.text || "";
    },
    evaluate: function (param323) {
      var vm324 = this;
      return param323 ? module_22.b(param323, module_14.a(module_14.a({}, module_22.a(this.rows, Number(this.schema.bindings && this.schema.bindings.detailRow) || 2, {
        identityFields: [(this.schema.datasetOptions || {}).externalDataColumn]
      })), {}, {
        getName: function (param327) {
          var local328 = /^(?:param|parameters)\.(.+)$/i.exec(String(param327 || ""));
          if (local328) {
            var local329 = Object.keys(vm324.parameters || {}).find(function (param333) {
              return param333.toLowerCase() === local328[1].toLowerCase();
            });
            return void 0 === local329 ? "#NAME?" : vm324.parameters[local329];
          }
          return vm324.rows.map(function (param335) {
            return param335[param327];
          }).filter(function (param337) {
            return null != param337 && "" !== param337;
          });
        }
      })) : "";
    },
    formatValue: function (param339) {
      return null == param339 || "" === param339 ? "-" : "object" === module_15.a(param339) ? param339 instanceof Date ? param339.toLocaleString() : JSON.stringify(param339) : String(param339);
    },
    toggleRuntimeEditing: function () {
      var vm341 = this;
      return module_12.a(module_11.a().mark(function fn343() {
        var local344;
        return module_11.a().wrap(function (param347) {
          for (;;) switch (param347.prev = param347.next) {
            case 0:
              if (vm341.runtimeEditing) {
                param347.next = 13;
                break;
              }
              return vm341.runtimeWorkbook = JSON.parse(JSON.stringify(vm341.schema.workbook)), vm341.runtimeLayoutSnapshot = JSON.parse(JSON.stringify(vm341.schema)), vm341.runtimeEditing = true, param347.next = 6, vm341.mountUniverPreview();
            case 6:
              return param347.next = 8, vm341.captureRuntimeLayout();
            case 8:
              return local344 = param347.sent, vm341.runtimeLayoutSnapshot = local344, vm341.runtimeWorkbook = local344.workbook, vm341.runtimeLayoutBaseline = JSON.stringify(local344), param347.abrupt("return");
            case 13:
              return param347.next = 15, vm341.captureRuntimeLayout();
            case 15:
              if (vm341.runtimeLayoutSnapshot = param347.sent, vm341.runtimeWorkbook = vm341.runtimeLayoutSnapshot.workbook, vm341.runtimeEditing = !vm341.runtimeEditing, !vm341.isUniverSchema) {
                param347.next = 21;
                break;
              }
              return param347.next = 21, vm341.mountUniverPreview();
            case 21:
            case "end":
              return param347.stop();
          }
        }, fn343);
      }))();
    },
    captureRuntimeLayout: function () {
      var vm349 = this;
      return module_12.a(module_11.a().mark(function fn351() {
        var local352, local353, local354;
        return module_11.a().wrap(function (param359) {
          for (;;) switch (param359.prev = param359.next) {
            case 0:
              if (!vm349.univerPreviewEditor || "function" != typeof vm349.univerPreviewEditor.save) {
                param359.next = 6;
                break;
              }
              return param359.next = 3, vm349.univerPreviewEditor.save({
                dataset: vm349.dataset,
                datasetOptions: vm349.schema.datasetOptions,
                parameters: vm349.schema.parameters,
                print: vm349.schema.print,
                runtime: vm349.schema.runtime
              });
            case 3:
              if (!(local352 = param359.sent) || !local352.workbook) {
                param359.next = 6;
                break;
              }
              return param359.abrupt("return", local352);
            case 6:
              return local353 = vm349.univerPreviewEditor && vm349.univerPreviewEditor.getWorkbook(), local354 = local353 && "function" == typeof local353.save ? local353.save() : vm349.runtimeWorkbook, param359.abrupt("return", module_14.a(module_14.a({}, vm349.runtimeLayoutSnapshot || vm349.schema), {}, {
                workbook: local354
              }));
            case 9:
            case "end":
              return param359.stop();
          }
        }, fn351);
      }))();
    },
    saveRuntimeLayout: function () {
      var vm361 = this;
      return module_12.a(module_11.a().mark(function fn363() {
        var local364, local365, local366;
        return module_11.a().wrap(function (param371) {
          for (;;) switch (param371.prev = param371.next) {
            case 0:
              if (!vm361.savingLayout && !vm361.runtimeEditing && vm361.layoutDirty && !vm361.publishedMode && vm361.report.uuid) {
                param371.next = 2;
                break;
              }
              return param371.abrupt("return");
            case 2:
              return delete (local364 = module_14.a(module_14.a(module_14.a({}, vm361.schema), vm361.runtimeLayoutSnapshot || {}), {}, {
                workbook: vm361.runtimeWorkbook
              })).previewExpanded, vm361.savingLayout = true, param371.prev = 5, param371.next = 8, module_18.I(vm361.report.uuid, {
                name: vm361.report.name,
                description: vm361.report.description || "",
                groupUuid: vm361.report.groupUuid || "",
                status: "draft",
                schema: local364
              });
            case 8:
              if (local365 = param371.sent, (local366 = local365 && local365.data) && Number(local366.code) === 0 && local366.data) {
                param371.next = 12;
                break;
              }
              throw new Error(local366 && (local366.error || local366.msg) || vm361.$t("customReport.previewLayoutSaveFailed"));
            case 12:
              return vm361.report = local366.data, vm361.schema = local364, vm361.runtimeWorkbook = null, vm361.runtimeLayoutSnapshot = null, vm361.runtimeLayoutBaseline = "", param371.next = 19, vm361.mountUniverPreview();
            case 19:
              vm361.$message.success(vm361.$t("customReport.previewLayoutSavedAsDraft"));
              param371.next = 25;
              break;
            case 22:
              param371.prev = 22;
              param371.t0 = param371.catch(5);
              vm361.$message.error(param371.t0.message || vm361.$t("customReport.previewLayoutSaveFailed"));
            case 25:
              return param371.prev = 25, vm361.savingLayout = false, param371.finish(25);
            case 28:
            case "end":
              return param371.stop();
          }
        }, fn363, null, [[5, 22, 25, 28]]);
      }))();
    },
    handleExportMenu: function (param373) {
      "pdf" === param373.key ? this.printReport() : this.exportReport(param373.key);
    },
    runtimeSchema: function () {
      if (!this.isUniverSchema) return module_14.a(module_14.a({}, this.schema), {}, {
        parameterValues: module_14.a({}, this.parameters)
      });
      var local375 = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getWorkbook ? this.univerPreviewEditor.getWorkbook() : null,
        local376 = local375 && "function" == typeof local375.save ? local375.save() : this.runtimeWorkbook;
      return local376 ? module_14.a(module_14.a({}, this.schema), {}, {
        parameterValues: module_14.a({}, this.parameters),
        workbook: local376,
        previewExpanded: true
      }) : module_14.a(module_14.a({}, this.schema), {}, {
        parameterValues: module_14.a({}, this.parameters)
      });
    },
    loadData: function () {
      var vm379 = this;
      return module_12.a(module_11.a().mark(function fn381() {
        var local382, local383, local384, local385, local386, local387, local388;
        return module_11.a().wrap(function (param397) {
          for (;;) switch (param397.prev = param397.next) {
            case 0:
              if (!vm379.loading) {
                param397.next = 2;
                break;
              }
              return param397.abrupt("return", false);
            case 2:
              if (local382 = ++vm379.dataGeneration, local383 = vm379.parameterizedQuery(), !(local384 = vm379.parameterDefinitions.find(function (param399) {
                return param399.required && (void 0 === vm379.parameters[param399.name] || null === vm379.parameters[param399.name] || "" === vm379.parameters[param399.name] || Array.isArray(vm379.parameters[param399.name]) && vm379.parameters[param399.name].length === 0);
              }))) {
                param397.next = 8;
                break;
              }
              return vm379.$message.warning(vm379.$t("customReport.previewPleaseFill", {
                name: local384.label || local384.name
              })), param397.abrupt("return", false);
            case 8:
              if (!vm379.isExternalDataset || local383.externalTable || local383.externalSql) {
                param397.next = 11;
                break;
              }
              return vm379.$message.warning(vm379.$t("customReport.previewSelectExternalTable")), param397.abrupt("return", false);
            case 11:
              if ("realtime" === vm379.dataset || "custom" !== local383.periodType || local383.startTime && local383.endTime) {
                param397.next = 14;
                break;
              }
              return vm379.$message.warning(vm379.$t("customReport.previewSelectTimeRange")), param397.abrupt("return", false);
            case 14:
              if (!(local383.sampleIntervalSeconds > 0 && local383.aggregate && "none" !== local383.aggregate)) {
                param397.next = 17;
                break;
              }
              return vm379.$message.warning(vm379.$t("customReport.previewSampleAndAggExclusive")), param397.abrupt("return", false);
            case 17:
              return vm379.loading = true, vm379.queryError = "", param397.prev = 19, param397.next = 22, module_18.D(module_20.a(vm379.dataset, local383, {
                range: local383.range
              }));
            case 22:
              if (local385 = param397.sent, local382 === vm379.dataGeneration) {
                param397.next = 25;
                break;
              }
              return param397.abrupt("return");
            case 25:
              if ((local386 = local385 && local385.data) && Number(local386.code) === 0) {
                param397.next = 29;
                break;
              }
              throw local387 = local386 && void 0 !== local386.code ? vm379.$t("customReport.previewFailedCode", {
                code: local386.code
              }) : "", new Error(local387 || vm379.$t("customReport.previewDataQueryFailed"));
            case 29:
              if (Array.isArray(local386.rows)) {
                param397.next = 31;
                break;
              }
              throw new Error(vm379.$t("customReport.previewDataQueryNoRows"));
            case 31:
              if (local388 = local386.rows.map(function (param401, param402) {
                return module_14.a(module_14.a({}, param401), {}, {
                  _row: param402
                });
              }), !local383.aggregate || "none" === local383.aggregate || local386.aggregated) {
                param397.next = 34;
                break;
              }
              throw new Error(vm379.$t("customReport.previewStatsIncomplete"));
            case 34:
              if (vm379.rawRows = local388, vm379.runtimeWorkbook = null, vm379.query = module_14.a(module_14.a({}, vm379.query), local383), vm379.rows = local386.aggregated ? local388 : module_21.a(local388, local383), vm379.sourceRows = Number(local386.sourceRows) || local388.length, vm379.queryTruncated = Boolean(local386.truncated || false === local386.complete), vm379.dataLoaded = true, vm379.resultSignature = JSON.stringify([vm379.query, vm379.parameters]), !vm379.isUniverSchema) {
                param397.next = 45;
                break;
              }
              return param397.next = 45, vm379.mountUniverPreview();
            case 45:
              return param397.abrupt("return", true);
            case 48:
              if (param397.prev = 48, param397.t0 = param397.catch(19), local382 === vm379.dataGeneration) {
                param397.next = 52;
                break;
              }
              return param397.abrupt("return");
            case 52:
              return vm379.rawRows = [], vm379.rows = [], vm379.sourceRows = 0, vm379.queryTruncated = false, vm379.dataLoaded = false, vm379.resultSignature = "", vm379.queryError = param397.t0.message || vm379.$t("customReport.previewDataQueryFailed"), vm379.isUniverSchema && vm379.destroyUniverPreview(), vm379.$message.error(param397.t0.message || vm379.$t("customReport.previewDataLoadFailed")), param397.abrupt("return", false);
            case 62:
              return param397.prev = 62, local382 === vm379.dataGeneration && (vm379.loading = false), param397.finish(62);
            case 65:
            case "end":
              return param397.stop();
          }
        }, fn381, null, [[19, 48, 62, 65]]);
      }))();
    },
    scheduleRefresh: function () {
      var vm405 = this;
      this.clearRefreshTimer();
      var local406 = this.schema.runtime || {};
      if (local406.autoRefresh) {
        var local407 = Math.min(Math.max(Number(local406.refreshSeconds) || 10, 1), 3600);
        this.refreshTimer = window.setInterval(function () {
          vm405.showQueryModal || vm405.loading || vm405.loadData();
        }, 1000 * local407);
      }
    },
    clearRefreshTimer: function () {
      this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
    },
    downloadText: function (param411, param412, param413) {
      var instance414 = new Blob([param411], {
          type: param413
        }),
        local415 = window.URL.createObjectURL(instance414),
        local416 = document.createElement("a");
      local416.href = local415;
      local416.download = "".concat((this.report.name || "custom-report").replace(/[\\/:*?"<>|]/g, "-"), ".").concat(param412);
      document.body.appendChild(local416);
      local416.click();
      document.body.removeChild(local416);
      window.setTimeout(function () {
        return window.URL.revokeObjectURL(local415);
      }, 0);
    },
    exportMatrixForText: function () {
      return this.isUniverSchema ? module_19.b(this.runtimeSchema(), this.rows) : this.exportMatrix;
    },
    exportReport: function () {
      var local423 = arguments,
        vm424 = this;
      return module_12.a(module_11.a().mark(function fn427() {
        var local428, local429, local430, local431;
        return module_11.a().wrap(function (param437) {
          for (;;) switch (param437.prev = param437.next) {
            case 0:
              if (local428 = local423.length > 0 && void 0 !== local423[0] ? local423[0] : "xlsx", vm424.exporting = true, param437.prev = 2, local429 = vm424.exportMatrixForText(), "json" !== local428) {
                param437.next = 8;
                break;
              }
              return vm424.downloadText(JSON.stringify(local429, null, 2), "json", "application/json;charset=utf-8"), vm424.$message.success(vm424.$t("customReport.previewJsonExportSuccess")), param437.abrupt("return");
            case 8:
              if ("csv" !== local428) {
                param437.next = 13;
                break;
              }
              return local430 = local429.map(function (param439) {
                return (Array.isArray(param439) ? param439 : [param439]).map(function (param441) {
                  var local442 = null == param441 ? "" : String(param441);
                  return "\"".concat(local442.replace(/"/g, "\"\""), "\"");
                }).join(",");
              }).join("\n"), vm424.downloadText("﻿".concat(local430), "csv", "text/csv;charset=utf-8"), vm424.$message.success(vm424.$t("customReport.previewCsvExportSuccess")), param437.abrupt("return");
            case 13:
              return param437.next = 15, Promise.resolve(module_9374);
            case 15:
              if (local431 = param437.sent, !vm424.isUniverSchema) {
                param437.next = 21;
                break;
              }
              return param437.next = 19, local431.exportReportWorkbook(vm424.report.name || "custom-report", vm424.runtimeSchema(), vm424.rows);
            case 19:
              param437.next = 23;
              break;
            case 21:
              return param437.next = 23, local431.exportReportTable(vm424.report.name || "custom-report", vm424.exportMatrix);
            case 23:
              vm424.$message.success(vm424.$t("customReport.previewExportSuccess"));
              param437.next = 29;
              break;
            case 26:
              param437.prev = 26;
              param437.t0 = param437.catch(2);
              vm424.$message.error(vm424.$t("customReport.previewExportFailed"));
            case 29:
              return param437.prev = 29, vm424.exporting = false, param437.finish(29);
            case 32:
            case "end":
              return param437.stop();
          }
        }, fn427, null, [[2, 26, 29, 32]]);
      }))();
    },
    printReport: function () {
      var vm445 = this,
        local446 = this.$el.querySelector(".preview-page"),
        local447 = window.open("", "_blank");
      if (local447) {
        local447.opener = null;
        var local448 = local447.document;
        local448.open();
        local448.write("<!doctype html><html><head><meta charset=\"utf-8\"><title></title></head><body></body></html>");
        local448.close();
        document.querySelectorAll("link[rel=\"stylesheet\"], style").forEach(function (param493) {
          local448.head.appendChild(param493.cloneNode(true));
        });
        var local449 = local448.createElement("style"),
          local450 = new Set(["A2", "A3", "A4", "A5", "A6", "Letter"]).has(this.schema.print && this.schema.print.paperSize) ? this.schema.print.paperSize : "A4",
          local451 = this.schema.print && "portrait" === this.schema.print.orientation ? "portrait" : "landscape",
          local452 = function (param495, param496) {
            var local497 = "portrait" === param496 ? record25[param495] || 210 : record26[param495] || 297;
            return Math.max(96 * (local497 - 20) / 25.4, 1);
          }(local450, local451);
        local449.textContent = "\n        @page { size: ".concat(local450, " ").concat(local451, "; margin: 0 !important; }\n        html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }\n        .preview-page { min-height: 0 !important; padding: 10mm !important; overflow: visible !important; }\n        .univer-preview, .univer-preview-container { height: auto !important; min-height: 0 !important; overflow: visible !important; }\n        html, body, .print-workbook-table, .print-workbook-table td {\n          -webkit-print-color-adjust: exact !important;\n          print-color-adjust: exact !important;\n        }\n        .print-workbook-table { width: 100%; min-width: 100%; border-collapse: collapse; table-layout: fixed; }\n        .print-workbook-table td { min-height: 28px; padding: 6px 8px; border: 1px solid #d9dfe8; white-space: nowrap; overflow: hidden; }\n        .print-sheet { position: relative; padding: 10mm; overflow: hidden; break-after: page; page-break-after: always; min-height: 100%;}\n        .print-sheet:last-child { break-after: auto; page-break-after: auto; }\n        .print-sheet-inner { position: relative; }\n        .print-chart { margin: 16px 0; break-inside: avoid; page-break-inside: avoid; text-align: center; }\n        .print-chart img { display: block; width: 100%; height: 100%; object-fit: contain; }\n        .print-page-header, .print-page-footer { color: #52606d; font-size: 10pt; text-align: center; padding-left: 10mm; padding-right: 10mm; }\n.print-page-header { padding-top: 6mm; margin-bottom: 6mm; }\n.print-page-footer { margin-top: 6mm; padding-bottom: 6mm; }\n        .print-empty { padding: 24px; color: #8c8c8c; text-align: center; }\n      ");
        local448.head.appendChild(local449);
        var local453 = local448.createElement("div");
        if (this.isUniverSchema) {
          var local454 = this.runtimeSchema(),
            local455 = module_19.c(local454, this.rows),
            local456 = local455 && Array.isArray(local455.sheetOrder) && local455.sheetOrder.length ? local455.sheetOrder : local455 && local455.sheets ? Object.keys(local455.sheets) : [],
            local457 = Number(local454.bindings && local454.bindings.detailRow) || 2,
            local458 = !local454.print || false !== local454.print.repeatHeader,
            local459 = Number(local454.print && local454.print.rowsPerPage) || 0;
          local453.innerHTML = local456.length ? local456.map(function (param501) {
            var local502 = local455.sheets[param501];
            if (!local502) return "";
            var local503 = function (param509) {
                return fn27(param509).reduce(function (param511, param512) {
                  return param511 + param512;
                }, 0);
              }(local502),
              local504 = local503 > 0 ? local452 / local503 : 1;
            return "<section class=\"print-sheet\" data-sheet-id=\"".concat(fn23(param501), "\" data-scale=\"").concat(local504, "\"><div class=\"print-sheet-inner\" style=\"width:").concat(local503, "px\">").concat(function (param515, param516) {
              var local517 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
                local518 = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
                local519 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
                local520 = arguments.length > 5 ? arguments[5] : void 0,
                local521 = param516.cellData || {},
                local522 = param516.rowData || {},
                local523 = param516.columnData || {},
                local524 = param516.mergeData || [],
                record525 = {},
                local526 = -1,
                local527 = -1;
              if (Object.keys(local521).forEach(function (param579) {
                var local580 = Number(param579);
                local526 = Math.max(local526, local580);
                Object.keys(local521[param579] || {}).forEach(function (param583) {
                  local527 = Math.max(local527, Number(param583));
                });
              }), Object.keys(local522).forEach(function (param585) {
                local526 = Math.max(local526, Number(param585));
              }), Object.keys(local523).forEach(function (param587) {
                local527 = Math.max(local527, Number(param587));
              }), local524.forEach(function (param589) {
                var local590 = Number(param589.startRow),
                  local591 = Number(param589.startColumn),
                  local592 = Number(param589.endRow),
                  local593 = Number(param589.endColumn);
                if (Number.isFinite(local590) && Number.isFinite(local591)) {
                  local526 = Math.max(local526, local592);
                  local527 = Math.max(local527, local593);
                  record525["".concat(local590, ":").concat(local591)] = {
                    rowspan: Math.max(local592 - local590 + 1, 1),
                    colspan: Math.max(local593 - local591 + 1, 1)
                  };
                  for (var local594 = local590; local594 <= local592; local594 += 1) for (var local595 = local591; local595 <= local593; local595 += 1) local594 === local590 && local595 === local591 || (record525["".concat(local594, ":").concat(local595)] = null);
                }
              }), local526 < 0 || local527 < 0) return "<div class=\"print-empty\">".concat(local520("customReport.previewTemplateEmpty"), "</div>");
              var local528 = fn27(param516);
              if (!local528.length) return "<div class=\"print-empty\">".concat(local520("customReport.previewTemplateEmpty"), "</div>");
              for (var local529 = local528.map(function (param603) {
                  return "<col style=\"width:".concat(param603, "px\">");
                }).join(""), list530 = [], list531 = [], local532 = 0; local532 <= local526; local532 += 1) {
                var local533 = local522[local532] || local522[String(local532)] || {};
                if (Number(local533.hd) !== 1) {
                  for (var local534 = local521[local532] || {}, local535 = Number(local533.h || param516.defaultRowHeight || 28), list536 = [], local537 = 0; local537 <= local527; local537 += 1) {
                    var local538 = record525["".concat(local532, ":").concat(local537)];
                    if (null !== local538) {
                      var local539 = local534[local537] || local534[String(local537)] || {},
                        local540 = local523[local537] || local523[String(local537)] || {},
                        local541 = fn29(param515, local539.s, local533.s, local540.s),
                        local542 = local538 || {
                          colspan: 1,
                          rowspan: 1
                        },
                        local543 = ["style=\"".concat(local541, "\""), local542.colspan > 1 ? "colspan=\"".concat(local542.colspan, "\"") : "", local542.rowspan > 1 ? "rowspan=\"".concat(local542.rowspan, "\"") : ""].filter(Boolean).join(" ");
                      list536.push("<td ".concat(local543, ">").concat(fn23(fn30(local539)), "</td>"));
                    }
                  }
                  var local544 = local532 - local517,
                    local545 = local532 >= local517 && local519 > 0 && local544 > 0 && local544 % local519 == 0 ? ";break-before:page;page-break-before:always" : "",
                    local546 = "<tr style=\"height:".concat(local535, "px").concat(local545, "\">").concat(list536.join(""), "</tr>");
                  local518 && local532 < local517 ? list530.push(local546) : list531.push(local546);
                }
              }
              return "<table class=\"print-workbook-table\"><colgroup>".concat(local529, "</colgroup>").concat(list530.length ? "<thead>".concat(list530.join(""), "</thead>") : "", "<tbody>").concat(list531.join(""), "</tbody></table>");
            }(local455, local502, local457, local458, local459, vm445.$t), "</div></section>");
          }).join("") : "<div class=\"print-empty\">".concat(this.$t("customReport.previewTemplateEmpty"), "</div>");
          var local460 = this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getChartImages ? this.univerPreviewEditor.getChartImages() : [],
            handler461 = function (param605) {
              var local606 = param605 || local456[0];
              return local606 ? local453.querySelector(".print-sheet[data-sheet-id=\"".concat(fn23(local606), "\"] .print-sheet-inner")) : null;
            };
          local460.forEach(function (param609) {
            if (param609 && param609.dataUrl) {
              var local610 = local448.createElement("div");
              local610.className = "print-chart";
              var local611 = param609.sheetId ? local455.sheets[param609.sheetId] : local455.sheets[local456[0]];
              local610.style.cssText = "position:absolute;margin:0;".concat(fn31(local611 || {}, param609.chart && param609.chart.anchor, local457, vm445.rows.length, 560, 300, local454.previewExpanded));
              var local612 = local448.createElement("img");
              local612.src = param609.dataUrl;
              local612.alt = param609.chart && param609.chart.title ? param609.chart.title : "";
              local610.appendChild(local612);
              (handler461(param609.sheetId) || local453).appendChild(local610);
            }
          });
          (this.univerPreviewEditor && "function" == typeof this.univerPreviewEditor.getImages ? this.univerPreviewEditor.getImages() : []).forEach(function (param617) {
            if (param617 && param617.dataUrl) {
              var local618 = local448.createElement("div");
              local618.className = "print-chart";
              var local619 = param617.sheetId || local456[0],
                local620 = local455.sheets[local619];
              local618.style.cssText = "position:absolute;margin:0;".concat(fn31(local620 || {}, param617.anchor, local457, vm445.rows.length, 360, 240, local454.previewExpanded));
              var local621 = local448.createElement("img");
              local621.src = param617.dataUrl;
              local621.alt = param617.name || vm445.$t("customReport.previewReportImage");
              local618.appendChild(local621);
              (handler461(local619) || local453).appendChild(local618);
            }
          });
        } else local453.appendChild(local446.cloneNode(true));
        if (local448.body.appendChild(local453), this.isUniverSchema) {
          var local462 = function (param627, param628) {
              var local629 = "portrait" === param628 ? record26[param627] || 297 : record25[param627] || 210;
              return Math.max(96 * (local629 - 20) / 25.4, 1);
            }(local450, local451),
            list463 = [];
          Array.from(local453.querySelectorAll(".print-sheet")).forEach(function (param633) {
            var local634 = param633.querySelector(".print-sheet-inner");
            if (local634) {
              var local635 = Number(param633.dataset.scale) || 1,
                local636 = Number(local634.offsetHeight) || 0;
              Array.from(local634.children).forEach(function (param651) {
                local636 = Math.max(local636, (Number(param651.offsetTop) || 0) + (Number(param651.offsetHeight) || 0));
              });
              var local637 = local462 / local635,
                local638 = Math.max(Math.ceil(local636 / local637), 1);
              param633.innerHTML = "";
              for (var local639 = 0; local639 < local638; local639 += 1) {
                var local640 = local448.createElement("section");
                local640.className = "print-sheet";
                local640.style.height = "".concat(local462, "px");
                var local641 = local634.cloneNode(true);
                local641.style.transform = "scale(".concat(local635, ") translateY(-").concat(local639 * local637, "px)");
                local640.appendChild(local641);
                list463.push(local640);
              }
              param633.remove();
            }
          });
          list463.forEach(function (param653) {
            return local453.appendChild(param653);
          });
        }
        var local464 = this.schema.print && this.schema.print.headerText,
          local465 = this.schema.print && this.schema.print.footerText;
        if (local464) {
          var local466 = local448.createElement("div");
          local466.className = "print-page-header";
          local466.textContent = local464;
          local453.insertBefore(local466, local453.firstChild);
        }
        if (local465) {
          var local467 = local448.createElement("div");
          local467.className = "print-page-footer";
          local467.textContent = local465;
          local453.appendChild(local467);
        }
        local448.body.appendChild(local453);
        local447.addEventListener("afterprint", function () {
          local447.closed || local447.close();
        }, {
          once: true
        });
        var local468 = local448.fonts && local448.fonts.ready ? local448.fonts.ready : Promise.resolve();
        Promise.all([local468].concat(module_13.a(Array.from(local448.images).map(function (param655) {
          return param655.complete ? Promise.resolve() : new Promise(function (param657) {
            param655.addEventListener("load", param657, {
              once: true
            });
            param655.addEventListener("error", param657, {
              once: true
            });
          });
        })))).then(function () {
          return window.setTimeout(function () {
            local447.closed || (local447.focus(), local447.print());
          }, 100);
        });
      } else this.$message.warning(this.$t("customReport.previewPrintBlocked"));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-f30b4c2c.css"></style>
<style src="@/styles/chunks/chunk-2c16622c.css"></style>
