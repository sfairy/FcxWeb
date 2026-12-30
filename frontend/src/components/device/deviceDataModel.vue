<template>
<div ref="dataModel">
  <a-modal :visible="dataModelDialog" :zIndex="modalZIndex||void 0" width="800px" :bodyStyle="{'min-height':'500px'}" footer="" :title="$t('component.deviceDataModel.title')" v-drag-modal="" @cancel="(cancelEvent) => { dataModelDialog=false; }">
    <div style="margin: 6px">
      <a-card size="small" :title="$t('component.deviceDataModel.DataFrom')">
        <a-form layout="inline" :label-col="{span:8}" :wrapper-col="{span:16}">
          <a-form-item :label="$t('component.deviceDataModel.DataFrom')">
            <a-select :dropdownStyle="{'z-index':9999999}" style="width: 200px" @change="changeDataFromType">
            </a-select>
          </a-form-item>
          <template v-if="2==fromType">
            <a-form-item :label="$t('displayConfig.Properties.ComponentBandDevice')">
              <a-tree-select show-search="" tree-node-filter-prop="title" :dropdown-style="{'z-index':9999999,maxHeight:'400px',overflow:'auto'}" :tree-data="deviceTreeData" :replace-fields="{value:'key',title:'text'}" placeholder="Please select" tree-default-expand-all="" style="width: 200px" @select="SelectDevice">
              </a-tree-select>
            </a-form-item>
          </template>
          <template v-else>
          </template>
          <template v-if="1==fromType">
            <a-form-item :label="$t('component.deviceDataModel.selectDeviceType')">
              <a-select :dropdownStyle="{'z-index':9999999}" style="width: 230px" @change="changeDeviceType">
              </a-select>
            </a-form-item>
          </template>
          <template v-else>
          </template>
        </a-form>
      </a-card>
    </div>
    <a-spin :spinning="messageShowLoad" style="min-height: 300px">
      <div style="margin: 6px; z-index: 9001">
        <a-layout>
          <template v-if="1==fromType&&6!=DeviceType&&7!=DeviceType">
            <a-layout-sider :bodyStyle="{padding:'2px'}" :panelStyle="{width:'200px',minWidth:'100px'}" style="background: #fff">
              <a-card size="small" :hoverable="true" :title="$t('component.deviceDataModel.DataModelList')" style="max-height: 400px">
                <a-directory-tree :treeData="modelList" :replace-fields="{key:'uuid',title:'text'}" style="max-height: 340px; overflow-y: auto" @select="changeDeviceModel">
                </a-directory-tree>
              </a-card>
            </a-layout-sider>
          </template>
          <template v-else>
          </template>
          <a-layout-content :bodyStyle="{padding:'2px','min-height':'300px'}" :panelStyle="{width:1==fromType&&6!=DeviceType&&7!=DeviceType?'500px':'700px',height:'100%',minWidth:'100px'}" style="background: #fff">
            <a-table row-key="uuid" :customRow="rowClick" :columns="columns" size="small" :rowClassName="setRowClassName" :data-source="dataSource" :pagination="pagination" :scroll="{y:340,x:0}">
              <template v-for="(vforEvent, vforEvent2) in columns">
                <template>
                  <span :key="vforEvent2">
                    {{ $t(vforEvent.slotName) }}</span>
                  </template>
                </template>
                <template #name="slotScope">
                  {{ " "+$t(slotScope)+" " }}</template>
                  <template #filterDropdown="slotScope">
                    <div style="padding: 8px">
                      <a-input :placeholder="'Search '.concat(slotScope.column.dataIndex)" :value="(slotScope.selectedKeys || [])[0]" v-ant-ref="function(vantrefEvent){return searchInput=vantrefEvent;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(changeEvent) => (slotScope.setSelectedKeys([changeEvent.target.value]))" @pressEnter="() => (handleSearch(slotScope.selectedKeys, slotScope.confirm, slotScope.column.dataIndex))">
                      </a-input>
                      <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(slotScope.selectedKeys, slotScope.confirm, slotScope.column.dataIndex))">
                        {{ " "+$t("readData.Search")+" " }}</a-button>
                        <a-button size="small" style="width: 90px" @click="() => (handleReset(slotScope.clearFilters))">
                          {{ " "+$t("readData.Reset")+" " }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotScope">
                        <a-icon :style="{color:slotScope?'#108ee9':void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #customRender="slotScope">
                        <template v-if="searchText&&searchedColumn==='name'">
                          <span>
                            <template v-for="(vforEvent3, vforEvent4) in slotScope.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
                              <template v-if="vforEvent3.toLowerCase()===searchText.toLowerCase()">
                                <mark :key="vforEvent4" class="highlight">
                                  {{ $t(vforEvent3) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(vforEvent3) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ " "+$t(slotScope)+" " }}</template>
                            </template>
                          </a-table>
                        </a-layout-content>
                      </a-layout>
                    </div>
                  </a-spin>
                  <a-divider>
                  </a-divider>
                  <div class="dialog-button">
                    <a-button key="submit" type="primary" @click="onSelectData">
                      {{ " "+$t("component.deviceDataModel.submit")+" " }}</a-button>
                      <a-button key="back" style="margin-left: 10px" @click="handleCancel">
                        {{ " "+$t("component.deviceDataModel.cancel")+" " }}</a-button>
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
<style src="@legacy-styles/chunks/chunk-601ec172.css"></style>
