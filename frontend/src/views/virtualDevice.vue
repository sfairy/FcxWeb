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
import * as displayModelApi from "@/api/services/displayModelApi.js";
import * as virtualDeviceApi from "@/api/services/virtualDeviceApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    GoToEdit: function (record) {
      var componentInstance = this;
      componentInstance.AddVisible = true;
      "" != record.configUid && this.GetDisplayPage(record.configUid);
      setTimeout(function () {
        componentInstance.IsEdit = true;
        componentInstance.EditUuid = record.key;
        componentInstance.textAreValue = record.modelDec;
        componentInstance.RESTFulForm.setFieldsValue({
          name: record.modelName,
          description: record.modelDec,
          configurationModel: record.configUid,
          configurationPageUUID: record.PageUUID
        });
      }, 500);
    },
    GetDisplayPage: function (itemValue) {
      var muidRecord = {
          muid: itemValue
        },
        componentInstance2 = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function (response) {
        if (componentInstance2.displayPageList = [], response.data.code == 0) {
          var layerValue = response.data.layer;
          if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
            var resultRecord = {};
            resultRecord.label = layerValue[numericValue].PageName;
            resultRecord.value = layerValue[numericValue].PageId;
            resultRecord.pageType = layerValue[numericValue].PageType;
            resultRecord.pageModelUuid = layerValue[numericValue].modelId;
            componentInstance2.displayPageList.push(resultRecord);
          }
        }
      });
    },
    getConfigurationModel: function () {
      this.configurationModel = [];
      var componentInstance3 = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function (response2) {
        var resultRecord2 = {};
        if (null != response2.data.list) {
          for (var numericValue2 = 0; numericValue2 < response2.data.list.length; numericValue2++) {
            resultRecord2.name = response2.data.list[numericValue2].name;
            resultRecord2.description = response2.data.list[numericValue2].description;
            resultRecord2.uuid = response2.data.list[numericValue2].displayUid;
            componentInstance3.configurationModel.push(resultRecord2);
            resultRecord2 = {};
          }
        }
      });
    },
    onAddSubmit: function (event) {
      var componentInstance4 = this;
      event.preventDefault();
      var componentInstance5 = this;
      this.IsEdit ? this.RESTFulForm.validateFields(function (currentValue) {
        if (!currentValue) {
          componentInstance4.messageShowLoad = true;
          var uuidRecord = {
            uuid: componentInstance5.EditUuid,
            data: {
              name: componentInstance4.RESTFulForm.getFieldValue("name"),
              dec: componentInstance4.RESTFulForm.getFieldValue("description"),
              configUid: componentInstance4.RESTFulForm.getFieldValue("configurationModel"),
              PageUUID: componentInstance4.RESTFulForm.getFieldValue("configurationPageUUID"),
              type: 480
            }
          };
          virtualDeviceApi.editVirtualDeviceModel(uuidRecord).then(function (response3) {
            componentInstance5.messageShowLoad = false;
            response3.data.code == 200 ? componentInstance5.$message.success(componentInstance5.$t("dataModel.editSuccess"), 3) : componentInstance5.$message.error(componentInstance5.$t("dataModel.editFailed"), 3);
            componentInstance5.getModelList();
            componentInstance5.AddVisible = false;
          }).catch(function () {
            componentInstance5.messageShowLoad = false;
            componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RESTFulForm.validateFields(function (fieldValue) {
        if (!fieldValue) {
          componentInstance4.logging = true;
          var entityRecord = {
            name: componentInstance4.RESTFulForm.getFieldValue("name"),
            dec: componentInstance4.RESTFulForm.getFieldValue("description"),
            configUid: componentInstance4.RESTFulForm.getFieldValue("configurationModel"),
            PageUUID: componentInstance4.RESTFulForm.getFieldValue("configurationPageUUID"),
            type: 480
          };
          virtualDeviceApi.addVirtualDeviceModel(entityRecord).then(function (response4) {
            componentInstance5.messageShowLoad = false;
            response4.data.code == 2002 && componentInstance5.$message.success(componentInstance5.$t("dataModel.modelAddSuccess"), 3);
            componentInstance5.AddVisible = false;
            componentInstance5.getModelList();
          }).catch(function () {
            componentInstance5.messageShowLoad = false;
            componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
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
      var componentInstance6 = this;
      this.messageShowLoad = true;
      virtualDeviceApi.getVirtualDeviceModelList({
        type: 480
      }).then(function (response5) {
        var resultRecord3 = {};
        if (componentInstance6.refIconLoading = false, componentInstance6.messageShowLoad = false, null != response5.data.list) {
          for (var numericValue3 = 0; numericValue3 < response5.data.list.length; numericValue3++) {
            resultRecord3.key = response5.data.list[numericValue3].uuid;
            resultRecord3.no = numericValue3 + 1;
            resultRecord3.modelName = response5.data.list[numericValue3].name;
            resultRecord3.modelDec = response5.data.list[numericValue3].dec;
            resultRecord3.configUid = response5.data.list[numericValue3].configUid;
            resultRecord3.PageUUID = response5.data.list[numericValue3].PageUUID;
            componentInstance6.dataSource.push(resultRecord3);
            resultRecord3 = {};
          }
        }
      }).catch(function () {
        componentInstance6.messageShowLoad = false;
        componentInstance6.$message.error(componentInstance6.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (entryValue) {
      var uuidRecord2 = {
          uuid: entryValue
        },
        componentInstance7 = this;
      virtualDeviceApi.delVirtualDeviceModel(uuidRecord2).then(function (response6) {
        response6.data.code == 200 ? (componentInstance7.dataSource = componentInstance7.dataSource.filter(function (item) {
          return item.key !== entryValue;
        }), componentInstance7.selectedRows = componentInstance7.selectedRows.filter(function (item2) {
          return item2.key !== entryValue;
        })) : response6.data.code == 2004 && componentInstance7.$message.error(componentInstance7.$t("dataModel.modelBand"));
      });
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-5b3be599.css */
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
}
.disabled,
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
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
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
.editable-row-operations a {
  margin-right: 8px;
}
.ant-table-tbody > tr > td {
  padding: 1px 1px;
}
.ant-form-item {
  margin-bottom: 5px;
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
.DataType::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}
.DataType::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background-color: skyblue;
  background-image: -webkit-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 0,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 0,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 0,
    transparent
  );
}
.DataType::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
  background: #ededed;
  border-radius: 10px;
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-363712c6.css */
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
  -webkit-animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
  animation: nprogress-spinner-b9c09c60 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-b9c09c60 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.textarea-wrapper {
  position: relative;
  display: block;
}
.textarea-wrapper .m-textarea {
  padding: 8px 12px;
  height: 100%;
}
.textarea-wrapper .m-count {
  color: #808080;
  background: #fff;
  position: absolute;
  font-size: 12px;
  bottom: 8px;
  right: 12px;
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
}
.disabled,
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
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.search {
  margin-bottom: 54px;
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
