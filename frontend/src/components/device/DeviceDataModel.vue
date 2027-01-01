<template>

<div ref="__ref_dataModel">
  <a-modal :open="dataModelDialog" :zIndex="modalZIndex||void 0" width="800px" :bodyStyle="{'min-height':'500px'}" :footer="null" :title="$t('component.deviceDataModel.title')" v-drag-modal @cancel="(event) => { dataModelDialog=false; }">
    <div style="margin: 6px">
      <a-card size="small" :title="$t('component.deviceDataModel.DataFrom')">
        <a-form layout="inline" :label-col="{span:8}" :wrapper-col="{span:16}">
          <a-form-item :label="$t('component.deviceDataModel.DataFrom')">
            <a-select style="width: 200px" :dropdownStyle="{'z-index':9999999}" @change="changeDataFromType">
              <template :key="index" v-for="(item, index) in FromList">
                <a-select-option :value="item.value" >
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
                  <template :key="index" v-for="(item, index) in supportDeviceList">
                    <a-select-option :value="item.type" >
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
                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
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
                            <AppIcon :style="{color:slotScope?'#108ee9':void 0}" name="search">
                            </AppIcon>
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as monitorApi from "@/api/services/MonitorApi";
import * as snmpApi from "@/api/services/SnmpApi";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "deviceDataModel" });
const __propsDecl = defineProps({
  modalZIndex: {
    type: Number,
    default: void 0
  }
});
const __emitDecl = defineEmits(["onSelectDataModel"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_form = __ref(null);
const form = __createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __ref_dataModel = __ref(null);
const modalZIndex = __computed(() => __propsDecl["modalZIndex"]);
const dataModelDialog = __ref(undefined);
const visible = __ref(undefined);
const pageSize = __ref(undefined);
const DeviceType = __ref(undefined);
const searchText = __ref(undefined);
const searchedColumn = __ref(undefined);
const selectedRowsIndex = __ref(undefined);
const selectNodeInfo = __ref(undefined);
const rowSelection = __ref(undefined);
const pagination = __ref(undefined);
const selectDataModelUUid = __ref(undefined);
const pagePosition = __ref(undefined);
const pageOptions = __ref(undefined);
const columns = __ref(undefined);
const deviceTreeData = __ref(undefined);
const fromType = __ref(undefined);
const FromList = __ref(undefined);
const deviceName = __ref(undefined);
const modelList = __ref(undefined);
const dataSource = __ref(undefined);
const IsDevice = __ref(undefined);
const DeviceSN = __ref(undefined);
const messageShowLoad = __ref(undefined);
const supportDeviceList = __ref(undefined);
const selectionDataInfo = __ref(undefined);
function setRowClassName(currentValue, fieldValue) {
  return sfcVm.selectedRowsIndex == fieldValue ? "clickRowStyle" : "";
}
function rowClick(entryValue, dataValue) {
  var componentInstanceSecondary = sfcVm;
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
}
function handleSearch(optionValue, inputValue, resultValue) {
  inputValue();
  sfcVm.searchText = optionValue[0];
  sfcVm.searchedColumn = resultValue;
}
function handleReset(selectedValue) {
  selectedValue();
  sfcVm.searchText = "";
}
function onDataTableSelect(recordData, cellValue, rowValue) {
  if (cellValue) sfcVm.selectDataTableUuid.push(recordData.uuid);else {
    var findDataTableSelectIndexValue = sfcVm.findDataTableSelectIndex(recordData.uuid);
    -1 != findDataTableSelectIndexValue && sfcVm.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
  }
}
function onDataTableSelectAll(payloadValue, lengthValue, lengthValueSecondary) {
  if (payloadValue) for (var numericValue = 0; numericValue < lengthValue.length; numericValue++) {
    -1 == sfcVm.findDataTableSelectIndex(lengthValue[numericValue].uuid) && sfcVm.selectDataTableUuid.push(lengthValue[numericValue].uuid);
  } else for (var numericValueSecondary = 0; numericValueSecondary < lengthValueSecondary.length; numericValueSecondary++) {
    var findDataTableSelectIndexValueSecondary = sfcVm.findDataTableSelectIndex(lengthValueSecondary[numericValueSecondary].uuid);
    -1 != findDataTableSelectIndexValueSecondary && sfcVm.selectDataTableUuid.splice(findDataTableSelectIndexValueSecondary, 1);
  }
}
function getRealData(fieldValueSecondary) {
  var componentInstanceTertiary = sfcVm,
    uuidRecord: Record<string, DynamicValue> = {
      uuid: fieldValueSecondary,
      IsRemoveGW: sfcVm.selectNodeInfo.IsRemoteGw,
      ProjectUuid: sfcVm.selectNodeInfo.ProjectUUID
    };
  sfcVm.dataSource = [];
  sfcVm.messageShowLoad = true;
  sfcVm.getReadDataResponse = false;
  monitorApi.fetchMonitorRealData(uuidRecord).then(function (response?: DynamicValue) {
    if (componentInstanceTertiary.getReadDataResponse = true, componentInstanceTertiary.messageShowLoad = false, response.data.code == 0) for (var numericValueTertiary = 0; numericValueTertiary < response.data.realData.length; numericValueTertiary++) {
      var resultRecord: DynamicValue = {};
      resultRecord.id = numericValueTertiary.toString();
      resultRecord.name = response.data.realData[numericValueTertiary].name;
      resultRecord.uuid = response.data.realData[numericValueTertiary].mduid;
      resultRecord.unit = response.data.realData[numericValueTertiary].unit;
      componentInstanceTertiary.dataSource.push(resultRecord);
      resultRecord = {};
    }
  });
}
function GetSystemData(fieldValueTertiary) {
  var componentInstanceQuaternary = sfcVm,
    uuidRecordSecondary: Record<string, DynamicValue> = {
      uuid: fieldValueTertiary
    };
  sfcVm.dataSource = [];
  sfcVm.messageShowLoad = true;
  sfcVm.getReadDataResponse = false;
  systemApi.getSystemDataModel(uuidRecordSecondary).then(function (responseSecondary?: DynamicValue) {
    if (componentInstanceQuaternary.getReadDataResponse = true, componentInstanceQuaternary.messageShowLoad = false, responseSecondary.data.code == 0) for (var numericValueQuaternary = 0; numericValueQuaternary < responseSecondary.data.list.length; numericValueQuaternary++) {
      var resultRecordSecondary: DynamicValue = {};
      resultRecordSecondary.id = numericValueQuaternary.toString();
      resultRecordSecondary.name = responseSecondary.data.list[numericValueQuaternary].name;
      resultRecordSecondary.uuid = responseSecondary.data.list[numericValueQuaternary].uuid;
      resultRecordSecondary.unit = responseSecondary.data.list[numericValueQuaternary].unit;
      componentInstanceQuaternary.dataSource.push(resultRecordSecondary);
      resultRecordSecondary = {};
    }
  });
}
function GetDataModelData(fieldValueQuaternary) {
  var componentInstanceQuinary = sfcVm,
    entityRecord: Record<string, DynamicValue> = {
      type: fieldValueQuaternary
    };
  sfcVm.dataSource = [];
  sfcVm.messageShowLoad = true;
  sfcVm.getReadDataResponse = false;
  systemApi.getDataModelData(entityRecord).then(function (responseTertiary?: DynamicValue) {
    if (componentInstanceQuinary.getReadDataResponse = true, componentInstanceQuinary.messageShowLoad = false, responseTertiary.data.code == 0) for (var numericValueQuinary = 0; numericValueQuinary < responseTertiary.data.list.length; numericValueQuinary++) {
      var resultRecordTertiary: DynamicValue = {};
      resultRecordTertiary.id = numericValueQuinary.toString();
      resultRecordTertiary.name = responseTertiary.data.list[numericValueQuinary].name;
      resultRecordTertiary.uuid = responseTertiary.data.list[numericValueQuinary].uuid;
      resultRecordTertiary.unit = responseTertiary.data.list[numericValueQuinary].unit;
      componentInstanceQuinary.dataSource.push(resultRecordTertiary);
      resultRecordTertiary = {};
    }
  });
}
function getMonitorTree() {
  var componentInstanceSenary = sfcVm;
  sfcVm.deviceTreeData = [];
  monitorApi.monitorTree().then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 0 && (componentInstanceSenary.deviceTreeData = null == responseQuaternary.data.list ? [] : responseQuaternary.data.list);
  });
}
function getDeviceDataModel(fieldValueQuinary) {
  var muidRecord: Record<string, DynamicValue> = {
    muid: void 0 === fieldValueQuinary ? "" : fieldValueQuinary,
    type: sfcVm.DeviceType
  };
  sfcVm.dataSource = [];
  var componentInstanceSeptenary = sfcVm;
  sfcVm.messageShowLoad = true;
  snmpApi.snmpmodelgetmibsSecondary(muidRecord).then(function (responseQuinary?: DynamicValue) {
    if (componentInstanceSeptenary.messageShowLoad = false, null != responseQuinary.data.mibs && responseQuinary.data.mibs.length > 0) {
      for (var resultRecordQuaternary: DynamicValue = {}, numericValueSenary = 0; numericValueSenary < responseQuinary.data.mibs.length; numericValueSenary++) {
        resultRecordQuaternary.id = numericValueSenary.toString();
        resultRecordQuaternary.name = responseQuinary.data.mibs[numericValueSenary].name;
        resultRecordQuaternary.uuid = responseQuinary.data.mibs[numericValueSenary].uuid;
        resultRecordQuaternary.unit = responseQuinary.data.mibs[numericValueSenary].unit;
        componentInstanceSeptenary.dataSource.push(resultRecordQuaternary);
        resultRecordQuaternary = {};
      }
    }
  });
}
function changeDataFromType(fieldValueSenary) {
  sfcVm.dataSource = [];
  sfcVm.fromType = fieldValueSenary;
  fieldValueSenary == 2 ? (sfcVm.IsDevice = true, sfcVm.getMonitorTree()) : fieldValueSenary == 1 ? sfcVm.IsDevice = false : fieldValueSenary == 3 && sfcVm.GetSystemData();
}
function changeDeviceType(fieldValueSeptenary) {
  sfcVm.dataSource = [];
  sfcVm.IsDevice = false;
  sfcVm.DeviceSN = "";
  sfcVm.DeviceType = fieldValueSeptenary;
  fieldValueSeptenary != 6 && fieldValueSeptenary != 7 ? sfcVm.getModelList() : sfcVm.GetDataModelData(fieldValueSeptenary);
}
function getModelList() {
  var componentInstanceOctonary = sfcVm;
  sfcVm.modelList = [];
  var entityRecordSecondary: Record<string, DynamicValue> = {
    type: sfcVm.DeviceType
  };
  snmpApi.snmpmodellist(entityRecordSecondary).then(function (responseSenary?: DynamicValue) {
    var resultRecordQuinary: DynamicValue = {};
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
}
function getSupportDevice() {
  var componentInstanceNonary = sfcVm;
  monitorApi.supportDevice().then(function (responseSeptenary?: DynamicValue) {
    componentInstanceNonary.supportDeviceList = null == responseSeptenary.data.list ? [] : responseSeptenary.data.list;
    var entityRecordTertiary: Record<string, DynamicValue> = {
      type: 6,
      name: componentInstanceNonary.$t("component.deviceDataModel.SystemVar")
    };
    componentInstanceNonary.supportDeviceList.push(entityRecordTertiary);
    var entityRecordQuaternary: Record<string, DynamicValue> = {
      type: 7,
      name: componentInstanceNonary.$t("device.CustomDevice")
    };
    componentInstanceNonary.supportDeviceList.push(entityRecordQuaternary);
  });
}
function selectData(fieldValueOctonary) {

}
function SelectDevice(fieldValueNonary, $optionsValue) {
  sfcVm.deviceName = $optionsValue.$options.propsData.title;
  sfcVm.IsDevice = true;
  sfcVm.dataSource = [];
  sfcVm.DeviceSN = fieldValueNonary;
  sfcVm.selectNodeInfo = $optionsValue.$options.propsData.dataRef.value;
  sfcVm.getRealData(fieldValueNonary);
}
function changeDeviceModel(fieldValueDenary, fieldValueAuxiliary) {
  sfcVm.dataSource = [];
  sfcVm.selectDataModelUUid = fieldValueDenary[0];
  sfcVm.getDeviceDataModel(fieldValueDenary[0]);
}
function handleCancel() {
  sfcVm.dataModelDialog = false;
}
function showDataModal() {
  sfcVm.selectedRowsIndex = -1;
  sfcVm.dataModelDialog = true;
  sfcVm.visible = true;
}
function onSelectData() {
  -1 != sfcVm.selectedRowsIndex ? (sfcVm.IsDevice ? (sfcVm.selectionDataInfo.DeviceName = sfcVm.deviceName, sfcVm.selectionDataInfo.IsDevice = true, sfcVm.selectionDataInfo.DeviceSN = sfcVm.DeviceSN) : (sfcVm.selectionDataInfo.DeviceType = sfcVm.DeviceType, sfcVm.selectionDataInfo.IsDevice = false, sfcVm.selectionDataInfo.DeviceSN = ""), sfcVm.fromType != 1 ? (sfcVm.selectionDataInfo.DeviceType = -1, sfcVm.selectionDataInfo.selectDataModelUUid = "") : (sfcVm.selectionDataInfo.selectDataModelUUid = sfcVm.selectDataModelUUid, sfcVm.selectionDataInfo.DeviceType = sfcVm.DeviceType), sfcVm.selectionDataInfo.name = sfcVm.$t(sfcVm.selectionDataInfo.name), sfcVm.$emit("onSelectDataModel", sfcVm.selectionDataInfo), sfcVm.dataModelDialog = false) : __message.error(sfcVm.$t("component.deviceDataModel.SelectError"), 3);
}
const __state: Record<string, DynamicValue> = {
  get modalZIndex() {return modalZIndex.value;},
  get dataModelDialog() {return dataModelDialog.value;},
  set dataModelDialog(v: DynamicValue) {dataModelDialog.value = v;},
  get visible() {return visible.value;},
  set visible(v: DynamicValue) {visible.value = v;},
  get pageSize() {return pageSize.value;},
  set pageSize(v: DynamicValue) {pageSize.value = v;},
  get DeviceType() {return DeviceType.value;},
  set DeviceType(v: DynamicValue) {DeviceType.value = v;},
  get searchText() {return searchText.value;},
  set searchText(v: DynamicValue) {searchText.value = v;},
  get searchedColumn() {return searchedColumn.value;},
  set searchedColumn(v: DynamicValue) {searchedColumn.value = v;},
  get selectedRowsIndex() {return selectedRowsIndex.value;},
  set selectedRowsIndex(v: DynamicValue) {selectedRowsIndex.value = v;},
  get selectNodeInfo() {return selectNodeInfo.value;},
  set selectNodeInfo(v: DynamicValue) {selectNodeInfo.value = v;},
  get rowSelection() {return rowSelection.value;},
  set rowSelection(v: DynamicValue) {rowSelection.value = v;},
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get selectDataModelUUid() {return selectDataModelUUid.value;},
  set selectDataModelUUid(v: DynamicValue) {selectDataModelUUid.value = v;},
  get pagePosition() {return pagePosition.value;},
  set pagePosition(v: DynamicValue) {pagePosition.value = v;},
  get pageOptions() {return pageOptions.value;},
  set pageOptions(v: DynamicValue) {pageOptions.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get deviceTreeData() {return deviceTreeData.value;},
  set deviceTreeData(v: DynamicValue) {deviceTreeData.value = v;},
  get fromType() {return fromType.value;},
  set fromType(v: DynamicValue) {fromType.value = v;},
  get FromList() {return FromList.value;},
  set FromList(v: DynamicValue) {FromList.value = v;},
  get deviceName() {return deviceName.value;},
  set deviceName(v: DynamicValue) {deviceName.value = v;},
  get modelList() {return modelList.value;},
  set modelList(v: DynamicValue) {modelList.value = v;},
  get dataSource() {return dataSource.value;},
  set dataSource(v: DynamicValue) {dataSource.value = v;},
  get IsDevice() {return IsDevice.value;},
  set IsDevice(v: DynamicValue) {IsDevice.value = v;},
  get DeviceSN() {return DeviceSN.value;},
  set DeviceSN(v: DynamicValue) {DeviceSN.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get supportDeviceList() {return supportDeviceList.value;},
  set supportDeviceList(v: DynamicValue) {supportDeviceList.value = v;},
  get selectionDataInfo() {return selectionDataInfo.value;},
  set selectionDataInfo(v: DynamicValue) {selectionDataInfo.value = v;},
  get form() {return form;},
  setRowClassName: setRowClassName,
  rowClick: rowClick,
  handleSearch: handleSearch,
  handleReset: handleReset,
  onDataTableSelect: onDataTableSelect,
  onDataTableSelectAll: onDataTableSelectAll,
  getRealData: getRealData,
  GetSystemData: GetSystemData,
  GetDataModelData: GetDataModelData,
  getMonitorTree: getMonitorTree,
  getDeviceDataModel: getDeviceDataModel,
  changeDataFromType: changeDataFromType,
  changeDeviceType: changeDeviceType,
  getModelList: getModelList,
  getSupportDevice: getSupportDevice,
  selectData: selectData,
  SelectDevice: SelectDevice,
  changeDeviceModel: changeDeviceModel,
  handleCancel: handleCancel,
  showDataModal: showDataModal,
  onSelectData: onSelectData
};
const __refsList: Record<string, DynamicValue> = { "dataModel": __ref_dataModel };
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
dataModelDialog.value = false;
visible.value = false;
pageSize.value = 10;
DeviceType.value = -1;
searchText.value = "";
searchedColumn.value = "";
selectedRowsIndex.value = -1;
selectNodeInfo.value = {};
rowSelection.value = {
  onSelect: sfcVm.onDataTableSelect,
  onSelectAll: sfcVm.onDataTableSelectAll
};
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
selectDataModelUUid.value = "";
pagePosition.value = "bottom";
pageOptions.value = [{
  value: "bottom",
  text: "Bottom"
}, {
  value: "top",
  text: "Top"
}, {
  value: "both",
  text: "Both"
}];
columns.value = [{
  width: "20%",
  slotName: "readData.tableName",
  scopedSlots: {
    filterDropdown: "filterDropdown",
    filterIcon: "filterIcon",
    customRender: "customRender",
    title: "readData.tableName"
  },
  dataIndex: "name",
  onFilter: function (toLowerCaseValue?: DynamicValue, recordItem?: DynamicValue) {
    return recordItem.name.toString().toLowerCase().includes(toLowerCaseValue.toLowerCase());
  },
  onFilterDropdownVisibleChange: function (itemValue?: DynamicValue) {
    itemValue && setTimeout(function () {
      componentInstance.searchInput.focus();
    }, 0);
  }
}];
deviceTreeData.value = [];
fromType.value = 2;
FromList.value = [{
  value: 2,
  title: "component.deviceDataModel.deviceData"
}, {
  value: 1,
  title: "component.deviceDataModel.deviceModel"
}, {
  value: 3,
  title: "component.deviceDataModel.SystemData"
}];
deviceName.value = "";
modelList.value = [];
dataSource.value = [];
IsDevice.value = false;
DeviceSN.value = "";
messageShowLoad.value = false;
supportDeviceList.value = [];
selectionDataInfo.value = {};
__onMounted(function () {
  sfcVm.fromType == 2 && sfcVm.getMonitorTree();
  sfcVm.getSupportDevice();
});
defineExpose(sfcVm);</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-49f16246 .4s linear infinite;animation:nprogress-spinner-49f16246 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-49f16246{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-49f16246{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}} .ant-dropdown .ant-table-filter-dropdown{z-index:9001} .ant-divider-horizontal{margin:5px 0} .dialog-button{text-align:right} .ant-card-body{padding:1px} .ant-card-head{padding:0 10px} .clickRowStyle{background-color:#00ccff} .ant-table-thead>tr>th{padding:10px 10px;overflow-wrap:break-word} .ant-table-tbody>tr>td{padding:7px 5px;overflow-wrap:break-word} .ant-table-tbody>tr.ant-table-row:hover>td{background:none!important} .ant-table-thead>tr>th{color:#909399;font-weight:500;text-align:left;-webkit-transition:background .3s ease;transition:background .3s ease} .ant-modal-body{padding:5px} .ant-select-dropdown{z-index:900000}#DataGrid .datagrid-field-td{display:none}#DataGrid .datagrid-header{border-style:unset}
</style>
