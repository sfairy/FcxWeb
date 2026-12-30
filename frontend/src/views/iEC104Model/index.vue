<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="(event45) => (modbusAdd())">
      {{ $t("dataModel.newModel") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event47) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
        <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
          <template v-for="(event55, event56) in columns">
            <template>
              <span :key="event56">
                {{ $t(event55.slotName) }}</span>
              </template>
            </template>
            <template #action="slotProps">
              <div>
                <router-link :to="&quot;/DeviceModel/IEC104ModelDetail/&quot;.concat(slotIndex.key)" style="color: #13C2C2">
                  <a-icon type="edit">
                  </a-icon>
                  {{ $t("dataModel.modelDetail") }}</router-link>
                  |
                  <router-link :to="&quot;/DeviceModel/IEC104ModelData/&quot;.concat(slotIndex.key)" style="color: darkorange">
                    <a-icon type="import">
                    </a-icon>
                    {{ $t("dataModel.DLT645Model.DataList") }}</router-link>
                    |
                    <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event53) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_10 from "@/api/services/63c5.js";
import * as module_12 from "@/utils/modules/2877.js";
import * as __inline_63c5 from "@/api/services/63c5.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_8aad from "@/constants/modules/8aad.js";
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
        width: "30%",
        slotName: "dataModel.modelName",
        scopedSlots: {
          customRender: "serial",
          title: "dataModel.modelName"
        },
        dataIndex: "modelName"
      }, {
        slotName: "dataModel.modelDec",
        width: "40%",
        scopedSlots: {
          customRender: "serial",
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
      var vm21 = this;
      this.messageShowLoad = true;
      module_10.b({
        type: 40
      }).then(function (param23) {
        var record24 = {};
        if (vm21.refIconLoading = false, vm21.messageShowLoad = false, null != param23.data.list) {
          for (var local25 = 0; local25 < param23.data.list.length; local25++) {
            record24.key = param23.data.list[local25].uuid;
            record24.no = param23.data.list[local25].ID;
            record24.modelName = param23.data.list[local25].name;
            record24.modelDec = param23.data.list[local25].dec;
            vm21.dataSource.push(record24);
            record24 = {};
          }
        }
      }).catch(function () {
        vm21.messageShowLoad = false;
        vm21.$message.error(vm21.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param29) {
      var record30 = {
          uuid: param29
        },
        vm31 = this;
      module_10.d(record30).then(function (param35) {
        param35.data.code == 200 ? (vm31.dataSource = vm31.dataSource.filter(function (param37) {
          return param37.key !== param29;
        }), vm31.selectedRows = vm31.selectedRows.filter(function (param39) {
          return param39.key !== param29;
        })) : param35.data.code == 2004 && vm31.$message.error(vm31.$t("dataModel.modelBand"));
      });
    },
    modbusAdd: function () {
      this.$router.push("/DeviceModel/IEC104ModelAdd");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-1a261b2e.css"></style>
<style src="@/styles/chunks/chunk-9688f356.css"></style>
