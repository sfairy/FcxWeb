<template>
<div class="ai-config-page">
  <a-card title="AI 服务配置">
    <a-alert class="page-alert" type="info" show-icon="" message="配置大模型服务后，「智创中心」才能生成 2D/3D 画面与脚本。API Key 保存后不会明文回显，只显示后 4 位。">
    </a-alert>
    <a-spin :spinning="loading">
      <a-form class="ai-config-form" :label-col="{span:5}" :wrapper-col="{span:19}">
        <a-divider class="section-divider" orientation="left">
          基础配置</a-divider>
          <a-row class="basic-config-row" :gutter="16">
            <a-col :xs="24" :sm="24" :md="12" :lg="8" :xl="7">
              <a-form-item label="启用 AI 服务" :label-col="{span:9}" :wrapper-col="{span:15}">
                <a-switch checked-children="开" un-checked-children="关" v-model="form.enabled">
                </a-switch>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
              <a-form-item label="超时（秒）" :label-col="{span:9}" :wrapper-col="{span:15}">
                <a-input-number class="timeout-input" :min="10" :max="600" v-model="form.timeoutSeconds">
                </a-input-number>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :sm="24" :md="24" :lg="8" :xl="9">
              <a-form-item label="提示词预算" :label-col="{span:8}" :wrapper-col="{span:16}">
                <a-input-number class="timeout-input" :min="0" :max="200000" :step="1000" v-model="form.helpPromptBudget">
                </a-input-number>
              </a-form-item>
            </a-col>
          </a-row>
          <div class="field-hints">
            <span>
              超时 10 ~ 600 秒，超出范围保持原值。</span>
              <span>
                提示词预算：0 = 不限制；8K 模型 4000 ~ 5000，16K 模型 8000 ~ 10000。</span>
                <span>
                  预算保存后立即生效；修改提示词文件需重启服务。</span>
                </div>
                <div class="ai-budget-note">
                  配置预算后，帮助提示词按预算分片注入：数据查询与操作指令协议、回答规范、平台概述始终保留，功能章节按提问命中；历史对话、本次提问与数据回注额度按比例同步缩放。填 0 或留空表示使用全量提示词。
                </div>
                <a-form-item label="接口地址 BaseURL">
                  <a-input placeholder="https://ark.cn-beijing.volces.com/api/v3/responses" v-model="form.baseUrl">
                  </a-input>
                </a-form-item>
                <a-form-item label="API Key">
                  <a-input type="password" placeholder="填写后保存；留空或保持掩码表示不修改" v-model="form.apiKey">
                  </a-input>
                  <template v-if="apiKeyConfigured">
                    <div class="hint">
                      已配置，当前显示为掩码：{{ form.apiKey }}</div>
                    </template>
                    <template v-else>
                      <div class="hint warn">
                        尚未配置 API Key</div>
                      </template>
                    </a-form-item>
                    <a-form-item label="模型 Model">
                      <div class="model-selector">
                        <a-select show-search="" option-filter-prop="children" :placeholder="modelOptions.length?'请选择模型':'请先获取模型列表'" :not-found-content="modelLoading?'正在获取模型列表…':'没有匹配的模型'" v-model="form.model">
                          <template v-for="item in modelOptions">
                            <a-select-option :value="item.id" :key="item.id">
                              {{ item.label||item.name||item.id }}</a-select-option>
                            </template>
                          </a-select>
                          <a-button :loading="modelLoading" :disabled="!form.baseUrl||!form.apiKey" @click="fetchModels">
                            获取模型列表</a-button>
                          </div>
                          <div class="hint">
                            默认提供智谱免费模型；也可通过服务商 API 获取完整模型列表，地址或 API Key 修改后请重新获取。</div>
                            <template v-if="modelError">
                              <a-alert style="margin-top: 6px" type="error" :message="modelError" show-icon="">
                              </a-alert>
                            </template>
                          </a-form-item>
                          <a-divider class="section-divider" orientation="left">
                            MCP 上下文（可选）</a-divider>
                            <a-form-item label="启用 MCP">
                              <a-switch checked-children="开" un-checked-children="关" v-model="form.mcpEnabled">
                              </a-switch>
                            </a-form-item>
                            <a-form-item label="MCP 工具名">
                              <a-input v-model="form.mcpToolName">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="MCP 地址">
                              <a-input placeholder="https://your-mcp-server" v-model="form.mcpUrl">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="MCP API Key">
                              <a-input type="password" placeholder="留空或保持掩码表示不修改" v-model="form.mcpApiKey">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="MCP 工具参数">
                              <a-textarea :rows="3" placeholder="必须是合法 JSON，例如 {&quot;key&quot;:&quot;value&quot;}" v-model="form.mcpToolArgs">
                              </a-textarea>
                            </a-form-item>
                            <a-form-item class="actions" :wrapper-col="{span:19,offset:5}">
                              <a-button type="primary" :loading="saving" @click="save">
                                保存配置</a-button>
                                <a-button style="margin-left: 8px" @click="load">
                                  重新加载</a-button>
                                </a-form-item>
                              </a-form>
                            </a-spin>
                            <template v-if="errorMsg">
                              <a-alert style="margin-top: 12px" type="error" :message="errorMsg" show-icon="">
                              </a-alert>
                            </template>
                          </a-card>
                        </div>
