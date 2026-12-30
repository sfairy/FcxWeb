<template>
<a-card>
  <div class="hist-query-form">
    <a-form layout="horizontal">
      <div :class="advanced?null:&quot;fold&quot;">
        <a-row>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-tree-select show-search="" tree-node-filter-prop="title" :getPopupContainer="getPopupContainer" tree-checkable="" allow-clear="" :dropdown-style="{maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" :placeholder="$t(&quot;reporting.AlarmHistory.DeviceList&quot;)" tree-default-expand-all="" v-model="SelectDevice" style="width: 100%" @change="SelectTreeDevice">
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col md="8" sm="24">
            <a-form-item :label="$t(&quot;reporting.AlarmHistory.DataList&quot;)" :labelCol="{span:5}" :wrapperCol="{span:18,offset:1}">
              <a-select :getPopupContainer="getPopupContainer" allowClear="" show-search="" optionFilterProp="children" mode="multiple" :token-separators="[&quot;,&quot;]" v-model="SelectAlarmData" style="width: 100%" @dropdownVisibleChange="GetDeviceModelDataList" @popupScroll="handlePopupScroll" @search="handleSearch">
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
                        <a-date-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateDayType&quot;)" style="width: 100%" @change="onDateChange">
                        </a-date-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Month&quot;==SelectDateType">
                        <a-month-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateMonthType&quot;)" style="width: 100%" @change="onDateChange">
                        </a-month-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Weekly&quot;==SelectDateType">
                        <a-week-picker :defaultValue="moment(formatChartTime(Date.now(),&quot;YYYY-MM-DD&quot;),&quot;YYYY-MM-DD&quot;)" :getCalendarContainer="getPopupContainer" size="default" :placeholder="$t(&quot;reporting.AlarmHistory.DateWeeklyType&quot;)" style="width: 100%" @change="onWeeklyDateChange">
                        </a-week-picker>
                      </template>
                      <template v-else>
                      </template>
                      <template v-if="&quot;Diy&quot;==SelectDateType">
                        <a-range-picker dropdownClassName="data-history-date-picker-dropdown" :getCalendarContainer="getPopupContainer" :showTime="{defaultValue:[moment(&quot;00:00:00&quot;,&quot;HH:mm:ss&quot;),moment(&quot;23:59:59&quot;,&quot;HH:mm:ss&quot;)]}" format="YYYY-MM-DD HH:mm:ss" size="default" v-model="DiyDateValue" @change="onCustomDateChange">
                        </a-range-picker>
                      </template>
                      <template v-else>
                      </template>
                    </a-form-item>
                  </a-col>
                  <a-col :md="getWindowColMd" sm="24" style="margin-left: 10px">
                    <a-form-item :label="$t(&quot;reporting.AlarmHistory.TimeWindows&quot;)" :labelCol="{span:6}" :wrapperCol="{span:10,offset:1}">
                      <a-input v-model="dataWindows">
                      </a-input>
                    </a-form-item>
                  </a-col>
                  <template v-if="&quot;Diy&quot;==SelectDateType">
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
                <a-spin :spinning="messageShowLoad" :tip="$t(&quot;diyReport.QueryLoading&quot;)" style="padding: 1px">
                  <template v-if="dataSource.length||messageShowLoad">
                    <a-table :pagination="tablePagination" :columns="columns" :data-source="dataSource" :rowKey="function(event291){return event291.key;}" :scroll="tableScroll" bo="">
                      <template v-for="(event295, event296) in columns">
                        <template>
                          <span :key="event296">
                            {{ $t(event295.slotName) }}</span>
                          </template>
                        </template>
                        <template #MainTime="slotProps">
                          <span>
                            {{ " "+formatDate(slotProps)+" " }}</span>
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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_56 from "@/utils/runtime/c7eb.js";
import * as module_57 from "@/utils/runtime/1da1.js";
import * as module_58 from "@/utils/modules/2909.js";
import * as module_59 from "@/constants/modules/5530.js";
import * as module_60 from "@/constants/modules/600d.js";
import * as module_61 from "@/api/services/c2ec.js";
import * as module_62 from "@/constants/modules/c1df.js";
import * as module_64 from "@/utils/modules/cadb.js";
import * as module_65 from "@/utils/modules/7278.js";
import * as module_66 from "@/utils/modules/cf45.js";
import * as module_67 from "@/utils/modules/e39e.js";
import * as module_68 from "@/constants/modules/89fe.js";
import * as module_70 from "@/utils/modules/2877.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_7278 from "@/utils/modules/7278.js";
import * as __inline_b1a4 from "@/constants/modules/b1a4.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_20b6 from "@/constants/modules/20b6.js";
const local63 = __interopDefault(module_62);
export default {
  mixins: [__inline_b1a4.a],
  name: "DataHistoryQueryReport",
  components: {},
  props: {
    tablePagination: {
      type: Object,
      default: function () {
        return {
          pageSize: 15,
          showSizeChanger: true,
          showTotal: function (param91) {
            return "".concat(param91);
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
      var local93 = this.fitHeight > 0 ? this.fitScrollY : 0;
      return module_59.a(module_59.a({
        x: "max-content"
      }, local93 > 0 ? {
        y: local93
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
      moment: local63.a,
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
          callback: function (param95) {
            return module_66.a(param95, "yyyy-MM-dd hh:mm:ss");
          }
        }
      },
      json_fields_en: {
        "Record Time": {
          field: "MainTime",
          callback: function (param97) {
            return module_66.a(param97, "yyyy-MM-dd hh:mm:ss");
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
      SelectDateRange: module_64.a(Date.now(), "YYYY-MM-DD"),
      DiyDateValue: module_65.b(),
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
    var vm99 = this;
    this.pagination.showTotal = function (param101) {
      return "".concat(vm99.$t("reporting.AlarmHistory.Total"), " ").concat(param101, " ").concat(vm99.$t("reporting.AlarmHistory.Records"));
    };
    this.json_fields = "CN" === this.$i18n.locale ? module_59.a({}, this.json_fields_cn) : module_59.a({}, this.json_fields_en);
    this.exportName = "".concat(this.$t("reporting.AlarmHistory.exportName"), "_").concat(module_66.a(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
    this.fitHeight > 0 && (this.$nextTick(function () {
      return vm99.updateFitScrollY();
    }), "undefined" != typeof ResizeObserver && (this._fitResizeObserver = new ResizeObserver(function () {
      return vm99.updateFitScrollY();
    }), this.$el && this._fitResizeObserver.observe(this.$el)), window.addEventListener("resize", this.updateFitScrollY));
  },
  activated: function () {
    this._hasBeenActivated && this.getMonitorTree();
    this._hasBeenActivated = true;
  },
  filters: {
    formatDate: function (param103) {
      return module_66.a(param103, "yyyy-MM-dd hh:mm:ss");
    }
  },
  created: function () {
    this.getMonitorTree();
    this.columns = module_58.a(this.baseColumns);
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
      var vm105 = this;
      this.$nextTick(function () {
        return vm105.updateFitScrollY();
      });
    },
    "$i18n.locale": function (param107) {
      this.json_fields = "CN" === param107 ? module_59.a({}, this.json_fields_cn) : module_59.a({}, this.json_fields_en);
      this.syncExportFields();
    }
  },
  methods: {
    formatChartTime: module_64.a,
    updateFitScrollY: function () {
      var vm109 = this;
      if (this.fitHeight > 0 && this.$el && !this._fitUpdating) {
        this._fitUpdating = true;
        this.$nextTick(function () {
          vm109._fitUpdating = false;
        });
        var local110 = this.$el,
          local111 = local110.querySelector(".hist-query-form"),
          local112 = local110.querySelector(".ant-pagination"),
          local113 = local110.querySelector(".ant-card-body"),
          local114 = 0;
        if (local113) {
          var local115 = window.getComputedStyle(local113);
          local114 = (parseFloat(local115.paddingTop) || 0) + (parseFloat(local115.paddingBottom) || 0);
        }
        var local116 = local111 ? local111.offsetHeight : 0,
          local117 = local112 ? local112.offsetHeight : 0,
          local118 = local110.querySelector(".ant-table-thead"),
          local119 = local118 ? local118.offsetHeight : 39,
          local120 = Math.floor(this.fitHeight - local114 - local116 - local119 - local117 - 14),
          local121 = local120 > 40 ? local120 : 0;
        local121 !== this.fitScrollY && (this.fitScrollY = local121);
      }
    },
    getPopupContainer: function (param135) {
      return this.getUnscaledPopupContainer(param135);
    },
    chargeDateType: function (param137) {
      var local138 = param137.target.value;
      "Day" === local138 ? this.SelectDateRange = module_64.a(Date.now(), "YYYY-MM-DD") : "Weekly" === local138 ? this.SelectDateRange = module_65.c() : "Month" === local138 ? this.SelectDateRange = module_64.a(Date.now(), "YYYY-MM") : (this.DiyDateValue = module_65.b(), this.SelectDateRange = module_65.a(this.DiyDateValue));
    },
    SelectTreeDevice: function (param141, param142, param143) {
      this.GetDeviceModelDataList();
    },
    handleSearch: function (param147) {
      var vm148 = this;
      this.valueData = param147;
      param147 ? (this.frontDataZ = [], this.scrollPage = 1, this.dataZ.forEach(function (param151) {
        param151.name.indexOf(param147) >= 0 && vm148.frontDataZ.push(param151);
      }), this.allDataZ = this.frontDataZ, this.frontDataZ = this.frontDataZ.slice(0, 100)) : this.GetDeviceModelDataList();
    },
    handlePopupScroll: function (param153) {
      var local154 = param153.target,
        local155 = local154.scrollHeight - local154.scrollTop,
        local156 = local154.clientHeight;
      if (local155 === 0 && local156 === 0) this.scrollPage = 1;else {
        if (local155 < local156 + 5) {
          this.scrollPage += 1;
          var local157 = Math.min(this.treePageSize * this.scrollPage, this.dataZ.length),
            local158 = this.valueData ? this.allDataZ.slice(0, local157) : this.dataZ.slice(0, local157);
          this.frontDataZ = local158;
        }
      }
    },
    handleExport: function () {
      var vm165 = this;
      return module_57.a(module_56.a().mark(function fn167() {
        return module_56.a().wrap(function (param169) {
          for (;;) switch (param169.prev = param169.next) {
            case 0:
              return vm165.isLoadExecl = true, vm165.loadExecl = vm165.$message.loading(vm165.$t("reporting.AlarmHistory.LoadingExecl"), 0), param169.prev = 2, param169.next = 5, module_67.a(vm165.dataSource, vm165.json_fields, vm165.exportName.replace(".xls", ""));
            case 5:
              return param169.prev = 5, vm165.$message.destroy(vm165.loadExecl), vm165.isLoadExecl = false, param169.finish(5);
            case 9:
            case "end":
              return param169.stop();
          }
        }, fn167, null, [[2,, 5, 9]]);
      }))();
    },
    filterOption: function (param171, param172) {
      return param172.componentOptions.children[0].text.toLowerCase().indexOf(param171.toLowerCase()) >= 0;
    },
    GetDeviceModelDataList: function (param175) {
      var vm176 = this;
      this.AlarmDataTree = [];
      vm176.dataZ = [];
      vm176.frontDataZ = [];
      var record177 = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      module_60.b(record177).then(function (param181) {
        param181.data.code === 0 && (param181.data.list.forEach(function (param183) {
          param183.DataList && param183.DataList.length && param183.DataList.forEach(function (param185) {
            vm176.dataZ.push(param185);
            vm176.AlarmDataTree.push(param185);
          });
        }), vm176.frontDataZ = vm176.dataZ.slice(0, 100));
      });
    },
    onDateChange: function (param187, param188) {
      this.SelectDateRange = param188;
    },
    onCustomDateChange: function (param191) {
      this.DiyDateValue = Array.isArray(param191) ? param191 : [];
      this.SelectDateRange = module_65.a(this.DiyDateValue);
    },
    onWeeklyDateChange: function (param193, param194) {
      this.SelectDateRange = param193 ? module_65.c(param193) : [];
    },
    getMonitorTree: function () {
      var vm197 = this;
      this.deviceTreeData = [];
      module_60.j().then(function (param199) {
        param199.data.code === 0 && (vm197.deviceTreeData = param199.data.list);
      });
    },
    handleApiData: function (param201) {
      if (!param201 || !param201.length) return {
        tableData: [],
        deviceNames: [],
        dataNames: []
      };
      var local202 = Array.from(new Set(param201.flatMap(function (param209) {
          return param209.Items.map(function (param211) {
            return param211.DeviceName;
          });
        }))),
        local203 = Array.from(new Set(param201.flatMap(function (param213) {
          return param213.Items.map(function (param215) {
            return param215.DataName;
          });
        }))).sort(),
        local204 = param201.map(function (param217, param218) {
          var record219 = {
            key: "row_".concat(param218, "_").concat(param217.MainTime),
            MainTime: param217.MainTime
          };
          return local202.forEach(function (param223) {
            local203.forEach(function (param225) {
              var local226 = param217.Items.find(function (param229) {
                return param229.DeviceName === param223 && param229.DataName === param225;
              });
              record219["".concat(param223, "_").concat(param225)] = local226 ? local226.DataValue : "-";
            });
          }), record219;
        });
      return {
        tableData: local204,
        deviceNames: local202,
        dataNames: local203
      };
    },
    generateDynamicColumns: function (param231, param232) {
      return param231.length && param232.length ? param231.flatMap(function (param235) {
        return param232.map(function (param237) {
          return {
            width: "".concat(88 / (param231.length * param232.length), "%"),
            dataIndex: "".concat(param235, "_").concat(param237),
            key: "".concat(param235, "_").concat(param237),
            title: "".concat(param235, "(").concat(param237, ")"),
            ellipsis: true,
            tooltip: true,
            sortable: true,
            align: "center",
            sortMethod: function (param239, param240) {
              return ("-" === param239 ? 0 : Number(param239)) - ("-" === param240 ? 0 : Number(param240));
            }
          };
        });
      }) : [];
    },
    syncExportFields: function () {
      var vm243 = this;
      if (this.cacheDeviceNames.length && this.cacheDataNames.length) {
        var local244 = "CN" === this.$i18n.locale;
        this.json_fields = local244 ? module_59.a({}, this.json_fields_cn) : module_59.a({}, this.json_fields_en);
        this.cacheDeviceNames.forEach(function (param247) {
          vm243.cacheDataNames.forEach(function (param249) {
            var local250 = "".concat(param247, "_").concat(param249),
              local251 = "".concat(param247, "(").concat(param249, ")");
            vm243.json_fields[local251] = local250;
          });
        });
      }
    },
    QueryHistoryDataList: function () {
      var vm255 = this;
      vm255.dataSource = [];
      vm255.columns = module_58.a(vm255.baseColumns);
      var record256 = {
        deviceList: this.SelectDevice,
        dataList: this.SelectAlarmData,
        dateType: this.SelectDateType,
        dateRange: "Diy" === this.SelectDateType ? module_65.a(this.DiyDateValue) : this.SelectDateRange,
        dataWindows: parseInt(this.dataWindows)
      };
      "" === record256.dateRange || Array.isArray(record256.dateRange) && !record256.dateRange[0] ? this.$message.error(this.$t("reporting.AlarmHistory.SelectDateError")) : (this.messageShowLoad = true, module_61.g(record256).then(function (param259) {
        if (param259.data.code === 0) {
          vm255.rawApiData = param259.data.list;
          var local260 = vm255.handleApiData(vm255.rawApiData),
            local261 = local260.tableData,
            local262 = local260.deviceNames,
            local263 = local260.dataNames;
          vm255.cacheDeviceNames = local262;
          vm255.cacheDataNames = local263;
          vm255.dataSource = local261;
          var local264 = vm255.generateDynamicColumns(local262, local263);
          vm255.columns = [].concat(module_58.a(vm255.baseColumns), module_58.a(local264));
          vm255.syncExportFields();
          vm255.pagination.total = vm255.dataSource.length;
          vm255.exportName = "".concat(vm255.$t("reporting.DataHistory.exportName"), "_").concat(module_66.a(new Date(), "yyyy-MM-dd hh:mm:ss"), ".xls");
        } else vm255.$message.error(param259.data.msg || vm255.$t("reporting.AlarmHistory.QueryFail"));
        vm255.messageShowLoad = false;
      }).catch(function (param271) {
        vm255.messageShowLoad = false;
        vm255.$message.error(vm255.$t("reporting.AlarmHistory.QueryFail"));
      }));
    }
  }
};</script>
<style src="@/styles/chunks/chunk-46e92a8e.css"></style>
<style src="@/styles/chunks/chunk-33fdb863.css"></style>
