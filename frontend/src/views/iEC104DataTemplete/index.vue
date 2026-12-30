<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event63) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event65) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="TempleteName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event75, event76) in columns">
            <template>
              <span :key="event76">
                {{ $t(event75.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <a style="color: #13C2C2" @click="(event71) => (GoToEdit(slotIndex))">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</a>
                  |
                  <router-link :to="&quot;/DataPush/IEC104TempleteData/&quot;.concat(slotIndex.TempleteUuid)" style="color: darkorange">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t("dataModel.DLT645Model.DataList") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event73) => (deleteRecord(slotIndex.TempleteUuid))">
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
                    <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event79) => (AddScript())">
                      {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                    </template>
                    <template v-if="isEdit">
                      <a-button :style="{marginRight:&quot;8px&quot;}" type="primary" @click="(event81) => (EditScript())">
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

<script>import * as module_10 from "@/utils/modules/cf45.js";
import * as module_11 from "@/api/services/8851.js";
import * as module_13 from "@/utils/modules/2877.js";
import * as __inline_8851 from "@/api/services/8851.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_fd9e from "@/constants/modules/fd9e.js";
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
        slotName: "ISMDataTemplete.TempleteDes",
        width: "30%",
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
    formatDate: function (param23) {
      return module_10.a(param23, "yyyy-MM-dd hh:mm:ss");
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
      var vm25 = this;
      this.dataSource = [];
      module_11.d().then(function (param27) {
        if (vm25.refIconLoading = false, param27.data.code == 200) {
          for (var local28 = 0; local28 < param27.data.list.length; local28++) param27.data.list[local28].TempleteType == 4 && vm25.dataSource.push(param27.data.list[local28]);
          vm25.addVisible = false;
        } else param27.data.code == 2001 ? vm25.$message.error(vm25.$t("displayModel.ModelExist"), 3) : param27.data.code == 2003 && vm25.$message.error(vm25.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var vm31 = this;
      this.PlanForm.validateFields(function (param33) {
        if (!param33) {
          var record34 = {
            TempleteName: vm31.PlanForm.getFieldValue("TempleteName"),
            TempleteDes: vm31.PlanForm.getFieldValue("TempleteDes"),
            TempleteType: 4
          };
          module_11.a(record34).then(function (param37) {
            param37.data.code == 2002 ? (vm31.GetTempleteList(), vm31.addVisible = false, vm31.$message.success(vm31.$t("ISMDataTemplete.AddSuccess"), 3)) : vm31.$message.error(vm31.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var vm39 = this;
      this.PlanForm.validateFields(function (param41) {
        if (!param41) {
          var record42 = {
            Uuid: vm39.EditUUid,
            data: {
              TempleteName: vm39.PlanForm.getFieldValue("TempleteName"),
              TempleteDes: vm39.PlanForm.getFieldValue("TempleteDes")
            }
          };
          module_11.c(record42).then(function (param45) {
            param45.data.code == 200 ? (vm39.GetTempleteList(), vm39.addVisible = false, vm39.$message.success(vm39.$t("ISMDataTemplete.EditSuccess"), 3)) : vm39.$message.error(vm39.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (param47) {
      var vm48 = this;
      vm48.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      vm48.EditUUid = param47.TempleteUuid;
      vm48.CodeContent = param47.TempleteContent;
      setTimeout(function () {
        vm48.isCharge = true;
        vm48.PlanForm.setFieldsValue({
          TempleteName: param47.TempleteName,
          TempleteDes: param47.TempleteDes
        });
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetTempleteList();
    },
    deleteRecord: function (param51) {
      var vm52 = this,
        record53 = {
          TempleteUuid: param51
        };
      module_11.b(record53).then(function (param57) {
        param57.data.code == 200 ? (vm52.GetTempleteList(), vm52.addVisible = false, vm52.$message.success(vm52.$t("ISMDataTemplete.DelSuccess"), 3)) : vm52.$message.error(vm52.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-10f08b93.css"></style>
<style src="@/styles/chunks/chunk-939d2f42.css"></style>
