<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="addModel">
      {{ $t('dataModel.RESTFulData.AddModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="key" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #no="slotScope, slotData, slotPosition">
              {{ slotPosition+1 }}</template>
              <template #OPCUAConnectType="slotScope">
                <div>
                  <template v-if="1==slotScope">
                    <span>
                      {{ $t('dataModel.opcuaModel.connectionTcp') }}</span>
                    </template>
                    <template v-else>
                      <template v-if="2==slotScope">
                        <span>
                          {{ $t('dataModel.opcuaModel.connectionHttps') }}</span>
                        </template>
                      </template>
                    </div>
                  </template>
                  <template #OPCUAAuthModes="slotScope">
                    <div>
                      <template v-if="1==slotScope">
                        <span>
                          {{ $t('dataModel.opcuaModel.AuthenticationAnonymous') }}</span>
                        </template>
                        <template v-else>
                          <template v-if="2==slotScope">
                            <span>
                              {{ $t('dataModel.opcuaModel.AuthenticationUserPassword') }}</span>
                            </template>
                            <template v-else>
                              <template v-if="3==slotScope">
                                <span>
                                  {{ $t('dataModel.opcuaModel.AuthenticationCertificate') }}</span>
                                </template>
                              </template>
                            </template>
                          </div>
                        </template>
                        <template #action="slotScope, slotData">
                          <div>
                            <router-link style="color: #13C2C2" to="" @click.native="GoToEdit(slotData)">
                              <a-icon type="edit">
                              </a-icon>
                              {{ $t('dataModel.modelDetail') }}</router-link>
                              |
                              <router-link style="color: darkorange" :to="'/DeviceModel/VirtualDeviceData/'.concat(slotData.key)">
                                <a-icon type="unordered-list">
                                </a-icon>
                                {{ $t('dataModel.opcuaModel.NodeIDConfig') }}</router-link>
                                |
                                <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="deleteRecord(slotData.key)">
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
                          <a-modal :title="IsEdit?$t('dataModel.RESTFulData.EditModel'):$t('dataModel.RESTFulData.AddModel')" v-model="AddVisible" @ok="onAddSubmit">
                            <a-form :form="RESTFulForm" :label-col="{span:6}" :wrapper-col="{span:15}">
                              <a-alert style="margin-bottom: 24px" type="error" :closable="true" :message="error" showIcon="" v-show="error">
                              </a-alert>
                              <a-form-item :label="$t('dataModel.RESTFulData.ModelName')">
                                <a-input autocomplete="autocomplete" v-decorator="['name',{rules:[{required:true,message:$t('dataModel.static.DataName'),whitespace:true}]}]">
                                </a-input>
                              </a-form-item>
                              <a-form-item :label="$t('device.deviceConfigurationModelName')">
                                <a-select v-decorator="['configurationModel',{rules:[{required:false,message:$t('device.deviceConfigurationModelName')}]}]" @select="GetDisplayPage">
                                  <template v-for="(item, index) in configurationModel">
                                    <a-select-option :value="item.uuid" :key="index">
                                      {{ item.name }}</a-select-option>
                                    </template>
                                  </a-select>
                                </a-form-item>
                                <a-form-item :label="$t('device.deviceConfigurationPageName')">
                                  <a-select v-decorator="['configurationPageUUID',{rules:[{required:false,message:$t('device.deviceConfigurationPageName')}]}]">
                                    <template v-for="(item, index) in displayPageList">
                                      <a-select-option :value="item.value" :key="index">
                                        {{ item.label }}</a-select-option>
                                      </template>
                                    </a-select>
                                  </a-form-item>
                                  <a-form-item :label="$t('dataModel.static.DataDec')">
                                    <Mtextarea rows="4" :showWordLimit="true" :maxLength="100" :autoSize="false" v-decorator="['description',{rules:[{required:true,message:$t('dataModel.static.DataDec')}]}]" v-model="textAreValue">
                                    </Mtextarea>
                                  </a-form-item>
                                </a-form>
                              </a-modal>
                            </a-card>
</template>

<script>import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as virtualDeviceApi from "@/api/services/VirtualDeviceApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
export default {
  name: "VirtualDeviceModel",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      RESTFulForm: this.$form.createForm(this),
      AddVisible: false,
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        width: "10%",
        slotName: "dataModel.modelTableIndex",
        scopedSlots: {
          customRender: "no",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "no"
      }, {
        width: "20%",
        slotName: "dataModel.modelName",
        scopedSlots: {
          customRender: "modelName",
          title: "dataModel.modelName"
        },
        dataIndex: "modelName"
      }, {
        slotName: "dataModel.modelDec",
        width: "40%",
        scopedSlots: {
          customRender: "modelDec",
          title: "dataModel.modelDec"
        },
        dataIndex: "modelDec"
      }, {
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      configurationModel: [],
      displayPageList: [],
      IsEdit: false,
      EditUuid: "",
      selectedRows: [],
      textAreValue: "",
      error: ""
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  components: {
    Mtextarea: TextareaWithCountComponent
  },
  mounted: function () {},
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function () {
    this.getConfigurationModel();
    this.dataSource = [];
    this.getModelList();
  },
  methods: {
    addModel: function () {
      this.AddVisible = true;
      this.IsEdit = false;
      this.EditUuid = "";
      this.textAreValue = "";
      this.RESTFulForm.setFieldsValue({
        name: "",
        description: "",
        configurationModel: "",
        configurationPageUUID: ""
      });
    },
    GoToEdit: function (recordItem) {
      var componentInstance = this;
      componentInstance.AddVisible = true;
      "" != recordItem.configUid && this.GetDisplayPage(recordItem.configUid);
      setTimeout(function () {
        componentInstance.IsEdit = true;
        componentInstance.EditUuid = recordItem.key;
        componentInstance.textAreValue = recordItem.modelDec;
        componentInstance.RESTFulForm.setFieldsValue({
          name: recordItem.modelName,
          description: recordItem.modelDec,
          configurationModel: recordItem.configUid,
          configurationPageUUID: recordItem.PageUUID
        });
      }, 500);
    },
    GetDisplayPage: function (itemValue) {
      var muidRecord = {
          muid: itemValue
        },
        componentInstanceSecondary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response) {
        if (componentInstanceSecondary.displayPageList = [], response.data.code == 0) {
          var layerValue = response.data.layer;
          if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
            var resultRecord = {};
            resultRecord.label = layerValue[numericValue].PageName;
            resultRecord.value = layerValue[numericValue].PageId;
            resultRecord.pageType = layerValue[numericValue].PageType;
            resultRecord.pageModelUuid = layerValue[numericValue].modelId;
            componentInstanceSecondary.displayPageList.push(resultRecord);
          }
        }
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var componentInstanceTertiary = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (responseSecondary) {
        var resultRecordSecondary = {};
        if (null != responseSecondary.data.list) {
          for (var numericValueSecondary = 0; numericValueSecondary < responseSecondary.data.list.length; numericValueSecondary++) {
            resultRecordSecondary.name = responseSecondary.data.list[numericValueSecondary].name;
            resultRecordSecondary.description = responseSecondary.data.list[numericValueSecondary].description;
            resultRecordSecondary.uuid = responseSecondary.data.list[numericValueSecondary].displayUid;
            componentInstanceTertiary.configurationModel.push(resultRecordSecondary);
            resultRecordSecondary = {};
          }
        }
      });
    },
    onAddSubmit: function (event) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      var componentInstanceQuinary = this;
      this.IsEdit ? this.RESTFulForm.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var uuidRecord = {
            uuid: componentInstanceQuinary.EditUuid,
            data: {
              name: componentInstanceQuaternary.RESTFulForm.getFieldValue("name"),
              dec: componentInstanceQuaternary.RESTFulForm.getFieldValue("description"),
              configUid: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationPageUUID"),
              type: 480
            }
          };
          virtualDeviceApi.editVirtualDeviceModel(uuidRecord).then(function (responseTertiary) {
            componentInstanceQuinary.messageShowLoad = false;
            responseTertiary.data.code == 200 ? componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
            componentInstanceQuinary.getModelList();
            componentInstanceQuinary.AddVisible = false;
          }).catch(function () {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RESTFulForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          componentInstanceQuaternary.logging = true;
          var entityRecord = {
            name: componentInstanceQuaternary.RESTFulForm.getFieldValue("name"),
            dec: componentInstanceQuaternary.RESTFulForm.getFieldValue("description"),
            configUid: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationModel"),
            PageUUID: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationPageUUID"),
            type: 480
          };
          virtualDeviceApi.addVirtualDeviceModel(entityRecord).then(function (responseQuaternary) {
            componentInstanceQuinary.messageShowLoad = false;
            responseQuaternary.data.code == 2002 && componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.modelAddSuccess"), 3);
            componentInstanceQuinary.AddVisible = false;
            componentInstanceQuinary.getModelList();
          }).catch(function () {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    refresh: function () {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function () {
      this.dataSource = [];
      var componentInstanceSenary = this;
      this.messageShowLoad = true;
      virtualDeviceApi.getVirtualDeviceModelList({
        type: 480
      }).then(function (responseQuinary) {
        var resultRecordTertiary = {};
        if (componentInstanceSenary.refIconLoading = false, componentInstanceSenary.messageShowLoad = false, null != responseQuinary.data.list) {
          for (var numericValueTertiary = 0; numericValueTertiary < responseQuinary.data.list.length; numericValueTertiary++) {
            resultRecordTertiary.key = responseQuinary.data.list[numericValueTertiary].uuid;
            resultRecordTertiary.no = numericValueTertiary + 1;
            resultRecordTertiary.modelName = responseQuinary.data.list[numericValueTertiary].name;
            resultRecordTertiary.modelDec = responseQuinary.data.list[numericValueTertiary].dec;
            resultRecordTertiary.configUid = responseQuinary.data.list[numericValueTertiary].configUid;
            resultRecordTertiary.PageUUID = responseQuinary.data.list[numericValueTertiary].PageUUID;
            componentInstanceSenary.dataSource.push(resultRecordTertiary);
            resultRecordTertiary = {};
          }
        }
      }).catch(function () {
        componentInstanceSenary.messageShowLoad = false;
        componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (entryValue) {
      var uuidRecordSecondary = {
          uuid: entryValue
        },
        componentInstanceSeptenary = this;
      virtualDeviceApi.delVirtualDeviceModel(uuidRecordSecondary).then(function (responseSenary) {
        responseSenary.data.code == 200 ? (componentInstanceSeptenary.dataSource = componentInstanceSeptenary.dataSource.filter(function (entryItem) {
          return entryItem.key !== entryValue;
        }), componentInstanceSeptenary.selectedRows = componentInstanceSeptenary.selectedRows.filter(function (entryItemSecondary) {
          return entryItemSecondary.key !== entryValue;
        })) : responseSenary.data.code == 2004 && componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modelBand"));
      });
    }
  }
};</script>
<style>
.week-mode[data-v-b9c09c60]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-b9c09c60]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-b9c09c60]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60],.ant-select-dropdown-menu[data-v-b9c09c60],.ant-select-tree[data-v-b9c09c60]{-ms-overflow-style:none}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-track,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-b9c09c60]::-webkit-scrollbar-button,.ant-select-tree[data-v-b9c09c60]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-b9c09c60]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-b9c09c60]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-b9c09c60]{pointer-events:none}#nprogress .bar[data-v-b9c09c60]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-b9c09c60]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-b9c09c60]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-b9c09c60]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-b9c09c60 .4s linear infinite;animation:nprogress-spinner-b9c09c60 .4s linear infinite}.nprogress-custom-parent[data-v-b9c09c60]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-b9c09c60],.nprogress-custom-parent #nprogress .spinner[data-v-b9c09c60]{position:absolute}@-webkit-keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-b9c09c60{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.textarea-wrapper[data-v-b9c09c60]{position:relative;display:block}.textarea-wrapper .m-textarea[data-v-b9c09c60]{padding:8px 12px;height:100%}.textarea-wrapper .m-count[data-v-b9c09c60]{color:#808080;background:#fff;position:absolute;font-size:12px;bottom:8px;right:12px}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>

