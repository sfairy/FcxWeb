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

<script>import { interopDefault } from "@/utils/Runtime";
import * as regeneratorRuntime from "regenerator-runtime/runtime";
import * as asyncToGenerator from "@babel/runtime/helpers/asyncToGenerator";
import * as monitorApi from "@/api/services/MonitorApi";
import * as excelToLucky from "@/utils/modules/ExcelToLucky";
import * as snmpApi from "@/api/services/SnmpApi";
import * as systemApi from "@/api/services/SystemApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as externalAssetLoader from "@/utils/modules/ExternalAssetLoader";
import * as excelWorkbookExporter from "@/utils/modules/ExcelWorkbookExporter";
import * as reportTemplateApi from "@/api/services/ReportTemplateApi";
import i18nModule from "@/locales/Index";
const computedValue = interopDefault(excelToLucky);
var componentOptions = {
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
          onFilter: function (toLowerCaseValue, recordItemSecondary) {
            return recordItemSecondary.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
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
        var componentInstanceSecondary = this;
        return {
          on: {
            click: function () {
              componentInstanceSecondary.selectionDataInfo = entryValue;
              componentInstanceSecondary.selectedRowsIndex = dataValue;
            },
            dblclick: function () {
              componentInstanceSecondary.selectionDataInfo = entryValue;
              componentInstanceSecondary.selectedRowsIndex = dataValue;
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
        var componentInstanceTertiary = this,
          uuidRecord = {
            uuid: cellValue
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        monitorApi.fetchMonitorRealData(uuidRecord).then(function (response) {
          if (componentInstanceTertiary.getReadDataResponse = true, componentInstanceTertiary.messageShowLoad = false, response.data.code == 0) for (var numericValue = 0; numericValue < response.data.realData.length; numericValue++) {
            var resultRecord = {};
            resultRecord.id = numericValue.toString();
            resultRecord.name = response.data.realData[numericValue].name;
            resultRecord.uuid = response.data.realData[numericValue].mduid;
            resultRecord.unit = response.data.realData[numericValue].unit;
            componentInstanceTertiary.dataSource.push(resultRecord);
            resultRecord = {};
          }
        });
      },
      GetSystemData: function (rowValue) {
        var componentInstanceQuaternary = this,
          uuidRecordSecondary = {
            uuid: rowValue
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        systemApi.getSystemDataModel(uuidRecordSecondary).then(function (responseSecondary) {
          if (componentInstanceQuaternary.getReadDataResponse = true, componentInstanceQuaternary.messageShowLoad = false, responseSecondary.data.code == 0) for (var numericValueSecondary = 0; numericValueSecondary < responseSecondary.data.list.length; numericValueSecondary++) {
            var resultRecordSecondary = {};
            resultRecordSecondary.id = numericValueSecondary.toString();
            resultRecordSecondary.name = responseSecondary.data.list[numericValueSecondary].name;
            resultRecordSecondary.uuid = responseSecondary.data.list[numericValueSecondary].uuid;
            resultRecordSecondary.unit = responseSecondary.data.list[numericValueSecondary].unit;
            componentInstanceQuaternary.dataSource.push(resultRecordSecondary);
            resultRecordSecondary = {};
          }
        });
      },
      GetDataModelData: function (payloadValue) {
        var componentInstanceQuinary = this,
          entityRecord = {
            type: payloadValue
          };
        this.dataSource = [];
        this.messageShowLoad = true;
        this.getReadDataResponse = false;
        systemApi.getDataModelData(entityRecord).then(function (responseTertiary) {
          if (componentInstanceQuinary.getReadDataResponse = true, componentInstanceQuinary.messageShowLoad = false, responseTertiary.data.code == 0) for (var numericValueTertiary = 0; numericValueTertiary < responseTertiary.data.list.length; numericValueTertiary++) {
            var resultRecordTertiary = {};
            resultRecordTertiary.id = numericValueTertiary.toString();
            resultRecordTertiary.name = responseTertiary.data.list[numericValueTertiary].name;
            resultRecordTertiary.uuid = responseTertiary.data.list[numericValueTertiary].uuid;
            resultRecordTertiary.unit = responseTertiary.data.list[numericValueTertiary].unit;
            componentInstanceQuinary.dataSource.push(resultRecordTertiary);
            resultRecordTertiary = {};
          }
        });
      },
      getMonitorTree: function () {
        var componentInstanceSenary = this;
        this.deviceTreeData = [];
        monitorApi.monitorTree().then(function (responseQuaternary) {
          responseQuaternary.data.code == 0 && (componentInstanceSenary.deviceTreeData = null == responseQuaternary.data.list ? [] : responseQuaternary.data.list);
        });
      },
      getDeviceDataModel: function (fieldValueSecondary) {
        var muidRecord = {
          muid: fieldValueSecondary,
          type: this.DeviceType
        };
        this.dataSource = [];
        var componentInstanceSeptenary = this;
        this.messageShowLoad = true;
        snmpApi.snmpmodelgetmibsSecondary(muidRecord).then(function (responseQuinary) {
          if (componentInstanceSeptenary.messageShowLoad = false, null != responseQuinary.data.mibs && responseQuinary.data.mibs.length > 0) {
            for (var resultRecordQuaternary = {}, numericValueQuaternary = 0; numericValueQuaternary < responseQuinary.data.mibs.length; numericValueQuaternary++) {
              resultRecordQuaternary.id = numericValueQuaternary.toString();
              resultRecordQuaternary.name = responseQuinary.data.mibs[numericValueQuaternary].name;
              resultRecordQuaternary.uuid = responseQuinary.data.mibs[numericValueQuaternary].uuid;
              resultRecordQuaternary.unit = responseQuinary.data.mibs[numericValueQuaternary].unit;
              componentInstanceSeptenary.dataSource.push(resultRecordQuaternary);
              resultRecordQuaternary = {};
            }
          }
        });
      },
      getDeviceHistoryDataModel: function (fieldValueTertiary) {
        var muidRecordSecondary = {
          muid: fieldValueTertiary,
          type: this.DeviceType
        };
        this.dataSource = [];
        var componentInstanceOctonary = this;
        this.messageShowLoad = true;
        snmpApi.snmpmodelgethistorymibs(muidRecordSecondary).then(function (responseSenary) {
          if (componentInstanceOctonary.messageShowLoad = false, null != responseSenary.data.mibs && responseSenary.data.mibs.length > 0) {
            for (var resultRecordQuinary = {}, numericValueQuinary = 0; numericValueQuinary < responseSenary.data.mibs.length; numericValueQuinary++) {
              resultRecordQuinary.id = numericValueQuinary.toString();
              resultRecordQuinary.name = responseSenary.data.mibs[numericValueQuinary].name;
              resultRecordQuinary.uuid = responseSenary.data.mibs[numericValueQuinary].uuid;
              resultRecordQuinary.unit = responseSenary.data.mibs[numericValueQuinary].unit;
              componentInstanceOctonary.dataSource.push(resultRecordQuinary);
              resultRecordQuinary = {};
            }
          }
        });
      },
      changeDataFromType: function (fieldValueQuaternary) {
        this.dataSource = [];
        this.fromType = fieldValueQuaternary;
        fieldValueQuaternary == 2 ? (this.IsDevice = true, this.getMonitorTree()) : fieldValueQuaternary == 1 ? this.IsDevice = false : fieldValueQuaternary == 3 && this.GetSystemData();
      },
      changeDeviceType: function (fieldValueQuinary) {
        this.dataSource = [];
        this.IsDevice = false;
        this.DeviceSN = "";
        this.DeviceType = fieldValueQuinary;
        fieldValueQuinary != 6 && fieldValueQuinary != 7 ? this.getModelList() : this.GetDataModelData(fieldValueQuinary);
      },
      getModelList: function () {
        var componentInstanceNonary = this;
        this.modelList = [];
        var entityRecordSecondary = {
          type: this.DeviceType
        };
        snmpApi.snmpmodellist(entityRecordSecondary).then(function (responseSeptenary) {
          var resultRecordSenary = {};
          if (null != responseSeptenary.data.list) {
            for (var numericValueSenary = 0; numericValueSenary < responseSeptenary.data.list.length; numericValueSenary++) {
              resultRecordSenary.id = numericValueSenary;
              resultRecordSenary.uuid = responseSeptenary.data.list[numericValueSenary].uuid;
              resultRecordSenary.text = responseSeptenary.data.list[numericValueSenary].name;
              componentInstanceNonary.modelList.push(resultRecordSenary);
              resultRecordSenary = {};
            }
          }
        });
      },
      getSupportDevice: function () {
        var componentInstanceDenary = this;
        monitorApi.supportDevice().then(function (responseOctonary) {
          componentInstanceDenary.supportDeviceList = null == responseOctonary.data.list ? [] : responseOctonary.data.list;
          componentInstanceDenary.supportDeviceList.push({
            name: "component.deviceDataModel.SystemVar",
            type: 6
          });
          componentInstanceDenary.supportDeviceList.push({
            name: "device.CustomDevice",
            type: 7
          });
        });
      },
      selectData: function (fieldValueSenary) {},
      SelectDevice: function (fieldValueSeptenary, $optionsValue, fieldValueOctonary) {
        this.deviceName = $optionsValue.$options.propsData.title;
        this.IsDevice = true;
        this.dataSource = [];
        this.DeviceSN = fieldValueSeptenary;
        this.getRealData(fieldValueSeptenary);
      },
      changeDeviceModel: function (fieldValueNonary) {
        this.dataSource = [];
        this.selectDataModelUUid = fieldValueNonary[0];
        this.getDeviceDataModel(fieldValueNonary[0]);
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
  normalizeComponentValue = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstanceAuxiliary = this,
      cValue = componentInstanceAuxiliary._self._c;
    return cValue("div", {
      ref: "dataModel"
    }, [cValue("a-modal", {
      attrs: {
        visible: componentInstanceAuxiliary.dataModelDialog,
        title: componentInstanceAuxiliary.$t("component.deviceDataModel.title"),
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
        cancel: function (fieldValueDenary) {
          componentInstanceAuxiliary.dataModelDialog = false;
        }
      }
    }, [cValue("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [cValue("a-card", {
      attrs: {
        size: "small",
        title: componentInstanceAuxiliary.$t("component.deviceDataModel.DataFrom"),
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
        label: componentInstanceAuxiliary.$t("component.deviceDataModel.selectDeviceType")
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
        change: componentInstanceAuxiliary.changeDeviceType
      }
    }, componentInstanceAuxiliary._l(componentInstanceAuxiliary.supportDeviceList, function (recordData, itemIndex) {
      return cValue("a-select-option", {
        key: itemIndex,
        attrs: {
          value: recordData.type
        }
      }, [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t(recordData.name)) + " ")]);
    }), 1)], 1)], 1)], 1)], 1), cValue("a-spin", {
      staticStyle: {
        "min-height": "300px"
      },
      attrs: {
        spinning: componentInstanceAuxiliary.messageShowLoad
      }
    }, [cValue("div", {
      staticStyle: {
        margin: "6px"
      }
    }, [cValue("a-layout", [componentInstanceAuxiliary.fromType == 1 && componentInstanceAuxiliary.DeviceType != 6 && componentInstanceAuxiliary.DeviceType != 7 ? cValue("a-layout-sider", {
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
        title: componentInstanceAuxiliary.$t("component.deviceDataModel.DataModelList"),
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
        title: componentInstanceAuxiliary.$t("component.deviceDataModel.DataModelList")
      }
    }, [cValue("a-directory-tree", {
      attrs: {
        "tree-data": componentInstanceAuxiliary.modelList,
        "replace-fields": {
          key: "uuid",
          title: "text"
        }
      },
      on: {
        select: componentInstanceAuxiliary.changeDeviceModel
      }
    })], 1)], 1) : componentInstanceAuxiliary._e(), cValue("a-layout-content", {
      staticStyle: {
        background: "#fff"
      },
      attrs: {
        title: componentInstanceAuxiliary.$t("component.deviceDataModel.DataList"),
        split: false,
        bodyStyle: {
          padding: "2px",
          "min-height": "300px"
        },
        panelStyle: {
          width: componentInstanceAuxiliary.fromType == 1 && componentInstanceAuxiliary.DeviceType != 6 && componentInstanceAuxiliary.DeviceType != 7 ? "500px" : "700px",
          height: "100%",
          minWidth: "100px"
        }
      }
    }, [cValue("a-table", {
      attrs: {
        "row-key": "uuid",
        customRow: componentInstanceAuxiliary.rowClick,
        columns: componentInstanceAuxiliary.columns,
        size: "small",
        rowClassName: componentInstanceAuxiliary.setRowClassName,
        "data-source": componentInstanceAuxiliary.dataSource,
        pagination: componentInstanceAuxiliary.pagination,
        scroll: {
          y: 340
        }
      },
      scopedSlots: componentInstanceAuxiliary._u([{
        key: "name",
        fn: function (fieldValueAuxiliary) {
          return [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t(fieldValueAuxiliary)) + " ")];
        }
      }, {
        key: "filterDropdown",
        fn: function (setSelectedKeysValue) {
          var setSelectedKeysValueSecondary = setSelectedKeysValue.setSelectedKeys,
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
              value: function (fieldValueAlternate) {
                return componentInstanceAuxiliary.searchInput = fieldValueAlternate;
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
                return setSelectedKeysValueSecondary(event.target.value ? [event.target.value] : []);
              },
              pressEnter: function () {
                return componentInstanceAuxiliary.handleSearch(selectedKeysValue, confirmValue, columnValue.dataIndex);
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
                return componentInstanceAuxiliary.handleSearch(selectedKeysValue, confirmValue, columnValue.dataIndex);
              }
            }
          }, [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t("readData.Search")) + " ")]), cValue("a-button", {
            staticStyle: {
              width: "90px"
            },
            attrs: {
              size: "small"
            },
            on: {
              click: function () {
                return componentInstanceAuxiliary.handleReset(clearFiltersValue);
              }
            }
          }, [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t("readData.Reset")) + " ")])], 1);
        }
      }, {
        key: "filterIcon",
        fn: function (fieldValueBackup) {
          return cValue("a-icon", {
            style: {
              color: fieldValueBackup ? "#108ee9" : void 0
            },
            attrs: {
              type: "search"
            }
          });
        }
      }, {
        key: "customRender",
        fn: function (fieldValueCached, fieldValueCandidate, fieldValueCaptured, dataIndexValue) {
          return [componentInstanceAuxiliary.searchText && componentInstanceAuxiliary.searchedColumn === dataIndexValue.dataIndex ? cValue("span", [componentInstanceAuxiliary._l(fieldValueCached.toString().split(new RegExp("(?<=".concat(componentInstanceAuxiliary.searchText, ")|(?=").concat(componentInstanceAuxiliary.searchText, ")"), "i")), function (toLowerCaseValueSecondary, itemIndexSecondary) {
            return [toLowerCaseValueSecondary.toLowerCase() === componentInstanceAuxiliary.searchText.toLowerCase() ? cValue("mark", {
              key: itemIndexSecondary,
              staticClass: "highlight"
            }, [componentInstanceAuxiliary._v(componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t(toLowerCaseValueSecondary)))]) : [componentInstanceAuxiliary._v(componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t(toLowerCaseValueSecondary)))]];
          })], 2) : [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t(fieldValueCached)) + " ")]];
        }
      }])
    }, [componentInstanceAuxiliary._l(componentInstanceAuxiliary.columns, function (slotNameValue, itemIndexTertiary) {
      return cValue("template", {
        slot: slotNameValue.slotName
      }, [cValue("span", {
        key: itemIndexTertiary
      }, [componentInstanceAuxiliary._v(componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t(slotNameValue.slotName)))])]);
    })], 2)], 1)], 1)], 1)]), cValue("a-divider"), cValue("div", {
      staticClass: "dialog-button"
    }, [cValue("a-button", {
      key: "submit",
      attrs: {
        type: "primary"
      },
      on: {
        click: componentInstanceAuxiliary.onSelectData
      }
    }, [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t("component.deviceDataModel.submit")) + " ")]), cValue("a-button", {
      key: "back",
      staticStyle: {
        "margin-left": "10px"
      },
      on: {
        click: componentInstanceAuxiliary.handleCancel
      }
    }, [componentInstanceAuxiliary._v(" " + componentInstanceAuxiliary._s(componentInstanceAuxiliary.$t("component.deviceDataModel.cancel")) + " ")])], 1)], 1)], 1);
  }, [], false, null, "1ffe7e3e", null),
  componentOptionsSecondary = normalizeComponentValue.exports;
