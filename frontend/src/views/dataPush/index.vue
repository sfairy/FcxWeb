<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event273) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event275) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="TempleteName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event287, event288) in columns">
            <template>
              <span :key="event288">
                {{ $t(event287.slotName) }}</span>
              </template>
            </template>
            <template #TempleteContent="slotProps">
              <div>
                <span>
                  {{ truncateString(slotProps,0,120) }}
                  <template v-if="slotProps.length>120">
                    <span>
                      .....</span>
                    </template>
                    <template v-else>
                    </template>
                  </span>
                </div>
              </template>
              <template #action="slotProps">
                <div>
                  <a style="color: #13C2C2" @click="(event283) => (GoToEdit(slotIndex))">
                    <a-icon type="edit">
                    </a-icon>
                    {{ $t("dataModel.modelDetail") }}</a>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event285) => (deleteRecord(slotIndex.TempleteUuid))">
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
              <a-drawer :title="isEdit?$t(&quot;ISMDataTemplete.editData&quot;):$t(&quot;ISMDataTemplete.addData&quot;)" width="800" :visible="addVisible" :body-style="{paddingBottom:&quot;80px&quot;}" @close="onClose">
                <a-form :form="PlanForm" layout="vertical">
                  <a-row gutter="16">
                    <a-col span="24">
                      <a-form-item :label="$t(&quot;ISMDataTemplete.TempleteName&quot;)">
                        <a-input autocomplete="autocomplete" v-decorator="[&quot;TempleteName&quot;,{rules:[{required:true,message:$t(&quot;ISMDataTemplete.TempleteName&quot;),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                  <a-row gutter="16">
                    <a-col span="24">
                      <a-form-item :label="$t(&quot;ISMDataTemplete.TempleteContent&quot;)">
                        <template v-if="isCharge">
                          <code-editor dHeight="500" :value="CodeContent" language="javascript" @input="changeTextarea">
                          </code-editor>
                        </template>
                        <template v-else>
                        </template>
                      </a-form-item>
                    </a-col>
                  </a-row>
                </a-form>
                <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                  <template v-if="isEdit">
                  </template>
                  <template v-else>
                    <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event291) => (AddScript())">
                      {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                    </template>
                    <template v-if="isEdit">
                      <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event293) => (EditScript())">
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

<script>import * as module_210 from "@/constants/modules/comp_6260.js";
import * as module_211 from "@/utils/modules/cf45.js";
import * as module_212 from "@/api/services/8851.js";
import * as module_214 from "@/utils/modules/2877.js";
import * as __inline_6260 from "@/utils/modules/6260.js";
import * as __inline_d21d from "@/api/services/d21d.js";
import * as __inline_8851 from "@/api/services/8851.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_cbcf from "@/constants/modules/cbcf.js";
export default {
  name: "DataTemplete",
  data: function () {
    return {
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
        slotName: "ISMDataTemplete.TempleteName",
        scopedSlots: {
          customRender: "TempleteName",
          title: "ISMDataTemplete.TempleteName"
        },
        dataIndex: "TempleteName"
      }, {
        slotName: "ISMDataTemplete.TempleteContent",
        width: "40%",
        scopedSlots: {
          customRender: "TempleteContent",
          title: "ISMDataTemplete.TempleteContent"
        },
        dataIndex: "TempleteContent"
      }, {
        width: "10%",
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
    codeEditor: module_210.a
  },
  authorize: {
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (param225) {
      return module_211.a(param225, "yyyy-MM-dd hh:mm:ss");
    }
  },
  mounted: function () {
    this.GetTempleteList();
  },
  activated: function () {
    this._hasBeenActivated && this.GetTempleteList();
    this._hasBeenActivated = true;
  },
  created: function () {},
  methods: {
    truncateString: function (param227, param228, param229) {
      return param227.substring(param228, param229);
    },
    changeTextarea: function (param233) {
      this.CodeContent = param233;
    },
    onClose: function () {
      this.addVisible = false;
    },
    GetTempleteList: function () {
      var vm235 = this;
      this.dataSource = [];
      module_212.d().then(function (param237) {
        if (vm235.refIconLoading = false, param237.data.code == 200) {
          for (var local238 = 0; local238 < param237.data.list.length; local238++) param237.data.list[local238].TempleteType != 1 && param237.data.list[local238].TempleteType != 0 || vm235.dataSource.push(param237.data.list[local238]);
          vm235.addVisible = false;
        } else param237.data.code == 2001 ? vm235.$message.error(vm235.$t("displayModel.ModelExist"), 3) : param237.data.code == 2003 && vm235.$message.error(vm235.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var vm241 = this;
      this.PlanForm.validateFields(function (param243) {
        if (!param243) {
          var record244 = {
            TempleteName: vm241.PlanForm.getFieldValue("TempleteName"),
            TempleteContent: vm241.CodeContent,
            TempleteType: 1
          };
          module_212.a(record244).then(function (param247) {
            param247.data.code == 2002 ? (vm241.GetTempleteList(), vm241.addVisible = false, vm241.$message.success(vm241.$t("ISMDataTemplete.AddSuccess"), 3)) : vm241.$message.error(vm241.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var vm249 = this;
      this.PlanForm.validateFields(function (param251) {
        if (!param251) {
          var record252 = {
            Uuid: vm249.EditUUid,
            data: {
              TempleteName: vm249.PlanForm.getFieldValue("TempleteName"),
              TempleteContent: vm249.CodeContent
            }
          };
          module_212.c(record252).then(function (param255) {
            param255.data.code == 200 ? (vm249.GetTempleteList(), vm249.addVisible = false, vm249.$message.success(vm249.$t("ISMDataTemplete.EditSuccess"), 3)) : vm249.$message.error(vm249.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (param257) {
      var vm258 = this;
      vm258.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      vm258.EditUUid = param257.TempleteUuid;
      vm258.CodeContent = param257.TempleteContent;
      setTimeout(function () {
        vm258.isCharge = true;
        vm258.PlanForm.setFieldsValue({
          TempleteName: param257.TempleteName
        });
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetTempleteList();
    },
    deleteRecord: function (param261) {
      var vm262 = this,
        record263 = {
          TempleteUuid: param261
        };
      module_212.b(record263).then(function (param267) {
        param267.data.code == 200 ? (vm262.GetTempleteList(), vm262.addVisible = false, vm262.$message.success(vm262.$t("ISMDataTemplete.DelSuccess"), 3)) : vm262.$message.error(vm262.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-19ce8902.css"></style>
