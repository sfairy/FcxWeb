<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="opcuaAdd()">
      {{ $t('dataModel.newModel') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #action="slotScope, slotData">
              <div>
                <router-link style="color: #13C2C2" :to="'/DeviceModel/IEC61850Detail/'.concat(slotData.key)">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t('dataModel.modelDetail') }}</router-link>
                  |
                  <router-link style="color: darkorange" :to="'/DeviceModel/IEC61850Nodeid/'.concat(slotData.key)">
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
            </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as iec61850Api from "@/api/services/Iec61850Api";
export default defineLooseComponent({
  name: "IEC61850ModelList",
  data: function(this: any) {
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
  mounted: function(this: any) {},
  created: function(this: any) {
    this.dataSource = [];
    this.getModelList();
  },
  activated: function(this: any) {
    this._hasBeenActivated && (this.dataSource = [], this.getModelList());
    this._hasBeenActivated = true;
  },
  methods: {
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.getModelList();
    },
    getModelList: function(this: any) {
      this.dataSource = [];
      var componentInstance = this;
      this.messageShowLoad = true;
      iec61850Api.iec61850ModelList({
        type: 350
      }).then(function(this: any, response?: any) {
        var resultRecord: any = {};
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
      }).catch(function(this: any) {
        componentInstance.messageShowLoad = false;
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function(this: any, fieldValue?: any) {
      var uuidRecord: Record<string, any> = {
          uuid: fieldValue
        },
        componentInstanceSecondary = this;
      iec61850Api.iec61850ModelDel(uuidRecord).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.dataSource = componentInstanceSecondary.dataSource.filter(function(this: any, entryItem?: any) {
          return entryItem.key !== fieldValue;
        }), componentInstanceSecondary.selectedRows = componentInstanceSecondary.selectedRows.filter(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.key !== fieldValue;
        })) : responseSecondary.data.code == 2004 && componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("dataModel.modelBand"));
      });
    },
    opcuaAdd: function(this: any) {
      this.$router.push("/DeviceModel/IEC61850Add");
    }
  }
});
</script>
<style src="@/styles/views/protocol/Iec61850Model.css"></style>
