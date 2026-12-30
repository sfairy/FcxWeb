<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event121) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event123) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="ScriptName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event141, event142) in columns">
            <template>
              <span :key="event142">
                {{ $t(event141.slotName) }}</span>
              </template>
            </template>
            <template #ScriptType="slotProps">
              <div>
                <template v-if="0==slotProps">
                  <span>
                    {{ $t("ISMScripts.ScriptAuto") }}</span>
                  </template>
                  <template v-else>
                    <template v-if="1==slotProps">
                      <span>
                        {{ $t("ISMScripts.ScriptHandle") }}</span>
                      </template>
                      <template v-else>
                      </template>
                    </template>
                  </div>
                </template>
                <template #action="slotProps">
                  <div>
                    <a style="color: #e89924" @click="(event131) => (doSysScript(slotIndex.ScriptUuid))">
                      <icon-font type="icon-gongjulan-zhihang">
                      </icon-font>
                      {{ $t("ISMScripts.ExecScript") }}</a>
                      |
                      <template v-if="0==slotIndex.IsDisable">
                        <a style="color: #d81e06" @click="(event133) => (DoDisableSysScript(slotIndex.ScriptUuid,slotIndex.IsDisable))">
                          <icon-font type="icon-jinzhitishi">
                          </icon-font>
                          <span>
                            {{ $t("ISMScripts.DisableScript") }}</span>
                          </a>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="1==slotIndex.IsDisable">
                          <a style="color: #1296db" @click="(event135) => (DoDisableSysScript(slotIndex.ScriptUuid,slotIndex.IsDisable))">
                            <icon-font type="icon-cangpeitubiao_qiyong">
                            </icon-font>
                            <span>
                              {{ $t("ISMScripts.EnableScript") }}</span>
                            </a>
                          </template>
                          <template v-else>
                          </template>
                          |
                          <a style="color: #13C2C2" @click="(event137) => (GoToEdit(slotIndex))">
                            <a-icon type="edit">
                            </a-icon>
                            {{ $t("dataModel.modelDetail") }}</a>
                            |
                            <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event139) => (deleteRecord(slotIndex.ScriptUuid))">
                              <a-icon slot="icon" type="question-circle-o" style="color: red">
                              </a-icon>
                              <a-icon type="delete" theme="twoTone" two-tone-color="#eb2f96">
                              </a-icon>
                              <a style="color: #eb2f96">
                                {{ $t("dataModel.delete") }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </a-spin>
                      <a-drawer :title="isEdit?$t(&quot;ISMScripts.editScript&quot;):$t(&quot;ISMScripts.addScript&quot;)" width="800" :visible="addVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                        <a-form :form="PlanForm" layout="vertical">
                          <a-row gutter="16">
                            <a-col span="8">
                              <a-form-item :label="$t(&quot;ISMScripts.ScriptName&quot;)">
                                <a-input autocomplete="autocomplete" v-decorator="[&quot;ScriptName&quot;,{rules:[{required:true,message:$t(&quot;ISMScripts.ScriptName&quot;),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                            </a-col>
                            <a-col span="8">
                              <a-form-item :label="$t(&quot;ISMScripts.ScriptType&quot;)">
                                <a-select autocomplete="autocomplete" v-decorator="[&quot;ScriptType&quot;,{initialValue:0,rules:[{type:&quot;number&quot;,required:true,message:$t(&quot;ISMScripts.ScriptType&quot;),whitespace:true}]}]" @change="chargeScriptType">
                                  <a-select-option key="0" value="0">
                                    {{ $t("ISMScripts.ScriptAuto") }}</a-select-option>
                                    <a-select-option key="1" value="1">
                                      {{ $t("ISMScripts.ScriptHandle") }}</a-select-option>
                                    </a-select>
                                  </a-form-item>
                                </a-col>
                                <template v-if="0==ScriptType">
                                  <a-col span="8">
                                    <a-form-item :label="$t(&quot;ISMScripts.ScriptDelay&quot;)">
                                      <a-input autocomplete="autocomplete" v-decorator="[&quot;ScriptDelay&quot;,{rules:[{required:false,message:$t(&quot;ISMScripts.ScriptDelay&quot;),whitespace:true}]}]">
                                      </a-input>
                                    </a-form-item>
                                  </a-col>
                                </template>
                                <template v-else>
                                </template>
                              </a-row>
                              <a-row gutter="16">
                                <a-col span="24">
                                  <a-form-item>
                                    <span slot="label">
                                      {{ " "+$t("ISMScripts.ScriptContent")+"\xA0 " }}
                                      <a-tooltip :title="$t(&quot;status.tooltipFullscreen&quot;)">
                                        <a-icon type="fullscreen" @click="toggleEditorFullscreen">
                                        </a-icon>
                                      </a-tooltip>
                                    </span>
                                    <template v-if="isCharge">
                                      <code-editor :value="CodeContent" language="javascript" @input="changeTextarea">
                                      </code-editor>
                                    </template>
                                    <template v-else>
                                    </template>
                                    <template v-if="isFullscreen">
                                      <a-button class="fullscreen-btn" @click="toggleEditorFullscreen">
                                        退出全屏</a-button>
                                      </template>
                                      <template v-else>
                                      </template>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                                <a-row gutter="16">
                                  <a-col span="24">
                                    <a-form-item :label="$t(&quot;ISMScripts.ScriptDes&quot;)">
                                      <a-textarea autocomplete="autocomplete" v-decorator="[&quot;ScriptDes&quot;,{rules:[{required:true,message:$t(&quot;ISMScripts.ScriptDes&quot;),whitespace:true}]}]">
                                      </a-textarea>
                                    </a-form-item>
                                  </a-col>
                                </a-row>
                              </a-form>
                              <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                                <a-button :style="{marginRight:&quot;8px&quot;}" type="danger" @click="CheckScript">
                                  {{ $t("ISMScripts.ScriptCheck") }}</a-button>
                                  <template v-if="isEdit">
                                  </template>
                                  <template v-else>
                                    <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event145) => (AddScript())">
                                      {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                                    </template>
                                    <template v-if="isEdit">
                                      <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event147) => (EditScript())">
                                        {{ " "+$t("TaskPlan.TaskEdit")+" " }}</a-button>
                                      </template>
                                      <template v-else>
                                      </template>
                                      <a-button @click="onClose">
                                        {{ " "+$t("device.CancelButton")+" " }}</a-button>
                                      </div>
                                    </a-drawer>
                                  </a-card>
