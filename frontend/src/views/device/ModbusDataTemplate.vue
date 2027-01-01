<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event) => { addVisible=true,isEdit=false; }">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="TempleteName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #action="slotScope, slotData">
              <div>
                <a style="color: #13C2C2" @click="GoToEdit(slotData)">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t('dataModel.modelDetail') }}</a>
                  |
                  <router-link style="color: darkorange" :to="'/DataPush/ModbusTempleteData/'.concat(slotData.TempleteUuid)">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t('dataModel.DLT645Model.DataList') }}</router-link>
                    |
                    <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.TempleteUuid)">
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
              <a-drawer :title="isEdit?$t('ISMDataTemplete.editData'):$t('ISMDataTemplete.addData')" :width="800" :visible="addVisible" :body-style="{paddingBottom:'80px'}" @close="onClose">
                <a-form :form="PlanForm" layout="vertical">
                  <a-row :gutter="16">
                    <a-col :span="24">
                      <a-form-item :label="$t('ISMDataTemplete.TempleteName')">
                        <a-input autocomplete="autocomplete" v-decorator="['TempleteName',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteName'),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                  <a-row :gutter="16">
                    <a-col :span="24">
                      <a-form-item :label="$t('ISMDataTemplete.TempleteDes')">
                        <a-input autocomplete="autocomplete" v-decorator="['TempleteDes',{rules:[{required:true,message:$t('ISMDataTemplete.TempleteDes'),whitespace:true}]}]">
                        </a-input>
                      </a-form-item>
                    </a-col>
                  </a-row>
                </a-form>
                <div :style="{position:'absolute',right:0,bottom:0,width:'100%',borderTop:'1px solid #e9e9e9',padding:'10px 16px',background:'#fff',textAlign:'right',zIndex:1}">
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
import * as dateFormat from "@/utils/modules/DateFormat";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
export default defineLooseComponent({
  name: "ModbusTcpDataTemplete",
  data: function(this: any) {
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
      componentContext: this,
      fieldValue: 1
    };
  },
  components: {},
  authorize: {
    deleteRecord: "delete"
  },
  filters: {
    formatDate: function(this: any, itemValue?: any) {
      return dateFormat.formatDateTimeValue(itemValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  mounted: function(this: any) {
    this.GetTempleteList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.GetTempleteList();
    this._hasBeenActivated = true;
  },
  created: function(this: any) {},
  methods: {
    onClose: function(this: any) {
      this.addVisible = false;
    },
    GetTempleteList: function(this: any) {
      var componentInstance = this;
      this.dataSource = [];
      dataTemplateApi.getSystemDataTemplete().then(function(this: any, response?: any) {
        if (componentInstance.refIconLoading = false, response.data.code == 200) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) response.data.list[numericValue].TempleteType == 5 && componentInstance.dataSource.push(response.data.list[numericValue]);
          componentInstance.addVisible = false;
        } else response.data.code == 2001 ? componentInstance.$message.error(componentInstance.$t("displayModel.ModelExist"), 3) : response.data.code == 2003 && componentInstance.$message.error(componentInstance.$t("displayModel.AddModelFailed"), 3);
      });
    },
    AddScript: function(this: any) {
      var componentInstanceSecondary = this;
      this.PlanForm.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          var templeteNameRecord: Record<string, any> = {
            TempleteName: componentInstanceSecondary.PlanForm.getFieldValue("TempleteName"),
            TempleteDes: componentInstanceSecondary.PlanForm.getFieldValue("TempleteDes"),
            TempleteType: 5
          };
          dataTemplateApi.addSystemDataTemplete(templeteNameRecord).then(function(this: any, responseSecondary?: any) {
            responseSecondary.data.code == 2002 ? (componentInstanceSecondary.GetTempleteList(), componentInstanceSecondary.addVisible = false, componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("ISMDataTemplete.AddSuccess"), 3)) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function(this: any) {
      var componentInstanceTertiary = this;
      this.PlanForm.validateFields(function(this: any, fieldValue?: any) {
        if (!fieldValue) {
          var uuidRecord: Record<string, any> = {
            Uuid: componentInstanceTertiary.EditUUid,
            data: {
              TempleteName: componentInstanceTertiary.PlanForm.getFieldValue("TempleteName"),
              TempleteDes: componentInstanceTertiary.PlanForm.getFieldValue("TempleteDes")
            }
          };
          dataTemplateApi.editSystemDataTemplete(uuidRecord).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 200 ? (componentInstanceTertiary.GetTempleteList(), componentInstanceTertiary.addVisible = false, componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("ISMDataTemplete.EditSuccess"), 3)) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function(this: any, templeteUuidValue?: any) {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      componentInstanceQuaternary.EditUUid = templeteUuidValue.TempleteUuid;
      componentInstanceQuaternary.CodeContent = templeteUuidValue.TempleteContent;
      setTimeout(function(this: any) {
        componentInstanceQuaternary.isCharge = true;
        componentInstanceQuaternary.PlanForm.setFieldsValue({
          TempleteName: templeteUuidValue.TempleteName,
          TempleteDes: templeteUuidValue.TempleteDes
        });
      }, 200);
    },
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.GetTempleteList();
    },
    deleteRecord: function(this: any, entryValue?: any) {
      var componentInstanceQuinary = this,
        templeteUuidRecord: Record<string, any> = {
          TempleteUuid: entryValue
        };
      dataTemplateApi.delSystemDataTemplete(templeteUuidRecord).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 200 ? (componentInstanceQuinary.GetTempleteList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("ISMDataTemplete.DelSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
});
</script>
<style src="@/styles/views/device/ModbusDataTemplate.css"></style>

