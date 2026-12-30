<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event161) => (MqttAdd())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event163) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event171, event172) in columns">
            <template>
              <span :key="event172">
                {{ $t(event171.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <router-link :to="&quot;/DeviceModel/MqttDetail/&quot;.concat(slotIndex.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="&quot;/DeviceModel/MqttNodeid/&quot;.concat(slotIndex.key)" style="color: darkorange">
                    <a-icon type="unordered-list">
                    </a-icon>
                    {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event169) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_126 from "@/api/services/346a.js";
import * as module_128 from "@/utils/modules/2877.js";
import * as __inline_346a from "@/api/services/346a.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_d056 from "@/constants/modules/d056.js";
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
      var vm137 = this;
      this.messageShowLoad = true;
      module_126.d({
        type: 20
      }).then(function (param139) {
        var record140 = {};
        if (vm137.refIconLoading = false, vm137.messageShowLoad = false, null != param139.data.list) {
          for (var local141 = 0; local141 < param139.data.list.length; local141++) {
            record140.key = param139.data.list[local141].uuid;
            record140.no = param139.data.list[local141].ID;
            record140.modelName = param139.data.list[local141].name;
            record140.modelDec = param139.data.list[local141].dec;
            record140.OPCUAConnectType = param139.data.list[local141].OPCUAConnectType;
            record140.OPCUAAuthModes = param139.data.list[local141].OPCUAAuthModes;
            vm137.dataSource.push(record140);
            record140 = {};
          }
        }
      }).catch(function () {
        vm137.messageShowLoad = false;
        vm137.$message.error(vm137.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param145) {
      var record146 = {
          uuid: param145
        },
        vm147 = this;
      module_126.b(record146).then(function (param151) {
        param151.data.code == 200 ? (vm147.dataSource = vm147.dataSource.filter(function (param153) {
          return param153.key !== param145;
        }), vm147.selectedRows = vm147.selectedRows.filter(function (param155) {
          return param155.key !== param145;
        })) : param151.data.code == 2004 && vm147.$message.error(vm147.$t("dataModel.modelBand"));
      });
    },
    MqttAdd: function () {
      this.$router.push("/DeviceModel/MqttAdd");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-3b168c95.css"></style>
<style src="@/styles/chunks/chunk-680d6813.css"></style>