</template>

<script>import * as module_10 from "@/constants/modules/comp_6260.js";
import * as module_11 from "@/constants/modules/1d40.js";
import * as module_12 from "@/utils/modules/cf45.js";
import * as module_13 from "@/api/services/d21d.js";
import * as module_15 from "@/utils/modules/2877.js";
import * as __inline_6260 from "@/utils/modules/6260.js";
import * as __inline_d21d from "@/api/services/d21d.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_cfa9 from "@/constants/modules/cfa9.js";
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
      that: this,
      value: 1
    };
  },
  components: {
    codeEditor: module_10.a
  },
  authorize: {
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (param27) {
      return module_12.a(param27, "yyyy-MM-dd hh:mm:ss");
    },
    TaskPlanFilters: function (param29, param30) {
      for (var local31 = param29, local32 = "", local33 = (local31 = local31.split(" "))[5].split(","), local34 = 0; local34 < local33.length; local34++) for (var local35 = 0; local35 < param30.TaskExecPlanList.length; local35++) parseInt(local33[local34]) == param30.TaskExecPlanList[local35].value && (local32 = local32 + param30.$t(param30.TaskExecPlanList[local35].name) + ",");
      return local32 = local32 + local31[2] + ":" + local31[1] + ":" + local31[0];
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
      var local43 = document.querySelector(".CodeMirror");
      this.isFullscreen ? local43.classList.add("editor-fullscreen") : local43.classList.remove("editor-fullscreen");
    },
    chargeScriptType: function (param45) {
      this.ScriptType = param45;
    },
    changeTextarea: function (param47) {
      this.CodeContent = param47;
    },
    onClose: function () {
      this.addVisible = false;
    },
    doSysScript: function (param49) {
      var list50 = [],
        vm51 = this;
      list50.push(param49);
      var record52 = {
        Script: list50
      };
      module_11.c(record52).then(function (param57) {
        vm51.settingLoading = false;
        param57.data.code == 0 ? (vm51.$message.success(vm51.$t(param57.data.msg)), vm51.settingVisible = false) : vm51.$message.error(vm51.$t(param57.data.msg));
      }).catch(function (param59) {
        vm51.settingLoading = false;
        vm51.$message.error(vm51.$t("readData.SetFailed"));
      }).finally(function (param61) {
        vm51.settingLoading = false;
      });
    },
    DoDisableSysScript: function (param63, param64) {
      var vm65 = this,
        record66 = {
          uuid: param63,
          disable: void 0 === (param64 = param64 ? 0 : 1) ? 1 : param64
        };
      module_11.b(record66).then(function (param71) {
        vm65.settingLoading = false;
        param71.data.code == 200 ? (vm65.$message.success(vm65.$t("status.msgSuccess")), vm65.settingVisible = false, vm65.GetScriptList()) : vm65.$message.error(vm65.$t(param71.data.msg));
      }).catch(function (param73) {
        vm65.settingLoading = false;
        vm65.$message.error(vm65.$t("readData.SetFailed"));
      }).finally(function (param75) {
        vm65.settingLoading = false;
      });
    },
    GetScriptList: function () {
      var vm77 = this;
      this.dataSource = [];
      module_13.e().then(function (param79) {
        vm77.refIconLoading = false;
        param79.data.code == 200 ? (vm77.dataSource = param79.data.list, vm77.addVisible = false) : param79.data.code == 2001 ? vm77.$message.error(vm77.$t("displayModel.ModelExist"), 3) : param79.data.code == 2003 && vm77.$message.error(vm77.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var vm81 = this;
      this.PlanForm.validateFields(function (param83) {
        if (!param83) {
          var record84 = {
            ScriptName: vm81.PlanForm.getFieldValue("ScriptName"),
            Delay: parseInt(vm81.PlanForm.getFieldValue("ScriptDelay")),
            ScriptContent: vm81.CodeContent,
            ScriptType: parseInt(vm81.PlanForm.getFieldValue("ScriptType")),
            Description: vm81.PlanForm.getFieldValue("ScriptDes")
          };
          module_13.a(record84).then(function (param87) {
            param87.data.code == 2002 ? (vm81.GetScriptList(), vm81.addVisible = false, vm81.$message.success(vm81.$t("ISMScripts.ScriptAddSuccess"), 3)) : vm81.$message.error(vm81.$t("ISMScripts.ScriptAddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var vm89 = this;
      this.PlanForm.validateFields(function (param91) {
        if (!param91) {
          var record92 = {
            Uuid: vm89.EditUUid,
            data: {
              ScriptName: vm89.PlanForm.getFieldValue("ScriptName"),
              Delay: parseInt(vm89.PlanForm.getFieldValue("ScriptDelay")),
              ScriptContent: vm89.CodeContent,
              ScriptType: parseInt(vm89.PlanForm.getFieldValue("ScriptType")),
              Description: vm89.PlanForm.getFieldValue("ScriptDes")
            }
          };
          module_13.d(record92).then(function (param95) {
            param95.data.code == 200 ? (vm89.GetScriptList(), vm89.addVisible = false, vm89.$message.success(vm89.$t("ISMScripts.ScriptEditSuccess"), 3)) : vm89.$message.error(vm89.$t("ISMScripts.ScriptEditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (param97) {
      var vm98 = this;
      vm98.isCharge = false;
      this.isEdit = true;
      this.ScriptType = param97.ScriptType;
      this.addVisible = true;
      vm98.EditUUid = param97.ScriptUuid;
      vm98.CodeContent = param97.ScriptContent;
      setTimeout(function () {
        vm98.isCharge = true;
        vm98.PlanForm.setFieldsValue({
          ScriptName: param97.ScriptName,
          ScriptDelay: param97.Delay.toString(),
          ScriptType: param97.ScriptType,
          ScriptDes: param97.Description
        });
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetScriptList();
    },
    ChargeTaskContent: function (param101) {
      this.TaskContent = param101;
    },
    deleteRecord: function (param103) {
      var vm104 = this,
        record105 = {
          ScriptUuid: param103
        };
      module_13.c(record105).then(function (param109) {
        param109.data.code == 200 ? (vm104.GetScriptList(), vm104.addVisible = false, vm104.$message.success(vm104.$t("ISMScripts.ScriptDelSuccess"), 3)) : vm104.$message.error(vm104.$t("ISMScripts.ScriptDelFailed"), 3);
      });
    },
    CheckScript: function () {
      var vm111 = this,
        record112 = {
          Script: vm111.CodeContent
        };
      module_13.b(record112).then(function (param115) {
        param115.data.code < 0 ? vm111.$message.error(param115.data.msg, 3) : vm111.$message.success(vm111.$t("ISMScripts.ScriptCheckResult") + param115.data.msg, 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-7a570b72.css"></style>
