<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event127) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event129) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="TempleteName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event139, event140) in columns">
            <template>
              <span :key="event140">
                {{ $t(event139.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <a style="color: #13C2C2" @click="(event135) => (GoToEdit(slotIndex))">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</a>
                  |
                  <router-link :to="&quot;/DataPush/ModbusTempleteData/&quot;.concat(slotIndex.TempleteUuid)" style="color: darkorange">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t("dataModel.DLT645Model.DataList") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event137) => (deleteRecord(slotIndex.TempleteUuid))">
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
                      <a-form-item :label="$t(&quot;ISMDataTemplete.TempleteDes&quot;)">
                        <a-input autocomplete="autocomplete" v-decorator="[&quot;TempleteDes&quot;,{rules:[{required:true,message:$t(&quot;ISMDataTemplete.TempleteDes&quot;),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                </a-form>
                <div :style="{position:&quot;absolute&quot;,right:0,bottom:0,width:&quot;100%&quot;,borderTop:&quot;1px solid #e9e9e9&quot;,padding:&quot;10px 16px&quot;,background:&quot;#fff&quot;,textAlign:&quot;right&quot;,zIndex:1}">
                  <template v-if="isEdit">
                  </template>
                  <template v-else>
                    <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event143) => (AddScript())">
                      {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                    </template>
                    <template v-if="isEdit">
                      <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event145) => (EditScript())">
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

<script>import * as module_74 from "@/utils/modules/cf45.js";
import * as module_75 from "@/api/services/8851.js";
import * as module_77 from "@/utils/modules/2877.js";
import * as __inline_8851 from "@/api/services/8851.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_93e5 from "@/constants/modules/93e5.js";
export default {
  name: "ModbusTcpDataTemplete",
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
        width: "15%",
        slotName: "ISMDataTemplete.TempleteName",
        scopedSlots: {
          customRender: "TempleteName",
          title: "ISMDataTemplete.TempleteName"
        },
        dataIndex: "TempleteName"
      }, {
        slotName: "ISMDataTemplete.TempleteDes",
        width: "40%",
        scopedSlots: {
          customRender: "TempleteDes",
          title: "ISMDataTemplete.TempleteDes"
        },
        dataIndex: "TempleteDes"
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
  components: {},
  authorize: {
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function (param87) {
      return module_74.a(param87, "yyyy-MM-dd hh:mm:ss");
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
    onClose: function () {
      this.addVisible = false;
    },
    GetTempleteList: function () {
      var vm89 = this;
      this.dataSource = [];
      module_75.d().then(function (param91) {
        if (vm89.refIconLoading = false, param91.data.code == 200) {
          for (var local92 = 0; local92 < param91.data.list.length; local92++) param91.data.list[local92].TempleteType == 5 && vm89.dataSource.push(param91.data.list[local92]);
          vm89.addVisible = false;
        } else param91.data.code == 2001 ? vm89.$message.error(vm89.$t("displayModel.ModelExist"), 3) : param91.data.code == 2003 && vm89.$message.error(vm89.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var vm95 = this;
      this.PlanForm.validateFields(function (param97) {
        if (!param97) {
          var record98 = {
            TempleteName: vm95.PlanForm.getFieldValue("TempleteName"),
            TempleteDes: vm95.PlanForm.getFieldValue("TempleteDes"),
            TempleteType: 5
          };
          module_75.a(record98).then(function (param101) {
            param101.data.code == 2002 ? (vm95.GetTempleteList(), vm95.addVisible = false, vm95.$message.success(vm95.$t("ISMDataTemplete.AddSuccess"), 3)) : vm95.$message.error(vm95.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var vm103 = this;
      this.PlanForm.validateFields(function (param105) {
        if (!param105) {
          var record106 = {
            Uuid: vm103.EditUUid,
            data: {
              TempleteName: vm103.PlanForm.getFieldValue("TempleteName"),
              TempleteDes: vm103.PlanForm.getFieldValue("TempleteDes")
            }
          };
          module_75.c(record106).then(function (param109) {
            param109.data.code == 200 ? (vm103.GetTempleteList(), vm103.addVisible = false, vm103.$message.success(vm103.$t("ISMDataTemplete.EditSuccess"), 3)) : vm103.$message.error(vm103.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (param111) {
      var vm112 = this;
      vm112.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      vm112.EditUUid = param111.TempleteUuid;
      vm112.CodeContent = param111.TempleteContent;
      setTimeout(function () {
        vm112.isCharge = true;
        vm112.PlanForm.setFieldsValue({
          TempleteName: param111.TempleteName,
          TempleteDes: param111.TempleteDes
        });
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetTempleteList();
    },
    deleteRecord: function (param115) {
      var vm116 = this,
        record117 = {
          TempleteUuid: param115
        };
      module_75.b(record117).then(function (param121) {
        param121.data.code == 200 ? (vm116.GetTempleteList(), vm116.addVisible = false, vm116.$message.success(vm116.$t("ISMDataTemplete.DelSuccess"), 3)) : vm116.$message.error(vm116.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4b4cd997.css"></style>
<style src="@/styles/chunks/chunk-f5ca547c.css"></style>
