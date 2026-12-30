<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:&quot;fold&quot;">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DataList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[&quot;,&quot;]" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
              </a-select>
            </a-form-item>
          </a-col>
          <a-col md="2" sm="24">
            <span style="float: right; margin-top: 3px">
              <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                {{ $t("reporting.AlarmHistory.Query") }}</a-button>
              </span>
            </a-col>
          </a-row>
          <a-row>
          </a-row>
        </div>
      </a-form>
    </div>
    <a-spin :spinning="messageShowLoad" tip="Loading..." style="padding: 1px">
      <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
        <template v-for="(event115, event116) in columns">
          <template>
            <span :key="event116">
              {{ $t(event115.slotName) }}</span>
            </template>
          </template>
          <template #UpdatedAt="slotProps">
            <span>
              {{ " "+formatDate(slotProps)+" " }}</span>
            </template>
            <template #name="slotProps">
              <span>
                {{ " "+$t(slotProps)+" " }}</span>
              </template>
              <template #AlarmLevel="slotProps">
                <span>
                  <template v-if="0==slotProps">
                    <a-tag style="background-color: #0099FF">
                      {{ " "+$t("dataModel.alarm.Tips")+" " }}</a-tag>
                    </template>
                    <template v-else>
                    </template>
                    <template v-if="1==slotProps">
                      <a-tag style="background-color: #0099FF">
                        {{ " "+$t("dataModel.alarm.Minor")+" " }}</a-tag>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="2==slotProps">
                        <a-tag style="background-color: yellow">
                          {{ " "+$t("dataModel.alarm.Importance")+" " }}</a-tag>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="3==slotProps">
                          <a-tag style="background-color: orange">
                            {{ " "+$t("dataModel.alarm.Urgency")+" " }}</a-tag>
                          </template>
                          <template v-else>
                            <template v-if="4==slotProps">
                              <a-tag style="background-color: red">
                                {{ " "+$t("dataModel.alarm.Deadly")+" " }}</a-tag>
                              </template>
                              <template v-else>
                              </template>
                            </template>
                          </span>
                        </template>
                        <template #action="slotProps">
                          <div>
                            <a-popconfirm :title="$t(&quot;alarm.current.RestoreTips&quot;)" @confirm="(event113) => (ShieldAlarm(slotIndex,0))">
                              <a-icon slot="icon" type="question-circle-o" style="color: red">
                              </a-icon>
                              <a>
                                <a-icon type="alert">
                                </a-icon>
                                {{ $t("alarm.current.Restore") }}</a>
                              </a-popconfirm>
                            </div>
                          </template>
                        </a-table>
                      </a-spin>
                    </a-card>
</template>

