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

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import * as aiApi from "@/api/services/aiApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
        var localValue, localValue2, localValue3;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance.loading = true, componentInstance.errorMsg = "", prevValue.prev = 2, prevValue.next = 5, aiApi.getAiConfig({});
            case 5:
              if (localValue = prevValue.sent, !(localValue2 = localValue && localValue.data ? localValue.data : localValue).code || localValue2.code === 0) {
                prevValue.next = 10;
                break;
              }
              return componentInstance.errorMsg = localValue2.msg || "读取配置失败", prevValue.abrupt("return");
            case 10:
              localValue3 = localValue2.result || {};
              componentInstance.form.enabled = false !== localValue3.enabled;
              componentInstance.form.apiKey = localValue3.apiKey || "";
              componentInstance.form.baseUrl = localValue3.baseUrl || "";
              componentInstance.form.model = localValue3.model || "";
              componentInstance.form.mcpEnabled = true === localValue3.mcpEnabled;
              componentInstance.form.mcpUrl = localValue3.mcpUrl || "";
              componentInstance.form.mcpApiKey = localValue3.mcpApiKey || "";
              componentInstance.form.mcpToolName = localValue3.mcpToolName || "";
              componentInstance.form.mcpToolArgs = localValue3.mcpToolArgs || "{}";
              componentInstance.form.timeoutSeconds = localValue3.timeoutSeconds || 120;
              componentInstance.form.helpPromptBudget = localValue3.helpPromptBudget || 0;
              componentInstance.apiKeyConfigured = true === localValue3.apiKeyConfigured;
              componentInstance.modelOptions = componentInstance.builtinModelOptions(localValue3.model);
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
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue4, localValue5, localValue6, localValue7;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (componentInstance2.form.model) {
                prevValue2.next = 3;
                break;
              }
              return componentInstance2.errorMsg = "请先获取模型列表并选择模型", prevValue2.abrupt("return");
            case 3:
              if ((localValue4 = Number(componentInstance2.form.helpPromptBudget) || 0) === 0 || !(localValue4 < 2000 || localValue4 > 200000)) {
                prevValue2.next = 7;
                break;
              }
              return componentInstance2.errorMsg = "帮助提示词预算应为 0（不限制）或 2000 ~ 200000 之间", prevValue2.abrupt("return");
            case 7:
              return componentInstance2.saving = true, componentInstance2.errorMsg = "", prevValue2.prev = 9, prevValue2.next = 12, aiApi.saveAiConfig({
                enabled: componentInstance2.form.enabled,
                apiKey: componentInstance2.form.apiKey,
                baseUrl: componentInstance2.form.baseUrl,
                model: componentInstance2.form.model,
                mcpEnabled: componentInstance2.form.mcpEnabled,
                mcpUrl: componentInstance2.form.mcpUrl,
                mcpApiKey: componentInstance2.form.mcpApiKey,
                mcpToolName: componentInstance2.form.mcpToolName,
                mcpToolArgs: componentInstance2.form.mcpToolArgs,
                timeoutSeconds: componentInstance2.form.timeoutSeconds,
                helpPromptBudget: localValue4
              });
            case 12:
              if (localValue5 = prevValue2.sent, !(localValue6 = localValue5 && localValue5.data ? localValue5.data : localValue5).code || localValue6.code === 0) {
                prevValue2.next = 18;
                break;
              }
              componentInstance2.errorMsg = localValue6.msg || "保存失败";
              prevValue2.next = 23;
              break;
            case 18:
              return componentInstance2.$message.success("AI 配置已保存"), localValue7 = componentInstance2.modelOptions.slice(), prevValue2.next = 22, componentInstance2.load();
            case 22:
              componentInstance2.modelOptions = localValue7;
            case 23:
              prevValue2.next = 28;
              break;
            case 25:
              prevValue2.prev = 25;
              prevValue2.t0 = prevValue2.catch(9);
              componentInstance2.errorMsg = "保存失败：" + (prevValue2.t0 && prevValue2.t0.message ? prevValue2.t0.message : prevValue2.t0);
            case 28:
              return prevValue2.prev = 28, componentInstance2.saving = false, prevValue2.finish(28);
            case 31:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2, null, [[9, 25, 28, 31]]);
      }))();
    },
    fetchModels: function () {
      var componentInstance3 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue3() {
        var localValue8, localValue9, localValue10, localValue11, localValue12, localValue13;
        return regeneratorRuntime.a().wrap(function (prevValue3) {
          for (;;) switch (prevValue3.prev = prevValue3.next) {
            case 0:
              return componentInstance3.modelLoading = true, componentInstance3.modelError = "", localValue8 = componentInstance3.form.baseUrl, localValue9 = componentInstance3.form.apiKey, prevValue3.prev = 4, prevValue3.next = 7, aiApi.getAiModels({
                baseUrl: localValue8,
                apiKey: localValue9,
                timeoutSeconds: componentInstance3.form.timeoutSeconds
              });
            case 7:
              if (localValue10 = prevValue3.sent, localValue8 === componentInstance3.form.baseUrl && localValue9 === componentInstance3.form.apiKey) {
                prevValue3.next = 10;
                break;
              }
              throw new Error("接口地址或 API Key 已变化，请重新获取模型列表");
            case 10:
              if (!(localValue11 = localValue10 && localValue10.data ? localValue10.data : localValue10).code || localValue11.code === 0) {
                prevValue3.next = 13;
                break;
              }
              throw new Error(localValue11.msg || "获取模型列表失败");
            case 13:
              if ((localValue12 = Array.isArray(localValue11.result) ? localValue11.result : []).length) {
                prevValue3.next = 16;
                break;
              }
              throw new Error("服务商没有返回可用模型");
            case 16:
              localValue13 = localValue12.filter(function (item) {
                return item && item.id;
              }).map(function (item2) {
                var selectedValue = item2.name || item2.id;
                return {
                  id: item2.id,
                  name: selectedValue,
                  label: selectedValue === item2.id ? item2.id : selectedValue + " (" + item2.id + ")"
                };
              });
              componentInstance3.form.model && !localValue13.some(function (item3) {
                return item3.id === componentInstance3.form.model;
              }) && (componentInstance3.form.model = "", componentInstance3.modelError = "当前配置的模型不在服务商清单中，请重新选择");
              componentInstance3.modelOptions = localValue13;
              componentInstance3.$message.success("已获取 " + localValue13.length + " 个模型");
              prevValue3.next = 25;
              break;
            case 22:
              prevValue3.prev = 22;
              prevValue3.t0 = prevValue3.catch(4);
              componentInstance3.modelError = prevValue3.t0 && prevValue3.t0.message ? prevValue3.t0.message : String(prevValue3.t0);
            case 25:
              return prevValue3.prev = 25, componentInstance3.modelLoading = false, prevValue3.finish(25);
            case 28:
            case "end":
              return prevValue3.stop();
          }
        }, resolveValue3, null, [[4, 22, 25, 28]]);
      }))();
    },
    resetModelOptions: function () {
      this.saving || (this.modelOptions = this.builtinModelOptions(this.form.model), this.modelError = "");
    },
    builtinModelOptions: function (value) {
      var itemList = [];
      return value && !itemList.some(function (item4) {
        return item4.id === value;
      }) && itemList.unshift({
        id: value,
        name: value,
        label: value + "（当前配置）"
      }), itemList;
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
/* 反编译自原项目编译样式 chunk-0c748950.css */
.ai-config-page {
  padding: 16px;
  height: 100%;
  overflow: auto;
}
.ai-config-form .ant-form-item {
  margin-bottom: 10px;
}
.ai-config-form .ant-divider {
  margin: 10px 0 14px;
}
.page-alert {
  margin-bottom: 10px;
}
.hint {
  margin-top: 2px;
  font-size: 12px;
  color: #8c8c8c;
}
.hint.warn {
  color: #cf1322;
}
.timeout-input {
  width: 110px;
}
.basic-config-row .ant-form-item {
  margin-bottom: 6px;
}
.field-hints {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 2px 20px;
  margin: 0 0 10px;
  font-size: 12px;
  line-height: 1.6;
  color: #8c8c8c;
}
.ai-budget-note {
  margin: 0 0 14px;
  padding: 8px 12px;
  background: #f6f8fa;
  border: 1px solid #e3e8ee;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.65;
  color: #5f6b7a;
  white-space: normal;
  word-break: break-word;
}
@media (max-width: 991px) {
  .field-hints {
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    gap: 2px;
  }
}
.model-selector {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
}
.model-selector .ant-select {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 0;
}
@media (max-width: 767px) {
  .model-selector {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
  .model-selector .ant-select {
    -webkit-box-flex: 1;
    -ms-flex: 1 1 100%;
    flex: 1 1 100%;
  }
}
</style>
