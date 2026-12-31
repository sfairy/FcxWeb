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

<script>import * as monitorApi from "@/api/services/monitorApi.js";
import * as snmpApi from "@/api/services/snmpApi.js";
import * as systemApi from "@/api/services/systemApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
export default {
  name: "deviceDataModel",
  props: {
    modalZIndex: {
      type: Number,
      default: void 0
    }
  },
  data: function () {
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
        onFilter: function (toLowerCaseValue, record) {
          return record.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
        },
        onFilterDropdownVisibleChange: function (itemValue) {
          itemValue && setTimeout(function () {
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
  mounted: function () {
    this.fromType == 2 && this.getMonitorTree();
    this.getSupportDevice();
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
    onDataTableSelect: function (recordData, cellValue, rowValue) {
      if (cellValue) this.selectDataTableUuid.push(recordData.uuid);else {
        var findDataTableSelectIndexValue = this.findDataTableSelectIndex(recordData.uuid);
        -1 != findDataTableSelectIndexValue && this.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
      }
    },
    onDataTableSelectAll: function (payloadValue, lengthValue, lengthValue2) {
      if (payloadValue) for (var numericValue = 0; numericValue < lengthValue.length; numericValue++) {
        -1 == this.findDataTableSelectIndex(lengthValue[numericValue].uuid) && this.selectDataTableUuid.push(lengthValue[numericValue].uuid);
      } else for (var numericValue2 = 0; numericValue2 < lengthValue2.length; numericValue2++) {
        var findDataTableSelectIndexValue2 = this.findDataTableSelectIndex(lengthValue2[numericValue2].uuid);
        -1 != findDataTableSelectIndexValue2 && this.selectDataTableUuid.splice(findDataTableSelectIndexValue2, 1);
      }
    },
    getRealData: function (valueA) {
      var componentInstance3 = this,
        uuidRecord = {
          uuid: valueA,
          IsRemoveGW: this.selectNodeInfo.IsRemoteGw,
          ProjectUuid: this.selectNodeInfo.ProjectUUID
        };
      this.dataSource = [];
      this.messageShowLoad = true;
      this.getReadDataResponse = false;
      monitorApi.k(uuidRecord).then(function (response) {
        if (componentInstance3.getReadDataResponse = true, componentInstance3.messageShowLoad = false, response.data.code == 0) for (var numericValue3 = 0; numericValue3 < response.data.realData.length; numericValue3++) {
          var resultRecord = {};
          resultRecord.id = numericValue3.toString();
          resultRecord.name = response.data.realData[numericValue3].name;
          resultRecord.uuid = response.data.realData[numericValue3].mduid;
          resultRecord.unit = response.data.realData[numericValue3].unit;
          componentInstance3.dataSource.push(resultRecord);
          resultRecord = {};
        }
      });
    },
    GetSystemData: function (valueB) {
      var componentInstance4 = this,
        uuidRecord2 = {
          uuid: valueB
        };
      this.dataSource = [];
      this.messageShowLoad = true;
      this.getReadDataResponse = false;
      systemApi.getSystemDataModel(uuidRecord2).then(function (response2) {
        if (componentInstance4.getReadDataResponse = true, componentInstance4.messageShowLoad = false, response2.data.code == 0) for (var numericValue4 = 0; numericValue4 < response2.data.list.length; numericValue4++) {
          var resultRecord2 = {};
          resultRecord2.id = numericValue4.toString();
          resultRecord2.name = response2.data.list[numericValue4].name;
          resultRecord2.uuid = response2.data.list[numericValue4].uuid;
          resultRecord2.unit = response2.data.list[numericValue4].unit;
          componentInstance4.dataSource.push(resultRecord2);
          resultRecord2 = {};
        }
      });
    },
    GetDataModelData: function (valueC) {
      var componentInstance5 = this,
        entityRecord = {
          type: valueC
        };
      this.dataSource = [];
      this.messageShowLoad = true;
      this.getReadDataResponse = false;
      systemApi.getDataModelData(entityRecord).then(function (response3) {
        if (componentInstance5.getReadDataResponse = true, componentInstance5.messageShowLoad = false, response3.data.code == 0) for (var numericValue5 = 0; numericValue5 < response3.data.list.length; numericValue5++) {
          var resultRecord3 = {};
          resultRecord3.id = numericValue5.toString();
          resultRecord3.name = response3.data.list[numericValue5].name;
          resultRecord3.uuid = response3.data.list[numericValue5].uuid;
          resultRecord3.unit = response3.data.list[numericValue5].unit;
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
    getDeviceDataModel: function (valueD) {
      var muidRecord = {
        muid: void 0 === valueD ? "" : valueD,
        type: this.DeviceType
      };
      this.dataSource = [];
      var componentInstance7 = this;
      this.messageShowLoad = true;
      snmpApi.snmpmodelgetmibs2(muidRecord).then(function (response5) {
        if (componentInstance7.messageShowLoad = false, null != response5.data.mibs && response5.data.mibs.length > 0) {
          for (var resultRecord4 = {}, numericValue6 = 0; numericValue6 < response5.data.mibs.length; numericValue6++) {
            resultRecord4.id = numericValue6.toString();
            resultRecord4.name = response5.data.mibs[numericValue6].name;
            resultRecord4.uuid = response5.data.mibs[numericValue6].uuid;
            resultRecord4.unit = response5.data.mibs[numericValue6].unit;
            componentInstance7.dataSource.push(resultRecord4);
            resultRecord4 = {};
          }
        }
      });
    },
    changeDataFromType: function (valueE) {
      this.dataSource = [];
      this.fromType = valueE;
      valueE == 2 ? (this.IsDevice = true, this.getMonitorTree()) : valueE == 1 ? this.IsDevice = false : valueE == 3 && this.GetSystemData();
    },
    changeDeviceType: function (valueF) {
      this.dataSource = [];
      this.IsDevice = false;
      this.DeviceSN = "";
      this.DeviceType = valueF;
      valueF != 6 && valueF != 7 ? this.getModelList() : this.GetDataModelData(valueF);
    },
    getModelList: function () {
      var componentInstance8 = this;
      this.modelList = [];
      var entityRecord2 = {
        type: this.DeviceType
      };
      snmpApi.snmpmodellist(entityRecord2).then(function (response6) {
        var resultRecord5 = {};
        if (null != response6.data.list) {
          for (var numericValue7 = 0; numericValue7 < response6.data.list.length; numericValue7++) {
            resultRecord5.id = numericValue7;
            resultRecord5.uuid = response6.data.list[numericValue7].uuid;
            resultRecord5.text = response6.data.list[numericValue7].name;
            componentInstance8.modelList.push(resultRecord5);
            resultRecord5 = {};
          }
        }
      });
    },
    getSupportDevice: function () {
      var componentInstance9 = this;
      monitorApi.supportDevice().then(function (response7) {
        componentInstance9.supportDeviceList = null == response7.data.list ? [] : response7.data.list;
        var entityRecord3 = {
          type: 6,
          name: componentInstance9.$t("component.deviceDataModel.SystemVar")
        };
        componentInstance9.supportDeviceList.push(entityRecord3);
        var entityRecord4 = {
          type: 7,
          name: componentInstance9.$t("device.CustomDevice")
        };
        componentInstance9.supportDeviceList.push(entityRecord4);
      });
    },
    selectData: function (valueG) {},
    SelectDevice: function (valueH, $optionsValue) {
      this.deviceName = $optionsValue.$options.propsData.title;
      this.IsDevice = true;
      this.dataSource = [];
      this.DeviceSN = valueH;
      this.selectNodeInfo = $optionsValue.$options.propsData.dataRef.value;
      this.getRealData(valueH);
    },
    changeDeviceModel: function (valueJ, valueK) {
      this.dataSource = [];
      this.selectDataModelUUid = valueJ[0];
      this.getDeviceDataModel(valueJ[0]);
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
};</script>
<style>
.week-mode[data-v-49f16246]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-49f16246]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-49f16246]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-49f16246]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-49f16246]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-49f16246],.ant-select-dropdown-menu[data-v-49f16246],.ant-select-tree[data-v-49f16246]{-ms-overflow-style:none}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar-track,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-49f16246]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-49f16246]::-webkit-scrollbar-button,.ant-select-tree[data-v-49f16246]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-49f16246]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-49f16246]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-49f16246]{pointer-events:none}#nprogress .bar[data-v-49f16246]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-49f16246]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-49f16246]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-49f16246]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-49f16246 .4s linear infinite;animation:nprogress-spinner-49f16246 .4s linear infinite}.nprogress-custom-parent[data-v-49f16246]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-49f16246],.nprogress-custom-parent #nprogress .spinner[data-v-49f16246]{position:absolute}@-webkit-keyframes nprogress-spinner-49f16246{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-49f16246{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}[data-v-49f16246] .ant-dropdown .ant-table-filter-dropdown{z-index:9001}[data-v-49f16246] .ant-divider-horizontal{margin:5px 0}[data-v-49f16246] .dialog-button{text-align:right}[data-v-49f16246] .ant-card-body{padding:1px}[data-v-49f16246] .ant-card-head{padding:0 10px}[data-v-49f16246] .clickRowStyle{background-color:#00ccff}[data-v-49f16246] .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word}[data-v-49f16246] .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word}[data-v-49f16246] .ant-table-tbody>tr.ant-table-row:hover>td{background:none!important}[data-v-49f16246] .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease}[data-v-49f16246] .ant-modal-body{padding:5px}[data-v-49f16246] .ant-select-dropdown{z-index:900000}#DataGrid .datagrid-field-td[data-v-49f16246]{display:none}#DataGrid .datagrid-header[data-v-49f16246]{border-style:unset}
</style>
