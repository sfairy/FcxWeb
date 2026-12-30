// External webpack module a2db0 (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 6 source files (e.g. views/dataRecipe/index.vue, views/deviceCustomData/index.vue, views/iEC104ModelData/index.vue); deleting it breaks the build.
import * as module_192 from "@/constants/modules/600d";
import * as module_193 from "@/api/services/52ae";
import * as module_194 from "@/constants/modules/1d40";
import * as module_196 from "@/utils/modules/2877";
import * as __req_89fe from "@/constants/modules/89fe";
var record195 = {
    name: "deviceDataModel",
    i18n: __req_89fe,
    props: {
      modalZIndex: {
        type: Number,
        default: void 0
      }
    },
    data: function () {
      var vm207 = this;
      return {
        dataModelDialog: false,
        visible: false,
        pageSize: 10,
        DeviceType: -1,
        searchText: "",
        searchedColumn: "",
        selectedRowsIndex: -1,
        selectNodeInfo: {},
        rowSelection: {
          onSelect: this.onDataTableSelect,
          onSelectAll: this.onDataTableSelectAll
        },
        pagination: {
          pageSize: 15,
          showSizeChanger: true
        },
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
          onFilter: function (param209, param210) {
            return param210.name.toString().toLowerCase().includes(param209.toLowerCase());
          },
          onFilterDropdownVisibleChange: function (param213) {
            param213 && setTimeout(function () {
              vm207.searchInput.focus();
            }, 0);
          }
        }],
        deviceTreeData: [],
        fromType: 2,
        FromList: [{
          value: 2,
          title: "component.deviceDataModel.deviceData"
        }, {
          value: 1,
          title: "component.deviceDataModel.deviceModel"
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
        selectionDataInfo: {}
      };
    },
    mounted: function () {
      this.fromType == 2 && this.getMonitorTree();
      this.getSupportDevice();
    },
    methods: {
      setRowClassName: function (param215, param216) {
        return this.selectedRowsIndex == param216 ? "clickRowStyle" : "";
      },
      rowClick: function (param219, param220) {
        var vm221 = this;
        return {
          on: {
            click: function () {
              vm221.selectionDataInfo = param219;
              vm221.selectedRowsIndex = param220;
            },
            dblclick: function () {
              vm221.selectionDataInfo = param219;
              vm221.selectedRowsIndex = param220;
            }
          }
        };
      },
      handleSearch: function (param225, param226, param227) {
        param226();
        this.searchText = param225[0];
        this.searchedColumn = param227;
      },
      handleReset: function (param231) {
        param231();
        this.searchText = "";
      },
      onDataTableSelect: function (param233, param234, param235) {
        if (param234) this.selectDataTableUuid.push(param233.uuid);else {
          var local236 = this.findDataTableSelectIndex(param233.uuid);
          -1 != local236 && this.selectDataTableUuid.splice(local236, 1);
        }
      },
      onDataTableSelectAll: function (param241, param242, param243) {
        if (param241) for (var local244 = 0; local244 < param242.length; local244++) {
          -1 == this.findDataTableSelectIndex(param242[local244].uuid) && this.selectDataTableUuid.push(param242[local244].uuid);
        } else for (var local245 = 0; local245 < param243.length; local245++) {
          var local246 = this.findDataTableSelectIndex(param243[local245].uuid);
          -1 != local246 && this.selectDataTableUuid.splice(local246, 1);
        }
      },
      getRealData: function (param253) {
        var vm254 = this,
          record255 = {
            uuid: param253,
            IsRemoveGW: this.selectNodeInfo.IsRemoteGw,
            ProjectUuid: this.selectNodeInfo.ProjectUUID
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        module_192.k(record255).then(function (param259) {
          if (vm254.getReadDataResponse = true, vm254.messageShowLoad = false, param259.data.code == 0) for (var local260 = 0; local260 < param259.data.realData.length; local260++) {
            var record261 = {};
            record261.id = local260.toString();
            record261.name = param259.data.realData[local260].name;
            record261.uuid = param259.data.realData[local260].mduid;
            record261.unit = param259.data.realData[local260].unit;
            vm254.dataSource.push(record261);
            record261 = {};
          }
        });
      },
      GetSystemData: function (param265) {
        var vm266 = this,
          record267 = {
            uuid: param265
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        module_194.x(record267).then(function (param271) {
          if (vm266.getReadDataResponse = true, vm266.messageShowLoad = false, param271.data.code == 0) for (var local272 = 0; local272 < param271.data.list.length; local272++) {
            var record273 = {};
            record273.id = local272.toString();
            record273.name = param271.data.list[local272].name;
            record273.uuid = param271.data.list[local272].uuid;
            record273.unit = param271.data.list[local272].unit;
            vm266.dataSource.push(record273);
            record273 = {};
          }
        });
      },
      GetDataModelData: function (param277) {
        var vm278 = this,
          record279 = {
            type: param277
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        module_194.k(record279).then(function (param283) {
          if (vm278.getReadDataResponse = true, vm278.messageShowLoad = false, param283.data.code == 0) for (var local284 = 0; local284 < param283.data.list.length; local284++) {
            var record285 = {};
            record285.id = local284.toString();
            record285.name = param283.data.list[local284].name;
            record285.uuid = param283.data.list[local284].uuid;
            record285.unit = param283.data.list[local284].unit;
            vm278.dataSource.push(record285);
            record285 = {};
          }
        });
      },
      getMonitorTree: function () {
        var vm289 = this;
        this.deviceTreeData = [];
        module_192.j().then(function (param291) {
          param291.data.code == 0 && (vm289.deviceTreeData = null == param291.data.list ? [] : param291.data.list);
        });
      },
      getDeviceDataModel: function (param293) {
        var record294 = {
          muid: void 0 === param293 ? "" : param293,
          type: this.DeviceType
        };
        this.dataSource = [];
        var vm295 = this;
        this.messageShowLoad = true;
        module_193.a(record294).then(function (param299) {
          if (vm295.messageShowLoad = false, null != param299.data.mibs && param299.data.mibs.length > 0) {
            for (var record300 = {}, local301 = 0; local301 < param299.data.mibs.length; local301++) {
              record300.id = local301.toString();
              record300.name = param299.data.mibs[local301].name;
              record300.uuid = param299.data.mibs[local301].uuid;
              record300.unit = param299.data.mibs[local301].unit;
              vm295.dataSource.push(record300);
              record300 = {};
            }
          }
        });
      },
      changeDataFromType: function (param305) {
        this.dataSource = [];
        this.fromType = param305;
        param305 == 2 ? (this.IsDevice = true, this.getMonitorTree()) : param305 == 1 ? this.IsDevice = false : param305 == 3 && this.GetSystemData();
      },
      changeDeviceType: function (param307) {
        this.dataSource = [];
        this.IsDevice = false;
        this.DeviceSN = "";
        this.DeviceType = param307;
        param307 != 6 && param307 != 7 ? this.getModelList() : this.GetDataModelData(param307);
      },
      getModelList: function () {
        var vm309 = this;
        this.modelList = [];
        var record310 = {
          type: this.DeviceType
        };
        module_193.j(record310).then(function (param313) {
          var record314 = {};
          if (null != param313.data.list) {
            for (var local315 = 0; local315 < param313.data.list.length; local315++) {
              record314.id = local315;
              record314.uuid = param313.data.list[local315].uuid;
              record314.text = param313.data.list[local315].name;
              vm309.modelList.push(record314);
              record314 = {};
            }
          }
        });
      },
      getSupportDevice: function () {
        var vm319 = this;
        module_192.m().then(function (param321) {
          vm319.supportDeviceList = null == param321.data.list ? [] : param321.data.list;
          var record322 = {
            type: 6,
            name: vm319.$t("component.deviceDataModel.SystemVar")
          };
          vm319.supportDeviceList.push(record322);
          var record323 = {
            type: 7,
            name: vm319.$t("device.CustomDevice")
          };
          vm319.supportDeviceList.push(record323);
        });
      },
      selectData: function (param327) {},
      SelectDevice: function (param329, param330) {
        this.deviceName = param330.$options.propsData.title;
        this.IsDevice = true;
        this.dataSource = [];
        this.DeviceSN = param329;
        this.selectNodeInfo = param330.$options.propsData.dataRef.value;
        this.getRealData(param329);
      },
      changeDeviceModel: function (param333, param334) {
        this.dataSource = [];
        this.selectDataModelUUid = param333[0];
        this.getDeviceDataModel(param333[0]);
      },
      handleCancel: function () {
        this.dataModelDialog = false;
      },
      showDataModal: function () {
        this.selectedRowsIndex = -1;
        this.dataModelDialog = true;
        this.visible = true;
      },
      onSelectData: function () {
        -1 != this.selectedRowsIndex ? (this.IsDevice ? (this.selectionDataInfo.DeviceName = this.deviceName, this.selectionDataInfo.IsDevice = true, this.selectionDataInfo.DeviceSN = this.DeviceSN) : (this.selectionDataInfo.DeviceType = this.DeviceType, this.selectionDataInfo.IsDevice = false, this.selectionDataInfo.DeviceSN = ""), this.fromType != 1 ? (this.selectionDataInfo.DeviceType = -1, this.selectionDataInfo.selectDataModelUUid = "") : (this.selectionDataInfo.selectDataModelUUid = this.selectDataModelUUid, this.selectionDataInfo.DeviceType = this.DeviceType), this.selectionDataInfo.name = this.$t(this.selectionDataInfo.name), this.$emit("onSelectDataModel", this.selectionDataInfo), this.dataModelDialog = false) : this.$message.error(this.$t("component.deviceDataModel.SelectError"), 3);
      }
    }
  },
  local197 = module_196.a(record195, function () {
    var vm337 = this,
      local338 = vm337._self._c;
    return local338("div", {
      ref: "dataModel"
    }, [local338("a-modal", {
      directives: [{
        name: "drag-modal",
        rawName: "v-drag-modal"
      }],
      attrs: {
        visible: vm337.dataModelDialog,
        zIndex: vm337.modalZIndex || void 0,
        width: "800px",
        bodyStyle: {
          "min-height": "500px"
        },
        footer: null,
        title: vm337.$t("component.deviceDataModel.title")
      },
      on: {
        cancel: function (param341) {
          vm337.dataModelDialog = false;
        }
      }
    }, [local338("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [local338("a-card", {
      attrs: {
        size: "small",
        title: vm337.$t("component.deviceDataModel.DataFrom")
      }
    }, [local338("a-form", {
      attrs: {
        layout: "inline",
        "label-col": {
          span: 8
        },
        "wrapper-col": {
          span: 16
        }
      }
    }, [local338("a-form-item", {
      attrs: {
        label: vm337.$t("component.deviceDataModel.DataFrom")
      }
    }, [local338("a-select", {
      staticStyle: {
        width: "200px"
      },
      attrs: {
        dropdownStyle: {
          "z-index": 9999999
        }
      },
      on: {
        change: vm337.changeDataFromType
      }
    }, vm337._l(vm337.FromList, function (param343, param344) {
      return local338("a-select-option", {
        key: param344,
        attrs: {
          value: param343.value
        }
      }, [vm337._v(" " + vm337._s(vm337.$t(param343.title)) + " ")]);
    }), 1)], 1), vm337.fromType == 2 ? local338("a-form-item", {
      attrs: {
        label: vm337.$t("displayConfig.Properties.ComponentBandDevice")
      }
    }, [local338("a-tree-select", {
      staticStyle: {
        width: "200px"
      },
      attrs: {
        "show-search": "",
        "tree-node-filter-prop": "title",
        "dropdown-style": {
          "z-index": 9999999,
          maxHeight: "400px",
          overflow: "auto"
        },
        "tree-data": vm337.deviceTreeData,
        "replace-fields": {
          value: "key",
          title: "text"
        },
        placeholder: "Please select",
        "tree-default-expand-all": ""
      },
      on: {
        select: vm337.SelectDevice
      }
    })], 1) : vm337._e(), vm337.fromType == 1 ? local338("a-form-item", {
      attrs: {
        label: vm337.$t("component.deviceDataModel.selectDeviceType")
      }
    }, [local338("a-select", {
      staticStyle: {
        width: "230px"
      },
      attrs: {
        dropdownStyle: {
          "z-index": 9999999
        }
      },
      on: {
        change: vm337.changeDeviceType
      }
    }, vm337._l(vm337.supportDeviceList, function (param347, param348) {
      return local338("a-select-option", {
        key: param348,
        attrs: {
          value: param347.type
        }
      }, [vm337._v(" " + vm337._s(vm337.$t(param347.name)) + " ")]);
    }), 1)], 1) : vm337._e()], 1)], 1)], 1), local338("a-spin", {
      staticStyle: {
        "min-height": "300px"
      },
      attrs: {
        spinning: vm337.messageShowLoad
      }
    }, [local338("div", {
      staticStyle: {
        margin: "6px",
        "z-index": "9001"
      }
    }, [local338("a-layout", [vm337.fromType == 1 && vm337.DeviceType != 6 && vm337.DeviceType != 7 ? local338("a-layout-sider", {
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
        }
      }
    }, [local338("a-card", {
      staticStyle: {
        "max-height": "400px"
      },
      attrs: {
        size: "small",
        hoverable: true,
        title: vm337.$t("component.deviceDataModel.DataModelList")
      }
    }, [local338("a-directory-tree", {
      staticStyle: {
        "max-height": "340px",
        "overflow-y": "auto"
      },
      attrs: {
        treeData: vm337.modelList,
        "replace-fields": {
          key: "uuid",
          title: "text"
        }
      },
      on: {
        select: vm337.changeDeviceModel
      }
    })], 1)], 1) : vm337._e(), local338("a-layout-content", {
      staticStyle: {
        background: "#fff"
      },
      attrs: {
        bodyStyle: {
          padding: "2px",
          "min-height": "300px"
        },
        panelStyle: {
          width: vm337.fromType == 1 && vm337.DeviceType != 6 && vm337.DeviceType != 7 ? "500px" : "700px",
          height: "100%",
          minWidth: "100px"
        }
      }
    }, [local338("a-table", {
      attrs: {
        "row-key": "uuid",
        customRow: vm337.rowClick,
        columns: vm337.columns,
        size: "small",
        rowClassName: vm337.setRowClassName,
        "data-source": vm337.dataSource,
        pagination: vm337.pagination,
        scroll: {
          y: 340,
          x: 0
        }
      },
      scopedSlots: vm337._u([{
        key: "name",
        fn: function (param351) {
          return [vm337._v(" " + vm337._s(vm337.$t(param351)) + " ")];
        }
      }, {
        key: "filterDropdown",
        fn: function (param353) {
          var local354 = param353.setSelectedKeys,
            local355 = param353.selectedKeys,
            local356 = param353.confirm,
            local357 = param353.clearFilters,
            local358 = param353.column;
          return local338("div", {
            staticStyle: {
              padding: "8px"
            }
          }, [local338("a-input", {
            directives: [{
              name: "ant-ref",
              rawName: "v-ant-ref",
              value: function (param365) {
                return vm337.searchInput = param365;
              },
              expression: "c => (searchInput = c)"
            }],
            staticStyle: {
              width: "188px",
              "margin-bottom": "8px",
              display: "block"
            },
            attrs: {
              placeholder: "Search ".concat(local358.dataIndex),
              value: local355[0]
            },
            on: {
              change: function (param367) {
                return local354(param367.target.value ? [param367.target.value] : []);
              },
              pressEnter: function () {
                return vm337.handleSearch(local355, local356, local358.dataIndex);
              }
            }
          }), local338("a-button", {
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
                return vm337.handleSearch(local355, local356, local358.dataIndex);
              }
            }
          }, [vm337._v(" " + vm337._s(vm337.$t("readData.Search")) + " ")]), local338("a-button", {
            staticStyle: {
              width: "90px"
            },
            attrs: {
              size: "small"
            },
            on: {
              click: function () {
                return vm337.handleReset(local357);
              }
            }
          }, [vm337._v(" " + vm337._s(vm337.$t("readData.Reset")) + " ")])], 1);
        }
      }, {
        key: "filterIcon",
        fn: function (param369) {
          return local338("a-icon", {
            style: {
              color: param369 ? "#108ee9" : void 0
            },
            attrs: {
              type: "search"
            }
          });
        }
      }, {
        key: "customRender",
        fn: function (param371, param372, param373, param374) {
          return [vm337.searchText && vm337.searchedColumn === param374.dataIndex ? local338("span", [vm337._l(param371.toString().split(new RegExp("(?<=".concat(vm337.searchText, ")|(?=").concat(vm337.searchText, ")"), "i")), function (param379, param380) {
            return [param379.toLowerCase() === vm337.searchText.toLowerCase() ? local338("mark", {
              key: param380,
              staticClass: "highlight"
            }, [vm337._v(vm337._s(vm337.$t(param379)))]) : [vm337._v(vm337._s(vm337.$t(param379)))]];
          })], 2) : [vm337._v(" " + vm337._s(vm337.$t(param371)) + " ")]];
        }
      }])
    }, [vm337._l(vm337.columns, function (param383, param384) {
      return local338("template", {
        slot: param383.slotName
      }, [local338("span", {
        key: param384
      }, [vm337._v(vm337._s(vm337.$t(param383.slotName)))])]);
    })], 2)], 1)], 1)], 1)]), local338("a-divider"), local338("div", {
      staticClass: "dialog-button"
    }, [local338("a-button", {
      key: "submit",
      attrs: {
        type: "primary"
      },
      on: {
        click: vm337.onSelectData
      }
    }, [vm337._v(" " + vm337._s(vm337.$t("component.deviceDataModel.submit")) + " ")]), local338("a-button", {
      key: "back",
      staticStyle: {
        "margin-left": "10px"
      },
      on: {
        click: vm337.handleCancel
      }
    }, [vm337._v(" " + vm337._s(vm337.$t("component.deviceDataModel.cancel")) + " ")])], 1)], 1)], 1);
  }, [], false, null, "49f16246", null);
export default local197.exports;
