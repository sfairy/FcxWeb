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

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
const computedValue = moment;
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
      cellValue ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (entryItem) {
        entryItem.name.indexOf(cellValue) >= 0 && componentInstance.frontDataZ.push(entryItem);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValueSecondary = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValueSecondary === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValueSecondary < clientHeightValue + 5) {
          this.scrollPage = this.scrollPage + 1;
          var scrollPageValue = this.scrollPage,
            computedValueTertiary = this.treePageSize * (scrollPageValue || 1),
            itemList = [],
            textValue = "";
          textValue = this.dataZ.length > computedValueTertiary ? computedValueTertiary : this.dataZ.length;
          this.valueData ? this.allDataZ.forEach(function (entryItemSecondary, itemIndex) {
            itemIndex < textValue && itemList.push(entryItemSecondary);
          }) : this.dataZ.forEach(function (entryItemTertiary, itemIndexSecondary) {
            itemIndexSecondary < textValue && itemList.push(entryItemTertiary);
          });
          this.frontDataZ = itemList;
        }
      }
    },
    handleExport: function () {
      var componentInstanceSecondary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceSecondary.isLoadExecl = true, componentInstanceSecondary.loadExecl = componentInstanceSecondary.$message.loading(componentInstanceSecondary.$t("reporting.DataHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceSecondary.dataSource, componentInstanceSecondary.json_fields, componentInstanceSecondary.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstanceSecondary.$message.destroy(componentInstanceSecondary.loadExecl), componentInstanceSecondary.isLoadExecl = false, prevValue.finish(5);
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
      var componentInstanceTertiary = this;
      dataHistoryApi.getReportQuerySchemeList({
        reportType: "data_history"
      }).then(function (response) {
        response.data.code === 0 && (componentInstanceTertiary.querySchemes = response.data.list || []);
      });
    },
    getSelectedQueryScheme: function () {
      var componentInstanceQuaternary = this;
      return this.querySchemes.find(function (entryItemQuaternary) {
        return entryItemQuaternary.uuid === componentInstanceQuaternary.selectedQuerySchemeUuid;
      });
    },
    applyQueryScheme: function (payloadValue) {
      this.selectedQuerySchemeUuid = payloadValue;
      this.handleQuerySchemeChange(payloadValue);
    },
    handleQuerySchemeChange: function (fieldValueSecondary) {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValueSecondary() {
        var currentValueSecondary;
        return regeneratorRuntime.a().wrap(function (iteratorState) {
          for (;;) switch (iteratorState.prev = iteratorState.next) {
            case 0:
              if (fieldValueSecondary) {
                iteratorState.next = 2;
                break;
              }
              return iteratorState.abrupt("return");
            case 2:
              if (currentValueSecondary = componentInstanceQuinary.getSelectedQueryScheme()) {
                iteratorState.next = 5;
                break;
              }
              return iteratorState.abrupt("return");
            case 5:
              return componentInstanceQuinary.SelectDevice = componentInstanceQuinary.parseSchemeList(currentValueSecondary.deviceList), componentInstanceQuinary.SelectDateType = currentValueSecondary.dateType || componentInstanceQuinary.SelectDateType, iteratorState.next = 9, componentInstanceQuinary.GetDeviceModelDataList(true);
            case 9:
              componentInstanceQuinary.SelectAlarmData = componentInstanceQuinary.parseSchemeList(currentValueSecondary.dataList);
            case 10:
            case "end":
              return iteratorState.stop();
          }
        }, resolveValueSecondary);
      }))();
    },
    cleanSelectedAlarmData: function () {
      if (Array.isArray(this.SelectAlarmData) && this.SelectAlarmData.length !== 0) {
        var valueSet = new Set(this.dataZ.map(function (entryItemQuinary) {
          return entryItemQuinary.uuid;
        }));
        this.SelectAlarmData = this.SelectAlarmData.filter(function (entryItemSenary) {
          return valueSet.has(entryItemSenary);
        });
      }
    },
    openSaveQuerySchemeModal: function (fieldValueTertiary) {
      if (this.SelectAlarmData && this.SelectAlarmData.length !== 0) {
        var selectedValue = fieldValueTertiary ? null : this.getSelectedQueryScheme();
        this.querySchemeSaveAs = fieldValueTertiary;
        this.querySchemeName = selectedValue ? selectedValue.name : "";
        this.querySchemeModalVisible = true;
      } else this.$message.error(this.$t("status.msgPleaseSelectData"));
    },
    saveQueryScheme: function () {
      if (this.querySchemeName && "" !== this.querySchemeName.trim()) {
        var selectedValueSecondary = this.querySchemeSaveAs ? null : this.getSelectedQueryScheme(),
          entityRecord = {
            uuid: selectedValueSecondary ? selectedValueSecondary.uuid : "",
            name: this.querySchemeName.trim(),
            reportType: "data_history",
            deviceList: this.SelectDevice,
            dataList: this.SelectAlarmData,
            dateType: this.SelectDateType
          },
          componentInstanceSenary = this;
        this.querySchemeSaving = true;
        dataHistoryApi.saveReportQueryScheme(entityRecord).then(function (responseSecondary) {
          responseSecondary.data.code === 0 ? (componentInstanceSenary.$message.success(componentInstanceSenary.$t("status.msgSaveSuccess")), componentInstanceSenary.querySchemeModalVisible = false, componentInstanceSenary.selectedQuerySchemeUuid = responseSecondary.data.data.uuid, componentInstanceSenary.getQuerySchemeList()) : componentInstanceSenary.$message.error(componentInstanceSenary.$t("status.msgSaveFailed"));
        }).finally(function () {
          componentInstanceSenary.querySchemeSaving = false;
        });
      } else this.$message.error(this.$t("status.msgPleaseInputSchemeName"));
    },
    deleteQueryScheme: function () {
      var getSelectedQuerySchemeValue = this.getSelectedQueryScheme();
      if (getSelectedQuerySchemeValue) {
        var componentInstanceSeptenary = this;
        this.$confirm({
          title: componentInstanceSeptenary.$t("dataHistoryReport.confirmDeleteScheme"),
          onOk: function () {
            return dataHistoryApi.deleteReportQueryScheme({
              uuid: getSelectedQuerySchemeValue.uuid
            }).then(function (responseTertiary) {
              responseTertiary.data.code === 0 ? (componentInstanceSeptenary.$message.success(componentInstanceSeptenary.$t("dataModel.deleteSuccess")), componentInstanceSeptenary.selectedQuerySchemeUuid = void 0, componentInstanceSeptenary.getQuerySchemeList()) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("status.msgDeleteFailed"));
            });
          }
        });
      }
    },
    GetDeviceModelDataList: function (fieldValueQuaternary) {
      var componentInstanceOctonary = this;
      this.AlarmDataTree = [];
      componentInstanceOctonary.dataZ = [];
      componentInstanceOctonary.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      return monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseQuaternary) {
        if (responseQuaternary.data.code == 0) {
          for (var numericValue = 0; numericValue < responseQuaternary.data.list.length; numericValue++) if (void 0 !== responseQuaternary.data.list[numericValue].DataList && null != responseQuaternary.data.list[numericValue].DataList) {
            for (var numericValueSecondary = 0; numericValueSecondary < responseQuaternary.data.list[numericValue].DataList.length; numericValueSecondary++) {
              componentInstanceOctonary.dataZ.push(responseQuaternary.data.list[numericValue].DataList[numericValueSecondary]);
              componentInstanceOctonary.AlarmDataTree.push(responseQuaternary.data.list[numericValue].DataList[numericValueSecondary]);
            }
          }
          componentInstanceOctonary.frontDataZ = componentInstanceOctonary.dataZ.slice(0, 100);
          fieldValueQuaternary || componentInstanceOctonary.cleanSelectedAlarmData();
        }
      });
    },
    onDateChange: function (fieldValueQuinary, fieldValueSenary) {
      this.SelectDateRange = fieldValueSenary;
    },
    onCustomDateChange: function (fieldValueSeptenary) {
      this.DiyDateValue = Array.isArray(fieldValueSeptenary) ? fieldValueSeptenary : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (fieldValueOctonary, fieldValueNonary) {
      this.SelectDateRange = fieldValueOctonary ? dateRangeUtils.getWeekDateRange(fieldValueOctonary) : [];
    },
    getMonitorTree: function () {
      var componentInstanceNonary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (responseQuinary) {
        responseQuinary.data.code == 0 && (componentInstanceNonary.deviceTreeData = responseQuinary.data.list);
      });
    },
    QueryHistoryDataList: function () {
      var componentInstanceDenary = this;
      componentInstanceDenary.dataSource = [];
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange
      };
      "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? (this.messageShowLoad = true, dataHistoryApi.getDataHistoryList(deviceListRecord).then(function (responseSenary) {
        responseSenary.data.code == 0 && (componentInstanceDenary.dataSource = responseSenary.data.list);
        componentInstanceDenary.messageShowLoad = false;
      })) : this.$message.error(this.$t("reporting.DataHistory.SelectDateError"));
    }
  }
};</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.plus-icon-enter-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-enter{opacity:0}.plus-icon-leave-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to{opacity:0}.plus-icon-enter-to{opacity:1}.code-box-actions{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta .demo-description>h4,.code-box-meta>h4{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}.code-box{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}.data-query-scheme-bar{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:4px;padding:6px 8px;height:36px;white-space:nowrap;background:#fff}.data-query-scheme-label{-webkit-box-flex:0;-ms-flex:0 0 auto;flex:0 0 auto;color:rgba(0,0,0,.85);font-size:13px}.data-query-scheme-action,.data-query-scheme-more{width:24px;height:24px;min-width:24px;padding:0;line-height:22px;vertical-align:top}.data-query-scheme-action ::v-deep .anticon,.data-query-scheme-more ::v-deep .anticon{line-height:1}.data-query-scheme-list{max-height:96px;overflow-y:auto;padding:2px 0}.data-query-scheme-empty,.data-query-scheme-option{display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:6px;height:28px;padding:0 12px;color:rgba(0,0,0,.65);cursor:pointer}.data-query-scheme-option.active,.data-query-scheme-option:hover{background:#e6fffb;color:#13c2c2}.data-query-scheme-option span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.data-query-scheme-empty{color:rgba(0,0,0,.35);cursor:default}.data-query-scheme-divider{margin:0}@media screen and (max-width:900px){.fold{width:100%}.data-query-scheme-bar{-ms-flex-wrap:wrap;flex-wrap:wrap}}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}.data-history-date-picker-dropdown .ant-calendar,.data-history-date-picker-dropdown .ant-calendar-date-panel,.data-history-date-picker-dropdown .ant-calendar-footer,.data-history-date-picker-dropdown .ant-calendar-input-wrap,.data-history-date-picker-dropdown .ant-calendar-panel,.data-history-date-picker-dropdown .ant-calendar-time-picker,.data-history-date-picker-dropdown .ant-calendar-time-picker-inner,.data-history-date-picker-dropdown .ant-calendar-time-picker-select{color:var(--foreColor,#1f2937);background:var(--backColor,#fff);border-color:var(--SearchBorderColor,#d9d9d9)}.data-history-date-picker-dropdown .ant-calendar-column-header,.data-history-date-picker-dropdown .ant-calendar-column-header-inner,.data-history-date-picker-dropdown .ant-calendar-header,.data-history-date-picker-dropdown .ant-calendar-header a,.data-history-date-picker-dropdown .ant-calendar-month-select,.data-history-date-picker-dropdown .ant-calendar-next-century-btn,.data-history-date-picker-dropdown .ant-calendar-next-month-btn,.data-history-date-picker-dropdown .ant-calendar-next-year-btn,.data-history-date-picker-dropdown .ant-calendar-prev-century-btn,.data-history-date-picker-dropdown .ant-calendar-prev-month-btn,.data-history-date-picker-dropdown .ant-calendar-prev-year-btn,.data-history-date-picker-dropdown .ant-calendar-title,.data-history-date-picker-dropdown .ant-calendar-year-select{color:var(--SearchColor,#1f2937)!important;background:var(--backColor,#fff)!important;border-color:var(--SearchBorderColor,#d9d9d9)!important}.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:before{background:var(--hoverColor,#dbeafe)!important}.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:not(.ant-calendar-selected-start-date):not(.ant-calendar-selected-end-date) .ant-calendar-date,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:not(.ant-calendar-selected-start-date):not(.ant-calendar-selected-end-date)>div{color:var(--selectedTextColor,#1f4fc9)!important;background:transparent!important}.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-end-date .ant-calendar-date,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-end-date .ant-calendar-date:hover,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-start-date .ant-calendar-date,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-start-date .ant-calendar-date:hover{color:var(--actionButtonColor,#ffffff)!important;background:var(--actionButtonBackColor,#2f6fed)!important;border-color:var(--actionButtonBorderColor,#2f6fed)!important;font-weight:600}
</style>

