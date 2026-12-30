<template>
<div class="ai-config-page">
  <a-card title="AI 服务配置">
    <a-alert type="info" show-icon="" message="配置大模型服务后，「智创中心」才能生成 2D/3D 画面与脚本。API Key 保存后不会明文回显，只显示后 4 位。" class="page-alert">
    </a-alert>
    <a-spin :spinning="loading">
      <a-form :label-col="{span:5}" :wrapper-col="{span:19}" class="ai-config-form">
        <a-divider orientation="left" class="section-divider">
          基础配置</a-divider>
          <a-row gutter="16" class="basic-config-row">
            <a-col xs="24" sm="24" md="12" lg="8" xl="7">
              <a-form-item label="启用 AI 服务" :label-col="{span:9}" :wrapper-col="{span:15}">
                <a-switch checked-children="开" un-checked-children="关" v-model="form.enabled">
                </a-switch>
              </a-form-item>
            </a-col>
            <a-col xs="24" sm="24" md="12" lg="8" xl="8">
              <a-form-item label="超时（秒）" :label-col="{span:9}" :wrapper-col="{span:15}">
                <a-input-number min="10" max="600" v-model="form.timeoutSeconds" class="timeout-input">
                </a-input-number>
              </a-form-item>
            </a-col>
            <a-col xs="24" sm="24" md="24" lg="8" xl="9">
              <a-form-item label="提示词预算" :label-col="{span:8}" :wrapper-col="{span:16}">
                <a-input-number min="0" max="200000" step="1000" v-model="form.helpPromptBudget" class="timeout-input">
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
                      {{ "已配置，当前显示为掩码："+form.apiKey }}</div>
                    </template>
                    <template v-else>
                      <div class="hint warn">
                        尚未配置 API Key</div>
                      </template>
                    </a-form-item>
                    <a-form-item label="模型 Model">
                      <div class="model-selector">
                        <a-select show-search="" option-filter-prop="children" :placeholder="modelOptions.length?&quot;请选择模型&quot;:&quot;请先获取模型列表&quot;" :not-found-content="modelLoading?&quot;正在获取模型列表…&quot;:&quot;没有匹配的模型&quot;" v-model="form.model">
                        </a-select>
                        <a-button :loading="modelLoading" :disabled="!form.baseUrl||!form.apiKey" @click="fetchModels">
                          获取模型列表</a-button>
                        </div>
                        <div class="hint">
                          默认提供智谱免费模型；也可通过服务商 API 获取完整模型列表，地址或 API Key 修改后请重新获取。</div>
                          <template v-if="modelError">
                            <a-alert type="error" :message="modelError" show-icon="" style="margin-top: 6px">
                            </a-alert>
                          </template>
                          <template v-else>
                          </template>
                        </a-form-item>
                        <a-divider orientation="left" class="section-divider">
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
                            <a-textarea rows="3" placeholder="必须是合法 JSON，例如 {&quot;key&quot;:&quot;value&quot;}" v-model="form.mcpToolArgs">
                            </a-textarea>
                          </a-form-item>
                          <a-form-item :wrapper-col="{span:19,offset:5}" class="actions">
                            <a-button type="primary" :loading="saving" @click="save">
                              保存配置</a-button>
                              <a-button style="margin-left: 8px" @click="load">
                                重新加载</a-button>
                              </a-form-item>
                            </a-form>
                          </a-spin>
                          <template v-if="errorMsg">
                            <a-alert type="error" :message="errorMsg" show-icon="" style="margin-top: 12px">
                            </a-alert>
                          </template>
                          <template v-else>
                          </template>
                        </a-card>
                      </div>
</template>

