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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import TextareaWithCountComponent from "@/components/common/TextareaWithCount.vue";
import * as displayModelApi from "@/api/services/DisplayModelApi";
import * as virtualDeviceApi from "@/api/services/VirtualDeviceApi";
export default defineLooseComponent({
  name: "VirtualDeviceModel",
  data: function(this: any) {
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
  mounted: function(this: any) {},
  activated: function(this: any) {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  created: function(this: any) {
    this.getConfigurationModel();
    this.dataSource = [];
    this.getModelList();
  },
  methods: {
    addModel: function(this: any) {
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
    GoToEdit: function(this: any, recordItem?: any) {
      var componentInstance = this;
      componentInstance.AddVisible = true;
      "" != recordItem.configUid && this.GetDisplayPage(recordItem.configUid);
      setTimeout(function(this: any) {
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
    GetDisplayPage: function(this: any, itemValue?: any) {
      var muidRecord: Record<string, any> = {
          muid: itemValue
        },
        componentInstanceSecondary = this;
      displayModelApi.getDisplayModelLayerData(muidRecord).then(function(this: any, response?: any) {
        if (componentInstanceSecondary.displayPageList = [], response.data.code == 0) {
          var layerValue = response.data.layer;
          if (layerValue.length > 0) for (var numericValue = 0; numericValue < layerValue.length; numericValue++) {
            var resultRecord: any = {};
            resultRecord.label = layerValue[numericValue].PageName;
            resultRecord.value = layerValue[numericValue].PageId;
            resultRecord.pageType = layerValue[numericValue].PageType;
            resultRecord.pageModelUuid = layerValue[numericValue].modelId;
            componentInstanceSecondary.displayPageList.push(resultRecord);
          }
        }
      });
    },
    getConfigurationModel: function(this: any) {
      this.configurationModel = [];
      var componentInstanceTertiary = this;
      displayModelApi.displayModelList({
        DisplayType: 1
      }).then(function(this: any, responseSecondary?: any) {
        var resultRecordSecondary: any = {};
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
    onAddSubmit: function(this: any, event?: any) {
      var componentInstanceQuaternary = this;
      event.preventDefault();
      var componentInstanceQuinary = this;
      this.IsEdit ? this.RESTFulForm.validateFields(function(this: any, currentValue?: any) {
        if (!currentValue) {
          componentInstanceQuaternary.messageShowLoad = true;
          var uuidRecord: Record<string, any> = {
            uuid: componentInstanceQuinary.EditUuid,
            data: {
              name: componentInstanceQuaternary.RESTFulForm.getFieldValue("name"),
              dec: componentInstanceQuaternary.RESTFulForm.getFieldValue("description"),
              configUid: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationModel"),
              PageUUID: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationPageUUID"),
              type: 480
            }
          };
          virtualDeviceApi.editVirtualDeviceModel(uuidRecord).then(function(this: any, responseTertiary?: any) {
            componentInstanceQuinary.messageShowLoad = false;
            responseTertiary.data.code == 200 ? componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.editSuccess"), 3) : componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("dataModel.editFailed"), 3);
            componentInstanceQuinary.getModelList();
            componentInstanceQuinary.AddVisible = false;
          }).catch(function(this: any) {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      }) : this.RESTFulForm.validateFields(function(this: any, fieldValue?: any) {
        if (!fieldValue) {
          componentInstanceQuaternary.logging = true;
          var entityRecord: Record<string, any> = {
            name: componentInstanceQuaternary.RESTFulForm.getFieldValue("name"),
            dec: componentInstanceQuaternary.RESTFulForm.getFieldValue("description"),
            configUid: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationModel"),
            PageUUID: componentInstanceQuaternary.RESTFulForm.getFieldValue("configurationPageUUID"),
            type: 480
          };
          virtualDeviceApi.addVirtualDeviceModel(entityRecord).then(function(this: any, responseQuaternary?: any) {
            componentInstanceQuinary.messageShowLoad = false;
            responseQuaternary.data.code == 2002 && componentInstanceQuinary.$message.success(componentInstanceQuinary.$t("dataModel.modelAddSuccess"), 3);
            componentInstanceQuinary.AddVisible = false;
            componentInstanceQuinary.getModelList();
          }).catch(function(this: any) {
            componentInstanceQuinary.messageShowLoad = false;
            componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
          });
        }
      });
    },
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function(this: any) {
      this.dataSource = [];
      var componentInstanceSenary = this;
      this.messageShowLoad = true;
      virtualDeviceApi.getVirtualDeviceModelList({
        type: 480
      }).then(function(this: any, responseQuinary?: any) {
        var resultRecordTertiary: any = {};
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
      }).catch(function(this: any) {
        componentInstanceSenary.messageShowLoad = false;
        componentInstanceSenary.$message.error(componentInstanceSenary.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function(this: any, entryValue?: any) {
      var uuidRecordSecondary: Record<string, any> = {
          uuid: entryValue
        },
        componentInstanceSeptenary = this;
      virtualDeviceApi.delVirtualDeviceModel(uuidRecordSecondary).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 200 ? (componentInstanceSeptenary.dataSource = componentInstanceSeptenary.dataSource.filter(function(this: any, entryItem?: any) {
          return entryItem.key !== entryValue;
        }), componentInstanceSeptenary.selectedRows = componentInstanceSeptenary.selectedRows.filter(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.key !== entryValue;
        })) : responseSenary.data.code == 2004 && componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("dataModel.modelBand"));
      });
    }
  }
});
</script>
<style src="@/styles/views/device/VirtualDevice.css"></style>

