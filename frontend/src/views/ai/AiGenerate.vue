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
                  <template :key="item.value" v-for="item in kindOptions">
                    <button class="ag-tab" :class="{'is-active':kind===item.value}" type="button" role="tab" :aria-selected="kind===item.value"  @click="(event) => { kind=item.value; }">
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
                        <a-textarea class="ag-textarea" :rows="isAnalysis?3:7" :maxlength="500" :placeholder="placeholder" v-model:value="prompt">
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
                                <template :key="item.value" v-for="item in devices">
                                  <a-select-option :value="item.value" >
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
                                      <template :key="item.value" v-for="item in pointOptions">
                                        <a-select-option :value="item.value" >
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
                                          <template :key="item.key" v-for="item in rangeOptions">
                                            <button class="ag-range" :class="{'is-active':rangeKey===item.key}" type="button"  @click="(event) => { rangeKey=item.key; }">
                                              {{ item.label }}</button>
                                            </template>
                                          </div>
                                        </div>
                                        <div class="ag-tips">
                                          <div class="ag-tips-head">
                                            <AppIcon name="info-circle" theme="filled">
                                            </AppIcon>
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
                                                    <template :key="index" v-for="(item, index) in examples">
                                                      <button class="ag-chip" type="button"  @click="useExample(item)">
                                                        {{ item }}</button>
                                                      </template>
                                                    </div>
                                                  </template>
                                                  <template v-else>
                                                    <div class="ag-examples">
                                                      <span class="ag-examples-label">
                                                        试试这些</span>
                                                        <template :key="index" v-for="(item, index) in examples">
                                                          <button class="ag-chip" type="button"  @click="useExample(item)">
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
                                                                                        <template :key="item.label" v-for="item in analysisResult.kpis">
                                                                                          <div class="ag-kpi" >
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
                                                                                                            <template :key="item.key" v-for="item in analysisResult.table">
                                                                                                              <div class="ag-table-row" >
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
                                                                                                                          <template :key="index" v-for="(item, index) in analysisResult.insights">
                                                                                                                            <li >
                                                                                                                              {{ item }}</li>
                                                                                                                            </template>
                                                                                                                          </ul>
                                                                                                                        </div>
                                                                                                                      </template>
                                                                                                                      <template v-else>
                                                                                                                        <div class="ag-empty">
                                                                                                                          <div class="ag-empty-icon">
                                                                                                                            <AppIcon name="bar-chart">
                                                                                                                            </AppIcon>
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
                                                                                                                                                              <AppIcon name="thunderbolt">
                                                                                                                                                              </AppIcon>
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
                                                                                                                                                                      <input style="display: none" type="file" accept=".json" ref="__ref_importFileElem" @change="(event) => { return import2DJson(event); }"/>
                                                                                                                                                                    </section>
                                                                                                                                                                  </div>
                                                                                                                                                                </div>

</template>