</template>

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as aiApi from "@/api/services/AiApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
var enabledRecord = {
  enabled: true,
  apiKey: "",
  baseUrl: "",
  model: "",
  mcpEnabled: false,
  mcpUrl: "",
  mcpApiKey: "",
  mcpToolName: "",
  mcpToolArgs: "{}",
  timeoutSeconds: 120,
  helpPromptBudget: 0
};
export default {
  name: "AIConfig",
  data: function () {
    return {
      loading: false,
      saving: false,
      errorMsg: "",
      apiKeyConfigured: false,
      modelLoading: false,
      modelError: "",
      modelOptions: [],
      form: Object.assign({}, enabledRecord)
    };
  },
  watch: {
    "form.baseUrl": "resetModelOptions",
    "form.apiKey": "resetModelOptions"
  },
  mounted: function () {
    this.load();
  },
  methods: {
    load: function () {
      var componentInstance = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, currentValue, currentValueSecondary;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, componentInstance.errorMsg = "", prevValue.prev = 2, prevValue.next = 5, aiApi.getAiConfig({});
            case 5:
              if (localValue = prevValue.sent, !(currentValue = localValue && localValue.data ? localValue.data : localValue).code || currentValue.code === 0) {
                prevValue.next = 10;
                break;
              }
              return componentInstance.errorMsg = currentValue.msg || "读取配置失败", prevValue.abrupt("return");
            case 10:
              currentValueSecondary = currentValue.result || {};
              componentInstance.form.enabled = false !== currentValueSecondary.enabled;
              componentInstance.form.apiKey = currentValueSecondary.apiKey || "";
              componentInstance.form.baseUrl = currentValueSecondary.baseUrl || "";
              componentInstance.form.model = currentValueSecondary.model || "";
              componentInstance.form.mcpEnabled = true === currentValueSecondary.mcpEnabled;
              componentInstance.form.mcpUrl = currentValueSecondary.mcpUrl || "";
              componentInstance.form.mcpApiKey = currentValueSecondary.mcpApiKey || "";
              componentInstance.form.mcpToolName = currentValueSecondary.mcpToolName || "";
              componentInstance.form.mcpToolArgs = currentValueSecondary.mcpToolArgs || "{}";
              componentInstance.form.timeoutSeconds = currentValueSecondary.timeoutSeconds || 120;
              componentInstance.form.helpPromptBudget = currentValueSecondary.helpPromptBudget || 0;
              componentInstance.apiKeyConfigured = true === currentValueSecondary.apiKeyConfigured;
              componentInstance.modelOptions = componentInstance.builtinModelOptions(currentValueSecondary.model);
              prevValue.next = 29;
              break;
            case 26:
              prevValue.prev = 26;
              prevValue.t0 = prevValue.catch(2);
              componentInstance.errorMsg = "读取配置失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0);
            case 29:
              return prevValue.prev = 29, componentInstance.loading = false, prevValue.finish(29);
            case 32:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[2, 26, 29, 32]]);
      }))();
    },
    save: function () {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueTertiary, currentValueQuaternary, currentValueQuinary, currentValueSenary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (componentInstanceSecondary.form.model) {
                iteratorState.next = 3;
                break;
              }
              return componentInstanceSecondary.errorMsg = "请先获取模型列表并选择模型", iteratorState.abrupt("return");
            case 3:
              if ((currentValueTertiary = Number(componentInstanceSecondary.form.helpPromptBudget) || 0) === 0 || !(currentValueTertiary < 2000 || currentValueTertiary > 200000)) {
                iteratorState.next = 7;
                break;
              }
              return componentInstanceSecondary.errorMsg = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", iteratorState.abrupt("return");
            case 7:
              return componentInstanceSecondary.saving = true, componentInstanceSecondary.errorMsg = "", iteratorState.prev = 9, iteratorState.next = 12, aiApi.saveAiConfig({
                enabled: componentInstanceSecondary.form.enabled,
                apiKey: componentInstanceSecondary.form.apiKey,
                baseUrl: componentInstanceSecondary.form.baseUrl,
                model: componentInstanceSecondary.form.model,
                mcpEnabled: componentInstanceSecondary.form.mcpEnabled,
                mcpUrl: componentInstanceSecondary.form.mcpUrl,
                mcpApiKey: componentInstanceSecondary.form.mcpApiKey,
                mcpToolName: componentInstanceSecondary.form.mcpToolName,
                mcpToolArgs: componentInstanceSecondary.form.mcpToolArgs,
                timeoutSeconds: componentInstanceSecondary.form.timeoutSeconds,
                helpPromptBudget: currentValueTertiary
              });
            case 12:
              if (currentValueQuaternary = iteratorState.sent, !(currentValueQuinary = currentValueQuaternary && currentValueQuaternary.data ? currentValueQuaternary.data : currentValueQuaternary).code || currentValueQuinary.code === 0) {
                iteratorState.next = 18;
                break;
              }
              componentInstanceSecondary.errorMsg = currentValueQuinary.msg || "保存失败";
              iteratorState.next = 23;
              break;
            case 18:
              return componentInstanceSecondary.$message.success("AI 配置已保存"), currentValueSenary = componentInstanceSecondary.modelOptions.slice(), iteratorState.next = 22, componentInstanceSecondary.load();
            case 22:
              componentInstanceSecondary.modelOptions = currentValueSenary;
            case 23:
              iteratorState.next = 28;
              break;
            case 25:
              iteratorState.prev = 25;
              iteratorState.t0 = iteratorState.catch(9);
              componentInstanceSecondary.errorMsg = "保存失败：" + (iteratorState.t0 && iteratorState.t0.message ? iteratorState.t0.message : iteratorState.t0);
            case 28:
              return iteratorState.prev = 28, componentInstanceSecondary.saving = false, iteratorState.finish(28);
            case 31:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary, null, [[9, 25, 28, 31]]);
      }))();
    },
    fetchModels: function () {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueTertiary() {
        var currentValueSeptenary, currentValueOctonary, currentValueNonary, currentValueDenary, currentValueAuxiliary, currentValueAlternate;
        return regeneratorRuntime.a().wrap(function (iteratorStateSecondary) {
          for (;;) switch (iteratorStateSecondary.prev = iteratorStateSecondary.next) {
            case 0:
              return componentInstanceTertiary.modelLoading = true, componentInstanceTertiary.modelError = "", currentValueSeptenary = componentInstanceTertiary.form.baseUrl, currentValueOctonary = componentInstanceTertiary.form.apiKey, iteratorStateSecondary.prev = 4, iteratorStateSecondary.next = 7, aiApi.getAiModels({
                baseUrl: currentValueSeptenary,
                apiKey: currentValueOctonary,
                timeoutSeconds: componentInstanceTertiary.form.timeoutSeconds
              });
            case 7:
              if (currentValueNonary = iteratorStateSecondary.sent, currentValueSeptenary === componentInstanceTertiary.form.baseUrl && currentValueOctonary === componentInstanceTertiary.form.apiKey) {
                iteratorStateSecondary.next = 10;
                break;
              }
              throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
            case 10:
              if (!(currentValueDenary = currentValueNonary && currentValueNonary.data ? currentValueNonary.data : currentValueNonary).code || currentValueDenary.code === 0) {
                iteratorStateSecondary.next = 13;
                break;
              }
              throw new Error(currentValueDenary.msg || "获取模型列表失败");
            case 13:
              if ((currentValueAuxiliary = Array.isArray(currentValueDenary.result) ? currentValueDenary.result : []).length) {
                iteratorStateSecondary.next = 16;
                break;
              }
              throw new Error("服务商没有返回可用模型");
            case 16:
              currentValueAlternate = currentValueAuxiliary.filter(function (entryItem) {
                return entryItem && entryItem.id;
              }).map(function (entryItemSecondary) {
                var selectedValue = entryItemSecondary.name || entryItemSecondary.id;
                return {
                  id: entryItemSecondary.id,
                  name: selectedValue,
                  label: selectedValue === entryItemSecondary.id ? entryItemSecondary.id : selectedValue + " (" + entryItemSecondary.id + ")"
                };
              });
              componentInstanceTertiary.form.model && !currentValueAlternate.some(function (entryItemTertiary) {
                return entryItemTertiary.id === componentInstanceTertiary.form.model;
              }) && (componentInstanceTertiary.form.model = "", componentInstanceTertiary.modelError = "当前配置的模型不在服务商清单中，请重新选择");
              componentInstanceTertiary.modelOptions = currentValueAlternate;
              componentInstanceTertiary.$message.success("已获取 " + currentValueAlternate.length + " 个模型");
              iteratorStateSecondary.next = 25;
              break;
            case 22:
              iteratorStateSecondary.prev = 22;
              iteratorStateSecondary.t0 = iteratorStateSecondary.catch(4);
              componentInstanceTertiary.modelError = iteratorStateSecondary.t0 && iteratorStateSecondary.t0.message ? iteratorStateSecondary.t0.message : String(iteratorStateSecondary.t0);
            case 25:
              return iteratorStateSecondary.prev = 25, componentInstanceTertiary.modelLoading = false, iteratorStateSecondary.finish(25);
            case 28:
            case "end":
              return iteratorStateSecondary.stop();
          }
        }, resolveValueTertiary, null, [[4, 22, 25, 28]]);
      }))();
    },
    resetModelOptions: function () {
      this.saving || (this.modelOptions = this.builtinModelOptions(this.form.model), this.modelError = "");
    },
    builtinModelOptions: function (fieldValue) {
      var itemList = [];
      return fieldValue && !itemList.some(function (entryItemQuaternary) {
        return entryItemQuaternary.id === fieldValue;
      }) && itemList.unshift({
        id: fieldValue,
        name: fieldValue,
        label: fieldValue + "（当前配置）"
      }), itemList;
    }
  }
};</script>
<style>
.ai-config-page[data-v-be04cdec]{padding:16px;height:100%;overflow:auto}.ai-config-form[data-v-be04cdec] .ant-form-item{margin-bottom:10px}.ai-config-form[data-v-be04cdec] .ant-divider{margin:10px 0 14px}.page-alert[data-v-be04cdec]{margin-bottom:10px}.hint[data-v-be04cdec]{margin-top:2px;font-size:12px;color:#8c8c8c}.hint.warn[data-v-be04cdec]{color:#cf1322}.timeout-input[data-v-be04cdec]{width:110px}.basic-config-row[data-v-be04cdec] .ant-form-item{margin-bottom:6px}.field-hints[data-v-be04cdec]{display:-webkit-box;display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;gap:2px 20px;margin:0 0 10px;font-size:12px;line-height:1.6;color:#8c8c8c}.ai-budget-note[data-v-be04cdec]{margin:0 0 14px;padding:8px 12px;background:#f6f8fa;border:1px solid #e3e8ee;border-radius:4px;font-size:12px;line-height:1.65;color:#5f6b7a;white-space:normal;word-break:break-word}@media (max-width:991px){.field-hints[data-v-be04cdec]{-webkit-box-orient:vertical;-webkit-box-direction:normal;-ms-flex-direction:column;flex-direction:column;gap:2px}}.model-selector[data-v-be04cdec]{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:8px}.model-selector .ant-select[data-v-be04cdec]{-webkit-box-flex:1;-ms-flex:1;flex:1;min-width:0}@media (max-width:767px){.model-selector[data-v-be04cdec]{-ms-flex-wrap:wrap;flex-wrap:wrap}.model-selector .ant-select[data-v-be04cdec]{-webkit-box-flex:1;-ms-flex:1 1 100%;flex:1 1 100%}}
</style>