<script>import * as module_4 from "@/constants/modules/600d.js";
import * as module_5 from "@/constants/modules/3d15.js";
import * as module_6 from "@/utils/modules/cf45.js";
import * as module_8 from "@/utils/modules/2877.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_d589 from "@/constants/modules/d589.js";
export default {
  name: "CurrentAlarm",
  components: {},
  data: function () {
    return {
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      SelectDateType: "Day",
      SelectDevice: [],
      SelectDateRange: "",
      SelectAlarmData: [],
      deviceTreeData: [],
      AlarmDataTree: [],
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        slotName: "reporting.AlarmHistory.DeviceName",
        width: "10%",
        scopedSlots: {
          customRender: "DeviceName",
          title: "reporting.AlarmHistory.DeviceName"
        },
        dataIndex: "DeviceName"
      }, {
        width: "10%",
        slotName: "reporting.AlarmHistory.AlarmName",
        scopedSlots: {
          customRender: "name",
          title: "reporting.AlarmHistory.AlarmName"
        },
        dataIndex: "name"
      }, {
        width: "10%",
        slotName: "alarm.current.ShieldTime",
        scopedSlots: {
          customRender: "UpdatedAt",
          title: "alarm.current.ShieldTime"
        },
        dataIndex: "UpdatedAt"
      }, {
        width: "10%",
        slotName: "reporting.AlarmHistory.AlarmLevel",
        scopedSlots: {
          customRender: "AlarmLevel",
          title: "reporting.AlarmHistory.AlarmLevel"
        },
        dataIndex: "alarmLevel"
      }, {
        slotName: "dataModel.modelTableOpt",
        width: "10%",
        scopedSlots: {
          customRender: "action",
          title: "dataModel.modelTableOpt"
        }
      }],
      dataSource: [],
      conditionExpress: "",
      selectedRows: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    this.getMonitorTree();
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (param19) {
      return module_6.a(param19, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.GetDeviceModelDataList();
    this.QueryAlarmList();
  },
  methods: {
    ShieldAlarm: function (param21, param22) {
      var vm23 = this;
      vm23.dataSource = [];
      var record24 = {
        type: 2,
        update: {
          duid: param21.duid,
          uuid: param21.uuid,
          AlarmShield: param22
        }
      };
      this.messageShowLoad = true;
      module_5.g(record24).then(function (param29) {
        param29.data.code == 0 && vm23.QueryAlarmList();
        vm23.messageShowLoad = false;
      }).catch(function () {
        vm23.$message.error(vm23.$t("loginPage.serverError"), 3);
      });
    },
    filterOption: function (param31, param32) {
      return param32.componentOptions.children[0].text.toLowerCase().indexOf(param31.toLowerCase()) >= 0;
    },
    handleSearch: function (param35) {
      var vm36 = this;
      this.valueData = param35;
      param35 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (param39) {
        param39.name.indexOf(param35) >= 0 && vm36.frontDataZ.push(param39);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (param41) {
      var local42 = param41.target,
        local43 = local42.scrollHeight - local42.scrollTop,
        local44 = local42.clientHeight;
      if (local43 === 0 && local44 === 0) this.scrollPage = 1;else {
        if (local43 < local44 + 5) {
          this.scrollPage = this.scrollPage + 1;
          var local45 = this.scrollPage,
            local46 = this.treePageSize * (local45 || 1),
            list47 = [],
            local48 = "";
          local48 = this.dataZ.length > local46 ? local46 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (param57, param58) {
            param58 < local48 && list47.push(param57);
          }) : this.dataZ.forEach(function (param61, param62) {
            param62 < local48 && list47.push(param61);
          });
          this.frontDataZ = list47;
        }
      }
    },
    SelectTreeDevice: function (param65, param66, param67) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var vm71 = this;
      this.AlarmDataTree = [];
      vm71.dataZ = [];
      vm71.frontDataZ = [];
      var record72 = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      module_4.b(record72).then(function (param75) {
        if (param75.data.code == 0) {
          for (var local76 = 0; local76 < param75.data.list.length; local76++) if (void 0 !== param75.data.list[local76].DataList && null != param75.data.list[local76].DataList) {
            for (var local77 = 0; local77 < param75.data.list[local76].DataList.length; local77++) {
              vm71.dataZ.push(param75.data.list[local76].DataList[local77]);
              vm71.AlarmDataTree.push(param75.data.list[local76].DataList[local77]);
            }
          }
          vm71.frontDataZ = vm71.dataZ.slice(0, 100);
        }
      });
    },
    getMonitorTree: function () {
      var vm81 = this;
      this.deviceTreeData = [];
      module_4.j().then(function (param83) {
        param83.data.code == 0 && (vm81.deviceTreeData = param83.data.list);
      });
    },
    QueryAlarmList: function () {
      var vm85 = this;
      vm85.dataSource = [];
      var record86 = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData
      };
      this.messageShowLoad = true;
      module_5.f(record86).then(function (param89) {
        param89.data.code == 0 && (vm85.dataSource = param89.data.list);
        vm85.messageShowLoad = false;
      }).catch(function () {
        vm85.$message.error(vm85.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-6acfd16a.css"></style>
