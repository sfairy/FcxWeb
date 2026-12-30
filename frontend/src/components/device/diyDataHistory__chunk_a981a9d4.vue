<template>
<a-card>
  <a-row>
    <a-col span="8">
      <a-button icon="save" type="primary" style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" @click="SaveReportTemplete">
        {{ $t("diyReportTemplete.Save") }}</a-button>
        <a-button icon="reload" type="default" style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" @click="LoadReportTemplete">
          {{ $t("diyReportTemplete.Reload") }}</a-button>
          <a-button icon="backward" type="default" style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" @click="back">
            {{ $t("dataModel.modbusModel.Back") }}</a-button>
          </a-col>
          <a-col span="12">
            <div style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px; margin-right: 10px">
              <a-alert :message="$t(&quot;diyReportTemplete.TempleteTips&quot;)" type="info" show-icon="">
              </a-alert>
            </div>
          </a-col>
        </a-row>
        <div class="hello">
          <div id="luckysheetContent" style="margin: 0px; padding: 0px; height: 600px; top: 5px; z-index: -1">
          </div>
          <div v-show="isMaskShow" style="position: absolute; z-index: 1000000; left: 0px; top: 0px; bottom: 0px; right: 0px; background: rgba(255, 255, 255, 0.8); text-align: center; font-size: 40px; align-items: center; justify-content: center; display: flex">
            Downloading</div>
            <device-history-data-model ref="&quot;deviceHistoryDataModel&quot;" @onSelectDataModel="onSelectData">
            </device-history-data-model>
          </div>
        </a-card>