<script>import * as module_4 from "@/utils/runtime/c7eb.js";
import * as module_5 from "@/utils/runtime/1da1.js";
import * as module_6 from "@/constants/modules/1432.js";
import * as module_9 from "@/utils/modules/2877.js";
import * as __inline_ebcd from "@/constants/modules/ebcd.js";
var record7 = {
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
      form: Object.assign({}, record7)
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
      var vm21 = this;
      return module_5.a(module_4.a().mark(function fn23() {
        var local24, local25, local26;
        return module_4.a().wrap(function (param31) {
          for (;;) switch (param31.prev = param31.next) {
            case 0:
              return vm21.loading = true, vm21.errorMsg = "", param31.prev = 2, param31.next = 5, module_6.h({});
            case 5:
              if (local24 = param31.sent, !(local25 = local24 && local24.data ? local24.data : local24).code || local25.code === 0) {
                param31.next = 10;
                break;
              }
              return vm21.errorMsg = local25.msg || "读取配置失败", param31.abrupt("return");
            case 10:
              local26 = local25.result || {};
              vm21.form.enabled = false !== local26.enabled;
              vm21.form.apiKey = local26.apiKey || "";
              vm21.form.baseUrl = local26.baseUrl || "";
              vm21.form.model = local26.model || "";
              vm21.form.mcpEnabled = true === local26.mcpEnabled;
              vm21.form.mcpUrl = local26.mcpUrl || "";
              vm21.form.mcpApiKey = local26.mcpApiKey || "";
              vm21.form.mcpToolName = local26.mcpToolName || "";
              vm21.form.mcpToolArgs = local26.mcpToolArgs || "{}";
              vm21.form.timeoutSeconds = local26.timeoutSeconds || 120;
              vm21.form.helpPromptBudget = local26.helpPromptBudget || 0;
              vm21.apiKeyConfigured = true === local26.apiKeyConfigured;
              vm21.modelOptions = vm21.builtinModelOptions(local26.model);
              param31.next = 29;
              break;
            case 26:
              param31.prev = 26;
              param31.t0 = param31.catch(2);
              vm21.errorMsg = "读取配置失败：" + (param31.t0 && param31.t0.message ? param31.t0.message : param31.t0);
            case 29:
              return param31.prev = 29, vm21.loading = false, param31.finish(29);
            case 32:
            case "end":
              return param31.stop();
          }
        }, fn23, null, [[2, 26, 29, 32]]);
      }))();
    },
    save: function () {
      var vm33 = this;
      return module_5.a(module_4.a().mark(function fn35() {
        var local36, local37, local38, local39;
        return module_4.a().wrap(function (param45) {
          for (;;) switch (param45.prev = param45.next) {
            case 0:
              if (vm33.form.model) {
                param45.next = 3;
                break;
              }
              return vm33.errorMsg = "请先获取模型列表并选择模型", param45.abrupt("return");
            case 3:
              if ((local36 = Number(vm33.form.helpPromptBudget) || 0) === 0 || !(local36 < 2000 || local36 > 200000)) {
                param45.next = 7;
                break;
              }
              return vm33.errorMsg = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", param45.abrupt("return");
            case 7:
              return vm33.saving = true, vm33.errorMsg = "", param45.prev = 9, param45.next = 12, module_6.j({
                enabled: vm33.form.enabled,
                apiKey: vm33.form.apiKey,
                baseUrl: vm33.form.baseUrl,
                model: vm33.form.model,
                mcpEnabled: vm33.form.mcpEnabled,
                mcpUrl: vm33.form.mcpUrl,
                mcpApiKey: vm33.form.mcpApiKey,
                mcpToolName: vm33.form.mcpToolName,
                mcpToolArgs: vm33.form.mcpToolArgs,
                timeoutSeconds: vm33.form.timeoutSeconds,
                helpPromptBudget: local36
              });
            case 12:
              if (local37 = param45.sent, !(local38 = local37 && local37.data ? local37.data : local37).code || local38.code === 0) {
                param45.next = 18;
                break;
              }
              vm33.errorMsg = local38.msg || "保存失败";
              param45.next = 23;
              break;
            case 18:
              return vm33.$message.success("AI 配置已保存"), local39 = vm33.modelOptions.slice(), param45.next = 22, vm33.load();
            case 22:
              vm33.modelOptions = local39;
            case 23:
              param45.next = 28;
              break;
            case 25:
              param45.prev = 25;
              param45.t0 = param45.catch(9);
              vm33.errorMsg = "保存失败：" + (param45.t0 && param45.t0.message ? param45.t0.message : param45.t0);
            case 28:
              return param45.prev = 28, vm33.saving = false, param45.finish(28);
            case 31:
            case "end":
              return param45.stop();
          }
        }, fn35, null, [[9, 25, 28, 31]]);
      }))();
    },
    fetchModels: function () {
      var vm47 = this;
      return module_5.a(module_4.a().mark(function fn49() {
        var local50, local51, local52, local53, local54, local55;
        return module_4.a().wrap(function (param63) {
          for (;;) switch (param63.prev = param63.next) {
            case 0:
              return vm47.modelLoading = true, vm47.modelError = "", local50 = vm47.form.baseUrl, local51 = vm47.form.apiKey, param63.prev = 4, param63.next = 7, module_6.b({
                baseUrl: local50,
                apiKey: local51,
                timeoutSeconds: vm47.form.timeoutSeconds
              });
            case 7:
              if (local52 = param63.sent, local50 === vm47.form.baseUrl && local51 === vm47.form.apiKey) {
                param63.next = 10;
                break;
              }
              throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
            case 10:
              if (!(local53 = local52 && local52.data ? local52.data : local52).code || local53.code === 0) {
                param63.next = 13;
                break;
              }
              throw new Error(local53.msg || "获取模型列表失败");
            case 13:
              if ((local54 = Array.isArray(local53.result) ? local53.result : []).length) {
                param63.next = 16;
                break;
              }
              throw new Error("服务商没有返回可用模型");
            case 16:
              local55 = local54.filter(function (param65) {
                return param65 && param65.id;
              }).map(function (param67) {
                var local68 = param67.name || param67.id;
                return {
                  id: param67.id,
                  name: local68,
                  label: local68 === param67.id ? param67.id : local68 + " (" + param67.id + ")"
                };
              });
              vm47.form.model && !local55.some(function (param71) {
                return param71.id === vm47.form.model;
              }) && (vm47.form.model = "", vm47.modelError = "当前配置的模型不在服务商清单中，请重新选择");
              vm47.modelOptions = local55;
              vm47.$message.success("已获取 " + local55.length + " 个模型");
              param63.next = 25;
              break;
            case 22:
              param63.prev = 22;
              param63.t0 = param63.catch(4);
              vm47.modelError = param63.t0 && param63.t0.message ? param63.t0.message : String(param63.t0);
            case 25:
              return param63.prev = 25, vm47.modelLoading = false, param63.finish(25);
            case 28:
            case "end":
              return param63.stop();
          }
        }, fn49, null, [[4, 22, 25, 28]]);
      }))();
    },
    resetModelOptions: function () {
      this.saving || (this.modelOptions = this.builtinModelOptions(this.form.model), this.modelError = "");
    },
    builtinModelOptions: function (param73) {
      var list74 = [];
      return param73 && !list74.some(function (param77) {
        return param77.id === param73;
      }) && list74.unshift({
        id: param73,
        name: param73,
        label: param73 + "（当前配置）"
      }), list74;
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-0c748950.css"></style>
