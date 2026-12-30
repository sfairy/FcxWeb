<template>
<a-card>
  <div class="hist-query-form">
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" :getPopupContainer="getPopupContainer" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select :getPopupContainer="getPopupContainer" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
              </a-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DateType')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-radio-group v-model="SelectDateType" @change="chargeDateType">
                <a-radio-button value="Day">
                  {{ " "+$t("reporting.AlarmHistory.DateDayType")+" " }}</a-radio-button>
                  <a-radio-button value="Weekly">
                    {{ " "+$t("reporting.AlarmHistory.DateWeeklyType")+" " }}</a-radio-button>
                    <a-radio-button value="Month">
                      {{ " "+$t("reporting.AlarmHistory.DateMonthType")+" " }}</a-radio-button>
                      <a-radio-button value="Diy">
                        {{ " "+$t("reporting.AlarmHistory.DateDiyType")+" " }}</a-radio-button>
                      </a-radio-group>
                    </a-form-item>
                  </a-col>
                </a-row>
                <a-row>
                  <a-col md="8" sm="24">
                    <a-form-item :label="$t('reporting.AlarmHistory.SelectDate')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <template v-if="'Day'==SelectDateType">
                        <a-date-picker :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" style="width: 100%" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="'Month'==SelectDateType">
                        <a-month-picker :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" style="width: 100%" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="'Weekly'==SelectDateType">
                        <a-week-picker :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" style="width: 100%" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="'Diy'==SelectDateType">
                        <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :getCalendarContainer="getPopupContainer" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                      <template v-else>
                      </template>
                    </a-form-item>
                  </a-col>
                  <a-col :md="getWindowColMd" sm="24" style="margin-left: 10px">
                    <a-form-item :label="$t('reporting.AlarmHistory.TimeWindows')" :labelCol="{span:6}" :wrapperCol="{span:10,offset:1}">
                      <a-input v-model="dataWindows">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <template v-if="'Diy'==SelectDateType">
                    <a-col md="3" sm="24">
                      <span style="float: right; margin-top: 3px">
                        <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                          {{ $t("reporting.AlarmHistory.Query") }}</a-button>
                        </span>
                      </a-col>
                    </template>
                    <template v-else>
                      <a-col md="2" sm="24">
                        <span style="float: right; margin-top: 3px">
                          <a-button :disabled="messageShowLoad" type="primary" @click="QueryHistoryDataList">
                            {{ $t("reporting.AlarmHistory.Query") }}</a-button>
                          </span>
                        </a-col>
                      </template>
                      <a-col md="2" sm="24">
                        <span style="float: left; margin-top: 3px">
                          <a-button :disabled="isLoadExecl||!dataSource.length" type="default" style="margin-left: 5px" @click="handleExport">
                            {{ $t("reporting.AlarmHistory.Export") }}</a-button>
                          </span>
                        </a-col>
                      </a-row>
                    </div>
                  </a-form>
                </div>
                <a-spin :spinning="messageShowLoad" :tip="$t('diyReport.QueryLoading')" style="padding: 1px">
                  <template v-if="dataSource.length||messageShowLoad">
                    <a-table :pagination="tablePagination" :columns="columns" :data-source="dataSource" :rowKey="function(rowKeyEvent){return rowKeyEvent.key;}" :scroll="tableScroll" bo="">
                      <template v-for="(vforEvent, vforEvent2) in columns">
                        <template>
                          <span :key="vforEvent2">
                            {{ $t(vforEvent.slotName) }}</span>
                          </template>
                        </template>
                        <template #MainTime="slotScope">
                          <span>
                            {{ " "+formatDate(slotScope)+" " }}</span>
                          </template>
                        </a-table>
                      </template>
                      <template v-else>
                        <div style="text-align: center; padding: 40px; color: #999">
                          {{ " "+$t("reporting.AlarmHistory.NoData")+" " }}</div>
                        </template>
                      </a-spin>
                    </a-card>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import * as regeneratorRuntime from "@/utils/runtime/regeneratorRuntime.js";
