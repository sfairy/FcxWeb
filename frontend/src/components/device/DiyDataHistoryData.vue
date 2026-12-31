<template>
<a-card>
  <a-row>
    <a-col :span="8">
      <a-button style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" icon="save" type="primary" @click="SaveReportTemplete">
        {{ $t('diyReportTemplete.Save') }}</a-button>
        <a-button style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" icon="reload" type="default" @click="LoadReportTemplete">
          {{ $t('diyReportTemplete.Reload') }}</a-button>
          <a-button style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px" icon="backward" type="default" @click="back">
            {{ $t('dataModel.modbusModel.Back') }}</a-button>
          </a-col>
          <a-col :span="12">
            <div style="margin-left: 10px; margin-top: 10px; margin-bottom: 10px; margin-right: 10px">
              <a-alert :message="$t('diyReportTemplete.TempleteTips')" type="info" show-icon="">
              </a-alert>
            </div>
          </a-col>
        </a-row>
        <div class="hello">
          <div style="margin: 0px; padding: 0px; height: 600px; top: 5px; z-index: -1" id="luckysheetContent">
          </div>
          <div style="position: absolute; z-index: 1000000; left: 0px; top: 0px; bottom: 0px; right: 0px; background: rgba(255, 255, 255, 0.8); text-align: center; font-size: 40px; align-items: center; justify-content: center; display: flex" v-show="isMaskShow">
            Downloading</div>
            <device-history-data-model ref="deviceHistoryDataModel" @onSelectDataModel="onSelectData">
            </device-history-data-model>
          </div>
        </a-card>
</template>

