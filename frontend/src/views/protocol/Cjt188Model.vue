<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="modbusAdd()">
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
                <router-link style="color: #13C2C2" :to="'/DeviceModel/CJT188ModelDetail/'.concat(slotData.key)">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t('dataModel.modelDetail') }}</router-link>
                  |
                  <router-link style="color: darkorange" :to="'/DeviceModel/CJT188ModelData/'.concat(slotData.key)">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t('dataModel.DLT645Model.DataList') }}</router-link>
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
import * as modbusApi from "@/api/services/ModbusApi";
export default defineLooseComponent({
  name: "ModbusModelList",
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
          customRender: "serial",
          title: "dataModel.modelTableIndex"
        },
        dataIndex: "no"
      }, {
        width: "20%",
        slotName: "dataModel.modelName",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelName"
        },
        dataIndex: "modelName"
      }, {
        slotName: "dataModel.modelDec",
        width: "30%",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelDec"
        },
        dataIndex: "modelDec"
      }, {
        width: "10%",
        slotName: "dataModel.modbusModel.connection",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modbusModel.connection"
        },
        dataIndex: "modbusConnectType"
      }, {
        width: "10%",
        slotName: "dataModel.modbusModel.ModbusType",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modbusModel.ModbusType"
        },
        dataIndex: "modbusConnectMode"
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
      modbusApi.modbusModelList({
        type: 490
      }).then(function(this: any, response?: any) {
        var resultRecord: any = {};
        if (componentInstance.refIconLoading = false, componentInstance.messageShowLoad = false, null != response.data.list) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            resultRecord.key = response.data.list[numericValue].uuid;
            resultRecord.no = response.data.list[numericValue].ID;
            resultRecord.modelName = response.data.list[numericValue].name;
            resultRecord.modelDec = response.data.list[numericValue].dec;
            resultRecord.modbusConnectType = response.data.list[numericValue].CJT188ConnectType;
            resultRecord.modbusConnectMode = response.data.list[numericValue].CJT188ConnectMode;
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
      modbusApi.modbusModelDel(uuidRecord).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.dataSource = componentInstanceSecondary.dataSource.filter(function(this: any, entryItem?: any) {
          return entryItem.key !== fieldValue;
        }), componentInstanceSecondary.selectedRows = componentInstanceSecondary.selectedRows.filter(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.key !== fieldValue;
        })) : responseSecondary.data.code == 2004 && componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("dataModel.modelBand"));
      });
    },
    modbusAdd: function(this: any) {
      this.$router.push("/DeviceModel/CJT188ModelAdd");
    }
  }
});
</script>
<style src="@/styles/views/protocol/Cjt188Model.css"></style>

