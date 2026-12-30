<template>
<div class="ai-generate-page" @keydown="(event733) => (!event733.type.indexOf(&quot;key&quot;)&&_k(event733.keyCode,&quot;enter&quot;,13,event733.key,&quot;Enter&quot;)?null:event733.ctrlKey?onPrimaryAction.apply(null,arguments):null)">
  <div class="ag-body">
    <section class="ag-panel ag-left">
      <header class="ag-panel-head">
        <span class="ag-panel-title">
          {{ isAnalysis?"分析配置":"生成配置" }}</span>
          <span class="ag-panel-hint">
            步骤 1 / 2</span>
          </header>
          <div role="tablist" class="ag-tabs">
          </div>
          <div class="ag-field">
            <div class="ag-field-head">
              <label>
                {{ isAnalysis?"分析需求":"需求描述" }}</label>
                <span :class="{&quot;is-warn&quot;:charCount>500}" class="ag-count">
                  {{ charCount+" / 500" }}</span>
                </div>
                <a-textarea :rows="isAnalysis?3:7" maxlength="500" :placeholder="placeholder" v-model="prompt" class="ag-textarea">
                </a-textarea>
              </div>
              <template v-if="&quot;flow&quot;===kind">
                <a-alert type="info" show-icon="" message="流程提示词写清触发方式、设备/点位、条件、处理、输出动作、异常分支、延迟/重试和告警恢复。未明确的设备与点位会使用待替换 UUID。" class="ag-alert flow-prompt-hint">
                </a-alert>
              </template>
              <template v-else>
              </template>
              <template v-if="isAnalysis">
                <div class="ag-field">
                  <div class="ag-field-head">
                    <label>
                      分析设备</label>
                      <span class="ag-count">
                        {{ selectedDevices.length+" 台" }}</span>
                      </div>
                      <a-select mode="multiple" :value="selectedDevices" :loading="devicesLoading" max-tag-count="1" allow-clear="" placeholder="选择设备" :not-found-content="devicesLoading?&quot;加载中…&quot;:&quot;暂无设备&quot;" class="ag-select" @change="onDevicesChange">
                      </a-select>
                    </div>
                    <div class="ag-field">
                      <div class="ag-field-head">
                        <label>
                          数据点</label>
                          <span class="ag-count">
                            {{ selectedPoints.length+" 个" }}</span>
                          </div>
                          <a-select mode="multiple" :value="selectedPoints" :loading="pointsLoading" :disabled="!selectedDevices.length" max-tag-count="1" allow-clear="" :placeholder="selectedDevices.length?&quot;仅列出已开启记录的数据点&quot;:&quot;请先选择设备&quot;" :not-found-content="pointsLoading?&quot;加载中…&quot;:&quot;该设备没有开启记录的数据点&quot;" class="ag-select" @change="onPointsChange">
                          </a-select>
                        </div>
                        <div class="ag-field">
                          <div class="ag-ranges">
                          </div>
                        </div>
                        <div class="ag-tips">
                          <div class="ag-tips-head">
                            <a-icon type="info-circle" theme="filled">
                            </a-icon>
                            <span>
                              分析说明</span>
                            </div>
                          </div>
                          <div class="ag-examples">
                            <span class="ag-examples-label">
                              试试这些</span>
                              <template v-for="(event749, event750) in examples">
                                <button :key="event750" type="button" class="ag-chip" @click="(event753) => (useExample(event749))">
                                  {{ " "+event749+" " }}</button>
                                </template>
                              </div>
                            </template>
                            <template v-else>
                              <div class="ag-examples">
                                <span class="ag-examples-label">
                                  试试这些</span>
                                  <template v-for="(event755, event756) in examples">
                                    <button :key="event756" type="button" class="ag-chip" @click="(event759) => (useExample(event755))">
                                      {{ " "+event755+" " }}</button>
                                    </template>
                                  </div>
                                </template>
                                <div class="ag-actions">
                                  <a-button type="primary" :loading="isAnalysis?analysisLoading:loading" class="ag-generate" @click="onPrimaryAction">
                                    {{ " "+primaryActionText+" " }}</a-button>
                                    <span class="ag-actions-tip">
                                      Ctrl + Enter</span>
                                    </div>
                                  </section>
                                  <section class="ag-panel ag-right">
                                    <header class="ag-panel-head">
                                      <div class="ag-panel-head-main">
                                        <span class="ag-panel-title">
                                          {{ isAnalysis?"分析结果":"生成结果" }}</span>
                                          <template v-if="isAnalysis">
                                            <template v-if="analysisResult">
                                              <span class="ag-tag">
                                                数据分析</span>
                                              </template>
                                              <template v-else>
                                              </template>
                                              <template v-if="analysisResult">
                                                <span class="ag-panel-hint">
                                                  {{ analysisResult.summary }}</span>
                                                </template>
                                                <template v-else>
                                                </template>
                                              </template>
                                              <template v-else>
                                                <template v-if="displayResult&&!loading">
                                                  <span class="ag-tag">
                                                    {{ kindLabel }}</span>
                                                  </template>
                                                  <template v-else>
                                                  </template>
                                                  <template v-if="displayResult&&!loading">
                                                    <span class="ag-panel-hint">
                                                      {{ resultMeta }}</span>
                                                    </template>
                                                    <template v-else>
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
                                                    <template v-else>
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
                                                        <template v-if="analysisError&&!analysisLoading">
                                                          <a-alert type="error" show-icon="" :message="analysisError" class="ag-alert">
                                                          </a-alert>
                                                        </template>
                                                        <template v-else>
                                                        </template>
                                                        <template v-if="analysisLoading">
                                                          <div class="ag-loading">
                                                            <a-spin size="large">
                                                            </a-spin>
                                                            <p class="ag-loading-title">
                                                              正在拉取历史数据…</p>
                                                              <span class="ag-loading-desc">
                                                                {{ rangeText+" · "+selectedPoints.length+" 个数据点" }}</span>
                                                              </div>
                                                            </template>
                                                            <template v-else>
                                                              <template v-if="analysisResult">
                                                                <div class="ag-kpis">
                                                                </div>
                                                                <div class="ag-chart-card">
                                                                  <div class="ag-chart-head">
                                                                    <span class="ag-chart-title">
                                                                      趋势曲线</span>
                                                                      <span class="ag-panel-hint">
                                                                        {{ rangeText+" · 共 "+analysisResult.sampleCount+" 个采样点" }}</span>
                                                                      </div>
                                                                      <analysis-trend-chart :series="analysisResult.series" :unit="analysisResult.unit" class="ag-chart">
                                                                      </analysis-trend-chart>
                                                                    </div>
                                                                    <div class="ag-table">
                                                                      <template v-for="event763 in analysisResult.table">
                                                                        <div :key="event763.key" class="ag-table-row">
                                                                          <span :title="event763.name" class="ag-col-name">
                                                                            {{ event763.name }}</span>
                                                                            <span>
                                                                              {{ event763.avg }}</span>
                                                                              <span>
                                                                                {{ event763.max }}</span>
                                                                                <span>
                                                                                  {{ event763.min }}</span>
                                                                                  <span>
                                                                                    {{ event763.count }}</span>
                                                                                  </div>
                                                                                </template>
                                                                              </div>
                                                                              <div class="ag-insights">
                                                                                <ul>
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
                                                                                  </div>
                                                                                </template>
                                                                              </template>
                                                                            </div>
                                                                          </template>
                                                                          <template v-else>
                                                                            <div class="ag-right-body">
                                                                              <template v-if="errorMsg&&!loading">
                                                                                <a-alert type="error" show-icon="" :message="errorMsg" class="ag-alert">
                                                                                </a-alert>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                              <template v-if="clampedCount||droppedCount">
                                                                                <a-alert type="warning" show-icon="" :message="&quot;已自动修正 &quot;+clampedCount+&quot; 个越界组件&quot;+(droppedCount?&quot;，忽略 &quot;+droppedCount+&quot; 个无效组件&quot;:&quot;&quot;)" class="ag-alert">
                                                                                </a-alert>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                              <template v-if="&quot;flow&quot;===kind&&parsedFlow">
                                                                                <a-alert :type="flowWarnings.length?&quot;warning&quot;:&quot;success&quot;" show-icon="" :message="flowSummaryMessage" :description="flowWarnings.length?flowWarnings.join(&quot;；&quot;):&quot;流程结构、节点引用和连线引用已通过检查，可保存为草稿。&quot;" class="ag-alert">
                                                                                </a-alert>
                                                                              </template>
                                                                              <template v-else>
                                                                              </template>
                                                                              <template v-if="loading">
                                                                                <div class="ag-loading">
                                                                                  <a-spin size="large">
                                                                                  </a-spin>
                                                                                  <p class="ag-loading-title">
                                                                                    {{ "AI 正在生成"+kindLabel+"…" }}</p>
                                                                                    <span class="ag-loading-desc">
                                                                                      通常需要 10 ~ 40 秒，请稍候</span>
                                                                                    </div>
                                                                                  </template>
                                                                                  <template v-else>
                                                                                    <template v-if="displayResult">
                                                                                      <div class="ag-result-actions">
                                                                                        <template v-if="&quot;2d&quot;===kind">
                                                                                          <a-button type="primary" @click="apply2D">
                                                                                            新建并打开 2D 组态</a-button>
                                                                                          </template>
                                                                                          <template v-else>
                                                                                          </template>
                                                                                          <template v-if="&quot;2d&quot;===kind&&canExport2D">
                                                                                            <a-button @click="export2DJson">
                                                                                              导出加密 JSON</a-button>
                                                                                            </template>
                                                                                            <template v-else>
                                                                                            </template>
                                                                                            <template v-if="&quot;3d&quot;===kind">
                                                                                              <a-button type="primary" @click="apply3D">
                                                                                                新建并打开 3D 组态</a-button>
                                                                                              </template>
                                                                                              <template v-else>
                                                                                              </template>
                                                                                              <template v-if="&quot;script&quot;===kind">
                                                                                                <a-button type="primary" @click="saveScript">
                                                                                                  保存到脚本库</a-button>
                                                                                                </template>
                                                                                                <template v-else>
                                                                                                </template>
                                                                                                <template v-if="&quot;flow&quot;===kind">
                                                                                                  <a-button type="primary" :disabled="!parsedFlow" :loading="applyingFlow" @click="applyFlow">
                                                                                                    保存流程草稿并打开设计器</a-button>
                                                                                                  </template>
                                                                                                  <template v-else>
                                                                                                  </template>
                                                                                                  <template v-if="&quot;flow&quot;===kind">
                                                                                                    <a-button @click="(event769) => ($router.push(&quot;/FlowManager&quot;))">
                                                                                                      打开流程列表</a-button>
                                                                                                    </template>
                                                                                                    <template v-else>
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
                                                                                                        </div>
                                                                                                      </template>
                                                                                                    </template>
                                                                                                  </div>
                                                                                                </template>
                                                                                                <input type="file" accept=".json" ref="&quot;importFileElem&quot;" style="display: none" @change="import2DJson"/>
                                                                                              </section>
                                                                                            </div>
                                                                                          </div>