<script>import { interopDefault } from "@/utils/runtime.js";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as excelToLucky from "@/utils/modules/excelToLucky.js";
import * as snmpApi from "@/api/services/snmpApi.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as externalAssetLoader from "@/utils/modules/externalAssetLoader.js";
import * as excelWorkbookExporter from "@/utils/modules/excelWorkbookExporter.js";
import * as reportTemplateApi from "@/api/services/reportTemplateApi.js";
import i18nModule from "@/locales";
const computedValue = interopDefault(excelToLucky);
var componentOptions2 = {
    name: "deviceHistoryDataModel",
    i18n: i18nModule,
    data: function () {
      var componentInstance = this;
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
          onFilter: function (toLowerCaseValue, record) {
            return record.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
          },
          onFilterDropdownVisibleChange: function (itemValue) {
            itemValue && setTimeout(function () {
              componentInstance.searchInput.focus();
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
      setRowClassName: function (currentValue, fieldValue) {
        return this.selectedRowsIndex == fieldValue ? "clickRowStyle" : "";
      },
      rowClick: function (entryValue, dataValue) {
        var componentInstance2 = this;
        return {
          on: {
            click: function () {
              componentInstance2.selectionDataInfo = entryValue;
              componentInstance2.selectedRowsIndex = dataValue;
            },
            dblclick: function () {
              componentInstance2.selectionDataInfo = entryValue;
              componentInstance2.selectedRowsIndex = dataValue;
            }
          }
        };
      },
      handleSearch: function (optionValue, inputValue, resultValue) {
        inputValue();
        this.searchText = optionValue[0];
        this.searchedColumn = resultValue;
      },
      handleReset: function (selectedValue) {
        selectedValue();
        this.searchText = "";
      },
      getRealData: function (cellValue) {
        var componentInstance3 = this,
          uuidRecord = {
            uuid: cellValue
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        monitorApi.k(uuidRecord).then(function (response) {
          if (componentInstance3.getReadDataResponse = true, componentInstance3.messageShowLoad = false, response.data.code == 0) for (var numericValue = 0; numericValue < response.data.realData.length; numericValue++) {
            var resultRecord = {};
            resultRecord.id = numericValue.toString();
            resultRecord.name = response.data.realData[numericValue].name;
            resultRecord.uuid = response.data.realData[numericValue].mduid;
            resultRecord.unit = response.data.realData[numericValue].unit;
            componentInstance3.dataSource.push(resultRecord);
            resultRecord = {};
          }
        });
      },
      GetSystemData: function (rowValue) {
        var componentInstance4 = this,
          uuidRecord2 = {
            uuid: rowValue
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        systemApi.getSystemDataModel(uuidRecord2).then(function (response2) {
          if (componentInstance4.getReadDataResponse = true, componentInstance4.messageShowLoad = false, response2.data.code == 0) for (var numericValue2 = 0; numericValue2 < response2.data.list.length; numericValue2++) {
            var resultRecord2 = {};
            resultRecord2.id = numericValue2.toString();
            resultRecord2.name = response2.data.list[numericValue2].name;
            resultRecord2.uuid = response2.data.list[numericValue2].uuid;
            resultRecord2.unit = response2.data.list[numericValue2].unit;
            componentInstance4.dataSource.push(resultRecord2);
            resultRecord2 = {};
          }
        });
      },
      GetDataModelData: function (payloadValue) {
        var componentInstance5 = this,
          entityRecord = {
            type: payloadValue
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        systemApi.getDataModelData(entityRecord).then(function (response3) {
          if (componentInstance5.getReadDataResponse = true, componentInstance5.messageShowLoad = false, response3.data.code == 0) for (var numericValue3 = 0; numericValue3 < response3.data.list.length; numericValue3++) {
            var resultRecord3 = {};
            resultRecord3.id = numericValue3.toString();
            resultRecord3.name = response3.data.list[numericValue3].name;
            resultRecord3.uuid = response3.data.list[numericValue3].uuid;
            resultRecord3.unit = response3.data.list[numericValue3].unit;
            componentInstance5.dataSource.push(resultRecord3);
            resultRecord3 = {};
          }
        });
      },
      getMonitorTree: function () {
        var componentInstance6 = this;
        this.deviceTreeData = [];
        monitorApi.monitorTree().then(function (response4) {
          response4.data.code == 0 && (componentInstance6.deviceTreeData = null == response4.data.list ? [] : response4.data.list);
        });
      },
      getDeviceDataModel: function (valueA) {
        var muidRecord = {
          muid: valueA,
          type: this.DeviceType
        };
        this.dataSource = [];
        var componentInstance7 = this;
        this.messageShowLoad = true;
        snmpApi.snmpmodelgetmibs2(muidRecord).then(function (response5) {
          if (componentInstance7.messageShowLoad = false, null != response5.data.mibs && response5.data.mibs.length > 0) {
            for (var resultRecord4 = {}, numericValue4 = 0; numericValue4 < response5.data.mibs.length; numericValue4++) {
              resultRecord4.id = numericValue4.toString();
              resultRecord4.name = response5.data.mibs[numericValue4].name;
              resultRecord4.uuid = response5.data.mibs[numericValue4].uuid;
              resultRecord4.unit = response5.data.mibs[numericValue4].unit;
              componentInstance7.dataSource.push(resultRecord4);
              resultRecord4 = {};
            }
          }
        });
      },
      getDeviceHistoryDataModel: function (valueB) {
        var muidRecord2 = {
          muid: valueB,
          type: this.DeviceType
        };
        this.dataSource = [];
        var componentInstance8 = this;
        this.messageShowLoad = true;
        snmpApi.snmpmodelgethistorymibs(muidRecord2).then(function (response6) {
          if (componentInstance8.messageShowLoad = false, null != response6.data.mibs && response6.data.mibs.length > 0) {
            for (var resultRecord5 = {}, numericValue5 = 0; numericValue5 < response6.data.mibs.length; numericValue5++) {
              resultRecord5.id = numericValue5.toString();
              resultRecord5.name = response6.data.mibs[numericValue5].name;
              resultRecord5.uuid = response6.data.mibs[numericValue5].uuid;
              resultRecord5.unit = response6.data.mibs[numericValue5].unit;
              componentInstance8.dataSource.push(resultRecord5);
              resultRecord5 = {};
            }
          }
        });
      },
      changeDataFromType: function (valueC) {
        this.dataSource = [];
        this.fromType = valueC;
        valueC == 2 ? (this.IsDevice = true, this.getMonitorTree()) : valueC == 1 ? this.IsDevice = false : valueC == 3 && this.GetSystemData();
      },
      changeDeviceType: function (valueD) {
        this.dataSource = [];
        this.IsDevice = false;
        this.DeviceSN = "";
        this.DeviceType = valueD;
        valueD != 6 && valueD != 7 ? this.getModelList() : this.GetDataModelData(valueD);
      },
      getModelList: function () {
        var componentInstance9 = this;
        this.modelList = [];
        var entityRecord2 = {
          type: this.DeviceType
        };
        snmpApi.snmpmodellist(entityRecord2).then(function (response7) {
          var resultRecord6 = {};
          if (null != response7.data.list) {
            for (var numericValue6 = 0; numericValue6 < response7.data.list.length; numericValue6++) {
              resultRecord6.id = numericValue6;
              resultRecord6.uuid = response7.data.list[numericValue6].uuid;
              resultRecord6.text = response7.data.list[numericValue6].name;
              componentInstance9.modelList.push(resultRecord6);
              resultRecord6 = {};
            }
          }
        });
      },
      getSupportDevice: function () {
        var componentInstance10 = this;
        monitorApi.supportDevice().then(function (response8) {
          componentInstance10.supportDeviceList = null == response8.data.list ? [] : response8.data.list;
          componentInstance10.supportDeviceList.push({
            name: "component.deviceDataModel.SystemVar",
            type: 6
          });
          componentInstance10.supportDeviceList.push({
            name: "device.CustomDevice",
            type: 7
          });
        });
      },
      selectData: function (valueE) {},
      SelectDevice: function (valueF, $optionsValue, valueG) {
        this.deviceName = $optionsValue.$options.propsData.title;
        this.IsDevice = true;
        this.dataSource = [];
        this.DeviceSN = valueF;
        this.getRealData(valueF);
      },
      changeDeviceModel: function (valueH) {
        this.dataSource = [];
        this.selectDataModelUUid = valueH[0];
        this.getDeviceDataModel(valueH[0]);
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
  normalizeComponentValue = componentNormalizer.normalizeComponent(componentOptions2, function () {
    var componentInstance11 = this,
      cValue = componentInstance11._self._c;
    return cValue("div", {
      ref: "dataModel"
    }, [cValue("a-modal", {
      attrs: {
        visible: componentInstance11.dataModelDialog,
        title: componentInstance11.$t("component.deviceDataModel.title"),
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
        cancel: function (valueJ) {
          componentInstance11.dataModelDialog = false;
        }
      }
    }, [cValue("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [cValue("a-card", {
      attrs: {
        size: "small",
        title: componentInstance11.$t("component.deviceDataModel.DataFrom"),
        region: "north"
      }
    }, [cValue("a-form", {
      attrs: {
        layout: "inline",
        "label-col": {
          span: 5
        },
        "wrapper-col": {
          span: 19
        }
      }
    }, [cValue("a-form-item", {
      attrs: {
        label: componentInstance11.$t("component.deviceDataModel.selectDeviceType")
      }
    }, [cValue("a-select", {
      staticStyle: {
        width: "400px"
      },
      attrs: {
        dropdownStyle: {
          "z-index": 9999999
        }
      },
      on: {
        change: componentInstance11.changeDeviceType
      }
    }, componentInstance11._l(componentInstance11.supportDeviceList, function (recordData, itemIndex) {
      return cValue("a-select-option", {
        key: itemIndex,
        attrs: {
          value: recordData.type
        }
      }, [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t(recordData.name)) + " ")]);
    }), 1)], 1)], 1)], 1)], 1), cValue("a-spin", {
      staticStyle: {
        "min-height": "300px"
      },
      attrs: {
        spinning: componentInstance11.messageShowLoad
      }
    }, [cValue("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [cValue("a-layout", [componentInstance11.fromType == 1 && componentInstance11.DeviceType != 6 && componentInstance11.DeviceType != 7 ? cValue("a-layout-sider", {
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
        title: componentInstance11.$t("component.deviceDataModel.DataModelList"),
        region: "west",
        split: false
      }
    }, [cValue("a-card", {
      staticStyle: {
        "min-height": "340px"
      },
      attrs: {
        size: "small",
        hoverable: true,
        title: componentInstance11.$t("component.deviceDataModel.DataModelList")
      }
    }, [cValue("a-directory-tree", {
      attrs: {
        "tree-data": componentInstance11.modelList,
        "replace-fields": {
          key: "uuid",
          title: "text"
        }
      },
      on: {
        select: componentInstance11.changeDeviceModel
      }
    })], 1)], 1) : componentInstance11._e(), cValue("a-layout-content", {
      staticStyle: {
        background: "#fff"
      },
      attrs: {
        title: componentInstance11.$t("component.deviceDataModel.DataList"),
        split: false,
        bodyStyle: {
          padding: "2px",
          "min-height": "300px"
        },
        panelStyle: {
          width: componentInstance11.fromType == 1 && componentInstance11.DeviceType != 6 && componentInstance11.DeviceType != 7 ? "500px" : "700px",
          height: "100%",
          minWidth: "100px"
        }
      }
    }, [cValue("a-table", {
      attrs: {
        "row-key": "uuid",
        customRow: componentInstance11.rowClick,
        columns: componentInstance11.columns,
        size: "small",
        rowClassName: componentInstance11.setRowClassName,
        "data-source": componentInstance11.dataSource,
        pagination: componentInstance11.pagination,
        scroll: {
          y: 340
        }
      },
      scopedSlots: componentInstance11._u([{
        key: "name",
        fn: function (valueK) {
          return [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t(valueK)) + " ")];
        }
      }, {
        key: "filterDropdown",
        fn: function (setSelectedKeysValue) {
          var setSelectedKeysValue2 = setSelectedKeysValue.setSelectedKeys,
            selectedKeysValue = setSelectedKeysValue.selectedKeys,
            confirmValue = setSelectedKeysValue.confirm,
            clearFiltersValue = setSelectedKeysValue.clearFilters,
            columnValue = setSelectedKeysValue.column;
          return cValue("div", {
            staticStyle: {
              padding: "8px"
            }
          }, [cValue("a-input", {
            directives: [{
              name: "ant-ref",
              rawName: "v-ant-ref",
              value: function (valueL) {
                return componentInstance11.searchInput = valueL;
              },
              expression: "c => (searchInput = c)"
            }],
            staticStyle: {
              width: "188px",
              "margin-bottom": "8px",
              display: "block"
            },
            attrs: {
              placeholder: "Search ".concat(columnValue.dataIndex),
              value: selectedKeysValue[0]
            },
            on: {
              change: function (event) {
                return setSelectedKeysValue2(event.target.value ? [event.target.value] : []);
              },
              pressEnter: function () {
                return componentInstance11.handleSearch(selectedKeysValue, confirmValue, columnValue.dataIndex);
              }
            }
          }), cValue("a-button", {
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
                return componentInstance11.handleSearch(selectedKeysValue, confirmValue, columnValue.dataIndex);
              }
            }
          }, [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t("readData.Search")) + " ")]), cValue("a-button", {
            staticStyle: {
              width: "90px"
            },
            attrs: {
              size: "small"
            },
            on: {
              click: function () {
                return componentInstance11.handleReset(clearFiltersValue);
              }
            }
          }, [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t("readData.Reset")) + " ")])], 1);
        }
      }, {
        key: "filterIcon",
        fn: function (valueM) {
          return cValue("a-icon", {
            style: {
              color: valueM ? "#108ee9" : void 0
            },
            attrs: {
              type: "search"
            }
          });
        }
      }, {
        key: "customRender",
        fn: function (valueN, valueP, valueQ, dataIndexValue) {
          return [componentInstance11.searchText && componentInstance11.searchedColumn === dataIndexValue.dataIndex ? cValue("span", [componentInstance11._l(valueN.toString().split(new RegExp("(?<=".concat(componentInstance11.searchText, ")|(?=").concat(componentInstance11.searchText, ")"), "i")), function (toLowerCaseValue2, itemIndex2) {
            return [toLowerCaseValue2.toLowerCase() === componentInstance11.searchText.toLowerCase() ? cValue("mark", {
              key: itemIndex2,
              staticClass: "highlight"
            }, [componentInstance11._v(componentInstance11._s(componentInstance11.$t(toLowerCaseValue2)))]) : [componentInstance11._v(componentInstance11._s(componentInstance11.$t(toLowerCaseValue2)))]];
          })], 2) : [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t(valueN)) + " ")]];
        }
      }])
    }, [componentInstance11._l(componentInstance11.columns, function (slotNameValue, itemIndex3) {
      return cValue("template", {
        slot: slotNameValue.slotName
      }, [cValue("span", {
        key: itemIndex3
      }, [componentInstance11._v(componentInstance11._s(componentInstance11.$t(slotNameValue.slotName)))])]);
    })], 2)], 1)], 1)], 1)]), cValue("a-divider"), cValue("div", {
      staticClass: "dialog-button"
    }, [cValue("a-button", {
      key: "submit",
      attrs: {
        type: "primary"
      },
      on: {
        click: componentInstance11.onSelectData
      }
    }, [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t("component.deviceDataModel.submit")) + " ")]), cValue("a-button", {
      key: "back",
      staticStyle: {
        "margin-left": "10px"
      },
      on: {
        click: componentInstance11.handleCancel
      }
    }, [componentInstance11._v(" " + componentInstance11._s(componentInstance11.$t("component.deviceDataModel.cancel")) + " ")])], 1)], 1)], 1);
  }, [], false, null, "1ffe7e3e", null),
  componentOptions3 = normalizeComponentValue.exports;
