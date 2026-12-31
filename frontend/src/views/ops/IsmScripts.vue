<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="ScriptName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #ScriptType="slotScope">
              <div>
                <template v-if="0==slotScope">
                  <span>
                    {{ $t('ISMScripts.ScriptAuto') }}</span>
                  </template>
                  <template v-else>
                    <template v-if="1==slotScope">
                      <span>
                        {{ $t('ISMScripts.ScriptHandle') }}</span>
                      </template>
                    </template>
                  </div>
                </template>
                <template #action="slotScope, slotData">
                  <div>
                    <a style="color: #e89924" @click="doSysScript(slotData.ScriptUuid)">
                      <icon-font type="icon-gongjulan-zhihang">
                      </icon-font>
                      {{ $t('ISMScripts.ExecScript') }}</a>
                      |
                      <template v-if="0==slotData.IsDisable">
                        <a style="color: #d81e06" @click="DoDisableSysScript(slotData.ScriptUuid,slotData.IsDisable)">
                          <icon-font type="icon-jinzhitishi">
                          </icon-font>
                          <span>
                            {{ $t('ISMScripts.DisableScript') }}</span>
                          </a>
                        </template>
                        <template v-if="1==slotData.IsDisable">
                          <a style="color: #1296db" @click="DoDisableSysScript(slotData.ScriptUuid,slotData.IsDisable)">
                            <icon-font type="icon-cangpeitubiao_qiyong">
                            </icon-font>
                            <span>
                              {{ $t('ISMScripts.EnableScript') }}</span>
                            </a>
                          </template>
                          |
                          <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                            <a-icon type="edit">
                            </a-icon>
                            {{ $t('dataModel.modelDetail') }}</a>
                            |
                            <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.ScriptUuid)">
                              <a-icon style="color: red" type="question-circle-o" slot="icon">
                              </a-icon>
                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </a-icon>
                              <a style="color: #eb2f96">
                                {{ $t('dataModel.delete') }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </a-spin>
                      <a-drawer :title="isEdit?$t('ISMScripts.editScript'):$t('ISMScripts.addScript')" :width="800" :visible="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                        <a-form :form="PlanForm" layout="vertical">
                          <a-row :gutter="16">
                            <a-col :span="8">
                              <a-form-item :label="$t('ISMScripts.ScriptName')">
                                <a-input autocomplete="autocomplete" v-decorator="['ScriptName',{rules:[{required:true,message:$t('ISMScripts.ScriptName'),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col :span="8">
                              <a-form-item :label="$t('ISMScripts.ScriptType')">
                                <a-select autocomplete="autocomplete" v-decorator="['ScriptType',{initialValue:0,rules:[{type:'number',required:true,message:$t('ISMScripts.ScriptType'),whitespace:true}]}]" @change="chargeScriptType">
                                  <a-select-option :value="0" :key="0">
                                    {{ $t('ISMScripts.ScriptAuto') }}</a-select-option>
                                    <a-select-option :value="1" :key="1">
                                      {{ $t('ISMScripts.ScriptHandle') }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <template v-if="0==ScriptType">
                                  <a-col :span="8">
                                    <a-form-item :label="$t('ISMScripts.ScriptDelay')">
                                      <a-input autocomplete="autocomplete" v-decorator="['ScriptDelay',{rules:[{required:false,message:$t('ISMScripts.ScriptDelay'),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                              </a-row>
                              <a-row :gutter="16">
                                <a-col :span="24">
                                  <a-form-item>
                                    <span slot="label">
                                      {{ $t('ISMScripts.ScriptContent') }}
                                      <a-tooltip :title="$t('status.tooltipFullscreen')">
                                        <a-icon type="fullscreen" @click="toggleEditorFullscreen">
                                        </a-icon>
                                      </a-tooltip>
                                    </span>
                                    <template v-if="isCharge">
                                      <code-editor :editorValue="CodeContent" language="javascript" @input="changeTextarea">
                                      </code-editor>
                                    </template>
                                    <template v-if="isFullscreen">
                                      <a-button class="fullscreen-btn" @click="toggleEditorFullscreen">
                                        退出全屏</a-button>
                                      </template>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <a-row :gutter="16">
                                  <a-col :span="24">
                                    <a-form-item :label="$t('ISMScripts.ScriptDes')">
                                      <a-textarea autocomplete="autocomplete" v-decorator="['ScriptDes',{rules:[{required:true,message:$t('ISMScripts.ScriptDes'),whitespace:true}]}]">
                                      </a-textarea>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </a-form>
                              <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                                <a-button :style="{marginRight:'8px'}" type="danger" @click="CheckScript">
                                  {{ $t('ISMScripts.ScriptCheck') }}</a-button>
                                  <template v-if="!(isEdit)">
                                    <a-button :style="{marginRight:'8px'}" type="primary" @click="AddScript()">
                                      {{ $t('TaskPlan.TaskAdd') }}</a-button>
                                    </template>
                                    <template v-if="isEdit">
                                      <a-button :style="{marginRight:'8px'}" type="primary" @click="EditScript()">
                                        {{ $t('TaskPlan.TaskEdit') }}</a-button>
                                      </template>
                                      <a-button @click="onClose">
                                        {{ $t('device.CancelButton') }}</a-button>
                                      </div>
                                    </a-drawer>
                                  </a-card>
</template>

<script>import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as systemApi from "@/api/services/SystemApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as scriptApi from "@/api/services/ScriptApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "ScriptsList",
  data: function () {
    return {
      isFullscreen: false,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      ScriptType: 0,
      isCharge: true,
      CodeContent: "",
      isEdit: false,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        width: "10%",
        slotName: "ISMScripts.ScriptName",
        scopedSlots: {
          customRender: "ScriptName",
          title: "ISMScripts.ScriptName"
        },
        dataIndex: "ScriptName"
      }, {
        slotName: "ISMScripts.ScriptType",
        width: "10%",
        scopedSlots: {
          customRender: "ScriptType",
          title: "ISMScripts.ScriptType"
        },
        dataIndex: "ScriptType"
      }, {
        slotName: "ISMScripts.ScriptDes",
        width: "30%",
        scopedSlots: {
          customRender: "Description",
          title: "ISMScripts.ScriptDes"
        },
        dataIndex: "Description"
      }, {
        width: "15%",
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      addVisible: false,
      error: "",
      editUuid: "",
      editVisible: false,
      PlanForm: this.$form.createForm(this),
      editForm: this.$form.createForm(this),
      textAreValue: "",
      componentContext: this,
      fieldValue: 1
    };
  },
  components: {
    codeEditor: CommonEditorComponent
  },
  authorize: {
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (itemValue) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    },
    TaskPlanFilters: function (currentValue, taskExecPlanListValue) {
      for (var localValue = currentValue, textValue = "", derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < taskExecPlanListValue.TaskExecPlanList.length; numericValueSecondary++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].value && (textValue = textValue + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].name) + ",");
      return textValue = textValue + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
    }
  },
  mounted: function () {},
  created: function () {
    this.dataSource = [];
    this.GetScriptList();
  },
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.GetScriptList());
    this._hasBeenActivated = true;
  },
  methods: {
    toggleEditorFullscreen: function () {
      this.isFullscreen = !this.isFullscreen;
      var querySelectorValue = document.querySelector(".CodeMirror");
      this.isFullscreen ? querySelectorValue.classList.add("editor-fullscreen") : querySelectorValue.classList.remove("editor-fullscreen");
    },
    chargeScriptType: function (fieldValue) {
      this.ScriptType = fieldValue;
    },
    changeTextarea: function (entryValue) {
      this.CodeContent = entryValue;
    },
    onClose: function () {
      this.addVisible = false;
    },
    doSysScript: function (dataValue) {
      var itemList = [],
        componentInstance = this;
      itemList.push(dataValue);
      var scriptRecord = {
        Script: itemList
      };
      systemApi.execSysScript(scriptRecord).then(function (response) {
        componentInstance.settingLoading = false;
        response.data.code == 0 ? (componentInstance.$message.success(componentInstance.$t(response.data.msg)), componentInstance.settingVisible = false) : componentInstance.$message.error(componentInstance.$t(response.data.msg));
      }).catch(function (optionValue) {
        componentInstance.settingLoading = false;
        componentInstance.$message.error(componentInstance.$t("readData.SetFailed"));
      }).finally(function (inputValue) {
        componentInstance.settingLoading = false;
      });
    },
    DoDisableSysScript: function (resultValue, selectedValue) {
      var componentInstanceSecondary = this,
        uuidRecord = {
          uuid: resultValue,
          disable: void 0 === (selectedValue = selectedValue ? 0 : 1) ? 1 : selectedValue
        };
      systemApi.disableScript(uuidRecord).then(function (responseSecondary) {
        componentInstanceSecondary.settingLoading = false;
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("status.msgSuccess")), componentInstanceSecondary.settingVisible = false, componentInstanceSecondary.GetScriptList()) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t(responseSecondary.data.msg));
      }).catch(function (cellValue) {
        componentInstanceSecondary.settingLoading = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("readData.SetFailed"));
      }).finally(function (rowValue) {
        componentInstanceSecondary.settingLoading = false;
      });
    },
    GetScriptList: function () {
      var componentInstanceTertiary = this;
      this.dataSource = [];
      scriptApi.getScriptList().then(function (responseTertiary) {
        componentInstanceTertiary.refIconLoading = false;
        responseTertiary.data.code == 200 ? (componentInstanceTertiary.dataSource = responseTertiary.data.list, componentInstanceTertiary.addVisible = false) : responseTertiary.data.code == 2001 ? componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 2003 && componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var componentInstanceQuaternary = this;
      this.PlanForm.validateFields(function (payloadValue) {
        if (!payloadValue) {
          var scriptNameRecord = {
            ScriptName: componentInstanceQuaternary.PlanForm.getFieldValue("ScriptName"),
            Delay: parseInt(componentInstanceQuaternary.PlanForm.getFieldValue("ScriptDelay")),
            ScriptContent: componentInstanceQuaternary.CodeContent,
            ScriptType: parseInt(componentInstanceQuaternary.PlanForm.getFieldValue("ScriptType")),
            Description: componentInstanceQuaternary.PlanForm.getFieldValue("ScriptDes")
          };
          scriptApi.addScript(scriptNameRecord).then(function (responseQuaternary) {
            responseQuaternary.data.code == 2002 ? (componentInstanceQuaternary.GetScriptList(), componentInstanceQuaternary.addVisible = false, componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("ISMScripts.ScriptAddSuccess"), 3)) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("ISMScripts.ScriptAddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var componentInstanceQuinary = this;
      this.PlanForm.validateFields(function (fieldValueSecondary) {
        if (!fieldValueSecondary) {
          var uuidRecordSecondary = {
            Uuid: componentInstanceQuinary.EditUUid,
            data: {
              ScriptName: componentInstanceQuinary.PlanForm.getFieldValue("ScriptName"),
              Delay: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("ScriptDelay")),
              ScriptContent: componentInstanceQuinary.CodeContent,
              ScriptType: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("ScriptType")),
              Description: componentInstanceQuinary.PlanForm.getFieldValue("ScriptDes")
            }
          };
          scriptApi.editScript(uuidRecordSecondary).then(function (responseQuinary) {
            responseQuinary.data.code == 200 ? (componentInstanceQuinary.GetScriptList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("ISMScripts.ScriptEditSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("ISMScripts.ScriptEditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (scriptTypeValue) {
      var componentInstanceSenary = this;
      componentInstanceSenary.isCharge = false;
      this.isEdit = true;
      this.ScriptType = scriptTypeValue.ScriptType;
      this.addVisible = true;
      componentInstanceSenary.EditUUid = scriptTypeValue.ScriptUuid;
      componentInstanceSenary.CodeContent = scriptTypeValue.ScriptContent;
      setTimeout(function () {
        componentInstanceSenary.isCharge = true;
        componentInstanceSenary.PlanForm.setFieldsValue({
          ScriptName: scriptTypeValue.ScriptName,
          ScriptDelay: scriptTypeValue.Delay.toString(),
          ScriptType: scriptTypeValue.ScriptType,
          ScriptDes: scriptTypeValue.Description
        });
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetScriptList();
    },
    ChargeTaskContent: function (fieldValueTertiary) {
      this.TaskContent = fieldValueTertiary;
    },
    deleteRecord: function (fieldValueQuaternary) {
      var componentInstanceSeptenary = this,
        scriptUuidRecord = {
          ScriptUuid: fieldValueQuaternary
        };
      scriptApi.delScript(scriptUuidRecord).then(function (responseSenary) {
        responseSenary.data.code == 200 ? (componentInstanceSeptenary.GetScriptList(), componentInstanceSeptenary.addVisible = false, componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("ISMScripts.ScriptDelSuccess"), 3)) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("ISMScripts.ScriptDelFailed"), 3);
      });
    },
    CheckScript: function () {
      var componentInstanceOctonary = this,
        scriptRecordSecondary = {
          Script: componentInstanceOctonary.CodeContent
        };
      scriptApi.checkScript(scriptRecordSecondary).then(function (responseSeptenary) {
        responseSeptenary.data.code < 0 ? componentInstanceOctonary.$message.error(responseSeptenary.data.msg, 3) : componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("ISMScripts.ScriptCheckResult") + responseSeptenary.data.msg, 3);
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-7a570b72.css */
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
  -webkit-animation: nprogress-spinner-4c0d1130 0.4s linear infinite;
  animation: nprogress-spinner-4c0d1130 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-4c0d1130 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-4c0d1130 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.common-editor {
  width: 100%;
  height: 100%;
}
.common-editor .CodeMirror {
  direction: ltr;
  line-height: 20px;
  width: 100%;
  height: 100%;
}
.common-editor .CodeMirror-hints {
  z-index: 9999 !important;
}
.common-editor .custom-class .CodeMirror {
  width: 100%;
}
.CodeMirror-hints {
  z-index: 1000;
}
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
  -webkit-animation: nprogress-spinner-56e4b4d4 0.4s linear infinite;
  animation: nprogress-spinner-56e4b4d4 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-56e4b4d4 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-56e4b4d4 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.fullscreen-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999;
}
.editor-fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  height: auto;
  z-index: 9000;
}
.search {
  margin-bottom: 54px;
}
.ant-form-item,
.ant-row .ant-form-item {
  margin-bottom: 1px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
}
.ant-form-item {
  margin-bottom: 10px;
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
</style>
