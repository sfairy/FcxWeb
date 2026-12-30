<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(clickEvent) => { addVisible=true,isEdit=false; }">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(clickEvent2) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="TempleteName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(vforEvent, vforEvent2) in columns">
            <template>
              <span :key="vforEvent2">
                {{ $t(vforEvent.slotName) }}</span>
              </template>
            </template>
            <template #action="slotScope">
              <div>
                <a style="color: #13C2C2" @click="(clickEvent3) => (GoToEdit(slotData))">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</a>
                  |
                  <router-link :to="'/DataPush/ModbusTempleteData/'.concat(slotData.TempleteUuid)" style="color: darkorange">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t("dataModel.DLT645Model.DataList") }}</router-link>
                    |
                    <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent) => (deleteRecord(slotData.TempleteUuid))">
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
              <a-drawer :title="isEdit?$t('ISMDataTemplete.editData'):$t('ISMDataTemplete.addData')" width="800" :visible="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                <a-form :form="PlanForm" layout="vertical">
                  <a-row gutter="16">
                    <a-col span="24">
                      <a-form-item :label="$t('ISMDataTemplete.TempleteName')">
                        <a-input autocomplete="autocomplete" v-decorator="['TempleteName',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteName'),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                  <a-row gutter="16">
                    <a-col span="24">
                      <a-form-item :label="$t('ISMDataTemplete.TempleteDes')">
                        <a-input autocomplete="autocomplete" v-decorator="['TempleteDes',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteDes'),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                </a-form>
                <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
                  <template v-if="isEdit">
                  </template>
                  <template v-else>
                    <a-button :style="{marginRight:'8px'}" type="primary" @click="(clickEvent4) => (AddScript())">
                      {{ " "+$t("TaskPlan.TaskAdd")+" " }}</a-button>
                    </template>
                    <template v-if="isEdit">
                      <a-button :style="{marginRight:'8px'}" type="primary" @click="(clickEvent5) => (EditScript())">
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

<script>import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as dataTemplateApi from "@/api/services/dataTemplateApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    formatDate: function (itemValue) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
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
      var componentInstance = this;
      this.dataSource = [];
      dataTemplateApi.getSystemDataTemplete().then(function (response) {
        if (componentInstance.refIconLoading = false, response.data.code == 200) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].TempleteType == 5 && componentInstance.dataSource.push(response.data.list[numericValue]);
          componentInstance.addVisible = false;
        } else response.data.code == 2001 ? componentInstance.$message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && componentInstance.$message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function () {
      var componentInstance2 = this;
      this.PlanForm.validateFields(function (currentValue) {
        if (!currentValue) {
          var templeteNameRecord = {
            TempleteName: componentInstance2.PlanForm.getFieldValue("TempleteName"),
            TempleteDes: componentInstance2.PlanForm.getFieldValue("TempleteDes"),
            TempleteType: 5
          };
          dataTemplateApi.addSystemDataTemplete(templeteNameRecord).then(function (response2) {
            response2.data.code == 2002 ? (componentInstance2.GetTempleteList(), componentInstance2.addVisible = false, componentInstance2.$message.success(componentInstance2.$t("ISMDataTemplete.AddSuccess"), 3)) : componentInstance2.$message.error(componentInstance2.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var componentInstance3 = this;
      this.PlanForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var uuidRecord = {
            Uuid: componentInstance3.EditUUid,
            data: {
              TempleteName: componentInstance3.PlanForm.getFieldValue("TempleteName"),
              TempleteDes: componentInstance3.PlanForm.getFieldValue("TempleteDes")
            }
          };
          dataTemplateApi.editSystemDataTemplete(uuidRecord).then(function (response3) {
            response3.data.code == 200 ? (componentInstance3.GetTempleteList(), componentInstance3.addVisible = false, componentInstance3.$message.success(componentInstance3.$t("ISMDataTemplete.EditSuccess"), 3)) : componentInstance3.$message.error(componentInstance3.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (templeteUuidValue) {
      var componentInstance4 = this;
      componentInstance4.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      componentInstance4.EditUUid = templeteUuidValue.TempleteUuid;
      componentInstance4.CodeContent = templeteUuidValue.TempleteContent;
      setTimeout(function () {
        componentInstance4.isCharge = true;
        componentInstance4.PlanForm.setFieldsValue({
          TempleteName: templeteUuidValue.TempleteName,
          TempleteDes: templeteUuidValue.TempleteDes
        });
      }, 200);
    },
    refresh: function () {
      this.refIconLoading = true;
      this.GetTempleteList();
    },
    deleteRecord: function (entryValue) {
      var componentInstance5 = this,
        templeteUuidRecord = {
          TempleteUuid: entryValue
        };
      dataTemplateApi.delSystemDataTemplete(templeteUuidRecord).then(function (response4) {
        response4.data.code == 200 ? (componentInstance5.GetTempleteList(), componentInstance5.addVisible = false, componentInstance5.$message.success(componentInstance5.$t("ISMDataTemplete.DelSuccess"), 3)) : componentInstance5.$message.error(componentInstance5.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-4b4cd997.css"></style>
<style src="@legacy-styles/chunks/chunk-f5ca547c.css"></style>