export default {
  name: "diyDataHistory",
  components: {
    DeviceHistoryDataModel: componentOptionsSecondary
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
      var componentInstanceAlternate = this;
      return asyncToGenerator.a(regeneratorRuntime.a().mark(function resolveValue() {
        var localValue, currentValueSecondary;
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
              if (!componentInstanceAlternate._isDestroyed && !componentInstanceAlternate._isBeingDestroyed) {
                prevValue.next = 10;
                break;
              }
              return prevValue.abrupt("return");
            case 10:
              localValue = (componentInstanceAlternate._sheetLoadRequestId || 0) + 1;
              componentInstanceAlternate._sheetLoadRequestId = localValue;
              currentValueSecondary = componentInstanceAlternate;
              componentInstanceAlternate.sheetOptions = {
                container: "luckysheetContent",
                title: "luckysheetContent",
                lang: "zh" === componentInstanceAlternate.$i18n.locale || "CN" === componentInstanceAlternate.$i18n.locale ? "zh" : "en",
                gridKey: currentValueSecondary.$route.params.uuid,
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
                    title: componentInstanceAlternate.$t("diyReport.SelectData"),
                    onClick: function (fieldValueCombined, fieldValueCompact, fieldValueComputed) {
                      currentValueSecondary.InsertData(fieldValueCombined, fieldValueCompact, fieldValueComputed);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDataMax"),
                    onClick: function (fieldValueContextual, fieldValueCurrent, fieldValueDerived) {
                      currentValueSecondary.InsertVar(fieldValueContextual, fieldValueCurrent, fieldValueDerived, 4);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDataMin"),
                    onClick: function (fieldValueDetailed, fieldValueEffective, fieldValueExpanded) {
                      currentValueSecondary.InsertVar(fieldValueDetailed, fieldValueEffective, fieldValueExpanded, 5);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDataDifference"),
                    onClick: function (fieldValueExtended, fieldValueFallback, fieldValueFiltered) {
                      currentValueSecondary.InsertVar(fieldValueExtended, fieldValueFallback, fieldValueFiltered, 6);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDataSum"),
                    onClick: function (fieldValueGrouped, fieldValueHandled, fieldValueIncoming) {
                      currentValueSecondary.InsertVar(fieldValueGrouped, fieldValueHandled, fieldValueIncoming, 7);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDataCount"),
                    onClick: function (fieldValueIndexed, fieldValueJoined, fieldValueKeyed) {
                      currentValueSecondary.InsertVar(fieldValueIndexed, fieldValueJoined, fieldValueKeyed, 8);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDataAverage"),
                    onClick: function (fieldValueLinked, fieldValueLocal, fieldValueMapped) {
                      currentValueSecondary.InsertVar(fieldValueLinked, fieldValueLocal, fieldValueMapped, 9);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDate"),
                    onClick: function (fieldValueMerged, fieldValueNested, fieldValueNormalized) {
                      currentValueSecondary.InsertVar(fieldValueMerged, fieldValueNested, fieldValueNormalized, 1);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectDevice"),
                    onClick: function (fieldValueOrdered, fieldValueOutgoing, fieldValuePending) {
                      currentValueSecondary.InsertVar(fieldValueOrdered, fieldValueOutgoing, fieldValuePending, 2);
                    }
                  }, {
                    title: componentInstanceAlternate.$t("diyReport.SelectRange"),
                    onClick: function (fieldValuePreferred, fieldValuePrepared, fieldValuePrimary) {
                      currentValueSecondary.InsertVar(fieldValuePreferred, fieldValuePrepared, fieldValuePrimary, 3);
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
              "CN" == componentInstanceAlternate.$i18n.locale ? (componentInstanceAlternate.sheetOptions.lang = "zh", componentInstanceAlternate.json_fields = componentInstanceAlternate.json_fields_cn) : (componentInstanceAlternate.sheetOptions.lang = "en", componentInstanceAlternate.json_fields = componentInstanceAlternate.json_fields_en);
              componentInstanceAlternate.exportName = componentInstanceAlternate.$t("reporting.DataHistory.exportName") + "." + dateFormat.formatDateTimeValue(new Date(), "yyyy-MM-dd hh:mm:ss") + ".xlsx";
              componentInstanceAlternate.$nextTick(function () {
                if (componentInstanceAlternate._reportActive && componentInstanceAlternate._sheetLoadRequestId === localValue) {
                  var dateValue = new Date(),
                    combinedText = "/static/reportTemplete/" + componentInstanceAlternate.$route.params.uuid + ".xlsx?" + dateValue.getMilliseconds(),
                    uuidValue = componentInstanceAlternate.$route.params.uuid,
                    currentValueTertiary = componentInstanceAlternate;
                  computedValue.a.transformExcelToLuckyByUrl(combinedText, uuidValue, function (sheetsValue, itemIndexQuaternary) {
                    !currentValueTertiary._reportActive || currentValueTertiary._sheetLoadRequestId !== localValue || currentValueTertiary._isBeingDestroyed || currentValueTertiary._isDestroyed || null != sheetsValue.sheets && sheetsValue.sheets.length != 0 && (currentValueTertiary.sheetOptions.data = {}, currentValueTertiary.sheetOptions.data = sheetsValue.sheets, currentValueTertiary.sheetOptions.title = sheetsValue.info.name, currentValueTertiary.sheetOptions.userInfo = sheetsValue.info.name.creator, luckysheet.create(currentValueTertiary.sheetOptions));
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
    InsertVar: function (fieldValueQueued, fieldValueReceived, rowIndexValue, fieldValueResolved) {
      this.selectRow = rowIndexValue.rowIndex;
      this.selectCol = rowIndexValue.columnIndex;
      var getCellValueValue = luckysheet.getCellValue(this.selectRow, this.selectCol);
      if ("" != getCellValueValue && null != getCellValueValue) getCellValueValue = getCellValueValue.slice(0, getCellValueValue.length - 2);else {
        if (fieldValueResolved != 1 && fieldValueResolved != 2 && fieldValueResolved != 3) return;
      }
      fieldValueResolved == 1 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DataModel.HistoryRecordDateTime}}") : fieldValueResolved == 2 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{DeviceName}}") : fieldValueResolved == 3 ? luckysheet.setCellValue(this.selectRow, this.selectCol, "{{TimeRange}}") : fieldValueResolved == 4 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段最大值}}") : fieldValueResolved == 5 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段最小值}}") : fieldValueResolved == 6 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段差值}}") : fieldValueResolved == 7 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段和}}") : fieldValueResolved == 8 ? luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段数量}}") : fieldValueResolved == 9 && luckysheet.setCellValue(this.selectRow, this.selectCol, getCellValueValue + "的时间段平均值}}");
    },
    InsertData: function (fieldValueSelected, fieldValueShared, rowIndexValueSecondary) {
      this.$refs.deviceHistoryDataModel.showDataModal();
      this.selectRow = rowIndexValueSecondary.rowIndex;
      this.selectCol = rowIndexValueSecondary.columnIndex;
    },
    startDownload: function () {
      this.isLoadExecl = true;
      this.loadExecl = this.$message.loading(this.$t("reporting.DataHistory.LoadingExecl"), 0);
    },
    finishDownload: function () {
      this.$message.destroy(this.loadExecl);
      this.isLoadExecl = false;
    },
    filterOption: function (toLowerCaseValueTertiary, componentOptionsValue) {
      return componentOptionsValue.componentOptions.children[0].text.toLowerCase().indexOf(toLowerCaseValueTertiary.toLowerCase()) >= 0;
    },
    SelectTreeDevice: function (fieldValueSource, fieldValueStaged, fieldValueTarget) {
      this.GetDeviceModelDataList();
    },
    GetDeviceModelDataList: function () {
      var componentInstanceBackup = this;
      this.AlarmDataTree = [];
      var selectDeviceRecord = {
        SelectDevice: this.SelectDevice,
        getType: 2
      };
      monitorApi.getDeviceModelDataList(selectDeviceRecord).then(function (responseNonary) {
        responseNonary.data.code == 0 && (componentInstanceBackup.AlarmDataTree = responseNonary.data.list);
      });
    },
    onDateChange: function (fieldValueTemporary, fieldValueUpdated) {
      this.SelectDateRange = fieldValueUpdated;
    },
    LoadReportTemplete: function () {
      var combinedTextSecondary = (this._sheetLoadRequestId || 0) + 1;
      this._sheetLoadRequestId = combinedTextSecondary;
      var dateValueSecondary = new Date(),
        combinedTextTertiary = "/static/reportTemplete/" + this.$route.params.uuid + ".xlsx?" + dateValueSecondary.getMilliseconds(),
        componentInstanceCached = this;
      luckysheet.destroy();
      computedValue.a.transformExcelToLuckyByUrl(combinedTextTertiary, "1111", function (sheetsValueSecondary, itemIndexQuinary) {
        !componentInstanceCached._reportActive || componentInstanceCached._sheetLoadRequestId !== combinedTextSecondary || componentInstanceCached._isBeingDestroyed || componentInstanceCached._isDestroyed || null != sheetsValueSecondary.sheets && sheetsValueSecondary.sheets.length != 0 && (componentInstanceCached.sheetOptions.data = sheetsValueSecondary.sheets, componentInstanceCached.sheetOptions.title = sheetsValueSecondary.info.name, componentInstanceCached.sheetOptions.userInfo = sheetsValueSecondary.info.name.creator, luckysheet.create(componentInstanceCached.sheetOptions));
      });
    },
    back: function () {
      this.$router.push("/Reporting/DiyReportTemplete");
    },
    SaveReportTemplete: function () {
      var componentInstanceCandidate = this;
      excelWorkbookExporter.exportWorkbookToBuffer(luckysheet.getluckysheetfile(), function (fieldValueValidated) {
        componentInstanceCandidate.dataSource = [];
        var uuidRecordTertiary = {
          Uuid: componentInstanceCandidate.$route.params.uuid,
          sheetData: fieldValueValidated
        };
        componentInstanceCandidate.messageShowLoad = true;
        reportTemplateApi.saveReportTemplete(uuidRecordTertiary).then(function (responseDenary) {
          responseDenary.data.code == 0 && componentInstanceCandidate.$message.success(componentInstanceCandidate.$t("diyReportTemplete.SaveSuccess"), 3);
          componentInstanceCandidate.messageShowLoad = false;
        }).catch(function () {
          componentInstanceCandidate.messageShowLoad = false;
          componentInstanceCandidate.$message.destroy();
          componentInstanceCandidate.$message.error(componentInstanceCandidate.$t("loginPage.serverError"), 3);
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
    formatDate: function (fieldValueWorking) {
      return dateFormat.formatDateTimeValue(fieldValueWorking, "yyyy-MM-dd hh:mm:ss");
    }
  }
};</script>
<style>
.week-mode[data-v-1ffe7e3e]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-1ffe7e3e]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-1ffe7e3e]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-1ffe7e3e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-1ffe7e3e]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1ffe7e3e],.ant-select-dropdown-menu[data-v-1ffe7e3e],.ant-select-tree[data-v-1ffe7e3e]{-ms-overflow-style:none}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar-track,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-1ffe7e3e]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-1ffe7e3e]::-webkit-scrollbar-button,.ant-select-tree[data-v-1ffe7e3e]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-1ffe7e3e]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-1ffe7e3e]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-1ffe7e3e]{pointer-events:none}#nprogress .bar[data-v-1ffe7e3e]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-1ffe7e3e]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-1ffe7e3e]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-1ffe7e3e]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-1ffe7e3e .4s linear infinite;animation:nprogress-spinner-1ffe7e3e .4s linear infinite}.nprogress-custom-parent[data-v-1ffe7e3e]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-1ffe7e3e],.nprogress-custom-parent #nprogress .spinner[data-v-1ffe7e3e]{position:absolute}@-webkit-keyframes nprogress-spinner-1ffe7e3e{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-1ffe7e3e{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-1ffe7e3e] .clickRowStyle{background-color:#00ccff}[data-v-1ffe7e3e] .dialog-button{text-align:right}[data-v-1ffe7e3e] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-1ffe7e3e] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-1ffe7e3e] .ant-table-tbody>tr.ant-table-row:hover>td{background:none!important}[data-v-1ffe7e3e] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}[data-v-1ffe7e3e] .ant-modal-body{padding:5px}[data-v-1ffe7e3e] .ant-divider-horizontal{margin:5px 0}[data-v-1ffe7e3e] .ant-select-dropdown{z-index:900000}#DataGrid .datagrid-field-td[data-v-1ffe7e3e]{display:none}#DataGrid .datagrid-header[data-v-1ffe7e3e]{border-style:unset}.week-mode[data-v-a10caa96]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-a10caa96]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-a10caa96]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-a10caa96]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-a10caa96]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-a10caa96],.ant-select-dropdown-menu[data-v-a10caa96],.ant-select-tree[data-v-a10caa96]{-ms-overflow-style:none}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar-track,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-a10caa96]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-a10caa96]::-webkit-scrollbar-button,.ant-select-tree[data-v-a10caa96]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-a10caa96]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-a10caa96]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-a10caa96]{pointer-events:none}#nprogress .bar[data-v-a10caa96]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-a10caa96]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-a10caa96]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-a10caa96]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-a10caa96 .4s linear infinite;animation:nprogress-spinner-a10caa96 .4s linear infinite}.nprogress-custom-parent[data-v-a10caa96]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-a10caa96],.nprogress-custom-parent #nprogress .spinner[data-v-a10caa96]{position:absolute}@-webkit-keyframes nprogress-spinner-a10caa96{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-a10caa96{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-a10caa96] .ant-card-body{padding:0;zoom:1}.plus-icon-enter-active[data-v-a10caa96]{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-enter[data-v-a10caa96]{opacity:0}.plus-icon-leave-active[data-v-a10caa96]{-webkit-transition:opacity .5s;transition:opacity .5s}.plus-icon-leave-to[data-v-a10caa96]{opacity:0}.plus-icon-enter-to[data-v-a10caa96]{opacity:1}.code-box-actions[data-v-a10caa96]{padding-top:12px;text-align:center;opacity:.7;-webkit-transition:opacity .3s;transition:opacity .3s}.code-box-meta .demo-description>h4[data-v-a10caa96],.code-box-meta>h4[data-v-a10caa96]{position:absolute;top:-14px;padding:1px 8px;margin-left:16px;color:#777;border-radius:2px 2px 0 0;background:#fff;font-size:14px;width:auto}.code-box[data-v-a10caa96]{border:1px solid #ebedf0;border-radius:2px;display:inline-block;width:100%;position:relative;margin:0 0 16px;-webkit-transition:all .2s;transition:all .2s}.search[data-v-a10caa96]{margin-bottom:54px}.fold[data-v-a10caa96]{width:calc(100% - 216px);display:inline-block}.operator[data-v-a10caa96]{margin-bottom:18px}@media screen and (max-width:900px){.fold[data-v-a10caa96]{width:100%}}.ant-table-thead>tr>th[data-v-a10caa96]{padding:10px 10px;overflow-wrap:break-word}.ant-table-tbody>tr>td[data-v-a10caa96]{padding:7px 5px;overflow-wrap:break-word}.ant-table-thead>tr>th[data-v-a10caa96]{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}
</style>
