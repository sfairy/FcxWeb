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
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { getTaskRuntime } from "@/utils/common/task-runtime";
import { runTask } from "@/utils/common/task-runtime";
import * as aiApi from "@/api/services/AiApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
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
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const loading = ref(undefined);
const saving = ref(undefined);
const errorMsg = ref(undefined);
const apiKeyConfigured = ref(undefined);
const modelLoading = ref(undefined);
const modelError = ref(undefined);
const modelOptions = ref(undefined);
function load() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var localValue: DynamicValue, fieldValue, fieldValue2;
    return getTaskRuntime().wrap(function (prevValue?: DynamicValue) {
      for (;;) switch (prevValue.prev = prevValue.next) {
        case 0:
          return state.loading = true, state.errorMsg = "", prevValue.prev = 2, prevValue.next = 5, aiApi.getAiConfig({});
        case 5:
          if (localValue = prevValue.sent, !(fieldValue = localValue && localValue.data ? localValue.data : localValue).code || isSuccessCode(fieldValue.code)) {
            prevValue.next = 10;
            break;
          }
          return state.errorMsg = fieldValue.msg || "读取配置失败", prevValue.abrupt("return");
        case 10:
          fieldValue2 = fieldValue.result || {};
          state.form.enabled = false !== fieldValue2.enabled;
          state.form.apiKey = fieldValue2.apiKey || "";
          state.form.baseUrl = fieldValue2.baseUrl || "";
          state.form.model = fieldValue2.model || "";
          state.form.mcpEnabled = true === fieldValue2.mcpEnabled;
          state.form.mcpUrl = fieldValue2.mcpUrl || "";
          state.form.mcpApiKey = fieldValue2.mcpApiKey || "";
          state.form.mcpToolName = fieldValue2.mcpToolName || "";
          state.form.mcpToolArgs = fieldValue2.mcpToolArgs || "{}";
          state.form.timeoutSeconds = fieldValue2.timeoutSeconds || 120;
          state.form.helpPromptBudget = fieldValue2.helpPromptBudget || 0;
          state.apiKeyConfigured = true === fieldValue2.apiKeyConfigured;
          state.modelOptions = state.builtinModelOptions(fieldValue2.model);
          prevValue.next = 29;
          break;
        case 26:
          prevValue.prev = 26;
          prevValue.t0 = prevValue.catch(2);
          state.errorMsg = "读取配置失败：" + (prevValue.t0 && prevValue.t0.message ? prevValue.t0.message : prevValue.t0);
        case 29:
          return prevValue.prev = 29, state.loading = false, prevValue.finish(29);
        case 32:
        case "end":
          return prevValue.stop();
      }
    }, resolveValue, null, [[2, 26, 29, 32]]);
  }))();
}
function save() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4;
    return getTaskRuntime().wrap(function (loopCursor?: DynamicValue) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          if (state.form.model) {
            loopCursor.next = 3;
            break;
          }
          return state.errorMsg = "请先获取模型列表并选择模型", loopCursor.abrupt("return");
        case 3:
          if ((fieldValue = Number(state.form.helpPromptBudget) || 0) === 0 || !(fieldValue < 2000 || fieldValue > 200000)) {
            loopCursor.next = 7;
            break;
          }
          return state.errorMsg = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", loopCursor.abrupt("return");
        case 7:
          return state.saving = true, state.errorMsg = "", loopCursor.prev = 9, loopCursor.next = 12, aiApi.saveAiConfig({
            enabled: state.form.enabled,
            apiKey: state.form.apiKey,
            baseUrl: state.form.baseUrl,
            model: state.form.model,
            mcpEnabled: state.form.mcpEnabled,
            mcpUrl: state.form.mcpUrl,
            mcpApiKey: state.form.mcpApiKey,
            mcpToolName: state.form.mcpToolName,
            mcpToolArgs: state.form.mcpToolArgs,
            timeoutSeconds: state.form.timeoutSeconds,
            helpPromptBudget: fieldValue
          });
        case 12:
          if (fieldValue2 = loopCursor.sent, !(fieldValue3 = fieldValue2 && fieldValue2.data ? fieldValue2.data : fieldValue2).code || isSuccessCode(fieldValue3.code)) {
            loopCursor.next = 18;
            break;
          }
          state.errorMsg = fieldValue3.msg || "保存失败";
          loopCursor.next = 23;
          break;
        case 18:
          return message.success("AI 配置已保存"), fieldValue4 = state.modelOptions.slice(), loopCursor.next = 22, state.load();
        case 22:
          state.modelOptions = fieldValue4;
        case 23:
          loopCursor.next = 28;
          break;
        case 25:
          loopCursor.prev = 25;
          loopCursor.t0 = loopCursor.catch(9);
          state.errorMsg = "保存失败：" + (loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : loopCursor.t0);
        case 28:
          return loopCursor.prev = 28, state.saving = false, loopCursor.finish(28);
        case 31:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[9, 25, 28, 31]]);
  }))();
}
function fetchModels() {
  return runTask(getTaskRuntime().mark(function resolveValue() {
    var fieldValue, fieldValue2, fieldValue3, fieldValue4, fieldValue5, fieldValue6;
    return getTaskRuntime().wrap(function (loopCursor) {
      for (;;) switch (loopCursor.prev = loopCursor.next) {
        case 0:
          return state.modelLoading = true, state.modelError = "", fieldValue = state.form.baseUrl, fieldValue2 = state.form.apiKey, loopCursor.prev = 4, loopCursor.next = 7, aiApi.getAiModels({
            baseUrl: fieldValue,
            apiKey: fieldValue2,
            timeoutSeconds: state.form.timeoutSeconds
          });
        case 7:
          if (fieldValue3 = loopCursor.sent, fieldValue === state.form.baseUrl && fieldValue2 === state.form.apiKey) {
            loopCursor.next = 10;
            break;
          }
          throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
        case 10:
          if (!(fieldValue4 = fieldValue3 && fieldValue3.data ? fieldValue3.data : fieldValue3).code || isSuccessCode(fieldValue4.code)) {
            loopCursor.next = 13;
            break;
          }
          throw new Error(fieldValue4.msg || "获取模型列表失败");
        case 13:
          if ((fieldValue5 = Array.isArray(fieldValue4.result) ? fieldValue4.result : []).length) {
            loopCursor.next = 16;
            break;
          }
          throw new Error("服务商没有返回可用模型");
        case 16:
          fieldValue6 = fieldValue5.filter(function (entryItem?: DynamicValue) {
            return entryItem && entryItem.id;
          }).map(function (entryItem) {
            var selectedValue = entryItem.name || entryItem.id;
            return {
              id: entryItem.id,
              name: selectedValue,
              label: selectedValue === entryItem.id ? entryItem.id : selectedValue + " (" + entryItem.id + ")"
            };
          });
          state.form.model && !fieldValue6.some(function (entryItem) {
            return entryItem.id === state.form.model;
          }) && (state.form.model = "", state.modelError = "当前配置的模型不在服务商清单中，请重新选择");
          state.modelOptions = fieldValue6;
          message.success("已获取 " + fieldValue6.length + " 个模型");
          loopCursor.next = 25;
          break;
        case 22:
          loopCursor.prev = 22;
          loopCursor.t0 = loopCursor.catch(4);
          state.modelError = loopCursor.t0 && loopCursor.t0.message ? loopCursor.t0.message : String(loopCursor.t0);
        case 25:
          return loopCursor.prev = 25, state.modelLoading = false, loopCursor.finish(25);
        case 28:
        case "end":
          return loopCursor.stop();
      }
    }, resolveValue, null, [[4, 22, 25, 28]]);
  }))();
}
function resetModelOptions() {
  state.saving || (state.modelOptions = state.builtinModelOptions(state.form.model), state.modelError = "");
}
function builtinModelOptions(fieldValue) {
  var itemList: DynamicValue[] = [];
  return fieldValue && !itemList.some(function (entryItem) {
    return entryItem.id === fieldValue;
  }) && itemList.unshift({
    id: fieldValue,
    name: fieldValue,
    label: fieldValue + "（当前配置）"
  }), itemList;
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
loading.value = false;
saving.value = false;
errorMsg.value = "";
apiKeyConfigured.value = false;
modelLoading.value = false;
modelError.value = "";
modelOptions.value = [];
watch(() => __getPath(state, "form.baseUrl"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  return "resetModelOptions";
});
watch(() => __getPath(state, "form.apiKey"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  return "resetModelOptions";
});
onMounted(function () {
  state.load();
});
defineExpose(state);</script>
<style src="@/styles/views/ai/AiConfig.css"></style>
