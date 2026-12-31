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

<script>import * as dateFormat from "@/utils/modules/DateFormat";
import * as dataTemplateApi from "@/api/services/DataTemplateApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
      componentContext: this,
      fieldValue: 1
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
      var componentInstanceSecondary = this;
      this.PlanForm.validateFields(function (currentValue) {
        if (!currentValue) {
          var templeteNameRecord = {
            TempleteName: componentInstanceSecondary.PlanForm.getFieldValue("TempleteName"),
            TempleteDes: componentInstanceSecondary.PlanForm.getFieldValue("TempleteDes"),
            TempleteType: 5
          };
          dataTemplateApi.addSystemDataTemplete(templeteNameRecord).then(function (responseSecondary) {
            responseSecondary.data.code == 2002 ? (componentInstanceSecondary.GetTempleteList(), componentInstanceSecondary.addVisible = false, componentInstanceSecondary.$message.success(componentInstanceSecondary.$t("ISMDataTemplete.AddSuccess"), 3)) : componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("ISMDataTemplete.AddFailed"), 3);
          });
        }
      });
    },
    EditScript: function () {
      var componentInstanceTertiary = this;
      this.PlanForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          var uuidRecord = {
            Uuid: componentInstanceTertiary.EditUUid,
            data: {
              TempleteName: componentInstanceTertiary.PlanForm.getFieldValue("TempleteName"),
              TempleteDes: componentInstanceTertiary.PlanForm.getFieldValue("TempleteDes")
            }
          };
          dataTemplateApi.editSystemDataTemplete(uuidRecord).then(function (responseTertiary) {
            responseTertiary.data.code == 200 ? (componentInstanceTertiary.GetTempleteList(), componentInstanceTertiary.addVisible = false, componentInstanceTertiary.$message.success(componentInstanceTertiary.$t("ISMDataTemplete.EditSuccess"), 3)) : componentInstanceTertiary.$message.error(componentInstanceTertiary.$t("ISMDataTemplete.EditFailed"), 3);
          });
        }
      });
    },
    GoToEdit: function (templeteUuidValue) {
      var componentInstanceQuaternary = this;
      componentInstanceQuaternary.isCharge = false;
      this.isEdit = true;
      this.addVisible = true;
      componentInstanceQuaternary.EditUUid = templeteUuidValue.TempleteUuid;
      componentInstanceQuaternary.CodeContent = templeteUuidValue.TempleteContent;
      setTimeout(function () {
        componentInstanceQuaternary.isCharge = true;
        componentInstanceQuaternary.PlanForm.setFieldsValue({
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
      var componentInstanceQuinary = this,
        templeteUuidRecord = {
          TempleteUuid: entryValue
        };
      dataTemplateApi.delSystemDataTemplete(templeteUuidRecord).then(function (responseQuaternary) {
        responseQuaternary.data.code == 200 ? (componentInstanceQuinary.GetTempleteList(), componentInstanceQuinary.addVisible = false, componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("ISMDataTemplete.DelSuccess"), 3)) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("ISMDataTemplete.DelFailed"), 3);
      });
    }
  }
};</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}}.editable-row-operations a{margin-right:8px}.ant-table-tbody>tr>td{padding:1px 1px}.ant-form-item{margin-bottom:5px}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}.DataType::-webkit-scrollbar{width:4px;height:4px}.DataType::-webkit-scrollbar-thumb{border-radius:10px;background-color:skyblue;background-image:-webkit-linear-gradient(45deg,rgba(255,255,255,.2) 25%,transparent 0,transparent 50%,rgba(255,255,255,.2) 0,rgba(255,255,255,.2) 75%,transparent 0,transparent)}.DataType::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 5px rgba(0,0,0,.2);box-shadow:inset 0 0 5px rgba(0,0,0,.2);background:#ededed;border-radius:10px}
</style>

