<template>
<a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
  <a-card>
    <a-space class="operator">
      <a-button type="primary" icon="plus" @click="(clickEvent) => (snmpAdd())">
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
              <template #serial="slotScope">
                {{ " "+(slotScope.index+1)+" " }}</template>
                <template #snmpVersion="slotScope">
                  <div style="margin-left: 10px">
                    <template v-if="3==slotScope.text">
                      <span>
                        V3</span>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="2==slotScope.text">
                        <span>
                          V2</span>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="1==slotScope.text">
                          <span>
                            V1</span>
                          </template>
                          <template v-else>
                          </template>
                        </div>
                      </template>
                      <template #action="slotScope">
                        <div>
                          <router-link :to="'/DeviceModel/SnmpDetail/'.concat(slotData.key,'/1')" style="color: #13C2C2">
                            <a-icon type="edit">
                            </a-icon>
                            {{ $t("dataModel.modelDetail") }}</router-link>
                            |
                            <router-link :to="'/DeviceModel/SnmpDetail/'.concat(slotData.key,'/2')" style="color: darkorange">
                              <a-icon type="import">
                              </a-icon>
                              {{ $t("dataModel.MibManger") }}</router-link>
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
                    </a-spin>
</template>

<script>import * as snmpApi from "@/api/services/snmpApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "SnmpModelList",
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
      this.messageShowLoad = true;
      this.dataSource = [];
      var componentInstance = this;
      this.messageShowLoad = true;
      snmpApi.snmpmodellist({
        DisplayType: 1
      }).then(function (response) {
        var resultRecord = {};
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
      snmpApi.snmpmodeldel(uuidRecord).then(function (response2) {
        response2.data.code == 200 ? (componentInstance2.dataSource = componentInstance2.dataSource.filter(function (item) {
          return item.key !== value;
        }), componentInstance2.selectedRows = componentInstance2.selectedRows.filter(function (item2) {
          return item2.key !== value;
        })) : response2.data.code == 2004 && componentInstance2.$message.error(componentInstance2.$t("dataModel.modelBand"));
      });
    },
    toggleAdvanced: function () {
      this.advanced = !this.advanced;
    },
    snmpAdd: function () {
      this.$router.push("/DeviceModel/SnmpAdd");
    },
    remove: function () {
      var componentInstance3 = this;
      this.dataSource = this.dataSource.filter(function (item3) {
        return -1 === componentInstance3.selectedRows.findIndex(function (item4) {
          return item4.key === item3.key;
        });
      });
      this.selectedRows = [];
    },
    onClear: function () {},
    onStatusTitleClick: function () {},
    onChange: function () {},
    onSelectChange: function () {},
    addNew: function () {},
    handleMenuClick: function (record) {
      "delete" === record.key && this.remove();
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-5649a8d4.css"></style>
<style src="@legacy-styles/chunks/chunk-2f1178a7.css"></style>