</template>

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_168 from "@/utils/runtime/c7eb.js";
import * as module_169 from "@/utils/runtime/1da1.js";
import * as module_170 from "@/constants/modules/600d.js";
import * as module_171 from "@/utils/modules/f7e6.js";
import * as module_173 from "@/api/services/52ae.js";
import * as module_174 from "@/constants/modules/1d40.js";
import * as module_176 from "@/utils/modules/2877.js";
import * as module_179 from "@/utils/modules/cf45.js";
import * as module_180 from "@/utils/modules/7fce.js";
import * as module_181 from "@/constants/modules/03400.js";
import * as module_182 from "@/api/services/f64d.js";
import * as module_184 from "@/constants/modules/9bf1b.js";
import * as __inline_c2ec from "@/api/services/c2ec.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_b4c4 from "@/constants/modules/b4c4.js";
import * as __inline_7fce from "@/utils/modules/7fce.js";
import * as __inline_03400 from "@/constants/modules/03400.js";
import * as __inline_f64d from "@/api/services/f64d.js";
import * as __inline_9bf1b from "@/constants/modules/9bf1b.js";
const local172 = __interopDefault(module_171);
var record175 = {
    name: "deviceHistoryDataModel",
    i18n: __inline_89fe,
    data: function () {
      var vm205 = this;
      return {
        visible: false,
        pageSize: 10,
        searchText: "",
        searchedColumn: "",
        selectedRowsIndex: 0,
        DeviceType: -1,
        dataModelDialog: false,
        selectDataModelUUid: "",
        pagePosition: "bottom",
        pageOptions: [{
          value: "bottom",
          text: "Bottom"
        }, {
          value: "top",
          text: "Top"
        }, {
          value: "both",
          text: "Both"
        }],
        pagination: {
          pageSize: 15,
          showSizeChanger: true
        },
        deviceTreeData: [],
        fromType: 1,
        columns: [{
          width: "20%",
          slotName: "readData.tableName",
          scopedSlots: {
            filterDropdown: "filterDropdown",
            filterIcon: "filterIcon",
            customRender: "customRender",
            title: "readData.tableName"
          },
          dataIndex: "name",
          onFilter: function (param207, param208) {
            return param208.name.toString().toLowerCase().includes(param207.toLowerCase());
          },
          onFilterDropdownVisibleChange: function (param211) {
            param211 && setTimeout(function () {
              vm205.searchInput.focus();
            }, 0);
          }
        }],
        FromList: [{
          value: 1,
          title: "component.deviceDataModel.deviceModel"
        }, {
          value: 2,
          title: "component.deviceDataModel.deviceData"
        }, {
          value: 3,
          title: "component.deviceDataModel.SystemData"
        }],
        deviceName: "",
        modelList: [],
        dataSource: [],
        IsDevice: false,
        DeviceSN: "",
        messageShowLoad: false,
        supportDeviceList: [],
        selectionDataInfo: null
      };
    },
    activated: function () {
      this.changeDeviceType(this.DeviceType);
    },
    mounted: function () {
      this.fromType == 2 && this.getMonitorTree();
      this.modelList = [];
      this.dataSource = [];
      this.getSupportDevice();
      this.dataModelDialog = false;
    },
    methods: {
      setRowClassName: function (param213, param214) {
        return this.selectedRowsIndex == param214 ? "clickRowStyle" : "";
      },
      rowClick: function (param217, param218) {
        var vm219 = this;
        return {
          on: {
            click: function () {
              vm219.selectionDataInfo = param217;
              vm219.selectedRowsIndex = param218;
            },
            dblclick: function () {
              vm219.selectionDataInfo = param217;
              vm219.selectedRowsIndex = param218;
            }
          }
        };
      },
      handleSearch: function (param223, param224, param225) {
        param224();
        this.searchText = param223[0];
        this.searchedColumn = param225;
      },
      handleReset: function (param229) {
        param229();
        this.searchText = "";
      },
      getRealData: function (param231) {
        var vm232 = this,
          record233 = {
            uuid: param231
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        module_170.k(record233).then(function (param237) {
          if (vm232.getReadDataResponse = true, vm232.messageShowLoad = false, param237.data.code == 0) for (var local238 = 0; local238 < param237.data.realData.length; local238++) {
            var record239 = {};
            record239.id = local238.toString();
            record239.name = param237.data.realData[local238].name;
            record239.uuid = param237.data.realData[local238].mduid;
            record239.unit = param237.data.realData[local238].unit;
            vm232.dataSource.push(record239);
            record239 = {};
          }
        });
      },
      GetSystemData: function (param243) {
        var vm244 = this,
          record245 = {
            uuid: param243
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        module_174.x(record245).then(function (param249) {
          if (vm244.getReadDataResponse = true, vm244.messageShowLoad = false, param249.data.code == 0) for (var local250 = 0; local250 < param249.data.list.length; local250++) {
            var record251 = {};
            record251.id = local250.toString();
            record251.name = param249.data.list[local250].name;
            record251.uuid = param249.data.list[local250].uuid;
            record251.unit = param249.data.list[local250].unit;
            vm244.dataSource.push(record251);
            record251 = {};
          }
        });
      },
      GetDataModelData: function (param255) {
        var vm256 = this,
          record257 = {
            type: param255
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        module_174.k(record257).then(function (param261) {
          if (vm256.getReadDataResponse = true, vm256.messageShowLoad = false, param261.data.code == 0) for (var local262 = 0; local262 < param261.data.list.length; local262++) {
            var record263 = {};
            record263.id = local262.toString();
            record263.name = param261.data.list[local262].name;
            record263.uuid = param261.data.list[local262].uuid;
            record263.unit = param261.data.list[local262].unit;
            vm256.dataSource.push(record263);
            record263 = {};
          }
        });
      },
      getMonitorTree: function () {
        var vm267 = this;
        this.deviceTreeData = [];
        module_170.j().then(function (param269) {
          param269.data.code == 0 && (vm267.deviceTreeData = null == param269.data.list ? [] : param269.data.list);
        });
      },
      getDeviceDataModel: function (param271) {
        var record272 = {
          muid: param271,
          type: this.DeviceType
        };
        this.dataSource = [];
        var vm273 = this;
        this.messageShowLoad = true;
        module_173.a(record272).then(function (param277) {
          if (vm273.messageShowLoad = false, null != param277.data.mibs && param277.data.mibs.length > 0) {
            for (var record278 = {}, local279 = 0; local279 < param277.data.mibs.length; local279++) {
              record278.id = local279.toString();
              record278.name = param277.data.mibs[local279].name;
              record278.uuid = param277.data.mibs[local279].uuid;
              record278.unit = param277.data.mibs[local279].unit;
              vm273.dataSource.push(record278);
              record278 = {};
            }
          }
        });
      },
      getDeviceHistoryDataModel: function (param283) {
        var record284 = {
          muid: param283,
          type: this.DeviceType
        };
        this.dataSource = [];
        var vm285 = this;
        this.messageShowLoad = true;
        module_173.b(record284).then(function (param289) {
          if (vm285.messageShowLoad = false, null != param289.data.mibs && param289.data.mibs.length > 0) {
            for (var record290 = {}, local291 = 0; local291 < param289.data.mibs.length; local291++) {
              record290.id = local291.toString();
              record290.name = param289.data.mibs[local291].name;
              record290.uuid = param289.data.mibs[local291].uuid;
              record290.unit = param289.data.mibs[local291].unit;
              vm285.dataSource.push(record290);
              record290 = {};
            }
          }
        });
      },
      changeDataFromType: function (param295) {
        this.dataSource = [];
        this.fromType = param295;
        param295 == 2 ? (this.IsDevice = true, this.getMonitorTree()) : param295 == 1 ? this.IsDevice = false : param295 == 3 && this.GetSystemData();
      },
      changeDeviceType: function (param297) {
        this.dataSource = [];
        this.IsDevice = false;
        this.DeviceSN = "";
        this.DeviceType = param297;
        param297 != 6 && param297 != 7 ? this.getModelList() : this.GetDataModelData(param297);
      },
      getModelList: function () {
        var vm299 = this;
        this.modelList = [];
        var record300 = {
          type: this.DeviceType
        };
        module_173.j(record300).then(function (param303) {
          var record304 = {};
          if (null != param303.data.list) {
            for (var local305 = 0; local305 < param303.data.list.length; local305++) {
              record304.id = local305;
              record304.uuid = param303.data.list[local305].uuid;
              record304.text = param303.data.list[local305].name;
              vm299.modelList.push(record304);
              record304 = {};
            }
          }
        });
      },
      getSupportDevice: function () {
        var vm309 = this;
        module_170.m().then(function (param311) {
          vm309.supportDeviceList = null == param311.data.list ? [] : param311.data.list;
          vm309.supportDeviceList.push({
            name: "component.deviceDataModel.SystemVar",
            type: 6
          });
          vm309.supportDeviceList.push({
            name: "device.CustomDevice",
            type: 7
          });
        });
      },
      selectData: function (param313) {},
      SelectDevice: function (param315, param316, param317) {
        this.deviceName = param316.$options.propsData.title;
        this.IsDevice = true;
        this.dataSource = [];
        this.DeviceSN = param315;
        this.getRealData(param315);
      },
      changeDeviceModel: function (param321) {
        this.dataSource = [];
        this.selectDataModelUUid = param321[0];
        this.getDeviceDataModel(param321[0]);
      },
      handleCancel: function () {
        this.dataModelDialog = false;
      },
      showDataModal: function () {
        this.dataModelDialog = true;
        this.visible = true;
        this.modelList = [];
        this.dataSource = [];
      },
      onSelectData: function () {
        this.IsDevice ? (this.selectionDataInfo.DeviceName = this.deviceName, this.selectionDataInfo.IsDevice = true, this.selectionDataInfo.DeviceSN = this.DeviceSN) : (this.selectionDataInfo.DeviceType = this.DeviceType, this.selectionDataInfo.IsDevice = false, this.selectionDataInfo.DeviceSN = "");
        this.fromType != 1 ? (this.selectionDataInfo.DeviceType = -1, this.selectionDataInfo.selectDataModelUUid = "") : (this.selectionDataInfo.selectDataModelUUid = this.selectDataModelUUid, this.selectionDataInfo.DeviceType = this.DeviceType);
        this.selectionDataInfo.name = this.$t(this.selectionDataInfo.name);
        this.$emit("onSelectDataModel", this.selectionDataInfo);
        this.dataModelDialog = false;
      }
    }
  },
  local177 = module_176.a(record175, function () {
    var vm323 = this,
      local324 = vm323._self._c;
    return local324("div", {
      ref: "dataModel"
    }, [local324("a-modal", {
      attrs: {
        visible: vm323.dataModelDialog,
        title: vm323.$t("component.deviceDataModel.title"),
        width: "800px",
        bodyStyle: {
          "min-height": "500px"
        },
        mask: true,
        footer: null,
        zIndex: 1004,
        resizable: true,
        modal: true
      },
      on: {
        cancel: function (param327) {
          vm323.dataModelDialog = false;
        }
      }
    }, [local324("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [local324("a-card", {
      attrs: {
        size: "small",
        title: vm323.$t("component.deviceDataModel.DataFrom"),
        region: "north"
      }
    }, [local324("a-form", {
      attrs: {
        layout: "inline",
        "label-col": {
          span: 5
        },
        "wrapper-col": {
          span: 19
        }
      }
    }, [local324("a-form-item", {
      attrs: {
        label: vm323.$t("component.deviceDataModel.selectDeviceType")
      }
    }, [local324("a-select", {
      staticStyle: {
        width: "400px"
      },
      attrs: {
        dropdownStyle: {
          "z-index": 9999999
        }
      },
      on: {
        change: vm323.changeDeviceType
      }
    }, vm323._l(vm323.supportDeviceList, function (param329, param330) {
      return local324("a-select-option", {
        key: param330,
        attrs: {
          value: param329.type
        }
      }, [vm323._v(" " + vm323._s(vm323.$t(param329.name)) + " ")]);
    }), 1)], 1)], 1)], 1)], 1), local324("a-spin", {
      staticStyle: {
        "min-height": "300px"
      },
      attrs: {
        spinning: vm323.messageShowLoad
      }
    }, [local324("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [local324("a-layout", [vm323.fromType == 1 && vm323.DeviceType != 6 && vm323.DeviceType != 7 ? local324("a-layout-sider", {
      staticStyle: {
        background: "#fff"
      },
      attrs: {
        bodyStyle: {
          padding: "2px"
        },
        panelStyle: {
          width: "200px",
          minWidth: "100px"
        },
        title: vm323.$t("component.deviceDataModel.DataModelList"),
        region: "west",
        split: false
      }
    }, [local324("a-card", {
      staticStyle: {
        "min-height": "340px"
      },
      attrs: {
        size: "small",
        hoverable: true,
        title: vm323.$t("component.deviceDataModel.DataModelList")
      }
    }, [local324("a-directory-tree", {
      attrs: {
        "tree-data": vm323.modelList,
        "replace-fields": {
          key: "uuid",
          title: "text"
        }
      },
      on: {
        select: vm323.changeDeviceModel
      }
    })], 1)], 1) : vm323._e(), local324("a-layout-content", {
      staticStyle: {
        background: "#fff"
      },
      attrs: {
        title: vm323.$t("component.deviceDataModel.DataList"),
        split: false,
        bodyStyle: {
          padding: "2px",
          "min-height": "300px"
        },
        panelStyle: {
          width: vm323.fromType == 1 && vm323.DeviceType != 6 && vm323.DeviceType != 7 ? "500px" : "700px",
          height: "100%",
          minWidth: "100px"
        }
      }
    }, [local324("a-table", {
      attrs: {
        "row-key": "uuid",
        customRow: vm323.rowClick,
        columns: vm323.columns,
        size: "small",
        rowClassName: vm323.setRowClassName,
        "data-source": vm323.dataSource,
        pagination: vm323.pagination,
        scroll: {
          y: 340
        }
      },
      scopedSlots: vm323._u([{
        key: "name",
        fn: function (param333) {
          return [vm323._v(" " + vm323._s(vm323.$t(param333)) + " ")];
        }
      }, {
        key: "filterDropdown",
        fn: function (param335) {
          var local336 = param335.setSelectedKeys,
            local337 = param335.selectedKeys,
            local338 = param335.confirm,
            local339 = param335.clearFilters,
            local340 = param335.column;
          return local324("div", {
            staticStyle: {
              padding: "8px"
            }
          }, [local324("a-input", {
            directives: [{
              name: "ant-ref",
              rawName: "v-ant-ref",
              value: function (param347) {
                return vm323.searchInput = param347;
              },
              expression: "c => (searchInput = c)"
            }],
            staticStyle: {
              width: "188px",
              "margin-bottom": "8px",
              display: "block"
            },
            attrs: {
              placeholder: "Search ".concat(local340.dataIndex),
              value: local337[0]
            },
            on: {
              change: function (param349) {
                return local336(param349.target.value ? [param349.target.value] : []);
              },
              pressEnter: function () {
                return vm323.handleSearch(local337, local338, local340.dataIndex);
              }
            }
          }), local324("a-button", {
            staticStyle: {
              width: "90px",
              "margin-right": "8px"
            },
            attrs: {
              type: "primary",
              icon: "search",
              size: "small"
            },
            on: {
              click: function () {
                return vm323.handleSearch(local337, local338, local340.dataIndex);
              }
            }
          }, [vm323._v(" " + vm323._s(vm323.$t("readData.Search")) + " ")]), local324("a-button", {
            staticStyle: {
              width: "90px"
            },
            attrs: {
              size: "small"
            },
            on: {
              click: function () {
                return vm323.handleReset(local339);
              }
            }
          }, [vm323._v(" " + vm323._s(vm323.$t("readData.Reset")) + " ")])], 1);
        }
      }, {
        key: "filterIcon",
        fn: function (param351) {
          return local324("a-icon", {
            style: {
              color: param351 ? "#108ee9" : void 0
            },
            attrs: {
              type: "search"
            }
          });
        }
      }, {
        key: "customRender",
        fn: function (param353, param354, param355, param356) {
          return [vm323.searchText && vm323.searchedColumn === param356.dataIndex ? local324("span", [vm323._l(param353.toString().split(new RegExp("(?<=".concat(vm323.searchText, ")|(?=").concat(vm323.searchText, ")"), "i")), function (param361, param362) {
            return [param361.toLowerCase() === vm323.searchText.toLowerCase() ? local324("mark", {
              key: param362,
              staticClass: "highlight"
            }, [vm323._v(vm323._s(vm323.$t(param361)))]) : [vm323._v(vm323._s(vm323.$t(param361)))]];
          })], 2) : [vm323._v(" " + vm323._s(vm323.$t(param353)) + " ")]];
        }
      }])
    }, [vm323._l(vm323.columns, function (param365, param366) {
      return local324("template", {
        slot: param365.slotName
      }, [local324("span", {
        key: param366
      }, [vm323._v(vm323._s(vm323.$t(param365.slotName)))])]);
    })], 2)], 1)], 1)], 1)]), local324("a-divider"), local324("div", {
      staticClass: "dialog-button"
    }, [local324("a-button", {
      key: "submit",
      attrs: {
        type: "primary"
      },
      on: {
        click: vm323.onSelectData
      }
    }, [vm323._v(" " + vm323._s(vm323.$t("component.deviceDataModel.submit")) + " ")]), local324("a-button", {
      key: "back",
      staticStyle: {
        "margin-left": "10px"
      },
      on: {
        click: vm323.handleCancel
      }
    }, [vm323._v(" " + vm323._s(vm323.$t("component.deviceDataModel.cancel")) + " ")])], 1)], 1)], 1);
  }, [], false, null, "1ffe7e3e", null),
  local178 = local177.exports;