<script setup lang="ts">
import { ref as __ref, shallowRef as __shallowRef, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { typeOfValue } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import * as echarts from "echarts";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as aianalysisMod from "@/features/ai/generate/AiAnalysis";
import * as airequestMod from "@/features/ai/generate/AiRequest";
import * as aiflowplanMod from "@/features/ai/generate/AiFlowPlan";
import * as aisceneplanMod from "@/features/ai/generate/AiScenePlan";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "AIGenerate" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var boxRecord: Record<string, DynamicValue> = {
  box: "box",
  sphere: "sphere",
  cylinder: "cylinder",
  cone: "cone",
  torus: "torus",
  plane: "plane",
  import: "gltf",
  gltf: "gltf"
};
function isFiniteResult(itemValue?: DynamicValue, currentValue?: DynamicValue) {
  var numericValue = Number(itemValue);
  return Number.isFinite(numericValue) ? numericValue : currentValue;
}
function isArrayResult(fieldValue?: DynamicValue, entryValue?: DynamicValue) {
  return Array.isArray(fieldValue) ? [isFiniteResult(fieldValue[0], entryValue), isFiniteResult(fieldValue[1], entryValue), isFiniteResult(fieldValue[2], entryValue)] : [entryValue, entryValue, entryValue];
}
function formattedText(dataValue?: DynamicValue) {
  return "string" == typeof dataValue && /^#[0-9a-fA-F]{6}$/.test(dataValue);
}
var itemList: DynamicValue[] = ["#13c2c2", "#5b8ff9", "#f6bd16", "#7262fd", "#78d3f8", "#ff9d4d"],
  handleAction = function (inputValue?: DynamicValue) {
    return inputValue < 10 ? "0" + inputValue : "" + inputValue;
  },
  componentOptions: Record<string, DynamicValue> = {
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
          sfcVm.render();
        }
      }
    },
    mounted: function () {
      sfcVm.$refs.chartEl && (sfcVm.chart = echarts.init(sfcVm.$refs.chartEl), sfcVm.render(), window.addEventListener("resize", sfcVm.onResize));
    },
    beforeUnmount: function () {
      sfcVm.disposeChart();
    },
    methods: {
      onResize: function () {
        sfcVm.chart && sfcVm.chart.resize();
      },
      disposeChart: function () {
        window.removeEventListener("resize", sfcVm.onResize);
        sfcVm.chart && (sfcVm.chart.dispose(), sfcVm.chart = null);
      },
      render: function () {
        var componentInstance = sfcVm;
        if (sfcVm.chart) {
          var derivedListSecondary = (sfcVm.series || []).filter(function (entryItemSecondary?: DynamicValue) {
            return entryItemSecondary && entryItemSecondary.data && entryItemSecondary.data.length;
          });
          if (derivedListSecondary.length) {
            var computedValueSeptenary = derivedListSecondary.length > 1;
            sfcVm.chart.setOption({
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
                formatter: function (lengthValue?: DynamicValue) {
                  return lengthValue && lengthValue.length ? (localValue = lengthValue[0].value[0], currentValueSecondary = new Date(localValue), handleAction(currentValueSecondary.getMonth() + 1) + "-" + handleAction(currentValueSecondary.getDate()) + " " + handleAction(currentValueSecondary.getHours()) + ":" + handleAction(currentValueSecondary.getMinutes())) + "<br/>" + lengthValue.map(function (entryItemTertiary?: DynamicValue) {
                    var selectedValueQuaternary = Array.isArray(entryItemTertiary.value) ? entryItemTertiary.value[1] : entryItemTertiary.value;
                    return entryItemTertiary.marker + entryItemTertiary.seriesName + "：<b>" + componentInstance.formatNumber(selectedValueQuaternary) + (componentInstance.unit || "") + "</b>";
                  }).join("<br/>") : "";
                  var localValue: DynamicValue, currentValueSecondary: DynamicValue;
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
              series: derivedListSecondary.map(function (entryItemQuaternary?: DynamicValue, itemIndexSecondary?: DynamicValue) {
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
          } else sfcVm.chart.clear();
        }
      },
      formatNumber: function (resultValue?: DynamicValue) {
        var numericValueSecondary = Number(resultValue);
        return isFinite(numericValueSecondary) ? Math.abs(numericValueSecondary) >= 10000 ? numericValueSecondary.toFixed(0) : Number.isInteger(numericValueSecondary) ? String(numericValueSecondary) : numericValueSecondary.toFixed(2) : "-";
      }
    }
  },
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function () {
    return sfcVm._self._c("div", {
      ref: "chartEl",
      staticClass: "analysis-trend-chart"
    });
  }, [], false, null, "622a219a", null).exports;
const AnalysisTrendChart = componentOptionsSecondary;
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __ref_importFileElem = __ref(null);
const __ref_chartEl = __ref(null);
const kind = __ref(undefined);
const prompt = __ref(undefined);
const loading = __ref(undefined);
const rawResult = __ref(undefined);
const parsedScene = __ref(undefined);
const parsedFlow = __ref(undefined);
const flowWarnings = __ref(undefined);
const applyingFlow = __ref(undefined);
const errorMsg = __ref(undefined);
const clampedCount = __ref(undefined);
const droppedCount = __ref(undefined);
const kindOptions = __ref(undefined);
const devices = __ref(undefined);
const devicesLoading = __ref(undefined);
const devicesLoaded = __ref(undefined);
const selectedDevices = __ref(undefined);
const pointOptions = __ref(undefined);
const selectedPoints = __ref(undefined);
const pointsLoading = __ref(undefined);
const rangeKey = __ref(undefined);
const rangeOptions = __ref(undefined);
const analysisLoading = __ref(undefined);
const analysisError = __ref(undefined);
const analysisResult = __ref(undefined);
const isAnalysis = __computed(function () {
  return "analysis" === sfcVm.kind;
});
const primaryActionText = __computed(function () {
  return sfcVm.isAnalysis ? sfcVm.analysisLoading ? "分析中" : "开始分析" : sfcVm.loading ? "生成中" : "生成";
});
const rangeText = __computed(function () {
  var componentInstanceSecondary = sfcVm,
    memberValueDenary = sfcVm.rangeOptions.filter(function (entryItemQuinary?: DynamicValue) {
      return entryItemQuinary.key === componentInstanceSecondary.rangeKey;
    })[0];
  return memberValueDenary ? memberValueDenary.text : "";
});
const placeholder = __computed(function () {
  return "2d" === sfcVm.kind ? "例如：生成一个配电室智能监控大屏，包含6台设备状态卡片、实时数据表和趋势分析面板" : "3d" === sfcVm.kind ? "例如：生成一个车间数字孪生场景，包含1台中央设备和4台周边机组，地面网格" : "flow" === sfcVm.kind ? "例如：创建高温联动排风流程：1号机组温度超过80℃时触发，读取温度点位并判断阈值，超过阈值开启排风机、记录日志；写入失败重试2次，每次间隔3秒；温度恢复到70℃以下时解除告警；保留 True、False、Failure 分支，未明确的设备和点位使用待替换 UUID。" : "analysis" === sfcVm.kind ? "例如：分析 1 号机组近 7 天的电流波动，找出异常时段" : "例如：读取 1号机组->电流，超过 80 时写入 1号机组->告警状态，并输出 result 结果";
});
const kindLabel = __computed(function () {
  return "3d" === sfcVm.kind ? "3D 场景" : "script" === sfcVm.kind ? "脚本" : "flow" === sfcVm.kind ? "流程编排" : "analysis" === sfcVm.kind ? "数据分析" : "2D 画面";
});
const charCount = __computed(function () {
  return sfcVm.prompt ? sfcVm.prompt.length : 0;
});
const examples = __computed(function () {
  return "analysis" === sfcVm.kind ? ["分析 1号机组电流近 24 小时的波动情况，找出异常时段", "对比各机组温度近 7 天的均值，看有没有明显偏高"] : "3d" === sfcVm.kind ? ["生成车间数字孪生，1 台中央设备 + 4 台周边机组，带地面网格", "做一个压风机房三维场景，含 3 台机组与管道连接"] : "script" === sfcVm.kind ? ["读取 1号机组->电流，超过 80 时写入 1号机组->告警状态", "每 5 秒采集一次温度，算出平均值并输出 result"] : "flow" === sfcVm.kind ? ["温度超过80℃开启排风机，写入失败重试2次并记录日志", "设备离线时触发告警，恢复在线后解除告警并记录恢复时间"] : ["生成配电室智能监控大屏，含 6 台设备状态卡片与趋势面板", "做主煤流运输系统监控画面，带实时数据表与告警列表"];
});
const resultMeta = __computed(function () {
  if (!sfcVm.displayResult) return "";
  var selectedValueQuinary = sfcVm.parsedScene && sfcVm.parsedScene.components && sfcVm.parsedScene.components.cells;
  if ("2d" === sfcVm.kind && Array.isArray(selectedValueQuinary)) return selectedValueQuinary.length + " 个组件";
  if ("flow" === sfcVm.kind && sfcVm.parsedFlow) {
    var selectedValueSenary = sfcVm.parsedFlow.metadata || {};
    return (selectedValueSenary.nodes || []).length + (selectedValueSenary.endpoints || []).length + " 个节点 · " + (selectedValueSenary.connections || []).length + " 条连线";
  }
  return sfcVm.displayResult.length + " 字符";
});
const displayResult = __computed(function () {
  return "2d" === sfcVm.kind && sfcVm.parsedScene ? JSON.stringify(sfcVm.parsedScene, null, 2) : "flow" === sfcVm.kind && sfcVm.parsedFlow ? JSON.stringify(sfcVm.parsedFlow, null, 2) : sfcVm.rawResult;
});
const canExport2D = __computed(function () {
  return "2d" === sfcVm.kind && sfcVm.parsedScene && Array.isArray(sfcVm.parsedScene.components.cells) && sfcVm.parsedScene.components.cells.length > 0;
});
const flowSummaryMessage = __computed(function () {
  if (!sfcVm.parsedFlow) return "";
  var selectedValueSeptenary = sfcVm.parsedFlow.metadata || {};
  return "已识别 " + (Array.isArray(selectedValueSeptenary.nodes) ? selectedValueSeptenary.nodes.length : 0) + " 个处理节点、" + (Array.isArray(selectedValueSeptenary.endpoints) ? selectedValueSeptenary.endpoints.length : 0) + " 个入口端点、" + (Array.isArray(selectedValueSeptenary.connections) ? selectedValueSeptenary.connections.length : 0) + " 条连线";
});
function onPrimaryAction() {
  sfcVm.isAnalysis ? sfcVm.runAnalysis() : sfcVm.generate();
}
function useExample(fieldValueQuaternary) {
  sfcVm.prompt = fieldValueQuaternary;
}
function copyResult() {
  var componentInstanceTertiary = sfcVm,
    displayResultValue = sfcVm.displayResult;
  if (displayResultValue) {
    var handleActionTertiary = function () {
        return __message.success("已复制到剪贴板");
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
        } catch (currentValueTertiary: DynamicValue) {
          __message.error("复制失败，请手动选择内容复制");
        }
        document.body.removeChild(createElementValue);
      };
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(displayResultValue).then(handleActionTertiary).catch(handleActionQuaternary) : handleActionQuaternary();
  }
}
function loadDevices() {
  return airequestMod.loadDevices.apply(sfcVm, arguments as DynamicValue);
}
function onDevicesChange(fieldValueQuinary) {
  sfcVm.selectedDevices = Array.isArray(fieldValueQuinary) ? fieldValueQuinary : [];
  sfcVm.loadDataPoints();
}
function onPointsChange(fieldValueSenary) {
  sfcVm.selectedPoints = Array.isArray(fieldValueSenary) ? fieldValueSenary : [];
}
function loadDataPoints() {
  return airequestMod.loadDataPoints.apply(sfcVm, arguments as DynamicValue);
}
function detectRange(fieldValueSeptenary) {
  return aianalysisMod.detectRange.apply(sfcVm, arguments as DynamicValue);
}
function autoMatchPoints(indexOfValue) {
  return aianalysisMod.autoMatchPoints.apply(sfcVm, arguments as DynamicValue);
}
function rerunAnalysis() {
  return aianalysisMod.rerunAnalysis.apply(sfcVm, arguments as DynamicValue);
}
function runAnalysis() {
  return aianalysisMod.runAnalysis.apply(sfcVm, arguments as DynamicValue);
}
function buildAnalysis(forEachValueSecondary, forEachValueTertiary, textValue) {
  return aianalysisMod.buildAnalysis.apply(sfcVm, arguments as DynamicValue);
}
function fetchDataSources() {
  return airequestMod.fetchDataSources.apply(sfcVm, arguments as DynamicValue);
}
function fetchFlowContext() {
  return airequestMod.fetchFlowContext.apply(sfcVm, arguments as DynamicValue);
}
function flowPromptField(componentValue) {
  return aiflowplanMod.flowPromptField.apply(sfcVm, arguments as DynamicValue);
}
function generate() {
  return airequestMod.generate.apply(sfcVm, arguments as DynamicValue);
}
function parseJsonResult(fieldValueOctonary) {
  return aiflowplanMod.parseJsonResult.apply(sfcVm, arguments as DynamicValue);
}
function applyParsedFlow() {
  return aiflowplanMod.applyParsedFlow.apply(sfcVm, arguments as DynamicValue);
}
function validateFlowDsl(fieldValueNonary) {
  return aiflowplanMod.validateFlowDsl.apply(sfcVm, arguments as DynamicValue);
}
function isFlowPlaceholder(someValue) {
  return aiflowplanMod.isFlowPlaceholder.apply(sfcVm, arguments as DynamicValue);
}
function applyFlow() {
  return aiflowplanMod.applyFlow.apply(sfcVm, arguments as DynamicValue);
}
function parseScene(fieldValueDenary) {
  return aisceneplanMod.parseScene.apply(sfcVm, arguments as DynamicValue);
}
function validate2DScene(layerValue) {
  return aisceneplanMod.validate2DScene.apply(sfcVm, arguments as DynamicValue);
}
function applyParsedScene() {
  return aisceneplanMod.applyParsedScene.apply(sfcVm, arguments as DynamicValue);
}
function apply2D() {
  return aisceneplanMod.apply2D.apply(sfcVm, arguments as DynamicValue);
}
function createAndOpen2D(layerValueSecondary) {
  return aisceneplanMod.createAndOpen2D.apply(sfcVm, arguments as DynamicValue);
}
function export2DJson() {
  return aisceneplanMod.export2DJson.apply(sfcVm, arguments as DynamicValue);
}
function choiceImportFile() {
  return aisceneplanMod.choiceImportFile.apply(sfcVm, arguments as DynamicValue);
}
function import2DJson(event) {
  return aisceneplanMod.import2DJson.apply(sfcVm, arguments as DynamicValue);
}
function fetchDefaultPageId(fieldValueAuxiliary) {
  return airequestMod.fetchDefaultPageId.apply(sfcVm, arguments as DynamicValue);
}
function apply3D() {
  return aisceneplanMod.apply3D.apply(sfcVm, arguments as DynamicValue);
}
function validate3DScene(sceneValueTertiary) {
  return aisceneplanMod.validate3DScene.apply(sfcVm, arguments as DynamicValue);
}
function goWorkbench() {
  return aisceneplanMod.goWorkbench.apply(sfcVm, arguments as DynamicValue);
}
function saveScript() {
  return airequestMod.saveScript.apply(sfcVm, arguments as DynamicValue);
}
const __state: Record<string, DynamicValue> = {
  get kind() {return kind.value;},
  set kind(v: DynamicValue) {kind.value = v;},
  get prompt() {return prompt.value;},
  set prompt(v: DynamicValue) {prompt.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get rawResult() {return rawResult.value;},
  set rawResult(v: DynamicValue) {rawResult.value = v;},
  get parsedScene() {return parsedScene.value;},
  set parsedScene(v: DynamicValue) {parsedScene.value = v;},
  get parsedFlow() {return parsedFlow.value;},
  set parsedFlow(v: DynamicValue) {parsedFlow.value = v;},
  get flowWarnings() {return flowWarnings.value;},
  set flowWarnings(v: DynamicValue) {flowWarnings.value = v;},
  get applyingFlow() {return applyingFlow.value;},
  set applyingFlow(v: DynamicValue) {applyingFlow.value = v;},
  get errorMsg() {return errorMsg.value;},
  set errorMsg(v: DynamicValue) {errorMsg.value = v;},
  get clampedCount() {return clampedCount.value;},
  set clampedCount(v: DynamicValue) {clampedCount.value = v;},
  get droppedCount() {return droppedCount.value;},
  set droppedCount(v: DynamicValue) {droppedCount.value = v;},
  get kindOptions() {return kindOptions.value;},
  set kindOptions(v: DynamicValue) {kindOptions.value = v;},
  get devices() {return devices.value;},
  set devices(v: DynamicValue) {devices.value = v;},
  get devicesLoading() {return devicesLoading.value;},
  set devicesLoading(v: DynamicValue) {devicesLoading.value = v;},
  get devicesLoaded() {return devicesLoaded.value;},
  set devicesLoaded(v: DynamicValue) {devicesLoaded.value = v;},
  get selectedDevices() {return selectedDevices.value;},
  set selectedDevices(v: DynamicValue) {selectedDevices.value = v;},
  get pointOptions() {return pointOptions.value;},
  set pointOptions(v: DynamicValue) {pointOptions.value = v;},
  get selectedPoints() {return selectedPoints.value;},
  set selectedPoints(v: DynamicValue) {selectedPoints.value = v;},
  get pointsLoading() {return pointsLoading.value;},
  set pointsLoading(v: DynamicValue) {pointsLoading.value = v;},
  get rangeKey() {return rangeKey.value;},
  set rangeKey(v: DynamicValue) {rangeKey.value = v;},
  get rangeOptions() {return rangeOptions.value;},
  set rangeOptions(v: DynamicValue) {rangeOptions.value = v;},
  get analysisLoading() {return analysisLoading.value;},
  set analysisLoading(v: DynamicValue) {analysisLoading.value = v;},
  get analysisError() {return analysisError.value;},
  set analysisError(v: DynamicValue) {analysisError.value = v;},
  get analysisResult() {return analysisResult.value;},
  set analysisResult(v: DynamicValue) {analysisResult.value = v;},
  get isAnalysis() {return isAnalysis.value;},
  get primaryActionText() {return primaryActionText.value;},
  get rangeText() {return rangeText.value;},
  get placeholder() {return placeholder.value;},
  get kindLabel() {return kindLabel.value;},
  get charCount() {return charCount.value;},
  get examples() {return examples.value;},
  get resultMeta() {return resultMeta.value;},
  get displayResult() {return displayResult.value;},
  get canExport2D() {return canExport2D.value;},
  get flowSummaryMessage() {return flowSummaryMessage.value;},
  onPrimaryAction: onPrimaryAction,
  useExample: useExample,
  copyResult: copyResult,
  loadDevices: loadDevices,
  onDevicesChange: onDevicesChange,
  onPointsChange: onPointsChange,
  loadDataPoints: loadDataPoints,
  detectRange: detectRange,
  autoMatchPoints: autoMatchPoints,
  rerunAnalysis: rerunAnalysis,
  runAnalysis: runAnalysis,
  buildAnalysis: buildAnalysis,
  fetchDataSources: fetchDataSources,
  fetchFlowContext: fetchFlowContext,
  flowPromptField: flowPromptField,
  generate: generate,
  parseJsonResult: parseJsonResult,
  applyParsedFlow: applyParsedFlow,
  validateFlowDsl: validateFlowDsl,
  isFlowPlaceholder: isFlowPlaceholder,
  applyFlow: applyFlow,
  parseScene: parseScene,
  validate2DScene: validate2DScene,
  applyParsedScene: applyParsedScene,
  apply2D: apply2D,
  createAndOpen2D: createAndOpen2D,
  export2DJson: export2DJson,
  choiceImportFile: choiceImportFile,
  import2DJson: import2DJson,
  fetchDefaultPageId: fetchDefaultPageId,
  apply3D: apply3D,
  validate3DScene: validate3DScene,
  goWorkbench: goWorkbench,
  saveScript: saveScript
};
const __refsList: Record<string, DynamicValue> = { "importFileElem": __ref_importFileElem, "chartEl": __ref_chartEl };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
kind.value = "2d";
prompt.value = "";
loading.value = false;
rawResult.value = "";
parsedScene.value = null;
parsedFlow.value = null;
flowWarnings.value = [];
applyingFlow.value = false;
errorMsg.value = "";
clampedCount.value = 0;
droppedCount.value = 0;
kindOptions.value = [{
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
}];
devices.value = [];
devicesLoading.value = false;
devicesLoaded.value = false;
selectedDevices.value = [];
pointOptions.value = [];
selectedPoints.value = [];
pointsLoading.value = false;
rangeKey.value = "24h";
rangeOptions.value = [{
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
}];
analysisLoading.value = false;
analysisError.value = "";
analysisResult.value = null;
__watch(() => sfcVm["kind"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  "analysis" !== fieldValueTertiary || sfcVm.devicesLoaded || sfcVm.loadDevices();
  sfcVm.rawResult = "";
  sfcVm.parsedScene = null;
  sfcVm.parsedFlow = null;
  sfcVm.flowWarnings = [];
  sfcVm.errorMsg = "";
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/ai/AiGenerate.css"></style>
