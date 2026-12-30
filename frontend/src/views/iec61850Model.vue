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
            <template #action="slotScope">
              <div>
                <router-link :to="'/DeviceModel/IEC61850Detail/'.concat(slotData.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="'/DeviceModel/IEC61850Nodeid/'.concat(slotData.key)" style="color: darkorange">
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

<script>import * as iec61850Api from "@/api/services/iec61850Api.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "IEC61850ModelList",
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
        width: "50%",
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
      iec61850Api.iec61850ModelList({
        type: 350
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
      iec61850Api.iec61850ModelDel(uuidRecord).then(function (response2) {
        response2.data.code == 200 ? (componentInstance2.dataSource = componentInstance2.dataSource.filter(function (item) {
          return item.key !== value;
        }), componentInstance2.selectedRows = componentInstance2.selectedRows.filter(function (item2) {
          return item2.key !== value;
        })) : response2.data.code == 2004 && componentInstance2.$message.error(componentInstance2.$t("dataModel.modelBand"));
      });
    },
    opcuaAdd: function () {
      this.$router.push("/DeviceModel/IEC61850Add");
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-2a594189.css"></style>
<style src="@legacy-styles/chunks/chunk-564ed563.css"></style>
