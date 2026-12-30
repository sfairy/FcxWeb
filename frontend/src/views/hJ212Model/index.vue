<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event169) => (HJ212Add())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event171) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event179, event180) in columns">
            <template>
              <span :key="event180">
                {{ $t(event179.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <router-link :to="&quot;/DeviceModel/HJ212Detail/&quot;.concat(slotIndex.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="&quot;/DeviceModel/HJ212Nodeid/&quot;.concat(slotIndex.key)" style="color: darkorange">
                    <a-icon type="unordered-list">
                    </a-icon>
                    {{ $t("dataModel.opcuaModel.NodeIDConfig") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event177) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_134 from "@/api/services/0e1f.js";
import * as module_136 from "@/utils/modules/2877.js";
import * as __inline_0e1f from "@/api/services/0e1f.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_03b2 from "@/constants/modules/03b2.js";
export default {
  name: "HJ212ModelList",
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
      var vm145 = this;
      this.messageShowLoad = true;
      module_134.d({
        type: 470
      }).then(function (param147) {
        var record148 = {};
        if (vm145.refIconLoading = false, vm145.messageShowLoad = false, null != param147.data.list) {
          for (var local149 = 0; local149 < param147.data.list.length; local149++) {
            record148.key = param147.data.list[local149].uuid;
            record148.no = param147.data.list[local149].ID;
            record148.modelName = param147.data.list[local149].name;
            record148.modelDec = param147.data.list[local149].dec;
            record148.OPCUAConnectType = param147.data.list[local149].OPCUAConnectType;
            record148.OPCUAAuthModes = param147.data.list[local149].OPCUAAuthModes;
            vm145.dataSource.push(record148);
            record148 = {};
          }
        }
      }).catch(function () {
        vm145.messageShowLoad = false;
        vm145.$message.error(vm145.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param153) {
      var record154 = {
          uuid: param153
        },
        vm155 = this;
      module_134.b(record154).then(function (param159) {
        param159.data.code == 200 ? (vm155.dataSource = vm155.dataSource.filter(function (param161) {
          return param161.key !== param153;
        }), vm155.selectedRows = vm155.selectedRows.filter(function (param163) {
          return param163.key !== param153;
        })) : param159.data.code == 2004 && vm155.$message.error(vm155.$t("dataModel.modelBand"));
      });
    },
    HJ212Add: function () {
      this.$router.push("/DeviceModel/HJ212Add");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-247518ea.css"></style>
<style src="@/styles/chunks/chunk-0282ea8e.css"></style>
