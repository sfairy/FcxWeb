<template>

<div class="ai-config-page view-ai-config">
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
                              <a-alert class="u-margin-top-6px" type="error" :message="modelError" show-icon="">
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
                                <a-button class="u-margin-left-8px" @click="load">
                                  重新加载</a-button>
                                </a-form-item>
                              </a-form>
                            </a-spin>
                            <template v-if="errorMsg">
                              <a-alert class="u-margin-top-12px" type="error" :message="errorMsg" show-icon="">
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
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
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
  var componentInstance = __state;
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, currentFieldValue: DynamicValue, currentFieldValueSecondary: DynamicValue;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return componentInstance.loading = true, componentInstance.errorMsg = "", prevValue.prev = 2, prevValue.next = 5, aiApi.getAiConfig({});
        case 5:
          if (localValue = prevValue.sent, !(currentFieldValue = localValue && localValue.data ? localValue.data : localValue).code || currentFieldValue.code === 0) {
            prevValue.next = 10;
            break;
          }
          return componentInstance.errorMsg = currentFieldValue.msg || "读取配置失败", prevValue.abrupt("return");
        case 10:
          currentFieldValueSecondary = currentFieldValue.result || {};
          componentInstance.form.enabled = false !== currentFieldValueSecondary.enabled;
          componentInstance.form.apiKey = currentFieldValueSecondary.apiKey || "";
          componentInstance.form.baseUrl = currentFieldValueSecondary.baseUrl || "";
          componentInstance.form.model = currentFieldValueSecondary.model || "";
          componentInstance.form.mcpEnabled = true === currentFieldValueSecondary.mcpEnabled;
          componentInstance.form.mcpUrl = currentFieldValueSecondary.mcpUrl || "";
          componentInstance.form.mcpApiKey = currentFieldValueSecondary.mcpApiKey || "";
          componentInstance.form.mcpToolName = currentFieldValueSecondary.mcpToolName || "";
          componentInstance.form.mcpToolArgs = currentFieldValueSecondary.mcpToolArgs || "{}";
          componentInstance.form.timeoutSeconds = currentFieldValueSecondary.timeoutSeconds || 120;
          componentInstance.form.helpPromptBudget = currentFieldValueSecondary.helpPromptBudget || 0;
          componentInstance.apiKeyConfigured = true === currentFieldValueSecondary.apiKeyConfigured;
          componentInstance.modelOptions = componentInstance.builtinModelOptions(currentFieldValueSecondary.model);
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
  var componentInstanceSecondary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueSecondary() {
    var currentFieldValueTertiary: DynamicValue, currentFieldValueQuaternary: DynamicValue, currentFieldValueQuinary: DynamicValue, currentFieldValueSenary: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (componentInstanceSecondary.form.model) {
            loopCursor.next = 3;
            break;
          }
          return componentInstanceSecondary.errorMsg = "请先获取模型列表并选择模型", loopCursor.abrupt("return");
        case 3:
          if ((currentFieldValueTertiary = Number(componentInstanceSecondary.form.helpPromptBudget) || 0) === 0 || !(currentFieldValueTertiary < 2000 || currentFieldValueTertiary > 200000)) {
            loopCursor.next = 7;
            break;
          }
          return componentInstanceSecondary.errorMsg = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", loopCursor.abrupt("return");
        case 7:
          return componentInstanceSecondary.saving = true, componentInstanceSecondary.errorMsg = "", loopCursor.prev = 9, loopCursor.next = 12, aiApi.saveAiConfig({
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
            helpPromptBudget: currentFieldValueTertiary
          });
        case 12:
          if (currentFieldValueQuaternary = loopCursor.sent, !(currentFieldValueQuinary = currentFieldValueQuaternary && currentFieldValueQuaternary.data ? currentFieldValueQuaternary.data : currentFieldValueQuaternary).code || currentFieldValueQuinary.code === 0) {
            loopCursor.next = 18;
            break;
          }
          componentInstanceSecondary.errorMsg = currentFieldValueQuinary.msg || "保存失败";
          loopCursor.next = 23;
          break;
        case 18:
          return __message.success("AI 配置已保存"), currentFieldValueSenary = componentInstanceSecondary.modelOptions.slice(), loopCursor.next = 22, componentInstanceSecondary.load();
        case 22:
          componentInstanceSecondary.modelOptions = currentFieldValueSenary;
        case 23:
          loopCursor.next = 28;
          break;
        case 25:
          loopCursor.prev = 25;
          loopCursor.t0 = loopCursor.catch(9);
          componentInstanceSecondary.errorMsg = "保存失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0);
        case 28:
          return loopCursor.prev = 28, componentInstanceSecondary.saving = false, loopCursor.finish(28);
        case 31:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValueSecondary, null, [[9, 25, 28, 31]]);
  }))();
}
function fetchModels() {
  var componentInstanceTertiary = __state;
  return runTask(getTaskRuntime().mark(function resolveValueTertiary() {
    var currentFieldValueSeptenary: DynamicValue, currentFieldValueOctonary: DynamicValue, currentFieldValueNonary: DynamicValue, currentFieldValueDenary: DynamicValue, currentFieldValueAuxiliary: DynamicValue, currentFieldValueAlternate: DynamicValue;
    return getTaskRuntime().wrap(function (loopCursorSecondary?: DynamicValue) {
      for (;;) switch (loopCursorSecondary.prev = loopCursorSecondary.next) {
        case 0:
          return componentInstanceTertiary.modelLoading = true, componentInstanceTertiary.modelError = "", currentFieldValueSeptenary = componentInstanceTertiary.form.baseUrl, currentFieldValueOctonary = componentInstanceTertiary.form.apiKey, loopCursorSecondary.prev = 4, loopCursorSecondary.next = 7, aiApi.getAiModels({
            baseUrl: currentFieldValueSeptenary,
            apiKey: currentFieldValueOctonary,
            timeoutSeconds: componentInstanceTertiary.form.timeoutSeconds
          });
        case 7:
          if (currentFieldValueNonary = loopCursorSecondary.sent, currentFieldValueSeptenary === componentInstanceTertiary.form.baseUrl && currentFieldValueOctonary === componentInstanceTertiary.form.apiKey) {
            loopCursorSecondary.next = 10;
            break;
          }
          throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
        case 10:
          if (!(currentFieldValueDenary = currentFieldValueNonary && currentFieldValueNonary.data ? currentFieldValueNonary.data : currentFieldValueNonary).code || currentFieldValueDenary.code === 0) {
            loopCursorSecondary.next = 13;
            break;
          }
          throw new Error(currentFieldValueDenary.msg || "获取模型列表失败");
        case 13:
          if ((currentFieldValueAuxiliary = Array.isArray(currentFieldValueDenary.result) ? currentFieldValueDenary.result : []).length) {
            loopCursorSecondary.next = 16;
            break;
          }
          throw new Error("服务商没有返回可用模型");
        case 16:
          currentFieldValueAlternate = currentFieldValueAuxiliary.filter(function (entryItem?: DynamicValue) {
            return entryItem && entryItem.id;
          }).map(function (entryItemSecondary?: DynamicValue) {
            var selectedValue = entryItemSecondary.name || entryItemSecondary.id;
            return {
              id: entryItemSecondary.id,
              name: selectedValue,
              label: selectedValue === entryItemSecondary.id ? entryItemSecondary.id : selectedValue + " (" + entryItemSecondary.id + ")"
            };
          });
          componentInstanceTertiary.form.model && !currentFieldValueAlternate.some(function (entryItemTertiary?: DynamicValue) {
            return entryItemTertiary.id === componentInstanceTertiary.form.model;
          }) && (componentInstanceTertiary.form.model = "", componentInstanceTertiary.modelError = "当前配置的模型不在服务商清单中，请重新选择");
          componentInstanceTertiary.modelOptions = currentFieldValueAlternate;
          __message.success("已获取 " + currentFieldValueAlternate.length + " 个模型");
          loopCursorSecondary.next = 25;
          break;
        case 22:
          loopCursorSecondary.prev = 22;
          loopCursorSecondary.t0 = loopCursorSecondary.catch(4);
          componentInstanceTertiary.modelError = loopCursorSecondary.t0 && loopCursorSecondary.t0.message ? loopCursorSecondary.t0.message : String(loopCursorSecondary.t0);
        case 25:
          return loopCursorSecondary.prev = 25, componentInstanceTertiary.modelLoading = false, loopCursorSecondary.finish(25);
        case 28:
        case "end":
          return loopCursorSecondary.stop();
      }
    }, resolveValueTertiary, null, [[4, 22, 25, 28]]);
  }))();
}
function resetModelOptions() {
  __state.saving || (__state.modelOptions = __state.builtinModelOptions(__state.form.model), __state.modelError = "");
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
const __state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return __refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return __eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => __createLegacyForm() }; }, 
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
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
loading.value = false;
saving.value = false;
errorMsg.value = "";
apiKeyConfigured.value = false;
modelLoading.value = false;
modelError.value = "";
modelOptions.value = [];
__watch(() => __getPath(__state, "form.baseUrl"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  return "resetModelOptions";
});
__watch(() => __getPath(__state, "form.apiKey"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  return "resetModelOptions";
});
__onMounted(function () {
  __state.load();
});
defineExpose(__state);</script>
<style src="@/styles/views/ai/AiConfig.css"></style>
