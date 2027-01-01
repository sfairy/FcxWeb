<template>
<div ref="dataModel">
  <a-modal :visible="dataModelDialog" :zIndex="modalZIndex||void 0" width="800px" :bodyStyle="{'min-height':'500px'}" :footer="null" :title="$t('component.deviceDataModel.title')" v-drag-modal @cancel="(event) => { dataModelDialog=false; }">
    <div style="margin: 6px">
      <a-card size="small" :title="$t('component.deviceDataModel.DataFrom')">
        <a-form layout="inline" :label-col="{span:8}" :wrapper-col="{span:16}">
          <a-form-item :label="$t('component.deviceDataModel.DataFrom')">
            <a-select style="width: 200px" :dropdownStyle="{'z-index':9999999}" @change="changeDataFromType">
              <template v-for="(item, index) in FromList">
                <a-select-option :value="item.value" :key="index">
                  {{ $t(item.title) }}</a-select-option>
                </template>
              </a-select>
            </a-form-item>
            <template v-if="2==fromType">
              <a-form-item :label="$t('displayConfig.Properties.ComponentBandDevice')">
                <a-tree-select style="width: 200px" show-search="" tree-node-filter-prop="title" :dropdown-style="{'z-index':9999999,maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" placeholder="Please select" tree-default-expand-all="" @select="SelectDevice">
                </a-tree-select>
              </a-form-item>
            </template>
            <template v-if="1==fromType">
              <a-form-item :label="$t('component.deviceDataModel.selectDeviceType')">
                <a-select style="width: 230px" :dropdownStyle="{'z-index':9999999}" @change="changeDeviceType">
                  <template v-for="(item, index) in supportDeviceList">
                    <a-select-option :value="item.type" :key="index">
                      {{ $t(item.name) }}</a-select-option>
                    </template>
                  </a-select>
                </a-form-item>
              </template>
            </a-form>
          </a-card>
        </div>
        <a-spin style="min-height: 300px" :spinning="messageShowLoad">
          <div style="margin: 6px; z-index: 9001">
            <a-layout>
              <template v-if="1==fromType&amp;&amp;6!=DeviceType&amp;&amp;7!=DeviceType">
                <a-layout-sider style="background: #fff" :bodyStyle="{padding:'2px'}" :panelStyle="{width:'200px',minWidth:'100px'}">
                  <a-card style="max-height: 400px" size="small" :hoverable="true" :title="$t('component.deviceDataModel.DataModelList')">
                    <a-directory-tree style="max-height: 340px; overflow-y: auto" :treeData="modelList" :replace-fields="{key:'uuid',title:'text'}" @select="changeDeviceModel">
                    </a-directory-tree>
                  </a-card>
                </a-layout-sider>
              </template>
              <a-layout-content style="background: #fff" :bodyStyle="{padding:'2px','min-height':'300px'}" :panelStyle="{width:1==fromType&amp;&amp;6!=DeviceType&amp;&amp;7!=DeviceType?'500px':'700px',height:'100%',minWidth:'100px'}">
                <a-table row-key="uuid" :customRow="rowClick" :columns="columns" size="small" :rowClassName="setRowClassName" :data-source="dataSource" :pagination="pagination" :scroll="{y:340,x:0}">
                  <template v-for="(item, index) in columns">
                    <template :slot="item.slotName">
                      <span :key="index">
                        {{ $t(item.slotName) }}</span>
                      </template>
                    </template>
                    <template #name="slotScope">
                      {{ $t(slotScope) }}</template>
                      <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                        <div style="padding: 8px">
                          <a-input style="width: 188px; margin-bottom: 8px; display: block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                          </a-input>
                          <a-button style="width: 90px; margin-right: 8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                            {{ $t('readData.Search') }}</a-button>
                            <a-button style="width: 90px" size="small" @click="handleReset(clearFilters)">
                              {{ $t('readData.Reset') }}</a-button>
                            </div>
                          </template>
                          <template #filterIcon="slotScope">
                            <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                            </a-icon>
                          </template>
                          <template #customRender="slotScope, slotData, slotPosition, slotMeta">
                            <template v-if="searchText&amp;&amp;searchedColumn===slotMeta.dataIndex">
                              <span>
                                <template v-for="(item, index) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                                  <template v-if="item.toLowerCase()===searchText.toLowerCase()">
                                    <mark class="highlight" :key="index">
                                      {{ $t(item) }}</mark>
                                    </template>
                                    <template v-else>
                                      {{ $t(item) }}</template>
                                    </template>
                                  </span>
                                </template>
                                <template v-else>
                                  {{ $t(slotScope) }}</template>
                                </template>
                              </a-table>
                            </a-layout-content>
                          </a-layout>
                        </div>
                      </a-spin>
                      <a-divider>
                      </a-divider>
                      <div class="dialog-button">
                        <a-button type="primary" key="submit" @click="onSelectData">
                          {{ $t('component.deviceDataModel.submit') }}</a-button>
                          <a-button style="margin-left: 10px" key="back" @click="handleCancel">
                            {{ $t('component.deviceDataModel.cancel') }}</a-button>
                          </div>
                        </a-modal>
                      </div>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as monitorApi from "@/api/services/MonitorApi";
