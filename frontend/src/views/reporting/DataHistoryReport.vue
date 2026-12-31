<template>
<a-card>
  <div class="hist-query-form">
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" :getPopupContainer="getPopupContainer" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DataList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" :getPopupContainer="getPopupContainer" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[',']" v-model="SelectAlarmData" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
                <template v-for="(item, index) in frontDataZ">
                  <a-select-option :value="item.uuid" :key="index">
                    {{ $t(item.name) }}</a-select-option>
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
                          <a-date-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateDayType')" @change="onDateChange">
                          </a-date-picker>
                        </template>
                        <template v-if="'Month'==SelectDateType">
                          <a-month-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateMonthType')" @change="onDateChange">
                          </a-month-picker>
                        </template>
                        <template v-if="'Weekly'==SelectDateType">
                          <a-week-picker style="width: 100%" :defaultValue="moment(formatChartTime(Date.now(),'YYYY-MM-DD'),'YYYY-MM-DD')" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t('reporting.AlarmHistory.DateWeeklyType')" @change="onWeeklyDateChange">
                          </a-week-picker>
                        </template>
                        <template v-if="'Diy'==SelectDateType">
                          <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :getCalendarContainer="getPopupContainer" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                          </a-range-picker>
                        </template>
                      </a-form-item>
                    </a-col>
                    <a-col style="margin-left: 10px" :md="getWindowColMd" :sm="24">
                      <a-form-item :label="$t('reporting.AlarmHistory.TimeWindows')" :labelCol="{span:6}" :wrapperCol="{span:10,offset:1}">
                        <a-input v-model="dataWindows">
                        </a-input>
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
                            <a-button style="margin-left: 5px" :disabled="isLoadExecl||!dataSource.length" type="default" @click="handleExport">
                              {{ $t('reporting.AlarmHistory.Export') }}</a-button>
                            </span>
                          </a-col>
                        </a-row>
                      </div>
                    </a-form>
                  </div>
                  <a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('diyReport.QueryLoading')">
                    <template v-if="dataSource.length||messageShowLoad">
                      <a-table :pagination="tablePagination" :columns="columns" :data-source="dataSource" :rowKey="function(value){return value.key;}" :scroll="tableScroll" bo="">
                        <template v-for="(item, index) in columns">
                          <template :slot="item.slotName">
                            <span :key="index">
                              {{ $t(item.slotName) }}</span>
                            </template>
                          </template>
                          <template #MainTime="slotScope">
                            <span>
                              {{ slotScope | formatDate }}</span>
                            </template>
                          </a-table>
                        </template>
                        <template v-else>
                          <div style="text-align: center; padding: 40px; color: #999">
                            {{ $t('reporting.AlarmHistory.NoData') }}</div>
                          </template>
                        </a-spin>
                      </a-card>
</template>

