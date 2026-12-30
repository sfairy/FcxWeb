<template>
<div ref="&quot;dataModel&quot;">
  <a-modal :visible="dataModelDialog" :zIndex="modalZIndex||void 0" width="800px" :bodyStyle="{&quot;min-height&quot;:&quot;500px&quot;}" footer="" :title="$t(&quot;component.deviceDataModel.title&quot;)" v-drag-modal="" @cancel="(event341) => { dataModelDialog=false; }">
    <div style="margin: 6px">
      <a-card size="small" :title="$t(&quot;component.deviceDataModel.DataFrom&quot;)">
        <a-form layout="inline" :label-col="{span:8}" :wrapper-col="{span:16}">
          <a-form-item :label="$t(&quot;component.deviceDataModel.DataFrom&quot;)">
            <a-select :dropdownStyle="{&quot;z-index&quot;:9999999}" style="width: 200px" @change="changeDataFromType">
            </a-select>
          </a-form-item>
          <template v-if="2==fromType">
            <a-form-item :label="$t(&quot;displayConfig.Properties.ComponentBandDevice&quot;)">
              <a-tree-select show-search="" tree-node-filter-prop="title" :dropdown-style="{&quot;z-index&quot;:9999999,maxHeight:&quot;400px&quot;,overflow:&quot;auto&quot;}" :tree-data="deviceTreeData" :replace-fields="{value:&quot;key&quot;,title:&quot;text&quot;}" placeholder="Please select" tree-default-expand-all="" style="width: 200px" @select="SelectDevice">
              </a-tree-select>
            </a-form-item>
          </template>
          <template v-else>
          </template>
          <template v-if="1==fromType">
            <a-form-item :label="$t(&quot;component.deviceDataModel.selectDeviceType&quot;)">
              <a-select :dropdownStyle="{&quot;z-index&quot;:9999999}" style="width: 230px" @change="changeDeviceType">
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
            <a-layout-sider :bodyStyle="{padding:&quot;2px&quot;}" :panelStyle="{width:&quot;200px&quot;,minWidth:&quot;100px&quot;}" style="background: #fff">
              <a-card size="small" :hoverable="true" :title="$t(&quot;component.deviceDataModel.DataModelList&quot;)" style="max-height: 400px">
                <a-directory-tree :treeData="modelList" :replace-fields="{key:&quot;uuid&quot;,title:&quot;text&quot;}" style="max-height: 340px; overflow-y: auto" @select="changeDeviceModel">
                </a-directory-tree>
              </a-card>
            </a-layout-sider>
          </template>
          <template v-else>
          </template>
          <a-layout-content :bodyStyle="{padding:&quot;2px&quot;,&quot;min-height&quot;:&quot;300px&quot;}" :panelStyle="{width:1==fromType&&6!=DeviceType&&7!=DeviceType?&quot;500px&quot;:&quot;700px&quot;,height:&quot;100%&quot;,minWidth:&quot;100px&quot;}" style="background: #fff">
            <a-table row-key="uuid" :customRow="rowClick" :columns="columns" size="small" :rowClassName="setRowClassName" :data-source="dataSource" :pagination="pagination" :scroll="{y:340,x:0}">
              <template v-for="(event383, event384) in columns">
                <template>
                  <span :key="event384">
                    {{ $t(event383.slotName) }}</span>
                  </template>
                </template>
                <template #name="slotProps">
                  {{ " "+$t(slotProps)+" " }}</template>
                  <template #filterDropdown="slotProps">
                    <div style="padding: 8px">
                      <a-input :placeholder="&quot;Search &quot;.concat(value358.dataIndex)" :value="value355[0]" v-ant-ref="function(event365){return searchInput=event365;}" style="width: 188px; margin-bottom: 8px; display: block" @change="(event367) => (value354(event367.target.value?[event367.target.value]:[]))" @pressEnter="() => (handleSearch(value355,value356,dataIndex))">
                      </a-input>
                      <a-button type="primary" icon="search" size="small" style="width: 90px; margin-right: 8px" @click="() => (handleSearch(value355,value356,dataIndex))">
                        {{ " "+$t("readData.Search")+" " }}</a-button>
                        <a-button size="small" style="width: 90px" @click="() => (handleReset(value357))">
                          {{ " "+$t("readData.Reset")+" " }}</a-button>
                        </div>
                      </template>
                      <template #filterIcon="slotProps">
                        <a-icon :style="{color:slotProps?&quot;#108ee9&quot;:void 0}" type="search">
                        </a-icon>
                      </template>
                      <template #customRender="slotProps">
                        <template v-if="searchText&&searchedColumn===slotMeta.dataIndex">
                          <span>
                            <template v-for="(event379, event380) in slotProps.toString().split(new RegExp(&quot;(?<=&quot;.concat(searchText,&quot;)|(?=&quot;).concat(searchText,&quot;)&quot;),&quot;i&quot;))">
                              <template v-if="event379.toLowerCase()===searchText.toLowerCase()">
                                <mark :key="event380" class="highlight">
                                  {{ $t(event379) }}</mark>
                                </template>
                                <template v-else>
                                  {{ $t(event379) }}</template>
                                </template>
                              </span>
                            </template>
                            <template v-else>
                              {{ " "+$t(slotProps)+" " }}</template>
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

<script>import * as module_192 from "@/constants/modules/600d.js";
import * as module_193 from "@/api/services/52ae.js";
import * as module_194 from "@/constants/modules/1d40.js";
import * as module_196 from "@/utils/modules/2877.js";
import * as __inline_41fe from "@/constants/modules/41fe.js";
import * as __inline_52ae from "@/api/services/52ae.js";
import * as __inline_89fe from "@/constants/modules/89fe.js";
import * as __inline_72cf from "@/constants/modules/72cf.js";
export default {
  name: "deviceDataModel",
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
};</script>
<style src="@/styles/chunks/chunk-601ec172.css"></style>
