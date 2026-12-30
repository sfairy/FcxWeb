<template>
<a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
  <a-card>
    <a-space class="operator">
      <a-button type="primary" icon="plus" @click="(event47) => (snmpAdd())">
        {{ $t("dataModel.newModel") }}</a-button>
        <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event49) => (refresh())">
          {{ $t("dataModel.refModel") }}</a-button>
        </a-space>
        <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
          <a-table rowKey="modelName" :pagination="pagination" :columns="columns" :data-source="dataSource">
            <template v-for="(event65, event66) in columns">
              <template>
                <span :key="event66">
                  {{ $t(event65.slotName) }}</span>
                </template>
              </template>
              <template #serial="slotProps">
                {{ " "+(slotItem+1)+" " }}</template>
                <template #snmpVersion="slotProps">
                  <div style="margin-left: 10px">
                    <template v-if="3==slotProps">
                      <span>
                        V3</span>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="2==slotProps">
                        <span>
                          V2</span>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="1==slotProps">
                          <span>
                            V1</span>
                          </template>
                          <template v-else>
                          </template>
                        </div>
                      </template>
                      <template #action="slotProps">
                        <div>
                          <router-link :to="&quot;/DeviceModel/SnmpDetail/&quot;.concat(slotIndex.key,&quot;/1&quot;)" style="color: #13C2C2">
                            <a-icon type="edit">
                            </a-icon>
                            {{ $t("dataModel.modelDetail") }}</router-link>
                            |
                            <router-link :to="&quot;/DeviceModel/SnmpDetail/&quot;.concat(slotIndex.key,&quot;/2&quot;)" style="color: darkorange">
                              <a-icon type="import">
                              </a-icon>
                              {{ $t("dataModel.MibManger") }}</router-link>
                              |
                              <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event63) => (deleteRecord(slotIndex.key))">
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

<script>import * as module_4 from "@/api/services/52ae.js";
import * as module_6 from "@/utils/modules/2877.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_4806 from "@/constants/modules/4806.js";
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
      var vm15 = this;
      this.messageShowLoad = true;
      module_4.j({
        DisplayType: 1
      }).then(function (param17) {
        var record18 = {};
        if (vm15.refIconLoading = false, null != param17.data.list) {
          for (var local19 = 0; local19 < param17.data.list.length; local19++) {
            record18.key = param17.data.list[local19].uuid;
            record18.no = param17.data.list[local19].ID;
            record18.modelName = param17.data.list[local19].name;
            record18.modelDec = param17.data.list[local19].dec;
            record18.snmpVersion = param17.data.list[local19].version;
            vm15.dataSource.push(record18);
            record18 = {};
          }
        }
        vm15.messageShowLoad = false;
      }).catch(function () {
        vm15.messageShowLoad = false;
        vm15.$message.error(vm15.$t("loginPage.serverError"), 3);
      });
    },
    deleteRecord: function (param23) {
      var record24 = {
          uuid: param23
        },
        vm25 = this;
      module_4.f(record24).then(function (param29) {
        param29.data.code == 200 ? (vm25.dataSource = vm25.dataSource.filter(function (param31) {
          return param31.key !== param23;
        }), vm25.selectedRows = vm25.selectedRows.filter(function (param33) {
          return param33.key !== param23;
        })) : param29.data.code == 2004 && vm25.$message.error(vm25.$t("dataModel.modelBand"));
      });
    },
    toggleAdvanced: function () {
      this.advanced = !this.advanced;
    },
    snmpAdd: function () {
      this.$router.push("/DeviceModel/SnmpAdd");
    },
    remove: function () {
      var vm35 = this;
      this.dataSource = this.dataSource.filter(function (param37) {
        return -1 === vm35.selectedRows.findIndex(function (param39) {
          return param39.key === param37.key;
        });
      });
      this.selectedRows = [];
    },
    onClear: function () {},
    onStatusTitleClick: function () {},
    onChange: function () {},
    onSelectChange: function () {},
    addNew: function () {},
    handleMenuClick: function (param41) {
      "delete" === param41.key && this.remove();
    }
  }
};</script>
<style src="@/styles/chunks/chunk-5649a8d4.css"></style>
<style src="@/styles/chunks/chunk-2f1178a7.css"></style>
