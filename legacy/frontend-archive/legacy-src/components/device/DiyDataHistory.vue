<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:'fold'">
        <a-row>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('reporting.AlarmHistory.DeviceList')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select style="width: 100%" show-search="" tree-node-filter-prop="title" allow-clear="" :dropdown-style="{maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" :placeholder="$t('reporting.AlarmHistory.DeviceList')" tree-default-expand-all="" v-model="SelectDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item :label="$t('diyReport.TimeGe')" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select style="width: 100%" v-model="SelectAlarmData">
                <template v-for="(item, index) in TimeGeList">
                  <a-select-option :value="item.value" :key="index">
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
                          <a-range-picker dropdownClassName="report-date-picker-dropdown" :showTime="{defaultValue:[moment('00:00:00','HH:mm:ss'),moment('23:59:59','HH:mm:ss')]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                          </a-range-picker>
                        </template>
                      </a-form-item>
                    </a-col>
                    <template v-if="'Diy'==SelectDateType">
                      <a-col :md="4" :sm="24">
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
                          <span style="margin-left: 10px; float: left; margin-top: 3px">
                            <a-button type="default" icon="download" @click="loadTemplete">
                              {{ $t('diyReportTemplete.Load') }}</a-button>
                            </span>
                          </a-col>
                          <a-col :md="10" :sm="24">
                            <span style="float: right; margin-top: 3px">
                              <template v-if="''!=TempleteName">
                                <a-alert :message="TempleteName" type="info" show-icon="">
                                </a-alert>
                              </template>
                            </span>
                          </a-col>
                        </a-row>
                      </div>
                    </a-form>
                  </div>
                  <div class="hello">
                    <div style="margin: 0px; padding: 0px; height: 600px; width: 100%; left: 0px; top: 100px; bottom: 0px" id="luckysheetQuery">
                    </div>
                    <report-templete-model ref="reportTempleteModel" @OnSelectTemplete="onSelectTemplete">
                    </report-templete-model>
                  </div>
                </a-card>
</template>

