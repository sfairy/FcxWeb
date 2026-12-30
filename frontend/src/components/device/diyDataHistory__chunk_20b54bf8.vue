<template>
<a-card>
  <div>
    <a-form layout="horizontal">
      <div :class="advanced?null:&quot;fold&quot;">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;diyReport.TimeGe&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select v-model="SelectAlarmData" style="width: 100%">
              </a-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DateType&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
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
                    <a-form-item :label="$t(&quot;reporting.AlarmHistory.SelectDate&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
                      <template v-if="&quot;Day&quot;==SelectDateType">
                        <a-date-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateDayType&quot;)" style="width: 100%" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Month&quot;==SelectDateType">
                        <a-month-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateMonthType&quot;)" style="width: 100%" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Weekly&quot;==SelectDateType">
                        <a-week-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateWeeklyType&quot;)" style="width: 100%" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Diy&quot;==SelectDateType">
                        <a-range-picker dropdownClassName="report-date-picker-dropdown" :showTime="{defaultValue:[moment(&quot;00:00:00&quot;,&quot;HH:mm:ss&quot;),moment(&quot;23:59:59&quot;,&quot;HH:mm:ss&quot;)]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                      <template v-else>
                      </template>
                    </a-form-item>
                  </a-col>
                  <template v-if="&quot;Diy&quot;==SelectDateType">
                    <a-col md="4" sm="24">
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
                        <span style="margin-left: 10px; float: left; margin-top: 3px">
                          <a-button type="default" icon="download" @click="loadTemplete">
                            {{ $t("diyReportTemplete.Load") }}</a-button>
                          </span>
                        </a-col>
                        <a-col md="10" sm="24">
                          <span style="float: right; margin-top: 3px">
                            <template v-if="&quot;&quot;!=TempleteName">
                              <a-alert :message="TempleteName" type="info" show-icon="">
                              </a-alert>
                            </template>
                            <template v-else>
                            </template>
                          </span>
                        </a-col>
                      </a-row>
                    </div>
                  </a-form>
                </div>
                <div class="hello">
                  <div id="luckysheetQuery" style="margin: 0px; padding: 0px; height: 600px; width: 100%; left: 0px; top: 100px; bottom: 0px">
                  </div>
                  <report-templete-model ref="&quot;reportTempleteModel&quot;" @OnSelectTemplete="onSelectTemplete">
                  </report-templete-model>
                </div>
              </a-card>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_10 from "@/utils/runtime/c7eb.js";
import * as module_11 from "@/utils/runtime/1da1.js";
import * as module_12 from "@/constants/modules/600d.js";
import * as module_13 from "@/api/services/c2ec.js";
import * as module_14 from "@/constants/modules/c1df.js";
import * as module_16 from "@/utils/modules/cadb.js";
import * as module_17 from "@/utils/modules/7278.js";
import * as module_18 from "@/utils/modules/f7e6.js";
import * as module_20 from "@/utils/modules/cf45.js";
import * as module_21 from "@/constants/modules/03400.js";
import * as module_22 from "@/utils/modules/7fce.js";
import * as module_23 from "@/api/services/f64d.js";
import * as module_25 from "@/utils/modules/2877.js";
import * as module_27 from "@/constants/modules/89fe.js";
import * as module_28 from "@/constants/modules/7fa9.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_7278 from "@/utils/modules/7278.js";
import * as __inline_03400 from "@/constants/modules/03400.js";
import * as __inline_7fce from "@/utils/modules/7fce.js";
import * as __inline_f64d from "@/api/services/f64d.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_59ca from "@/constants/modules/59ca.js";
import * as __inline_7fa9 from "@/constants/modules/7fa9.js";
const local15 = __interopDefault(module_14);
const local19 = __interopDefault(module_18);
var record24 = {
    name: "deviceDataModel",
    i18n: __inline_89fe,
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
      SelectTemplete: function (param51) {
        this.$emit("OnSelectTemplete", param51);
        this.addVisible = false;
      },
      GetReportTempletes: function () {
        var vm53 = this;
        vm53.loading = true;
        this.dataSource = [];
        module_23.d().then(function (param55) {
          vm53.loading = false;
          param55.data.code == 0 && (null == param55.data.list ? vm53.dataSource = [] : vm53.dataSource = param55.data.list);
        }).finally(function (param57) {
          vm53.loading = false;
        });
      }
    }
  },
  local26 = module_25.a(record24, function () {
    var vm59 = this,
      local60 = vm59._self._c;
    return local60("a-card", [local60("a-modal", {
      directives: [{
        name: "drag-modal",
        rawName: "v-drag-modal"
      }],
      attrs: {
        width: "800px",
        footer: null,
        title: vm59.$t("diyReportTemplete.TempleteList")
      },
      model: {
        value: vm59.addVisible,
        callback: function (param63) {
          vm59.addVisible = param63;
        },
        expression: "addVisible"
      }
    }, [local60("a-spin", {
      attrs: {
        tip: "Loading...",
        spinning: vm59.loading
      }
    }, [local60("a-table", {
      attrs: {
        rowKey: "Name",
        pagination: vm59.pagination,
        columns: vm59.columns,
        "data-source": vm59.dataSource
      },
      scopedSlots: vm59._u([{
        key: "Status",
        fn: function (param65) {
          return local60("span", {}, [param65 == 1 ? local60("div", {
            staticStyle: {
              color: "#74f808"
            }
          }, [vm59._v(" " + vm59._s(vm59.$t("configComponent.video.VideoOnline")) + " ")]) : param65 == 0 ? local60("div", {
            staticStyle: {
              color: "#ea1111"
            }
          }, [vm59._v(" " + vm59._s(vm59.$t("configComponent.video.VideoOffline")) + " ")]) : vm59._e()]);
        }
      }, {
        key: "Opt",
        fn: function (param67, param68) {
          return local60("div", {}, [local60("a", {
            staticStyle: {
              cursor: "pointer",
              color: "#13C2C2"
            },
            attrs: {
              type: "link"
            },
            on: {
              click: function (param71) {
                return vm59.SelectTemplete(param68);
              }
            }
          }, [local60("a-icon", {
            attrs: {
              type: "download"
            }
          }), local60("span", {
            staticStyle: {
              "margin-left": "2px"
            }
          }, [vm59._v(vm59._s(vm59.$t("diyReportTemplete.Load")))])], 1)]);
        }
      }])
    }, [vm59._l(vm59.columns, function (param73, param74) {
      return local60("template", {
        slot: param73.slotName
      }, [local60("span", {
        key: param74
      }, [vm59._v(vm59._s(vm59.$t(param73.slotName)))])]);
    })], 2)], 1)], 1)], 1);
  }, [], false, null, "58ee8aec", null).exports;