</template>

<script>import * as module_47 from "@/utils/modules/53ca.js";
import * as module_48 from "@/utils/runtime/c7eb.js";
import * as module_49 from "@/utils/runtime/1da1.js";
import * as module_50 from "@/constants/modules/1432.js";
import * as module_51 from "@/api/services/a069.js";
import * as module_52 from "@/constants/modules/456a.js";
import * as module_53 from "@/api/services/d21d.js";
import * as module_54 from "@/api/services/c2ec.js";
import * as module_55 from "@/constants/modules/600d.js";
import * as module_56 from "@/utils/modules/3835.js";
import * as module_57 from "@/utils/modules/6aea.js";
import * as module_64 from "@/constants/modules/685c.js";
import * as module_65 from "@/utils/modules/b20c.js";
import * as module_66 from "@/utils/modules/8999.js";
import * as module_67 from "@/constants/modules/313e.js";
import * as module_71 from "@/utils/modules/2877.js";
import * as module_79 from "@/constants/modules/3d46.js";
import * as __inline_a069 from "@/api/services/a069.js";
import * as __inline_d21d from "@/api/services/d21d.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_6aea from "@/utils/modules/6aea.js";
import * as __inline_685c from "@/constants/modules/685c.js";
import * as __inline_8999 from "@/utils/modules/8999.js";
import * as __inline_9e61 from "@/constants/modules/9e61.js";
import * as __inline_3d46 from "@/constants/modules/3d46.js";
var record58 = {
  box: "box",
  sphere: "sphere",
  cylinder: "cylinder",
  cone: "cone",
  torus: "torus",
  plane: "plane",
  import: "gltf",
  gltf: "gltf"
};
function fn59(param117, param118) {
  var local119 = Number(param117);
  return Number.isFinite(local119) ? local119 : param118;
}
function fn60(param123, param124) {
  return Array.isArray(param123) ? [fn59(param123[0], param124), fn59(param123[1], param124), fn59(param123[2], param124)] : [param124, param124, param124];
}
function fn61(param127) {
  return "string" == typeof param127 && /^#[0-9a-fA-F]{6}$/.test(param127);
}
function fn62(param129, param130) {
  if (!param129 || "object" !== module_47.a(param129)) return null;
  var local131 = param129.id || "ai_obj_".concat(param130 + 1),
    local132 = String(param129.type || "box").toLowerCase(),
    local133 = record58[local132] || "box",
    local134 = fn60(param129.position, 0),
    local135 = module_56.a(local134, 3),
    local136 = local135[0],
    local137 = local135[1],
    local138 = local135[2],
    local139 = fn60(param129.rotation, 0),
    local140 = module_56.a(local139, 3),
    local141 = local140[0],
    local142 = local140[1],
    local143 = local140[2],
    local144 = fn60(param129.scale, 1),
    local145 = module_56.a(local144, 3),
    local146 = local145[0],
    local147 = local145[1],
    local148 = local145[2],
    record149 = {
      id: local131,
      type: local133,
      name: param129.name || local131,
      x: local136,
      y: local137,
      z: local138,
      rx: local141,
      ry: local142,
      rz: local143,
      sx: local146,
      sy: local147,
      sz: local148,
      color: fn61(param129.color) ? param129.color : param129.color || "#4a90d9",
      visible: true
    };
  if ("gltf" === local133) {
    var local150 = param129.assetUrl || "";
    record149.modelPath = local150;
    record149.modelUrl = local150;
    record149.isExternalModel = true;
    record149.materialOverridden = false;
  }
  return record149;
}
function fn63(param173) {
  if (!param173 || !param173.scene || !Array.isArray(param173.scene.objects)) return null;
  var local174 = param173.scene,
    local175 = local174.background,
    local176 = local174.objects.map(function (param183, param184) {
      return fn62(param183, param184);
    }).filter(Boolean),
    local177 = module_57.b();
  return fn61(local175) && (local177.backgroundColor = local175, local177.backgroundColor2 = local175), {
    objects: local176,
    sceneSettings: local177
  };
}
var list68 = ["#13c2c2", "#5b8ff9", "#f6bd16", "#7262fd", "#78d3f8", "#ff9d4d"],
  handler69 = function (param187) {
    return param187 < 10 ? "0" + param187 : "" + param187;
  },
  record70 = {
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
      this.$refs.chartEl && (this.chart = module_67.init(this.$refs.chartEl), this.render(), window.addEventListener("resize", this.onResize));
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
        var vm189 = this;
        if (this.chart) {
          var local190 = (this.series || []).filter(function (param195) {
            return param195 && param195.data && param195.data.length;
          });
          if (local190.length) {
            var local191 = local190.length > 1;
            this.chart.setOption({
              color: list68,
              grid: {
                left: 8,
                right: 18,
                top: local191 ? 34 : 14,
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
                formatter: function (param197) {
                  return param197 && param197.length ? (local198 = param197[0].value[0], local199 = new Date(local198), handler69(local199.getMonth() + 1) + "-" + handler69(local199.getDate()) + " " + handler69(local199.getHours()) + ":" + handler69(local199.getMinutes())) + "<br/>" + param197.map(function (param203) {
                    var local204 = Array.isArray(param203.value) ? param203.value[1] : param203.value;
                    return param203.marker + param203.seriesName + "：<b>" + vm189.formatNumber(local204) + (vm189.unit || "") + "</b>";
                  }).join("<br/>") : "";
                  var local198, local199;
                }
              },
              legend: local191 ? {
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
              series: local190.map(function (param207, param208) {
                return {
                  name: param207.name,
                  type: "line",
                  smooth: true,
                  showSymbol: false,
                  connectNulls: true,
                  sampling: "lttb",
                  lineStyle: {
                    width: 2
                  },
                  areaStyle: param208 === 0 ? {
                    color: new module_67.graphic.LinearGradient(0, 0, 0, 1, [{
                      offset: 0,
                      color: "rgba(19,194,194,0.22)"
                    }, {
                      offset: 1,
                      color: "rgba(19,194,194,0.01)"
                    }])
                  } : void 0,
                  data: param207.data
                };
              })
            }, true);
          } else this.chart.clear();
        }
      },
      formatNumber: function (param211) {
        var local212 = Number(param211);
        return isFinite(local212) ? Math.abs(local212) >= 10000 ? local212.toFixed(0) : Number.isInteger(local212) ? String(local212) : local212.toFixed(2) : "-";
      }
    }
  },
  local72 = module_71.a(record70, function () {
    return (0, this._self._c)("div", {
      ref: "chartEl",
      staticClass: "analysis-trend-chart"
    });
  }, [], false, null, "622a219a", null).exports,
  handler73 = function (param215) {
    return param215 < 10 ? "0" + param215 : "" + param215;
  };