<script>import { interopDefault } from "@/utils/Runtime";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as monitorApi from "@/api/services/MonitorApi";
import * as dataHistoryApi from "@/api/services/DataHistoryApi";
import moment from "moment";
import * as dateTime from "@/utils/modules/DateTime";
import * as dateRangeUtils from "@/utils/modules/DateRangeUtils";
import * as excelToLucky from "@/utils/modules/ExcelToLucky";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as excelWorkbookExporter from "@/utils/modules/ExcelWorkbookExporter";
import * as externalAssetLoader from "@/utils/modules/ExternalAssetLoader";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import i18nModule from "@/locales/Index";
const computedValue = moment;
const computedValueSecondary = interopDefault(excelToLucky);
var componentOptions = {
    name: "deviceDataModel",
    i18n: i18nModule,
    data: function () {
      return {
        pagination: {
          pageSize: 15,
          showSizeChanger: true
        },
        loading: false,
        addVisible: false,
        columns: [{
          slotName: "diyReportTemplete.Name",
          width: "20%",
          scopedSlots: {
            customRender: "Name",
            title: "diyReportTemplete.Name"
          },
          dataIndex: "Name"
        }, {
          width: "20%",
          slotName: "diyReportTemplete.Describe",
          scopedSlots: {
            customRender: "Describe",
            title: "diyReportTemplete.Describe"
          },
          dataIndex: "Describe"
        }, {
          slotName: "configComponent.video.TableVideoOpt",
          width: "10%",
          scopedSlots: {
            customRender: "Opt",
            title: "configComponent.video.TableVideoOpt"
          }
        }],
        dataSource: []
      };
    },
    mounted: function () {
      this.GetReportTempletes();
    },
    create: function () {
      this.GetReportTempletes();
    },
    methods: {
      showModal: function () {
        this.addVisible = true;
        this.GetReportTempletes();
      },
      handleCancel: function () {
        this.addVisible = false;
      },
      SelectTemplete: function (itemValue) {
        this.$emit("OnSelectTemplete", itemValue);
        this.addVisible = false;
      },
      GetReportTempletes: function () {
        var componentInstance = this;
        componentInstance.loading = true;
        this.dataSource = [];
        reportTemplateApi.getReportTemplete().then(function (response) {
          componentInstance.loading = false;
          response.data.code == 0 && (null == response.data.list ? componentInstance.dataSource = [] : componentInstance.dataSource = response.data.list);
        }).finally(function (currentValue) {
          componentInstance.loading = false;
        });
      }
    }
  },
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstanceSecondary = this,
      cValue = componentInstanceSecondary._self._c;
    return cValue("a-card", [cValue("a-modal", {
      directives: [{
        name: "drag-modal",
        rawName: "v-drag-modal"
      }],
      attrs: {
        width: "800px",
        footer: null,
        title: componentInstanceSecondary.$t("diyReportTemplete.TempleteList")
      },
      model: {
        value: componentInstanceSecondary.addVisible,
        callback: function (entryValue) {
          componentInstanceSecondary.addVisible = entryValue;
        },
        expression: "addVisible"
      }
    }, [cValue("a-spin", {
      attrs: {
        tip: "Loading...",
        spinning: componentInstanceSecondary.loading
      }
    }, [cValue("a-table", {
      attrs: {
        rowKey: "Name",
        pagination: componentInstanceSecondary.pagination,
        columns: componentInstanceSecondary.columns,
        "data-source": componentInstanceSecondary.dataSource
      },
      scopedSlots: componentInstanceSecondary._u([{
        key: "Status",
        fn: function (dataValue) {
          return cValue("span", {}, [dataValue == 1 ? cValue("div", {
            staticStyle: {
              color: "#74f808"
            }
          }, [componentInstanceSecondary._v(" " + componentInstanceSecondary._s(componentInstanceSecondary.$t("configComponent.video.VideoOnline")) + " ")]) : dataValue == 0 ? cValue("div", {
            staticStyle: {
              color: "#ea1111"
            }
          }, [componentInstanceSecondary._v(" " + componentInstanceSecondary._s(componentInstanceSecondary.$t("configComponent.video.VideoOffline")) + " ")]) : componentInstanceSecondary._e()]);
        }
      }, {
        key: "Opt",
        fn: function (optionValue, inputValue) {
          return cValue("div", {}, [cValue("a", {
            staticStyle: {
              cursor: "pointer",
              color: "#13C2C2"
            },
            attrs: {
              type: "link"
            },
            on: {
              click: function (resultValue) {
                return componentInstanceSecondary.SelectTemplete(inputValue);
              }
            }
          }, [cValue("a-icon", {
            attrs: {
              type: "download"
            }
          }), cValue("span", {
            staticStyle: {
              "margin-left": "2px"
            }
          }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t("diyReportTemplete.Load")))])], 1)]);
        }
      }])
    }, [componentInstanceSecondary._l(componentInstanceSecondary.columns, function (slotNameValue, itemIndex) {
      return cValue("template", {
        slot: slotNameValue.slotName
      }, [cValue("span", {
        key: itemIndex
      }, [componentInstanceSecondary._v(componentInstanceSecondary._s(componentInstanceSecondary.$t(slotNameValue.slotName)))])]);
    })], 2)], 1)], 1)], 1);
  }, [], false, null, "58ee8aec", null).exports;
