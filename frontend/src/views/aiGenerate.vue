<template>
<div class="ai-generate-page" @keydown.enter.ctrl="onPrimaryAction">
  <div class="ag-head">
    <div class="ag-head-main">
      <h1 class="ag-title">
        智创中心</h1>
        <p class="ag-subtitle">
          用自然语言描述需求，AI 生成可直接使用的 2D 画面、3D 场景、脚本、流程编排与数据分析</p>
        </div>
        <div class="ag-head-side">
          <span class="ag-status">
            <i class="ag-dot">
            </i>
            支持 2D / 3D / 脚本 / 流程编排 / 数据分析</span>
          </div>
        </div>
        <div class="ag-body">
          <section class="ag-panel ag-left">
            <header class="ag-panel-head">
              <span class="ag-panel-title">
                {{ isAnalysis?'分析配置':'生成配置' }}</span>
                <span class="ag-panel-hint">
                  步骤 1 / 2</span>
                </header>
                <div class="ag-tabs" role="tablist">
                  <template v-for="item in kindOptions">
                    <button class="ag-tab" :class="{'is-active':kind===item.value}" type="button" role="tab" :aria-selected="kind===item.value" :key="item.value" @click="(event) => { kind=item.value; }">
                      {{ item.label }}</button>
                    </template>
                  </div>
                  <div class="ag-field">
                    <div class="ag-field-head">
                      <label>
                        {{ isAnalysis?'分析需求':'需求描述' }}</label>
                        <span class="ag-count" :class="{'is-warn':charCount>500}">
                          {{ charCount }} / 500</span>
                        </div>
                        <a-textarea class="ag-textarea" :rows="isAnalysis?3:7" :maxlength="500" :placeholder="placeholder" v-model="prompt">
                        </a-textarea>
                      </div>
                      <template v-if="'flow'===kind">
                        <a-alert class="ag-alert flow-prompt-hint" type="info" show-icon="" message="流程提示词写清触发方式、设备/点位、条件、处理、输出动作、异常分支、延迟/重试和告警恢复。未明确的设备与点位会使用待替换 UUID。">
                        </a-alert>
                      </template>
                      <template v-if="isAnalysis">
                        <div class="ag-field">
                          <div class="ag-field-head">
                            <label>
                              分析设备</label>
                              <span class="ag-count">
                                {{ selectedDevices.length }} 台</span>
                              </div>
                              <a-select class="ag-select" mode="multiple" :value="selectedDevices" :loading="devicesLoading" :max-tag-count="1" allow-clear="" placeholder="选择设备" :not-found-content="devicesLoading?'加载中…':'暂无设备'" @change="onDevicesChange">
                                <template v-for="item in devices">
                                  <a-select-option :value="item.value" :key="item.value">
                                    {{ item.label }}</a-select-option>
                                  </template>
                                </a-select>
                              </div>
                              <div class="ag-field">
                                <div class="ag-field-head">
                                  <label>
                                    数据点</label>
                                    <span class="ag-count">
                                      {{ selectedPoints.length }} 个</span>
                                    </div>
                                    <a-select class="ag-select" mode="multiple" :value="selectedPoints" :loading="pointsLoading" :disabled="!selectedDevices.length" :max-tag-count="1" allow-clear="" :placeholder="selectedDevices.length?'仅列出已开启记录的数据点':'请先选择设备'" :not-found-content="pointsLoading?'加载中…':'该设备没有开启记录的数据点'" @change="onPointsChange">
                                      <template v-for="item in pointOptions">
                                        <a-select-option :value="item.value" :key="item.value">
                                          {{ item.label }}</a-select-option>
                                        </template>
                                      </a-select>
                                    </div>
                                    <div class="ag-field">
                                      <div class="ag-field-head">
                                        <label>
                                          时间范围</label>
                                        </div>
                                        <div class="ag-ranges">
                                          <template v-for="item in rangeOptions">
                                            <button class="ag-range" :class="{'is-active':rangeKey===item.key}" type="button" :key="item.key" @click="(event) => { rangeKey=item.key; }">
                                              {{ item.label }}</button>
                                            </template>
                                          </div>
                                        </div>
                                        <div class="ag-tips">
                                          <div class="ag-tips-head">
                                            <a-icon type="info-circle" theme="filled">
                                            </a-icon>
                                            <span>
                                              分析说明</span>
                                            </div>
                                            <ul>
                                              <li>
                                                仅统计已开启「记录」的数据点</li>
                                                <li>
                                                  曲线按所选范围自动聚合，不会过密</li>
                                                  <li>
                                                    结论依据平均值、极值与波动幅度生成</li>
                                                  </ul>
                                                </div>
                                                <div class="ag-examples">
                                                  <span class="ag-examples-label">
                                                    试试这些</span>
                                                    <template v-for="(item, index) in examples">
                                                      <button class="ag-chip" type="button" :key="index" @click="useExample(item)">
                                                        {{ item }}</button>
                                                      </template>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                    <div class="ag-examples">
                                                      <span class="ag-examples-label">
                                                        试试这些</span>
                                                        <template v-for="(item, index) in examples">
                                                          <button class="ag-chip" type="button" :key="index" @click="useExample(item)">
                                                            {{ item }}</button>
                                                          </template>
                                                        </div>
                                                      </template>
                                                      <div class="ag-actions">
                                                        <a-button class="ag-generate" type="primary" :loading="isAnalysis?analysisLoading:loading" @click="onPrimaryAction">
                                                          {{ primaryActionText }}</a-button>
                                                          <span class="ag-actions-tip">
                                                            Ctrl + Enter</span>
                                                          </div>
                                                        </section>
                                                        <section class="ag-panel ag-right">
                                                          <header class="ag-panel-head">
                                                            <div class="ag-panel-head-main">
                                                              <span class="ag-panel-title">
                                                                {{ isAnalysis?'分析结果':'生成结果' }}</span>
                                                                <template v-if="isAnalysis">
                                                                  <template v-if="analysisResult">
                                                                    <span class="ag-tag">
                                                                      数据分析</span>
                                                                    </template>
                                                                    <template v-if="analysisResult">
                                                                      <span class="ag-panel-hint">
                                                                        {{ analysisResult.summary }}</span>
                                                                      </template>
                                                                    </template>
                                                                    <template v-else>
                                                                      <template v-if="displayResult&amp;&amp;!loading">
                                                                        <span class="ag-tag">
                                                                          {{ kindLabel }}</span>
                                                                        </template>
                                                                        <template v-if="displayResult&amp;&amp;!loading">
                                                                          <span class="ag-panel-hint">
                                                                            {{ resultMeta }}</span>
                                                                          </template>
                                                                        </template>
                                                                      </div>
                                                                      <template v-if="isAnalysis">
                                                                        <template v-if="analysisResult">
                                                                          <div class="ag-head-tools">
                                                                            <a-button size="small" @click="rerunAnalysis">
                                                                              刷新数据</a-button>
                                                                            </div>
                                                                          </template>
                                                                        </template>
                                                                        <template v-else>
                                                                          <div class="ag-head-tools">
                                                                            <a-button size="small" @click="choiceImportFile">
                                                                              导入应用模版</a-button>
                                                                              <a-button size="small" :disabled="!displayResult||loading" @click="copyResult">
                                                                                复制</a-button>
                                                                              </div>
                                                                            </template>
                                                                          </header>
                                                                          <template v-if="isAnalysis">
                                                                            <div class="ag-right-body">
                                                                              <template v-if="analysisError&amp;&amp;!analysisLoading">
                                                                                <a-alert class="ag-alert" type="error" show-icon="" :message="analysisError">
                                                                                </a-alert>
                                                                              </template>
                                                                              <template v-if="analysisLoading">
                                                                                <div class="ag-loading">
                                                                                  <a-spin size="large">
                                                                                  </a-spin>
                                                                                  <p class="ag-loading-title">
                                                                                    正在拉取历史数据…</p>
                                                                                    <span class="ag-loading-desc">
                                                                                      {{ rangeText }} · {{ selectedPoints.length }} 个数据点</span>
                                                                                    </div>
                                                                                  </template>
                                                                                  <template v-else>
                                                                                    <template v-if="analysisResult">
                                                                                      <div class="ag-kpis">
                                                                                        <template v-for="item in analysisResult.kpis">
                                                                                          <div class="ag-kpi" :key="item.label">
                                                                                            <span class="ag-kpi-label">
                                                                                              {{ item.label }}</span>
                                                                                              <span class="ag-kpi-value" :class="item.tone">
                                                                                                {{ item.value }}
                                                                                                <template v-if="item.unit">
                                                                                                  <i>
                                                                                                    {{ item.unit }}</i>
                                                                                                  </template>
                                                                                                </span>
                                                                                                <span class="ag-kpi-sub">
                                                                                                  {{ item.sub }}</span>
                                                                                                </div>
                                                                                              </template>
                                                                                            </div>
                                                                                            <div class="ag-chart-card">
                                                                                              <div class="ag-chart-head">
                                                                                                <span class="ag-chart-title">
                                                                                                  趋势曲线</span>
                                                                                                  <span class="ag-panel-hint">
                                                                                                    {{ rangeText }} · 共 {{ analysisResult.sampleCount }} 个采样点</span>
                                                                                                  </div>
                                                                                                  <analysis-trend-chart class="ag-chart" :series="analysisResult.series" :unit="analysisResult.unit">
                                                                                                  </analysis-trend-chart>
                                                                                                </div>
                                                                                                <div class="ag-table">
                                                                                                  <div class="ag-table-row ag-table-head">
                                                                                                    <span class="ag-col-name">
                                                                                                      数据点</span>
                                                                                                      <span>
                                                                                                        平均</span>
                                                                                                        <span>
                                                                                                          最高</span>
                                                                                                          <span>
                                                                                                            最低</span>
                                                                                                            <span>
                                                                                                              样本</span>
                                                                                                            </div>
                                                                                                            <template v-for="item in analysisResult.table">
                                                                                                              <div class="ag-table-row" :key="item.key">
                                                                                                                <span class="ag-col-name" :title="item.name">
                                                                                                                  {{ item.name }}</span>
                                                                                                                  <span>
                                                                                                                    {{ item.avg }}</span>
                                                                                                                    <span>
                                                                                                                      {{ item.max }}</span>
                                                                                                                      <span>
                                                                                                                        {{ item.min }}</span>
                                                                                                                        <span>
                                                                                                                          {{ item.count }}</span>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                    </div>
                                                                                                                    <div class="ag-insights">
                                                                                                                      <div class="ag-insights-head">
                                                                                                                        <i class="ag-insights-dot">
                                                                                                                        </i>
                                                                                                                        分析结论</div>
                                                                                                                        <ul>
                                                                                                                          <template v-for="(item, index) in analysisResult.insights">
                                                                                                                            <li :key="index">
                                                                                                                              {{ item }}</li>
                                                                                                                            </template>
                                                                                                                          </ul>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <div class="ag-empty">
                                                                                                                          <div class="ag-empty-icon">
                                                                                                                            <a-icon type="bar-chart">
                                                                                                                            </a-icon>
                                                                                                                          </div>
                                                                                                                          <p class="ag-empty-title">
                                                                                                                            还没有分析结果</p>
                                                                                                                            <p class="ag-empty-desc">
                                                                                                                              选择设备和数据点、设定时间范围后开始分析，结果会以指标卡、趋势曲线和结论的形式呈现在这里。</p>
                                                                                                                              <ul class="ag-empty-list">
                                                                                                                                <li>
                                                                                                                                  <b>
                                                                                                                                    数据来源</b>
                                                                                                                                    平台历史库中该数据点已记录的采样值</li>
                                                                                                                                    <li>
                                                                                                                                      <b>
                                                                                                                                        指标口径</b>
                                                                                                                                        平均值、极值、波动幅度与趋势变化</li>
                                                                                                                                        <li>
                                                                                                                                          <b>
                                                                                                                                            提示</b>
                                                                                                                                            数据点需在设备里勾选「记录」，否则没有历史数据</li>
                                                                                                                                          </ul>
                                                                                                                                        </div>
                                                                                                                                      </template>
                                                                                                                                    </template>
                                                                                                                                  </div>
                                                                                                                                </template>
                                                                                                                                <template v-else>
                                                                                                                                  <div class="ag-right-body">
                                                                                                                                    <template v-if="errorMsg&amp;&amp;!loading">
                                                                                                                                      <a-alert class="ag-alert" type="error" show-icon="" :message="errorMsg">
                                                                                                                                      </a-alert>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="clampedCount||droppedCount">
                                                                                                                                      <a-alert class="ag-alert" type="warning" show-icon="" :message="'已自动修正 '+clampedCount+' 个越界组件'+(droppedCount?'，忽略 '+droppedCount+' 个无效组件':'')">
                                                                                                                                      </a-alert>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="'flow'===kind&amp;&amp;parsedFlow">
                                                                                                                                      <a-alert class="ag-alert" :type="flowWarnings.length?'warning':'success'" show-icon="" :message="flowSummaryMessage" :description="flowWarnings.length?flowWarnings.join('；'):'流程结构、节点引用和连线引用已通过检查，可保存为草稿。'">
                                                                                                                                      </a-alert>
                                                                                                                                    </template>
                                                                                                                                    <template v-if="loading">
                                                                                                                                      <div class="ag-loading">
                                                                                                                                        <a-spin size="large">
                                                                                                                                        </a-spin>
                                                                                                                                        <p class="ag-loading-title">
                                                                                                                                          AI 正在生成{{ kindLabel }}…</p>
                                                                                                                                          <span class="ag-loading-desc">
                                                                                                                                            通常需要 10 ~ 40 秒，请稍候</span>
                                                                                                                                          </div>
                                                                                                                                        </template>
                                                                                                                                        <template v-else>
                                                                                                                                          <template v-if="displayResult">
                                                                                                                                            <div class="ag-result-actions">
                                                                                                                                              <template v-if="'2d'===kind">
                                                                                                                                                <a-button type="primary" @click="apply2D">
                                                                                                                                                  新建并打开 2D 组态</a-button>
                                                                                                                                                </template>
                                                                                                                                                <template v-if="'2d'===kind&amp;&amp;canExport2D">
                                                                                                                                                  <a-button @click="export2DJson">
                                                                                                                                                    导出加密 JSON</a-button>
                                                                                                                                                  </template>
                                                                                                                                                  <template v-if="'3d'===kind">
                                                                                                                                                    <a-button type="primary" @click="apply3D">
                                                                                                                                                      新建并打开 3D 组态</a-button>
                                                                                                                                                    </template>
                                                                                                                                                    <template v-if="'script'===kind">
                                                                                                                                                      <a-button type="primary" @click="saveScript">
                                                                                                                                                        保存到脚本库</a-button>
                                                                                                                                                      </template>
                                                                                                                                                      <template v-if="'flow'===kind">
                                                                                                                                                        <a-button type="primary" :disabled="!parsedFlow" :loading="applyingFlow" @click="applyFlow">
                                                                                                                                                          保存流程草稿并打开设计器</a-button>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-if="'flow'===kind">
                                                                                                                                                          <a-button @click="$router.push('/FlowManager')">
                                                                                                                                                            打开流程列表</a-button>
                                                                                                                                                          </template>
                                                                                                                                                        </div>
                                                                                                                                                        <pre class="result-pre">
                                                                                                                                                          {{ displayResult }}</pre>
                                                                                                                                                        </template>
                                                                                                                                                        <template v-else>
                                                                                                                                                          <div class="ag-empty">
                                                                                                                                                            <div class="ag-empty-icon">
                                                                                                                                                              <a-icon type="thunderbolt">
                                                                                                                                                              </a-icon>
                                                                                                                                                            </div>
                                                                                                                                                            <p class="ag-empty-title">
                                                                                                                                                              还没有生成结果</p>
                                                                                                                                                              <p class="ag-empty-desc">
                                                                                                                                                                在左侧描述你的需求，生成的内容会出现在这里，可一键新建为组态或导出加密 JSON。</p>
                                                                                                                                                                <ul class="ag-empty-list">
                                                                                                                                                                  <li>
                                                                                                                                                                    <b>
                                                                                                                                                                      2D 监控画面</b>
                                                                                                                                                                      设备卡片 / 实时数据表 / 趋势面板</li>
                                                                                                                                                                      <li>
                                                                                                                                                                        <b>
                                                                                                                                                                          3D 数字孪生</b>
                                                                                                                                                                          设备模型、材质与场景布局</li>
                                                                                                                                                                          <li>
                                                                                                                                                                            <b>
                                                                                                                                                                              脚本</b>
                                                                                                                                                                              数据点读写与逻辑判断</li>
                                                                                                                                                                              <li>
                                                                                                                                                                                <b>
                                                                                                                                                                                  流程编排</b>
                                                                                                                                                                                  触发、条件、处理、动作与异常分支</li>
                                                                                                                                                                                </ul>
                                                                                                                                                                              </div>
                                                                                                                                                                            </template>
                                                                                                                                                                          </template>
                                                                                                                                                                        </div>
                                                                                                                                                                      </template>
                                                                                                                                                                      <input style="display: none" type="file" accept=".json" ref="importFileElem" @change="(event) => { return import2DJson(event); }"/>
                                                                                                                                                                    </section>
                                                                                                                                                                  </div>
                                                                                                                                                                </div>
