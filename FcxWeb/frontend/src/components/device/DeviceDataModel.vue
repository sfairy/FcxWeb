<template>

<div ref="__ref_dataModel">
  <a-modal :open="dataModelDialog" :zIndex="modalZIndex||void 0" width="800px" :bodyStyle="{'min-height':'500px'}" :footer="null" :title="$t('component.deviceDataModel.title')" v-drag-modal @cancel="(event) => { dataModelDialog=false; }">
    <div class="u-margin-6px">
      <a-card size="small" :title="$t('component.deviceDataModel.DataFrom')">
        <a-form layout="inline" :label-col="{span:8}" :wrapper-col="{span:16}">
          <a-form-item :label="$t('component.deviceDataModel.DataFrom')">
            <a-select class="u-width-200px" :dropdownStyle="{'z-index':9999999}" @change="changeDataFromType">
              <template :key="index" v-for="(item, index) in FromList">
                <a-select-option :value="item.value" >
                  {{ $t(item.title) }}</a-select-option>
                </template>
              </a-select>
            </a-form-item>
            <template v-if="2==fromType">
              <a-form-item :label="$t('displayConfig.Properties.ComponentBandDevice')">
                <a-tree-select class="u-width-200px" show-search="" tree-node-filter-prop="title" popup-class-name="tree-dropdown-scroll-400-z9999999" :tree-data="deviceTreeData" :field-names="{value:'key',title:'text'}" placeholder="Please select" tree-default-expand-all="" @select="SelectDevice">
                </a-tree-select>
              </a-form-item>
            </template>
            <template v-if="1==fromType">
              <a-form-item :label="$t('component.deviceDataModel.selectDeviceType')">
                <a-select class="u-width-230px" :dropdownStyle="{'z-index':9999999}" @change="changeDeviceType">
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
        <a-spin class="u-min-height-300px" :spinning="messageShowLoad">
          <div class="u-margin-6px-z-index-9001">
            <a-layout>
              <template v-if="1==fromType&amp;&amp;6!=DeviceType&amp;&amp;7!=DeviceType">
                <a-layout-sider class="u-background-fff" :bodyStyle="{padding:'2px'}" :panelStyle="{width:'200px',minWidth:'100px'}">
                  <a-card class="u-max-height-400px" size="small" :hoverable="true" :title="$t('component.deviceDataModel.DataModelList')">
                    <a-directory-tree class="u-max-height-340px-overflow-y-auto" :treeData="modelList" :field-names="{key:'uuid',title:'text'}" @select="changeDeviceModel">
                    </a-directory-tree>
                  </a-card>
                </a-layout-sider>
              </template>
              <a-layout-content class="u-background-fff" :bodyStyle="{padding:'2px','min-height':'300px'}" :panelStyle="{width:1==fromType&amp;&amp;6!=DeviceType&amp;&amp;7!=DeviceType?'500px':'700px',height:'100%',minWidth:'100px'}">
                <a-table row-key="uuid" :customRow="rowClick" :columns="columns" size="small" :rowClassName="setRowClassName" :data-source="dataSource" :pagination="pagination" :scroll="{y:340,x:0}">
                  <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
                    <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;name&quot;) || column.key === &quot;name&quot; || column.dataIndex === &quot;name&quot; || column.slotName === &quot;name&quot;">
                      {{ $t(text) }}          </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;customRender&quot;) || column.key === &quot;customRender&quot; || column.dataIndex === &quot;customRender&quot; || column.slotName === &quot;customRender&quot;">
                            <template v-if="searchText&amp;&amp;searchedColumn===column.dataIndex">
                              <span>
                                <template v-for="(item, index) in text.toString().split(new RegExp('(?<='.concat(searchText,')|(?=').concat(searchText,')'),'i'))">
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
                                  {{ $t(text) }}</template>
                                          </template>
                    </template>
                      <template #filterDropdown="{ setSelectedKeys, selectedKeys, confirm, clearFilters, column }">
                        <div class="u-padding-8px">
                          <a-input class="u-width-188px-margin-bottom-8px-display-block" :placeholder="'Search '.concat(column.dataIndex)" :value="selectedKeys[0]" v-ant-ref="function(value){return searchInput=value;}" @change="(event) => { return setSelectedKeys(event.target.value?[event.target.value]:[]); }" @pressEnter="handleSearch(selectedKeys,confirm,column.dataIndex)">
                          </a-input>
                          <a-button class="u-width-90px-margin-right-8px" type="primary" icon="search" size="small" @click="handleSearch(selectedKeys,confirm,column.dataIndex)">
                            {{ $t('readData.Search') }}</a-button>
                            <a-button class="u-width-90px" size="small" @click="handleReset(clearFilters)">
                              {{ $t('readData.Reset') }}</a-button>
                            </div>
                          </template>
                          <template #filterIcon="filtered">
                            <AppIcon :class="{'is-active-color':filtered}" name="search">
                            </AppIcon>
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
                          <a-button class="u-margin-left-10px" key="back" @click="handleCancel">
                            {{ $t('component.deviceDataModel.cancel') }}</a-button>
                          </div>
                        </a-modal>
                      </div>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import * as monitorApi from "@/api/services/MonitorApi";
