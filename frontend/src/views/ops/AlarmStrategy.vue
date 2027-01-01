<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" :key="index">
                    {{ $t(item.name) }}</a-select-option>
                  </template>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="2" :sm="24">
              <span style="float: right; margin-top: 3px">
                <a-button :disabled="messageShowLoad" type="primary" @click="QueryAlarmList">
                  {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                </span>
              </a-col>
            </a-row>
            <a-row>
            </a-row>
          </div>
        </a-form>
      </div>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" tip="Loading...">
        <a-table :pagination="pagination" :columns="columns" :data-source="dataSource" rowKey="ID">
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #UpdatedAt="slotScope">
              <span>
                {{ slotScope | formatDate }}</span>
              </template>
              <template #name="slotScope">
                <span>
                  {{ $t(slotScope) }}</span>
                </template>
                <template #AlarmLevel="slotScope">
                  <span>
                    <template v-if="0==slotScope">
                      <a-tag style="background-color: #0099FF">
                        {{ $t('dataModel.alarm.Tips') }}</a-tag>
                      </template>
                      <template v-if="1==slotScope">
                        <a-tag style="background-color: #0099FF">
                          {{ $t('dataModel.alarm.Minor') }}</a-tag>
                        </template>
                        <template v-if="2==slotScope">
                          <a-tag style="background-color: yellow">
                            {{ $t('dataModel.alarm.Importance') }}</a-tag>
                          </template>
                          <template v-if="3==slotScope">
                            <a-tag style="background-color: orange">
                              {{ $t('dataModel.alarm.Urgency') }}</a-tag>
                            </template>
                            <template v-else>
                              <template v-if="4==slotScope">
                                <a-tag style="background-color: red">
                                  {{ $t('dataModel.alarm.Deadly') }}</a-tag>
                                </template>
                              </template>
                            </span>
                          </template>
                          <template #action="slotScope, slotData">
                            <div>
                              <a-popconfirm :title="$t('alarm.current.RestoreTips')" @confirm="ShieldAlarm(slotData,0)">
                                <a-icon style="color: red" type="question-circle-o" slot="icon">
                                </a-icon>
                                <a>
                                  <a-icon type="alert">
                                  </a-icon>
                                  {{ $t('alarm.current.Restore') }}</a>
                                </a-popconfirm>
                              </div>
                            </template>
                          </a-table>
                        </a-spin>
                      </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as monitorApi from "@/api/services/MonitorApi";
import * as alarmApi from "@/api/services/AlarmApi";
import * as dateFormat from "@/utils/modules/DateFormat";
export default defineLooseComponent({
  name: "CurrentAlarm",
  components: {},
  data: function(this: any) {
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
  mounted: function(this: any) {
    this.getMonitorTree();
  },
  activated: function(this: any) {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function(this: any, fieldValueSecondary?: any) {
      return dateFormat.formatDateTimeValue(fieldValueSecondary, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function(this: any) {
    this.GetDeviceModelDataList();
    this.QueryAlarmList();
  },
  methods: {
    ShieldAlarm: function(this: any, recordItem?: any, itemValue?: any) {
      var componentInstance = this;
      componentInstance.dataSource = [];
      var entityRecord: Record<string, any> = {
        type: 2,
        update: {
          duid: recordItem.duid,
          uuid: recordItem.uuid,
          AlarmShield: itemValue
        }
      };
      this.messageShowLoad = true;
      alarmApi.alarmOpt(entityRecord).then(function(this: any, response?: any) {
        response.data.code == 0 && componentInstance.QueryAlarmList();
        componentInstance.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstance.$message.error(componentInstance.$t("loginPage.serverError"), 3);
      });
    },
    filterOption: function(this: any, toLowerCaseValue?: any, componentOptionsValue?: any) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    handleSearch: function(this: any, currentValue?: any) {
      var componentInstanceSecondary = this;
      this.valueData = currentValue;
      currentValue ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function(this: any, entryItem?: any) {
        entryItem.name.indexOf(currentValue) >= 0 && componentInstanceSecondary.frontDataZ.push(entryItem);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function(this: any, event?: any) {
      var targetValue = event.target,
        computedValue = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValue === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValue < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValueSecondary = this.treePageSize * (scrollPageValue || 1),
            itemList: any[] = [],
            textValue = "";
          textValue = this.dataZ.length > computedValueSecondary ? computedValueSecondary : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function(this: any, entryItemSecondary?: any, itemIndex?: any) {
            itemIndex < textValue && itemList.push(entryItemSecondary);
          }) : this.dataZ.forEach(function(this: any, entryItemTertiary?: any, itemIndexSecondary?: any) {
            itemIndexSecondary < textValue && itemList.push(entryItemTertiary);
          });
          this.frontDataZ = itemList;
        }
      }
    },
    SelectTreeDevice: function(this: any, fieldValue?: any, entryValue?: any, dataValue?: any) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function(this: any) {
      var componentInstanceTertiary = this;
      this.AlarmDataTree = [];
      componentInstanceTertiary.dataZ = [];
      componentInstanceTertiary.frontDataZ = [];
      var selectDeviceRecord: Record<string, any> = {
        SelectDevice: this.SelectDevice,
        getType: 1
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function(this: any, responseSecondary?: any) {
        if (responseSecondary.data.code == 0) {
          for (var numericValue = 0; numericValue < responseSecondary.data.list.length; numericValue++) if (void 0 !== responseSecondary.data.list[numericValue].DataList && null != responseSecondary.data.list[numericValue].DataList) {
            for (var numericValueSecondary = 0; numericValueSecondary < responseSecondary.data.list[numericValue].DataList.length; numericValueSecondary++) {
              componentInstanceTertiary.dataZ.push(responseSecondary.data.list[numericValue].DataList[numericValueSecondary]);
              componentInstanceTertiary.AlarmDataTree.push(responseSecondary.data.list[numericValue].DataList[numericValueSecondary]);
            }
          }
          componentInstanceTertiary.frontDataZ = componentInstanceTertiary.dataZ.slice(0, 100);
        }
      });
    },
    getMonitorTree: function(this: any) {
      var componentInstanceQuaternary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function(this: any, responseTertiary?: any) {
        responseTertiary.data.code == 0 && (componentInstanceQuaternary.deviceTreeData = responseTertiary.data.list);
      });
    },
    QueryAlarmList: function(this: any) {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.dataSource = [];
      var deviceListRecord: Record<string, any> = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData
      };
      this.messageShowLoad = true;
      alarmApi.alarmShieldList(deviceListRecord).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 0 && (componentInstanceQuinary.dataSource = responseQuaternary.data.list);
        componentInstanceQuinary.messageShowLoad = false;
      }).catch(function(this: any) {
        componentInstanceQuinary.$message.error(componentInstanceQuinary.$t("loginPage.serverError"), 3);
      });
    }
  }
});
</script>
<style src="@/styles/views/ops/AlarmStrategy.css"></style>