</template>

<script>import typeofValue from "@babel/runtime/helpers/esm/typeof";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as aiApi from "@/api/services/aiApi.js";
import * as flowApi from "@/api/services/flowApi.js";
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as scriptApi from "@/api/services/scriptApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as sceneEnvironmentPresets from "@/utils/modules/sceneEnvironmentPresets.js";
import * as sm4Crypto from "@/utils/modules/sm4Crypto.js";
import * as sceneDefaults from "@/utils/modules/sceneDefaults.js";
import * as screenSizeUtils from "@/utils/modules/screenSizeUtils.js";
import * as echarts from "echarts";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var boxRecord = {
  box: "box",
  sphere: "sphere",
  cylinder: "cylinder",
  cone: "cone",
  torus: "torus",
  plane: "plane",
  import: "gltf",
  gltf: "gltf"
};
function isFiniteResult(itemValue, currentValue) {
  var numericValue = Number(itemValue);
  return Number.isFinite(numericValue) ? numericValue : currentValue;
}
function isArrayResult(fieldValue, entryValue) {
  return Array.isArray(fieldValue) ? [isFiniteResult(fieldValue[0], entryValue), isFiniteResult(fieldValue[1], entryValue), isFiniteResult(fieldValue[2], entryValue)] : [entryValue, entryValue, entryValue];
}
function formattedText(dataValue) {
  return "string" == typeof dataValue && /^#[0-9a-fA-F]{6}$/.test(dataValue);
}
function resolveValue(record, optionValue) {
  if (!record || "object" !== typeofValue(record)) return null;
  var selectedValue = record.id || "ai_obj_".concat(optionValue + 1),
    normalizedText = String(record.type || "box").toLowerCase(),
    selectedValue2 = boxRecord[normalizedText] || "box",
    computedValue = isArrayResult(record.position, 0),
    computedValue2 = slicedToArray(computedValue, 3),
    memberValue = computedValue2[0],
    memberValue2 = computedValue2[1],
    memberValue3 = computedValue2[2],
    computedValue3 = isArrayResult(record.rotation, 0),
    computedValue4 = slicedToArray(computedValue3, 3),
    memberValue4 = computedValue4[0],
    memberValue5 = computedValue4[1],
    memberValue6 = computedValue4[2],
    computedValue5 = isArrayResult(record.scale, 1),
    computedValue6 = slicedToArray(computedValue5, 3),
    memberValue7 = computedValue6[0],
    memberValue8 = computedValue6[1],
    memberValue9 = computedValue6[2],
    entityRecord = {
      id: selectedValue,
      type: selectedValue2,
      name: record.name || selectedValue,
      x: memberValue,
      y: memberValue2,
      z: memberValue3,
      rx: memberValue4,
      ry: memberValue5,
      rz: memberValue6,
      sx: memberValue7,
      sy: memberValue8,
      sz: memberValue9,
      color: formattedText(record.color) ? record.color : record.color || "#4a90d9",
      visible: true
    };
  if ("gltf" === selectedValue2) {
    var selectedValue3 = record.assetUrl || "";
    entityRecord.modelPath = selectedValue3;
    entityRecord.modelUrl = selectedValue3;
    entityRecord.isExternalModel = true;
    entityRecord.materialOverridden = false;
  }
  return entityRecord;
}
function resolveValue2(sceneValue) {
  if (!sceneValue || !sceneValue.scene || !Array.isArray(sceneValue.scene.objects)) return null;
  var sceneValue2 = sceneValue.scene,
    backgroundValue = sceneValue2.background,
    derivedList = sceneValue2.objects.map(function (item, itemIndex) {
      return resolveValue(item, itemIndex);
    }).filter(Boolean),
    createDefaultSceneGridValue = sceneEnvironmentPresets.createDefaultSceneGrid();
  return formattedText(backgroundValue) && (createDefaultSceneGridValue.backgroundColor = backgroundValue, createDefaultSceneGridValue.backgroundColor2 = backgroundValue), {
    objects: derivedList,
    sceneSettings: createDefaultSceneGridValue
  };
}
var itemList = ["#13c2c2", "#5b8ff9", "#f6bd16", "#7262fd", "#78d3f8", "#ff9d4d"],
  handleAction = function (inputValue) {
    return inputValue < 10 ? "0" + inputValue : "" + inputValue;
  },
  componentOptions = {
    name: "AnalysisTrendChart",
    props: {
      series: {
        type: Array,
        default: function () {
          return [];
        }
      },
      unit: {
        type: String,
        default: ""
      }
    },
    data: function () {
      return {
        chart: null
      };
    },
    watch: {
      series: {
        deep: true,
        handler: function () {
          this.render();
        }
      }
    },
    mounted: function () {
      this.$refs.chartEl && (this.chart = echarts.init(this.$refs.chartEl), this.render(), window.addEventListener("resize", this.onResize));
    },
    beforeUnmount: function () {
      this.disposeChart();
    },
    beforeDestroy: function () {
      this.disposeChart();
    },
    methods: {
      onResize: function () {
        this.chart && this.chart.resize();
      },
      disposeChart: function () {
        window.removeEventListener("resize", this.onResize);
        this.chart && (this.chart.dispose(), this.chart = null);
      },
      render: function () {
        var componentInstance = this;
        if (this.chart) {
          var derivedList2 = (this.series || []).filter(function (item2) {
            return item2 && item2.data && item2.data.length;
          });
          if (derivedList2.length) {
            var computedValue7 = derivedList2.length > 1;
            this.chart.setOption({
              color: itemList,
              grid: {
                left: 8,
                right: 18,
                top: computedValue7 ? 34 : 14,
                bottom: 6,
                containLabel: true
              },
              tooltip: {
                trigger: "axis",
                confine: true,
                backgroundColor: "rgba(13, 27, 42, 0.92)",
                borderWidth: 0,
                padding: [8, 12],
                textStyle: {
                  color: "#e6f4ff",
                  fontSize: 12
                },
                axisPointer: {
                  type: "line",
                  lineStyle: {
                    color: "rgba(19,194,194,0.5)"
                  }
                },
                formatter: function (lengthValue) {
                  return lengthValue && lengthValue.length ? (localValue = lengthValue[0].value[0], localValue2 = new Date(localValue), handleAction(localValue2.getMonth() + 1) + "-" + handleAction(localValue2.getDate()) + " " + handleAction(localValue2.getHours()) + ":" + handleAction(localValue2.getMinutes())) + "<br/>" + lengthValue.map(function (item3) {
                    var selectedValue4 = Array.isArray(item3.value) ? item3.value[1] : item3.value;
                    return item3.marker + item3.seriesName + "：<b>" + componentInstance.formatNumber(selectedValue4) + (componentInstance.unit || "") + "</b>";
                  }).join("<br/>") : "";
                  var localValue, localValue2;
                }
              },
              legend: computedValue7 ? {
                top: 0,
                right: 0,
                icon: "roundRect",
                itemWidth: 8,
                itemHeight: 8,
                itemGap: 12,
                textStyle: {
                  color: "rgba(0,0,0,0.55)",
                  fontSize: 11
                }
              } : {
                show: false
              },
              xAxis: {
                type: "time",
                boundaryGap: false,
                axisLine: {
                  lineStyle: {
                    color: "#e8ecef"
                  }
                },
                axisTick: {
                  show: false
                },
                axisLabel: {
                  color: "rgba(0,0,0,0.4)",
                  fontSize: 11,
                  hideOverlap: true
                },
                splitLine: {
                  show: false
                }
              },
              yAxis: {
                type: "value",
                scale: true,
                axisLine: {
                  show: false
                },
                axisTick: {
                  show: false
                },
                axisLabel: {
                  color: "rgba(0,0,0,0.4)",
                  fontSize: 11
                },
                splitLine: {
                  lineStyle: {
                    color: "#f2f5f7"
                  }
                }
              },
              series: derivedList2.map(function (item4, itemIndex2) {
                return {
                  name: item4.name,
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  connectNulls: true,
                  sampling: "lttb",
                  lineStyle: {
                    width: 2
                  },
                  areaStyle: itemIndex2 === 0 ? {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                      offset: 0,
                      color: "rgba(19,194,194,0.22)"
                    }, {
                      offset: 1,
                      color: "rgba(19,194,194,0.01)"
                    }])
                  } : void 0,
                  data: item4.data
                };
              })
            }, true);
          } else this.chart.clear();
        }
      },
      formatNumber: function (resultValue) {
        var numericValue2 = Number(resultValue);
        return isFinite(numericValue2) ? Math.abs(numericValue2) >= 10000 ? numericValue2.toFixed(0) : Number.isInteger(numericValue2) ? String(numericValue2) : numericValue2.toFixed(2) : "-";
      }
    }
  },
  componentOptions2 = componentNormalizer.normalizeComponent(componentOptions, function () {
    return (0, this._self._c)("div", {
      ref: "chartEl",
      staticClass: "analysis-trend-chart"
    });
  }, [], false, null, "622a219a", null).exports,
  handleAction2 = function (cellValue) {
    return cellValue < 10 ? "0" + cellValue : "" + cellValue;
  };