import * as asyncToGenerator from "@/utils/runtime/asyncToGenerator.js";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as dataHistoryApi from "@/api/services/dataHistoryApi.js";
import * as moment2 from "@/constants/modules/moment.js";
import * as dateTime from "@/utils/modules/dateTime.js";
import * as dateRangeUtils from "@/utils/modules/dateRangeUtils.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as excelExportUtils from "@/utils/modules/excelExportUtils.js";
import * as i18n from "@/constants/modules/i18n.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as popupContainerModule from "@/mixins/popupContainer.js";
const computedValue = interopDefault(moment2);
export default {
  mixins: [popupContainerModule.popupContainerMixin],
  name: "DataHistoryQueryReport",
  components: {},
  props: {
    tablePagination: {
      type: Object,
      default: function () {
        return {
          pageSize: 15,
          showSizeChanger: true,
          showTotal: function (itemValue) {
            return "".concat(itemValue);
          }
        };
      },
      required: true
    },
    fitHeight: {
      type: Number,
      default: 0
    }
  },
  computed: {
    tableScroll: function () {
      var selectedValue = this.fitHeight > 0 ? this.fitScrollY : 0;
      return extendsHelper(extendsHelper({
        x: "max-content"
      }, selectedValue > 0 ? {
        y: selectedValue
      } : {}), {}, {
        scrollToFirstRowOnChange: true
      });
    },
    getWindowColMd: function () {
      return "Diy" === this.SelectDateType ? 10 : 8;
    },
    getWindowInputWidth: function () {
      return window.innerWidth < 992 ? "100%" : "Diy" === this.SelectDateType ? "180px" : "100%";
    }
  },
  data: function () {
    return {
      moment: computedValue.a,
      dataWindows: 30,
      pagination: {
        pageSize: 15,
        showSizeChanger: true,
        showTotal: null
      },
      dataZ: [],
      valueData: "",
      treePageSize: 100,
      scrollPage: 1,
      frontDataZ: [],
      fitScrollY: 0,
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {
        "记录时间": {
          field: "MainTime",
          callback: function (currentValue) {
            return dateFormat.formatDateTimeValue(currentValue, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields_en: {
        "Record Time": {
          field: "MainTime",
          callback: function (entryValue) {
            return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields: {},
      json_meta: [[{
        key: "charset",
        value: "utf-8"
      }]],
      SelectDateType: "Day",
      SelectDevice: [],
      SelectDateRange: dateTime.formatDateTime(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: dateRangeUtils.getDayDateRange(),
      SelectAlarmData: [],
      deviceTreeData: [],
      AlarmDataTree: [],
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      baseColumns: [{
        width: "180px",
        slotName: "reporting.DataHistory.RecordTime",
        scopedSlots: {
          customRender: "MainTime",
          title: "reporting.DataHistory.RecordTime"
        },
        dataIndex: "MainTime",
        fixed: "left",
        align: "center",
        customCell: function () {
          return {
            style: {
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          };
        }
      }],
      columns: [],
      dataSource: [],
      conditionExpress: "",
      selectedRows: [],
      rawApiData: [],
      cacheDeviceNames: [],
      cacheDataNames: []
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    var componentInstance = this;
    this.pagination.showTotal = function (dataValue) {
      return "".concat(componentInstance.$t("reporting.AlarmHistory.Total"), " ").concat(dataValue, " ").concat(componentInstance.$t("reporting.AlarmHistory.Records"));
    };
    this.json_fields = "CN" === this.$i18n.locale ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
    this.exportName = "".concat(this.$t("reporting.AlarmHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
    this.fitHeight > 0 && (this.$nextTick(function () {
      return componentInstance.updateFitScrollY();
    }), "undefined" != typeof ResizeObserver && (this._fitResizeObserver = new ResizeObserver(function () {
      return componentInstance.updateFitScrollY();
    }), this.$el && this._fitResizeObserver.observe(this.$el)), window.addEventListener("resize", this.updateFitScrollY));
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (optionValue) {
      return dateFormat.formatDateTimeValue(optionValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.columns = toConsumableArray(this.baseColumns);
  },
  updated: function () {
    this.fitHeight > 0 && this.updateFitScrollY();
  },
  beforeDestroy: function () {
    this._fitResizeObserver && (this._fitResizeObserver.disconnect(), this._fitResizeObserver = null);
    window.removeEventListener("resize", this.updateFitScrollY);
  },
  watch: {
    fitHeight: function () {
      var componentInstance2 = this;
      this.$nextTick(function () {
        return componentInstance2.updateFitScrollY();
      });
    },
    "$i18n.locale": function (inputValue) {
      this.json_fields = "CN" === inputValue ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
      this.syncExportFields();
    }
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    updateFitScrollY: function () {
      var componentInstance3 = this;
      if (this.fitHeight > 0 && this.$el && !this._fitUpdating) {
        this._fitUpdating = true;
        this.$nextTick(function () {
          componentInstance3._fitUpdating = false;
        });
        var $elValue = this.$el,
          querySelectorValue = $elValue.querySelector(".hist-query-form"),
          querySelectorValue2 = $elValue.querySelector(".ant-pagination"),
          querySelectorValue3 = $elValue.querySelector(".ant-card-body"),
          numericValue = 0;
        if (querySelectorValue3) {
          var getComputedStyleValue = window.getComputedStyle(querySelectorValue3);
          numericValue = (parseFloat(getComputedStyleValue.paddingTop) || 0) + (parseFloat(getComputedStyleValue.paddingBottom) || 0);
        }
        var selectedValue2 = querySelectorValue ? querySelectorValue.offsetHeight : 0,
          selectedValue3 = querySelectorValue2 ? querySelectorValue2.offsetHeight : 0,
          querySelectorValue4 = $elValue.querySelector(".ant-table-thead"),
          selectedValue4 = querySelectorValue4 ? querySelectorValue4.offsetHeight : 39,
          floorValue = Math.floor(this.fitHeight - numericValue - selectedValue2 - selectedValue4 - selectedValue3 - 14),
          selectedValue5 = floorValue > 40 ? floorValue : 0;
        selectedValue5 !== this.fitScrollY && (this.fitScrollY = selectedValue5);
      }
    },
    getPopupContainer: function (resultValue) {
      return this.getUnscaledPopupContainer(resultValue);
    },
    chargeDateType: function (event) {
      var fieldValue = event.target.value;
      "Day" === fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD") : "Weekly" === fieldValue ? this.SelectDateRange = dateRangeUtils.getWeekDateRange() : "Month" === fieldValue ? this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM") : (this.DiyDateValue = dateRangeUtils.getDayDateRange(), this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue));
    },
    SelectTreeDevice: function (cellValue, rowValue, payloadValue) {
      this.GetDeviceModelDataList();
    },
    handleSearch: function (valueA) {
      var componentInstance4 = this;
      this.valueData = valueA;
      valueA ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (item) {
        item.name.indexOf(valueA) >= 0 && componentInstance4.frontDataZ.push(item);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValue2 = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValue2 === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValue2 < clientHeightValue + 5) {
          this.scrollPage += 1;
          var minValue = Math.min(this.treePageSize * this.scrollPage, this.dataZ.length),
            selectedValue6 = this.valueData ? this.allDataZ.slice(0, minValue) : this.dataZ.slice(0, minValue);
          this.frontDataZ = selectedValue6;
        }
      }
    },
    handleExport: function () {
      var componentInstance5 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstance5.isLoadExecl = true, componentInstance5.loadExecl = componentInstance5.$message.loading(componentInstance5.$t("reporting.AlarmHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstance5.dataSource, componentInstance5.json_fields, componentInstance5.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstance5.$message.destroy(componentInstance5.loadExecl), componentInstance5.isLoadExecl = false, prevValue.finish(5);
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
    GetDeviceModelDataList: function (valueB) {
      var componentInstance6 = this;
      this.AlarmDataTree = [];
      componentInstance6.dataZ = [];
      componentInstance6.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response) {
        response.data.code === 0 && (response.data.list.forEach(function (item2) {
          item2.DataList && item2.DataList.length && item2.DataList.forEach(function (item3) {
            componentInstance6.dataZ.push(item3);
            componentInstance6.AlarmDataTree.push(item3);
          });
        }), componentInstance6.frontDataZ = componentInstance6.dataZ.slice(0, 100));
      });
    },
    onDateChange: function (valueC, valueD) {
      this.SelectDateRange = valueD;
    },
    onCustomDateChange: function (valueE) {
      this.DiyDateValue = Array.isArray(valueE) ? valueE : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (valueF, valueG) {
      this.SelectDateRange = valueF ? dateRangeUtils.getWeekDateRange(valueF) : [];
    },
    getMonitorTree: function () {
      var componentInstance7 = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (response2) {
        response2.data.code === 0 && (componentInstance7.deviceTreeData = response2.data.list);
      });
    },
    handleApiData: function (lengthValue) {
      if (!lengthValue || !lengthValue.length) return {
        tableData: [],
        deviceNames: [],
        dataNames: []
      };
      var normalizedList = Array.from(new Set(lengthValue.flatMap(function (itemsValue) {
          return itemsValue.Items.map(function (item4) {
            return item4.DeviceName;
          });
        }))),
        sortValue = Array.from(new Set(lengthValue.flatMap(function (itemsValue2) {
          return itemsValue2.Items.map(function (item5) {
            return item5.DataName;
          });
        }))).sort(),
        derivedList = lengthValue.map(function (item6, itemIndex) {
          var entityRecord = {
            key: "row_".concat(itemIndex, "_").concat(item6.MainTime),
            MainTime: item6.MainTime
          };
          return normalizedList.forEach(function (item7) {
            sortValue.forEach(function (item8) {
              var findValue = item6.Items.find(function (item9) {
                return item9.DeviceName === item7 && item9.DataName === item8;
              });
              entityRecord["".concat(item7, "_").concat(item8)] = findValue ? findValue.DataValue : "-";
            });
          }), entityRecord;
        });
      return {
        tableData: derivedList,
        deviceNames: normalizedList,
        dataNames: sortValue
      };
    },
    generateDynamicColumns: function (lengthValue2, lengthValue3) {
      return lengthValue2.length && lengthValue3.length ? lengthValue2.flatMap(function (valueH) {
        return lengthValue3.map(function (item10) {
          return {
            width: "".concat(88 / (lengthValue2.length * lengthValue3.length), "%"),
            dataIndex: "".concat(valueH, "_").concat(item10),
            key: "".concat(valueH, "_").concat(item10),
            title: "".concat(valueH, "(").concat(item10, ")"),
            ellipsis: true,
            tooltip: true,
            sortable: true,
            align: "center",
            sortMethod: function (valueJ, valueK) {
              return ("-" === valueJ ? 0 : Number(valueJ)) - ("-" === valueK ? 0 : Number(valueK));
            }
          };
        });
      }) : [];
    },
    syncExportFields: function () {
      var componentInstance8 = this;
      if (this.cacheDeviceNames.length && this.cacheDataNames.length) {
        var computedValue3 = "CN" === this.$i18n.locale;
        this.json_fields = computedValue3 ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
        this.cacheDeviceNames.forEach(function (item11) {
          componentInstance8.cacheDataNames.forEach(function (item12) {
            var derivedList2 = "".concat(item11, "_").concat(item12),
              derivedList3 = "".concat(item11, "(").concat(item12, ")");
            componentInstance8.json_fields[derivedList3] = derivedList2;
          });
        });
      }
    },
    QueryHistoryDataList: function () {
      var componentInstance9 = this;
      componentInstance9.dataSource = [];
      componentInstance9.columns = toConsumableArray(componentInstance9.baseColumns);
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange,
        dataWindows: parseInt(this.dataWindows)
      };
      "" === deviceListRecord.dateRange || Array.isArray(deviceListRecord.dateRange) && !deviceListRecord.dateRange[0] ? this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError")) : (this.messageShowLoad = true, dataHistoryApi.getDataHistoryReport(deviceListRecord).then(function (response3) {
        if (response3.data.code === 0) {
          componentInstance9.rawApiData = response3.data.list;
          var handleApiDataValue = componentInstance9.handleApiData(componentInstance9.rawApiData),
            tableDataValue = handleApiDataValue.tableData,
            deviceNamesValue = handleApiDataValue.deviceNames,
            dataNamesValue = handleApiDataValue.dataNames;
          componentInstance9.cacheDeviceNames = deviceNamesValue;
          componentInstance9.cacheDataNames = dataNamesValue;
          componentInstance9.dataSource = tableDataValue;
          var generateDynamicColumnsValue = componentInstance9.generateDynamicColumns(deviceNamesValue, dataNamesValue);
          componentInstance9.columns = [].concat(toConsumableArray(componentInstance9.baseColumns), toConsumableArray(generateDynamicColumnsValue));
          componentInstance9.syncExportFields();
          componentInstance9.pagination.total = componentInstance9.dataSource.length;
          componentInstance9.exportName = "".concat(componentInstance9.$t("reporting.DataHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
        } else componentInstance9.$message.error(response3.data.msg || componentInstance9.$t("reporting.AlarmHistory.QueryFail"));
        componentInstance9.messageShowLoad = false;
      }).catch(function (valueL) {
        componentInstance9.messageShowLoad = false;
        componentInstance9.$message.error(componentInstance9.$t("reporting.AlarmHistory.QueryFail"));
      }));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-46e92a8e.css"></style>
<style src="@/styles/chunks/chunk-33fdb863.css"></style>