function fn74(param217) {
  var instance218 = new Date(param217);
  return handler73(instance218.getMonth() + 1) + "-" + handler73(instance218.getDate()) + " " + handler73(instance218.getHours()) + ":" + handler73(instance218.getMinutes());
}
function fn75(param221) {
  var local222 = Number(param221);
  return isFinite(local222) ? Math.abs(local222) >= 1000 ? local222.toFixed(0) : Number.isInteger(local222) ? String(local222) : local222.toFixed(2) : "-";
}
function fn76(param225, param226) {
  if (param225.length <= param226) return param225;
  for (var local227 = Math.ceil(param225.length / param226), list228 = [], local229 = 0; local229 < param225.length; local229 += local227) list228.push(param225[local229]);
  return list228.push(param225[param225.length - 1]), list228;
}
export default {
  name: "AIGenerate",
  components: {
    AnalysisTrendChart: local72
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
      var vm235 = this,
        local236 = this.rangeOptions.filter(function (param239) {
          return param239.key === vm235.rangeKey;
        })[0];
      return local236 ? local236.text : "";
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
      var local241 = this.parsedScene && this.parsedScene.components && this.parsedScene.components.cells;
      if ("2d" === this.kind && Array.isArray(local241)) return local241.length + " 个组件";
      if ("flow" === this.kind && this.parsedFlow) {
        var local242 = this.parsedFlow.metadata || {};
        return (local242.nodes || []).length + (local242.endpoints || []).length + " 个节点 · " + (local242.connections || []).length + " 条连线";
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
      var local245 = this.parsedFlow.metadata || {};
      return "已识别 " + (Array.isArray(local245.nodes) ? local245.nodes.length : 0) + " 个处理节点、" + (Array.isArray(local245.endpoints) ? local245.endpoints.length : 0) + " 个入口端点、" + (Array.isArray(local245.connections) ? local245.connections.length : 0) + " 条连线";
    }
  },
  watch: {
    kind: function (param247) {
      "analysis" !== param247 || this.devicesLoaded || this.loadDevices();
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
    useExample: function (param249) {
      this.prompt = param249;
    },
    copyResult: function () {
      var vm251 = this,
        local252 = this.displayResult;
      if (local252) {
        var handler253 = function () {
            return vm251.$message.success("已复制到剪贴板");
          },
          handler254 = function () {
            var local259 = document.createElement("textarea");
            local259.value = local252;
            local259.style.position = "fixed";
            local259.style.opacity = "0";
            document.body.appendChild(local259);
            local259.select();
            try {
              document.execCommand("copy");
              handler253();
            } catch (local261) {
              vm251.$message.error("复制失败，请手动选择内容复制");
            }
            document.body.removeChild(local259);
          };
        navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(local252).then(handler253).catch(handler254) : handler254();
      }
    },
    loadDevices: function () {
      var vm263 = this;
      return module_49.a(module_48.a().mark(function fn265() {
        var local266, local267, local268, local269, local270;
        return module_48.a().wrap(function (param277) {
          for (;;) switch (param277.prev = param277.next) {
            case 0:
              return vm263.devicesLoading = true, param277.prev = 1, param277.next = 4, module_55.j();
            case 4:
              local266 = param277.sent;
              local267 = local266 && local266.data ? local266.data : local266;
              local268 = local267 && Array.isArray(local267.list) ? local267.list : [];
              local269 = [];
              (local270 = function (param279) {
                Array.isArray(param279) && param279.forEach(function (param281) {
                  if (param281) {
                    var local282 = Array.isArray(param281.children) ? param281.children : [];
                    local282.length ? local270(local282) : param281.key && local269.push({
                      value: param281.key,
                      label: param281.text || param281.key
                    });
                  }
                });
              })(local268);
              vm263.devices = local269;
              vm263.devicesLoaded = true;
              param277.next = 17;
              break;
            case 14:
              param277.prev = 14;
              param277.t0 = param277.catch(1);
              vm263.$message.error("读取设备清单失败：" + (param277.t0 && param277.t0.message ? param277.t0.message : param277.t0));
            case 17:
              return param277.prev = 17, vm263.devicesLoading = false, param277.finish(17);
            case 20:
            case "end":
              return param277.stop();
          }
        }, fn265, null, [[1, 14, 17, 20]]);
      }))();
    },
    onDevicesChange: function (param285) {
      this.selectedDevices = Array.isArray(param285) ? param285 : [];
      this.loadDataPoints();
    },
    onPointsChange: function (param287) {
      this.selectedPoints = Array.isArray(param287) ? param287 : [];
    },
    loadDataPoints: function () {
      var vm289 = this;
      return module_49.a(module_48.a().mark(function fn291() {
        var local292, local293, local294;
        return module_48.a().wrap(function (param299) {
          for (;;) switch (param299.prev = param299.next) {
            case 0:
              if (vm289.pointOptions = [], vm289.selectedPoints = [], vm289.selectedDevices.length) {
                param299.next = 4;
                break;
              }
              return param299.abrupt("return");
            case 4:
              vm289.pointsLoading = true;
              param299.prev = 5;
              local292 = [];
              local293 = module_48.a().mark(function fn301() {
                var local302, local303, local304, local305;
                return module_48.a().wrap(function (param311) {
                  for (;;) switch (param311.prev = param311.next) {
                    case 0:
                      return local302 = vm289.selectedDevices[local294], local303 = (vm289.devices.filter(function (param313) {
                        return param313.value === local302;
                      })[0] || {}).label || "", param311.next = 4, module_55.b({
                        SelectDevice: [local302],
                        getType: 2
                      });
                    case 4:
                      local304 = param311.sent;
                      local305 = local304 && local304.data ? local304.data : local304;
                      (local305 && Array.isArray(local305.list) ? local305.list : []).forEach(function (param315) {
                        (param315 && Array.isArray(param315.DataList) ? param315.DataList : []).forEach(function (param317) {
                          if (param317 && param317.uuid) {
                            var local318 = param317.name || param317.uuid;
                            local292.push({
                              value: param317.uuid,
                              label: local303 ? local303 + " · " + local318 : local318,
                              name: local318,
                              unit: param317.unit || param317.Unit || param317.data_unit || "",
                              deviceUuid: local302,
                              modelDataUuid: param317.uuid
                            });
                          }
                        });
                      });
                    case 8:
                    case "end":
                      return param311.stop();
                  }
                }, fn301);
              });
              local294 = 0;
            case 9:
              if (!(local294 < vm289.selectedDevices.length)) {
                param299.next = 14;
                break;
              }
              return param299.delegateYield(local293(), "t0", 11);
            case 11:
              local294 += 1;
              param299.next = 9;
              break;
            case 14:
              vm289.pointOptions = local292;
              local292.length || vm289.$message.warning("所选设备没有开启「记录」的数据点，无法做历史分析");
              param299.next = 21;
              break;
            case 18:
              param299.prev = 18;
              param299.t1 = param299.catch(5);
              vm289.$message.error("读取数据点失败：" + (param299.t1 && param299.t1.message ? param299.t1.message : param299.t1));
            case 21:
              return param299.prev = 21, vm289.pointsLoading = false, param299.finish(21);
            case 24:
            case "end":
              return param299.stop();
          }
        }, fn291, null, [[5, 18, 21, 24]]);
      }))();
    },
    detectRange: function (param321) {
      return param321 ? /(近|最近|过去)?\s*(30\s*天|30日|一个月)/.test(param321) ? "30d" : /(近|最近|过去)?\s*(7\s*天|7日|七日|一周)/.test(param321) ? "7d" : /(近|最近|过去)?\s*(24\s*小时|1\s*天|一天|今日|今天|昨天)/.test(param321) ? "24h" : /(近|最近|过去)?\s*(1\s*小时|一小时|60\s*分钟)/.test(param321) ? "1h" : "" : "";
    },
    autoMatchPoints: function (param323) {
      if (!param323 || !this.pointOptions.length) return [];
      var local324 = this.pointOptions.filter(function (param327) {
        return param327.name && param323.indexOf(param327.name) > -1;
      });
      return local324.length ? local324.map(function (param329) {
        return param329.value;
      }) : this.pointOptions.filter(function (param331) {
        return param331.label && param323.indexOf(param331.label.split(" · ")[0]) > -1;
      }).slice(0, 3).map(function (param333) {
        return param333.value;
      });
    },
    rerunAnalysis: function () {
      this.runAnalysis();
    },
    runAnalysis: function () {
      var vm335 = this;
      return module_49.a(module_48.a().mark(function fn337() {
        var local338, local339, local340, local341, local342, local343, local344, local345, local346;
        return module_48.a().wrap(function (param357) {
          for (;;) switch (param357.prev = param357.next) {
            case 0:
              if (vm335.analysisError = "", !vm335.analysisLoading) {
                param357.next = 3;
                break;
              }
              return param357.abrupt("return");
            case 3:
              if ((local338 = vm335.detectRange(vm335.prompt)) && (vm335.rangeKey = local338), vm335.selectedPoints.length || !vm335.prompt.trim()) {
                param357.next = 17;
                break;
              }
              if (vm335.devicesLoaded) {
                param357.next = 9;
                break;
              }
              return param357.next = 9, vm335.loadDevices();
            case 9:
              if (vm335.selectedDevices.length) {
                param357.next = 15;
                break;
              }
              if (!(local339 = vm335.devices.filter(function (param359) {
                return vm335.prompt.indexOf(param359.label) > -1;
              })[0])) {
                param357.next = 15;
                break;
              }
              return vm335.selectedDevices = [local339.value], param357.next = 15, vm335.loadDataPoints();
            case 15:
              (local340 = vm335.autoMatchPoints(vm335.prompt)).length && (vm335.selectedPoints = local340);
            case 17:
              if (vm335.selectedPoints.length) {
                param357.next = 20;
                break;
              }
              return vm335.$message.warning("请先选择要分析的数据点"), param357.abrupt("return");
            case 20:
              if ((local341 = vm335.pointOptions.filter(function (param361) {
                return vm335.selectedPoints.indexOf(param361.value) > -1;
              })).length) {
                param357.next = 24;
                break;
              }
              return vm335.$message.warning("所选数据点已失效，请重新选择"), param357.abrupt("return");
            case 24:
              return local342 = vm335.rangeOptions.filter(function (param363) {
                return param363.key === vm335.rangeKey;
              })[0] || vm335.rangeOptions[1], vm335.analysisLoading = true, param357.prev = 26, local343 = local341.map(function (param365) {
                return {
                  DeviceUuid: param365.deviceUuid,
                  ModelDataUuid: param365.modelDataUuid
                };
              }), param357.next = 30, module_54.e({
                TimeIn: local342.bucket || 10,
                HistoryTime: local342.minutes,
                List: local343
              });
            case 30:
              if (local344 = param357.sent, !(local345 = local344 && local344.data ? local344.data : local344) || local345.code === 0) {
                param357.next = 36;
                break;
              }
              return vm335.analysisError = local345 && local345.msg || "读取历史数据失败", vm335.analysisResult = null, param357.abrupt("return");
            case 36:
              local346 = local345 && Array.isArray(local345.data) ? local345.data : [];
              vm335.analysisResult = vm335.buildAnalysis(local346, local341, local342);
              vm335.analysisResult.series.length || (vm335.analysisError = "所选时间范围内没有历史数据：请确认数据点已开启「记录」，或换一个更长的时间范围");
              param357.next = 45;
              break;
            case 41:
              param357.prev = 41;
              param357.t0 = param357.catch(26);
              vm335.analysisError = "读取历史数据失败：" + (param357.t0 && param357.t0.message ? param357.t0.message : param357.t0);
              vm335.analysisResult = null;
            case 45:
              return param357.prev = 45, vm335.analysisLoading = false, param357.finish(45);
            case 48:
            case "end":
              return param357.stop();
          }
        }, fn337, null, [[26, 41, 45, 48]]);
      }))();
    },
    buildAnalysis: function (param367, param368, param369) {
      var record370 = {},
        list371 = [];
      param368.forEach(function (param401) {
        var local402 = param401.deviceUuid + "|" + param401.modelDataUuid;
        record370[local402] = {
          key: local402,
          name: param401.label,
          unit: param401.unit || "",
          values: []
        };
        list371.push(local402);
      });
      param367.forEach(function (param405) {
        if (param405) {
          var local406 = param405.DeviceUuid || param405.device_uuid,
            local407 = param405.ModelDataUuid || param405.model_data_uuid,
            local408 = record370[local406 + "|" + local407];
          if (local408) {
            var local409 = new Date(param405.RecordTime || param405.record_time).getTime(),
              local410 = void 0 !== param405.DataValue && null !== param405.DataValue ? param405.DataValue : param405.data_value,
              local411 = Number(local410);
            isFinite(local409) && isFinite(local411) && local408.values.push([local409, local411]);
          }
        }
      });
      var list372 = [],
        list373 = [],
        local374 = 0,
        local375 = "";
      list371.forEach(function (param419) {
        var local420 = record370[param419];
        if (local420.values.sort(function (param433, param434) {
          return param433[0] - param434[0];
        }), local420.values.length) {
          local374 += local420.values.length;
          !local375 && local420.unit && (local375 = local420.unit);
          var local421 = 0,
            local422 = -1 / 0,
            local423 = 1 / 0,
            local424 = 0,
            local425 = 0;
          local420.values.forEach(function (param437) {
            local421 += param437[1];
            param437[1] > local422 && (local422 = param437[1], local424 = param437[0]);
            param437[1] < local423 && (local423 = param437[1], local425 = param437[0]);
          });
          local420.stats = {
            avg: local421 / local420.values.length,
            max: local422,
            min: local423,
            maxTime: local424,
            minTime: local425,
            count: local420.values.length,
            first: local420.values[0][1],
            last: local420.values[local420.values.length - 1][1]
          };
          list372.push({
            name: local420.name,
            unit: local420.unit,
            data: fn76(local420.values, 400)
          });
          list373.push({
            key: param419,
            name: local420.name,
            avg: fn75(local420.stats.avg),
            max: fn75(local422),
            min: fn75(local423),
            count: local420.stats.count
          });
        }
      });
      var list376 = [],
        list377 = [],
        local378 = null;
      if (list371.forEach(function (param439) {
        !local378 && record370[param439].values.length && (local378 = record370[param439]);
      }), local378) {
        var local379 = local378.stats,
          local380 = local379.max - local379.min,
          local381 = local379.avg !== 0 ? local380 / Math.abs(local379.avg) * 100 : 0;
        list376.push({
          label: "平均值",
          value: fn75(local379.avg),
          unit: local378.unit,
          sub: local378.name,
          tone: ""
        });
        list376.push({
          label: "最高值",
          value: fn75(local379.max),
          unit: local378.unit,
          sub: fn74(local379.maxTime),
          tone: "is-high"
        });
        list376.push({
          label: "最低值",
          value: fn75(local379.min),
          unit: local378.unit,
          sub: fn74(local379.minTime),
          tone: "is-low"
        });
        list376.push({
          label: "波动幅度",
          value: local381.toFixed(1),
          unit: "%",
          sub: "极差 " + fn75(local380) + (local378.unit || ""),
          tone: local381 > 30 ? "is-warn" : ""
        });
        var local382 = local379.first !== 0 ? (local379.last - local379.first) / Math.abs(local379.first) * 100 : 0,
          local383 = "整体保持平稳";
        local382 > 3 ? local383 = "整体呈上升趋势" : local382 < -3 && (local383 = "整体呈下降趋势");
        list377.push(param369.text + "共采集 " + local379.count + " 条记录，" + local378.name + " 平均 " + fn75(local379.avg) + (local378.unit || "") + "，区间" + local383 + (Math.abs(local382) >= 0.1 ? "（" + (local382 > 0 ? "+" : "") + local382.toFixed(1) + "%）" : "") + "。");
        list377.push("峰值 " + fn75(local379.max) + (local378.unit || "") + " 出现在 " + fn74(local379.maxTime) + "，谷值 " + fn75(local379.min) + (local378.unit || "") + " 出现在 " + fn74(local379.minTime) + "。");
        local381 > 30 ? list377.push("波动幅度达 " + local381.toFixed(1) + "%，波动较大，建议结合工况或告警记录排查异常时段。") : local381 < 5 && list377.push("波动幅度仅 " + local381.toFixed(1) + "%，运行较为稳定。");
        list372.length > 1 && list377.push("本次共对比 " + list372.length + " 个数据点，各点的平均/极值见上方统计表。");
      }
      return {
        series: list372,
        table: list373,
        kpis: list376,
        insights: list377,
        unit: local375,
        sampleCount: local374,
        summary: param368.length + " 个数据点 · " + param369.text
      };
    },
    fetchDataSources: function () {
      return module_49.a(module_48.a().mark(function fn441() {
        var local442, local443;
        return module_48.a().wrap(function (param447) {
          for (;;) switch (param447.prev = param447.next) {
            case 0:
              return param447.prev = 0, param447.next = 3, module_50.i();
            case 3:
              if (local442 = param447.sent, !(local443 = local442 && local442.data ? local442.data : local442) || local443.code !== 0 || !Array.isArray(local443.result)) {
                param447.next = 7;
                break;
              }
              return param447.abrupt("return", local443.result);
            case 7:
              param447.next = 11;
              break;
            case 9:
              param447.prev = 9;
              param447.t0 = param447.catch(0);
            case 11:
              return param447.abrupt("return", []);
            case 12:
            case "end":
              return param447.stop();
          }
        }, fn441, null, [[0, 9]]);
      }))();
    },
    fetchFlowContext: function () {
      var vm449 = this;
      return module_49.a(module_48.a().mark(function fn451() {
        var local452, local453, local454, local455, local456;
        return module_48.a().wrap(function (param463) {
          for (;;) switch (param463.prev = param463.next) {
            case 0:
              return local452 = {
                components: [],
                dataSources: []
              }, param463.next = 3, Promise.allSettled([module_51.d(), vm449.fetchDataSources()]);
            case 3:
              return "fulfilled" === (local453 = param463.sent)[0].status && (local454 = local453[0].value, local455 = local454 && local454.data ? local454.data : local454, local456 = local455 && Array.isArray(local455.data) ? local455.data : [], local452.components = local456.map(function (param465) {
                var record466 = {
                  type: param465.type,
                  label: param465.labelCn || param465.label || param465.type,
                  description: param465.descCn || param465.desc || "",
                  category: param465.category || param465.sourceCategory || "",
                  relationTypes: param465.relationTypes || [],
                  componentKind: param465.componentKind || "",
                  unsafe: Boolean(param465.unsafe),
                  notInput: Boolean(param465.notInput),
                  notOutput: Boolean(param465.notOutput),
                  fields: (param465.fields || []).map(function (param469) {
                    return vm449.flowPromptField(param469);
                  }),
                  routerForm: param465.routerForm || param465.router || null
                };
                return "ai/agent" === param465.type && Array.isArray(param465.toolOptions) && (record466.toolOptions = param465.toolOptions), String(param465.type || "").indexOf("ai/") === 0 && (record466.aiProviders = param465.aiProviders || [], record466.aiEmbeddingProviders = param465.aiEmbeddingProviders || []), record466;
              })), "fulfilled" === local453[1].status && (local452.dataSources = local453[1].value), param463.abrupt("return", local452);
            case 7:
            case "end":
              return param463.stop();
          }
        }, fn451);
      }))();
    },
    flowPromptField: function (param471) {
      var vm472 = this,
        record473 = {};
      if (["name", "type", "label", "labelCn", "desc", "descCn", "required", "defaultValue", "rules", "ref", "hide", "multiple", "unique", "caseType", "widget", "group", "dependsOn", "strategy", "providerType", "validate", "placeholder", "rows", "tableColumn", "refCanvasEndpoints", "showWhenRef"].forEach(function (param479) {
        param471 && void 0 !== param471[param479] && null !== param471[param479] && (record473[param479] = param471[param479]);
      }), param471 && param471.component) {
        var local474 = param471.component;
        record473.component = {};
        ["type", "options", "multiple", "allowCreate", "filterable", "clearable"].forEach(function (param481) {
          void 0 !== local474[param481] && null !== local474[param481] && (record473.component[param481] = local474[param481]);
        });
      }
      return param471 && Array.isArray(param471.fields) && (record473.fields = param471.fields.map(function (param483) {
        return vm472.flowPromptField(param483);
      })), record473;
    },
    generate: function () {
      var vm485 = this;
      return module_49.a(module_48.a().mark(function fn487() {
        var local488, local489, local490, local491;
        return module_48.a().wrap(function (param497) {
          for (;;) switch (param497.prev = param497.next) {
            case 0:
              if (vm485.errorMsg = "", vm485.prompt.trim()) {
                param497.next = 4;
                break;
              }
              return vm485.$message.warning("请输入需求描述"), param497.abrupt("return");
            case 4:
              if (!vm485.loading) {
                param497.next = 6;
                break;
              }
              return param497.abrupt("return");
            case 6:
              if (vm485.loading = true, vm485.rawResult = "", vm485.parsedScene = null, vm485.parsedFlow = null, vm485.flowWarnings = [], vm485.clampedCount = 0, vm485.droppedCount = 0, param497.prev = 13, "2d" !== vm485.kind) {
                param497.next = 20;
                break;
              }
              return param497.next = 17, module_50.c({
                prompt: vm485.prompt,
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
              local488 = param497.sent;
              param497.next = 43;
              break;
            case 20:
              if ("3d" !== vm485.kind) {
                param497.next = 26;
                break;
              }
              return param497.next = 23, module_50.d({
                prompt: vm485.prompt,
                canvas: {
                  width: 1920,
                  height: 1080
                },
                mode: "replace",
                currentScene: {}
              });
            case 23:
              local488 = param497.sent;
              param497.next = 43;
              break;
            case 26:
              if ("flow" !== vm485.kind) {
                param497.next = 37;
                break;
              }
              return param497.next = 29, vm485.fetchFlowContext();
            case 29:
              if ((local489 = param497.sent).components.length) {
                param497.next = 32;
                break;
              }
              throw new Error("加载流程组件清单失败，请刷新页面后重试");
            case 32:
              return param497.next = 34, module_50.e({
                prompt: vm485.prompt,
                flowContext: local489
              });
            case 34:
              local488 = param497.sent;
              param497.next = 43;
              break;
            case 37:
              return param497.next = 39, vm485.fetchDataSources();
            case 39:
              return local490 = param497.sent, param497.next = 42, module_50.g({
                prompt: vm485.prompt,
                scriptType: "custom",
                dataSources: local490
              });
            case 42:
              local488 = param497.sent;
            case 43:
              (local491 = local488 && local488.data ? local488.data : local488).code && local491.code !== 0 ? vm485.errorMsg = local491.msg || "生成失败" : (vm485.rawResult = "string" == typeof local491.result ? local491.result : JSON.stringify(local491.result, null, 2), "flow" === vm485.kind ? vm485.applyParsedFlow() : vm485.applyParsedScene());
              param497.next = 50;
              break;
            case 47:
              param497.prev = 47;
              param497.t0 = param497.catch(13);
              vm485.errorMsg = "调用生成服务失败：" + (param497.t0 && param497.t0.message ? param497.t0.message : param497.t0);
            case 50:
              return param497.prev = 50, vm485.loading = false, param497.finish(50);
            case 53:
            case "end":
              return param497.stop();
          }
        }, fn487, null, [[13, 47, 50, 53]]);
      }))();
    },
    parseJsonResult: function (param499) {
      var local500 = String(param499 || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
      try {
        return JSON.parse(local500);
      } catch (local507) {
        var local501 = local500.indexOf("{"),
          local502 = local500.lastIndexOf("}");
        if (local501 >= 0 && local502 > local501) return JSON.parse(local500.slice(local501, local502 + 1));
        throw local507;
      }
    },
    applyParsedFlow: function () {
      var local509;
      try {
        local509 = this.parseJsonResult(this.rawResult);
      } catch (local513) {
        return this.parsedFlow = null, this.flowWarnings = [], void (this.errorMsg = "AI 返回的流程不是有效 JSON：" + (local513 && local513.message ? local513.message : local513));
      }
      var local510 = this.validateFlowDsl(local509);
      this.parsedFlow = local510.flow;
      this.flowWarnings = local510.warnings;
      this.errorMsg = local510.error || "";
      local510.error && (this.parsedFlow = null);
    },
    validateFlowDsl: function (param515) {
      var vm516 = this,
        list517 = [],
        local518 = param515 && "object" === module_47.a(param515) ? JSON.parse(JSON.stringify(param515)) : null;
      if (!local518 || !local518.ruleChain || !local518.metadata) return {
        flow: null,
        error: "流程必须包含 ruleChain 和 metadata",
        warnings: list517
      };
      var local519 = local518.metadata;
      Array.isArray(local519.nodes) || (local519.nodes = []);
      Array.isArray(local519.endpoints) || (local519.endpoints = []);
      Array.isArray(local519.connections) || (local519.connections = []);
      var local520 = local519.nodes.concat(local519.endpoints);
      if (!local520.length) return {
        flow: null,
        error: "流程至少需要一个处理节点或入口端点",
        warnings: list517
      };
      var list521 = ["ism/deviceInput", "ism/realtimeAlarm", "ism/historyData", "ism/historyAlarm", "ism/deviceStatusInput", "ism/staleDetector"];
      if (!local520.some(function (param541) {
        return param541 && ("ec" === param541.componentKind || list521.indexOf(param541.type) >= 0 || String(param541.type || "").indexOf("endpoint/") === 0);
      })) return {
        flow: null,
        error: "流程缺少入口节点，请描述设备数据、告警、状态、定时或外部请求触发方式",
        warnings: list517
      };
      for (var local522, instance523 = new Set(), handler524 = function () {
          var local543 = local520[local525];
          if (!local543 || !String(local543.id || "").trim()) return {
            v: {
              flow: null,
              error: "流程存在缺少 id 的节点",
              warnings: list517
            }
          };
          if (instance523.has(local543.id)) return {
            v: {
              flow: null,
              error: "流程存在重复节点 id：" + local543.id,
              warnings: list517
            }
          };
          if (instance523.add(local543.id), !String(local543.type || "").trim()) return {
            v: {
              flow: null,
              error: "节点 " + local543.id + " 缺少 type",
              warnings: list517
            }
          };
          local543.name = local543.name || local543.id;
          local543.debugMode = false !== local543.debugMode;
          local543.additionalInfo = Object.assign({}, local543.additionalInfo || {});
          null != local543.x && null == local543.additionalInfo.layoutX && (local543.additionalInfo.layoutX = Number(local543.x) || 100);
          null != local543.y && null == local543.additionalInfo.layoutY && (local543.additionalInfo.layoutY = Number(local543.y) || 140);
          null == local543.additionalInfo.layoutX && (local543.additionalInfo.layoutX = 100 + local525 % 6 * 220);
          null == local543.additionalInfo.layoutY && (local543.additionalInfo.layoutY = 140 + 120 * Math.floor(local525 / 6));
          var local544 = local543.configuration || {};
          ["deviceUuid", "dataUuid", "dataUuids"].some(function (param547) {
            return vm516.isFlowPlaceholder(local544[param547]);
          }) && list517.push(local543.name + " 含待替换设备或点位 UUID");
        }, local525 = 0; local525 < local520.length; local525 += 1) if (local522 = handler524()) return local522.v;
      for (var local526 = 0; local526 < local519.connections.length; local526 += 1) {
        var local527 = local519.connections[local526];
        if (!local527 || !instance523.has(local527.fromId) || !instance523.has(local527.toId)) return {
          flow: null,
          error: "连线引用了不存在的节点：" + (local527 && local527.fromId) + " → " + (local527 && local527.toId),
          warnings: list517
        };
        local527.type = local527.type || "Success";
      }
      return local519.endpoints.forEach(function (param549) {
        (param549.routers || []).forEach(function (param551) {
          var local552 = param551 && param551.to && (param551.to.path || param551.to.to);
          if (local552 && String(local552).indexOf(":") >= 0) {
            var local553 = String(local552).split(":").pop();
            local553 && !instance523.has(local553) && list517.push((param549.name || param549.id) + " 的路由目标不存在：" + local553);
          }
        });
      }), local518.ruleChain = {
        id: String(local518.ruleChain.id || "ai-flow-" + Date.now()),
        name: String(local518.ruleChain.name || this.prompt.slice(0, 30) || "AI 流程"),
        root: false !== local518.ruleChain.root
      }, {
        flow: local518,
        error: "",
        warnings: list517
      };
    },
    isFlowPlaceholder: function (param557) {
      var vm558 = this;
      return Array.isArray(param557) ? param557.some(function (param561) {
        return vm558.isFlowPlaceholder(param561);
      }) : "string" == typeof param557 && (!param557.trim() || /<[^>]+>|待替换|请替换|uuid/i.test(param557));
    },
    applyFlow: function () {
      var vm563 = this;
      return module_49.a(module_48.a().mark(function fn565() {
        var local566, local567, local568, local569, local570, local571, local572;
        return module_48.a().wrap(function (param581) {
          for (;;) switch (param581.prev = param581.next) {
            case 0:
              if (vm563.parsedFlow) {
                param581.next = 3;
                break;
              }
              return vm563.$message.error("没有可保存的有效流程"), param581.abrupt("return");
            case 3:
              return vm563.applyingFlow = true, param581.prev = 4, local566 = vm563.parsedFlow.metadata || {}, local567 = (local566.nodes || []).length + (local566.endpoints || []).length, param581.next = 9, module_51.g({
                FlowUuid: "",
                Name: vm563.parsedFlow.ruleChain.name || vm563.prompt.slice(0, 30) || "AI 流程",
                Description: "AI 生成流程：" + local567 + " 个节点，" + (local566.connections || []).length + " 条连线",
                Status: 0,
                Version: 0,
                DraftJSON: JSON.stringify(vm563.parsedFlow)
              });
            case 9:
              if (local568 = param581.sent, local569 = local568 && local568.data ? local568.data : local568, local570 = local569 && local569.data ? local569.data : local569, (local571 = local570 && (local570.FlowUuid || local570.flowUuid || local570.uuid)) && (!local569 || void 0 === local569.code || local569.code === 0)) {
                param581.next = 15;
                break;
              }
              throw new Error(local569 && (local569.msg || local569.message) || "保存流程草稿失败");
            case 15:
              vm563.$message.success("流程草稿已保存，正在打开设计器");
              vm563.$router.push("/FlowDesigner/" + local571);
              param581.next = 23;
              break;
            case 19:
              param581.prev = 19;
              param581.t0 = param581.catch(4);
              local572 = param581.t0 && param581.t0.response && param581.t0.response.data;
              vm563.$message.error(local572 && (local572.msg || local572.message) || param581.t0.message || "保存流程草稿失败");
            case 23:
              return param581.prev = 23, vm563.applyingFlow = false, param581.finish(23);
            case 26:
            case "end":
              return param581.stop();
          }
        }, fn565, null, [[4, 19, 23, 26]]);
      }))();
    },
    parseScene: function (param583) {
      try {
        return module_66.c(param583);
      } catch (local585) {
        return null;
      }
    },
    validate2DScene: function (param587) {
      var local588 = param587 && param587.layer ? param587.layer : {},
        local589 = Number(local588.width) || 1920,
        local590 = Number(local588.height) || 1080,
        local591 = param587 && param587.components && Array.isArray(param587.components.cells) ? param587.components.cells : [];
      if (!Number.isFinite(local589) || !Number.isFinite(local590) || local589 <= 0 || local590 <= 0) return "AI 返回的画布尺寸无效";
      for (var local592 = 0; local592 < local591.length; local592 += 1) {
        var local593 = local591[local592] || {},
          local594 = Number(local593.x),
          local595 = Number(local593.y),
          local596 = Number(local593.width),
          local597 = Number(local593.height);
        if (!local593.shape || ![local594, local595, local596, local597].every(Number.isFinite) || local596 <= 0 || local597 <= 0) return "第 " + (local592 + 1) + " 个组件的 shape、坐标或尺寸无效";
        if (local594 < 0 || local595 < 0 || local594 + local596 > local589 || local595 + local597 > local590) return "第 " + (local592 + 1) + " 个组件超出画布边界";
      }
      return "";
    },
    applyParsedScene: function () {
      if ("2d" === this.kind) {
        var local609;
        try {
          local609 = module_66.c(this.rawResult);
        } catch (local623) {
          return this.parsedScene = null, this.clampedCount = 0, this.droppedCount = 0, void (this.errorMsg = local623 && local623.message ? local623.message : String(local623));
        }
        if (!local609 || !local609.components || !Array.isArray(local609.components.cells)) return this.parsedScene = null, void (this.errorMsg = "AI 返回的内容不是有效的 2D 场景 JSON（缺少 components.cells），无法导出。原始内容见下方。");
        var local610 = local609.layer || {},
          record611 = {
            width: Number(local610.width) || 1920,
            height: Number(local610.height) || 1080
          },
          local612 = module_66.a(local609, record611),
          local613 = local612.clamped,
          local614 = local612.dropped;
        this.clampedCount = local613.length;
        this.droppedCount = local614.length;
        var local615 = this.validate2DScene(local609);
        if (local615) return this.parsedScene = null, void (this.errorMsg = local615);
        this.parsedScene = module_65.b({
          layer: local610,
          components: local609.components
        });
        this.errorMsg = "";
      } else this.parsedScene = null;
    },
    apply2D: function () {
      var vm625 = this;
      return module_49.a(module_48.a().mark(function fn627() {
        return module_48.a().wrap(function (param629) {
          for (;;) switch (param629.prev = param629.next) {
            case 0:
              if (vm625.parsedScene) {
                param629.next = 3;
                break;
              }
              return vm625.$message.error("生成结果不是有效的 2D 场景 JSON"), param629.abrupt("return");
            case 3:
              return param629.next = 5, vm625.createAndOpen2D(vm625.parsedScene);
            case 5:
            case "end":
              return param629.stop();
          }
        }, fn627);
      }))();
    },
    createAndOpen2D: function (param631) {
      var vm632 = this;
      return module_49.a(module_48.a().mark(function fn635() {
        var local636, local637, local638, local639;
        return module_48.a().wrap(function (param645) {
          for (;;) switch (param645.prev = param645.next) {
            case 0:
              return param645.prev = 0, param645.next = 3, module_52.m({
                name: vm632.prompt.slice(0, 30),
                DisplayType: 1
              });
            case 3:
              if (local636 = param645.sent, local637 = local636 && local636.data ? local636.data : local636, local638 = local637.DisplayModelUid) {
                param645.next = 9;
                break;
              }
              return vm632.$message.error("创建组态失败：未返回模型ID（code=" + local637.code + "）"), param645.abrupt("return", false);
            case 9:
              return param645.next = 11, vm632.fetchDefaultPageId(local638);
            case 11:
              if (local639 = param645.sent) {
                param645.next = 14;
                break;
              }
              return param645.abrupt("return", false);
            case 14:
              return param645.next = 16, module_52.t({
                muid: local638,
                pageid: local639,
                saveData: {
                  layer: param631.layer || {
                    width: 1920,
                    height: 1080,
                    backColor: "#061321"
                  },
                  components: param631.components
                }
              });
            case 16:
              return vm632.$message.success("已生成，正在打开编辑器"), vm632.$router.push("/DisPlayEditor/" + local638), param645.abrupt("return", true);
            case 21:
              return param645.prev = 21, param645.t0 = param645.catch(0), vm632.$message.error("应用失败：" + (param645.t0 && param645.t0.message ? param645.t0.message : param645.t0)), param645.abrupt("return", false);
            case 25:
            case "end":
              return param645.stop();
          }
        }, fn635, null, [[0, 21]]);
      }))();
    },
    export2DJson: function () {
      if (this.canExport2D) {
        var record647 = {
            GraphView: this.parsedScene.components,
            GraphElements: {
              height: this.parsedScene.layer.height,
              width: this.parsedScene.layer.width,
              backColor: this.parsedScene.layer.backColor,
              backgroundImage: this.parsedScene.layer.backgroundImage || ""
            }
          },
          local648 = module_64.b(JSON.stringify(record647)),
          local649 = "data:text/csv;charset=utf-8,﻿" + encodeURIComponent(local648),
          local650 = document.createElement("a");
        local650.href = local649;
        local650.download = (this.prompt.slice(0, 30) || "ism-2d") + ".json";
        document.body.appendChild(local650);
        local650.click();
        document.body.removeChild(local650);
        this.$message.success("已导出加密 JSON 文件（SM4 加密，可被 2D 编辑器导入）");
      } else this.$message.error("暂无可导出的 2D 场景");
    },
    choiceImportFile: function () {
      this.$refs.importFileElem.dispatchEvent(new MouseEvent("click"));
    },
    import2DJson: function (param655) {
      var vm656 = this,
        local657 = param655.target.files && param655.target.files[0];
      if (local657) {
        var instance658 = new FileReader();
        instance658.onload = function (param663) {
          try {
            var local664 = module_64.a(param663.target.result),
              local665 = JSON.parse(local664),
              local666 = "GraphView" in local665 ? local665.GraphView : local665.components || local665,
              local667 = module_65.b({
                layer: local665.GraphElements || {},
                components: local666
              });
            vm656.kind = "2d";
            vm656.parsedScene = local667;
            vm656.rawResult = JSON.stringify(local667, null, 2);
            vm656.errorMsg = "";
            vm656.$message.success("已解密并载入 2D 场景，可导出或新建组态");
          } catch (local673) {
            vm656.$message.error("解密或解析失败：文件可能不是本系统导出的加密 JSON");
          }
        };
        instance658.readAsText(local657);
        param655.target.value = "";
      }
    },
    fetchDefaultPageId: function (param675) {
      var vm676 = this;
      return module_49.a(module_48.a().mark(function fn679() {
        var local680, local681, local682;
        return module_48.a().wrap(function (param687) {
          for (;;) switch (param687.prev = param687.next) {
            case 0:
              return param687.prev = 0, param687.next = 3, module_52.q({
                muid: param675
              });
            case 3:
              if (local680 = param687.sent, local681 = local680 && local680.data && Array.isArray(local680.data.layer) ? local680.data.layer : [], local682 = local681.length ? local681[0].PageId || local681[0].pageUuid || local681[0].pageid : "") {
                param687.next = 9;
                break;
              }
              return vm676.$message.error("读取页面失败：模型尚未初始化页面"), param687.abrupt("return", "");
            case 9:
              return param687.abrupt("return", local682);
            case 12:
              return param687.prev = 12, param687.t0 = param687.catch(0), vm676.$message.error("读取页面失败：" + (param687.t0 && param687.t0.message ? param687.t0.message : param687.t0)), param687.abrupt("return", "");
            case 16:
            case "end":
              return param687.stop();
          }
        }, fn679, null, [[0, 12]]);
      }))();
    },
    apply3D: function () {
      var vm689 = this;
      return module_49.a(module_48.a().mark(function fn691() {
        var local692, local693, local694, local695, local696, local697, local698;
        return module_48.a().wrap(function (param707) {
          for (;;) switch (param707.prev = param707.next) {
            case 0:
              if ((local692 = vm689.parseScene(vm689.rawResult)) && local692.scene) {
                param707.next = 4;
                break;
              }
              return vm689.$message.error("生成结果不是有效的 3D 场景 JSON"), param707.abrupt("return");
            case 4:
              if (!(local693 = vm689.validate3DScene(local692))) {
                param707.next = 8;
                break;
              }
              return vm689.$message.error(local693), param707.abrupt("return");
            case 8:
              if ((local694 = fn63(local692)) && local694.objects.length) {
                param707.next = 12;
                break;
              }
              return vm689.$message.error("未解析到任何 3D 对象"), param707.abrupt("return");
            case 12:
              return param707.prev = 12, param707.next = 15, module_52.m({
                name: vm689.prompt.slice(0, 30),
                DisplayType: 2
              });
            case 15:
              if (local695 = param707.sent, local696 = local695 && local695.data ? local695.data : local695, local697 = local696.DisplayModelUid) {
                param707.next = 21;
                break;
              }
              return vm689.$message.error("创建组态失败：未返回模型ID（code=" + local696.code + "）"), param707.abrupt("return");
            case 21:
              return param707.next = 23, vm689.fetchDefaultPageId(local697);
            case 23:
              if (local698 = param707.sent) {
                param707.next = 26;
                break;
              }
              return param707.abrupt("return");
            case 26:
              return param707.next = 28, module_52.t({
                muid: local697,
                pageid: local698,
                saveData: {
                  layer: {
                    backColor: local692.scene.background || "#0b1a2b"
                  },
                  components: local694
                }
              });
            case 28:
              vm689.$message.success("已生成，正在打开 3D 编辑器");
              vm689.$router.push("/DisPlay3DEditor/" + local697);
              param707.next = 35;
              break;
            case 32:
              param707.prev = 32;
              param707.t0 = param707.catch(12);
              vm689.$message.error("应用失败：" + (param707.t0 && param707.t0.message ? param707.t0.message : param707.t0));
            case 35:
            case "end":
              return param707.stop();
          }
        }, fn691, null, [[12, 32]]);
      }))();
    },
    validate3DScene: function (param709) {
      var local710 = param709 && param709.scene;
      if (!local710 || !Array.isArray(local710.objects) || local710.objects.length === 0) return "3D 场景缺少 objects";
      if (local710.objects.length > 60) return "3D 场景对象数量不能超过 60 个";
      if (void 0 !== local710.background && !/^#[0-9a-fA-F]{6}$/.test(String(local710.background))) return "3D 场景 background 必须是六位十六进制颜色";
      for (var list711 = ["box", "cylinder", "sphere", "cone", "torus", "plane", "import"], instance712 = new Set(), local713 = 0; local713 < local710.objects.length; local713 += 1) {
        var local714 = local710.objects[local713] || {};
        if (!local714.id || instance712.has(local714.id)) return "3D 场景存在重复或缺失的对象 id";
        if (instance712.add(local714.id), !list711.includes(String(local714.type || "").toLowerCase())) return "第 " + (local713 + 1) + " 个 3D 对象 type 无效";
        if (!Array.isArray(local714.position) || local714.position.length !== 3 || !local714.position.every(Number.isFinite)) return "第 " + (local713 + 1) + " 个 3D 对象 position 无效";
        if (!Array.isArray(local714.rotation) || local714.rotation.length !== 3 || !local714.rotation.every(Number.isFinite)) return "第 " + (local713 + 1) + " 个 3D 对象 rotation 无效";
        if (!Array.isArray(local714.scale) || local714.scale.length !== 3 || !local714.scale.every(function (param721) {
          return Number.isFinite(param721) && param721 > 0;
        })) return "第 " + (local713 + 1) + " 个 3D 对象 scale 无效";
        if (!/^#[0-9a-fA-F]{6}$/.test(String(local714.color || ""))) return "第 " + (local713 + 1) + " 个 3D 对象 color 无效";
        if ("import" === String(local714.type).toLowerCase() && !String(local714.assetUrl || "").trim()) return "import 类型 3D 对象必须提供 assetUrl";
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
      var vm723 = this;
      return module_49.a(module_48.a().mark(function fn725() {
        return module_48.a().wrap(function (param727) {
          for (;;) switch (param727.prev = param727.next) {
            case 0:
              if (vm723.rawResult.trim()) {
                param727.next = 3;
                break;
              }
              return vm723.$message.error("没有可保存的脚本内容"), param727.abrupt("return");
            case 3:
              return param727.prev = 3, param727.next = 6, module_53.a({
                ScriptName: vm723.prompt.slice(0, 30),
                ScriptContent: vm723.rawResult,
                ScriptType: 0
              });
            case 6:
              vm723.$message.success("脚本已保存到脚本库");
              param727.next = 12;
              break;
            case 9:
              param727.prev = 9;
              param727.t0 = param727.catch(3);
              vm723.$message.error("保存失败：" + (param727.t0 && param727.t0.message ? param727.t0.message : param727.t0));
            case 12:
            case "end":
              return param727.stop();
          }
        }, fn725, null, [[3, 9]]);
      }))();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-21f27fea.css"></style>