function resolveValue3(rowValue) {
  var dateValue = new Date(rowValue);
  return handleAction2(dateValue.getMonth() + 1) + "-" + handleAction2(dateValue.getDate()) + " " + handleAction2(dateValue.getHours()) + ":" + handleAction2(dateValue.getMinutes());
}
function isFiniteResult2(payloadValue) {
  var numericValue3 = Number(payloadValue);
  return isFinite(numericValue3) ? Math.abs(numericValue3) >= 1000 ? numericValue3.toFixed(0) : Number.isInteger(numericValue3) ? String(numericValue3) : numericValue3.toFixed(2) : "-";
}
function pushResult(lengthValue2, valueA) {
  if (lengthValue2.length <= valueA) return lengthValue2;
  for (var ceilValue = Math.ceil(lengthValue2.length / valueA), itemList2 = [], numericValue4 = 0; numericValue4 < lengthValue2.length; numericValue4 += ceilValue) itemList2.push(lengthValue2[numericValue4]);
  return itemList2.push(lengthValue2[lengthValue2.length - 1]), itemList2;
}
export default {
  name: "AIGenerate",
  components: {
    AnalysisTrendChart: componentOptions2
  },
  data: function () {
    return {
      kind: "2d",
      prompt: "",
      loading: false,
      rawResult: "",
      parsedScene: null,
      parsedFlow: null,
      flowWarnings: [],
      applyingFlow: false,
      errorMsg: "",
      clampedCount: 0,
      droppedCount: 0,
      kindOptions: [{
        value: "2d",
        label: "2D 画面"
      }, {
        value: "3d",
        label: "3D 场景"
      }, {
        value: "script",
        label: "脚本"
      }, {
        value: "flow",
        label: "流程编排"
      }, {
        value: "analysis",
        label: "数据分析"
      }],
      devices: [],
      devicesLoading: false,
      devicesLoaded: false,
      selectedDevices: [],
      pointOptions: [],
      selectedPoints: [],
      pointsLoading: false,
      rangeKey: "24h",
      rangeOptions: [{
        key: "1h",
        label: "近 1 小时",
        minutes: 60,
        bucket: 1,
        text: "近 1 小时"
      }, {
        key: "24h",
        label: "近 24 小时",
        minutes: 1440,
        bucket: 10,
        text: "近 24 小时"
      }, {
        key: "7d",
        label: "近 7 天",
        minutes: 10080,
        bucket: 60,
        text: "近 7 天"
      }, {
        key: "30d",
        label: "近 30 天",
        minutes: 43200,
        bucket: 240,
        text: "近 30 天"
      }],
      analysisLoading: false,
      analysisError: "",
      analysisResult: null
    };
  },
  computed: {
    isAnalysis: function () {
      return "analysis" === this.kind;
    },
    primaryActionText: function () {
      return this.isAnalysis ? this.analysisLoading ? "分析中" : "开始分析" : this.loading ? "生成中" : "生成";
    },
    rangeText: function () {
      var componentInstance2 = this,
        memberValue10 = this.rangeOptions.filter(function (item5) {
          return item5.key === componentInstance2.rangeKey;
        })[0];
      return memberValue10 ? memberValue10.text : "";
    },
    placeholder: function () {
      return "2d" === this.kind ? "例如：生成一个配电室智能监控大屏，包含6台设备状态卡片、实时数据表和趋势分析面板" : "3d" === this.kind ? "例如：生成一个车间数字孪生场景，包含1台中央设备和4台周边机组，地面网格" : "flow" === this.kind ? "例如：创建高温联动排风流程：1号机组温度超过80℃时触发，读取温度点位并判断阈值，超过阈值开启排风机、记录日志；写入失败重试2次，每次间隔3秒；温度恢复到70℃以下时解除告警；保留 True、False、Failure 分支，未明确的设备和点位使用待替换 UUID。" : "analysis" === this.kind ? "例如：分析 1 号机组近 7 天的电流波动，找出异常时段" : "例如：读取 1号机组->电流，超过 80 时写入 1号机组->告警状态，并输出 result 结果";
    },
    kindLabel: function () {
      return "3d" === this.kind ? "3D 场景" : "script" === this.kind ? "脚本" : "flow" === this.kind ? "流程编排" : "analysis" === this.kind ? "数据分析" : "2D 画面";
    },
    charCount: function () {
      return this.prompt ? this.prompt.length : 0;
    },
    examples: function () {
      return "analysis" === this.kind ? ["分析 1号机组电流近 24 小时的波动情况，找出异常时段", "对比各机组温度近 7 天的均值，看有没有明显偏高"] : "3d" === this.kind ? ["生成车间数字孪生，1 台中央设备 + 4 台周边机组，带地面网格", "做一个压风机房三维场景，含 3 台机组与管道连接"] : "script" === this.kind ? ["读取 1号机组->电流，超过 80 时写入 1号机组->告警状态", "每 5 秒采集一次温度，算出平均值并输出 result"] : "flow" === this.kind ? ["温度超过80℃开启排风机，写入失败重试2次并记录日志", "设备离线时触发告警，恢复在线后解除告警并记录恢复时间"] : ["生成配电室智能监控大屏，含 6 台设备状态卡片与趋势面板", "做主煤流运输系统监控画面，带实时数据表与告警列表"];
    },
    resultMeta: function () {
      if (!this.displayResult) return "";
      var selectedValue5 = this.parsedScene && this.parsedScene.components && this.parsedScene.components.cells;
      if ("2d" === this.kind && Array.isArray(selectedValue5)) return selectedValue5.length + " 个组件";
      if ("flow" === this.kind && this.parsedFlow) {
        var selectedValue6 = this.parsedFlow.metadata || {};
        return (selectedValue6.nodes || []).length + (selectedValue6.endpoints || []).length + " 个节点 · " + (selectedValue6.connections || []).length + " 条连线";
      }
      return this.displayResult.length + " 字符";
    },
    displayResult: function () {
      return "2d" === this.kind && this.parsedScene ? JSON.stringify(this.parsedScene, null, 2) : "flow" === this.kind && this.parsedFlow ? JSON.stringify(this.parsedFlow, null, 2) : this.rawResult;
    },
    canExport2D: function () {
      return "2d" === this.kind && this.parsedScene && Array.isArray(this.parsedScene.components.cells) && this.parsedScene.components.cells.length > 0;
    },
    flowSummaryMessage: function () {
      if (!this.parsedFlow) return "";
      var selectedValue7 = this.parsedFlow.metadata || {};
      return "已识别 " + (Array.isArray(selectedValue7.nodes) ? selectedValue7.nodes.length : 0) + " 个处理节点、" + (Array.isArray(selectedValue7.endpoints) ? selectedValue7.endpoints.length : 0) + " 个入口端点、" + (Array.isArray(selectedValue7.connections) ? selectedValue7.connections.length : 0) + " 条连线";
    }
  },
  watch: {
    kind: function (valueB) {
      "analysis" !== valueB || this.devicesLoaded || this.loadDevices();
      this.rawResult = "";
      this.parsedScene = null;
      this.parsedFlow = null;
      this.flowWarnings = [];
      this.errorMsg = "";
    }
  },
  methods: {
    onPrimaryAction: function () {
      this.isAnalysis ? this.runAnalysis() : this.generate();
    },
    useExample: function (valueC) {
      this.prompt = valueC;
    },
    copyResult: function () {
      var componentInstance3 = this,
        displayResultValue = this.displayResult;
      if (displayResultValue) {
        var handleAction3 = function () {
            return componentInstance3.$message.success("已复制到剪贴板");
          },
          handleAction4 = function () {
            var createElementValue = document.createElement("textarea");
            createElementValue.value = displayResultValue;
            createElementValue.style.position = "fixed";
            createElementValue.style.opacity = "0";
            document.body.appendChild(createElementValue);
            createElementValue.select();
            try {
              document.execCommand("copy");
              handleAction3();
            } catch (localValue3) {
              componentInstance3.$message.error("复制失败，请手动选择内容复制");
            }
            document.body.removeChild(createElementValue);
          };
        navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(displayResultValue).then(handleAction3).catch(handleAction4) : handleAction4();
      }
    },
    loadDevices: function () {
      var componentInstance4 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue4() {
        var localValue4, localValue5, localValue6, localValue7, localValue8;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance4.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
            case 4:
              localValue4 = prevValue.sent;
              localValue5 = localValue4 && localValue4.data ? localValue4.data : localValue4;
              localValue6 = localValue5 && Array.isArray(localValue5.list) ? localValue5.list : [];
              localValue7 = [];
              (localValue8 = function (forEachValue) {
                Array.isArray(forEachValue) && forEachValue.forEach(function (item6) {
                  if (item6) {
                    var selectedValue8 = Array.isArray(item6.children) ? item6.children : [];
                    selectedValue8.length ? localValue8(selectedValue8) : item6.key && localValue7.push({
                      value: item6.key,
                      label: item6.text || item6.key
                    });
                  }
                });
              })(localValue6);
              componentInstance4.devices = localValue7;
              componentInstance4.devicesLoaded = true;
              prevValue.next = 17;
              break;
            case 14:
              prevValue.prev = 14;
              prevValue.t0 = prevValue.catch(1);
              componentInstance4.$message.error("读取设备清单失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0));
            case 17:
              return prevValue.prev = 17, componentInstance4.devicesLoading = false, prevValue.finish(17);
            case 20:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue4, null, [[1, 14, 17, 20]]);
      }))();
    },
    onDevicesChange: function (valueD) {
      this.selectedDevices = Array.isArray(valueD) ? valueD : [];
      this.loadDataPoints();
    },
    onPointsChange: function (valueE) {
      this.selectedPoints = Array.isArray(valueE) ? valueE : [];
    },
    loadDataPoints: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue5() {
        var localValue9, localValue10, localValue11;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (componentInstance5.pointOptions = [], componentInstance5.selectedPoints = [], componentInstance5.selectedDevices.length) {
                prevValue2.next = 4;
                break;
              }
              return prevValue2.abrupt("return");
            case 4:
              componentInstance5.pointsLoading = true;
              prevValue2.prev = 5;
              localValue9 = [];
              localValue10 = regeneratorRuntime.a().mark(function resolveValue6() {
                var localValue12, localValue13, localValue14, localValue15;
                return regeneratorRuntime.a().wrap(function (prevValue3) {
                  for (;;) switch (prevValue3.prev = prevValue3.next) {
                    case 0:
                      return localValue12 = componentInstance5.selectedDevices[localValue11], localValue13 = (componentInstance5.devices.filter(function (item7) {
                        return item7.value === localValue12;
                      })[0] || {}).label || "", prevValue3.next = 4, monitorApi.getDeviceModelDataList({
                        SelectDevice: [localValue12],
                        getType: 2
                      });
                    case 4:
                      localValue14 = prevValue3.sent;
                      localValue15 = localValue14 && localValue14.data ? localValue14.data : localValue14;
                      (localValue15 && Array.isArray(localValue15.list) ? localValue15.list : []).forEach(function (item8) {
                        (item8 && Array.isArray(item8.DataList) ? item8.DataList : []).forEach(function (item9) {
                          if (item9 && item9.uuid) {
                            var selectedValue9 = item9.name || item9.uuid;
                            localValue9.push({
                              value: item9.uuid,
                              label: localValue13 ? localValue13 + " · " + selectedValue9 : selectedValue9,
                              name: selectedValue9,
                              unit: item9.unit || item9.Unit || item9.data_unit || "",
                              deviceUuid: localValue12,
                              modelDataUuid: item9.uuid
                            });
                          }
                        });
                      });
                    case 8:
                    case "end":
                      return prevValue3.stop();
                  }
                }, resolveValue6);
              });
              localValue11 = 0;
            case 9:
              if (!(localValue11 < componentInstance5.selectedDevices.length)) {
                prevValue2.next = 14;
                break;
              }
              return prevValue2.delegateYield(localValue10(), "t0", 11);
            case 11:
              localValue11 += 1;
              prevValue2.next = 9;
              break;
            case 14:
              componentInstance5.pointOptions = localValue9;
              localValue9.length || componentInstance5.$message.warning("所选设备没有开启「记录」的数据点，无法做历史分析");
              prevValue2.next = 21;
              break;
            case 18:
              prevValue2.prev = 18;
              prevValue2.t1 = prevValue2.catch(5);
              componentInstance5.$message.error("读取数据点失败：" + (prevValue2.t1 && prevValue2.t1.message ? prevValue2.t1.message : prevValue2.t1));
            case 21:
              return prevValue2.prev = 21, componentInstance5.pointsLoading = false, prevValue2.finish(21);
            case 24:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue5, null, [[5, 18, 21, 24]]);
      }))();
    },
    detectRange: function (valueF) {
      return valueF ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(valueF) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(valueF) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(valueF) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(valueF) ? "1h" : "" : "";
    },
    autoMatchPoints: function (indexOfValue) {
      if (!indexOfValue || !this.pointOptions.length) return [];
      var derivedList3 = this.pointOptions.filter(function (item10) {
        return item10.name && indexOfValue.indexOf(item10.name) > -1;
      });
      return derivedList3.length ? derivedList3.map(function (item11) {
        return item11.value;
      }) : this.pointOptions.filter(function (item12) {
        return item12.label && indexOfValue.indexOf(item12.label.split(" · ")[0]) > -1;
      }).slice(0, 3).map(function (item13) {
        return item13.value;
      });
    },
    rerunAnalysis: function () {
      this.runAnalysis();
    },
    runAnalysis: function () {
      var componentInstance6 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue7() {
        var localValue16, localValue17, localValue18, localValue19, localValue20, localValue21, localValue22, localValue23, localValue24;
        return regeneratorRuntime.a().wrap(function (prevValue4) {
          for (;;) switch (prevValue4.prev = prevValue4.next) {
            case 0:
              if (componentInstance6.analysisError = "", !componentInstance6.analysisLoading) {
                prevValue4.next = 3;
                break;
              }
              return prevValue4.abrupt("return");
            case 3:
              if ((localValue16 = componentInstance6.detectRange(componentInstance6.prompt)) && (componentInstance6.rangeKey = localValue16), componentInstance6.selectedPoints.length || !componentInstance6.prompt.trim()) {
                prevValue4.next = 17;
                break;
              }
              if (componentInstance6.devicesLoaded) {
                prevValue4.next = 9;
                break;
              }
              return prevValue4.next = 9, componentInstance6.loadDevices();
            case 9:
              if (componentInstance6.selectedDevices.length) {
                prevValue4.next = 15;
                break;
              }
              if (!(localValue17 = componentInstance6.devices.filter(function (item14) {
                return componentInstance6.prompt.indexOf(item14.label) > -1;
              })[0])) {
                prevValue4.next = 15;
                break;
              }
              return componentInstance6.selectedDevices = [localValue17.value], prevValue4.next = 15, componentInstance6.loadDataPoints();
            case 15:
              (localValue18 = componentInstance6.autoMatchPoints(componentInstance6.prompt)).length && (componentInstance6.selectedPoints = localValue18);
            case 17:
              if (componentInstance6.selectedPoints.length) {
                prevValue4.next = 20;
                break;
              }
              return componentInstance6.$message.warning("请先选择要分析的数据点"), prevValue4.abrupt("return");
            case 20:
              if ((localValue19 = componentInstance6.pointOptions.filter(function (item15) {
                return componentInstance6.selectedPoints.indexOf(item15.value) > -1;
              })).length) {
                prevValue4.next = 24;
                break;
              }
              return componentInstance6.$message.warning("所选数据点已失效，请重新选择"), prevValue4.abrupt("return");
            case 24:
              return localValue20 = componentInstance6.rangeOptions.filter(function (item16) {
                return item16.key === componentInstance6.rangeKey;
              })[0] || componentInstance6.rangeOptions[1], componentInstance6.analysisLoading = true, prevValue4.prev = 26, localValue21 = localValue19.map(function (item17) {
                return {
                  DeviceUuid: item17.deviceUuid,
                  ModelDataUuid: item17.modelDataUuid
                };
              }), prevValue4.next = 30, dataHistoryApi.getTrendChartData({
                TimeIn: localValue20.bucket || 10,
                HistoryTime: localValue20.minutes,
                List: localValue21
              });
            case 30:
              if (localValue22 = prevValue4.sent, !(localValue23 = localValue22 && localValue22.data ? localValue22.data : localValue22) || localValue23.code === 0) {
                prevValue4.next = 36;
                break;
              }
              return componentInstance6.analysisError = localValue23 && localValue23.msg || "读取历史数据失败", componentInstance6.analysisResult = null, prevValue4.abrupt("return");
            case 36:
              localValue24 = localValue23 && Array.isArray(localValue23.data) ? localValue23.data : [];
              componentInstance6.analysisResult = componentInstance6.buildAnalysis(localValue24, localValue19, localValue20);
              componentInstance6.analysisResult.series.length || (componentInstance6.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围");
              prevValue4.next = 45;
              break;
            case 41:
              prevValue4.prev = 41;
              prevValue4.t0 = prevValue4.catch(26);
              componentInstance6.analysisError = "读取历史数据失败：" + (prevValue4.t0 && prevValue4.t0.message ? prevValue4.t0.message : prevValue4.t0);
              componentInstance6.analysisResult = null;
            case 45:
              return prevValue4.prev = 45, componentInstance6.analysisLoading = false, prevValue4.finish(45);
            case 48:
            case "end":
              return prevValue4.stop();
          }
        }, resolveValue7, null, [[26, 41, 45, 48]]);
      }))();
    },
    buildAnalysis: function (forEachValue2, forEachValue3, textValue) {
      var resultRecord = {},
        itemList3 = [];
      forEachValue3.forEach(function (item18) {
        var combinedText = item18.deviceUuid + "|" + item18.modelDataUuid;
        resultRecord[combinedText] = {
          key: combinedText,
          name: item18.label,
          unit: item18.unit || "",
          values: []
        };
        itemList3.push(combinedText);
      });
      forEachValue2.forEach(function (item19) {
        if (item19) {
          var selectedValue12 = item19.DeviceUuid || item19.device_uuid,
            selectedValue13 = item19.ModelDataUuid || item19.model_data_uuid,
            memberValue11 = resultRecord[selectedValue12 + "|" + selectedValue13];
          if (memberValue11) {
            var getTimeValue = new Date(item19.RecordTime || item19.record_time).getTime(),
              selectedValue14 = void 0 !== item19.DataValue && null !== item19.DataValue ? item19.DataValue : item19.data_value,
              numericValue6 = Number(selectedValue14);
            isFinite(getTimeValue) && isFinite(numericValue6) && memberValue11.values.push([getTimeValue, numericValue6]);
          }
        }
      });
      var itemList4 = [],
        itemList5 = [],
        numericValue5 = 0,
        textValue2 = "";
      itemList3.forEach(function (item20) {
        var item20Value = resultRecord[item20];
        if (item20Value.values.sort(function (leftItem, leftItem2) {
          return leftItem[0] - leftItem2[0];
        }), item20Value.values.length) {
          numericValue5 += item20Value.values.length;
          !textValue2 && item20Value.unit && (textValue2 = item20Value.unit);
          var numericValue7 = 0,
            computedValue9 = -1 / 0,
            computedValue10 = 1 / 0,
            numericValue8 = 0,
            numericValue9 = 0;
          item20Value.values.forEach(function (item21) {
            numericValue7 += item21[1];
            item21[1] > computedValue9 && (computedValue9 = item21[1], numericValue8 = item21[0]);
            item21[1] < computedValue10 && (computedValue10 = item21[1], numericValue9 = item21[0]);
          });
          item20Value.stats = {
            avg: numericValue7 / item20Value.values.length,
            max: computedValue9,
            min: computedValue10,
            maxTime: numericValue8,
            minTime: numericValue9,
            count: item20Value.values.length,
            first: item20Value.values[0][1],
            last: item20Value.values[item20Value.values.length - 1][1]
          };
          itemList4.push({
            name: item20Value.name,
            unit: item20Value.unit,
            data: pushResult(item20Value.values, 400)
          });
          itemList5.push({
            key: item20,
            name: item20Value.name,
            avg: isFiniteResult2(item20Value.stats.avg),
            max: isFiniteResult2(computedValue9),
            min: isFiniteResult2(computedValue10),
            count: item20Value.stats.count
          });
        }
      });
      var itemList6 = [],
        itemList7 = [],
        literalValue = null;
      if (itemList3.forEach(function (item22) {
        !literalValue && resultRecord[item22].values.length && (literalValue = resultRecord[item22]);
      }), literalValue) {
        var statsValue = literalValue.stats,
          computedValue8 = statsValue.max - statsValue.min,
          selectedValue10 = statsValue.avg !== 0 ? computedValue8 / Math.abs(statsValue.avg) * 100 : 0;
        itemList6.push({
          label: "平均值",
          value: isFiniteResult2(statsValue.avg),
          unit: literalValue.unit,
          sub: literalValue.name,
          tone: ""
        });
        itemList6.push({
          label: "最高值",
          value: isFiniteResult2(statsValue.max),
          unit: literalValue.unit,
          sub: resolveValue3(statsValue.maxTime),
          tone: "is-high"
        });
        itemList6.push({
          label: "最低值",
          value: isFiniteResult2(statsValue.min),
          unit: literalValue.unit,
          sub: resolveValue3(statsValue.minTime),
          tone: "is-low"
        });
        itemList6.push({
          label: "波动幅度",
          value: selectedValue10.toFixed(1),
          unit: "%",
          sub: "极差 " + isFiniteResult2(computedValue8) + (literalValue.unit || ""),
          tone: selectedValue10 > 30 ? "is-warn" : ""
        });
        var selectedValue11 = statsValue.first !== 0 ? (statsValue.last - statsValue.first) / Math.abs(statsValue.first) * 100 : 0,
          textValue3 = "整体保持平稳";
        selectedValue11 > 3 ? textValue3 = "整体呈上升趋势" : selectedValue11 < -3 && (textValue3 = "整体呈下降趋势");
        itemList7.push(textValue.text + "共采集 " + statsValue.count + " 条记录，" + literalValue.name + " 平均 " + isFiniteResult2(statsValue.avg) + (literalValue.unit || "") + "，区间" + textValue3 + (Math.abs(selectedValue11) >= 0.1 ? "（" + (selectedValue11 > 0 ? "+" : "") + selectedValue11.toFixed(1) + "%）" : "") + "。");
        itemList7.push("峰值 " + isFiniteResult2(statsValue.max) + (literalValue.unit || "") + " 出现在 " + resolveValue3(statsValue.maxTime) + "，谷值 " + isFiniteResult2(statsValue.min) + (literalValue.unit || "") + " 出现在 " + resolveValue3(statsValue.minTime) + "。");
        selectedValue10 > 30 ? itemList7.push("波动幅度达 " + selectedValue10.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : selectedValue10 < 5 && itemList7.push("波动幅度仅 " + selectedValue10.toFixed(1) + "%，运行较为稳定。");
        itemList4.length > 1 && itemList7.push("本次共对比 " + itemList4.length + " 个数据点，各点的平均/极值见上方统计表。");
      }
      return {
        series: itemList4,
        table: itemList5,
        kpis: itemList6,
        insights: itemList7,
        unit: textValue2,
        sampleCount: numericValue5,
        summary: forEachValue3.length + " 个数据点 · " + textValue.text
      };
    },
    fetchDataSources: function () {
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue8() {
        var localValue25, localValue26;
        return regeneratorRuntime.a().wrap(function (prevValue5) {
          for (;;) switch (prevValue5.prev = prevValue5.next) {
            case 0:
              return prevValue5.prev = 0, prevValue5.next = 3, aiApi.aiScriptDataSources();
            case 3:
              if (localValue25 = prevValue5.sent, !(localValue26 = localValue25 && localValue25.data ? localValue25.data : localValue25) || localValue26.code !== 0 || !Array.isArray(localValue26.result)) {
                prevValue5.next = 7;
                break;
              }
              return prevValue5.abrupt("return", localValue26.result);
            case 7:
              prevValue5.next = 11;
              break;
            case 9:
              prevValue5.prev = 9;
              prevValue5.t0 = prevValue5.catch(0);
            case 11:
              return prevValue5.abrupt("return", []);
            case 12:
            case "end":
              return prevValue5.stop();
          }
        }, resolveValue8, null, [[0, 9]]);
      }))();
    },
    fetchFlowContext: function () {
      var componentInstance7 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue9() {
        var localValue27, localValue28, localValue29, localValue30, localValue31;
        return regeneratorRuntime.a().wrap(function (prevValue6) {
          for (;;) switch (prevValue6.prev = prevValue6.next) {
            case 0:
              return localValue27 = {
                components: [],
                dataSources: []
              }, prevValue6.next = 3, Promise.allSettled([flowApi.flowComponents(), componentInstance7.fetchDataSources()]);
            case 3:
              return "fulfilled" === (localValue28 = prevValue6.sent)[0].status && (localValue29 = localValue28[0].value, localValue30 = localValue29 && localValue29.data ? localValue29.data : localValue29, localValue31 = localValue30 && Array.isArray(localValue30.data) ? localValue30.data : [], localValue27.components = localValue31.map(function (item23) {
                var entityRecord2 = {
                  type: item23.type,
                  label: item23.labelCn || item23.label || item23.type,
                  description: item23.descCn || item23.desc || "",
                  category: item23.category || item23.sourceCategory || "",
                  relationTypes: item23.relationTypes || [],
                  componentKind: item23.componentKind || "",
                  unsafe: Boolean(item23.unsafe),
                  notInput: Boolean(item23.notInput),
                  notOutput: Boolean(item23.notOutput),
                  fields: (item23.fields || []).map(function (item24) {
                    return componentInstance7.flowPromptField(item24);
                  }),
                  routerForm: item23.routerForm || item23.router || null
                };
                return "ai/agent" === item23.type && Array.isArray(item23.toolOptions) && (entityRecord2.toolOptions = item23.toolOptions), String(item23.type || "").indexOf("ai/") === 0 && (entityRecord2.aiProviders = item23.aiProviders || [], entityRecord2.aiEmbeddingProviders = item23.aiEmbeddingProviders || []), entityRecord2;
              })), "fulfilled" === localValue28[1].status && (localValue27.dataSources = localValue28[1].value), prevValue6.abrupt("return", localValue27);
            case 7:
            case "end":
              return prevValue6.stop();
          }
        }, resolveValue9);
      }))();
    },
    flowPromptField: function (componentValue) {
      var componentInstance8 = this,
        resultRecord2 = {};
      if (["name", "type", "label", "labelCn", "desc", "descCn", "required", "defaultValue", "rules", "ref", "hide", "multiple", "unique", "caseType", "widget", "group", "dependsOn", "strategy", "providerType", "validate", "placeholder", "rows", "tableColumn", "refCanvasEndpoints", "showWhenRef"].forEach(function (item25) {
        componentValue && void 0 !== componentValue[item25] && null !== componentValue[item25] && (resultRecord2[item25] = componentValue[item25]);
      }), componentValue && componentValue.component) {
        var componentValue2 = componentValue.component;
        resultRecord2.component = {};
        ["type", "options", "multiple", "allowCreate", "filterable", "clearable"].forEach(function (item26) {
          void 0 !== componentValue2[item26] && null !== componentValue2[item26] && (resultRecord2.component[item26] = componentValue2[item26]);
        });
      }
      return componentValue && Array.isArray(componentValue.fields) && (resultRecord2.fields = componentValue.fields.map(function (item27) {
        return componentInstance8.flowPromptField(item27);
      })), resultRecord2;
    },
    generate: function () {
      var componentInstance9 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue10() {
        var localValue32, localValue33, localValue34, localValue35;
        return regeneratorRuntime.a().wrap(function (prevValue7) {
          for (;;) switch (prevValue7.prev = prevValue7.next) {
            case 0:
              if (componentInstance9.errorMsg = "", componentInstance9.prompt.trim()) {
                prevValue7.next = 4;
                break;
              }
              return componentInstance9.$message.warning("请输入需求描述"), prevValue7.abrupt("return");
            case 4:
              if (!componentInstance9.loading) {
                prevValue7.next = 6;
                break;
              }
              return prevValue7.abrupt("return");
            case 6:
              if (componentInstance9.loading = true, componentInstance9.rawResult = "", componentInstance9.parsedScene = null, componentInstance9.parsedFlow = null, componentInstance9.flowWarnings = [], componentInstance9.clampedCount = 0, componentInstance9.droppedCount = 0, prevValue7.prev = 13, "2d" !== componentInstance9.kind) {
                prevValue7.next = 20;
                break;
              }
              return prevValue7.next = 17, aiApi.ai2dGenerate({
                prompt: componentInstance9.prompt,
                canvas: {
                  width: 1920,
                  height: 1080
                },
                mode: "replace",
                currentLayer: {},
                currentComponents: {},
                images: [],
                availableShapes: []
              });
            case 17:
              localValue32 = prevValue7.sent;
              prevValue7.next = 43;
              break;
            case 20:
              if ("3d" !== componentInstance9.kind) {
                prevValue7.next = 26;
                break;
              }
              return prevValue7.next = 23, aiApi.ai3dGenerate({
                prompt: componentInstance9.prompt,
                canvas: {
                  width: 1920,
                  height: 1080
                },
                mode: "replace",
                currentScene: {}
              });
            case 23:
              localValue32 = prevValue7.sent;
              prevValue7.next = 43;
              break;
            case 26:
              if ("flow" !== componentInstance9.kind) {
                prevValue7.next = 37;
                break;
              }
              return prevValue7.next = 29, componentInstance9.fetchFlowContext();
            case 29:
              if ((localValue33 = prevValue7.sent).components.length) {
                prevValue7.next = 32;
                break;
              }
              throw new Error("加载流程组件清单失败，请刷新页面后重试");
            case 32:
              return prevValue7.next = 34, aiApi.aiFlowGenerate({
                prompt: componentInstance9.prompt,
                flowContext: localValue33
              });
            case 34:
              localValue32 = prevValue7.sent;
              prevValue7.next = 43;
              break;
            case 37:
              return prevValue7.next = 39, componentInstance9.fetchDataSources();
            case 39:
              return localValue34 = prevValue7.sent, prevValue7.next = 42, aiApi.aiScriptGenerate({
                prompt: componentInstance9.prompt,
                scriptType: "custom",
                dataSources: localValue34
              });
            case 42:
              localValue32 = prevValue7.sent;
            case 43:
              (localValue35 = localValue32 && localValue32.data ? localValue32.data : localValue32).code && localValue35.code !== 0 ? componentInstance9.errorMsg = localValue35.msg || "生成失败" : (componentInstance9.rawResult = "string" == typeof localValue35.result ? localValue35.result : JSON.stringify(localValue35.result, null, 2), "flow" === componentInstance9.kind ? componentInstance9.applyParsedFlow() : componentInstance9.applyParsedScene());
              prevValue7.next = 50;
              break;
            case 47:
              prevValue7.prev = 47;
              prevValue7.t0 = prevValue7.catch(13);
              componentInstance9.errorMsg = "调用生成服务失败：" + (prevValue7.t0 && prevValue7.t0.message ? prevValue7.t0.message : prevValue7.t0);
            case 50:
              return prevValue7.prev = 50, componentInstance9.loading = false, prevValue7.finish(50);
            case 53:
            case "end":
              return prevValue7.stop();
          }
        }, resolveValue10, null, [[13, 47, 50, 53]]);
      }))();
    },
    parseJsonResult: function (valueG) {
      var normalizedText2 = String(valueG || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      try {
        return JSON.parse(normalizedText2);
      } catch (localValue36) {
        var indexOfValue2 = normalizedText2.indexOf("{"),
          lastIndexOfValue = normalizedText2.lastIndexOf("}");
        if (indexOfValue2 >= 0 && lastIndexOfValue > indexOfValue2) return JSON.parse(normalizedText2.slice(indexOfValue2, lastIndexOfValue + 1));
        throw localValue36;
      }
    },
    applyParsedFlow: function () {
      var localValue37;
      try {
        localValue37 = this.parseJsonResult(this.rawResult);
      } catch (localValue38) {
        return this.parsedFlow = null, this.flowWarnings = [], void (this.errorMsg = "AI 返回的流程不是有效 JSON：" + (localValue38 && localValue38.message ? localValue38.message : localValue38));
      }
      var validateFlowDslValue = this.validateFlowDsl(localValue37);
      this.parsedFlow = validateFlowDslValue.flow;
      this.flowWarnings = validateFlowDslValue.warnings;
      this.errorMsg = validateFlowDslValue.error || "";
      validateFlowDslValue.error && (this.parsedFlow = null);
    },
    validateFlowDsl: function (valueH) {
      var componentInstance10 = this,
        itemList8 = [],
        selectedValue15 = valueH && "object" === typeofValue(valueH) ? JSON.parse(JSON.stringify(valueH)) : null;
      if (!selectedValue15 || !selectedValue15.ruleChain || !selectedValue15.metadata) return {
        flow: null,
        error: "流程必须包含 ruleChain 和 metadata",
        warnings: itemList8
      };
      var metadataValue = selectedValue15.metadata;
      Array.isArray(metadataValue.nodes) || (metadataValue.nodes = []);
      Array.isArray(metadataValue.endpoints) || (metadataValue.endpoints = []);
      Array.isArray(metadataValue.connections) || (metadataValue.connections = []);
      var derivedList4 = metadataValue.nodes.concat(metadataValue.endpoints);
      if (!derivedList4.length) return {
        flow: null,
        error: "流程至少需要一个处理节点或入口端点",
        warnings: itemList8
      };
      var itemList9 = ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/deviceStatusInput", "ism/staleDetector"];
      if (!derivedList4.some(function (item28) {
        return item28 && ("ec" === item28.componentKind || itemList9.indexOf(item28.type) >= 0 || String(item28.type || "").indexOf("endpoint/") === 0);
      })) return {
        flow: null,
        error: "流程缺少入口节点，请描述设备数据、告警、状态、定时或外部请求触发方式",
        warnings: itemList8
      };
      for (var localValue39, valueSet = new Set(), handleAction5 = function () {
          var numericValue10Value = derivedList4[numericValue10];
          if (!numericValue10Value || !String(numericValue10Value.id || "").trim()) return {
            v: {
              flow: null,
              error: "流程存在缺少 id 的节点",
              warnings: itemList8
            }
          };
          if (valueSet.has(numericValue10Value.id)) return {
            v: {
              flow: null,
              error: "流程存在重复节点 id：" + numericValue10Value.id,
              warnings: itemList8
            }
          };
          if (valueSet.add(numericValue10Value.id), !String(numericValue10Value.type || "").trim()) return {
            v: {
              flow: null,
              error: "节点 " + numericValue10Value.id + " 缺少 type",
              warnings: itemList8
            }
          };
          numericValue10Value.name = numericValue10Value.name || numericValue10Value.id;
          numericValue10Value.debugMode = false !== numericValue10Value.debugMode;
          numericValue10Value.additionalInfo = Object.assign({}, numericValue10Value.additionalInfo || {});
          null != numericValue10Value.x && null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = Number(numericValue10Value.x) || 100);
          null != numericValue10Value.y && null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = Number(numericValue10Value.y) || 140);
          null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = 100 + numericValue10 % 6 * 220);
          null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = 140 + 120 * Math.floor(numericValue10 / 6));
          var selectedValue16 = numericValue10Value.configuration || {};
          ["deviceUuid", "dataUuid", "dataUuids"].some(function (item29) {
            return componentInstance10.isFlowPlaceholder(selectedValue16[item29]);
          }) && itemList8.push(numericValue10Value.name + " 含待替换设备或点位 UUID");
        }, numericValue10 = 0; numericValue10 < derivedList4.length; numericValue10 += 1) if (localValue39 = handleAction5()) return localValue39.v;
      for (var numericValue11 = 0; numericValue11 < metadataValue.connections.length; numericValue11 += 1) {
        var numericValue11Value = metadataValue.connections[numericValue11];
        if (!numericValue11Value || !valueSet.has(numericValue11Value.fromId) || !valueSet.has(numericValue11Value.toId)) return {
          flow: null,
          error: "连线引用了不存在的节点：" + (numericValue11Value && numericValue11Value.fromId) + " → " + (numericValue11Value && numericValue11Value.toId),
          warnings: itemList8
        };
        numericValue11Value.type = numericValue11Value.type || "Success";
      }
      return metadataValue.endpoints.forEach(function (item30) {
        (item30.routers || []).forEach(function (item31) {
          var selectedValue17 = item31 && item31.to && (item31.to.path || item31.to.to);
          if (selectedValue17 && String(selectedValue17).indexOf(":") >= 0) {
            var popValue = String(selectedValue17).split(":").pop();
            popValue && !valueSet.has(popValue) && itemList8.push((item30.name || item30.id) + " 的路由目标不存在：" + popValue);
          }
        });
      }), selectedValue15.ruleChain = {
        id: String(selectedValue15.ruleChain.id || "ai-flow-" + Date.now()),
        name: String(selectedValue15.ruleChain.name || this.prompt.slice(0, 30) || "AI 流程"),
        root: false !== selectedValue15.ruleChain.root
      }, {
        flow: selectedValue15,
        error: "",
        warnings: itemList8
      };
    },
    isFlowPlaceholder: function (someValue) {
      var componentInstance11 = this;
      return Array.isArray(someValue) ? someValue.some(function (item32) {
        return componentInstance11.isFlowPlaceholder(item32);
      }) : "string" == typeof someValue && (!someValue.trim() || /<[^>]+>|待替换|请替换|uuid/i.test(someValue));
    },
    applyFlow: function () {
      var componentInstance12 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue11() {
        var localValue40, localValue41, localValue42, localValue43, localValue44, localValue45, localValue46;
        return regeneratorRuntime.a().wrap(function (prevValue8) {
          for (;;) switch (prevValue8.prev = prevValue8.next) {
            case 0:
              if (componentInstance12.parsedFlow) {
                prevValue8.next = 3;
                break;
              }
              return componentInstance12.$message.error("没有可保存的有效流程"), prevValue8.abrupt("return");
            case 3:
              return componentInstance12.applyingFlow = true, prevValue8.prev = 4, localValue40 = componentInstance12.parsedFlow.metadata || {}, localValue41 = (localValue40.nodes || []).length + (localValue40.endpoints || []).length, prevValue8.next = 9, flowApi.flowSave({
                FlowUuid: "",
                Name: componentInstance12.parsedFlow.ruleChain.name || componentInstance12.prompt.slice(0, 30) || "AI 流程",
                Description: "AI 生成流程：" + localValue41 + " 个节点，" + (localValue40.connections || []).length + " 条连线",
                Status: 0,
                Version: 0,
                DraftJSON: JSON.stringify(componentInstance12.parsedFlow)
              });
            case 9:
              if (localValue42 = prevValue8.sent, localValue43 = localValue42 && localValue42.data ? localValue42.data : localValue42, localValue44 = localValue43 && localValue43.data ? localValue43.data : localValue43, (localValue45 = localValue44 && (localValue44.FlowUuid || localValue44.flowUuid || localValue44.uuid)) && (!localValue43 || void 0 === localValue43.code || localValue43.code === 0)) {
                prevValue8.next = 15;
                break;
              }
              throw new Error(localValue43 && (localValue43.msg || localValue43.message) || "保存流程草稿失败");
            case 15:
              componentInstance12.$message.success("流程草稿已保存，正在打开设计器");
              componentInstance12.$router.push("/FlowDesigner/" + localValue45);
              prevValue8.next = 23;
              break;
            case 19:
              prevValue8.prev = 19;
              prevValue8.t0 = prevValue8.catch(4);
              localValue46 = prevValue8.t0 && prevValue8.t0.response && prevValue8.t0.response.data;
              componentInstance12.$message.error(localValue46 && (localValue46.msg || localValue46.message) || prevValue8.t0.message || "保存流程草稿失败");
            case 23:
              return prevValue8.prev = 23, componentInstance12.applyingFlow = false, prevValue8.finish(23);
            case 26:
            case "end":
              return prevValue8.stop();
          }
        }, resolveValue11, null, [[4, 19, 23, 26]]);
      }))();
    },
    parseScene: function (valueJ) {
      try {
        return screenSizeUtils.parseAiJsonText(valueJ);
      } catch (localValue47) {
        return null;
      }
    },
    validate2DScene: function (layerValue) {
      var selectedValue18 = layerValue && layerValue.layer ? layerValue.layer : {},
        selectedValue19 = Number(selectedValue18.width) || 1920,
        selectedValue20 = Number(selectedValue18.height) || 1080,
        selectedValue21 = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [];
      if (!Number.isFinite(selectedValue19) || !Number.isFinite(selectedValue20) || selectedValue19 <= 0 || selectedValue20 <= 0) return "AI 返回的画布尺寸无效";
      for (var numericValue12 = 0; numericValue12 < selectedValue21.length; numericValue12 += 1) {
        var selectedValue22 = selectedValue21[numericValue12] || {},
          numericValue13 = Number(selectedValue22.x),
          numericValue14 = Number(selectedValue22.y),
          numericValue15 = Number(selectedValue22.width),
          numericValue16 = Number(selectedValue22.height);
        if (!selectedValue22.shape || ![numericValue13, numericValue14, numericValue15, numericValue16].every(Number.isFinite) || numericValue15 <= 0 || numericValue16 <= 0) return "第 " + (numericValue12 + 1) + " 个组件的 shape、坐标或尺寸无效";
        if (numericValue13 < 0 || numericValue14 < 0 || numericValue13 + numericValue15 > selectedValue19 || numericValue14 + numericValue16 > selectedValue20) return "第 " + (numericValue12 + 1) + " 个组件超出画布边界";
      }
      return "";
    },
    applyParsedScene: function () {
      if ("2d" === this.kind) {
        var localValue48;
        try {
          localValue48 = screenSizeUtils.parseAiJsonText(this.rawResult);
        } catch (localValue49) {
          return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = localValue49 && localValue49.message ? localValue49.message : String(localValue49));
        }
        if (!localValue48 || !localValue48.components || !Array.isArray(localValue48.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
        var selectedValue23 = localValue48.layer || {},
          widthRecord = {
            width: Number(selectedValue23.width) || 1920,
            height: Number(selectedValue23.height) || 1080
          },
          calculateScreenLayerSizeValue = screenSizeUtils.calculateScreenLayerSize(localValue48, widthRecord),
          clampedValue = calculateScreenLayerSizeValue.clamped,
          droppedValue = calculateScreenLayerSizeValue.dropped;
        this.clampedCount = clampedValue.length;
        this.droppedCount = droppedValue.length;
        var validate2DSceneValue = this.validate2DScene(localValue48);
        if (validate2DSceneValue) return this.parsedScene = null, void (this.errorMsg = validate2DSceneValue);
        this.parsedScene = sceneDefaults.normalizeScene({
          layer: selectedValue23,
          components: localValue48.components
        });
        this.errorMsg = "";
      } else this.parsedScene = null;
    },
    apply2D: function () {
      var componentInstance13 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue12() {
        return regeneratorRuntime.a().wrap(function (prevValue9) {
          for (;;) switch (prevValue9.prev = prevValue9.next) {
            case 0:
              if (componentInstance13.parsedScene) {
                prevValue9.next = 3;
                break;
              }
              return componentInstance13.$message.error("生成结果不是有效的 2D 场景 JSON"), prevValue9.abrupt("return");
            case 3:
              return prevValue9.next = 5, componentInstance13.createAndOpen2D(componentInstance13.parsedScene);
            case 5:
            case "end":
              return prevValue9.stop();
          }
        }, resolveValue12);
      }))();
    },
    createAndOpen2D: function (layerValue2) {
      var componentInstance14 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue13() {
        var localValue50, localValue51, localValue52, localValue53;
        return regeneratorRuntime.a().wrap(function (prevValue10) {
          for (;;) switch (prevValue10.prev = prevValue10.next) {
            case 0:
              return prevValue10.prev = 0, prevValue10.next = 3, displayModelApi.displayModelAdd({
                name: componentInstance14.prompt.slice(0, 30),
                DisplayType: 1
              });
            case 3:
              if (localValue50 = prevValue10.sent, localValue51 = localValue50 && localValue50.data ? localValue50.data : localValue50, localValue52 = localValue51.DisplayModelUid) {
                prevValue10.next = 9;
                break;
              }
              return componentInstance14.$message.error("创建组态失败：未返回模型ID（code=" + localValue51.code + "）"), prevValue10.abrupt("return", false);
            case 9:
              return prevValue10.next = 11, componentInstance14.fetchDefaultPageId(localValue52);
            case 11:
              if (localValue53 = prevValue10.sent) {
                prevValue10.next = 14;
                break;
              }
              return prevValue10.abrupt("return", false);
            case 14:
              return prevValue10.next = 16, displayModelApi.saveDisplayModelLayerData({
                muid: localValue52,
                pageid: localValue53,
                saveData: {
                  layer: layerValue2.layer || {
                    width: 1920,
                    height: 1080,
                    backColor: "#061321"
                  },
                  components: layerValue2.components
                }
              });
            case 16:
              return componentInstance14.$message.success("已生成，正在打开编辑器"), componentInstance14.$router.push("/DisPlayEditor/" + localValue52), prevValue10.abrupt("return", true);
            case 21:
              return prevValue10.prev = 21, prevValue10.t0 = prevValue10.catch(0), componentInstance14.$message.error("应用失败：" + (prevValue10.t0 && prevValue10.t0.message ? prevValue10.t0.message : prevValue10.t0)), prevValue10.abrupt("return", false);
            case 25:
            case "end":
              return prevValue10.stop();
          }
        }, resolveValue13, null, [[0, 21]]);
      }))();
    },
    export2DJson: function () {
      if (this.canExport2D) {
        var graphViewRecord = {
            GraphView: this.parsedScene.components,
            GraphElements: {
              height: this.parsedScene.layer.height,
              width: this.parsedScene.layer.width,
              backColor: this.parsedScene.layer.backColor,
              backgroundImage: this.parsedScene.layer.backgroundImage || ""
            }
          },
          encryptSm4Value = sm4Crypto.encryptSm4(JSON.stringify(graphViewRecord)),
          combinedText2 = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(encryptSm4Value),
          createElementValue2 = document.createElement("a");
        createElementValue2.href = combinedText2;
        createElementValue2.download = (this.prompt.slice(0, 30) || "ism-2d") + ".json";
        document.body.appendChild(createElementValue2);
        createElementValue2.click();
        document.body.removeChild(createElementValue2);
        this.$message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
      } else this.$message.error("暂无可导出的 2D 场景");
    },
    choiceImportFile: function () {
      this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
    },
    import2DJson: function (event) {
      var componentInstance15 = this,
        selectedValue24 = event.target.files && event.target.files[0];
      if (selectedValue24) {
        var fileReaderInstance = new FileReader();
        fileReaderInstance.onload = function (eventInfo) {
          try {
            var decryptSm4Value = sm4Crypto.decryptSm4(eventInfo.target.result),
              parsedData = JSON.parse(decryptSm4Value),
              selectedValue25 = "GraphView" in parsedData ? parsedData.GraphView : parsedData.components || parsedData,
              normalizeSceneValue = sceneDefaults.normalizeScene({
                layer: parsedData.GraphElements || {},
                components: selectedValue25
              });
            componentInstance15.kind = "2d";
            componentInstance15.parsedScene = normalizeSceneValue;
            componentInstance15.rawResult = JSON.stringify(normalizeSceneValue, null, 2);
            componentInstance15.errorMsg = "";
            componentInstance15.$message.success("已解密并载入 2D 场景，可导出或新建组态");
          } catch (localValue54) {
            componentInstance15.$message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
          }
        };
        fileReaderInstance.readAsText(selectedValue24);
        event.target.value = "";
      }
    },
    fetchDefaultPageId: function (valueK) {
      var componentInstance16 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue14() {
        var localValue55, localValue56, localValue57;
        return regeneratorRuntime.a().wrap(function (prevValue11) {
          for (;;) switch (prevValue11.prev = prevValue11.next) {
            case 0:
              return prevValue11.prev = 0, prevValue11.next = 3, displayModelApi.getDisplayModelLayerData({
                muid: valueK
              });
            case 3:
              if (localValue55 = prevValue11.sent, localValue56 = localValue55 && localValue55.data && Array.isArray(localValue55.data.layer) ? localValue55.data.layer : [], localValue57 = localValue56.length ? localValue56[0].PageId || localValue56[0].pageUuid || localValue56[0].pageid : "") {
                prevValue11.next = 9;
                break;
              }
              return componentInstance16.$message.error("读取页面失败：模型尚未初始化页面"), prevValue11.abrupt("return", "");
            case 9:
              return prevValue11.abrupt("return", localValue57);
            case 12:
              return prevValue11.prev = 12, prevValue11.t0 = prevValue11.catch(0), componentInstance16.$message.error("读取页面失败：" + (prevValue11.t0 && prevValue11.t0.message ? prevValue11.t0.message : prevValue11.t0)), prevValue11.abrupt("return", "");
            case 16:
            case "end":
              return prevValue11.stop();
          }
        }, resolveValue14, null, [[0, 12]]);
      }))();
    },
    apply3D: function () {
      var componentInstance17 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue15() {
        var localValue58, localValue59, localValue60, localValue61, localValue62, localValue63, localValue64;
        return regeneratorRuntime.a().wrap(function (prevValue12) {
          for (;;) switch (prevValue12.prev = prevValue12.next) {
            case 0:
              if ((localValue58 = componentInstance17.parseScene(componentInstance17.rawResult)) && localValue58.scene) {
                prevValue12.next = 4;
                break;
              }
              return componentInstance17.$message.error("生成结果不是有效的 3D 场景 JSON"), prevValue12.abrupt("return");
            case 4:
              if (!(localValue59 = componentInstance17.validate3DScene(localValue58))) {
                prevValue12.next = 8;
                break;
              }
              return componentInstance17.$message.error(localValue59), prevValue12.abrupt("return");
            case 8:
              if ((localValue60 = resolveValue2(localValue58)) && localValue60.objects.length) {
                prevValue12.next = 12;
                break;
              }
              return componentInstance17.$message.error("未解析到任何 3D 对象"), prevValue12.abrupt("return");
            case 12:
              return prevValue12.prev = 12, prevValue12.next = 15, displayModelApi.displayModelAdd({
                name: componentInstance17.prompt.slice(0, 30),
                DisplayType: 2
              });
            case 15:
              if (localValue61 = prevValue12.sent, localValue62 = localValue61 && localValue61.data ? localValue61.data : localValue61, localValue63 = localValue62.DisplayModelUid) {
                prevValue12.next = 21;
                break;
              }
              return componentInstance17.$message.error("创建组态失败：未返回模型ID（code=" + localValue62.code + "）"), prevValue12.abrupt("return");
            case 21:
              return prevValue12.next = 23, componentInstance17.fetchDefaultPageId(localValue63);
            case 23:
              if (localValue64 = prevValue12.sent) {
                prevValue12.next = 26;
                break;
              }
              return prevValue12.abrupt("return");
            case 26:
              return prevValue12.next = 28, displayModelApi.saveDisplayModelLayerData({
                muid: localValue63,
                pageid: localValue64,
                saveData: {
                  layer: {
                    backColor: localValue58.scene.background || "#0b1a2b"
                  },
                  components: localValue60
                }
              });
            case 28:
              componentInstance17.$message.success("已生成，正在打开 3D 编辑器");
              componentInstance17.$router.push("/DisPlay3DEditor/" + localValue63);
              prevValue12.next = 35;
              break;
            case 32:
              prevValue12.prev = 32;
              prevValue12.t0 = prevValue12.catch(12);
              componentInstance17.$message.error("应用失败：" + (prevValue12.t0 && prevValue12.t0.message ? prevValue12.t0.message : prevValue12.t0));
            case 35:
            case "end":
              return prevValue12.stop();
          }
        }, resolveValue15, null, [[12, 32]]);
      }))();
    },
    validate3DScene: function (sceneValue3) {
      var selectedValue26 = sceneValue3 && sceneValue3.scene;
      if (!selectedValue26 || !Array.isArray(selectedValue26.objects) || selectedValue26.objects.length === 0) return "3D 场景缺少 objects";
      if (selectedValue26.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
      if (void 0 !== selectedValue26.background && !/^#[0-9a-fA-F]{6}$/.test(String(selectedValue26.background))) return "3D 场景 background 必须是六位十六进制颜色";
      for (var itemList10 = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], valueSet2 = new Set(), numericValue17 = 0; numericValue17 < selectedValue26.objects.length; numericValue17 += 1) {
        var selectedValue27 = selectedValue26.objects[numericValue17] || {};
        if (!selectedValue27.id || valueSet2.has(selectedValue27.id)) return "3D 场景存在重复或缺失的对象 id";
        if (valueSet2.add(selectedValue27.id), !itemList10.includes(String(selectedValue27.type || "").toLowerCase())) return "第 " + (numericValue17 + 1) + " 个 3D 对象 type 无效";
        if (!Array.isArray(selectedValue27.position) || selectedValue27.position.length !== 3 || !selectedValue27.position.every(Number.isFinite)) return "第 " + (numericValue17 + 1) + " 个 3D 对象 position 无效";
        if (!Array.isArray(selectedValue27.rotation) || selectedValue27.rotation.length !== 3 || !selectedValue27.rotation.every(Number.isFinite)) return "第 " + (numericValue17 + 1) + " 个 3D 对象 rotation 无效";
        if (!Array.isArray(selectedValue27.scale) || selectedValue27.scale.length !== 3 || !selectedValue27.scale.every(function (item33) {
          return Number.isFinite(item33) && item33 > 0;
        })) return "第 " + (numericValue17 + 1) + " 个 3D 对象 scale 无效";
        if (!/^#[0-9a-fA-F]{6}$/.test(String(selectedValue27.color || ""))) return "第 " + (numericValue17 + 1) + " 个 3D 对象 color 无效";
        if ("import" === String(selectedValue27.type).toLowerCase() && !String(selectedValue27.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
      }
      return "";
    },
    goWorkbench: function () {
      this.rawResult.trim() ? this.$router.push({
        path: "/ScriptCompare",
        query: {
          script: this.rawResult,
          prompt: this.prompt
        }
      }) : this.$message.error("没有可运行的脚本内容");
    },
    saveScript: function () {
      var componentInstance18 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue16() {
        return regeneratorRuntime.a().wrap(function (prevValue13) {
          for (;;) switch (prevValue13.prev = prevValue13.next) {
            case 0:
              if (componentInstance18.rawResult.trim()) {
                prevValue13.next = 3;
                break;
              }
              return componentInstance18.$message.error("没有可保存的脚本内容"), prevValue13.abrupt("return");
            case 3:
              return prevValue13.prev = 3, prevValue13.next = 6, scriptApi.addScript({
                ScriptName: componentInstance18.prompt.slice(0, 30),
                ScriptContent: componentInstance18.rawResult,
                ScriptType: 0
              });
            case 6:
              componentInstance18.$message.success("脚本已保存到脚本库");
              prevValue13.next = 12;
              break;
            case 9:
              prevValue13.prev = 9;
              prevValue13.t0 = prevValue13.catch(3);
              componentInstance18.$message.error("保存失败：" + (prevValue13.t0 && prevValue13.t0.message ? prevValue13.t0.message : prevValue13.t0));
            case 12:
            case "end":
              return prevValue13.stop();
          }
        }, resolveValue16, null, [[3, 9]]);
      }))();
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-21f27fea.css */
.analysis-trend-chart {
  width: 100%;
  height: 100%;
  min-height: 220px;
}
.ai-generate-page {
  --ag-primary: #13c2c2;
  --ag-primary-deep: #0e9c9c;
  --ag-primary-soft: #e8fafa;
  --ag-text: rgba(0, 0, 0, 0.85);
  --ag-text-2: rgba(0, 0, 0, 0.45);
  --ag-text-3: rgba(0, 0, 0, 0.3);
  --ag-border: #ebeff2;
  --ag-bg-subtle: #f7f9fa;
  padding: 0 16px 16px;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
}
.ai-generate-page,
.ag-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 16px;
}
.ag-head {
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.ag-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--ag-text);
}
.ag-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ag-text-2);
}
.ag-status {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 14px;
  border: 1px solid var(--ag-border);
  border-radius: 15px;
  background: #fff;
  font-size: 12px;
  color: var(--ag-text-2);
  white-space: nowrap;
}
.ag-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ag-primary);
  -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
  box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.16);
}
.ag-body {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: stretch;
  -ms-flex-align: stretch;
  align-items: stretch;
  gap: 16px;
  min-height: calc(100vh - 330px);
}
.ag-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 18px;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--ag-border);
  border-radius: 12px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
}
.ag-left {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 420px;
  flex: 0 0 420px;
  max-width: 420px;
}
.ag-right {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-width: 0;
  gap: 14px;
}
.ag-panel-head {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
  min-height: 24px;
}
.ag-panel-head,
.ag-panel-head-main {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.ag-panel-head-main {
  gap: 8px;
  min-width: 0;
}
.ag-panel-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ag-text);
}
.ag-panel-hint {
  font-size: 12px;
  color: var(--ag-text-3);
}
.ag-tag {
  height: 20px;
  padding: 0 8px;
  border-radius: 4px;
  background: var(--ag-primary-soft);
  color: var(--ag-primary-deep);
  font-size: 11px;
  line-height: 20px;
  white-space: nowrap;
}
.ag-head-tools {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  -ms-flex-negative: 0;
  flex-shrink: 0;
}
.ag-tabs {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 4px;
  padding: 4px;
  background: #f1f4f6;
  border-radius: 10px;
}
.ag-tab {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  height: 34px;
  padding: 0 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  cursor: pointer;
  -webkit-transition: background 0.18s, color 0.18s, -webkit-box-shadow 0.18s;
  transition: background 0.18s, color 0.18s, -webkit-box-shadow 0.18s;
  transition: background 0.18s, color 0.18s, box-shadow 0.18s;
  transition: background 0.18s, color 0.18s, box-shadow 0.18s, -webkit-box-shadow 0.18s;
}
.ag-tab:hover {
  color: var(--ag-primary-deep);
}
.ag-tab.is-active {
  background: var(--ag-primary);
  color: #fff;
  font-weight: 600;
  -webkit-box-shadow: 0 2px 8px rgba(19, 194, 194, 0.32);
  box-shadow: 0 2px 8px rgba(19, 194, 194, 0.32);
}
.ag-field {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
}
.ag-field-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.65);
}
.ag-field-head label {
  font-weight: 500;
  margin: 0;
}
.ag-count {
  color: var(--ag-text-3);
  font-variant-numeric: tabular-nums;
}
.ag-count.is-warn {
  color: #faad14;
}
.ag-textarea.ant-input {
  padding: 12px 14px;
  border-color: #e6eaee;
  border-radius: 10px;
  background: #fbfcfd;
  font-size: 13px;
  line-height: 1.7;
  -webkit-transition: border-color 0.2s, background 0.2s, -webkit-box-shadow 0.2s;
  transition: border-color 0.2s, background 0.2s, -webkit-box-shadow 0.2s;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s, -webkit-box-shadow 0.2s;
}
.ag-textarea.ant-input:hover {
  border-color: var(--ag-primary);
}
.ag-textarea.ant-input:focus {
  background: #fff;
  border-color: var(--ag-primary);
  -webkit-box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.12);
  box-shadow: 0 0 0 3px rgba(19, 194, 194, 0.12);
}
.ag-select {
  width: 100%;
}
.ag-select.ant-select .ant-select-selector {
  border-radius: 10px;
  border-color: #e6eaee;
  background: #fbfcfd;
}
.ag-ranges {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 6px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.ag-range {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  min-width: 88px;
  height: 32px;
  padding: 0 6px;
  border: 1px solid var(--ag-border);
  border-radius: 8px;
  background: var(--ag-bg-subtle);
  font-family: inherit;
  font-size: 12.5px;
  color: rgba(0, 0, 0, 0.6);
  white-space: nowrap;
  cursor: pointer;
  -webkit-transition: border-color 0.18s, background 0.18s, color 0.18s;
  transition: border-color 0.18s, background 0.18s, color 0.18s;
}
.ag-range:hover,
.ag-range.is-active {
  border-color: var(--ag-primary);
  color: var(--ag-primary-deep);
}
.ag-range.is-active {
  background: var(--ag-primary-soft);
  font-weight: 600;
}
.ag-tips {
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--ag-bg-subtle);
}
.ag-tips-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.65);
}
.ag-tips-head .anticon {
  color: var(--ag-primary);
  font-size: 13px;
}
.ag-tips ul {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding-left: 16px;
  list-style: disc;
}
.ag-tips li {
  font-size: 12px;
  line-height: 18px;
  color: rgba(0, 0, 0, 0.45);
}
.ag-examples {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
}
.ag-examples-label {
  font-size: 12px;
  color: var(--ag-text-3);
}
.ag-chip {
  display: block;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--ag-border);
  border-radius: 9px;
  background: var(--ag-bg-subtle);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.55;
  color: rgba(0, 0, 0, 0.65);
  text-align: left;
  cursor: pointer;
  -webkit-transition: border-color 0.18s, background 0.18s, color 0.18s;
  transition: border-color 0.18s, background 0.18s, color 0.18s;
}
.ag-chip:hover {
  border-color: var(--ag-primary);
  background: var(--ag-primary-soft);
  color: var(--ag-primary-deep);
}
.ag-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding-top: 4px;
}
.ag-generate.ant-btn {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  height: 44px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  -webkit-box-shadow: 0 4px 12px rgba(19, 194, 194, 0.28);
  box-shadow: 0 4px 12px rgba(19, 194, 194, 0.28);
}
.ag-generate.ant-btn-primary,
.ag-result-actions .ant-btn-primary {
  background: var(--ag-primary);
  border-color: var(--ag-primary);
}
.ag-generate.ant-btn-primary:hover,
.ag-result-actions .ant-btn-primary:hover {
  background: var(--ag-primary-deep);
  border-color: var(--ag-primary-deep);
}
.ag-actions-tip {
  font-size: 12px;
  color: var(--ag-text-3);
  white-space: nowrap;
}
.ag-right-body {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-height: 0;
}
.ag-alert {
  margin: 0;
}
.ag-result-actions {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 8px;
}
.result-pre {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  min-height: 260px;
  max-height: 58vh;
  margin: 0;
  padding: 16px;
  border-radius: 10px;
  background: #0d1b2a;
  color: #d7ecff;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.7;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: normal;
  -moz-tab-size: 2;
  -o-tab-size: 2;
  tab-size: 2;
  overflow: auto;
}
.ag-kpis {
  gap: 12px;
}
.ag-kpis,
.ag-kpi {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}
.ag-kpi {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 0px;
  flex: 1 1 0;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
  padding: 14px;
  border: 1px solid var(--ag-border);
  border-radius: 10px;
  background: var(--ag-bg-subtle);
}
.ag-kpi-label {
  font-size: 12px;
  color: var(--ag-text-2);
}
.ag-kpi-value {
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ag-text);
  font-variant-numeric: tabular-nums;
  word-break: break-all;
}
.ag-kpi-value i {
  margin-left: 2px;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  color: var(--ag-text-2);
}
.ag-kpi-value.is-high {
  color: #d4380d;
}
.ag-kpi-value.is-low {
  color: #1677ff;
}
.ag-kpi-value.is-warn {
  color: #d48806;
}
.ag-kpi-sub {
  font-size: 11px;
  color: var(--ag-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ag-chart-card {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
  padding: 14px 14px 8px;
  border: 1px solid var(--ag-border);
  border-radius: 10px;
  background: #fff;
}
.ag-chart-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  gap: 12px;
}
.ag-chart-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--ag-text);
}
.ag-chart {
  width: 100%;
  height: 260px;
}
.ag-table {
  border: 1px solid var(--ag-border);
  border-radius: 10px;
  overflow: hidden;
}
.ag-table-row {
  display: grid;
  grid-template-columns: minmax(0, 2.4fr) repeat(4, minmax(0, 1fr));
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 12.5px;
  color: rgba(0, 0, 0, 0.65);
  font-variant-numeric: tabular-nums;
  border-top: 1px solid var(--ag-border);
}
.ag-table-row:first-child {
  border-top: 0;
}
.ag-table-head {
  background: var(--ag-bg-subtle);
  font-size: 12px;
  color: var(--ag-text-2);
}
.ag-table-row span:not(.ag-col-name) {
  text-align: right;
}
.ag-col-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ag-insights {
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--ag-primary-soft);
}
.ag-insights-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ag-primary-deep);
}
.ag-insights-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ag-primary);
}
.ag-insights ul {
  margin: 0;
  padding-left: 16px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 6px;
}
.ag-insights li {
  font-size: 12.5px;
  line-height: 1.7;
  color: #2c6f68;
}
.ag-loading {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 24px;
  border: 1px solid var(--ag-border);
  border-radius: 12px;
  background: var(--ag-bg-subtle);
}
.ag-loading-title {
  margin: 6px 0 0;
  font-size: 14px;
  color: var(--ag-text);
}
.ag-loading-desc {
  font-size: 12px;
  color: var(--ag-text-3);
}
.ag-empty {
  -webkit-box-flex: 1;
  -ms-flex: 1 1 auto;
  flex: 1 1 auto;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
  padding: 40px 24px;
  border: 1px dashed #e1e6ea;
  border-radius: 12px;
  background: #fbfcfd;
  text-align: center;
}
.ag-empty,
.ag-empty-icon {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.ag-empty-icon {
  width: 56px;
  height: 56px;
  margin-bottom: 4px;
  border-radius: 16px;
  background: var(--ag-primary-soft);
  color: var(--ag-primary);
  font-size: 26px;
}
.ag-empty-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--ag-text);
}
.ag-empty-desc {
  max-width: 420px;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--ag-text-2);
}
.ag-empty-list {
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 8px;
  text-align: left;
}
.ag-empty-list li {
  position: relative;
  padding-left: 16px;
  font-size: 12.5px;
  color: var(--ag-text-2);
}
.ag-empty-list li:before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ag-primary);
  opacity: 0.6;
}
.ag-empty-list b {
  margin-right: 6px;
  color: rgba(0, 0, 0, 0.65);
  font-weight: 600;
}
@media (max-width: 1180px) {
  .ag-body {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    min-height: 0;
  }
  .ag-left {
    -webkit-box-flex: 0;
    -ms-flex: 0 0 auto;
    flex: 0 0 auto;
    max-width: none;
  }
  .result-pre {
    max-height: 46vh;
  }
  .ag-kpis {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .ag-kpi {
    -webkit-box-flex: 1;
    -ms-flex: 1 1 140px;
    flex: 1 1 140px;
  }
}
</style>
