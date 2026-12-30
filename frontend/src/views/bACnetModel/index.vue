<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event155) => (BacnetAdd())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event157) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event165, event166) in columns">
            <template>
              <span :key="event166">
                {{ $t(event165.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <router-link :to="&quot;/DeviceModel/BACnetDetail/&quot;.concat(slotIndex.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="&quot;/DeviceModel/BACnetNodeid/&quot;.concat(slotIndex.key)" style="color: darkorange">
                    <a-icon type="unordered-list">
                    </a-icon>
                    {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event163) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_120 from "@/api/services/a4cc.js";
import * as module_122 from "@/utils/modules/2877.js";
import * as __inline_a4cc from "@/api/services/a4cc.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_e619 from "@/constants/modules/e619.js";
export default {
  name: "MQTTModelList",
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
        width: "25%",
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
      var vm131 = this;
      this.messageShowLoad = true;
      module_120.d({
        type: 500
      }).then(function (param133) {
        var record134 = {};
        if (vm131.refIconLoading = false, vm131.messageShowLoad = false, null != param133.data.list) {
          for (var local135 = 0; local135 < param133.data.list.length; local135++) {
            record134.key = param133.data.list[local135].uuid;
            record134.no = param133.data.list[local135].ID;
            record134.modelName = param133.data.list[local135].name;
            record134.modelDec = param133.data.list[local135].dec;
            record134.OPCUAConnectType = param133.data.list[local135].OPCUAConnectType;
            record134.OPCUAAuthModes = param133.data.list[local135].OPCUAAuthModes;
            vm131.dataSource.push(record134);
            record134 = {};
          }
        }
      }).catch(function () {
        vm131.messageShowLoad = false;
        vm131.$message.error(vm131.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param139) {
      var record140 = {
          uuid: param139
        },
        vm141 = this;
      module_120.b(record140).then(function (param145) {
        param145.data.code == 200 ? (vm141.dataSource = vm141.dataSource.filter(function (param147) {
          return param147.key !== param139;
        }), vm141.selectedRows = vm141.selectedRows.filter(function (param149) {
          return param149.key !== param139;
        })) : param145.data.code == 2004 && vm141.$message.error(vm141.$t("dataModel.modelBand"));
      });
    },
    BacnetAdd: function () {
      this.$router.push("/DeviceModel/BACnetAdd");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-15da4430.css"></style>
<style src="@/styles/chunks/chunk-bc524b0c.css"></style>
