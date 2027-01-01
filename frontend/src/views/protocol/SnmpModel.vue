<template>
<a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
  <a-card>
    <a-space class="operator">
      <a-button type="primary" icon="plus" @click="snmpAdd()">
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
              <template #serial="slotScope, slotData, slotPosition">
                {{ slotPosition+1 }}</template>
                <template #snmpVersion="slotScope">
                  <div style="margin-left: 10px">
                    <template v-if="3==slotScope">
                      <span>
                        V3</span>
                      </template>
                      <template v-if="2==slotScope">
                        <span>
                          V2</span>
                        </template>
                        <template v-if="1==slotScope">
                          <span>
                            V1</span>
                          </template>
                        </div>
                      </template>
                      <template #action="slotScope, slotData">
                        <div>
                          <router-link style="color: #13C2C2" :to="'/DeviceModel/SnmpDetail/'.concat(slotData.key,'/1')">
                            <a-icon type="edit">
                            </a-icon>
                            {{ $t('dataModel.modelDetail') }}</router-link>
                            |
                            <router-link style="color: darkorange" :to="'/DeviceModel/SnmpDetail/'.concat(slotData.key,'/2')">
                              <a-icon type="import">
                              </a-icon>
                              {{ $t('dataModel.MibManger') }}</router-link>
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
                    </a-spin>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as snmpApi from "@/api/services/SnmpApi";
export default defineLooseComponent({
  name: "SnmpModelList",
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
          customRender: "modelName",
          title: "dataModel.modelName"
        },
        dataIndex: "modelName"
      }, {
        slotName: "dataModel.modelDec",
        width: "30%",
        scopedSlots: {
          customRender: "modelDec",
          title: "dataModel.modelDec"
        },
        dataIndex: "modelDec"
      }, {
        width: "20%",
        slotName: "dataModel.snmpVersion",
        scopedSlots: {
          customRender: "snmpVersion",
          title: "dataModel.snmpVersion"
        },
        dataIndex: "snmpVersion"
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
      this.messageShowLoad = true;
      this.dataSource = [];
      var componentInstance = this;
      this.messageShowLoad = true;
      snmpApi.snmpmodellist({
        DisplayType: 1
      }).then(function(this: any, response?: any) {
        var resultRecord: any = {};
        if (componentInstance.refIconLoading = false, null != response.data.list) {
          for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
            resultRecord.key = response.data.list[numericValue].uuid;
            resultRecord.no = response.data.list[numericValue].ID;
            resultRecord.modelName = response.data.list[numericValue].name;
            resultRecord.modelDec = response.data.list[numericValue].dec;
            resultRecord.snmpVersion = response.data.list[numericValue].version;
            componentInstance.dataSource.push(resultRecord);
            resultRecord = {};
          }
        }
        componentInstance.messageShowLoad = false;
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
      snmpApi.snmpmodeldel(uuidRecord).then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 200 ? (componentInstanceSecondary.dataSource = componentInstanceSecondary.dataSource.filter(function(this: any, entryItem?: any) {
          return entryItem.key !== fieldValue;
        }), componentInstanceSecondary.selectedRows = componentInstanceSecondary.selectedRows.filter(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.key !== fieldValue;
        })) : responseSecondary.data.code == 2004 && componentInstanceSecondary.$message.error(componentInstanceSecondary.$t("dataModel.modelBand"));
      });
    },
    toggleAdvanced: function(this: any) {
      this.advanced = !this.advanced;
    },
    snmpAdd: function(this: any) {
      this.$router.push("/DeviceModel/SnmpAdd");
    },
    remove: function(this: any) {
      var componentInstanceTertiary = this;
      this.dataSource = this.dataSource.filter(function(this: any, entryItemTertiary?: any) {
        return -1 === componentInstanceTertiary.selectedRows.findIndex(function(this: any, entryItemQuaternary?: any) {
          return entryItemQuaternary.key === entryItemTertiary.key;
        });
      });
      this.selectedRows = [];
    },
    onClear: function(this: any) {},
    onStatusTitleClick: function(this: any) {},
    onChange: function(this: any) {},
    onSelectChange: function(this: any) {},
    addNew: function(this: any) {},
    handleMenuClick: function(this: any, recordItem?: any) {
      "delete" === recordItem.key && this.remove();
    }
  }
});
</script>
<style src="@/styles/views/protocol/SnmpModel.css"></style>