export default {
  name: "diyDataHistory",
  components: {
    DeviceHistoryDataModel: componentOptions3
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
      var componentInstance12 = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, localValue2;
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
              if (!componentInstance12._isDestroyed && !componentInstance12._isBeingDestroyed) {
                prevValue.next = 10;
                break;
              }
              return prevValue.abrupt("return");
            case 10:
              localValue = (componentInstance12._sheetLoadRequestId || 0) + 1;
              componentInstance12._sheetLoadRequestId = localValue;
              localValue2 = componentInstance12;
              componentInstance12.sheetOptions = {
                container: "luckysheetContent",
                title: "luckysheetContent",
                lang: "zh" === componentInstance12.$i18n.locale || "CN" === componentInstance12.$i18n.locale ? "zh" : "en",
                gridKey: localValue2.$route.params.uuid,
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
                    title: componentInstance12.$t("diyReport.SelectData"),
                    onClick: function (valueR, valueS, valueT) {
                      localValue2.InsertData(valueR, valueS, valueT);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDataMax"),
                    onClick: function (valueU, valueV, valueW) {
                      localValue2.InsertVar(valueU, valueV, valueW, 4);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDataMin"),
                    onClick: function (valueX, valueY, valueZ) {
                      localValue2.InsertVar(valueX, valueY, valueZ, 5);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDataDifference"),
                    onClick: function (valueAA, valueAB, valueAC) {
                      localValue2.InsertVar(valueAA, valueAB, valueAC, 6);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDataSum"),
                    onClick: function (valueAD, valueAE, valueAF) {
                      localValue2.InsertVar(valueAD, valueAE, valueAF, 7);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDataCount"),
                    onClick: function (valueAG, valueAH, valueAJ) {
                      localValue2.InsertVar(valueAG, valueAH, valueAJ, 8);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDataAverage"),
                    onClick: function (valueAK, valueAL, valueAM) {
                      localValue2.InsertVar(valueAK, valueAL, valueAM, 9);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDate"),
                    onClick: function (valueAN, valueAP, valueAQ) {
                      localValue2.InsertVar(valueAN, valueAP, valueAQ, 1);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectDevice"),
                    onClick: function (valueAR, valueAS, valueAT) {
                      localValue2.InsertVar(valueAR, valueAS, valueAT, 2);
                    }
                  }, {
                    title: componentInstance12.$t("diyReport.SelectRange"),
                    onClick: function (valueAU, valueAV, valueAW) {
                      localValue2.InsertVar(valueAU, valueAV, valueAW, 3);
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
              "CN" == componentInstance12.$i18n.locale ? (componentInstance12.sheetOptions.lang = "zh", componentInstance12.json_fields = componentInstance12.json_fields_cn) : (componentInstance12.sheetOptions.lang = "en", componentInstance12.json_fields = componentInstance12.json_fields_en);
              componentInstance12.exportName = componentInstance12.$t("reporting.DataHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xlsx";
              componentInstance12.$nextTick(function () {
                if (componentInstance12._reportActive && componentInstance12._sheetLoadRequestId === localValue) {
                  var dateValue = new Date(),
                    combinedText = "/static/reportTemplete/" + componentInstance12.$route.params.uuid + ".xlsx?" + dateValue.getMilliseconds(),
                    uuidValue = componentInstance12.$route.params.uuid,
                    localValue3 = componentInstance12;
                  computedValue.a.transformExcelToLuckyByUrl(combinedText, uuidValue, function (sheetsValue, itemIndex4) {
                    !localValue3._reportActive || localValue3._sheetLoadRequestId !== localValue || localValue3._isBeingDestroyed || localValue3._isDestroyed || null != sheetsValue.sheets && sheetsValue.sheets.length != 0 && (localValue3.sheetOptions.data = {}, localValue3.sheetOptions.data = sheetsValue.sheets, localValue3.sheetOptions.title = sheetsValue.info.name, localValue3.sheetOptions.userInfo = sheetsValue.info.name.creator, luckysheet.create(localValue3.sheetOptions));
                  });
                }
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
    onSelectData: function (recordItem) {
      luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DataModel." + recordItem.name + "}}");
    },
    InsertVar: function (valueAX, valueAY, rowIndexValue, valueAZ) {
      this.selectRow = rowIndexValue.rowIndex;
      this.selectCol = rowIndexValue.columnIndex;
      var getCellValueValue = luckysheet.getCellValue(this.selectRow, this.selectCol);
      if ("" != getCellValueValue && null != getCellValueValue) getCellValueValue = getCellValueValue.slice(0, getCellValueValue.length - 2);else {
        if (valueAZ != 1 && valueAZ != 2 && valueAZ != 3) return;
      }
      valueAZ == 1 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DataModel.HistoryRecordDateTime}}") : valueAZ == 2 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DeviceName}}") : valueAZ == 3 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{TimeRange}}") : valueAZ == 4 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段最大值}}") : valueAZ == 5 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段最小值}}") : valueAZ == 6 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段差值}}") : valueAZ == 7 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段和}}") : valueAZ == 8 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段数量}}") : valueAZ == 9 && luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段平均值}}");
    },
    InsertData: function (valueBA, valueBB, rowIndexValue2) {
      this.$refs.deviceHistoryDataModel.showDataModal();
      this.selectRow = rowIndexValue2.rowIndex;
      this.selectCol = rowIndexValue2.columnIndex;
    },
    startDownload: function () {
      this.isLoadExecl = true;
      this.loadExecl = this.$message.loading(this.$t("reporting.DataHistory.LoadingExecl"), 0);
    },
    finishDownload: function () {
      this.$message.destroy(this.loadExecl);
      this.isLoadExecl = false;
    },
    filterOption: function (toLowerCaseValue3, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValue3.toLowerCase()) >= 0;
    },
    SelectTreeDevice: function (valueBC, valueBD, valueBE) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var componentInstance13 = this;
      this.AlarmDataTree = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (response9) {
        response9.data.code == 0 && (componentInstance13.AlarmDataTree = response9.data.list);
      });
    },
    onDateChange: function (valueBF, valueBG) {
      this.SelectDateRange = valueBG;
    },
    LoadReportTemplete: function () {
      var combinedText2 = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = combinedText2;
      var dateValue2 = new Date(),
        combinedText3 = "/static/reportTemplete/" + this.$route.params.uuid + ".xlsx?" + dateValue2.getMilliseconds(),
        componentInstance14 = this;
      luckysheet.destroy();
      computedValue.a.transformExcelToLuckyByUrl(combinedText3, "1111", function (sheetsValue2, itemIndex5) {
        !componentInstance14._reportActive || componentInstance14._sheetLoadRequestId !== combinedText2 || componentInstance14._isBeingDestroyed || componentInstance14._isDestroyed || null != sheetsValue2.sheets && sheetsValue2.sheets.length != 0 && (componentInstance14.sheetOptions.data = sheetsValue2.sheets, componentInstance14.sheetOptions.title = sheetsValue2.info.name, componentInstance14.sheetOptions.userInfo = sheetsValue2.info.name.creator, luckysheet.create(componentInstance14.sheetOptions));
      });
    },
    back: function () {
      this.$router.push("/Reporting/DiyReportTemplete");
    },
    SaveReportTemplete: function () {
      var componentInstance15 = this;
      excelWorkbookExporter.exportWorkbookToBuffer(luckysheet.getluckysheetfile(), function (valueBH) {
        componentInstance15.dataSource = [];
        var uuidRecord3 = {
          Uuid: componentInstance15.$route.params.uuid,
          sheetData: valueBH
        };
        componentInstance15.messageShowLoad = true;
        reportTemplateApi.saveReportTemplete(uuidRecord3).then(function (response10) {
          response10.data.code == 0 && componentInstance15.$message.success(componentInstance15.$t("diyReportTemplete.SaveSuccess"), 3);
          componentInstance15.messageShowLoad = false;
        }).catch(function () {
          componentInstance15.messageShowLoad = false;
          componentInstance15.$message.destroy();
          componentInstance15.$message.error(componentInstance15.$t("loginPage.serverError"), 3);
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
    formatDate: function (valueBJ) {
      return dateFormat.formatDateTimeValue(valueBJ, "yyyy-MM-dd hh:mm:ss");
    }
  }
};</script>
<style>
.week-mode[data-v-1ffe7e3e]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-1ffe7e3e]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-1ffe7e3e]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-1ffe7e3e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-1ffe7e3e]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1ffe7e3e],.ant-select-dropdown-menu[data-v-1ffe7e3e],.ant-select-tree[data-v-1ffe7e3e]{-ms-overflow-style:none}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar-track,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar-button,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-1ffe7e3e]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-1ffe7e3e]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-1ffe7e3e]{pointer-events:none}#nprogress .bar[data-v-1ffe7e3e]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-1ffe7e3e]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-1ffe7e3e]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-1ffe7e3e]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-1ffe7e3e .4s linear infinite;animation:nprogress-spinner-1ffe7e3e .4s linear infinite}.nprogress-custom-parent[data-v-1ffe7e3e]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-1ffe7e3e],.nprogress-custom-parent #nprogress .spinner[data-v-1ffe7e3e]{position:absolute}@-webkit-keyframes nprogress-spinner-1ffe7e3e{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-1ffe7e3e{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-1ffe7e3e] .clickRowStyle{background-color:#00ccff}[data-v-1ffe7e3e] .dialog-button{text-align:right}[data-v-1ffe7e3e] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-1ffe7e3e] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-1ffe7e3e] .ant-table-tbody>tr.ant-table-row:hover>td{background:none!important}[data-v-1ffe7e3e] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}[data-v-1ffe7e3e] .ant-modal-body{padding:5px}[data-v-1ffe7e3e] .ant-divider-horizontal{margin:5px 0}[data-v-1ffe7e3e] .ant-select-dropdown{z-index:900000}#DataGrid .datagrid-field-td[data-v-1ffe7e3e]{display:none}#DataGrid .datagrid-header[data-v-1ffe7e3e]{border-style:unset}.week-mode[data-v-a10caa96]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-a10caa96]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-a10caa96]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-a10caa96]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-a10caa96]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-a10caa96],.ant-select-dropdown-menu[data-v-a10caa96],.ant-select-tree[data-v-a10caa96]{-ms-overflow-style:none}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar-track,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar-button,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-a10caa96]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-a10caa96]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-a10caa96]{pointer-events:none}#nprogress .bar[data-v-a10caa96]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-a10caa96]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-a10caa96]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-a10caa96]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-a10caa96 .4s linear infinite;animation:nprogress-spinner-a10caa96 .4s linear infinite}.nprogress-custom-parent[data-v-a10caa96]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-a10caa96],.nprogress-custom-parent #nprogress .spinner[data-v-a10caa96]{position:absolute}@-webkit-keyframes nprogress-spinner-a10caa96{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-a10caa96{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-a10caa96] .ant-card-body{padding:0;zoom:1}.plus-icon-enter-active[data-v-a10caa96]{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-enter[data-v-a10caa96]{opacity:0}.plus-icon-leave-active[data-v-a10caa96]{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to[data-v-a10caa96]{opacity:0}.plus-icon-enter-to[data-v-a10caa96]{opacity:1}.code-box-actions[data-v-a10caa96]{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta .demo-description>h4[data-v-a10caa96],.code-box-meta>h4[data-v-a10caa96]{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}.code-box[data-v-a10caa96]{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}.search[data-v-a10caa96]{margin-bottom:54px}.fold[data-v-a10caa96]{width:calc(100% - 216px);display:inline-block}.operator[data-v-a10caa96]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-a10caa96]{width:100%}}.ant-table-thead>tr>th[data-v-a10caa96]{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td[data-v-a10caa96]{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th[data-v-a10caa96]{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