<script>import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelExportUtils from "@/utils/modules/ExcelExportUtils";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as popupContainerModule from "@/mixins/PopupContainer";
const computedValue = moment;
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
      var componentInstanceSecondary = this;
      this.$nextTick(function () {
        return componentInstanceSecondary.updateFitScrollY();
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
      var componentInstanceTertiary = this;
      if (this.fitHeight > 0 && this.$el && !this._fitUpdating) {
        this._fitUpdating = true;
        this.$nextTick(function () {
          componentInstanceTertiary._fitUpdating = false;
        });
        var $elValue = this.$el,
          querySelectorValue = $elValue.querySelector(".hist-query-form"),
          querySelectorValueSecondary = $elValue.querySelector(".ant-pagination"),
          querySelectorValueTertiary = $elValue.querySelector(".ant-card-body"),
          numericValue = 0;
        if (querySelectorValueTertiary) {
          var getComputedStyleValue = window.getComputedStyle(querySelectorValueTertiary);
          numericValue = (parseFloat(getComputedStyleValue.paddingTop) || 0) + (parseFloat(getComputedStyleValue.paddingBottom) || 0);
        }
        var selectedValueSecondary = querySelectorValue ? querySelectorValue.offsetHeight : 0,
          selectedValueTertiary = querySelectorValueSecondary ? querySelectorValueSecondary.offsetHeight : 0,
          querySelectorValueQuaternary = $elValue.querySelector(".ant-table-thead"),
          selectedValueQuaternary = querySelectorValueQuaternary ? querySelectorValueQuaternary.offsetHeight : 39,
          floorValue = Math.floor(this.fitHeight - numericValue - selectedValueSecondary - selectedValueQuaternary - selectedValueTertiary - 14),
          selectedValueQuinary = floorValue > 40 ? floorValue : 0;
        selectedValueQuinary !== this.fitScrollY && (this.fitScrollY = selectedValueQuinary);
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
    handleSearch: function (fieldValueSecondary) {
      var componentInstanceQuaternary = this;
      this.valueData = fieldValueSecondary;
      fieldValueSecondary ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (entryItem) {
        entryItem.name.indexOf(fieldValueSecondary) >= 0 && componentInstanceQuaternary.frontDataZ.push(entryItem);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (eventInfo) {
      var targetValue = eventInfo.target,
        computedValueSecondary = targetValue.scrollHeight - targetValue.scrollTop,
        clientHeightValue = targetValue.clientHeight;
      if (computedValueSecondary === 0 && clientHeightValue === 0) this.scrollPage = 1;else {
        if (computedValueSecondary < clientHeightValue + 5) {
          this.scrollPage += 1;
          var minValue = Math.min(this.treePageSize * this.scrollPage, this.dataZ.length),
            selectedValueSenary = this.valueData ? this.allDataZ.slice(0, minValue) : this.dataZ.slice(0, minValue);
          this.frontDataZ = selectedValueSenary;
        }
      }
    },
    handleExport: function () {
      var componentInstanceQuinary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return componentInstanceQuinary.isLoadExecl = true, componentInstanceQuinary.loadExecl = componentInstanceQuinary.$message.loading(componentInstanceQuinary.$t("reporting.AlarmHistory.LoadingExecl"), 0), prevValue.prev = 2, prevValue.next = 5, excelExportUtils.createExportDescriptor(componentInstanceQuinary.dataSource, componentInstanceQuinary.json_fields, componentInstanceQuinary.exportName.replace(".xls", ""));
            case 5:
              return prevValue.prev = 5, componentInstanceQuinary.$message.destroy(componentInstanceQuinary.loadExecl), componentInstanceQuinary.isLoadExecl = false, prevValue.finish(5);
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
    GetDeviceModelDataList: function (fieldValueTertiary) {
      var componentInstanceSenary = this;
      this.AlarmDataTree = [];
      componentInstanceSenary.dataZ = [];
      componentInstanceSenary.frontDataZ = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response) {
        response.data.code === 0 && (response.data.list.forEach(function (entryItemSecondary) {
          entryItemSecondary.DataList && entryItemSecondary.DataList.length && entryItemSecondary.DataList.forEach(function (entryItemTertiary) {
            componentInstanceSenary.dataZ.push(entryItemTertiary);
            componentInstanceSenary.AlarmDataTree.push(entryItemTertiary);
          });
        }), componentInstanceSenary.frontDataZ = componentInstanceSenary.dataZ.slice(0, 100));
      });
    },
    onDateChange: function (fieldValueQuaternary, fieldValueQuinary) {
      this.SelectDateRange = fieldValueQuinary;
    },
    onCustomDateChange: function (fieldValueSenary) {
      this.DiyDateValue = Array.isArray(fieldValueSenary) ? fieldValueSenary : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (fieldValueSeptenary, fieldValueOctonary) {
      this.SelectDateRange = fieldValueSeptenary ? dateRangeUtils.getWeekDateRange(fieldValueSeptenary) : [];
    },
    getMonitorTree: function () {
      var componentInstanceSeptenary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (responseSecondary) {
        responseSecondary.data.code === 0 && (componentInstanceSeptenary.deviceTreeData = responseSecondary.data.list);
      });
    },
    handleApiData: function (lengthValue) {
      if (!lengthValue || !lengthValue.length) return {
        tableData: [],
        deviceNames: [],
        dataNames: []
      };
      var normalizedList = Array.from(new Set(lengthValue.flatMap(function (itemsValue) {
          return itemsValue.Items.map(function (entryItemQuaternary) {
            return entryItemQuaternary.DeviceName;
          });
        }))),
        sortValue = Array.from(new Set(lengthValue.flatMap(function (itemsValueSecondary) {
          return itemsValueSecondary.Items.map(function (entryItemQuinary) {
            return entryItemQuinary.DataName;
          });
        }))).sort(),
        derivedList = lengthValue.map(function (entryItemSenary, itemIndex) {
          var entityRecord = {
            key: "row_".concat(itemIndex, "_").concat(entryItemSenary.MainTime),
            MainTime: entryItemSenary.MainTime
          };
          return normalizedList.forEach(function (entryItemSeptenary) {
            sortValue.forEach(function (entryItemOctonary) {
              var findValue = entryItemSenary.Items.find(function (entryItemNonary) {
                return entryItemNonary.DeviceName === entryItemSeptenary && entryItemNonary.DataName === entryItemOctonary;
              });
              entityRecord["".concat(entryItemSeptenary, "_").concat(entryItemOctonary)] = findValue ? findValue.DataValue : "-";
            });
          }), entityRecord;
        });
      return {
        tableData: derivedList,
        deviceNames: normalizedList,
        dataNames: sortValue
      };
    },
    generateDynamicColumns: function (lengthValueSecondary, lengthValueTertiary) {
      return lengthValueSecondary.length && lengthValueTertiary.length ? lengthValueSecondary.flatMap(function (fieldValueNonary) {
        return lengthValueTertiary.map(function (entryItemDenary) {
          return {
            width: "".concat(88 / (lengthValueSecondary.length * lengthValueTertiary.length), "%"),
            dataIndex: "".concat(fieldValueNonary, "_").concat(entryItemDenary),
            key: "".concat(fieldValueNonary, "_").concat(entryItemDenary),
            title: "".concat(fieldValueNonary, "(").concat(entryItemDenary, ")"),
            ellipsis: true,
            tooltip: true,
            sortable: true,
            align: "center",
            sortMethod: function (fieldValueDenary, fieldValueAuxiliary) {
              return ("-" === fieldValueDenary ? 0 : Number(fieldValueDenary)) - ("-" === fieldValueAuxiliary ? 0 : Number(fieldValueAuxiliary));
            }
          };
        });
      }) : [];
    },
    syncExportFields: function () {
      var componentInstanceOctonary = this;
      if (this.cacheDeviceNames.length && this.cacheDataNames.length) {
        var computedValueTertiary = "CN" === this.$i18n.locale;
        this.json_fields = computedValueTertiary ? extendsHelper({}, this.json_fields_cn) : extendsHelper({}, this.json_fields_en);
        this.cacheDeviceNames.forEach(function (entryItemAuxiliary) {
          componentInstanceOctonary.cacheDataNames.forEach(function (entryItemAlternate) {
            var derivedListSecondary = "".concat(entryItemAuxiliary, "_").concat(entryItemAlternate),
              derivedListTertiary = "".concat(entryItemAuxiliary, "(").concat(entryItemAlternate, ")");
            componentInstanceOctonary.json_fields[derivedListTertiary] = derivedListSecondary;
          });
        });
      }
    },
    QueryHistoryDataList: function () {
      var componentInstanceNonary = this;
      componentInstanceNonary.dataSource = [];
      componentInstanceNonary.columns = toConsumableArray(componentInstanceNonary.baseColumns);
      var deviceListRecord = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue) : this.SelectDateRange,
        dataWindows: parseInt(this.dataWindows)
      };
      "" === deviceListRecord.dateRange || Array.isArray(deviceListRecord.dateRange) && !deviceListRecord.dateRange[0] ? this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError")) : (this.messageShowLoad = true, dataHistoryApi.getDataHistoryReport(deviceListRecord).then(function (responseTertiary) {
        if (responseTertiary.data.code === 0) {
          componentInstanceNonary.rawApiData = responseTertiary.data.list;
          var handleApiDataValue = componentInstanceNonary.handleApiData(componentInstanceNonary.rawApiData),
            tableDataValue = handleApiDataValue.tableData,
            deviceNamesValue = handleApiDataValue.deviceNames,
            dataNamesValue = handleApiDataValue.dataNames;
          componentInstanceNonary.cacheDeviceNames = deviceNamesValue;
          componentInstanceNonary.cacheDataNames = dataNamesValue;
          componentInstanceNonary.dataSource = tableDataValue;
          var generateDynamicColumnsValue = componentInstanceNonary.generateDynamicColumns(deviceNamesValue, dataNamesValue);
          componentInstanceNonary.columns = [].concat(toConsumableArray(componentInstanceNonary.baseColumns), toConsumableArray(generateDynamicColumnsValue));
          componentInstanceNonary.syncExportFields();
          componentInstanceNonary.pagination.total = componentInstanceNonary.dataSource.length;
          componentInstanceNonary.exportName = "".concat(componentInstanceNonary.$t("reporting.DataHistory.exportName"), "_").concat(dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
        } else componentInstanceNonary.$message.error(responseTertiary.data.msg || componentInstanceNonary.$t("reporting.AlarmHistory.QueryFail"));
        componentInstanceNonary.messageShowLoad = false;
      }).catch(function (fieldValueAlternate) {
        componentInstanceNonary.messageShowLoad = false;
        componentInstanceNonary.$message.error(componentInstanceNonary.$t("reporting.AlarmHistory.QueryFail"));
      }));
    }
  }
};</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.ant-table-container{height:100%}.ant-table-header{position:sticky!important;top:0!important;z-index:1;background:#fff}.ant-pagination{margin:16px 0!important}.ai-analysis-result{padding:16px;line-height:1.8;font-size:14px}.ai-analysis-result h2{font-size:16px;color:#1f2937;margin:16px 0 8px;font-weight:600}.ai-analysis-result h3{font-size:15px;color:#374151;margin:12px 0 6px;font-weight:600}.ai-analysis-result li{margin:4px 0 4px 20px}.ai-analysis-result br{margin-bottom:4px}.plus-icon-enter-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-enter{opacity:0}.plus-icon-leave-active{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to{opacity:0}.plus-icon-enter-to{opacity:1}.code-box-actions{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta .demo-description>h4,.code-box-meta>h4{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}.code-box{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}.search{margin-bottom:54px}.fold{width:calc(100% - 216px);display:inline-block}.operator{margin-bottom:18px}@media screen and (max-width:900px){.fold{width:100%}}.ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}.report-date-type-group .ant-radio-button-wrapper-checked,.report-date-type-group .ant-radio-button-wrapper-checked:active,.report-date-type-group .ant-radio-button-wrapper-checked:focus,.report-date-type-group .ant-radio-button-wrapper-checked:hover{color:#ffffff!important;background:#13c2c2!important;border-color:#13c2c2!important;-webkit-box-shadow:none!important;box-shadow:none!important}.report-date-type-group .ant-radio-button-wrapper:hover{color:#13c2c2!important;border-color:#13c2c2!important}.report-date-type-group .ant-radio-button-wrapper-checked:not(:first-child):before,.report-date-type-group .ant-radio-button-wrapper:hover:before{background:#13c2c2!important}.data-history-date-picker-dropdown .ant-calendar,.data-history-date-picker-dropdown .ant-calendar-date-panel,.data-history-date-picker-dropdown .ant-calendar-footer,.data-history-date-picker-dropdown .ant-calendar-input-wrap,.data-history-date-picker-dropdown .ant-calendar-panel,.data-history-date-picker-dropdown .ant-calendar-time-picker,.data-history-date-picker-dropdown .ant-calendar-time-picker-inner,.data-history-date-picker-dropdown .ant-calendar-time-picker-select{color:var(--foreColor,#1f2937);background:var(--backColor,#fff);border-color:var(--SearchBorderColor,#d9d9d9)}.data-history-date-picker-dropdown .ant-calendar-column-header,.data-history-date-picker-dropdown .ant-calendar-column-header-inner,.data-history-date-picker-dropdown .ant-calendar-header,.data-history-date-picker-dropdown .ant-calendar-header a,.data-history-date-picker-dropdown .ant-calendar-month-select,.data-history-date-picker-dropdown .ant-calendar-next-century-btn,.data-history-date-picker-dropdown .ant-calendar-next-month-btn,.data-history-date-picker-dropdown .ant-calendar-next-year-btn,.data-history-date-picker-dropdown .ant-calendar-prev-century-btn,.data-history-date-picker-dropdown .ant-calendar-prev-month-btn,.data-history-date-picker-dropdown .ant-calendar-prev-year-btn,.data-history-date-picker-dropdown .ant-calendar-title,.data-history-date-picker-dropdown .ant-calendar-year-select{color:var(--SearchColor,#1f2937)!important;background:var(--backColor,#fff)!important;border-color:var(--SearchBorderColor,#d9d9d9)!important}.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:before{background:var(--hoverColor,#dbeafe)!important}.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:not(.ant-calendar-selected-start-date):not(.ant-calendar-selected-end-date) .ant-calendar-date,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-in-range-cell:not(.ant-calendar-selected-start-date):not(.ant-calendar-selected-end-date)>div{color:var(--selectedTextColor,#1f4fc9)!important;background:transparent!important}.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-end-date .ant-calendar-date,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-end-date .ant-calendar-date:hover,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-start-date .ant-calendar-date,.data-history-date-picker-dropdown .ant-calendar-range .ant-calendar-selected-start-date .ant-calendar-date:hover{color:var(--actionButtonColor,#ffffff)!important;background:var(--actionButtonBackColor,#2f6fed)!important;border-color:var(--actionButtonBorderColor,#2f6fed)!important;font-weight:600}
</style>