export default {
  name: "diyDataHistory",
  components: {
    DeviceHistoryDataModel: local178
  },
  data: function () {
    return {
      isMaskShow: false,
      selectRow: 0,
      selectCol: 0,
      exportName: "",
      messageShowLoad: false,
      advanced: true,
      sheetOptions: {}
    };
  },
  authorize: {
    deleteRecord: "delete"
  },
  methods: {
    initLuckysheet: function () {
      var vm369 = this;
      return module_169.a(module_168.a().mark(function fn371() {
        var local372, local373;
        return module_168.a().wrap(function (param377) {
          for (;;) switch (param377.prev = param377.next) {
            case 0:
              return param377.prev = 0, param377.next = 3, module_180.a("luckysheet");
            case 3:
              param377.next = 8;
              break;
            case 5:
              return param377.prev = 5, param377.t0 = param377.catch(0), param377.abrupt("return");
            case 8:
              if (!vm369._isDestroyed && !vm369._isBeingDestroyed) {
                param377.next = 10;
                break;
              }
              return param377.abrupt("return");
            case 10:
              local372 = (vm369._sheetLoadRequestId || 0) + 1;
              vm369._sheetLoadRequestId = local372;
              local373 = vm369;
              vm369.sheetOptions = {
                container: "luckysheetContent",
                title: "luckysheetContent",
                lang: "zh" === vm369.$i18n.locale || "CN" === vm369.$i18n.locale ? "zh" : "en",
                gridKey: local373.$route.params.uuid,
                plugins: ["chart"],
                loading: {
                  image: function () {
                    return "<svg viewBox=\"25 25 50 50\" class=\"circular\">\n            <circle cx=\"50\" cy=\"50\" r=\"20\" fill=\"none\"></circle>\n            </svg>";
                  },
                  imageClass: "loadingAnimation"
                },
                showinfobar: false,
                cellRightClickConfig: {
                  customs: [{
                    title: vm369.$t("diyReport.SelectData"),
                    onClick: function (param379, param380, param381) {
                      local373.InsertData(param379, param380, param381);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDataMax"),
                    onClick: function (param385, param386, param387) {
                      local373.InsertVar(param385, param386, param387, 4);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDataMin"),
                    onClick: function (param391, param392, param393) {
                      local373.InsertVar(param391, param392, param393, 5);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDataDifference"),
                    onClick: function (param397, param398, param399) {
                      local373.InsertVar(param397, param398, param399, 6);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDataSum"),
                    onClick: function (param403, param404, param405) {
                      local373.InsertVar(param403, param404, param405, 7);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDataCount"),
                    onClick: function (param409, param410, param411) {
                      local373.InsertVar(param409, param410, param411, 8);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDataAverage"),
                    onClick: function (param415, param416, param417) {
                      local373.InsertVar(param415, param416, param417, 9);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDate"),
                    onClick: function (param421, param422, param423) {
                      local373.InsertVar(param421, param422, param423, 1);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectDevice"),
                    onClick: function (param427, param428, param429) {
                      local373.InsertVar(param427, param428, param429, 2);
                    }
                  }, {
                    title: vm369.$t("diyReport.SelectRange"),
                    onClick: function (param433, param434, param435) {
                      local373.InsertVar(param433, param434, param435, 3);
                    }
                  }],
                  copy: true,
                  copyAs: false,
                  paste: true,
                  insertRow: false,
                  insertColumn: false,
                  deleteRow: false,
                  deleteColumn: false,
                  deleteCell: false,
                  hideRow: false,
                  hideColumn: false,
                  rowHeight: false,
                  columnWidth: false,
                  clear: false,
                  matrix: false,
                  sort: false,
                  filter: false,
                  chart: false,
                  image: true,
                  link: false,
                  data: false,
                  cellFormat: false
                },
                showtoolbarConfig: {
                  undoRedo: true,
                  paintFormat: true,
                  currencyFormat: false,
                  percentageFormat: false,
                  numberDecrease: false,
                  numberIncrease: false,
                  moreFormats: false,
                  font: true,
                  fontSize: true,
                  bold: true,
                  italic: true,
                  strikethrough: true,
                  underline: true,
                  textColor: true,
                  fillColor: true,
                  border: true,
                  mergeCell: true,
                  horizontalAlignMode: true,
                  verticalAlignMode: true,
                  textWrapMode: true,
                  textRotateMode: true,
                  image: true,
                  link: true,
                  chart: false,
                  postil: false,
                  pivotTable: false,
                  function: false,
                  frozenMode: false,
                  sortAndFilter: true,
                  conditionalFormat: true,
                  dataVerification: false,
                  splitColumn: true,
                  screenshot: false,
                  findAndReplace: true,
                  protection: false,
                  print: false,
                  selectData: true
                }
              };
              "CN" == vm369.$i18n.locale ? (vm369.sheetOptions.lang = "zh", vm369.json_fields = vm369.json_fields_cn) : (vm369.sheetOptions.lang = "en", vm369.json_fields = vm369.json_fields_en);
              vm369.exportName = vm369.$t("reporting.DataHistory.exportName") + "." + module_179.a(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xlsx";
              vm369.$nextTick(function () {
                if (vm369._reportActive && vm369._sheetLoadRequestId === local372) {
                  var instance439 = new Date(),
                    local440 = "/static/reportTemplete/" + vm369.$route.params.uuid + ".xlsx?" + instance439.getMilliseconds(),
                    local441 = vm369.$route.params.uuid,
                    local442 = vm369;
                  local172.a.transformExcelToLuckyByUrl(local440, local441, function (param447, param448) {
                    !local442._reportActive || local442._sheetLoadRequestId !== local372 || local442._isBeingDestroyed || local442._isDestroyed || null != param447.sheets && param447.sheets.length != 0 && (local442.sheetOptions.data = {}, local442.sheetOptions.data = param447.sheets, local442.sheetOptions.title = param447.info.name, local442.sheetOptions.userInfo = param447.info.name.creator, luckysheet.create(local442.sheetOptions));
                  });
                }
              });
            case 17:
            case "end":
              return param377.stop();
          }
        }, fn371, null, [[0, 5]]);
      }))();
    },
    stopLuckysheet: function () {
      this._reportActive = false;
      this._sheetLoadRequestId = (this._sheetLoadRequestId || 0) + 1;
      this._sheetStopped || (this._sheetStopped = true, "undefined" != typeof luckysheet && luckysheet.destroy());
    },
    onSelectData: function (param451) {
      luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DataModel." + param451.name + "}}");
    },
    InsertVar: function (param453, param454, param455, param456) {
      this.selectRow = param455.rowIndex;
      this.selectCol = param455.columnIndex;
      var local457 = luckysheet.getCellValue(this.selectRow, this.selectCol);
      if ("" != local457 && null != local457) local457 = local457.slice(0, local457.length - 2);else {
        if (param456 != 1 && param456 != 2 && param456 != 3) return;
      }
      param456 == 1 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DataModel.HistoryRecordDateTime}}") : param456 == 2 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DeviceName}}") : param456 == 3 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{TimeRange}}") : param456 == 4 ? luckysheet.setCellValue(this.selectRow, this.selectCol, local457 + "的时间段最大值}}") : param456 == 5 ? luckysheet.setCellValue(this.selectRow, this.selectCol, local457 + "的时间段最小值}}") : param456 == 6 ? luckysheet.setCellValue(this.selectRow, this.selectCol, local457 + "的时间段差值}}") : param456 == 7 ? luckysheet.setCellValue(this.selectRow, this.selectCol, local457 + "的时间段和}}") : param456 == 8 ? luckysheet.setCellValue(this.selectRow, this.selectCol, local457 + "的时间段数量}}") : param456 == 9 && luckysheet.setCellValue(this.selectRow, this.selectCol, local457 + "的时间段平均值}}");
    },
    InsertData: function (param463, param464, param465) {
      this.$refs.deviceHistoryDataModel.showDataModal();
      this.selectRow = param465.rowIndex;
      this.selectCol = param465.columnIndex;
    },
    startDownload: function () {
      this.isLoadExecl = true;
      this.loadExecl = this.$message.loading(this.$t("reporting.DataHistory.LoadingExecl"), 0);
    },
    finishDownload: function () {
      this.$message.destroy(this.loadExecl);
      this.isLoadExecl = false;
    },
    filterOption: function (param469, param470) {
      return param470.componentOptions.children[0].text.toLowerCase().indexOf(param469.toLowerCase()) >= 0;
    },
    SelectTreeDevice: function (param473, param474, param475) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var vm479 = this;
      this.AlarmDataTree = [];
      var record480 = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      module_170.b(record480).then(function (param483) {
        param483.data.code == 0 && (vm479.AlarmDataTree = param483.data.list);
      });
    },
    onDateChange: function (param485, param486) {
      this.SelectDateRange = param486;
    },
    LoadReportTemplete: function () {
      var local489 = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = local489;
      var instance490 = new Date(),
        local491 = "/static/reportTemplete/" + this.$route.params.uuid + ".xlsx?" + instance490.getMilliseconds(),
        vm492 = this;
      luckysheet.destroy();
      local172.a.transformExcelToLuckyByUrl(local491, "1111", function (param497, param498) {
        !vm492._reportActive || vm492._sheetLoadRequestId !== local489 || vm492._isBeingDestroyed || vm492._isDestroyed || null != param497.sheets && param497.sheets.length != 0 && (vm492.sheetOptions.data = param497.sheets, vm492.sheetOptions.title = param497.info.name, vm492.sheetOptions.userInfo = param497.info.name.creator, luckysheet.create(vm492.sheetOptions));
      });
    },
    back: function () {
      this.$router.push("/Reporting/DiyReportTemplete");
    },
    SaveReportTemplete: function () {
      var vm501 = this;
      module_181.b(luckysheet.getluckysheetfile(), function (param503) {
        vm501.dataSource = [];
        var record504 = {
          Uuid: vm501.$route.params.uuid,
          sheetData: param503
        };
        vm501.messageShowLoad = true;
        module_182.f(record504).then(function (param507) {
          param507.data.code == 0 && vm501.$message.success(vm501.$t("diyReportTemplete.SaveSuccess"), 3);
          vm501.messageShowLoad = false;
        }).catch(function () {
          vm501.messageShowLoad = false;
          vm501.$message.destroy();
          vm501.$message.error(vm501.$t("loginPage.serverError"), 3);
        });
      });
    }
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
  deactivated: function () {
    this.stopLuckysheet();
  },
  beforeDestroy: function () {
    this.stopLuckysheet();
  },
  filters: {
    formatDate: function (param509) {
      return module_179.a(param509, "yyyy-MM-dd hh:mm:ss");
    }
  }
};</script>
<style src="@/styles/chunks/chunk-a981a9d4.css"></style>