export default {
  name: "diyDataHistory",
  components: {
    reportTempleteModel: componentOptionsSecondary
  },
  data: function () {
    return {
      moment: computedValue.a,
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      TempleteName: "",
      isMaskShow: false,
      selectRow: 0,
      selectCol: 0,
      loadExecl: null,
      isLoadExecl: false,
      exportName: "",
      json_fields_cn: {
        "数据名称": "DataName",
        "设备": "DeviceName",
        "数据值": "DataValue",
        "数据单位": "DataUnit",
        "记录时间": {
          field: "RecordTime",
          callback: function (selectedValue) {
            return dateFormat.formatDateTimeValue(selectedValue, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields_en: {
        DataName: "DataName",
        DeviceName: "DeviceName",
        DataValue: "DataValue",
        DataUnit: "DataUnit",
        RecordTime: {
          field: "RecordTime",
          callback: function (cellValue) {
            return dateFormat.formatDateTimeValue(cellValue, "yyyy-MM-dd hh:mm:ss");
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
      SelectAlarmData: 7,
      deviceTreeData: [],
      AlarmDataTree: [],
      TimeGeList: [{
        value: 1,
        name: "diyReport.TimeGeOneMin"
      }, {
        value: 2,
        name: "diyReport.TimeGeFiveMin"
      }, {
        value: 3,
        name: "diyReport.TimeGeTenMin"
      }, {
        value: 4,
        name: "diyReport.TimeGeTenFiveMin"
      }, {
        value: 5,
        name: "diyReport.TimeGeTenThreeMin"
      }, {
        value: 6,
        name: "diyReport.TimeGeTenOneHour"
      }, {
        value: 7,
        name: "diyReport.TimeGeTenOneDay"
      }],
      form: this.$form.createForm(this),
      messageShowLoad: false,
      advanced: true,
      refIconLoading: false,
      templeteUuid: "",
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
      selectedRows: [],
      sheetOptions: {}
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  mounted: function () {
    this._reportActive = true;
    this._sheetStopped = false;
    this.initLuckysheet();
  },
  activated: function () {
    this._reportActive = true;
    this._sheetStopped = false;
    this._hasBeenActivated && this.initLuckysheet();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (rowValue) {
      return dateFormat.formatDateTimeValue(rowValue, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
  },
  deactivated: function () {
    this.stopLuckysheet();
  },
  beforeDestroy: function () {
    this.stopLuckysheet();
  },
  methods: {
    formatChartTime: dateTime.formatDateTime,
    initLuckysheet: function () {
      var componentInstanceTertiary = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue;
        return regeneratorRuntime.a().wrap(function (prevValue) {
          for (;;) switch (prevValue.prev = prevValue.next) {
            case 0:
              return prevValue.prev = 0, prevValue.next = 3, externalAssetLoader.loadExternalAsset("luckysheet");
            case 3:
              prevValue.next = 8;
              break;
            case 5:
              return prevValue.prev = 5, prevValue.t0 = prevValue.catch(0), prevValue.abrupt("return");
            case 8:
              if (!componentInstanceTertiary._isDestroyed && !componentInstanceTertiary._isBeingDestroyed) {
                prevValue.next = 10;
                break;
              }
              return prevValue.abrupt("return");
            case 10:
              localValue = (componentInstanceTertiary._sheetLoadRequestId || 0) + 1;
              componentInstanceTertiary._sheetLoadRequestId = localValue;
              componentInstanceTertiary.sheetOptions = {
                container: "luckysheetQuery",
                lang: "zh",
                plugins: ["chart"],
                allowEdit: false,
                showinfobar: false,
                showtoolbar: false
              };
              "CN" == componentInstanceTertiary.$i18n.locale ? (componentInstanceTertiary.sheetOptions.lang = "zh", componentInstanceTertiary.json_fields = componentInstanceTertiary.json_fields_cn) : (componentInstanceTertiary.sheetOptions.lang = "en", componentInstanceTertiary.json_fields = componentInstanceTertiary.json_fields_en);
              componentInstanceTertiary.exportName = componentInstanceTertiary.$t("reporting.DataHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xlsx";
              luckysheet.destroy();
              componentInstanceTertiary.$nextTick(function () {
                !componentInstanceTertiary._reportActive || componentInstanceTertiary._sheetLoadRequestId !== localValue || componentInstanceTertiary._isBeingDestroyed || componentInstanceTertiary._isDestroyed || (componentInstanceTertiary.luckysheetOpt = luckysheet.create(componentInstanceTertiary.sheetOptions));
              });
            case 17:
            case "end":
              return prevValue.stop();
          }
        }, resolveValue, null, [[0, 5]]);
      }))();
    },
    stopLuckysheet: function () {
      this._reportActive = false;
      this._sheetLoadRequestId = (this._sheetLoadRequestId || 0) + 1;
      this._sheetStopped || (this._sheetStopped = true, "undefined" != typeof luckysheet && luckysheet.destroy());
    },
    chargeDateType: function (event) {
      var fieldValue = event.target.value;
      if ("Day" == fieldValue) this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM-DD");else {
        if ("Weekly" == fieldValue) this.SelectDateRange = dateRangeUtils.getWeekDateRange();else {
          if ("Month" == fieldValue) this.SelectDateRange = dateTime.formatDateTime(Date.now(), "YYYY-MM");else {
            var getCurrentTimezoneMomentValue = dateRangeUtils.getCurrentTimezoneMoment();
            this.SelectDateRange = [getCurrentTimezoneMomentValue.clone().subtract(1, "day"), getCurrentTimezoneMomentValue];
          }
        }
      }
    },
    loadTemplete: function () {
      this.$refs.reportTempleteModel.showModal();
    },
    onSelectTemplete: function (nameValue) {
      this.TempleteName = this.$t("diyReportTemplete.LoadTempleteName") + nameValue.Name;
      this.templeteUuid = nameValue.Uuid;
      this.LoadReportTemplete(nameValue.Uuid);
    },
    onDateChange: function (payloadValue, fieldValueSecondary) {
      this.SelectDateRange = fieldValueSecondary;
    },
    onCustomDateChange: function (fieldValueTertiary) {
      this.DiyDateValue = Array.isArray(fieldValueTertiary) ? fieldValueTertiary : [];
      this.SelectDateRange = dateRangeUtils.formatDateRangeWithTimezone(this.DiyDateValue);
    },
    onWeeklyDateChange: function (fieldValueQuaternary, fieldValueQuinary) {
      this.SelectDateRange = fieldValueQuaternary ? dateRangeUtils.getWeekDateRange(fieldValueQuaternary) : [];
    },
    getMonitorTree: function () {
      var componentInstanceQuaternary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function (responseSecondary) {
        responseSecondary.data.code == 0 && (componentInstanceQuaternary.deviceTreeData = responseSecondary.data.list);
      });
    },
    exportExcelBtn: function () {
      excelWorkbookExporter.saveWorkbookAsExcel(luckysheet.getluckysheetfile(), this.exportName);
    },
    LoadReportTemplete: function (fieldValueSenary) {
      var combinedText = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = combinedText;
      var combinedTextSecondary = "/static/reportTemplete/" + fieldValueSenary + ".xlsx?" + new Date().getMilliseconds(),
        currentValueSecondary = fieldValueSenary,
        componentInstanceQuinary = this;
      computedValueSecondary.a.transformExcelToLuckyByUrl(combinedTextSecondary, currentValueSecondary, function (sheetsValue, itemIndexSecondary) {
        !componentInstanceQuinary._reportActive || componentInstanceQuinary._sheetLoadRequestId !== combinedText || componentInstanceQuinary._isBeingDestroyed || componentInstanceQuinary._isDestroyed || null != sheetsValue.sheets && sheetsValue.sheets.length != 0 && (luckysheet.destroy(), componentInstanceQuinary.sheetOptions.data = sheetsValue.sheets, componentInstanceQuinary.sheetOptions.title = sheetsValue.info.name, componentInstanceQuinary.sheetOptions.userInfo = sheetsValue.info.name.creator, luckysheet.create(componentInstanceQuinary.sheetOptions));
      });
    },
    LoadRemoteReport: function (fieldValueSeptenary) {
      var combinedTextTertiary = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = combinedTextTertiary;
      var combinedTextQuaternary = "/" + fieldValueSeptenary + "?" + new Date().getMilliseconds(),
        formatDateTimeValueValue = dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss"),
        componentInstanceSenary = this;
      computedValueSecondary.a.transformExcelToLuckyByUrl(combinedTextQuaternary, formatDateTimeValueValue, function (sheetsValueSecondary, itemIndexTertiary) {
        !componentInstanceSenary._reportActive || componentInstanceSenary._sheetLoadRequestId !== combinedTextTertiary || componentInstanceSenary._isBeingDestroyed || componentInstanceSenary._isDestroyed || null != sheetsValueSecondary.sheets && sheetsValueSecondary.sheets.length != 0 && (luckysheet.destroy(), componentInstanceSenary.sheetOptions.data = sheetsValueSecondary.sheets, componentInstanceSenary.sheetOptions.title = sheetsValueSecondary.info.name, componentInstanceSenary.sheetOptions.userInfo = sheetsValueSecondary.info.name.creator, luckysheet.create(componentInstanceSenary.sheetOptions));
      });
    },
    QueryHistoryDataList: function () {
      var componentInstanceSeptenary = this;
      "" != componentInstanceSeptenary.templeteUuid ? excelWorkbookExporter.exportWorkbookToBuffer(luckysheet.getluckysheetfile(), function (fieldValueOctonary) {
        componentInstanceSeptenary.dataSource = [];
        var deviceListRecord = {
          deviceList: componentInstanceSeptenary.SelectDevice,
          dataList: componentInstanceSeptenary.SelectAlarmData,
          dateRange: "Diy" === componentInstanceSeptenary.SelectDateType ? dateRangeUtils.formatDateRangeWithTimezone(componentInstanceSeptenary.DiyDateValue) : componentInstanceSeptenary.SelectDateRange,
          dateType: componentInstanceSeptenary.SelectDateType,
          timeIn: componentInstanceSeptenary.SelectAlarmData,
          tUuid: componentInstanceSeptenary.templeteUuid
        };
        "" != deviceListRecord.dateRange && "" != deviceListRecord.dateRange[0] ? "" != deviceListRecord.deviceList ? deviceListRecord.timeIn != 0 ? (componentInstanceSeptenary.$message.loading({
          content: componentInstanceSeptenary.$t("diyReport.QueryLoading"),
          duration: 0
        }), componentInstanceSeptenary.messageShowLoad = true, dataHistoryApi.getDiyDataHistoryList(deviceListRecord).then(function (responseTertiary) {
          if (responseTertiary.data.code == 0) {
            componentInstanceSeptenary.$message.destroy();
            componentInstanceSeptenary.LoadRemoteReport(responseTertiary.data.path);
            var createElementValue = document.createElement("a");
            createElementValue.href = responseTertiary.data.path;
            createElementValue.setAttribute("download", componentInstanceSeptenary.exportName);
            createElementValue.style.display = "none";
            document.body.appendChild(createElementValue);
            setTimeout(function () {
              createElementValue.click();
              document.body.removeChild(createElementValue);
            }, 66);
          }
          componentInstanceSeptenary.messageShowLoad = false;
        }).catch(function () {
          componentInstanceSeptenary.messageShowLoad = false;
          componentInstanceSeptenary.$message.destroy();
          componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("loginPage.serverError"), 3);
        })) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("diyReport.SelectInTips")) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("diyReport.SelectDeviceTips")) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("reporting.DataHistory.SelectDateError"));
      }) : componentInstanceSeptenary.$message.error(componentInstanceSeptenary.$t("diyReportTemplete.TempleteEmpty"));
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-20b54bf8.css */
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
  -webkit-animation: nprogress-spinner-58ee8aec 0.4s linear infinite;
  animation: nprogress-spinner-58ee8aec 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-58ee8aec {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-58ee8aec {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.ant-modal-body {
  padding: 5px;
}
.ant-select-dropdown {
  z-index: 900000;
}
#DataGrid .datagrid-field-td {
  display: none;
}
#DataGrid .datagrid-header {
  border-style: unset;
}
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
@media screen and (max-width: 900px) {
  .fold {
    width: 100%;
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
</style>