export default {
  name: "diyDataHistory",
  components: {
    reportTempleteModel: local26
  },
  data: function () {
    return {
      moment: local15.a,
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
          callback: function (param77) {
            return module_20.a(param77, "yyyy-MM-dd hh:mm:ss");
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
          callback: function (param79) {
            return module_20.a(param79, "yyyy-MM-dd hh:mm:ss");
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
      SelectDateRange: module_16.a(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: module_17.b(),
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
    formatDate: function (param81) {
      return module_20.a(param81, "yyyy-MM-dd hh:mm:ss");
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
    formatChartTime: module_16.a,
    initLuckysheet: function () {
      var vm83 = this;
      return module_11.a(module_10.a().mark(function fn85() {
        var local86;
        return module_10.a().wrap(function (param89) {
          for (;;) switch (param89.prev = param89.next) {
            case 0:
              return param89.prev = 0, param89.next = 3, module_22.a("luckysheet");
            case 3:
              param89.next = 8;
              break;
            case 5:
              return param89.prev = 5, param89.t0 = param89.catch(0), param89.abrupt("return");
            case 8:
              if (!vm83._isDestroyed && !vm83._isBeingDestroyed) {
                param89.next = 10;
                break;
              }
              return param89.abrupt("return");
            case 10:
              local86 = (vm83._sheetLoadRequestId || 0) + 1;
              vm83._sheetLoadRequestId = local86;
              vm83.sheetOptions = {
                container: "luckysheetQuery",
                lang: "zh",
                plugins: ["chart"],
                allowEdit: false,
                showinfobar: false,
                showtoolbar: false
              };
              "CN" == vm83.$i18n.locale ? (vm83.sheetOptions.lang = "zh", vm83.json_fields = vm83.json_fields_cn) : (vm83.sheetOptions.lang = "en", vm83.json_fields = vm83.json_fields_en);
              vm83.exportName = vm83.$t("reporting.DataHistory.exportName") + "." + module_20.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xlsx";
              luckysheet.destroy();
              vm83.$nextTick(function () {
                !vm83._reportActive || vm83._sheetLoadRequestId !== local86 || vm83._isBeingDestroyed || vm83._isDestroyed || (vm83.luckysheetOpt = luckysheet.create(vm83.sheetOptions));
              });
            case 17:
            case "end":
              return param89.stop();
          }
        }, fn85, null, [[0, 5]]);
      }))();
    },
    stopLuckysheet: function () {
      this._reportActive = false;
      this._sheetLoadRequestId = (this._sheetLoadRequestId || 0) + 1;
      this._sheetStopped || (this._sheetStopped = true, "undefined" != typeof luckysheet && luckysheet.destroy());
    },
    chargeDateType: function (param91) {
      var local92 = param91.target.value;
      if ("Day" == local92) this.SelectDateRange = module_16.a(Date.now(), "YYYY-MM-DD");else {
        if ("Weekly" == local92) this.SelectDateRange = module_17.c();else {
          if ("Month" == local92) this.SelectDateRange = module_16.a(Date.now(), "YYYY-MM");else {
            var local93 = module_17.d();
            this.SelectDateRange = [local93.clone().subtract(1, "day"), local93];
          }
        }
      }
    },
    loadTemplete: function () {
      this.$refs.reportTempleteModel.showModal();
    },
    onSelectTemplete: function (param97) {
      this.TempleteName = this.$t("diyReportTemplete.LoadTempleteName") + param97.Name;
      this.templeteUuid = param97.Uuid;
      this.LoadReportTemplete(param97.Uuid);
    },
    onDateChange: function (param99, param100) {
      this.SelectDateRange = param100;
    },
    onCustomDateChange: function (param103) {
      this.DiyDateValue = Array.isArray(param103) ? param103 : [];
      this.SelectDateRange = module_17.a(this.DiyDateValue);
    },
    onWeeklyDateChange: function (param105, param106) {
      this.SelectDateRange = param105 ? module_17.c(param105) : [];
    },
    getMonitorTree: function () {
      var vm109 = this;
      this.deviceTreeData = [];
      module_12.j().then(function (param111) {
        param111.data.code == 0 && (vm109.deviceTreeData = param111.data.list);
      });
    },
    exportExcelBtn: function () {
      module_21.a(luckysheet.getluckysheetfile(), this.exportName);
    },
    LoadReportTemplete: function (param113) {
      var local114 = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = local114;
      var local115 = "/static/reportTemplete/" + param113 + ".xlsx?" + new Date().getMilliseconds(),
        local116 = param113,
        vm117 = this;
      local19.a.transformExcelToLuckyByUrl(local115, local116, function (param123, param124) {
        !vm117._reportActive || vm117._sheetLoadRequestId !== local114 || vm117._isBeingDestroyed || vm117._isDestroyed || null != param123.sheets && param123.sheets.length != 0 && (luckysheet.destroy(), vm117.sheetOptions.data = param123.sheets, vm117.sheetOptions.title = param123.info.name, vm117.sheetOptions.userInfo = param123.info.name.creator, luckysheet.create(vm117.sheetOptions));
      });
    },
    LoadRemoteReport: function (param127) {
      var local128 = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = local128;
      var local129 = "/" + param127 + "?" + new Date().getMilliseconds(),
        local130 = module_20.a(new Date(), "yyyy-MM-dd hh:mm:ss"),
        vm131 = this;
      local19.a.transformExcelToLuckyByUrl(local129, local130, function (param137, param138) {
        !vm131._reportActive || vm131._sheetLoadRequestId !== local128 || vm131._isBeingDestroyed || vm131._isDestroyed || null != param137.sheets && param137.sheets.length != 0 && (luckysheet.destroy(), vm131.sheetOptions.data = param137.sheets, vm131.sheetOptions.title = param137.info.name, vm131.sheetOptions.userInfo = param137.info.name.creator, luckysheet.create(vm131.sheetOptions));
      });
    },
    QueryHistoryDataList: function () {
      var vm141 = this;
      "" != vm141.templeteUuid ? module_21.b(luckysheet.getluckysheetfile(), function (param143) {
        vm141.dataSource = [];
        var record144 = {
          deviceList: vm141.SelectDevice,
          dataList: vm141.SelectAlarmData,
          dateRange: "Diy" === vm141.SelectDateType ? module_17.a(vm141.DiyDateValue) : vm141.SelectDateRange,
          dateType: vm141.SelectDateType,
          timeIn: vm141.SelectAlarmData,
          tUuid: vm141.templeteUuid
        };
        "" != record144.dateRange && "" != record144.dateRange[0] ? "" != record144.deviceList ? record144.timeIn != 0 ? (vm141.$message.loading({
          content: vm141.$t("diyReport.QueryLoading"),
          duration: 0
        }), vm141.messageShowLoad = true, module_13.h(record144).then(function (param147) {
          if (param147.data.code == 0) {
            vm141.$message.destroy();
            vm141.LoadRemoteReport(param147.data.path);
            var local148 = document.createElement("a");
            local148.href = param147.data.path;
            local148.setAttribute("download", vm141.exportName);
            local148.style.display = "none";
            document.body.appendChild(local148);
            setTimeout(function () {
              local148.click();
              document.body.removeChild(local148);
            }, 66);
          }
          vm141.messageShowLoad = false;
        }).catch(function () {
          vm141.messageShowLoad = false;
          vm141.$message.destroy();
          vm141.$message.error(vm141.$t("loginPage.serverError"), 3);
        })) : vm141.$message.error(vm141.$t("diyReport.SelectInTips")) : vm141.$message.error(vm141.$t("diyReport.SelectDeviceTips")) : vm141.$message.error(vm141.$t("reporting.DataHistory.SelectDateError"));
      }) : vm141.$message.error(vm141.$t("diyReportTemplete.TempleteEmpty"));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-20b54bf8.css"></style>
