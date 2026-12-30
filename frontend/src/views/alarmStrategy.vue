<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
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
        <template v-for="(vforEvent, vforEvent2) in columns">
          <template>
            <span :key="vforEvent2">
              {{ $t(vforEvent.slotName) }}</span>
            </template>
          </template>
          <template #UpdatedAt="slotScope">
            <span>
              {{ " "+formatDate(slotScope)+" " }}</span>
            </template>
            <template #name="slotScope">
              <span>
                {{ " "+$t(slotScope)+" " }}</span>
              </template>
              <template #AlarmLevel="slotScope">
                <span>
                  <template v-if="0==slotScope.text">
                    <a-tag style="background-color: #0099FF">
                      {{ " "+$t("dataModel.alarm.Tips")+" " }}</a-tag>
                    </template>
                    <template v-else>
                    </template>
                    <template v-if="1==slotScope.text">
                      <a-tag style="background-color: #0099FF">
                        {{ " "+$t("dataModel.alarm.Minor")+" " }}</a-tag>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="2==slotScope.text">
                        <a-tag style="background-color: yellow">
                          {{ " "+$t("dataModel.alarm.Importance")+" " }}</a-tag>
                        </template>
                        <template v-else>
                        </template>
                        <template v-if="3==slotScope.text">
                          <a-tag style="background-color: orange">
                            {{ " "+$t("dataModel.alarm.Urgency")+" " }}</a-tag>
                          </template>
                          <template v-else>
                            <template v-if="4==slotScope.text">
                              <a-tag style="background-color: red">
                                {{ " "+$t("dataModel.alarm.Deadly")+" " }}</a-tag>
                              </template>
                              <template v-else>
                              </template>
                            </template>
                          </span>
                        </template>
                        <template #action="slotScope">
                          <div>
                            <a-popconfirm :title="$t('alarm.current.RestoreTips')" @confirm="(confirmEvent) => (ShieldAlarm(slotData,0))">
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

<script>import * as monitorApi from "@/api/services/monitorApi.js";
import * as alarmApi from "@/api/services/alarmApi.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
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
    formatDate: function (value) {
      return dateFormat.formatDateTimeValue(value, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.GetDeviceModelDataList();
    this.QueryAlarmList();
  },
  methods: {
    ShieldAlarm: function (record, itemValue) {
      var componentInstance = this;
      componentInstance.dataSource = [];
      var entityRecord = {
        type: 2,
        update: {
          duid: record.duid,
          uuid: record.uuid,
          AlarmShield: itemValue
        }
      };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecord).then(function (response) {
        response.data.code == 0 && componentInstance.QueryAlarmList();
        componentInstance.messageShowLoad = false;
      }).catch(function () {
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    filterOption: function (toLowerCaseValue, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    handleSearch: function (currentValue) {
      var componentInstance2 = this;
      this.valueData = currentValue;
      currentValue ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (item) {
        item.name.indexOf(currentValue) >= 0 && componentInstance2.frontDataZ.push(item);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (event) {
      var targetValue = event.target,
        computedValue = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValue === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValue < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValue2 = this.treePageSize * (scrollPageValue || 1),
            itemList = [],
            textValue = "";
          textValue = this.dataZ.length > computedValue2 ? computedValue2 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (item2, itemIndex) {
            itemIndex < textValue && itemList.push(item2);
          }) : this.dataZ.forEach(function (item3, itemIndex2) {
            itemIndex2 < textValue && itemList.push(item3);
          });
          this.frontDataZ = itemList;
        }
      }
    },
    SelectTreeDevice: function (fieldValue, entryValue, dataValue) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var componentInstance3 = this;
      this.AlarmDataTree = [];
      componentInstance3.dataZ = [];
      componentInstance3.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response2) {
        if (response2.data.code == 0) {
          for (var numericValue = 0; numericValue < response2.data.list.length; numericValue++) if (void 0 !== response2.data.list[numericValue].DataList && null != response2.data.list[numericValue].DataList) {
            for (var numericValue2 = 0; numericValue2 < response2.data.list[numericValue].DataList.length; numericValue2++) {
              componentInstance3.dataZ.push(response2.data.list[numericValue].DataList[numericValue2]);
              componentInstance3.AlarmDataTree.push(response2.data.list[numericValue].DataList[numericValue2]);
            }
          }
          componentInstance3.frontDataZ = componentInstance3.dataZ.slice(0, 100);
        }
      });
    },
    getMonitorTree: function () {
      var componentInstance4 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response3) {
        response3.data.code == 0 && (componentInstance4.deviceTreeData = response3.data.list);
      });
    },
    QueryAlarmList: function () {
      var componentInstance5 = this;
      componentInstance5.dataSource = [];
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData
      };
      this.messageShowLoad = true;
      alarmApi.alarmShieldList(deviceListRecord).then(function (response4) {
        response4.data.code == 0 && (componentInstance5.dataSource = response4.data.list);
        componentInstance5.messageShowLoad = false;
      }).catch(function () {
        componentInstance5.$message.error(componentInstance5.$t("loginPage.serverError"), 3);
      });
    }
  }
};</script>
<style src="@legacy-styles/chunks/chunk-4647540c.css"></style>
<style src="@legacy-styles/chunks/chunk-6acfd16a.css"></style>
