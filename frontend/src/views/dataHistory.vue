<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" tree-checkable="" :maxTagCount="1" :maxTagTextLength="12" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" @change="SelectTreeDevice">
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
                  <template #dropdownRender="slotScope">
                    <div>
                      <div class="data-query-scheme-bar" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                        <span class="data-query-scheme-label">
                          {{ $t('dataHistoryReport.queryScheme') }}</span>
                          <a-button class="data-query-scheme-action" size="small" type="default" icon="save" @click.stop="openSaveQuerySchemeModal(false)">
                          </a-button>
                          <a-dropdown>
                            <a-button class="data-query-scheme-more" size="small" type="default" icon="more" @click="(event) => { event.stopPropagation(); }">
                            </a-button>
                            <a-menu slot="overlay">
                              <a-menu-item @click="openSaveQuerySchemeModal(true)">
                                {{ $t('dataHistoryReport.saveAs') }}</a-menu-item>
                                <a-menu-item :disabled="!selectedQuerySchemeUuid" @click="deleteQueryScheme">
                                  {{ $t('dataHistoryReport.deleteScheme') }}</a-menu-item>
                                </a-menu>
                              </a-dropdown>
                            </div>
                            <template v-if="querySchemes.length>0">
                              <div class="data-query-scheme-list" @mousedown="(event) => { event.stopPropagation(); }" @click="(event) => { event.stopPropagation(); }">
                                <template v-for="item in querySchemes">
                                  <div :class="['data-query-scheme-option',selectedQuerySchemeUuid===item.uuid?'active':'']" :key="item.uuid" @mousedown="(event) => { event.preventDefault(),event.stopPropagation(); }" @click.stop="applyQueryScheme(item.uuid)">
                                    <a-icon type="profile">
                                    </a-icon>
                                    <span>
                                      {{ item.name }}</span>
                                    </div>
                                  </template>
                                </div>
                              </template>
                              <template v-else>
                                <div class="data-query-scheme-empty" @mousedown="(event) => { event.preventDefault(),event.stopPropagation(); }">
                                  {{ $t('dataHistoryReport.noQueryScheme') }}</div>
                                </template>
                                <a-divider class="data-query-scheme-divider">
                                </a-divider>
                                <v-nodes :vnodes="slotScope">
                                </v-nodes>
                              </div>
                            </template>
                          </a-select>
                        </a-form-item>
                      </a-col>
                      <a-col :md="8" :sm="24">
                        <a-form-item :label="$t('reporting.AlarmHistory.DateType')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                          <a-radio-group v-model="SelectDateType" @change="chargeDateType">
                            <a-radio-button value="Day">
                              {{ $t('reporting.AlarmHistory.DateDayType') }}</a-radio-button>
                              <a-radio-button value="Weekly">
                                {{ $t('reporting.AlarmHistory.DateWeeklyType') }}</a-radio-button>
                                <a-radio-button value="Month">
                                  {{ $t('reporting.AlarmHistory.DateMonthType') }}</a-radio-button>
                                  <a-radio-button value="Diy">
                                    {{ $t('reporting.AlarmHistory.DateDiyType') }}</a-radio-button>
                                  </a-radio-group>
                                </a-form-item>
                              </a-col>
                            </a-row>
                            <a-row>
                              <a-col :md="8" :sm="24">
                                <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                                  <template v-if="'Day'==SelectDateType">
                                    <a-date-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                                    </a-date-picker>
                                  </template>
                                  <template v-if="'Month'==SelectDateType">
                                    <a-month-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                                    </a-month-picker>
                                  </template>
                                  <template v-if="'Weekly'==SelectDateType">
                                    <a-week-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                                    </a-week-picker>
                                  </template>
                                  <template v-if="'Diy'==SelectDateType">
                                    <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                                    </a-range-picker>
                                  </template>
                                </a-form-item>
                              </a-col>
                              <template v-if="'Diy'==SelectDateType">
                                <a-col :md="3" :sm="24">
                                  <span style="float: right; margin-top: 3px">
                                    <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                                      {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                    </span>
                                  </a-col>
                                </template>
                                <template v-else>
                                  <a-col :md="2" :sm="24">
                                    <span style="float: right; margin-top: 3px">
                                      <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                                        {{ $t('reporting.AlarmHistory.Query') }}</a-button>
                                      </span>
                                    </a-col>
                                  </template>
                                  <a-col :md="2" :sm="24">
                                    <span style="float: left; margin-top: 3px">
                                      <a-button style="margin-left: 5px" :disabled="isLoadExecl" type="default" @click="handleExport">
                                        {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                                      </span>
                                    </a-col>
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
                                  <template #RecordTime="slotScope">
                                    <span>
                                      {{ slotScope | formatDate }}</span>
                                    </template>
                                  </a-table>
                                </a-spin>
                                <a-modal :title="$t('dataHistoryReport.saveQueryScheme')" :confirmLoading="querySchemeSaving" v-model="querySchemeModalVisible" @ok="saveQueryScheme">
                                  <a-input :placeholder="$t('dataHistoryReport.inputSchemeName')" v-model="querySchemeName">
                                  </a-input>
                                </a-modal>
                              </a-card>
</template>

<script>import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import moment2 from "moment";
import * as dateTime from "@/utils/modules/dateTime.js";
import * as dateRangeUtils from "@/utils/modules/dateRangeUtils.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = moment2;
export default {
  name: "DataHistory",
  components: {
    VNodes: {
      functional: true,
      render: function (itemValue, propsValue) {
        return propsValue.props.vnodes;
      }
    }
  },
  data: function () {
    return {
      moment: computedValue.a,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {},
      json_fields_en: {
        DataName: "DataName",
        DeviceName: "DeviceName",
        DataValue: "DataValue",
        DataUnit: "DataUnit",
        RecordTime: {
          field: "RecordTime",
          callback: function (currentValue) {
            return dateFormat.formatDateTimeValue(currentValue, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields: {},
      json_meta: [[{
        " key ": " charset ",
        " value ": " utf- 8 "
      }]],
      SelectDateType: "Day",
      SelectDevice: [],
      SelectDateRange: dateTime.formatDateTime(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: dateRangeUtils.getDayDateRange(),
      SelectAlarmData: [],
      selectedQuerySchemeUuid: void 0,
      querySchemes: [],
      querySchemeModalVisible: false,
      querySchemeSaving: false,
      querySchemeName: "",
      querySchemeSaveAs: false,
      deviceTreeData: [],
      AlarmDataTree: [],
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      columns: [{
        slotName: "reporting.DataHistory.DeviceName",
        width: "10%",
        scopedSlots: {
          customRender: "serial",
          title: "reporting.DataHistory.DeviceName"
        },
        dataIndex: "DeviceName"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.DataName",
        scopedSlots: {
          customRender: "serial",
          title: "reporting.DataHistory.DataName"
        },
        dataIndex: "DataName"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.DataValue",
        scopedSlots: {
          customRender: "DataValue",
          title: "reporting.DataHistory.DataValue"
        },
        dataIndex: "DataValue"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.DataUnit",
        scopedSlots: {
          customRender: "DataUnit",
          title: "reporting.DataHistory.DataUnit"
        },
        dataIndex: "DataUnit"
      }, {
        width: "10%",
        slotName: "reporting.DataHistory.RecordTime",
        scopedSlots: {
          customRender: "RecordTime",
          title: "reporting.DataHistory.RecordTime"
        },
        dataIndex: "RecordTime"
      }],
      dataSource: [],
      conditionExpress: "",
      selectedRows: []
    };
  },
  authorize: {
    deleteQueryScheme: "delete"
  },
  mounted: function () {
    "CN" == this.$i18n.locale ? (this.json_fields_cn = objectSpread(objectSpread(objectSpread(objectSpread(objectSpread({}, this.$t("status.exportDataName"), "DataName"), this.$t("status.exportDevice"), "DeviceName"), this.$t("status.exportDataValue"), "DataValue"), this.$t("status.exportDataUnit"), "DataUnit"), this.$t("status.exportRecordTime"), {
      field: "RecordTime",
      callback: function (entryValue) {
        return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
      }
    }), this.json_fields = this.json_fields_cn) : this.json_fields = this.json_fields_en;
    this.exportName = this.$t("reporting.DataHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xls";
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (dataValue) {
      return dateFormat.formatDateTimeValue(dataValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.getQuerySchemeList();
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    chargeDateType: function (event) {
      var fieldValue = event.target.value;
      "Day" == fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD") : "Weekly" == fieldValue ? this.SelectDateRange = dateRangeUtils.getWeekDateRange() : "Month" == fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM") : (this.DiyDateValue = dateRangeUtils.getDayDateRange(), this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue));
    },
    SelectTreeDevice: function (optionValue, inputValue, resultValue) {
      this.GetDeviceModelDataList();
    },
    handleSearch: function (cellValue) {
      var componentInstance = this;
      this.valueData = cellValue;
      cellValue ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (item) {
        item.name.indexOf(cellValue) >= 0 && componentInstance.frontDataZ.push(item);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValue2 = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValue2 === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValue2 < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValue3 = this.treePageSize * (scrollPageValue || 1),
            itemList = [],
            textValue = "";
          textValue = this.dataZ.length > computedValue3 ? computedValue3 : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (item2, itemIndex) {
            itemIndex < textValue && itemList.push(item2);
          }) : this.dataZ.forEach(function (item3, itemIndex2) {
            itemIndex2 < textValue && itemList.push(item3);
          });
          this.frontDataZ = itemList;
        }
      }
    },
    handleExport: function () {
      var componentInstance2 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance2.isLoadExecl = true, componentInstance2.loadExecl = componentInstance2.$message.loading(componentInstance2.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstance2.dataSource, componentInstance2.json_fields, componentInstance2.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstance2.$message.destroy(componentInstance2.loadExecl), componentInstance2.isLoadExecl = false, prevValue.finish(5);
            case 9:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (toLowerCaseValue, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue.toLowerCase()) >= 0;
    },
    parseSchemeList: function (rowValue) {
      if (Array.isArray(rowValue)) return rowValue;
      if ("string" != typeof rowValue || "" === rowValue) return [];
      try {
        var parsedData = JSON.parse(rowValue);
        return Array.isArray(parsedData) ? parsedData : [];
      } catch (localValue) {
        return [];
      }
    },
    getQuerySchemeList: function () {
      var componentInstance3 = this;
      dataHistoryApi.getReportQuerySchemeList({
        reportType: "data_history"
      }).then(function (response) {
        response.data.code === 0 && (componentInstance3.querySchemes = response.data.list || []);
      });
    },
    getSelectedQueryScheme: function () {
      var componentInstance4 = this;
      return this.querySchemes.find(function (item4) {
        return item4.uuid === componentInstance4.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function (payloadValue) {
      this.selectedQuerySchemeUuid = payloadValue;
      this.handleQuerySchemeChange(payloadValue);
    },
    handleQuerySchemeChange: function (valueA) {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue2() {
        var localValue2;
        return regeneratorRuntime.a().wrap(function (prevValue2) {
          for (;;) switch (prevValue2.prev = prevValue2.next) {
            case 0:
              if (valueA) {
                prevValue2.next = 2;
                break;
              }
              return prevValue2.abrupt("return");
            case 2:
              if (localValue2 = componentInstance5.getSelectedQueryScheme()) {
                prevValue2.next = 5;
                break;
              }
              return prevValue2.abrupt("return");
            case 5:
              return componentInstance5.SelectDevice = componentInstance5.parseSchemeList(localValue2.deviceList), componentInstance5.SelectDateType = localValue2.dateType || componentInstance5.SelectDateType, prevValue2.next = 9, componentInstance5.GetDeviceModelDataList(true);
            case 9:
              componentInstance5.SelectAlarmData = componentInstance5.parseSchemeList(localValue2.dataList);
            case 10:
            case "end":
              return prevValue2.stop();
          }
        }, resolveValue2);
      }))();
    },
    cleanSelectedAlarmData: function () {
      if (Array.isArray(this.SelectAlarmData) && this.SelectAlarmData.length !== 0) {
        var valueSet = new Set(this.dataZ.map(function (item5) {
          return item5.uuid;
        }));
        this.SelectAlarmData = this.SelectAlarmData.filter(function (item6) {
          return valueSet.has(item6);
        });
      }
    },
    openSaveQuerySchemeModal: function (valueB) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var selectedValue = valueB ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = valueB;
        this.querySchemeName = selectedValue ? selectedValue.name : "";
        this.querySchemeModalVisible = true;
      } else this.$message.error(this.$t("status.msgPleaseSelectData"));
    },
    saveQueryScheme: function () {
      if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
        var selectedValue2 = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
          entityRecord = {
            uuid: selectedValue2 ? selectedValue2.uuid : "",
            name: this.querySchemeName.trim(),
            reportType: "data_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          componentInstance6 = this;
        this.querySchemeSaving = true;
        dataHistoryApi.saveReportQueryScheme(entityRecord).then(function (response2) {
          response2.data.code === 0 ? (componentInstance6.$message.success(componentInstance6.$t("status.msgSaveSuccess")), componentInstance6.querySchemeModalVisible = false, componentInstance6.selectedQuerySchemeUuid = response2.data.data.uuid, componentInstance6.getQuerySchemeList()) : componentInstance6.$message.error(componentInstance6.$t("status.msgSaveFailed"));
        }).finally(function () {
          componentInstance6.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function () {
      var getSelectedQuerySchemeValue = this.getSelectedQueryScheme();
      if (getSelectedQuerySchemeValue) {
        var componentInstance7 = this;
        this.$confirm({
          title: componentInstance7.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function () {
            return dataHistoryApi.deleteReportQueryScheme({
              uuid: getSelectedQuerySchemeValue.uuid
            }).then(function (response3) {
              response3.data.code === 0 ? (componentInstance7.$message.success(componentInstance7.$t("dataModel.deleteSuccess")), componentInstance7.selectedQuerySchemeUuid = void 0, componentInstance7.getQuerySchemeList()) : componentInstance7.$message.error(componentInstance7.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    GetDeviceModelDataList: function (valueC) {
      var componentInstance8 = this;
      this.AlarmDataTree = [];
      componentInstance8.dataZ = [];
      componentInstance8.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response4) {
        if (response4.data.code == 0) {
          for (var numericValue = 0; numericValue < response4.data.list.length; numericValue++) if (void 0 !== response4.data.list[numericValue].DataList && null != response4.data.list[numericValue].DataList) {
            for (var numericValue2 = 0; numericValue2 < response4.data.list[numericValue].DataList.length; numericValue2++) {
              componentInstance8.dataZ.push(response4.data.list[numericValue].DataList[numericValue2]);
              componentInstance8.AlarmDataTree.push(response4.data.list[numericValue].DataList[numericValue2]);
            }
          }
          componentInstance8.frontDataZ = componentInstance8.dataZ.slice(0, 100);
          valueC || componentInstance8.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function (valueD, valueE) {
      this.SelectDateRange = valueE;
    },
    onCustomDateChange: function (valueF) {
      this.DiyDateValue = Array.isArray(valueF) ? valueF : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (valueG, valueH) {
      this.SelectDateRange = valueG ? dateRangeUtils.getWeekDateRange(valueG) : [];
    },
    getMonitorTree: function () {
      var componentInstance9 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response5) {
        response5.data.code == 0 && (componentInstance9.deviceTreeData = response5.data.list);
      });
    },
    QueryHistoryDataList: function () {
      var componentInstance10 = this;
      componentInstance10.dataSource = [];
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (this.messageShowLoad = true, dataHistoryApi.getDataHistoryList(deviceListRecord).then(function (response6) {
        response6.data.code == 0 && (componentInstance10.dataSource = response6.data.list);
        componentInstance10.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.DataHistory.SelectDateError"));
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-15063817.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-ad09d550 0.4s linear infinite;
  animation: nprogress-spinner-ad09d550 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-ad09d550 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-ad09d550 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.alarm-workbench {
  --aw-primary: #13c2c2;
  --aw-bg: #f0f2f5;
  --aw-panel: #fff;
  --aw-panel2: #fafbfd;
  --aw-line: #e8ecf2;
  --aw-line2: #eef1f6;
  --aw-t1: #1d2739;
  --aw-t2: #61708a;
  --aw-t3: #9aa7bb;
  --aw-ok: #16a34a;
  --aw-warn: #f59e0b;
  --aw-danger: #ef4444;
}
.aw-head {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: end;
  -ms-flex-align: end;
  align-items: flex-end;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  margin-bottom: 16px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  gap: 12px;
}
.aw-title {
  font-size: 21px;
  font-weight: 750;
  letter-spacing: -0.3px;
  gap: 9px;
  margin: 0;
  color: var(--aw-t1);
}
.aw-title,
.aw-live {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.aw-live {
  gap: 5px;
  font-size: 11px;
  font-weight: 650;
  color: var(--aw-ok);
  background: rgba(22, 163, 74, 0.1);
  padding: 4px 9px;
  border-radius: 20px;
}
.aw-live i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--aw-ok);
  -webkit-animation: awPulse-ad09d550 1.8s infinite;
  animation: awPulse-ad09d550 1.8s infinite;
}
@-webkit-keyframes awPulse-ad09d550 {
  50% {
    opacity: 0.35;
  }
}
@keyframes awPulse-ad09d550 {
  50% {
    opacity: 0.35;
  }
}
.aw-head-r {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  color: var(--aw-t2);
  font-size: 12px;
}
.aw-updated {
  white-space: nowrap;
}
.aw-btn {
  border-radius: 7px;
  font-size: 12px;
}
.aw-btn-pri {
  background: var(--aw-primary);
  border-color: var(--aw-primary);
  color: #fff;
}
.aw-btn-pri:hover {
  -webkit-filter: brightness(1.08);
  filter: brightness(1.08);
  color: #fff;
}
.aw-btn-ok {
  background: var(--aw-ok);
  border-color: var(--aw-ok);
  color: #fff !important;
}
.aw-btn-ok:hover {
  -webkit-filter: brightness(1.08);
  filter: brightness(1.08);
  color: #fff !important;
}
.aw-btn-ok.ant-btn-disabled,
.aw-btn-ok.aw-btn-done {
  background: var(--aw-ok) !important;
  border-color: var(--aw-ok) !important;
  color: #fff !important;
  opacity: 0.6;
  cursor: not-allowed;
}
.aw-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 15px;
}
.aw-st {
  background: var(--aw-panel);
  border: 1px solid var(--aw-line);
  border-radius: 10px;
  padding: 14px 16px;
  -webkit-box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  -webkit-transition: 0.18s;
  transition: 0.18s;
}
.aw-st .on,
.aw-st:hover {
  border-color: var(--aw-primary);
  -webkit-transform: translateY(-2px);
  transform: translateY(-2px);
}
.aw-st.on:after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--aw-primary);
}
.aw-st-h {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.aw-st-h,
.aw-st-l {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.aw-st-l {
  font-size: 12px;
  color: var(--aw-t2);
  font-weight: 600;
  gap: 7px;
}
.aw-st-l i {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
.aw-st-v {
  font-size: 27px;
  font-weight: 750;
  margin: 8px 0 4px;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;
  color: var(--aw-t1);
}
.aw-st-v small {
  font-weight: 500;
  margin-left: 6px;
}
.aw-st-v small,
.aw-st-f {
  font-size: 11px;
  color: var(--aw-t3);
}
.aw-st-f b {
  font-weight: 700;
}
.aw-filter {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  margin-bottom: 14px;
}
.aw-main {
  width: 100%;
}
.aw-card {
  background: var(--aw-panel);
  border: 1px solid var(--aw-line);
  border-radius: 10px;
  -webkit-box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  box-shadow: 0 1px 3px rgba(20, 40, 70, 0.05), 0 6px 20px rgba(20, 40, 70, 0.04);
  overflow: hidden;
}
.aw-ch {
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 12px 15px;
  border-bottom: 1px solid var(--aw-line);
}
.aw-ch,
.aw-ch b {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.aw-ch b {
  font-size: 13.5px;
  font-weight: 700;
  gap: 8px;
  color: var(--aw-t1);
}
.aw-ch b span {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--aw-primary);
  background: #e6fffb;
  padding: 2px 7px;
  border-radius: 10px;
}
.aw-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.aw-table th {
  text-align: left;
  color: var(--aw-t3);
  font-size: 11px;
  font-weight: 600;
  padding: 10px 12px;
  background: var(--aw-panel2);
  border-bottom: 1px solid var(--aw-line);
  white-space: nowrap;
}
.aw-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--aw-line2);
  color: var(--aw-t2);
  white-space: nowrap;
}
.aw-table tbody tr {
  cursor: pointer;
  -webkit-transition: 0.13s;
  transition: 0.13s;
}
.aw-table tbody tr:hover {
  background: var(--aw-panel2);
}
.aw-table tbody tr.sel {
  background: #e6fffb;
}
.aw-table tbody tr.sel td:first-child {
  -webkit-box-shadow: inset 3px 0 0 var(--aw-primary);
  box-shadow: inset 3px 0 0 var(--aw-primary);
}
.aw-lv {
  font-size: 10.5px;
  font-weight: 750;
  padding: 3px 7px;
  border-radius: 5px;
  display: inline-block;
}
.aw-lv.l4 {
  background: rgba(239, 68, 68, 0.13);
  color: var(--aw-danger);
}
.aw-lv.l3 {
  background: rgba(245, 158, 11, 0.14);
  color: #d97706;
}
.aw-lv.l2 {
  background: #e6fffb;
  color: var(--aw-primary);
}
.aw-lv.l1 {
  background: rgba(107, 114, 128, 0.13);
  color: var(--aw-t2);
}
.aw-ct {
  color: var(--aw-t1);
  font-weight: 600;
  max-width: 260px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.aw-val {
  font-family: Consolas, monospace;
  color: var(--aw-danger);
  font-weight: 650;
}
.aw-stt {
  font-size: 11px;
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 5px;
  color: var(--aw-t2);
}
.aw-stt i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--aw-warn);
}
.aw-stt.done {
  color: var(--aw-ok);
}
.aw-stt.done i {
  background: var(--aw-ok);
}
.aw-empty-row {
  text-align: center;
  color: var(--aw-t3);
  padding: 28px 12px !important;
}
.aw-pager {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content: space-between;
  padding: 10px 15px;
  font-size: 11.5px;
  color: var(--aw-t3);
}
.aw-det-h {
  position: relative;
  padding: 15px 16px;
  border-bottom: 1px solid var(--aw-line);
}
.aw-det-close {
  position: absolute;
  right: 14px;
  top: 14px;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 8px;
  background: #f2f5f9;
  color: var(--aw-t2);
  display: grid;
  place-items: center;
  font-size: 14px;
  cursor: pointer;
  -webkit-transition: background 0.15s, color 0.15s;
  transition: background 0.15s, color 0.15s;
  outline: none;
}
.aw-det-close .anticon {
  font-size: 13px;
}
.aw-det-close:hover {
  background: #e6fffb;
  color: var(--aw-primary);
}
.aw-det-t {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 9px;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  padding-right: 38px;
}
.aw-det-t h3 {
  font-size: 15px;
  font-weight: 750;
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  min-width: 180px;
  line-height: 1.4;
  margin: 0;
  color: var(--aw-t1);
}
.aw-tag-s {
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 5px;
  background: rgba(245, 158, 11, 0.13);
  color: #d97706;
  font-weight: 700;
}
.aw-det-sub {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 14px;
  font-size: 11.5px;
  color: var(--aw-t3);
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
}
.aw-det-body {
  padding: 15px 16px;
}
.aw-sec {
  margin-bottom: 17px;
}
.aw-sec-t {
  font-size: 11px;
  color: var(--aw-t3);
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 10px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 7px;
}
.aw-sec-t em {
  font-style: normal;
  font-weight: 400;
  font-size: 10px;
  color: #c0c8d4;
}
.aw-sec-t:before {
  content: "";
  width: 3px;
  height: 11px;
  background: var(--aw-primary);
  border-radius: 2px;
}
.aw-dev {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 11px;
  border: 1px solid var(--aw-line);
  border-radius: 8px;
  padding: 10px 11px;
  background: var(--aw-panel2);
}
.aw-dev-ic {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: rgba(19, 194, 194, 0.1);
  color: var(--aw-primary);
  display: grid;
  place-items: center;
  -webkit-box-flex: 0;
  -ms-flex: none;
  flex: none;
}
.aw-dev-txt {
  min-width: 0;
}
.aw-dev-n {
  font-size: 12.5px;
  font-weight: 700;
  margin-bottom: 3px;
  color: var(--aw-t1);
}
.aw-dev-m,
.aw-dev-st {
  font-size: 11px;
  color: var(--aw-t3);
}
.aw-dev-st {
  margin-left: auto;
  text-align: right;
}
.aw-dev-st b {
  display: block;
  color: var(--aw-ok);
  font-size: 12px;
  margin-bottom: 2px;
}
.aw-kv {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px 12px;
}
.aw-kv div {
  font-size: 11.5px;
}
.aw-kv span {
  color: var(--aw-t3);
  display: block;
  margin-bottom: 3px;
}
.aw-kv b {
  font-weight: 650;
  color: var(--aw-t1);
  font-variant-numeric: tabular-nums;
}
.aw-kv b.red {
  color: var(--aw-danger);
}
.aw-chart {
  height: 118px;
  border: 1px solid var(--aw-line);
  border-radius: 8px;
  background: var(--aw-panel2);
  padding: 8px 9px;
}
.aw-chart svg {
  width: 100%;
  height: 100%;
}
.aw-tl {
  position: relative;
  padding-left: 20px;
}
.aw-tl:before {
  content: "";
  position: absolute;
  left: 5px;
  top: 7px;
  bottom: 10px;
  width: 1px;
  background: var(--aw-line);
}
.aw-ti {
  position: relative;
  margin-bottom: 14px;
}
.aw-ti:last-child {
  margin-bottom: 0;
}
.aw-ti:before {
  content: "";
  position: absolute;
  left: -19px;
  top: 3px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--aw-panel);
  border: 2px solid var(--aw-t3);
}
.aw-ti.act:before {
  background: var(--aw-primary);
  border-color: var(--aw-primary);
  -webkit-box-shadow: 0 0 0 3px #e6fffb;
  box-shadow: 0 0 0 3px #e6fffb;
}
.aw-ti.warn:before {
  border-color: var(--aw-danger);
}
.aw-ti b {
  font-size: 11.5px;
  font-weight: 650;
  display: block;
  margin-bottom: 3px;
  color: var(--aw-t1);
}
.aw-ti span {
  font-size: 11px;
  color: var(--aw-t3);
}
.aw-det-foot {
  border-top: 1px solid var(--aw-line);
  padding: 12px 16px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  gap: 8px;
}
.aw-det-foot .aw-btn {
  -webkit-box-flex: 1;
  -ms-flex: 1;
  flex: 1;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  font-size: 11.5px;
}
.aw-detail-pop {
  --aw-primary: #13c2c2;
  --aw-panel: #fff;
  --aw-panel2: #fafbfd;
  --aw-line: #e8ecf2;
  --aw-line2: #eef1f6;
  --aw-t1: #1d2739;
  --aw-t2: #61708a;
  --aw-t3: #9aa7bb;
  --aw-ok: #16a34a;
  --aw-warn: #f59e0b;
  --aw-danger: #ef4444;
  min-height: 100%;
  background: #fff;
}
.aw-detail-pop .aw-det-foot {
  position: sticky;
  bottom: 0;
  background: #fff;
  z-index: 2;
}
@media (max-width: 1200px) {
  .aw-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
<style>
/* 反编译自原项目编译样式 chunk-46e92a8e.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
}
.disabled,
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.plus-icon-enter-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-enter {
  opacity: 0;
}
.plus-icon-leave-active {
  -webkit-transition: opacity 0.5s;
  transition: opacity 0.5s;
}
.plus-icon-leave-to {
  opacity: 0;
}
.plus-icon-enter-to {
  opacity: 1;
}
.code-box-actions {
  padding-top: 12px;
  text-align: center;
  opacity: 0.7;
  -webkit-transition: opacity 0.3s;
  transition: opacity 0.3s;
}
.code-box-meta .demo-description > h4,
.code-box-meta > h4 {
  position: absolute;
  top: -14px;
  padding: 1px 8px;
  margin-left: 16px;
  color: #777;
  border-radius: 2px 2px 0 0;
  background: #fff;
  font-size: 14px;
  width: auto;
}
.code-box {
  border: 1px solid #ebedf0;
  border-radius: 2px;
  display: inline-block;
  width: 100%;
  position: relative;
  margin: 0 0 16px;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.search {
  margin-bottom: 54px;
}
.fold {
  width: calc(100% - 216px);
  display: inline-block;
}
.operator {
  margin-bottom: 18px;
}
.data-query-scheme-bar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  height: 36px;
  white-space: nowrap;
  background: #fff;
}
.data-query-scheme-label {
  -webkit-box-flex: 0;
  -ms-flex: 0 0 auto;
  flex: 0 0 auto;
  color: rgba(0, 0, 0, 0.85);
  font-size: 13px;
}
.data-query-scheme-action,
.data-query-scheme-more {
  width: 24px;
  height: 24px;
  min-width: 24px;
  padding: 0;
  line-height: 22px;
  vertical-align: top;
}
.data-query-scheme-action ::v-deep .anticon,
.data-query-scheme-more ::v-deep .anticon {
  line-height: 1;
}
.data-query-scheme-list {
  max-height: 96px;
  overflow-y: auto;
  padding: 2px 0;
}
.data-query-scheme-empty,
.data-query-scheme-option {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 12px;
  color: rgba(0, 0, 0, 0.65);
  cursor: pointer;
}
.data-query-scheme-option.active,
.data-query-scheme-option:hover {
  background: #e6fffb;
  color: #13c2c2;
}
.data-query-scheme-option span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.data-query-scheme-empty {
  color: rgba(0, 0, 0, 0.35);
  cursor: default;
}
.data-query-scheme-divider {
  margin: 0;
}
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
  }
  .data-query-scheme-bar {
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
  }
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.data-history-date-picker-dropdown .ant-calendar,
.data-history-date-picker-dropdown .ant-calendar-date-panel,
.data-history-date-picker-dropdown .ant-calendar-footer,
.data-history-date-picker-dropdown .ant-calendar-input-wrap,
.data-history-date-picker-dropdown .ant-calendar-panel,
.data-history-date-picker-dropdown .ant-calendar-time-picker,
.data-history-date-picker-dropdown .ant-calendar-time-picker-inner,
.data-history-date-picker-dropdown .ant-calendar-time-picker-select {
  color: var(--foreColor, #1f2937);
  background: var(--backColor, #fff);
  border-color: var(--SearchBorderColor, #d9d9d9);
}
.data-history-date-picker-dropdown .ant-calendar-column-header,
.data-history-date-picker-dropdown .ant-calendar-column-header-inner,
.data-history-date-picker-dropdown .ant-calendar-header,
.data-history-date-picker-dropdown .ant-calendar-header a,
.data-history-date-picker-dropdown .ant-calendar-month-select,
.data-history-date-picker-dropdown .ant-calendar-next-century-btn,
.data-history-date-picker-dropdown .ant-calendar-next-month-btn,
.data-history-date-picker-dropdown .ant-calendar-next-year-btn,
.data-history-date-picker-dropdown .ant-calendar-prev-century-btn,
.data-history-date-picker-dropdown .ant-calendar-prev-month-btn,
.data-history-date-picker-dropdown .ant-calendar-prev-year-btn,
.data-history-date-picker-dropdown .ant-calendar-title,
.data-history-date-picker-dropdown .ant-calendar-year-select {
  color: var(--SearchColor, #1f2937) !important;
  background: var(--backColor, #fff) !important;
  border-color: var(--SearchBorderColor, #d9d9d9) !important;
}
.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:before {
  background: var(--hoverColor, #dbeafe) !important;
}
.data-history-date-picker-dropdown
  .ant-calendar-range
  .ant-calendar-in-range-cell:not(.ant-calendar-selected-start-date):not(.ant-calendar-selected-end-date)
  .ant-calendar-date,
.data-history-date-picker-dropdown
  .ant-calendar-range
  .ant-calendar-in-range-cell:not(.ant-calendar-selected-start-date):not(.ant-calendar-selected-end-date)
  > div {
  color: var(--selectedTextColor, #1f4fc9) !important;
  background: transparent !important;
}
.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-end-date .ant-calendar-date,
.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-end-date .ant-calendar-date:hover,
.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-start-date .ant-calendar-date,
.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-start-date .ant-calendar-date:hover {
  color: var(--actionButtonColor, #ffffff) !important;
  background: var(--actionButtonBackColor, #2f6fed) !important;
  border-color: var(--actionButtonBorderColor, #2f6fed) !important;
  font-weight: 600;
}
</style>
