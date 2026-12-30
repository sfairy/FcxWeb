<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event51) => (opcuaAdd())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event53) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event61, event62) in columns">
            <template>
              <span :key="event62">
                {{ $t(event61.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <router-link :to="&quot;/DeviceModel/IEC61850Detail/&quot;.concat(slotIndex.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="&quot;/DeviceModel/IEC61850Nodeid/&quot;.concat(slotIndex.key)" style="color: darkorange">
                    <a-icon type="unordered-list">
                    </a-icon>
                    {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event59) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_16 from "@/api/services/95ad.js";
import * as module_18 from "@/utils/modules/2877.js";
import * as __inline_95ad from "@/api/services/95ad.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_11f2 from "@/constants/modules/11f2.js";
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
      var vm27 = this;
      this.messageShowLoad = true;
      module_16.h({
        type: 350
      }).then(function (param29) {
        var record30 = {};
        if (vm27.refIconLoading = false, vm27.messageShowLoad = false, null != param29.data.list) {
          for (var local31 = 0; local31 < param29.data.list.length; local31++) {
            record30.key = param29.data.list[local31].uuid;
            record30.no = param29.data.list[local31].ID;
            record30.modelName = param29.data.list[local31].name;
            record30.modelDec = param29.data.list[local31].dec;
            record30.OPCUAConnectType = param29.data.list[local31].OPCUAConnectType;
            record30.OPCUAAuthModes = param29.data.list[local31].OPCUAAuthModes;
            vm27.dataSource.push(record30);
            record30 = {};
          }
        }
      }).catch(function () {
        vm27.messageShowLoad = false;
        vm27.$message.error(vm27.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param35) {
      var record36 = {
          uuid: param35
        },
        vm37 = this;
      module_16.b(record36).then(function (param41) {
        param41.data.code == 200 ? (vm37.dataSource = vm37.dataSource.filter(function (param43) {
          return param43.key !== param35;
        }), vm37.selectedRows = vm37.selectedRows.filter(function (param45) {
          return param45.key !== param35;
        })) : param41.data.code == 2004 && vm37.$message.error(vm37.$t("dataModel.modelBand"));
      });
    },
    opcuaAdd: function () {
      this.$router.push("/DeviceModel/IEC61850Add");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-2a594189.css"></style>
<style src="@/styles/chunks/chunk-564ed563.css"></style>