import * as snmpApi from "@/api/services/SnmpApi";
import * as systemApi from "@/api/services/SystemApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
defineOptions({ name: "deviceDataModel" });
const __propsDecl = defineProps({
  modalZIndex: {
    type: Number,
    default: void 0
  }
});
const __emitDecl = defineEmits(["onSelectDataModel"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_form = ref(null);
const form = createLegacyForm({ formRef: __form_ref_form }) as unknown as Record<string, DynamicValue>;
const __ref_dataModel = ref(null);
const modalZIndex = computed(() => __propsDecl["modalZIndex"]);
const dataModelDialog = ref(undefined);
const visible = ref(undefined);
const pageSize = ref(undefined);
const DeviceType = ref(undefined);
const searchText = ref(undefined);
const searchedColumn = ref(undefined);
const selectedRowsIndex = ref(undefined);
const selectNodeInfo = ref(undefined);
const rowSelection = ref(undefined);
const pagination = ref(undefined);
const selectDataModelUUid = ref(undefined);
const pagePosition = ref(undefined);
const pageOptions = ref(undefined);
const columns = ref(undefined);
const deviceTreeData = ref(undefined);
const fromType = ref(undefined);
const FromList = ref(undefined);
const deviceName = ref(undefined);
const modelList = ref(undefined);
const dataSource = ref(undefined);
const IsDevice = ref(undefined);
const DeviceSN = ref(undefined);
const messageShowLoad = ref(undefined);
const supportDeviceList = ref(undefined);
const selectionDataInfo = ref(undefined);
const searchInput = ref(undefined);
function setRowClassName(fieldValue2, fieldValue) {
  return state.selectedRowsIndex == fieldValue ? "clickRowStyle" : "";
}
function rowClick(entryValue, dataValue) {
  return {
    on: {
      click: function () {
        state.selectionDataInfo = entryValue;
        state.selectedRowsIndex = dataValue;
      },
      dblclick: function () {
        state.selectionDataInfo = entryValue;
        state.selectedRowsIndex = dataValue;
      }
    }
  };
}
function handleSearch(optionValue, inputValue, resultValue) {
  inputValue();
  state.searchText = optionValue[0];
  state.searchedColumn = resultValue;
}
function handleReset(selectedValue) {
  selectedValue();
  state.searchText = "";
}
function onDataTableSelect(recordData, cellValue, rowValue) {
  if (cellValue) state.selectDataTableUuid.push(recordData.uuid);else {
    var findDataTableSelectIndexValue = state.findDataTableSelectIndex(recordData.uuid);
    -1 != findDataTableSelectIndexValue && state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
  }
}
function onDataTableSelectAll(payloadValue, lengthValue, lengthValue2) {
  if (payloadValue) for (var numericValue = 0; numericValue < lengthValue.length; numericValue++) {
    -1 == state.findDataTableSelectIndex(lengthValue[numericValue].uuid) && state.selectDataTableUuid.push(lengthValue[numericValue].uuid);
  } else for (var numericValue2 = 0; numericValue2 < lengthValue2.length; numericValue2++) {
    var findDataTableSelectIndexValue = state.findDataTableSelectIndex(lengthValue2[numericValue2].uuid);
    -1 != findDataTableSelectIndexValue && state.selectDataTableUuid.splice(findDataTableSelectIndexValue, 1);
  }
}
function getRealData(fieldValue) {
    var uuidRecord: Record<string, DynamicValue> = {
      uuid: fieldValue,
      IsRemoveGW: state.selectNodeInfo.IsRemoteGw,
      ProjectUuid: state.selectNodeInfo.ProjectUUID
    };
  state.dataSource = [];
  state.messageShowLoad = true;
  state.getReadDataResponse = false;
  monitorApi.fetchMonitorRealData(uuidRecord).then(function (response?: DynamicValue) {
    if (state.getReadDataResponse = true, state.messageShowLoad = false, isSuccessCode(response.data.code)) for (var numericValue = 0; numericValue < response.data.realData.length; numericValue++) {
      var resultRecord: DynamicValue = {};
      resultRecord.id = numericValue.toString();
      resultRecord.name = response.data.realData[numericValue].name;
      resultRecord.uuid = response.data.realData[numericValue].mduid;
      resultRecord.unit = response.data.realData[numericValue].unit;
      state.dataSource.push(resultRecord);
      resultRecord = {};
    }
  });
}
function GetSystemData(fieldValue) {
    var uuidRecord = {
      uuid: fieldValue
    };
  state.dataSource = [];
  state.messageShowLoad = true;
  state.getReadDataResponse = false;
  systemApi.getSystemDataModel(uuidRecord).then(function (response) {
    if (state.getReadDataResponse = true, state.messageShowLoad = false, isSuccessCode(response.data.code)) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
      var resultRecord = {};
      resultRecord.id = numericValue.toString();
      resultRecord.name = response.data.list[numericValue].name;
      resultRecord.uuid = response.data.list[numericValue].uuid;
      resultRecord.unit = response.data.list[numericValue].unit;
      state.dataSource.push(resultRecord);
      resultRecord = {};
    }
  });
}
function GetDataModelData(fieldValue) {
    var entityRecord: Record<string, DynamicValue> = {
      type: fieldValue
    };
  state.dataSource = [];
  state.messageShowLoad = true;
  state.getReadDataResponse = false;
  systemApi.getDataModelData(entityRecord).then(function (response) {
    if (state.getReadDataResponse = true, state.messageShowLoad = false, isSuccessCode(response.data.code)) for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
      var resultRecord = {};
      resultRecord.id = numericValue.toString();
      resultRecord.name = response.data.list[numericValue].name;
      resultRecord.uuid = response.data.list[numericValue].uuid;
      resultRecord.unit = response.data.list[numericValue].unit;
      state.dataSource.push(resultRecord);
      resultRecord = {};
    }
  });
}
function getMonitorTree() {
  state.deviceTreeData = [];
  monitorApi.monitorTree().then(function (response) {
    isSuccessCode(response.data.code) && (state.deviceTreeData = null == response.data.list ? [] : response.data.list);
  });
}
function getDeviceDataModel(fieldValue) {
  var muidRecord: Record<string, DynamicValue> = {
    muid: void 0 === fieldValue ? "" : fieldValue,
    type: state.DeviceType
  };
  state.dataSource = [];
  state.messageShowLoad = true;
  snmpApi.snmpmodelgetmibsForDevice(muidRecord).then(function (response) {
    if (state.messageShowLoad = false, null != response.data.mibs && response.data.mibs.length > 0) {
      for (var resultRecord = {}, numericValue = 0; numericValue < response.data.mibs.length; numericValue++) {
        resultRecord.id = numericValue.toString();
        resultRecord.name = response.data.mibs[numericValue].name;
        resultRecord.uuid = response.data.mibs[numericValue].uuid;
        resultRecord.unit = response.data.mibs[numericValue].unit;
        state.dataSource.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function changeDataFromType(fieldValue) {
  state.dataSource = [];
  state.fromType = fieldValue;
  fieldValue == 2 ? (state.IsDevice = true, state.getMonitorTree()) : fieldValue == 1 ? state.IsDevice = false : fieldValue == 3 && state.GetSystemData();
}
function changeDeviceType(fieldValue) {
  state.dataSource = [];
  state.IsDevice = false;
  state.DeviceSN = "";
  state.DeviceType = fieldValue;
  fieldValue != 6 && fieldValue != 7 ? state.getModelList() : state.GetDataModelData(fieldValue);
}
function getModelList() {
  state.modelList = [];
  var entityRecord = {
    type: state.DeviceType
  };
  snmpApi.snmpmodellist(entityRecord).then(function (response) {
    var resultRecord = {};
    if (null != response.data.list) {
      for (var numericValue = 0; numericValue < response.data.list.length; numericValue++) {
        resultRecord.id = numericValue;
        resultRecord.uuid = response.data.list[numericValue].uuid;
        resultRecord.text = response.data.list[numericValue].name;
        state.modelList.push(resultRecord);
        resultRecord = {};
      }
    }
  });
}
function getSupportDevice() {
  monitorApi.supportDevice().then(function (response) {
    state.supportDeviceList = null == response.data.list ? [] : response.data.list;
    var entityRecord = {
      type: 6,
      name: state.$t("component.deviceDataModel.SystemVar")
    };
    state.supportDeviceList.push(entityRecord);
    var entityRecord2 = {
      type: 7,
      name: state.$t("device.CustomDevice")
    };
    state.supportDeviceList.push(entityRecord2);
  });
}
function selectData(fieldValue) {

}
function SelectDevice(fieldValue, $optionsValue) {
  state.deviceName = $optionsValue.$options.propsData.title;
  state.IsDevice = true;
  state.dataSource = [];
  state.DeviceSN = fieldValue;
  state.selectNodeInfo = $optionsValue.$options.propsData.dataRef.value;
  state.getRealData(fieldValue);
}
function changeDeviceModel(fieldValue, fieldValue2) {
  state.dataSource = [];
  state.selectDataModelUUid = fieldValue[0];
  state.getDeviceDataModel(fieldValue[0]);
}
function handleCancel() {
  state.dataModelDialog = false;
}
function showDataModal() {
  state.selectedRowsIndex = -1;
  state.dataModelDialog = true;
  state.visible = true;
}
function onSelectData() {
  -1 != state.selectedRowsIndex ? (state.IsDevice ? (state.selectionDataInfo.DeviceName = state.deviceName, state.selectionDataInfo.IsDevice = true, state.selectionDataInfo.DeviceSN = state.DeviceSN) : (state.selectionDataInfo.DeviceType = state.DeviceType, state.selectionDataInfo.IsDevice = false, state.selectionDataInfo.DeviceSN = ""), state.fromType != 1 ? (state.selectionDataInfo.DeviceType = -1, state.selectionDataInfo.selectDataModelUUid = "") : (state.selectionDataInfo.selectDataModelUUid = state.selectDataModelUUid, state.selectionDataInfo.DeviceType = state.DeviceType), state.selectionDataInfo.name = state.$t(state.selectionDataInfo.name), state.$emit("onSelectDataModel", state.selectionDataInfo), state.dataModelDialog = false) : message.error(state.$t("component.deviceDataModel.SelectError"), 3);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
  get searchInput() {return searchInput.value;},
  set searchInput(v: DynamicValue) {searchInput.value = v;},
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
const refsList: Record<string, DynamicValue> = { "dataModel": __ref_dataModel };
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
dataModelDialog.value = false;
visible.value = false;
pageSize.value = 10;
DeviceType.value = -1;
searchText.value = "";
searchedColumn.value = "";
selectedRowsIndex.value = -1;
selectNodeInfo.value = {};
rowSelection.value = {
  onSelect: state.onDataTableSelect,
  onSelectAll: state.onDataTableSelectAll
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
  onFilterDropdownOpenChange: function (itemValue?: DynamicValue) {
    itemValue && setTimeout(function () {
      state.searchInput.focus();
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
onMounted(function () {
  state.fromType == 2 && state.getMonitorTree();
  state.getSupportDevice();
});
defineExpose(state);</script>
<style src="@/styles/components/devicedatamodel.css"></style>
