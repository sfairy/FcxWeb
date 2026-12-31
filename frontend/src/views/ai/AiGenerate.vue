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
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as aiApi from "@/api/services/AiApi";
import * as flowApi from "@/api/services/FlowApi";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as scriptApi from "@/api/services/ScriptApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import * as monitorApi from "@/api/services/MonitorApi";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import * as sceneEnvironmentPresets from "@/utils/modules/SceneEnvironmentPresets";
import * as sm4Crypto from "@/utils/modules/Sm4Crypto";
import * as sceneDefaults from "@/utils/modules/SceneDefaults";
import * as screenSizeUtils from "@/utils/modules/ScreenSizeUtils";
import * as echarts from "echarts";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
function resolveValue(recordItem, optionValue) {
  if (!recordItem || "object" !== typeofValue(recordItem)) return null;
  var selectedValue = recordItem.id || "ai_obj_".concat(optionValue + 1),
    normalizedText = String(recordItem.type || "box").toLowerCase(),
    selectedValueSecondary = boxRecord[normalizedText] || "box",
    computedValue = isArrayResult(recordItem.position, 0),
    computedValueSecondary = slicedToArray(computedValue, 3),
    memberValue = computedValueSecondary[0],
    memberValueSecondary = computedValueSecondary[1],
    memberValueTertiary = computedValueSecondary[2],
    computedValueTertiary = isArrayResult(recordItem.rotation, 0),
    computedValueQuaternary = slicedToArray(computedValueTertiary, 3),
    memberValueQuaternary = computedValueQuaternary[0],
    memberValueQuinary = computedValueQuaternary[1],
    memberValueSenary = computedValueQuaternary[2],
    computedValueQuinary = isArrayResult(recordItem.scale, 1),
    computedValueSenary = slicedToArray(computedValueQuinary, 3),
    memberValueSeptenary = computedValueSenary[0],
    memberValueOctonary = computedValueSenary[1],
    memberValueNonary = computedValueSenary[2],
    entityRecord = {
      id: selectedValue,
      type: selectedValueSecondary,
      name: recordItem.name || selectedValue,
      x: memberValue,
      y: memberValueSecondary,
      z: memberValueTertiary,
      rx: memberValueQuaternary,
      ry: memberValueQuinary,
      rz: memberValueSenary,
      sx: memberValueSeptenary,
      sy: memberValueOctonary,
      sz: memberValueNonary,
      color: formattedText(recordItem.color) ? recordItem.color : recordItem.color || "#4a90d9",
      visible: true
    };
  if ("gltf" === selectedValueSecondary) {
    var selectedValueTertiary = recordItem.assetUrl || "";
    entityRecord.modelPath = selectedValueTertiary;
    entityRecord.modelUrl = selectedValueTertiary;
    entityRecord.isExternalModel = true;
    entityRecord.materialOverridden = false;
  }
  return entityRecord;
}
function resolveValueSecondary(sceneValue) {
  if (!sceneValue || !sceneValue.scene || !Array.isArray(sceneValue.scene.objects)) return null;
  var sceneValueSecondary = sceneValue.scene,
    backgroundValue = sceneValueSecondary.background,
    derivedList = sceneValueSecondary.objects.map(function (entryItem, itemIndex) {
      return resolveValue(entryItem, itemIndex);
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
          var derivedListSecondary = (this.series || []).filter(function (entryItemSecondary) {
            return entryItemSecondary && entryItemSecondary.data && entryItemSecondary.data.length;
          });
          if (derivedListSecondary.length) {
            var computedValueSeptenary = derivedListSecondary.length > 1;
            this.chart.setOption({
              color: itemList,
              grid: {
                left: 8,
                right: 18,
                top: computedValueSeptenary ? 34 : 14,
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
                  return lengthValue && lengthValue.length ? (localValue = lengthValue[0].value[0], currentValueSecondary = new Date(localValue), handleAction(currentValueSecondary.getMonth() + 1) + "-" + handleAction(currentValueSecondary.getDate()) + " " + handleAction(currentValueSecondary.getHours()) + ":" + handleAction(currentValueSecondary.getMinutes())) + "<br/>" + lengthValue.map(function (entryItemTertiary) {
                    var selectedValueQuaternary = Array.isArray(entryItemTertiary.value) ? entryItemTertiary.value[1] : entryItemTertiary.value;
                    return entryItemTertiary.marker + entryItemTertiary.seriesName + "：<b>" + componentInstance.formatNumber(selectedValueQuaternary) + (componentInstance.unit || "") + "</b>";
                  }).join("<br/>") : "";
                  var localValue, currentValueSecondary;
                }
              },
              legend: computedValueSeptenary ? {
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
              series: derivedListSecondary.map(function (entryItemQuaternary, itemIndexSecondary) {
                return {
                  name: entryItemQuaternary.name,
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  connectNulls: true,
                  sampling: "lttb",
                  lineStyle: {
                    width: 2
                  },
                  areaStyle: itemIndexSecondary === 0 ? {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                      offset: 0,
                      color: "rgba(19,194,194,0.22)"
                    }, {
                      offset: 1,
                      color: "rgba(19,194,194,0.01)"
                    }])
                  } : void 0,
                  data: entryItemQuaternary.data
                };
              })
            }, true);
          } else this.chart.clear();
        }
      },
      formatNumber: function (resultValue) {
        var numericValueSecondary = Number(resultValue);
        return isFinite(numericValueSecondary) ? Math.abs(numericValueSecondary) >= 10000 ? numericValueSecondary.toFixed(0) : Number.isInteger(numericValueSecondary) ? String(numericValueSecondary) : numericValueSecondary.toFixed(2) : "-";
      }
    }
  },
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function () {
    return (0, this._self._c)("div", {
      ref: "chartEl",
      staticClass: "analysis-trend-chart"
    });
  }, [], false, null, "622a219a", null).exports,
  handleActionSecondary = function (cellValue) {
    return cellValue < 10 ? "0" + cellValue : "" + cellValue;
  };
