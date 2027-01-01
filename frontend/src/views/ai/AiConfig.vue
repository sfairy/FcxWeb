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
                <a-switch checked-children="开" un-checked-children="关" v-model:checked="form.enabled">
                </a-switch>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :sm="24" :md="12" :lg="8" :xl="8">
              <a-form-item label="超时（秒）" :label-col="{span:9}" :wrapper-col="{span:15}">
                <a-input-number class="timeout-input" :min="10" :max="600" v-model:value="form.timeoutSeconds">
                </a-input-number>
              </a-form-item>
            </a-col>
            <a-col :xs="24" :sm="24" :md="24" :lg="8" :xl="9">
              <a-form-item label="提示词预算" :label-col="{span:8}" :wrapper-col="{span:16}">
                <a-input-number class="timeout-input" :min="0" :max="200000" :step="1000" v-model:value="form.helpPromptBudget">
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
                  <a-input placeholder="https://ark.cn-beijing.volces.com/api/v3/responses" v-model:value="form.baseUrl">
                  </a-input>
                </a-form-item>
                <a-form-item label="API Key">
                  <a-input type="password" placeholder="填写后保存；留空或保持掩码表示不修改" v-model:value="form.apiKey">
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
                        <a-select show-search="" option-filter-prop="children" :placeholder="modelOptions.length?'请选择模型':'请先获取模型列表'" :not-found-content="modelLoading?'正在获取模型列表…':'没有匹配的模型'" v-model:value="form.model">
                          <template :key="item.id" v-for="item in modelOptions">
                            <a-select-option :value="item.id" >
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
                              <a-switch checked-children="开" un-checked-children="关" v-model:checked="form.mcpEnabled">
                              </a-switch>
                            </a-form-item>
                            <a-form-item label="MCP 工具名">
                              <a-input v-model:value="form.mcpToolName">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="MCP 地址">
                              <a-input placeholder="https://your-mcp-server" v-model:value="form.mcpUrl">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="MCP API Key">
                              <a-input type="password" placeholder="留空或保持掩码表示不修改" v-model:value="form.mcpApiKey">
                              </a-input>
                            </a-form-item>
                            <a-form-item label="MCP 工具参数">
                              <a-textarea :rows="3" placeholder="必须是合法 JSON，例如 {&quot;key&quot;:&quot;value&quot;}" v-model:value="form.mcpToolArgs">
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { getAsyncRuntime } from "@/utils/common/async-state";
import { runAsync } from "@/utils/common/async-runner";
import * as aiApi from "@/api/services/AiApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "AIConfig" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var enabledRecord: Record<string, DynamicValue> = {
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const loading = __ref(undefined);
const saving = __ref(undefined);
const errorMsg = __ref(undefined);
const apiKeyConfigured = __ref(undefined);
const modelLoading = __ref(undefined);
const modelError = __ref(undefined);
const modelOptions = __ref(undefined);
function load() {
  var componentInstance = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentValue: DynamicValue, currentValueSecondary: DynamicValue;
    return getAsyncRuntime().wrap(function (prevValue?: DynamicValue) {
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
}
function save() {
  var componentInstanceSecondary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueSecondary() {
    var currentValueTertiary: DynamicValue, currentValueQuaternary: DynamicValue, currentValueQuinary: DynamicValue, currentValueSenary: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorState?: DynamicValue) {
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
          return __message.success("AI 配置已保存"), currentValueSenary = componentInstanceSecondary.modelOptions.slice(), iteratorState.next = 22, componentInstanceSecondary.load();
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
}
function fetchModels() {
  var componentInstanceTertiary = sfcVm;
  return runAsync(getAsyncRuntime().mark(function resolveValueTertiary() {
    var currentValueSeptenary: DynamicValue, currentValueOctonary: DynamicValue, currentValueNonary: DynamicValue, currentValueDenary: DynamicValue, currentValueAuxiliary: DynamicValue, currentValueAlternate: DynamicValue;
    return getAsyncRuntime().wrap(function (iteratorStateSecondary?: DynamicValue) {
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
          currentValueAlternate = currentValueAuxiliary.filter(function (entryItem?: DynamicValue) {
            return entryItem && entryItem.id;
          }).map(function (entryItemSecondary?: DynamicValue) {
            var selectedValue = entryItemSecondary.name || entryItemSecondary.id;
            return {
              id: entryItemSecondary.id,
              name: selectedValue,
              label: selectedValue === entryItemSecondary.id ? entryItemSecondary.id : selectedValue + " (" + entryItemSecondary.id + ")"
            };
          });
          componentInstanceTertiary.form.model && !currentValueAlternate.some(function (entryItemTertiary?: DynamicValue) {
            return entryItemTertiary.id === componentInstanceTertiary.form.model;
          }) && (componentInstanceTertiary.form.model = "", componentInstanceTertiary.modelError = "当前配置的模型不在服务商清单中，请重新选择");
          componentInstanceTertiary.modelOptions = currentValueAlternate;
          __message.success("已获取 " + currentValueAlternate.length + " 个模型");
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
}
function resetModelOptions() {
  sfcVm.saving || (sfcVm.modelOptions = sfcVm.builtinModelOptions(sfcVm.form.model), sfcVm.modelError = "");
}
function builtinModelOptions(fieldValue) {
  var itemList: DynamicValue[] = [];
  return fieldValue && !itemList.some(function (entryItemQuaternary?: DynamicValue) {
    return entryItemQuaternary.id === fieldValue;
  }) && itemList.unshift({
    id: fieldValue,
    name: fieldValue,
    label: fieldValue + "（当前配置）"
  }), itemList;
}
const __state: Record<string, DynamicValue> = {
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get errorMsg() {return errorMsg.value;},
  set errorMsg(v: DynamicValue) {errorMsg.value = v;},
  get apiKeyConfigured() {return apiKeyConfigured.value;},
  set apiKeyConfigured(v: DynamicValue) {apiKeyConfigured.value = v;},
  get modelLoading() {return modelLoading.value;},
  set modelLoading(v: DynamicValue) {modelLoading.value = v;},
  get modelError() {return modelError.value;},
  set modelError(v: DynamicValue) {modelError.value = v;},
  get modelOptions() {return modelOptions.value;},
  set modelOptions(v: DynamicValue) {modelOptions.value = v;},
  get form() {return form;},
  load: load,
  save: save,
  fetchModels: fetchModels,
  resetModelOptions: resetModelOptions,
  builtinModelOptions: builtinModelOptions
};
const __refsList: Record<string, DynamicValue> = {};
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
loading.value = false;
saving.value = false;
errorMsg.value = "";
apiKeyConfigured.value = false;
modelLoading.value = false;
modelError.value = "";
modelOptions.value = [];
__watch(() => __getPath(sfcVm, "form.baseUrl"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  return "resetModelOptions";
});
__watch(() => __getPath(sfcVm, "form.apiKey"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  return "resetModelOptions";
});
__onMounted(function () {
  sfcVm.load();
});
defineExpose(sfcVm);</script>
<style src="@/styles/views/ai/AiConfig.css"></style>
