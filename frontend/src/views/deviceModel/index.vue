<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event217) => (modbusAdd())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event219) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event227, event228) in columns">
            <template>
              <span :key="event228">
                {{ $t(event227.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <router-link :to="&quot;/DeviceModel/ModbusDetail/&quot;.concat(slotIndex.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="&quot;/DeviceModel/ModbusRegister/&quot;.concat(slotIndex.key)" style="color: darkorange">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t("dataModel.modbusModel.ModbusRegister") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event225) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_182 from "@/api/services/63c5.js";
import * as module_184 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_7bf7 from "@/constants/modules/7bf7.js";
export default {
  name: "ModbusModelList",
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
      var vm193 = this;
      this.messageShowLoad = true;
      module_182.b({
        type: 2
      }).then(function (param195) {
        var record196 = {};
        if (vm193.refIconLoading = false, vm193.messageShowLoad = false, null != param195.data.list) {
          for (var local197 = 0; local197 < param195.data.list.length; local197++) {
            record196.key = param195.data.list[local197].uuid;
            record196.no = param195.data.list[local197].ID;
            record196.modelName = param195.data.list[local197].name;
            record196.modelDec = param195.data.list[local197].dec;
            record196.modbusConnectType = param195.data.list[local197].modbusConnectType;
            record196.modbusConnectMode = param195.data.list[local197].modbusConnectMode;
            vm193.dataSource.push(record196);
            record196 = {};
          }
        }
      }).catch(function () {
        vm193.messageShowLoad = false;
        vm193.$message.error(vm193.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param201) {
      var record202 = {
          uuid: param201
        },
        vm203 = this;
      module_182.d(record202).then(function (param207) {
        param207.data.code == 200 ? (vm203.dataSource = vm203.dataSource.filter(function (param209) {
          return param209.key !== param201;
        }), vm203.selectedRows = vm203.selectedRows.filter(function (param211) {
          return param211.key !== param201;
        })) : param207.data.code == 2004 && vm203.$message.error(vm203.$t("dataModel.modelBand"));
      });
    },
    modbusAdd: function () {
      this.$router.push("/DeviceModel/ModbusAdd");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-a981a9d4.css"></style>
<style src="@/styles/chunks/chunk-ecd906dc.css"></style>