function resolveValueTertiary(rowValue) {
  var dateValue = new Date(rowValue);
  return handleActionSecondary(dateValue.getMonth() + 1) + "-" + handleActionSecondary(dateValue.getDate()) + " " + handleActionSecondary(dateValue.getHours()) + ":" + handleActionSecondary(dateValue.getMinutes());
}
function isFiniteResultSecondary(payloadValue) {
  var numericValueTertiary = Number(payloadValue);
  return isFinite(numericValueTertiary) ? Math.abs(numericValueTertiary) >= 1000 ? numericValueTertiary.toFixed(0) : Number.isInteger(numericValueTertiary) ? String(numericValueTertiary) : numericValueTertiary.toFixed(2) : "-";
}
function pushResult(lengthValueSecondary, fieldValueSecondary) {
  if (lengthValueSecondary.length <= fieldValueSecondary) return lengthValueSecondary;
  for (var ceilValue = Math.ceil(lengthValueSecondary.length / fieldValueSecondary), itemListSecondary = [], numericValueQuaternary = 0; numericValueQuaternary < lengthValueSecondary.length; numericValueQuaternary += ceilValue) itemListSecondary.push(lengthValueSecondary[numericValueQuaternary]);
  return itemListSecondary.push(lengthValueSecondary[lengthValueSecondary.length - 1]), itemListSecondary;
}
export default {
  name: "AIGenerate",
  components: {
    AnalysisTrendChart: componentOptionsSecondary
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
      var componentInstanceSecondary = this,
        memberValueDenary = this.rangeOptions.filter(function (entryItemQuinary) {
          return entryItemQuinary.key === componentInstanceSecondary.rangeKey;
        })[0];
      return memberValueDenary ? memberValueDenary.text : "";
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
      var selectedValueQuinary = this.parsedScene && this.parsedScene.components && this.parsedScene.components.cells;
      if ("2d" === this.kind && Array.isArray(selectedValueQuinary)) return selectedValueQuinary.length + " 个组件";
      if ("flow" === this.kind && this.parsedFlow) {
        var selectedValueSenary = this.parsedFlow.metadata || {};
        return (selectedValueSenary.nodes || []).length + (selectedValueSenary.endpoints || []).length + " 个节点 · " + (selectedValueSenary.connections || []).length + " 条连线";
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
      var selectedValueSeptenary = this.parsedFlow.metadata || {};
      return "已识别 " + (Array.isArray(selectedValueSeptenary.nodes) ? selectedValueSeptenary.nodes.length : 0) + " 个处理节点、" + (Array.isArray(selectedValueSeptenary.endpoints) ? selectedValueSeptenary.endpoints.length : 0) + " 个入口端点、" + (Array.isArray(selectedValueSeptenary.connections) ? selectedValueSeptenary.connections.length : 0) + " 条连线";
    }
  },
  watch: {
    kind: function (fieldValueTertiary) {
      "analysis" !== fieldValueTertiary || this.devicesLoaded || this.loadDevices();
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
    useExample: function (fieldValueQuaternary) {
      this.prompt = fieldValueQuaternary;
    },
    copyResult: function () {
      var componentInstanceTertiary = this,
        displayResultValue = this.displayResult;
      if (displayResultValue) {
        var handleActionTertiary = function () {
            return componentInstanceTertiary.$message.success("已复制到剪贴板");
          },
          handleActionQuaternary = function () {
            var createElementValue = document.createElement("textarea");
            createElementValue.value = displayResultValue;
            createElementValue.style.position = "fixed";
            createElementValue.style.opacity = "0";
            document.body.appendChild(createElementValue);
            createElementValue.select();
            try {
              document.execCommand("copy");
              handleActionTertiary();
            } catch (currentValueTertiary) {
              componentInstanceTertiary.$message.error("复制失败，请手动选择内容复制");
            }
            document.body.removeChild(createElementValue);
          };
        navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(displayResultValue).then(handleActionTertiary).catch(handleActionQuaternary) : handleActionQuaternary();
      }
    },
    loadDevices: function () {
      var componentInstanceQuaternary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuaternary() {
        var currentValueQuaternary, currentValueQuinary, currentValueSenary, currentValueSeptenary, currentValueOctonary;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceQuaternary.devicesLoading = true, prevValue.prev = 1, prevValue.next = 4, monitorApi.monitorTree();
            case 4:
              currentValueQuaternary = prevValue.sent;
              currentValueQuinary = currentValueQuaternary && currentValueQuaternary.data ? currentValueQuaternary.data : currentValueQuaternary;
              currentValueSenary = currentValueQuinary && Array.isArray(currentValueQuinary.list) ? currentValueQuinary.list : [];
              currentValueSeptenary = [];
              (currentValueOctonary = function (forEachValue) {
                Array.isArray(forEachValue) && forEachValue.forEach(function (entryItemSenary) {
                  if (entryItemSenary) {
                    var selectedValueOctonary = Array.isArray(entryItemSenary.children) ? entryItemSenary.children : [];
                    selectedValueOctonary.length ? currentValueOctonary(selectedValueOctonary) : entryItemSenary.key && currentValueSeptenary.push({
                      value: entryItemSenary.key,
                      label: entryItemSenary.text || entryItemSenary.key
                    });
                  }
                });
              })(currentValueSenary);
              componentInstanceQuaternary.devices = currentValueSeptenary;
              componentInstanceQuaternary.devicesLoaded = true;
              prevValue.next = 17;
              break;
            case 14:
              prevValue.prev = 14;
              prevValue.t0 = prevValue.catch(1);
              componentInstanceQuaternary.$message.error("读取设备清单失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0));
            case 17:
              return prevValue.prev = 17, componentInstanceQuaternary.devicesLoading = false, prevValue.finish(17);
            case 20:
            case "end":
              return prevValue.stop();
          }
        }, resolveValueQuaternary, null, [[1, 14, 17, 20]]);
      }))();
    },
    onDevicesChange: function (fieldValueQuinary) {
      this.selectedDevices = Array.isArray(fieldValueQuinary) ? fieldValueQuinary : [];
      this.loadDataPoints();
    },
    onPointsChange: function (fieldValueSenary) {
      this.selectedPoints = Array.isArray(fieldValueSenary) ? fieldValueSenary : [];
    },
    loadDataPoints: function () {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueQuinary() {
        var currentValueNonary, currentValueDenary, currentValueAuxiliary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (componentInstanceQuinary.pointOptions = [], componentInstanceQuinary.selectedPoints = [], componentInstanceQuinary.selectedDevices.length) {
                iteratorState.next = 4;
                break;
              }
              return iteratorState.abrupt("return");
            case 4:
              componentInstanceQuinary.pointsLoading = true;
              iteratorState.prev = 5;
              currentValueNonary = [];
              currentValueDenary = regeneratorRuntime.a().mark(function resolveValueSenary() {
                var currentValueAlternate, currentValueBackup, currentValueCached, currentValueCandidate;
                return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
                  for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
                    case 0:
                      return currentValueAlternate = componentInstanceQuinary.selectedDevices[currentValueAuxiliary], currentValueBackup = (componentInstanceQuinary.devices.filter(function (entryItemSeptenary) {
                        return entryItemSeptenary.value === currentValueAlternate;
                      })[0] || {}).label || "", iteratorStateSecondary.next = 4, monitorApi.getDeviceModelDataList({
                        SelectDevice: [currentValueAlternate],
                        getType: 2
                      });
                    case 4:
                      currentValueCached = iteratorStateSecondary.sent;
                      currentValueCandidate = currentValueCached && currentValueCached.data ? currentValueCached.data : currentValueCached;
                      (currentValueCandidate && Array.isArray(currentValueCandidate.list) ? currentValueCandidate.list : []).forEach(function (entryItemOctonary) {
                        (entryItemOctonary && Array.isArray(entryItemOctonary.DataList) ? entryItemOctonary.DataList : []).forEach(function (entryItemNonary) {
                          if (entryItemNonary && entryItemNonary.uuid) {
                            var selectedValueNonary = entryItemNonary.name || entryItemNonary.uuid;
                            currentValueNonary.push({
                              value: entryItemNonary.uuid,
                              label: currentValueBackup ? currentValueBackup + " · " + selectedValueNonary : selectedValueNonary,
                              name: selectedValueNonary,
                              unit: entryItemNonary.unit || entryItemNonary.Unit || entryItemNonary.data_unit || "",
                              deviceUuid: currentValueAlternate,
                              modelDataUuid: entryItemNonary.uuid
                            });
                          }
                        });
                      });
                    case 8:
                    case "end":
                      return iteratorStateSecondary.stop();
                  }
                }, resolveValueSenary);
              });
              currentValueAuxiliary = 0;
            case 9:
              if (!(currentValueAuxiliary < componentInstanceQuinary.selectedDevices.length)) {
                iteratorState.next = 14;
                break;
              }
              return iteratorState.delegateYield(currentValueDenary(), "t0", 11);
            case 11:
              currentValueAuxiliary += 1;
              iteratorState.next = 9;
              break;
            case 14:
              componentInstanceQuinary.pointOptions = currentValueNonary;
              currentValueNonary.length || componentInstanceQuinary.$message.warning("所选设备没有开启「记录」的数据点，无法做历史分析");
              iteratorState.next = 21;
              break;
            case 18:
              iteratorState.prev = 18;
              iteratorState.t1 = iteratorState.catch(5);
              componentInstanceQuinary.$message.error("读取数据点失败：" + (iteratorState.t1 && iteratorState.t1.message ? iteratorState.t1.message : iteratorState.t1));
            case 21:
              return iteratorState.prev = 21, componentInstanceQuinary.pointsLoading = false, iteratorState.finish(21);
            case 24:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueQuinary, null, [[5, 18, 21, 24]]);
      }))();
    },
    detectRange: function (fieldValueSeptenary) {
      return fieldValueSeptenary ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(fieldValueSeptenary) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(fieldValueSeptenary) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(fieldValueSeptenary) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(fieldValueSeptenary) ? "1h" : "" : "";
    },
    autoMatchPoints: function (indexOfValue) {
      if (!indexOfValue || !this.pointOptions.length) return [];
      var derivedListTertiary = this.pointOptions.filter(function (entryItemDenary) {
        return entryItemDenary.name && indexOfValue.indexOf(entryItemDenary.name) > -1;
      });
      return derivedListTertiary.length ? derivedListTertiary.map(function (entryItemAuxiliary) {
        return entryItemAuxiliary.value;
      }) : this.pointOptions.filter(function (entryItemAlternate) {
        return entryItemAlternate.label && indexOfValue.indexOf(entryItemAlternate.label.split(" · ")[0]) > -1;
      }).slice(0, 3).map(function (entryItemBackup) {
        return entryItemBackup.value;
      });
    },
    rerunAnalysis: function () {
      this.runAnalysis();
    },
    runAnalysis: function () {
      var componentInstanceSenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSeptenary() {
        var currentValueCaptured, currentValueCombined, currentValueCompact, currentValueComputed, currentValueContextual, currentValueCurrent, currentValueDerived, currentValueDetailed, currentValueEffective;
        return regeneratorRuntime.a().wrap(function (iteratorStateTertiary) {
          for (;;) switch (iteratorStateTertiary.prev = iteratorStateTertiary.next) {
            case 0:
              if (componentInstanceSenary.analysisError = "", !componentInstanceSenary.analysisLoading) {
                iteratorStateTertiary.next = 3;
                break;
              }
              return iteratorStateTertiary.abrupt("return");
            case 3:
              if ((currentValueCaptured = componentInstanceSenary.detectRange(componentInstanceSenary.prompt)) && (componentInstanceSenary.rangeKey = currentValueCaptured), componentInstanceSenary.selectedPoints.length || !componentInstanceSenary.prompt.trim()) {
                iteratorStateTertiary.next = 17;
                break;
              }
              if (componentInstanceSenary.devicesLoaded) {
                iteratorStateTertiary.next = 9;
                break;
              }
              return iteratorStateTertiary.next = 9, componentInstanceSenary.loadDevices();
            case 9:
              if (componentInstanceSenary.selectedDevices.length) {
                iteratorStateTertiary.next = 15;
                break;
              }
              if (!(currentValueCombined = componentInstanceSenary.devices.filter(function (entryItemCached) {
                return componentInstanceSenary.prompt.indexOf(entryItemCached.label) > -1;
              })[0])) {
                iteratorStateTertiary.next = 15;
                break;
              }
              return componentInstanceSenary.selectedDevices = [currentValueCombined.value], iteratorStateTertiary.next = 15, componentInstanceSenary.loadDataPoints();
            case 15:
              (currentValueCompact = componentInstanceSenary.autoMatchPoints(componentInstanceSenary.prompt)).length && (componentInstanceSenary.selectedPoints = currentValueCompact);
            case 17:
              if (componentInstanceSenary.selectedPoints.length) {
                iteratorStateTertiary.next = 20;
                break;
              }
              return componentInstanceSenary.$message.warning("请先选择要分析的数据点"), iteratorStateTertiary.abrupt("return");
            case 20:
              if ((currentValueComputed = componentInstanceSenary.pointOptions.filter(function (entryItemCandidate) {
                return componentInstanceSenary.selectedPoints.indexOf(entryItemCandidate.value) > -1;
              })).length) {
                iteratorStateTertiary.next = 24;
                break;
              }
              return componentInstanceSenary.$message.warning("所选数据点已失效，请重新选择"), iteratorStateTertiary.abrupt("return");
            case 24:
              return currentValueContextual = componentInstanceSenary.rangeOptions.filter(function (entryItemCaptured) {
                return entryItemCaptured.key === componentInstanceSenary.rangeKey;
              })[0] || componentInstanceSenary.rangeOptions[1], componentInstanceSenary.analysisLoading = true, iteratorStateTertiary.prev = 26, currentValueCurrent = currentValueComputed.map(function (entryItemCombined) {
                return {
                  DeviceUuid: entryItemCombined.deviceUuid,
                  ModelDataUuid: entryItemCombined.modelDataUuid
                };
              }), iteratorStateTertiary.next = 30, dataHistoryApi.getTrendChartData({
                TimeIn: currentValueContextual.bucket || 10,
                HistoryTime: currentValueContextual.minutes,
                List: currentValueCurrent
              });
            case 30:
              if (currentValueDerived = iteratorStateTertiary.sent, !(currentValueDetailed = currentValueDerived && currentValueDerived.data ? currentValueDerived.data : currentValueDerived) || currentValueDetailed.code === 0) {
                iteratorStateTertiary.next = 36;
                break;
              }
              return componentInstanceSenary.analysisError = currentValueDetailed && currentValueDetailed.msg || "读取历史数据失败", componentInstanceSenary.analysisResult = null, iteratorStateTertiary.abrupt("return");
            case 36:
              currentValueEffective = currentValueDetailed && Array.isArray(currentValueDetailed.data) ? currentValueDetailed.data : [];
              componentInstanceSenary.analysisResult = componentInstanceSenary.buildAnalysis(currentValueEffective, currentValueComputed, currentValueContextual);
              componentInstanceSenary.analysisResult.series.length || (componentInstanceSenary.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围");
              iteratorStateTertiary.next = 45;
              break;
            case 41:
              iteratorStateTertiary.prev = 41;
              iteratorStateTertiary.t0 = iteratorStateTertiary.catch(26);
              componentInstanceSenary.analysisError = "读取历史数据失败：" + (iteratorStateTertiary.t0 && iteratorStateTertiary.t0.message ? iteratorStateTertiary.t0.message : iteratorStateTertiary.t0);
              componentInstanceSenary.analysisResult = null;
            case 45:
              return iteratorStateTertiary.prev = 45, componentInstanceSenary.analysisLoading = false, iteratorStateTertiary.finish(45);
            case 48:
            case "end":
              return iteratorStateTertiary.stop();
          }
        }, resolveValueSeptenary, null, [[26, 41, 45, 48]]);
      }))();
    },
    buildAnalysis: function (forEachValueSecondary, forEachValueTertiary, textValue) {
      var resultRecord = {},
        itemListTertiary = [];
      forEachValueTertiary.forEach(function (entryItemCompact) {
        var combinedText = entryItemCompact.deviceUuid + "|" + entryItemCompact.modelDataUuid;
        resultRecord[combinedText] = {
          key: combinedText,
          name: entryItemCompact.label,
          unit: entryItemCompact.unit || "",
          values: []
        };
        itemListTertiary.push(combinedText);
      });
      forEachValueSecondary.forEach(function (entryItemComputed) {
        if (entryItemComputed) {
          var selectedValueAlternate = entryItemComputed.DeviceUuid || entryItemComputed.device_uuid,
            selectedValueBackup = entryItemComputed.ModelDataUuid || entryItemComputed.model_data_uuid,
            memberValueAuxiliary = resultRecord[selectedValueAlternate + "|" + selectedValueBackup];
          if (memberValueAuxiliary) {
            var getTimeValue = new Date(entryItemComputed.RecordTime || entryItemComputed.record_time).getTime(),
              selectedValueCached = void 0 !== entryItemComputed.DataValue && null !== entryItemComputed.DataValue ? entryItemComputed.DataValue : entryItemComputed.data_value,
              numericValueSenary = Number(selectedValueCached);
            isFinite(getTimeValue) && isFinite(numericValueSenary) && memberValueAuxiliary.values.push([getTimeValue, numericValueSenary]);
          }
        }
      });
      var itemListQuaternary = [],
        itemListQuinary = [],
        numericValueQuinary = 0,
        textValueSecondary = "";
      itemListTertiary.forEach(function (entryItemContextual) {
        var item20Value = resultRecord[entryItemContextual];
        if (item20Value.values.sort(function (leftItem, leftItemSecondary) {
          return leftItem[0] - leftItemSecondary[0];
        }), item20Value.values.length) {
          numericValueQuinary += item20Value.values.length;
          !textValueSecondary && item20Value.unit && (textValueSecondary = item20Value.unit);
          var numericValueSeptenary = 0,
            computedValueNonary = -1 / 0,
            computedValueDenary = 1 / 0,
            numericValueOctonary = 0,
            numericValueNonary = 0;
          item20Value.values.forEach(function (entryItemCurrent) {
            numericValueSeptenary += entryItemCurrent[1];
            entryItemCurrent[1] > computedValueNonary && (computedValueNonary = entryItemCurrent[1], numericValueOctonary = entryItemCurrent[0]);
            entryItemCurrent[1] < computedValueDenary && (computedValueDenary = entryItemCurrent[1], numericValueNonary = entryItemCurrent[0]);
          });
          item20Value.stats = {
            avg: numericValueSeptenary / item20Value.values.length,
            max: computedValueNonary,
            min: computedValueDenary,
            maxTime: numericValueOctonary,
            minTime: numericValueNonary,
            count: item20Value.values.length,
            first: item20Value.values[0][1],
            last: item20Value.values[item20Value.values.length - 1][1]
          };
          itemListQuaternary.push({
            name: item20Value.name,
            unit: item20Value.unit,
            data: pushResult(item20Value.values, 400)
          });
          itemListQuinary.push({
            key: entryItemContextual,
            name: item20Value.name,
            avg: isFiniteResultSecondary(item20Value.stats.avg),
            max: isFiniteResultSecondary(computedValueNonary),
            min: isFiniteResultSecondary(computedValueDenary),
            count: item20Value.stats.count
          });
        }
      });
      var itemListSenary = [],
        itemListSeptenary = [],
        literalValue = null;
      if (itemListTertiary.forEach(function (entryItemDerived) {
        !literalValue && resultRecord[entryItemDerived].values.length && (literalValue = resultRecord[entryItemDerived]);
      }), literalValue) {
        var statsValue = literalValue.stats,
          computedValueOctonary = statsValue.max - statsValue.min,
          selectedValueDenary = statsValue.avg !== 0 ? computedValueOctonary / Math.abs(statsValue.avg) * 100 : 0;
        itemListSenary.push({
          label: "平均值",
          value: isFiniteResultSecondary(statsValue.avg),
          unit: literalValue.unit,
          sub: literalValue.name,
          tone: ""
        });
        itemListSenary.push({
          label: "最高值",
          value: isFiniteResultSecondary(statsValue.max),
          unit: literalValue.unit,
          sub: resolveValueTertiary(statsValue.maxTime),
          tone: "is-high"
        });
        itemListSenary.push({
          label: "最低值",
          value: isFiniteResultSecondary(statsValue.min),
          unit: literalValue.unit,
          sub: resolveValueTertiary(statsValue.minTime),
          tone: "is-low"
        });
        itemListSenary.push({
          label: "波动幅度",
          value: selectedValueDenary.toFixed(1),
          unit: "%",
          sub: "极差 " + isFiniteResultSecondary(computedValueOctonary) + (literalValue.unit || ""),
          tone: selectedValueDenary > 30 ? "is-warn" : ""
        });
        var selectedValueAuxiliary = statsValue.first !== 0 ? (statsValue.last - statsValue.first) / Math.abs(statsValue.first) * 100 : 0,
          textValueTertiary = "整体保持平稳";
        selectedValueAuxiliary > 3 ? textValueTertiary = "整体呈上升趋势" : selectedValueAuxiliary < -3 && (textValueTertiary = "整体呈下降趋势");
        itemListSeptenary.push(textValue.text + "共采集 " + statsValue.count + " 条记录，" + literalValue.name + " 平均 " + isFiniteResultSecondary(statsValue.avg) + (literalValue.unit || "") + "，区间" + textValueTertiary + (Math.abs(selectedValueAuxiliary) >= 0.1 ? "（" + (selectedValueAuxiliary > 0 ? "+" : "") + selectedValueAuxiliary.toFixed(1) + "%）" : "") + "。");
        itemListSeptenary.push("峰值 " + isFiniteResultSecondary(statsValue.max) + (literalValue.unit || "") + " 出现在 " + resolveValueTertiary(statsValue.maxTime) + "，谷值 " + isFiniteResultSecondary(statsValue.min) + (literalValue.unit || "") + " 出现在 " + resolveValueTertiary(statsValue.minTime) + "。");
        selectedValueDenary > 30 ? itemListSeptenary.push("波动幅度达 " + selectedValueDenary.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : selectedValueDenary < 5 && itemListSeptenary.push("波动幅度仅 " + selectedValueDenary.toFixed(1) + "%，运行较为稳定。");
        itemListQuaternary.length > 1 && itemListSeptenary.push("本次共对比 " + itemListQuaternary.length + " 个数据点，各点的平均/极值见上方统计表。");
      }
      return {
        series: itemListQuaternary,
        table: itemListQuinary,
        kpis: itemListSenary,
        insights: itemListSeptenary,
        unit: textValueSecondary,
        sampleCount: numericValueQuinary,
        summary: forEachValueTertiary.length + " 个数据点 · " + textValue.text
      };
    },
    fetchDataSources: function () {
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueOctonary() {
        var currentValueExpanded, currentValueExtended;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuaternary) {
          for (;;) switch (iteratorStateQuaternary.prev = iteratorStateQuaternary.next) {
            case 0:
              return iteratorStateQuaternary.prev = 0, iteratorStateQuaternary.next = 3, aiApi.aiScriptDataSources();
            case 3:
              if (currentValueExpanded = iteratorStateQuaternary.sent, !(currentValueExtended = currentValueExpanded && currentValueExpanded.data ? currentValueExpanded.data : currentValueExpanded) || currentValueExtended.code !== 0 || !Array.isArray(currentValueExtended.result)) {
                iteratorStateQuaternary.next = 7;
                break;
              }
              return iteratorStateQuaternary.abrupt("return", currentValueExtended.result);
            case 7:
              iteratorStateQuaternary.next = 11;
              break;
            case 9:
              iteratorStateQuaternary.prev = 9;
              iteratorStateQuaternary.t0 = iteratorStateQuaternary.catch(0);
            case 11:
              return iteratorStateQuaternary.abrupt("return", []);
            case 12:
            case "end":
              return iteratorStateQuaternary.stop();
          }
        }, resolveValueOctonary, null, [[0, 9]]);
      }))();
    },
    fetchFlowContext: function () {
      var componentInstanceSeptenary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueNonary() {
        var currentValueFallback, currentValueFiltered, currentValueGrouped, currentValueHandled, currentValueIncoming;
        return regeneratorRuntime.a().wrap(function (iteratorStateQuinary) {
          for (;;) switch (iteratorStateQuinary.prev = iteratorStateQuinary.next) {
            case 0:
              return currentValueFallback = {
                components: [],
                dataSources: []
              }, iteratorStateQuinary.next = 3, Promise.allSettled([flowApi.flowComponents(), componentInstanceSeptenary.fetchDataSources()]);
            case 3:
              return "fulfilled" === (currentValueFiltered = iteratorStateQuinary.sent)[0].status && (currentValueGrouped = currentValueFiltered[0].value, currentValueHandled = currentValueGrouped && currentValueGrouped.data ? currentValueGrouped.data : currentValueGrouped, currentValueIncoming = currentValueHandled && Array.isArray(currentValueHandled.data) ? currentValueHandled.data : [], currentValueFallback.components = currentValueIncoming.map(function (entryItemDetailed) {
                var entityRecordSecondary = {
                  type: entryItemDetailed.type,
                  label: entryItemDetailed.labelCn || entryItemDetailed.label || entryItemDetailed.type,
                  description: entryItemDetailed.descCn || entryItemDetailed.desc || "",
                  category: entryItemDetailed.category || entryItemDetailed.sourceCategory || "",
                  relationTypes: entryItemDetailed.relationTypes || [],
                  componentKind: entryItemDetailed.componentKind || "",
                  unsafe: Boolean(entryItemDetailed.unsafe),
                  notInput: Boolean(entryItemDetailed.notInput),
                  notOutput: Boolean(entryItemDetailed.notOutput),
                  fields: (entryItemDetailed.fields || []).map(function (entryItemEffective) {
                    return componentInstanceSeptenary.flowPromptField(entryItemEffective);
                  }),
                  routerForm: entryItemDetailed.routerForm || entryItemDetailed.router || null
                };
                return "ai/agent" === entryItemDetailed.type && Array.isArray(entryItemDetailed.toolOptions) && (entityRecordSecondary.toolOptions = entryItemDetailed.toolOptions), String(entryItemDetailed.type || "").indexOf("ai/") === 0 && (entityRecordSecondary.aiProviders = entryItemDetailed.aiProviders || [], entityRecordSecondary.aiEmbeddingProviders = entryItemDetailed.aiEmbeddingProviders || []), entityRecordSecondary;
              })), "fulfilled" === currentValueFiltered[1].status && (currentValueFallback.dataSources = currentValueFiltered[1].value), iteratorStateQuinary.abrupt("return", currentValueFallback);
            case 7:
            case "end":
              return iteratorStateQuinary.stop();
          }
        }, resolveValueNonary);
      }))();
    },
    flowPromptField: function (componentValue) {
      var componentInstanceOctonary = this,
        resultRecordSecondary = {};
      if (["name", "type", "label", "labelCn", "desc", "descCn", "required", "defaultValue", "rules", "ref", "hide", "multiple", "unique", "caseType", "widget", "group", "dependsOn", "strategy", "providerType", "validate", "placeholder", "rows", "tableColumn", "refCanvasEndpoints", "showWhenRef"].forEach(function (entryItemExpanded) {
        componentValue && void 0 !== componentValue[entryItemExpanded] && null !== componentValue[entryItemExpanded] && (resultRecordSecondary[entryItemExpanded] = componentValue[entryItemExpanded]);
      }), componentValue && componentValue.component) {
        var componentValueSecondary = componentValue.component;
        resultRecordSecondary.component = {};
        ["type", "options", "multiple", "allowCreate", "filterable", "clearable"].forEach(function (entryItemExtended) {
          void 0 !== componentValueSecondary[entryItemExtended] && null !== componentValueSecondary[entryItemExtended] && (resultRecordSecondary.component[entryItemExtended] = componentValueSecondary[entryItemExtended]);
        });
      }
      return componentValue && Array.isArray(componentValue.fields) && (resultRecordSecondary.fields = componentValue.fields.map(function (entryItemFallback) {
        return componentInstanceOctonary.flowPromptField(entryItemFallback);
      })), resultRecordSecondary;
    },
    generate: function () {
      var componentInstanceNonary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueDenary() {
        var currentValueIndexed, currentValueJoined, currentValueKeyed, currentValueLinked;
        return regeneratorRuntime.a().wrap(function (iteratorStateSenary) {
          for (;;) switch (iteratorStateSenary.prev = iteratorStateSenary.next) {
            case 0:
              if (componentInstanceNonary.errorMsg = "", componentInstanceNonary.prompt.trim()) {
                iteratorStateSenary.next = 4;
                break;
              }
              return componentInstanceNonary.$message.warning("请输入需求描述"), iteratorStateSenary.abrupt("return");
            case 4:
              if (!componentInstanceNonary.loading) {
                iteratorStateSenary.next = 6;
                break;
              }
              return iteratorStateSenary.abrupt("return");
            case 6:
              if (componentInstanceNonary.loading = true, componentInstanceNonary.rawResult = "", componentInstanceNonary.parsedScene = null, componentInstanceNonary.parsedFlow = null, componentInstanceNonary.flowWarnings = [], componentInstanceNonary.clampedCount = 0, componentInstanceNonary.droppedCount = 0, iteratorStateSenary.prev = 13, "2d" !== componentInstanceNonary.kind) {
                iteratorStateSenary.next = 20;
                break;
              }
              return iteratorStateSenary.next = 17, aiApi.ai2dGenerate({
                prompt: componentInstanceNonary.prompt,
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
              currentValueIndexed = iteratorStateSenary.sent;
              iteratorStateSenary.next = 43;
              break;
            case 20:
              if ("3d" !== componentInstanceNonary.kind) {
                iteratorStateSenary.next = 26;
                break;
              }
              return iteratorStateSenary.next = 23, aiApi.ai3dGenerate({
                prompt: componentInstanceNonary.prompt,
                canvas: {
                  width: 1920,
                  height: 1080
                },
                mode: "replace",
                currentScene: {}
              });
            case 23:
              currentValueIndexed = iteratorStateSenary.sent;
              iteratorStateSenary.next = 43;
              break;
            case 26:
              if ("flow" !== componentInstanceNonary.kind) {
                iteratorStateSenary.next = 37;
                break;
              }
              return iteratorStateSenary.next = 29, componentInstanceNonary.fetchFlowContext();
            case 29:
              if ((currentValueJoined = iteratorStateSenary.sent).components.length) {
                iteratorStateSenary.next = 32;
                break;
              }
              throw new Error("加载流程组件清单失败，请刷新页面后重试");
            case 32:
              return iteratorStateSenary.next = 34, aiApi.aiFlowGenerate({
                prompt: componentInstanceNonary.prompt,
                flowContext: currentValueJoined
              });
            case 34:
              currentValueIndexed = iteratorStateSenary.sent;
              iteratorStateSenary.next = 43;
              break;
            case 37:
              return iteratorStateSenary.next = 39, componentInstanceNonary.fetchDataSources();
            case 39:
              return currentValueKeyed = iteratorStateSenary.sent, iteratorStateSenary.next = 42, aiApi.aiScriptGenerate({
                prompt: componentInstanceNonary.prompt,
                scriptType: "custom",
                dataSources: currentValueKeyed
              });
            case 42:
              currentValueIndexed = iteratorStateSenary.sent;
            case 43:
              (currentValueLinked = currentValueIndexed && currentValueIndexed.data ? currentValueIndexed.data : currentValueIndexed).code && currentValueLinked.code !== 0 ? componentInstanceNonary.errorMsg = currentValueLinked.msg || "生成失败" : (componentInstanceNonary.rawResult = "string" == typeof currentValueLinked.result ? currentValueLinked.result : JSON.stringify(currentValueLinked.result, null, 2), "flow" === componentInstanceNonary.kind ? componentInstanceNonary.applyParsedFlow() : componentInstanceNonary.applyParsedScene());
              iteratorStateSenary.next = 50;
              break;
            case 47:
              iteratorStateSenary.prev = 47;
              iteratorStateSenary.t0 = iteratorStateSenary.catch(13);
              componentInstanceNonary.errorMsg = "调用生成服务失败：" + (iteratorStateSenary.t0 && iteratorStateSenary.t0.message ? iteratorStateSenary.t0.message : iteratorStateSenary.t0);
            case 50:
              return iteratorStateSenary.prev = 50, componentInstanceNonary.loading = false, iteratorStateSenary.finish(50);
            case 53:
            case "end":
              return iteratorStateSenary.stop();
          }
        }, resolveValueDenary, null, [[13, 47, 50, 53]]);
      }))();
    },
    parseJsonResult: function (fieldValueOctonary) {
      var normalizedTextSecondary = String(fieldValueOctonary || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      try {
        return JSON.parse(normalizedTextSecondary);
      } catch (currentValueLocal) {
        var indexOfValueSecondary = normalizedTextSecondary.indexOf("{"),
          lastIndexOfValue = normalizedTextSecondary.lastIndexOf("}");
        if (indexOfValueSecondary >= 0 && lastIndexOfValue > indexOfValueSecondary) return JSON.parse(normalizedTextSecondary.slice(indexOfValueSecondary, lastIndexOfValue + 1));
        throw currentValueLocal;
      }
    },
    applyParsedFlow: function () {
      var currentValueMapped;
      try {
        currentValueMapped = this.parseJsonResult(this.rawResult);
      } catch (currentValueMerged) {
        return this.parsedFlow = null, this.flowWarnings = [], void (this.errorMsg = "AI 返回的流程不是有效 JSON：" + (currentValueMerged && currentValueMerged.message ? currentValueMerged.message : currentValueMerged));
      }
      var validateFlowDslValue = this.validateFlowDsl(currentValueMapped);
      this.parsedFlow = validateFlowDslValue.flow;
      this.flowWarnings = validateFlowDslValue.warnings;
      this.errorMsg = validateFlowDslValue.error || "";
      validateFlowDslValue.error && (this.parsedFlow = null);
    },
    validateFlowDsl: function (fieldValueNonary) {
      var componentInstanceDenary = this,
        itemListOctonary = [],
        selectedValueCandidate = fieldValueNonary && "object" === typeofValue(fieldValueNonary) ? JSON.parse(JSON.stringify(fieldValueNonary)) : null;
      if (!selectedValueCandidate || !selectedValueCandidate.ruleChain || !selectedValueCandidate.metadata) return {
        flow: null,
        error: "流程必须包含 ruleChain 和 metadata",
        warnings: itemListOctonary
      };
      var metadataValue = selectedValueCandidate.metadata;
      Array.isArray(metadataValue.nodes) || (metadataValue.nodes = []);
      Array.isArray(metadataValue.endpoints) || (metadataValue.endpoints = []);
      Array.isArray(metadataValue.connections) || (metadataValue.connections = []);
      var derivedListQuaternary = metadataValue.nodes.concat(metadataValue.endpoints);
      if (!derivedListQuaternary.length) return {
        flow: null,
        error: "流程至少需要一个处理节点或入口端点",
        warnings: itemListOctonary
      };
      var itemListNonary = ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/deviceStatusInput", "ism/staleDetector"];
      if (!derivedListQuaternary.some(function (entryItemFiltered) {
        return entryItemFiltered && ("ec" === entryItemFiltered.componentKind || itemListNonary.indexOf(entryItemFiltered.type) >= 0 || String(entryItemFiltered.type || "").indexOf("endpoint/") === 0);
      })) return {
        flow: null,
        error: "流程缺少入口节点，请描述设备数据、告警、状态、定时或外部请求触发方式",
        warnings: itemListOctonary
      };
      for (var currentValueNested, valueSet = new Set(), handleActionQuinary = function () {
          var numericValue10Value = derivedListQuaternary[numericValueDenary];
          if (!numericValue10Value || !String(numericValue10Value.id || "").trim()) return {
            v: {
              flow: null,
              error: "流程存在缺少 id 的节点",
              warnings: itemListOctonary
            }
          };
          if (valueSet.has(numericValue10Value.id)) return {
            v: {
              flow: null,
              error: "流程存在重复节点 id：" + numericValue10Value.id,
              warnings: itemListOctonary
            }
          };
          if (valueSet.add(numericValue10Value.id), !String(numericValue10Value.type || "").trim()) return {
            v: {
              flow: null,
              error: "节点 " + numericValue10Value.id + " 缺少 type",
              warnings: itemListOctonary
            }
          };
          numericValue10Value.name = numericValue10Value.name || numericValue10Value.id;
          numericValue10Value.debugMode = false !== numericValue10Value.debugMode;
          numericValue10Value.additionalInfo = Object.assign({}, numericValue10Value.additionalInfo || {});
          null != numericValue10Value.x && null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = Number(numericValue10Value.x) || 100);
          null != numericValue10Value.y && null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = Number(numericValue10Value.y) || 140);
          null == numericValue10Value.additionalInfo.layoutX && (numericValue10Value.additionalInfo.layoutX = 100 + numericValueDenary % 6 * 220);
          null == numericValue10Value.additionalInfo.layoutY && (numericValue10Value.additionalInfo.layoutY = 140 + 120 * Math.floor(numericValueDenary / 6));
          var selectedValueCaptured = numericValue10Value.configuration || {};
          ["deviceUuid", "dataUuid", "dataUuids"].some(function (entryItemGrouped) {
            return componentInstanceDenary.isFlowPlaceholder(selectedValueCaptured[entryItemGrouped]);
          }) && itemListOctonary.push(numericValue10Value.name + " 含待替换设备或点位 UUID");
        }, numericValueDenary = 0; numericValueDenary < derivedListQuaternary.length; numericValueDenary += 1) if (currentValueNested = handleActionQuinary()) return currentValueNested.v;
      for (var numericValueAuxiliary = 0; numericValueAuxiliary < metadataValue.connections.length; numericValueAuxiliary += 1) {
        var numericValue11Value = metadataValue.connections[numericValueAuxiliary];
        if (!numericValue11Value || !valueSet.has(numericValue11Value.fromId) || !valueSet.has(numericValue11Value.toId)) return {
          flow: null,
          error: "连线引用了不存在的节点：" + (numericValue11Value && numericValue11Value.fromId) + " → " + (numericValue11Value && numericValue11Value.toId),
          warnings: itemListOctonary
        };
        numericValue11Value.type = numericValue11Value.type || "Success";
      }
      return metadataValue.endpoints.forEach(function (entryItemHandled) {
        (entryItemHandled.routers || []).forEach(function (entryItemIncoming) {
          var selectedValueCombined = entryItemIncoming && entryItemIncoming.to && (entryItemIncoming.to.path || entryItemIncoming.to.to);
          if (selectedValueCombined && String(selectedValueCombined).indexOf(":") >= 0) {
            var popValue = String(selectedValueCombined).split(":").pop();
            popValue && !valueSet.has(popValue) && itemListOctonary.push((entryItemHandled.name || entryItemHandled.id) + " 的路由目标不存在：" + popValue);
          }
        });
      }), selectedValueCandidate.ruleChain = {
        id: String(selectedValueCandidate.ruleChain.id || "ai-flow-" + Date.now()),
        name: String(selectedValueCandidate.ruleChain.name || this.prompt.slice(0, 30) || "AI 流程"),
        root: false !== selectedValueCandidate.ruleChain.root
      }, {
        flow: selectedValueCandidate,
        error: "",
        warnings: itemListOctonary
      };
    },
    isFlowPlaceholder: function (someValue) {
      var componentInstanceAuxiliary = this;
      return Array.isArray(someValue) ? someValue.some(function (entryItemIndexed) {
        return componentInstanceAuxiliary.isFlowPlaceholder(entryItemIndexed);
      }) : "string" == typeof someValue && (!someValue.trim() || /<[^>]+>|待替换|请替换|uuid/i.test(someValue));
    },
    applyFlow: function () {
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAuxiliary() {
        var currentValueNormalized, currentValueOrdered, currentValueOutgoing, currentValuePending, currentValuePreferred, currentValuePrepared, currentValuePrimary;
        return regeneratorRuntime.a().wrap(function (iteratorStateSeptenary) {
          for (;;) switch (iteratorStateSeptenary.prev = iteratorStateSeptenary.next) {
            case 0:
              if (componentInstanceAlternate.parsedFlow) {
                iteratorStateSeptenary.next = 3;
                break;
              }
              return componentInstanceAlternate.$message.error("没有可保存的有效流程"), iteratorStateSeptenary.abrupt("return");
            case 3:
              return componentInstanceAlternate.applyingFlow = true, iteratorStateSeptenary.prev = 4, currentValueNormalized = componentInstanceAlternate.parsedFlow.metadata || {}, currentValueOrdered = (currentValueNormalized.nodes || []).length + (currentValueNormalized.endpoints || []).length, iteratorStateSeptenary.next = 9, flowApi.flowSave({
                FlowUuid: "",
                Name: componentInstanceAlternate.parsedFlow.ruleChain.name || componentInstanceAlternate.prompt.slice(0, 30) || "AI 流程",
                Description: "AI 生成流程：" + currentValueOrdered + " 个节点，" + (currentValueNormalized.connections || []).length + " 条连线",
                Status: 0,
                Version: 0,
                DraftJSON: JSON.stringify(componentInstanceAlternate.parsedFlow)
              });
            case 9:
              if (currentValueOutgoing = iteratorStateSeptenary.sent, currentValuePending = currentValueOutgoing && currentValueOutgoing.data ? currentValueOutgoing.data : currentValueOutgoing, currentValuePreferred = currentValuePending && currentValuePending.data ? currentValuePending.data : currentValuePending, (currentValuePrepared = currentValuePreferred && (currentValuePreferred.FlowUuid || currentValuePreferred.flowUuid || currentValuePreferred.uuid)) && (!currentValuePending || void 0 === currentValuePending.code || currentValuePending.code === 0)) {
                iteratorStateSeptenary.next = 15;
                break;
              }
              throw new Error(currentValuePending && (currentValuePending.msg || currentValuePending.message) || "保存流程草稿失败");
            case 15:
              componentInstanceAlternate.$message.success("流程草稿已保存，正在打开设计器");
              componentInstanceAlternate.$router.push("/FlowDesigner/" + currentValuePrepared);
              iteratorStateSeptenary.next = 23;
              break;
            case 19:
              iteratorStateSeptenary.prev = 19;
              iteratorStateSeptenary.t0 = iteratorStateSeptenary.catch(4);
              currentValuePrimary = iteratorStateSeptenary.t0 && iteratorStateSeptenary.t0.response && iteratorStateSeptenary.t0.response.data;
              componentInstanceAlternate.$message.error(currentValuePrimary && (currentValuePrimary.msg || currentValuePrimary.message) || iteratorStateSeptenary.t0.message || "保存流程草稿失败");
            case 23:
              return iteratorStateSeptenary.prev = 23, componentInstanceAlternate.applyingFlow = false, iteratorStateSeptenary.finish(23);
            case 26:
            case "end":
              return iteratorStateSeptenary.stop();
          }
        }, resolveValueAuxiliary, null, [[4, 19, 23, 26]]);
      }))();
    },
    parseScene: function (fieldValueDenary) {
      try {
        return screenSizeUtils.parseAiJsonText(fieldValueDenary);
      } catch (currentValueQueued) {
        return null;
      }
    },
    validate2DScene: function (layerValue) {
      var selectedValueCompact = layerValue && layerValue.layer ? layerValue.layer : {},
        selectedValueComputed = Number(selectedValueCompact.width) || 1920,
        selectedValueContextual = Number(selectedValueCompact.height) || 1080,
        selectedValueCurrent = layerValue && layerValue.components && Array.isArray(layerValue.components.cells) ? layerValue.components.cells : [];
      if (!Number.isFinite(selectedValueComputed) || !Number.isFinite(selectedValueContextual) || selectedValueComputed <= 0 || selectedValueContextual <= 0) return "AI 返回的画布尺寸无效";
      for (var numericValueAlternate = 0; numericValueAlternate < selectedValueCurrent.length; numericValueAlternate += 1) {
        var selectedValueDerived = selectedValueCurrent[numericValueAlternate] || {},
          numericValueBackup = Number(selectedValueDerived.x),
          numericValueCached = Number(selectedValueDerived.y),
          numericValueCandidate = Number(selectedValueDerived.width),
          numericValueCaptured = Number(selectedValueDerived.height);
        if (!selectedValueDerived.shape || ![numericValueBackup, numericValueCached, numericValueCandidate, numericValueCaptured].every(Number.isFinite) || numericValueCandidate <= 0 || numericValueCaptured <= 0) return "第 " + (numericValueAlternate + 1) + " 个组件的 shape、坐标或尺寸无效";
        if (numericValueBackup < 0 || numericValueCached < 0 || numericValueBackup + numericValueCandidate > selectedValueComputed || numericValueCached + numericValueCaptured > selectedValueContextual) return "第 " + (numericValueAlternate + 1) + " 个组件超出画布边界";
      }
      return "";
    },
    applyParsedScene: function () {
      if ("2d" === this.kind) {
        var currentValueReceived;
        try {
          currentValueReceived = screenSizeUtils.parseAiJsonText(this.rawResult);
        } catch (currentValueResolved) {
          return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = currentValueResolved && currentValueResolved.message ? currentValueResolved.message : String(currentValueResolved));
        }
        if (!currentValueReceived || !currentValueReceived.components || !Array.isArray(currentValueReceived.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
        var selectedValueDetailed = currentValueReceived.layer || {},
          widthRecord = {
            width: Number(selectedValueDetailed.width) || 1920,
            height: Number(selectedValueDetailed.height) || 1080
          },
          calculateScreenLayerSizeValue = screenSizeUtils.calculateScreenLayerSize(currentValueReceived, widthRecord),
          clampedValue = calculateScreenLayerSizeValue.clamped,
          droppedValue = calculateScreenLayerSizeValue.dropped;
        this.clampedCount = clampedValue.length;
        this.droppedCount = droppedValue.length;
        var validate2DSceneValue = this.validate2DScene(currentValueReceived);
        if (validate2DSceneValue) return this.parsedScene = null, void (this.errorMsg = validate2DSceneValue);
        this.parsedScene = sceneDefaults.normalizeScene({
          layer: selectedValueDetailed,
          components: currentValueReceived.components
        });
        this.errorMsg = "";
      } else this.parsedScene = null;
    },
    apply2D: function () {
      var componentInstanceBackup = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueAlternate() {
        return regeneratorRuntime.a().wrap(function (iteratorStateOctonary) {
          for (;;) switch (iteratorStateOctonary.prev = iteratorStateOctonary.next) {
            case 0:
              if (componentInstanceBackup.parsedScene) {
                iteratorStateOctonary.next = 3;
                break;
              }
              return componentInstanceBackup.$message.error("生成结果不是有效的 2D 场景 JSON"), iteratorStateOctonary.abrupt("return");
            case 3:
              return iteratorStateOctonary.next = 5, componentInstanceBackup.createAndOpen2D(componentInstanceBackup.parsedScene);
            case 5:
            case "end":
              return iteratorStateOctonary.stop();
          }
        }, resolveValueAlternate);
      }))();
    },
    createAndOpen2D: function (layerValueSecondary) {
      var componentInstanceCached = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueBackup() {
        var currentValueSelected, currentValueShared, currentValueSource, currentValueStaged;
        return regeneratorRuntime.a().wrap(function (iteratorStateNonary) {
          for (;;) switch (iteratorStateNonary.prev = iteratorStateNonary.next) {
            case 0:
              return iteratorStateNonary.prev = 0, iteratorStateNonary.next = 3, displayModelApi.displayModelAdd({
                name: componentInstanceCached.prompt.slice(0, 30),
                DisplayType: 1
              });
            case 3:
              if (currentValueSelected = iteratorStateNonary.sent, currentValueShared = currentValueSelected && currentValueSelected.data ? currentValueSelected.data : currentValueSelected, currentValueSource = currentValueShared.DisplayModelUid) {
                iteratorStateNonary.next = 9;
                break;
              }
              return componentInstanceCached.$message.error("创建组态失败：未返回模型ID（code=" + currentValueShared.code + "）"), iteratorStateNonary.abrupt("return", false);
            case 9:
              return iteratorStateNonary.next = 11, componentInstanceCached.fetchDefaultPageId(currentValueSource);
            case 11:
              if (currentValueStaged = iteratorStateNonary.sent) {
                iteratorStateNonary.next = 14;
                break;
              }
              return iteratorStateNonary.abrupt("return", false);
            case 14:
              return iteratorStateNonary.next = 16, displayModelApi.saveDisplayModelLayerData({
                muid: currentValueSource,
                pageid: currentValueStaged,
                saveData: {
                  layer: layerValueSecondary.layer || {
                    width: 1920,
                    height: 1080,
                    backColor: "#061321"
                  },
                  components: layerValueSecondary.components
                }
              });
            case 16:
              return componentInstanceCached.$message.success("已生成，正在打开编辑器"), componentInstanceCached.$router.push("/DisPlayEditor/" + currentValueSource), iteratorStateNonary.abrupt("return", true);
            case 21:
              return iteratorStateNonary.prev = 21, iteratorStateNonary.t0 = iteratorStateNonary.catch(0), componentInstanceCached.$message.error("应用失败：" + (iteratorStateNonary.t0 && iteratorStateNonary.t0.message ? iteratorStateNonary.t0.message : iteratorStateNonary.t0)), iteratorStateNonary.abrupt("return", false);
            case 25:
            case "end":
              return iteratorStateNonary.stop();
          }
        }, resolveValueBackup, null, [[0, 21]]);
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
          encryptSm4Value = sm4Crypto.encryptSm(JSON.stringify(graphViewRecord)),
          combinedTextSecondary = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(encryptSm4Value),
          createElementValueSecondary = document.createElement("a");
        createElementValueSecondary.href = combinedTextSecondary;
        createElementValueSecondary.download = (this.prompt.slice(0, 30) || "ism-2d") + ".json";
        document.body.appendChild(createElementValueSecondary);
        createElementValueSecondary.click();
        document.body.removeChild(createElementValueSecondary);
        this.$message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
      } else this.$message.error("暂无可导出的 2D 场景");
    },
    choiceImportFile: function () {
      this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
    },
    import2DJson: function (event) {
      var componentInstanceCandidate = this,
        selectedValueEffective = event.target.files && event.target.files[0];
      if (selectedValueEffective) {
        var fileReaderInstance = new FileReader();
        fileReaderInstance.onload = function (eventInfo) {
          try {
            var decryptSm4Value = sm4Crypto.decryptSm(eventInfo.target.result),
              parsedData = JSON.parse(decryptSm4Value),
              selectedValueExpanded = "GraphView" in parsedData ? parsedData.GraphView : parsedData.components || parsedData,
              normalizeSceneValue = sceneDefaults.normalizeScene({
                layer: parsedData.GraphElements || {},
                components: selectedValueExpanded
              });
            componentInstanceCandidate.kind = "2d";
            componentInstanceCandidate.parsedScene = normalizeSceneValue;
            componentInstanceCandidate.rawResult = JSON.stringify(normalizeSceneValue, null, 2);
            componentInstanceCandidate.errorMsg = "";
            componentInstanceCandidate.$message.success("已解密并载入 2D 场景，可导出或新建组态");
          } catch (currentValueTarget) {
            componentInstanceCandidate.$message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
          }
        };
        fileReaderInstance.readAsText(selectedValueEffective);
        event.target.value = "";
      }
    },
    fetchDefaultPageId: function (fieldValueAuxiliary) {
      var componentInstanceCaptured = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCached() {
        var currentValueTemporary, currentValueUpdated, currentValueValidated;
        return regeneratorRuntime.a().wrap(function (iteratorStateDenary) {
          for (;;) switch (iteratorStateDenary.prev = iteratorStateDenary.next) {
            case 0:
              return iteratorStateDenary.prev = 0, iteratorStateDenary.next = 3, displayModelApi.getDisplayModelLayerData({
                muid: fieldValueAuxiliary
              });
            case 3:
              if (currentValueTemporary = iteratorStateDenary.sent, currentValueUpdated = currentValueTemporary && currentValueTemporary.data && Array.isArray(currentValueTemporary.data.layer) ? currentValueTemporary.data.layer : [], currentValueValidated = currentValueUpdated.length ? currentValueUpdated[0].PageId || currentValueUpdated[0].pageUuid || currentValueUpdated[0].pageid : "") {
                iteratorStateDenary.next = 9;
                break;
              }
              return componentInstanceCaptured.$message.error("读取页面失败：模型尚未初始化页面"), iteratorStateDenary.abrupt("return", "");
            case 9:
              return iteratorStateDenary.abrupt("return", currentValueValidated);
            case 12:
              return iteratorStateDenary.prev = 12, iteratorStateDenary.t0 = iteratorStateDenary.catch(0), componentInstanceCaptured.$message.error("读取页面失败：" + (iteratorStateDenary.t0 && iteratorStateDenary.t0.message ? iteratorStateDenary.t0.message : iteratorStateDenary.t0)), iteratorStateDenary.abrupt("return", "");
            case 16:
            case "end":
              return iteratorStateDenary.stop();
          }
        }, resolveValueCached, null, [[0, 12]]);
      }))();
    },
    apply3D: function () {
      var componentInstanceCombined = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCandidate() {
        var currentValueWorking, currentValueSecondaryEntry, currentValueSecondaryRecord, currentValueSecondaryValue, currentValueSecondaryResult, currentValueSecondaryItem, currentValueSecondaryCandidate;
        return regeneratorRuntime.a().wrap(function (iteratorStateAuxiliary) {
          for (;;) switch (iteratorStateAuxiliary.prev = iteratorStateAuxiliary.next) {
            case 0:
              if ((currentValueWorking = componentInstanceCombined.parseScene(componentInstanceCombined.rawResult)) && currentValueWorking.scene) {
                iteratorStateAuxiliary.next = 4;
                break;
              }
              return componentInstanceCombined.$message.error("生成结果不是有效的 3D 场景 JSON"), iteratorStateAuxiliary.abrupt("return");
            case 4:
              if (!(currentValueSecondaryEntry = componentInstanceCombined.validate3DScene(currentValueWorking))) {
                iteratorStateAuxiliary.next = 8;
                break;
              }
              return componentInstanceCombined.$message.error(currentValueSecondaryEntry), iteratorStateAuxiliary.abrupt("return");
            case 8:
              if ((currentValueSecondaryRecord = resolveValueSecondary(currentValueWorking)) && currentValueSecondaryRecord.objects.length) {
                iteratorStateAuxiliary.next = 12;
                break;
              }
              return componentInstanceCombined.$message.error("未解析到任何 3D 对象"), iteratorStateAuxiliary.abrupt("return");
            case 12:
              return iteratorStateAuxiliary.prev = 12, iteratorStateAuxiliary.next = 15, displayModelApi.displayModelAdd({
                name: componentInstanceCombined.prompt.slice(0, 30),
                DisplayType: 2
              });
            case 15:
              if (currentValueSecondaryValue = iteratorStateAuxiliary.sent, currentValueSecondaryResult = currentValueSecondaryValue && currentValueSecondaryValue.data ? currentValueSecondaryValue.data : currentValueSecondaryValue, currentValueSecondaryItem = currentValueSecondaryResult.DisplayModelUid) {
                iteratorStateAuxiliary.next = 21;
                break;
              }
              return componentInstanceCombined.$message.error("创建组态失败：未返回模型ID（code=" + currentValueSecondaryResult.code + "）"), iteratorStateAuxiliary.abrupt("return");
            case 21:
              return iteratorStateAuxiliary.next = 23, componentInstanceCombined.fetchDefaultPageId(currentValueSecondaryItem);
            case 23:
              if (currentValueSecondaryCandidate = iteratorStateAuxiliary.sent) {
                iteratorStateAuxiliary.next = 26;
                break;
              }
              return iteratorStateAuxiliary.abrupt("return");
            case 26:
              return iteratorStateAuxiliary.next = 28, displayModelApi.saveDisplayModelLayerData({
                muid: currentValueSecondaryItem,
                pageid: currentValueSecondaryCandidate,
                saveData: {
                  layer: {
                    backColor: currentValueWorking.scene.background || "#0b1a2b"
                  },
                  components: currentValueSecondaryRecord
                }
              });
            case 28:
              componentInstanceCombined.$message.success("已生成，正在打开 3D 编辑器");
              componentInstanceCombined.$router.push("/DisPlay3DEditor/" + currentValueSecondaryItem);
              iteratorStateAuxiliary.next = 35;
              break;
            case 32:
              iteratorStateAuxiliary.prev = 32;
              iteratorStateAuxiliary.t0 = iteratorStateAuxiliary.catch(12);
              componentInstanceCombined.$message.error("应用失败：" + (iteratorStateAuxiliary.t0 && iteratorStateAuxiliary.t0.message ? iteratorStateAuxiliary.t0.message : iteratorStateAuxiliary.t0));
            case 35:
            case "end":
              return iteratorStateAuxiliary.stop();
          }
        }, resolveValueCandidate, null, [[12, 32]]);
      }))();
    },
    validate3DScene: function (sceneValueTertiary) {
      var selectedValueExtended = sceneValueTertiary && sceneValueTertiary.scene;
      if (!selectedValueExtended || !Array.isArray(selectedValueExtended.objects) || selectedValueExtended.objects.length === 0) return "3D 场景缺少 objects";
      if (selectedValueExtended.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
      if (void 0 !== selectedValueExtended.background && !/^#[0-9a-fA-F]{6}$/.test(String(selectedValueExtended.background))) return "3D 场景 background 必须是六位十六进制颜色";
      for (var itemListDenary = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], valueSetSecondary = new Set(), numericValueCombined = 0; numericValueCombined < selectedValueExtended.objects.length; numericValueCombined += 1) {
        var selectedValueFallback = selectedValueExtended.objects[numericValueCombined] || {};
        if (!selectedValueFallback.id || valueSetSecondary.has(selectedValueFallback.id)) return "3D 场景存在重复或缺失的对象 id";
        if (valueSetSecondary.add(selectedValueFallback.id), !itemListDenary.includes(String(selectedValueFallback.type || "").toLowerCase())) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 type 无效";
        if (!Array.isArray(selectedValueFallback.position) || selectedValueFallback.position.length !== 3 || !selectedValueFallback.position.every(Number.isFinite)) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 position 无效";
        if (!Array.isArray(selectedValueFallback.rotation) || selectedValueFallback.rotation.length !== 3 || !selectedValueFallback.rotation.every(Number.isFinite)) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 rotation 无效";
        if (!Array.isArray(selectedValueFallback.scale) || selectedValueFallback.scale.length !== 3 || !selectedValueFallback.scale.every(function (entryItemJoined) {
          return Number.isFinite(entryItemJoined) && entryItemJoined > 0;
        })) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 scale 无效";
        if (!/^#[0-9a-fA-F]{6}$/.test(String(selectedValueFallback.color || ""))) return "第 " + (numericValueCombined + 1) + " 个 3D 对象 color 无效";
        if ("import" === String(selectedValueFallback.type).toLowerCase() && !String(selectedValueFallback.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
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
      var componentInstanceCompact = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueCaptured() {
        return regeneratorRuntime.a().wrap(function (iteratorStateAlternate) {
          for (;;) switch (iteratorStateAlternate.prev = iteratorStateAlternate.next) {
            case 0:
              if (componentInstanceCompact.rawResult.trim()) {
                iteratorStateAlternate.next = 3;
                break;
              }
              return componentInstanceCompact.$message.error("没有可保存的脚本内容"), iteratorStateAlternate.abrupt("return");
            case 3:
              return iteratorStateAlternate.prev = 3, iteratorStateAlternate.next = 6, scriptApi.addScript({
                ScriptName: componentInstanceCompact.prompt.slice(0, 30),
                ScriptContent: componentInstanceCompact.rawResult,
                ScriptType: 0
              });
            case 6:
              componentInstanceCompact.$message.success("脚本已保存到脚本库");
              iteratorStateAlternate.next = 12;
              break;
            case 9:
              iteratorStateAlternate.prev = 9;
              iteratorStateAlternate.t0 = iteratorStateAlternate.catch(3);
              componentInstanceCompact.$message.error("保存失败：" + (iteratorStateAlternate.t0 && iteratorStateAlternate.t0.message ? iteratorStateAlternate.t0.message : iteratorStateAlternate.t0));
            case 12:
            case "end":
              return iteratorStateAlternate.stop();
          }
        }, resolveValueCaptured, null, [[3, 9]]);
      }))();
    }
  }
};</script>
<style>
.analysis-trend-chart[data-v-622a219a]{width:100%;height:100%;min-height:220px}.ai-generate-page[data-v-12a00d0e]{--ag-primary:#13c2c2;--ag-primary-deep:#0e9c9c;--ag-primary-soft:#e8fafa;--ag-text:rgba(0,0,0,0.85);--ag-text-2:rgba(0,0,0,0.45);--ag-text-3:rgba(0,0,0,0.3);--ag-border:#ebeff2;--ag-bg-subtle:#f7f9fa;padding:0 16px 16px;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column}.ai-generate-page[data-v-12a00d0e],.ag-head[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:16px}.ag-head[data-v-12a00d0e]{-webkit-box-align:start;-ms-flex-align:start;align-items:flex-start;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;-ms-flex-wrap:wrap;flex-wrap:wrap}.ag-title[data-v-12a00d0e]{margin:0;font-size:20px;font-weight:600;line-height:1.4;color:var(--ag-text)}.ag-subtitle[data-v-12a00d0e]{margin:4px 0 0;font-size:13px;line-height:1.6;color:var(--ag-text-2)}.ag-status[data-v-12a00d0e]{display:-webkit-inline-box;display:-ms-inline-flexbox;display:inline-flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;height:30px;padding:0 14px;border:1px solid var(--ag-border);border-radius:15px;background:#fff;font-size:12px;color:var(--ag-text-2);white-space:nowrap}.ag-dot[data-v-12a00d0e]{width:6px;height:6px;border-radius:50%;background:var(--ag-primary);-webkit-box-shadow:0 0 0 3px rgba(19,194,194,.16);box-shadow:0 0 0 3px rgba(19,194,194,.16)}.ag-body[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:stretch;-ms-flex-align:stretch;align-items:stretch;gap:16px;min-height:calc(100vh - 330px)}.ag-panel[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:18px;padding:20px;background:#fff;border:1px solid var(--ag-border);border-radius:12px;-webkit-box-sizing:border-box;box-sizing:border-box}.ag-left[data-v-12a00d0e]{-webkit-box-flex:0;-ms-flex:0 0 420px;flex:0 0 420px;max-width:420px}.ag-right[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-width:0;gap:14px}.ag-panel-head[data-v-12a00d0e]{-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px;min-height:24px}.ag-panel-head[data-v-12a00d0e],.ag-panel-head-main[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center}.ag-panel-head-main[data-v-12a00d0e]{gap:8px;min-width:0}.ag-panel-title[data-v-12a00d0e]{font-size:14px;font-weight:600;color:var(--ag-text)}.ag-panel-hint[data-v-12a00d0e]{font-size:12px;color:var(--ag-text-3)}.ag-tag[data-v-12a00d0e]{height:20px;padding:0 8px;border-radius:4px;background:var(--ag-primary-soft);color:var(--ag-primary-deep);font-size:11px;line-height:20px;white-space:nowrap}.ag-head-tools[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:8px;-ms-flex-negative:0;flex-shrink:0}.ag-tabs[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:4px;padding:4px;background:#f1f4f6;border-radius:10px}.ag-tab[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;height:34px;padding:0 6px;border:0;border-radius:8px;background:transparent;font-family:inherit;font-size:13px;color:rgba(0,0,0,.6);white-space:nowrap;cursor:pointer;-webkit-transition:background .18s,color .18s,-webkit-box-shadow .18s;transition:background .18s,color .18s,-webkit-box-shadow .18s;transition:background .18s,color .18s,box-shadow .18s;transition:background .18s,color .18s,box-shadow .18s,-webkit-box-shadow .18s}.ag-tab[data-v-12a00d0e]:hover{color:var(--ag-primary-deep)}.ag-tab.is-active[data-v-12a00d0e]{background:var(--ag-primary);color:#fff;font-weight:600;-webkit-box-shadow:0 2px 8px rgba(19,194,194,.32);box-shadow:0 2px 8px rgba(19,194,194,.32)}.ag-field[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px}.ag-field-head[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;font-size:12px;color:rgba(0,0,0,.65)}.ag-field-head label[data-v-12a00d0e]{font-weight:500;margin:0}.ag-count[data-v-12a00d0e]{color:var(--ag-text-3);font-variant-numeric:tabular-nums}.ag-count.is-warn[data-v-12a00d0e]{color:#faad14}.ag-textarea.ant-input[data-v-12a00d0e]{padding:12px 14px;border-color:#e6eaee;border-radius:10px;background:#fbfcfd;font-size:13px;line-height:1.7;-webkit-transition:border-color .2s,background .2s,-webkit-box-shadow .2s;transition:border-color .2s,background .2s,-webkit-box-shadow .2s;transition:border-color .2s,box-shadow .2s,background .2s;transition:border-color .2s,box-shadow .2s,background .2s,-webkit-box-shadow .2s}.ag-textarea.ant-input[data-v-12a00d0e]:hover{border-color:var(--ag-primary)}.ag-textarea.ant-input[data-v-12a00d0e]:focus{background:#fff;border-color:var(--ag-primary);-webkit-box-shadow:0 0 0 3px rgba(19,194,194,.12);box-shadow:0 0 0 3px rgba(19,194,194,.12)}.ag-select[data-v-12a00d0e]{width:100%}.ag-select.ant-select .ant-select-selector[data-v-12a00d0e]{border-radius:10px;border-color:#e6eaee;background:#fbfcfd}.ag-ranges[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;gap:6px;-ms-flex-wrap:wrap;flex-wrap:wrap}.ag-range[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;min-width:88px;height:32px;padding:0 6px;border:1px solid var(--ag-border);border-radius:8px;background:var(--ag-bg-subtle);font-family:inherit;font-size:12.5px;color:rgba(0,0,0,.6);white-space:nowrap;cursor:pointer;-webkit-transition:border-color .18s,background .18s,color .18s;transition:border-color .18s,background .18s,color .18s}.ag-range[data-v-12a00d0e]:hover,.ag-range.is-active[data-v-12a00d0e]{border-color:var(--ag-primary);color:var(--ag-primary-deep)}.ag-range.is-active[data-v-12a00d0e]{background:var(--ag-primary-soft);font-weight:600}.ag-tips[data-v-12a00d0e]{padding:12px 14px;border-radius:10px;background:var(--ag-bg-subtle)}.ag-tips-head[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:6px;margin-bottom:8px;font-size:12.5px;font-weight:600;color:rgba(0,0,0,.65)}.ag-tips-head .anticon[data-v-12a00d0e]{color:var(--ag-primary);font-size:13px}.ag-tips ul[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:6px;margin:0;padding-left:16px;list-style:disc}.ag-tips li[data-v-12a00d0e]{font-size:12px;line-height:18px;color:rgba(0,0,0,.45)}.ag-examples[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px}.ag-examples-label[data-v-12a00d0e]{font-size:12px;color:var(--ag-text-3)}.ag-chip[data-v-12a00d0e]{display:block;width:100%;padding:10px 12px;border:1px solid var(--ag-border);border-radius:9px;background:var(--ag-bg-subtle);font-family:inherit;font-size:12.5px;line-height:1.55;color:rgba(0,0,0,.65);text-align:left;cursor:pointer;-webkit-transition:border-color .18s,background .18s,color .18s;transition:border-color .18s,background .18s,color .18s}.ag-chip[data-v-12a00d0e]:hover{border-color:var(--ag-primary);background:var(--ag-primary-soft);color:var(--ag-primary-deep)}.ag-actions[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:12px;margin-top:auto;padding-top:4px}.ag-generate.ant-btn[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;height:44px;border-radius:10px;font-size:15px;font-weight:600;-webkit-box-shadow:0 4px 12px rgba(19,194,194,.28);box-shadow:0 4px 12px rgba(19,194,194,.28)}.ag-generate.ant-btn-primary[data-v-12a00d0e],.ag-result-actions .ant-btn-primary[data-v-12a00d0e]{background:var(--ag-primary);border-color:var(--ag-primary)}.ag-generate.ant-btn-primary[data-v-12a00d0e]:hover,.ag-result-actions .ant-btn-primary[data-v-12a00d0e]:hover{background:var(--ag-primary-deep);border-color:var(--ag-primary-deep)}.ag-actions-tip[data-v-12a00d0e]{font-size:12px;color:var(--ag-text-3);white-space:nowrap}.ag-right-body[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:12px;-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-height:0}.ag-alert[data-v-12a00d0e]{margin:0}.ag-result-actions[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:8px}.result-pre[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;min-height:260px;max-height:58vh;margin:0;padding:16px;border-radius:10px;background:#0d1b2a;color:#d7ecff;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.7;white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;-moz-tab-size:2;-o-tab-size:2;tab-size:2;overflow:auto}.ag-kpis[data-v-12a00d0e]{gap:12px}.ag-kpis[data-v-12a00d0e],.ag-kpi[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex}.ag-kpi[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 0px;flex:1 1 0;min-width:0;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:6px;padding:14px;border:1px solid var(--ag-border);border-radius:10px;background:var(--ag-bg-subtle)}.ag-kpi-label[data-v-12a00d0e]{font-size:12px;color:var(--ag-text-2)}.ag-kpi-value[data-v-12a00d0e]{font-size:24px;font-weight:600;line-height:1.2;color:var(--ag-text);font-variant-numeric:tabular-nums;word-break:break-all}.ag-kpi-value i[data-v-12a00d0e]{margin-left:2px;font-size:12px;font-style:normal;font-weight:400;color:var(--ag-text-2)}.ag-kpi-value.is-high[data-v-12a00d0e]{color:#d4380d}.ag-kpi-value.is-low[data-v-12a00d0e]{color:#1677ff}.ag-kpi-value.is-warn[data-v-12a00d0e]{color:#d48806}.ag-kpi-sub[data-v-12a00d0e]{font-size:11px;color:var(--ag-text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ag-chart-card[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px;padding:14px 14px 8px;border:1px solid var(--ag-border);border-radius:10px;background:#fff}.ag-chart-head[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:justify;-ms-flex-pack:justify;justify-content:space-between;gap:12px}.ag-chart-title[data-v-12a00d0e]{font-size:13px;font-weight:600;color:var(--ag-text)}.ag-chart[data-v-12a00d0e]{width:100%;height:260px}.ag-table[data-v-12a00d0e]{border:1px solid var(--ag-border);border-radius:10px;overflow:hidden}.ag-table-row[data-v-12a00d0e]{display:grid;grid-template-columns:minmax(0,2.4fr) repeat(4,minmax(0,1fr));-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;padding:10px 14px;font-size:12.5px;color:rgba(0,0,0,.65);font-variant-numeric:tabular-nums;border-top:1px solid var(--ag-border)}.ag-table-row[data-v-12a00d0e]:first-child{border-top:0}.ag-table-head[data-v-12a00d0e]{background:var(--ag-bg-subtle);font-size:12px;color:var(--ag-text-2)}.ag-table-row span[data-v-12a00d0e]:not(.ag-col-name){text-align:right}.ag-col-name[data-v-12a00d0e]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ag-insights[data-v-12a00d0e]{padding:14px 16px;border-radius:10px;background:var(--ag-primary-soft)}.ag-insights-head[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px;margin-bottom:8px;font-size:13px;font-weight:600;color:var(--ag-primary-deep)}.ag-insights-dot[data-v-12a00d0e]{width:6px;height:6px;border-radius:50%;background:var(--ag-primary)}.ag-insights ul[data-v-12a00d0e]{margin:0;padding-left:16px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:6px}.ag-insights li[data-v-12a00d0e]{font-size:12.5px;line-height:1.7;color:#2c6f68}.ag-loading[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;gap:10px;padding:48px 24px;border:1px solid var(--ag-border);border-radius:12px;background:var(--ag-bg-subtle)}.ag-loading-title[data-v-12a00d0e]{margin:6px 0 0;font-size:14px;color:var(--ag-text)}.ag-loading-desc[data-v-12a00d0e]{font-size:12px;color:var(--ag-text-3)}.ag-empty[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 auto;flex:1 1 auto;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px;padding:40px 24px;border:1px dashed #e1e6ea;border-radius:12px;background:#fbfcfd;text-align:center}.ag-empty[data-v-12a00d0e],.ag-empty-icon[data-v-12a00d0e]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center}.ag-empty-icon[data-v-12a00d0e]{width:56px;height:56px;margin-bottom:4px;border-radius:16px;background:var(--ag-primary-soft);color:var(--ag-primary);font-size:26px}.ag-empty-title[data-v-12a00d0e]{margin:0;font-size:15px;font-weight:600;color:var(--ag-text)}.ag-empty-desc[data-v-12a00d0e]{max-width:420px;margin:0;font-size:12.5px;line-height:1.7;color:var(--ag-text-2)}.ag-empty-list[data-v-12a00d0e]{margin:12px 0 0;padding:0;list-style:none;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:8px;text-align:left}.ag-empty-list li[data-v-12a00d0e]{position:relative;padding-left:16px;font-size:12.5px;color:var(--ag-text-2)}.ag-empty-list li[data-v-12a00d0e]:before{content:"";position:absolute;left:0;top:7px;width:5px;height:5px;border-radius:50%;background:var(--ag-primary);opacity:.6}.ag-empty-list b[data-v-12a00d0e]{margin-right:6px;color:rgba(0,0,0,.65);font-weight:600}@media (max-width:1180px){.ag-body[data-v-12a00d0e]{-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;min-height:0}.ag-left[data-v-12a00d0e]{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;max-width:none}.result-pre[data-v-12a00d0e]{max-height:46vh}.ag-kpis[data-v-12a00d0e]{-ms-flex-wrap:wrap;flex-wrap:wrap}.ag-kpi[data-v-12a00d0e]{-webkit-box-flex:1;-ms-flex:1 1 140px;flex:1 1 140px}}
</style>

