<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(clickEvent) => (opcuaAdd())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(clickEvent2) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(vforEvent, vforEvent2) in columns">
            <template>
              <span :key="vforEvent2">
                {{ $t(vforEvent.slotName) }}</span>
              </template>
            </template>
            <template #OPCUAConnectType="slotScope">
              <div>
                <template v-if="1==slotScope.text">
                  <span>
                    {{ " "+$t("dataModel.opcuaModel.connectionTcp") }}</span>
                  </template>
                  <template v-else>
                    <template v-if="2==slotScope.text">
                      <span>
                        {{ " "+$t("dataModel.opcuaModel.connectionHttps") }}</span>
                      </template>
                      <template v-else>
                      </template>
                    </template>
                  </div>
                </template>
                <template #OPCUAAuthModes="slotScope">
                  <div>
                    <template v-if="1==slotScope.text">
                      <span>
                        {{ " "+$t("dataModel.opcuaModel.AuthenticationAnonymous") }}</span>
                      </template>
                      <template v-else>
                        <template v-if="2==slotScope.text">
                          <span>
                            {{ " "+$t("dataModel.opcuaModel.AuthenticationUserPassword") }}
                          </span>
                        </template>
                        <template v-else>
                          <template v-if="3==slotScope.text">
                            <span>
                              {{ " "+$t("dataModel.opcuaModel.AuthenticationCertificate") }}
                            </span>
                          </template>
                          <template v-else>
                          </template>
                        </template>
                      </template>
                    </div>
                  </template>
                  <template #action="slotScope">
                    <div>
                      <router-link :to="'/DeviceModel/OpcuaDetail/'.concat(slotData.key)" style="color: #13C2C2">
                        <a-icon type="edit">
                        </a-icon>
                        {{ $t("dataModel.modelDetail") }}</router-link>
                        |
                        <router-link :to="'/DeviceModel/OpcuaNodeid/'.concat(slotData.key)" style="color: darkorange">
                          <a-icon type="unordered-list">
                          </a-icon>
                          {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                          |
                          <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent) => (deleteRecord(slotData.key))">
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
                  </a-card>
</template>

<script>import * as opcuaApi from "@/api/services/opcuaApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "OpcuaModelList",
  data: function () {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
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
        width: "20%",
        scopedSlots: {
          customRender: "modelDec",
          title: "dataModel.modelDec"
        },
        dataIndex: "modelDec"
      }, {
        width: "10%",
        slotName: "dataModel.opcuaModel.connection",
        scopedSlots: {
          customRender: "OPCUAConnectType",
          title: "dataModel.opcuaModel.connection"
        },
        dataIndex: "OPCUAConnectType"
      }, {
        width: "20%",
        slotName: "dataModel.opcuaModel.Authentication",
        scopedSlots: {
          customRender: "OPCUAAuthModes",
          title: "dataModel.opcuaModel.Authentication"
        },
        dataIndex: "OPCUAAuthModes"
      }, {
        slotName: "dataModel.modelTableOpt",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      selectedRows: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {},
  created: function () {
    this.dataSource = [];
    this.getModelList();
  },
  activated: function () {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  methods: {
    refresh: function () {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function () {
      this.dataSource = [];
      var componentInstance = this;
      this.messageShowLoad = true;
      opcuaApi.opcuaModelList({
        type: 3
      }).then(function (response) {
        var resultRecord = {};
        if (componentInstance.refIconLoading = false, componentInstance.messageShowLoad = false, null != response.data.list) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            resultRecord.key = response.data.list[numericValue].uuid;
            resultRecord.no = response.data.list[numericValue].ID;
            resultRecord.modelName = response.data.list[numericValue].name;
            resultRecord.modelDec = response.data.list[numericValue].dec;
            resultRecord.OPCUAConnectType = response.data.list[numericValue].OPCUAConnectType;
            resultRecord.OPCUAAuthModes = response.data.list[numericValue].OPCUAAuthModes;
            componentInstance.dataSource.push(resultRecord);
            resultRecord = {};
          }
        }
      }).catch(function () {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (value) {
      var uuidRecord = {
          uuid: value
        },
        componentInstance2 = this;
      opcuaApi.opcuaModelDel(uuidRecord).then(function (response2) {
        response2.data.code == 200 ? (componentInstance2.dataSource = componentInstance2.dataSource.filter(function (item) {
          return item.key !== value;
        }), componentInstance2.selectedRows = componentInstance2.selectedRows.filter(function (item2) {
          return item2.key !== value;
        })) : response2.data.code == 2004 && componentInstance2.$message.error(componentInstance2.$t("dataModel.modelBand"));
      });
    },
    opcuaAdd: function () {
      this.$router.push("/DeviceModel/OpcuaAdd");
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-0056d488.css"></style>
<style src="@legacy-styles/chunks/chunk-45eff2f4.css"></style>
