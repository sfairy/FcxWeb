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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import CommonEditorComponent from "@/components/common/CommonEditor.vue";
import * as systemApi from "@/api/services/SystemApi";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as scriptApi from "@/api/services/ScriptApi";
export default defineLooseComponent({
  name: "ScriptsList",
  data: function(this: any) {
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
    formatDate: function(this: any, itemValue?: any) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    },
    TaskPlanFilters: function(this: any, currentValue?: any, taskExecPlanListValue?: any) {
      for (var localValue = currentValue, textValue = "", derivedList = (localValue = localValue.split(" "))[5].split(","), numericValue = 0; numericValue < derivedList.length; numericValue++) for (var numericValueSecondary = 0; numericValueSecondary < taskExecPlanListValue.TaskExecPlanList.length; numericValueSecondary++) parseInt(derivedList[numericValue]) == taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].value && (textValue = textValue + taskExecPlanListValue.$t(taskExecPlanListValue.TaskExecPlanList[numericValueSecondary].name) + ",");
      return textValue = textValue + localValue[2] + ":" + localValue[1] + ":" + localValue[0];
    }
  },
  mounted: function(this: any) {},
  created: function(this: any) {
    this.dataSource = [];
    this.GetScriptList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && (this.dataSource = [], this.GetScriptList());
    this._hasBeenActivated = true;
  },
  methods: {
    toggleEditorFullscreen: function(this: any) {
      this.isFullscreen = !this.isFullscreen;
      var querySelectorValue: any = document.querySelector(".CodeMirror");
      this.isFullscreen ? querySelectorValue.classList.add("editor-fullscreen") : querySelectorValue.classList.remove("editor-fullscreen");
    },
    chargeScriptType: function(this: any, fieldValue?: any) {
      this.ScriptType = fieldValue;
    },
    changeTextarea: function(this: any, entryValue?: any) {
      this.CodeContent = entryValue;
    },
    onClose: function(this: any) {
      this.addVisible = false;
    },
    doSysScript: function(this: any, dataValue?: any) {
      var itemList: any[] = [],
        componentInstance = this;
      itemList.push(dataValue);
      var scriptRecord: Record<string, any> = {
        Script: itemList
      };
      systemApi.execSysScript(scriptRecord).then(function(this: any, response?: any) {
        componentInstance.settingLoading = false;
        response.data.code == 0 ? (componentInstance.$message.success(componentInstance.$t(response.data.msg)), componentInstance.settingVisible = false) : componentInstance.$message.error(componentInstance.$t(response.data.msg));
      }).catch(function(this: any, optionValue?: any) {
        componentInstance.settingLoading = false;
        componentInstance.$message.error(componentInstance.$t("readData.SetFailed"));
      }).finally(function(this: any) {
        componentInstance.settingLoading = false;
      });
    },
    DoDisableSysScript: function(this: any, resultValue?: any, selectedValue?: any) {
      var componentInstanceSecondary = this,
        uuidRecord: Record<string, any> = {
          uuid: resultValue,
          disable: void 0 === (selectedValue = selectedValue ? 0 : 1) ? 1 : selectedValue
        };
      systemApi.disableScript(uuidRecord).then(function(this: any, responseSecondary?: any) {
        componentInstanceSecondary.settingLoading = false;
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("status.msgSuccess")), componentInstanceSecondary.settingVisible = false, componentInstanceSecondary.GetScriptList()) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t(responseSecondary.data.msg));
      }).catch(function(this: any, cellValue?: any) {
        componentInstanceSecondary.settingLoading = false;
        componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("readData.SetFailed"));
      }).finally(function(this: any) {
        componentInstanceSecondary.settingLoading = false;
      });
    },
    GetScriptList: function(this: any) {
      var componentInstanceTertiary = this;
      this.dataSource = [];
      scriptApi.getScriptList().then(function(this: any, responseTertiary?: any) {
        componentInstanceTertiary.refIconLoading = false;
        responseTertiary.data.code == 200 ? (componentInstanceTertiary.dataSource = responseTertiary.data.list, componentInstanceTertiary.addVisible = false) : responseTertiary.data.code == 2001 ? componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("displayModel.ModelExist"), 3) : responseTertiary.data.code == 2003 && componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function(this: any) {
      var componentInstanceQuaternary = this;
      this.PlanForm.validateFields(function(this: any, payloadValue?: any) {
        if (!payloadValue) {
          var scriptNameRecord: Record<string, any> = {
            ScriptName: componentInstanceQuaternary.PlanForm.getFieldValue("ScriptName"),
            Delay: parseInt(componentInstanceQuaternary.PlanForm.getFieldValue("ScriptDelay")),
            ScriptContent: componentInstanceQuaternary.CodeContent,
            ScriptType: parseInt(componentInstanceQuaternary.PlanForm.getFieldValue("ScriptType")),
            Description: componentInstanceQuaternary.PlanForm.getFieldValue("ScriptDes")
          };
          scriptApi.addScript(scriptNameRecord).then(function(this: any, responseQuaternary?: any) {
            responseQuaternary.data.code == 2002 ? (componentInstanceQuaternary.GetScriptList(), componentInstanceQuaternary.addVisible = false, componentInstanceQuaternary.$message.success(componentInstanceQuaternary.$t("ISMScripts.ScriptAddSuccess"), 3)) : componentInstanceQuaternary.$message.error(componentInstanceQuaternary.$t("ISMScripts.ScriptAddFailed"), 3);
          });
        }
      });
    },
    EditScript: function(this: any) {
      var componentInstanceQuinary = this;
      this.PlanForm.validateFields(function(this: any, fieldValueSecondary?: any) {
        if (!fieldValueSecondary) {
          var uuidRecordSecondary: Record<string, any> = {
            Uuid: componentInstanceQuinary.EditUUid,
            data: {
              ScriptName: componentInstanceQuinary.PlanForm.getFieldValue("ScriptName"),
              Delay: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("ScriptDelay")),
              ScriptContent: componentInstanceQuinary.CodeContent,
              ScriptType: parseInt(componentInstanceQuinary.PlanForm.getFieldValue("ScriptType")),
              Description: componentInstanceQuinary.PlanForm.getFieldValue("ScriptDes")
            }
          };
          scriptApi.editScript(uuidRecordSecondary).then(function(this: any, responseQuinary?: any) {
            responseQuinary.data.code == 200 ? (componentInstanceQuinary.GetScriptList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("ISMScripts.ScriptEditSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("ISMScripts.ScriptEditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function(this: any, scriptTypeValue?: any) {
      var componentInstanceSenary = this;
      componentInstanceSenary.isCharge = false;
      this.isEdit = true;
      this.ScriptType = scriptTypeValue.ScriptType;
      this.addVisible = true;
      componentInstanceSenary.EditUUid = scriptTypeValue.ScriptUuid;
      componentInstanceSenary.CodeContent = scriptTypeValue.ScriptContent;
      setTimeout(function(this: any) {
        componentInstanceSenary.isCharge = true;
        componentInstanceSenary.PlanForm.setFieldsValue({
          ScriptName: scriptTypeValue.ScriptName,
          ScriptDelay: scriptTypeValue.Delay.toString(),
          ScriptType: scriptTypeValue.ScriptType,
          ScriptDes: scriptTypeValue.Description
        });
      }, 200);
    },
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.GetScriptList();
    },
    ChargeTaskContent: function(this: any, fieldValueTertiary?: any) {
      this.TaskContent = fieldValueTertiary;
    },
    deleteRecord: function(this: any, fieldValueQuaternary?: any) {
      var componentInstanceSeptenary = this,
        scriptUuidRecord: Record<string, any> = {
          ScriptUuid: fieldValueQuaternary
        };
      scriptApi.delScript(scriptUuidRecord).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 200 ? (componentInstanceSeptenary.GetScriptList(), componentInstanceSeptenary.addVisible = false, componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("ISMScripts.ScriptDelSuccess"), 3)) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("ISMScripts.ScriptDelFailed"), 3);
      });
    },
    CheckScript: function(this: any) {
      var componentInstanceOctonary = this,
        scriptRecordSecondary: Record<string, any> = {
          Script: componentInstanceOctonary.CodeContent
        };
      scriptApi.checkScript(scriptRecordSecondary).then(function(this: any, responseSeptenary?: any) {
        responseSeptenary.data.code < 0 ? componentInstanceOctonary.$message.error(responseSeptenary.data.msg, 3) : componentInstanceOctonary.$message.success(componentInstanceOctonary.$t("ISMScripts.ScriptCheckResult") + responseSeptenary.data.msg, 3);
      });
    }
  }
});
</script>
<style src="@/styles/views/ops/IsmScripts.css"></style>