import * as snmpApi from "@/api/services/SnmpApi";
import * as systemApi from "@/api/services/SystemApi";
export default defineLooseComponent({
  name: "deviceDataModel",
  props: {
    modalZIndex: {
      type: Number,
      default: void 0
    }
  },
  data: function(this: any) {
    var componentInstance = this;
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
        onFilter: function(this: any, toLowerCaseValue?: any, recordItem?: any) {
          return recordItem.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function(this: any, itemValue?: any) {
          itemValue && setTimeout(function(this: any) {
            componentInstance.searchInput.focus();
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
  mounted: function(this: any) {
    this.fromType == 2 && this.getMonitorTree();
    this.getSupportDevice();
  },
  methods: {
    setRowClassName: function(this: any, currentValue?: any, fieldValue?: any) {
      return this.selectedRowsIndex == fieldValue ? "clickRowStyle" : "";
    },
    rowClick: function(this: any, entryValue?: any, dataValue?: any) {
      var componentInstanceSecondary = this;
      return {
        on: {
          click: function(this: any) {
            componentInstanceSecondary.selectionDataInfo = entryValue;
            componentInstanceSecondary.selectedRowsIndex = dataValue;
          },
          dblclick: function(this: any) {
            componentInstanceSecondary.selectionDataInfo = entryValue;
            componentInstanceSecondary.selectedRowsIndex = dataValue;
          }
        }
      };
    },
    handleSearch: function(this: any, optionValue?: any, inputValue?: any, resultValue?: any) {
      inputValue();
      this.searchText = optionValue[0];
      this.searchedColumn = resultValue;
    },
    handleReset: function(this: any, selectedValue?: any) {
      selectedValue();
      this.searchText = "";
    },
    onDataTableSelect: function(this: any, recordData?: any, cellValue?: any, rowValue?: any) {
      if (cellValue) this.selectDataTableUuid.push(recordData.uuid);else {
        var findDataTableSelectIndexValue = this.findDataTableSelectIndex(recordData.uuid);
        -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
      }
    },
    onDataTableSelectAll: function(this: any, payloadValue?: any, lengthValue?: any, lengthValueSecondary?: any) {
      if (payloadValue) for (var numericValue = 0; numericValue < lengthValue.length; numericValue++) {
        -1 == this.findDataTableSelectIndex(lengthValue[numericValue].uuid) && this.selectDataTableUuid.push(lengthValue[numericValue].uuid);
      } else for (var numericValueSecondary = 0; numericValueSecondary < lengthValueSecondary.length; numericValueSecondary++) {
        var findDataTableSelectIndexValueSecondary = this.findDataTableSelectIndex(lengthValueSecondary[numericValueSecondary].uuid);
        -1 != findDataTableSelectIndexValueSecondary && this.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
      }
    },
    getRealData: function(this: any, fieldValueSecondary?: any) {
      var componentInstanceTertiary = this,
        uuidRecord: Record<string, any> = {
          uuid: fieldValueSecondary,
          IsRemoveGW: this.selectNodeInfo.IsRemoteGw,
          ProjectUuid: this.selectNodeInfo.ProjectUUID
        };
      this.dataSource = [];
      this.messageShowLoad = true;
      this.getReadDataResponse = false;
      monitorApi.fetchMonitorRealData(uuidRecord).then(function(this: any, response?: any) {
        if (componentInstanceTertiary.getReadDataResponse = true, componentInstanceTertiary.messageShowLoad = false, response.data.code == 0) for (var numericValueTertiary = 0; numericValueTertiary < response.data.realData.length; numericValueTertiary++) {
          var resultRecord: any = {};
          resultRecord.id = numericValueTertiary.toString();
          resultRecord.name = response.data.realData[numericValueTertiary].name;
          resultRecord.uuid = response.data.realData[numericValueTertiary].mduid;
          resultRecord.unit = response.data.realData[numericValueTertiary].unit;
          componentInstanceTertiary.dataSource.push(resultRecord);
          resultRecord = {};
        }
      });
    },
    GetSystemData: function(this: any, fieldValueTertiary?: any) {
      var componentInstanceQuaternary = this,
        uuidRecordSecondary: Record<string, any> = {
          uuid: fieldValueTertiary
        };
      this.dataSource = [];
      this.messageShowLoad = true;
      this.getReadDataResponse = false;
      systemApi.getSystemDataModel(uuidRecordSecondary).then(function(this: any, responseSecondary?: any) {
        if (componentInstanceQuaternary.getReadDataResponse = true, componentInstanceQuaternary.messageShowLoad = false, responseSecondary.data.code == 0) for (var numericValueQuaternary = 0; numericValueQuaternary < responseSecondary.data.list.length; numericValueQuaternary++) {
          var resultRecordSecondary: any = {};
          resultRecordSecondary.id = numericValueQuaternary.toString();
          resultRecordSecondary.name = responseSecondary.data.list[numericValueQuaternary].name;
          resultRecordSecondary.uuid = responseSecondary.data.list[numericValueQuaternary].uuid;
          resultRecordSecondary.unit = responseSecondary.data.list[numericValueQuaternary].unit;
          componentInstanceQuaternary.dataSource.push(resultRecordSecondary);
          resultRecordSecondary = {};
        }
      });
    },
    GetDataModelData: function(this: any, fieldValueQuaternary?: any) {
      var componentInstanceQuinary = this,
        entityRecord: Record<string, any> = {
          type: fieldValueQuaternary
        };
      this.dataSource = [];
      this.messageShowLoad = true;
      this.getReadDataResponse = false;
      systemApi.getDataModelData(entityRecord).then(function(this: any, responseTertiary?: any) {
        if (componentInstanceQuinary.getReadDataResponse = true, componentInstanceQuinary.messageShowLoad = false, responseTertiary.data.code == 0) for (var numericValueQuinary = 0; numericValueQuinary < responseTertiary.data.list.length; numericValueQuinary++) {
          var resultRecordTertiary: any = {};
          resultRecordTertiary.id = numericValueQuinary.toString();
          resultRecordTertiary.name = responseTertiary.data.list[numericValueQuinary].name;
          resultRecordTertiary.uuid = responseTertiary.data.list[numericValueQuinary].uuid;
          resultRecordTertiary.unit = responseTertiary.data.list[numericValueQuinary].unit;
          componentInstanceQuinary.dataSource.push(resultRecordTertiary);
          resultRecordTertiary = {};
        }
      });
    },
    getMonitorTree: function(this: any) {
      var componentInstanceSenary = this;
      this.deviceTreeData = [];
      monitorApi.monitorTree().then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 0 && (componentInstanceSenary.deviceTreeData = null == responseQuaternary.data.list ? [] : responseQuaternary.data.list);
      });
    },
    getDeviceDataModel: function(this: any, fieldValueQuinary?: any) {
      var muidRecord: Record<string, any> = {
        muid: void 0 === fieldValueQuinary ? "" : fieldValueQuinary,
        type: this.DeviceType
      };
      this.dataSource = [];
      var componentInstanceSeptenary = this;
      this.messageShowLoad = true;
      snmpApi.snmpmodelgetmibsSecondary(muidRecord).then(function(this: any, responseQuinary?: any) {
        if (componentInstanceSeptenary.messageShowLoad = false, null != responseQuinary.data.mibs && responseQuinary.data.mibs.length > 0) {
          for (var resultRecordQuaternary: any = {}, numericValueSenary = 0; numericValueSenary < responseQuinary.data.mibs.length; numericValueSenary++) {
            resultRecordQuaternary.id = numericValueSenary.toString();
            resultRecordQuaternary.name = responseQuinary.data.mibs[numericValueSenary].name;
            resultRecordQuaternary.uuid = responseQuinary.data.mibs[numericValueSenary].uuid;
            resultRecordQuaternary.unit = responseQuinary.data.mibs[numericValueSenary].unit;
            componentInstanceSeptenary.dataSource.push(resultRecordQuaternary);
            resultRecordQuaternary = {};
          }
        }
      });
    },
    changeDataFromType: function(this: any, fieldValueSenary?: any) {
      this.dataSource = [];
      this.fromType = fieldValueSenary;
      fieldValueSenary == 2 ? (this.IsDevice = true, this.getMonitorTree()) : fieldValueSenary == 1 ? this.IsDevice = false : fieldValueSenary == 3 && this.GetSystemData();
    },
    changeDeviceType: function(this: any, fieldValueSeptenary?: any) {
      this.dataSource = [];
      this.IsDevice = false;
      this.DeviceSN = "";
      this.DeviceType = fieldValueSeptenary;
      fieldValueSeptenary != 6 && fieldValueSeptenary != 7 ? this.getModelList() : this.GetDataModelData(fieldValueSeptenary);
    },
    getModelList: function(this: any) {
      var componentInstanceOctonary = this;
      this.modelList = [];
      var entityRecordSecondary: Record<string, any> = {
        type: this.DeviceType
      };
      snmpApi.snmpmodellist(entityRecordSecondary).then(function(this: any, responseSenary?: any) {
        var resultRecordQuinary: any = {};
        if (null != responseSenary.data.list) {
          for (var numericValueSeptenary = 0; numericValueSeptenary < responseSenary.data.list.length; numericValueSeptenary++) {
            resultRecordQuinary.id = numericValueSeptenary;
            resultRecordQuinary.uuid = responseSenary.data.list[numericValueSeptenary].uuid;
            resultRecordQuinary.text = responseSenary.data.list[numericValueSeptenary].name;
            componentInstanceOctonary.modelList.push(resultRecordQuinary);
            resultRecordQuinary = {};
          }
        }
      });
    },
    getSupportDevice: function(this: any) {
      var componentInstanceNonary = this;
      monitorApi.supportDevice().then(function(this: any, responseSeptenary?: any) {
        componentInstanceNonary.supportDeviceList = null == responseSeptenary.data.list ? [] : responseSeptenary.data.list;
        var entityRecordTertiary: Record<string, any> = {
          type: 6,
          name: componentInstanceNonary.$t("component.deviceDataModel.SystemVar")
        };
        componentInstanceNonary.supportDeviceList.push(entityRecordTertiary);
        var entityRecordQuaternary: Record<string, any> = {
          type: 7,
          name: componentInstanceNonary.$t("device.CustomDevice")
        };
        componentInstanceNonary.supportDeviceList.push(entityRecordQuaternary);
      });
    },
    selectData: function(this: any, fieldValueOctonary?: any) {},
    SelectDevice: function(this: any, fieldValueNonary?: any, $optionsValue?: any) {
      this.deviceName = $optionsValue.$options.propsData.title;
      this.IsDevice = true;
      this.dataSource = [];
      this.DeviceSN = fieldValueNonary;
      this.selectNodeInfo = $optionsValue.$options.propsData.dataRef.value;
      this.getRealData(fieldValueNonary);
    },
    changeDeviceModel: function(this: any, fieldValueDenary?: any, fieldValueAuxiliary?: any) {
      this.dataSource = [];
      this.selectDataModelUUid = fieldValueDenary[0];
      this.getDeviceDataModel(fieldValueDenary[0]);
    },
    handleCancel: function(this: any) {
      this.dataModelDialog = false;
    },
    showDataModal: function(this: any) {
      this.selectedRowsIndex = -1;
      this.dataModelDialog = true;
      this.visible = true;
    },
    onSelectData: function(this: any) {
      -1 != this.selectedRowsIndex ? (this.IsDevice ? (this.selectionDataInfo.DeviceName = this.deviceName, this.selectionDataInfo.IsDevice = true, this.selectionDataInfo.DeviceSN = this.DeviceSN) : (this.selectionDataInfo.DeviceType = this.DeviceType, this.selectionDataInfo.IsDevice = false, this.selectionDataInfo.DeviceSN = ""), this.fromType != 1 ? (this.selectionDataInfo.DeviceType = -1, this.selectionDataInfo.selectDataModelUUid = "") : (this.selectionDataInfo.selectDataModelUUid = this.selectDataModelUUid, this.selectionDataInfo.DeviceType = this.DeviceType), this.selectionDataInfo.name = this.$t(this.selectionDataInfo.name), this.$emit("onSelectDataModel", this.selectionDataInfo), this.dataModelDialog = false) : this.$message.error(this.$t("component.deviceDataModel.SelectError"), 3);
    }
  }
});
</script>
<style>
.week-mode[data-v-49f16246]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-49f16246]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-49f16246]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-49f16246]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-49f16246]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-49f16246],.ant-select-dropdown-menu[data-v-49f16246],.ant-select-tree[data-v-49f16246]{-ms-overflow-style:none}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar-track,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar-button,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-49f16246]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-49f16246]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-49f16246]{pointer-events:none}#nprogress .bar[data-v-49f16246]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-49f16246]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-49f16246]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-49f16246]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-49f16246 .4s linear infinite;animation:nprogress-spinner-49f16246 .4s linear infinite}.nprogress-custom-parent[data-v-49f16246]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-49f16246],.nprogress-custom-parent #nprogress .spinner[data-v-49f16246]{position:absolute}@-webkit-keyframes nprogress-spinner-49f16246{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-49f16246{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-49f16246] .ant-dropdown .ant-table-filter-dropdown{z-index:9001}[data-v-49f16246] .ant-divider-horizontal{margin:5px 0}[data-v-49f16246] .dialog-button{text-align:right}[data-v-49f16246] .ant-card-body{padding:1px}[data-v-49f16246] .ant-card-head{padding:0 10px}[data-v-49f16246] .clickRowStyle{background-color:#00ccff}[data-v-49f16246] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-49f16246] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-49f16246] .ant-table-tbody>tr.ant-table-row:hover>td{background:none!important}[data-v-49f16246] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}[data-v-49f16246] .ant-modal-body{padding:5px}[data-v-49f16246] .ant-select-dropdown{z-index:900000}#DataGrid .datagrid-field-td[data-v-49f16246]{display:none}#DataGrid .datagrid-header[data-v-49f16246]{border-style:unset}
</style>
