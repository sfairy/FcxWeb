<template>

<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="showAddModal">
      {{ $t('account.settings.roleManager.addRole') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin style="padding: 1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
        <a-table rowKey="RoleId" :pagination="pagination" :columns="columns" :data-source="roleList">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #RoleId="slotScope">
              <div>
                <a-tag :color="getRoleColor(slotScope)">
                  {{ slotScope }}</a-tag>
                </div>
              </template>
              <template #action="slotScope, slotData">
                <div>
                  <a @click="showPermissionModal(slotData)">
                    <AppIcon name="safety">
                    </AppIcon>
                    {{ $t('account.settings.roleManager.permission') }}</a>
                    <a-divider type="vertical">
                    </a-divider>
                    <a @click="showDevicePermissionModal(slotData)">
                      <AppIcon name="cluster">
                      </AppIcon>
                      {{ $t('account.settings.roleManager.devicePermission') }}</a>
                      <a-divider type="vertical">
                      </a-divider>
                      <a @click="showEditModal(slotData)">
                        <AppIcon name="edit">
                        </AppIcon>
                        {{ $t('account.settings.roleManager.edit') }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="RoleDel(slotData)">
                          <template #icon><AppIcon style="color: red" name="question-circle-o" >
                          </AppIcon></template>
                          <a style="color: #eb2f96">
                            <AppIcon name="delete">
                            </AppIcon>
                            {{ $t('dataModel.delete') }}</a>
                          </a-popconfirm>
                        </div>
                      </template>
                    </a-table>
                  </a-spin>
                  <a-modal :title="isEdit?$t('account.settings.roleManager.editRole'):$t('account.settings.roleManager.addRole')" :open="roleModalVisible" :confirm-loading="submitLoading" @ok="handleRoleSubmit" @cancel="(event) => { roleModalVisible=false; }">
                    <a-form ref="__form_ref_roleForm" :model="roleForm.model"  layout="vertical">
                      <a-form-item :name="'RoleId'" :rules="[{required:true,message:$t('account.settings.roleManager.roleIdRequired')}]" :label="$t('account.settings.roleManager.roleId')">
                        <a-input v-model:value="roleForm.model['RoleId']" :disabled="isEdit" :placeholder="$t('account.settings.roleManager.roleIdPlaceholder')" >
                        </a-input>
                      </a-form-item>
                      <a-form-item :name="'RoleName'" :rules="[{required:true,message:$t('account.settings.roleManager.roleNameRequired')}]" :label="$t('account.settings.roleManager.roleName')">
                        <a-input v-model:value="roleForm.model['RoleName']" :placeholder="$t('account.settings.roleManager.roleNamePlaceholder')" >
                        </a-input>
                      </a-form-item>
                      <a-form-item :name="'Description'" :label="$t('account.settings.roleManager.roleDesc')">
                        <a-textarea v-model:value="roleForm.model['Description']" :placeholder="$t('account.settings.roleManager.roleDescPlaceholder')" :auto-size="{minRows:2,maxRows:4}" >
                        </a-textarea>
                      </a-form-item>
                    </a-form>
                  </a-modal>
                  <a-modal :title="$t('account.settings.roleManager.permissionConfig')+' - '+currentRole.RoleName" :open="permissionModalVisible" width="760px" :bodyStyle="{height:'620px',overflow:'hidden'}" :confirm-loading="submitLoading" @ok="handlePermissionSubmit" @cancel="(event) => { permissionModalVisible=false; }">
                    <a-spin :spinning="permissionLoading">
                      <div class="permission-block">
                        <div class="permission-title">
                          {{ $t('account.settings.roleManager.menuPermission') }}</div>
                          <div class="menu-permission-panel">
                            <div class="menu-tree-pane">
                              <a-tree :selectedKeys="selectedMenuKey?[selectedMenuKey]:[]" checkable="" :tree-data="permissionTree" :replaceFields="{title:'displayLabel',key:'value',children:'children'}" v-model:checkedKeys="checkedKeys" @select="handleMenuSelect" @check="handleMenuCheck">
                              </a-tree>
                            </div>
                            <div class="menu-operation-pane">
                              <div class="menu-operation-title">
                                {{ $t('account.settings.roleManager.operationPermission') }}</div>
                                <template v-if="selectedMenuKey">
                                  <div class="menu-operation-list">
                                    <div class="menu-operation-row">
                                      <div class="menu-operation-name" :title="getMenuLabel(selectedMenuKey)">
                                        {{ getMenuLabel(selectedMenuKey) }}</div>
                                        <a-checkbox-group class="menu-operation-group" :value="getMenuOperations(selectedMenuKey)" :options="getOperationOptions(selectedMenuKey)" @change="(event) => { return updateMenuOperations(selectedMenuKey,event); }">
                                        </a-checkbox-group>
                                      </div>
                                    </div>
                                  </template>
                                  <template v-else>
                                    <a-empty :description="$t('account.settings.roleManager.menuPermission')">
                                    </a-empty>
                                  </template>
                                </div>
                              </div>
                            </div>
                          </a-spin>
                        </a-modal>
                        <a-modal :title="$t('account.settings.roleManager.devicePermissionConfig')+' - '+currentRole.RoleName" :open="devicePermissionModalVisible" width="680px" :bodyStyle="{height:'520px',overflow:'hidden'}" :confirm-loading="devicePermissionSubmitLoading" @ok="handleDevicePermissionSubmit" @cancel="(event) => { devicePermissionModalVisible=false; }">
                          <a-spin :spinning="devicePermissionLoading">
                            <div class="permission-block device-permission-block">
                              <div class="permission-title">
                                {{ $t('account.settings.roleManager.devicePermission') }}</div>
                                <div class="device-permission-tip">
                                  {{ $t('account.settings.roleManager.devicePermissionTip') }}</div>
                                  <div class="device-tree-pane">
                                    <a-tree checkable="" :tree-data="devicePermissionTree" :replaceFields="{title:'text',key:'key',children:'children'}" :selectable="false" v-model:checkedKeys="checkedDeviceKeys" @check="handleDeviceCheck">
                                    </a-tree>
                                  </div>
                                </div>
                              </a-spin>
                            </a-modal>
                          </a-card>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { copyProperties } from "@/utils/common/collection";
import { createIterator } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as systemApi from "@/api/services/SystemApi";
import * as monitorApi from "@/api/services/MonitorApi";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "RoleManager" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
var itemList: DynamicValue[] = [{
    label: "account.settings.roleManager.menuLabels.dashboard",
    value: "/dashboard"
  }, {
    label: "account.settings.roleManager.menuLabels.dataWarehouse",
    value: "/DataWarehouse"
  }, {
    label: "account.settings.roleManager.menuLabels.deviceLibraryConfig",
    value: "/DeviceLibraryConfig"
  }, {
    label: "account.settings.roleManager.menuLabels.maintenance",
    value: "/Maintenance",
    children: [{
      label: "account.settings.roleManager.menuLabels.maintenancePlan",
      value: "/Maintenance/Plan"
    }, {
      label: "account.settings.roleManager.menuLabels.maintenanceRepair",
      value: "/Maintenance/Repair"
    }, {
      label: "account.settings.roleManager.menuLabels.maintenanceWorkOrder",
      value: "/Maintenance/WorkOrder"
    }, {
      label: "account.settings.roleManager.menuLabels.maintenanceMyWorkOrder",
      value: "/Maintenance/MyWorkOrder"
    }, {
      label: "account.settings.roleManager.menuLabels.maintenanceDeviceArchive",
      value: "/Maintenance/DeviceArchive"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.deviceModel",
    value: "/DeviceModel",
    children: [{
      label: "account.settings.roleManager.menuLabels.snmpDevice",
      value: "/DeviceModel/SnmpModel"
    }, {
      label: "account.settings.roleManager.menuLabels.modbusDevice",
      value: "/DeviceModel/ModbusModel"
    }, {
      label: "account.settings.roleManager.menuLabels.dlt645Device",
      value: "/DeviceModel/DLT645Model"
    }, {
      label: "account.settings.roleManager.menuLabels.cjt188Device",
      value: "/DeviceModel/CJT188Model"
    }, {
      label: "account.settings.roleManager.menuLabels.opcuaDevice",
      value: "/DeviceModel/OPCUAModel"
    }, {
      label: "account.settings.roleManager.menuLabels.mqttDevice",
      value: "/DeviceModel/MqttModel"
    }, {
      label: "account.settings.roleManager.menuLabels.siemensS7Device",
      value: "/DeviceModel/SiemensS7Model"
    }, {
      label: "device.OmronFinsDevice",
      value: "/DeviceModel/FinsModel"
    }, {
      label: "device.EthernetIPDevice",
      value: "/DeviceModel/EthernetIPModel"
    }, {
      label: "device.COMLIDevice",
      value: "/DeviceModel/COMLIModel"
    }, {
      label: "device.SL651Device",
      value: "/DeviceModel/SL651Model"
    }, {
      label: "account.settings.roleManager.menuLabels.iec104Device",
      value: "/DeviceModel/IEC104Model"
    }, {
      label: "account.settings.roleManager.menuLabels.iec61850Device",
      value: "/DeviceModel/IEC61850Model"
    }, {
      label: "account.settings.roleManager.menuLabels.bacnetDevice",
      value: "/DeviceModel/BACnetModel"
    }, {
      label: "account.settings.roleManager.menuLabels.restfulDevice",
      value: "/DeviceModel/RestFulModel"
    }, {
      label: "account.settings.roleManager.menuLabels.hj212Device",
      value: "/DeviceModel/HJ212Model"
    }, {
      label: "account.settings.roleManager.menuLabels.virtualDevice",
      value: "/DeviceModel/VirtualDevice"
    }, {
      label: "account.settings.roleManager.menuLabels.customData",
      value: "/DeviceModel/DeviceCustomData"
    }, {
      label: "account.settings.roleManager.menuLabels.systemData",
      value: "/DeviceModel/SystemData"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.application",
    value: "/Application"
  }, {
    label: "account.settings.roleManager.menuLabels.digitalTwin",
    value: "/DigitalTwin"
  }, {
    label: "account.settings.roleManager.menuLabels.videoManager",
    value: "/VideoManager",
    children: [{
      label: "account.settings.roleManager.menuLabels.videoScreen",
      value: "/VideoManager/videoScreen"
    }, {
      label: "account.settings.roleManager.menuLabels.videoList",
      value: "/VideoManager/videoList"
    }, {
      label: "VideoAI.modelManagement",
      value: "/VideoManager/videoAnalysis"
    }, {
      label: "VideoAlarm.menu",
      value: "/VideoManager/videoAlarms"
    }, {
      label: "account.settings.roleManager.menuLabels.gb28181Server",
      value: "/VideoManager/GB28181Server"
    }, {
      label: "account.settings.roleManager.menuLabels.gb28181Device",
      value: "/VideoManager/GB28181Device"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.realtimeAlarm",
    value: "/RealTimeAlarm"
  }, {
    label: "account.settings.roleManager.menuLabels.alarmStrategy",
    value: "/AlarmStrategy",
    children: [{
      label: "account.settings.roleManager.menuLabels.modelTrigger",
      value: "/AlarmStrategy/ModelTrigger"
    }, {
      label: "account.settings.roleManager.menuLabels.alarmRestore",
      value: "/AlarmStrategy/AlarmRestoreMask"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.taskPlan",
    value: "/TaskPlan"
  }, {
    label: "account.settings.roleManager.menuLabels.dataRecipe",
    value: "/DataRecipe"
  }, {
    label: "FlowManager.title",
    value: "/FlowManager"
  }, {
    label: "account.settings.roleManager.menuLabels.scripts",
    value: "/ISMScripts"
  }, {
    label: "account.settings.roleManager.menuLabels.aiGenerate",
    value: "/AIGenerate"
  }, {
    label: "account.settings.roleManager.menuLabels.dataPush",
    value: "/DataPush",
    children: [{
      label: "account.settings.roleManager.menuLabels.dataTemplate",
      value: "/DataPush/DataTemplete"
    }, {
      label: "account.settings.roleManager.menuLabels.iec104DataTemplate",
      value: "/DataPush/IEC104DataTemplete"
    }, {
      label: "account.settings.roleManager.menuLabels.modbusDataTemplate",
      value: "/DataPush/ModbusDataTemplete"
    }, {
      label: "account.settings.roleManager.menuLabels.interfaceManager",
      value: "/DataPush/DataInterface"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.reporting",
    value: "/Reporting",
    children: [{
      label: "account.settings.roleManager.menuLabels.alarmReport",
      value: "/Reporting/AlarmHistory"
    }, {
      label: "account.settings.roleManager.menuLabels.dataHistory",
      value: "/Reporting/DataHistory"
    }, {
      label: "account.settings.roleManager.menuLabels.diyReport",
      value: "/Reporting/DiyReport"
    }, {
      label: "account.settings.roleManager.menuLabels.reportTemplate",
      value: "/Reporting/DiyReportTemplete"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.networkCenter",
    value: "/Network",
    children: [{
      label: "account.settings.roleManager.menuLabels.network",
      value: "/Network/SystemNetwork"
    }, {
      label: "account.settings.roleManager.menuLabels.ismNetwork",
      value: "/Network/ISMNetwork"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.database",
    value: "/DataBase",
    children: [{
      label: "account.settings.roleManager.menuLabels.realtimeDatabase",
      value: "/DataBase/DbManager"
    }, {
      label: "account.settings.roleManager.menuLabels.historyDatabase",
      value: "/DataBase/HistoryManager"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.settingCenter",
    value: "/Setting",
    children: [{
      label: "account.settings.roleManager.menuLabels.accountSetting",
      value: "/Setting/Account"
    }, {
      label: "account.settings.roleManager.menuLabels.userManager",
      value: "/Setting/UserManager"
    }, {
      label: "account.settings.roleManager.menuLabels.roleManager",
      value: "/Setting/RoleManager"
    }, {
      label: "account.settings.roleManager.menuLabels.alarmNotice",
      value: "/Setting/AlarmTipsSetting"
    }, {
      label: "account.settings.roleManager.menuLabels.systemParams",
      value: "/Setting/SystemParams"
    }, {
      label: "account.settings.roleManager.menuLabels.aiConfig",
      value: "/Setting/AIConfig"
    }, {
      label: "account.settings.roleManager.menuLabels.apiToken",
      value: "/Setting/AccessToken"
    }]
  }, {
    label: "account.settings.roleManager.menuLabels.journal",
    value: "/Journal",
    children: [{
      label: "account.settings.roleManager.menuLabels.operationLog",
      value: "/Journal/OperationJournal"
    }]
  }],
  settingUserManagerRecord: Record<string, DynamicValue> = {
    "/Setting/UserManager": ["/Setting/UserAdd"],
    "/Reporting": ["/CustomReport", "/CustomReportDesigner", "/CustomReportPreview"],
    "/Reporting/DiyReportTemplete": ["/Reporting/ReportTempleteContent"],
    "/DataPush/IEC104DataTemplete": ["/DataPush/IEC104TempleteData"],
    "/DataPush/ModbusDataTemplete": ["/DataPush/ModbusTempleteData"],
    "/DeviceModel/SnmpModel": ["/DeviceModel/SnmpAdd", "/DeviceModel/SnmpDetail"],
    "/DeviceModel/ModbusModel": ["/DeviceModel/ModbusAdd", "/DeviceModel/ModbusRegister", "/DeviceModel/ModbusDetail"],
    "/DeviceModel/DLT645Model": ["/DeviceModel/DLT645ModelAdd", "/DeviceModel/DLT645ModelData", "/DeviceModel/DLT645ModelDetail"],
    "/DeviceModel/CJT188Model": ["/DeviceModel/CJT188ModelAdd", "/DeviceModel/CJT188ModelData", "/DeviceModel/CJT188ModelDetail"],
    "/DeviceModel/OPCUAModel": ["/DeviceModel/OpcuaAdd", "/DeviceModel/OpcuaNodeid", "/DeviceModel/OpcuaDetail"],
    "/DeviceModel/MqttModel": ["/DeviceModel/MqttAdd", "/DeviceModel/MqttNodeid", "/DeviceModel/MqttDetail"],
    "/DeviceModel/SiemensS7Model": ["/DeviceModel/SimS7Add", "/DeviceModel/S7DataList", "/DeviceModel/SimS7Detail"],
    "/DeviceModel/FinsModel": ["/DeviceModel/FinsModelAdd", "/DeviceModel/FinsModelData", "/DeviceModel/FinsModelDetail"],
    "/DeviceModel/EthernetIPModel": ["/DeviceModel/EthernetIPModelAdd", "/DeviceModel/EthernetIPModelData", "/DeviceModel/EthernetIPModelDetail"],
    "/DeviceModel/COMLIModel": ["/DeviceModel/COMLIModelAdd", "/DeviceModel/COMLIModelData", "/DeviceModel/COMLIModelDetail"],
    "/DeviceModel/IEC104Model": ["/DeviceModel/IEC104ModelAdd", "/DeviceModel/IEC104ModelData", "/DeviceModel/IEC104ModelDetail"],
    "/DeviceModel/IEC61850Model": ["/DeviceModel/IEC61850Add", "/DeviceModel/IEC61850Nodeid", "/DeviceModel/IEC61850Detail"],
    "/DeviceModel/BACnetModel": ["/DeviceModel/BACnetAdd", "/DeviceModel/BACnetNodeid", "/DeviceModel/BACnetDetail"],
    "/DeviceModel/RestFulModel": ["/DeviceModel/RestFulData"],
    "/DeviceModel/HJ212Model": ["/DeviceModel/HJ212Add", "/DeviceModel/HJ212Nodeid", "/DeviceModel/HJ212Detail"],
    "/DeviceModel/VirtualDevice": ["/DeviceModel/VirtualDeviceData"],
    "/DeviceModel/SystemData": ["/DeviceModel/StaticDataAdd", "/DeviceModel/StaticDataDetail"]
  };
function fromResult(itemValue?: DynamicValue) {
  for (var valueSet = new Set(itemValue), flagValue = true; flagValue;) {
    flagValue = false;
    Array.from(valueSet).forEach(function (entryItem?: DynamicValue) {
      (settingUserManagerRecord[entryItem] || []).forEach(function (entryItemSecondary?: DynamicValue) {
        valueSet.has(entryItemSecondary) || (valueSet.add(entryItemSecondary), flagValue = true);
      });
    });
  }
  return Array.from(valueSet);
}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const __form_ref_roleForm = __ref(null);
const roleForm = __createLegacyForm({ formRef: __form_ref_roleForm }) as unknown as Record<string, DynamicValue>;
const pagination = __ref(undefined);
const roleList = __ref(undefined);
const refIconLoading = __ref(undefined);
const messageShowLoad = __ref(undefined);
const submitLoading = __ref(undefined);
const roleModalVisible = __ref(undefined);
const permissionModalVisible = __ref(undefined);
const devicePermissionModalVisible = __ref(undefined);
const isEdit = __ref(undefined);
const currentRole = __ref(undefined);
const checkedKeys = __ref(undefined);
const checkedDeviceKeys = __ref(undefined);
const selectedMenuKey = __ref(undefined);
const operationPermissions = __ref(undefined);
const permissionLoading = __ref(undefined);
const devicePermissionLoading = __ref(undefined);
const devicePermissionSubmitLoading = __ref(undefined);
const permissionTree = __ref(undefined);
const allMenuPermissions = __ref(undefined);
const fullMenuPermissions = __ref(undefined);
const scopedMenuPermissions = __ref(undefined);
const menuScopeReady = __ref(undefined);
const devicePermissionTree = __ref(undefined);
const permissionLabelMap = __ref(undefined);
const columns = __ref(undefined);
function refresh() {
  sfcVm.refIconLoading = true;
  sfcVm.GetRoleList();
}
function loadMenuScope() {
  var componentInstance = sfcVm;
  componentInstance.menuScopeReady = false;
  componentInstance.fullMenuPermissions = itemList;
  systemApi.projectMenuGetPool().then(function (response?: DynamicValue) {
    var selectedValue = response.data || {},
      localValue = itemList;
    if ((selectedValue.code == 0 || selectedValue.code == 200) && selectedValue.configured && Array.isArray(selectedValue.menus) && selectedValue.menus.length > 0) {
      var resultRecord: DynamicValue = {};
      selectedValue.menus.forEach(function (entryItemTertiary?: DynamicValue) {
        resultRecord[entryItemTertiary] = true;
      });
      localValue = componentInstance.filterPermissionsByWhitelist(itemList, resultRecord);
    }
    componentInstance.scopedMenuPermissions = localValue;
    componentInstance.allMenuPermissions = localValue;
    componentInstance.permissionLabelMap = componentInstance.buildPermissionLabelMap(localValue);
    componentInstance.permissionTree = componentInstance.buildPermissionTree(localValue);
  }).catch(function () {
    componentInstance.scopedMenuPermissions = itemList;
    componentInstance.allMenuPermissions = itemList;
    componentInstance.permissionTree = componentInstance.buildPermissionTree(itemList);
  }).finally(function () {
    componentInstance.menuScopeReady = true;
  });
}
function filterPermissionsByWhitelist(currentValue, entryValue) {
  var componentInstanceSecondary = sfcVm,
    itemListSecondary: DynamicValue[] = [];
  return (currentValue || []).forEach(function (entryItemQuaternary?: DynamicValue) {
    var selectedValueSecondary = entryItemQuaternary.children && entryItemQuaternary.children.length ? componentInstanceSecondary.filterPermissionsByWhitelist(entryItemQuaternary.children, entryValue) : [];
    if (entryValue[entryItemQuaternary.value] || selectedValueSecondary.length > 0) {
      var computedValue = mergeRecords({}, entryItemQuaternary);
      entryItemQuaternary.children && entryItemQuaternary.children.length ? computedValue.children = selectedValueSecondary : delete computedValue.children;
      itemListSecondary.push(computedValue);
    }
  }), itemListSecondary;
}
function buildPermissionTree(mapValue) {
  var componentInstanceTertiary = sfcVm;
  return mapValue.map(function (entryItemQuinary?: DynamicValue) {
    return mergeRecords(mergeRecords({}, entryItemQuinary), {}, {
      displayLabel: componentInstanceTertiary.$t(entryItemQuinary.label),
      children: entryItemQuinary.children ? componentInstanceTertiary.buildPermissionTree(entryItemQuinary.children) : void 0
    });
  });
}
function buildPermissionLabelMap(forEachValue, _extraArg2, _extraArg3, _extraArg4, _extraArg5, _extraArg6, _extraArg7, _extraArg8) {
  var componentInstanceQuaternary = sfcVm,
    selectedValueTertiary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return forEachValue.forEach(function (entryItemSenary?: DynamicValue) {
    selectedValueTertiary[entryItemSenary.value] = entryItemSenary.label;
    entryItemSenary.children && entryItemSenary.children.length > 0 && componentInstanceQuaternary.buildPermissionLabelMap(entryItemSenary.children, selectedValueTertiary);
  }), selectedValueTertiary;
}
function GetRoleList() {
  var componentInstanceQuinary = sfcVm;
  componentInstanceQuinary.roleList = [];
  componentInstanceQuinary.messageShowLoad = true;
  systemApi.systemRolesList().then(function (responseSecondary?: DynamicValue) {
    responseSecondary.data.code == 0 && (componentInstanceQuinary.roleList = responseSecondary.data.list);
  }).finally(function () {
    componentInstanceQuinary.messageShowLoad = false;
    componentInstanceQuinary.refIconLoading = false;
  });
}
function getRoleColor(dataValue) {
  return ({
    Admin: "red",
    Operator: "blue",
    User: "green"
  } as Record<string, DynamicValue>)[dataValue] || "orange";
}
function showAddModal() {
  var componentInstanceSenary = sfcVm;
  sfcVm.isEdit = false;
  sfcVm.currentRole = {};
  sfcVm.roleModalVisible = true;
  __nextTick(function () {
    componentInstanceSenary.roleForm.resetFields();
  });
}
function showEditModal(roleIdValue) {
  var componentInstanceSeptenary = sfcVm;
  sfcVm.isEdit = true;
  sfcVm.currentRole = mergeRecords({}, roleIdValue);
  sfcVm.roleModalVisible = true;
  __nextTick(function () {
    componentInstanceSeptenary.roleForm.setFieldsValue({
      RoleId: roleIdValue.RoleId,
      RoleName: roleIdValue.RoleName,
      Description: roleIdValue.Description
    });
  });
}
function handleRoleSubmit() {
  var componentInstanceOctonary = sfcVm;
  sfcVm.roleForm.validateFields(function (optionValue?: DynamicValue, itemIndex?: DynamicValue) {
    if (!optionValue) {
      componentInstanceOctonary.submitLoading = true;
      var roleIdRecord: Record<string, DynamicValue> = {
        RoleId: itemIndex.RoleId,
        RoleName: itemIndex.RoleName,
        Description: itemIndex.Description || ""
      };
      (componentInstanceOctonary.isEdit ? systemApi.systemRoleEdit : systemApi.systemRoleAdd)(roleIdRecord).then(function (responseTertiary?: DynamicValue) {
        responseTertiary.data.code == 200 || responseTertiary.data.code == 0 ? (__message.success(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editSuccess") : componentInstanceOctonary.$t("account.settings.roleManager.addSuccess")), componentInstanceOctonary.roleModalVisible = false, componentInstanceOctonary.GetRoleList()) : responseTertiary.data.code == 1009 ? __message.error(componentInstanceOctonary.$t("account.settings.roleManager.roleExist")) : __message.error(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editFailed") : componentInstanceOctonary.$t("account.settings.roleManager.addFailed"));
      }).catch(function () {
        __message.error(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editFailed") : componentInstanceOctonary.$t("account.settings.roleManager.addFailed"));
      }).finally(function () {
        componentInstanceOctonary.submitLoading = false;
      });
    }
  });
}
function RoleDel(roleIdValueSecondary) {
  var componentInstanceNonary = sfcVm,
    roleIdRecordSecondary: Record<string, DynamicValue> = {
      RoleId: roleIdValueSecondary.RoleId
    };
  componentInstanceNonary.messageShowLoad = true;
  systemApi.systemRoleDel(roleIdRecordSecondary).then(function (responseQuaternary?: DynamicValue) {
    responseQuaternary.data.code == 200 || responseQuaternary.data.code == 0 ? componentInstanceNonary.GetRoleList() : responseQuaternary.data.code == 1011 ? __message.error(componentInstanceNonary.$t("account.settings.roleManager.roleUserBound")) : __message.error(componentInstanceNonary.$t("account.settings.roleManager.delFailed"));
  }).finally(function () {
    componentInstanceNonary.messageShowLoad = false;
  });
}
function showPermissionModal(roleIdValueTertiary) {
  var componentInstanceDenary = sfcVm;
  componentInstanceDenary.currentRole = mergeRecords({}, roleIdValueTertiary);
  componentInstanceDenary.checkedKeys = [];
  componentInstanceDenary.selectedMenuKey = "";
  componentInstanceDenary.operationPermissions = {};
  componentInstanceDenary.permissionModalVisible = true;
  componentInstanceDenary.permissionLoading = true;
  var selectedValueQuaternary = "Admin" === roleIdValueTertiary.RoleId ? componentInstanceDenary.fullMenuPermissions : componentInstanceDenary.scopedMenuPermissions;
  componentInstanceDenary.allMenuPermissions = selectedValueQuaternary;
  componentInstanceDenary.permissionLabelMap = componentInstanceDenary.buildPermissionLabelMap(selectedValueQuaternary);
  componentInstanceDenary.permissionTree = componentInstanceDenary.buildPermissionTree(selectedValueQuaternary);
  systemApi.systemRolePermissions({
    RoleId: roleIdValueTertiary.RoleId
  }).then(function (responseQuinary?: DynamicValue) {
    responseQuinary.data.code == 0 && (componentInstanceDenary.checkedKeys = (responseQuinary.data.permissions || []).filter(function (entryItemSeptenary?: DynamicValue) {
      return Object.prototype.hasOwnProperty.call(componentInstanceDenary.permissionLabelMap, entryItemSeptenary);
    }), componentInstanceDenary.operationPermissions = responseQuinary.data.operationPermissions || {}, componentInstanceDenary.ensureCheckedOperationPermissions(), componentInstanceDenary.selectedMenuKey = componentInstanceDenary.checkedKeys.length > 0 ? componentInstanceDenary.checkedKeys[0] : "");
  }).catch(function () {
    __message.error(componentInstanceDenary.$t("account.settings.roleManager.loadPermissionFailed"));
  }).finally(function () {
    componentInstanceDenary.permissionLoading = false;
  });
}
function handlePermissionSubmit() {
  var componentInstanceAuxiliary = sfcVm;
  componentInstanceAuxiliary.submitLoading = true;
  componentInstanceAuxiliary.ensureCheckedOperationPermissions();
  var roleIdRecordTertiary: Record<string, DynamicValue> = {
    RoleId: componentInstanceAuxiliary.currentRole.RoleId,
    Permissions: componentInstanceAuxiliary.getCheckedMenuRoutes(),
    OperationPermissions: componentInstanceAuxiliary.getCheckedOperationPermissions()
  };
  systemApi.systemRoleUpdatePermissions(roleIdRecordTertiary).then(function (responseSenary?: DynamicValue) {
    responseSenary.data.code == 200 || responseSenary.data.code == 0 ? (__message.success(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstanceAuxiliary.permissionModalVisible = false) : __message.error(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionFailed"));
  }).catch(function () {
    __message.error(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionFailed"));
  }).finally(function () {
    componentInstanceAuxiliary.submitLoading = false;
  });
}
function showDevicePermissionModal(roleIdValueQuaternary) {
  sfcVm.currentRole = mergeRecords({}, roleIdValueQuaternary);
  sfcVm.checkedDeviceKeys = [];
  sfcVm.devicePermissionTree = [];
  sfcVm.devicePermissionModalVisible = true;
  sfcVm.devicePermissionLoading = true;
  var componentInstanceAlternate = sfcVm;
  Promise.all([systemApi.systemRolePermissions({
    RoleId: roleIdValueQuaternary.RoleId
  }), monitorApi.monitorTree()]).then(function (inputValue?: DynamicValue) {
    var computedValueSecondary = toPair(inputValue, 2),
      memberValue = computedValueSecondary[0],
      memberValueSecondary = computedValueSecondary[1];
    memberValue.data.code == 0 && (componentInstanceAlternate.checkedDeviceKeys = memberValue.data.devicePermissions || []);
    componentInstanceAlternate.devicePermissionTree = componentInstanceAlternate.normalizeDeviceTree(memberValueSecondary.data.list || []);
  }).catch(function () {
    __message.error(componentInstanceAlternate.$t("account.settings.roleManager.loadPermissionFailed"));
  }).finally(function () {
    componentInstanceAlternate.devicePermissionLoading = false;
  });
}
function handleDevicePermissionSubmit() {
  var componentInstanceBackup = sfcVm;
  componentInstanceBackup.devicePermissionSubmitLoading = true;
  var roleIdRecordQuaternary: Record<string, DynamicValue> = {
    RoleId: componentInstanceBackup.currentRole.RoleId,
    DevicePermissions: componentInstanceBackup.getCheckedDevicePermissions()
  };
  systemApi.systemRoleUpdateDevicePermissions(roleIdRecordQuaternary).then(function (responseSeptenary?: DynamicValue) {
    responseSeptenary.data.code == 200 || responseSeptenary.data.code == 0 ? (__message.success(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstanceBackup.devicePermissionModalVisible = false) : __message.error(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionFailed"));
  }).catch(function () {
    __message.error(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionFailed"));
  }).finally(function () {
    componentInstanceBackup.devicePermissionSubmitLoading = false;
  });
}
function handleDeviceCheck(resultValue) {
  sfcVm.checkedDeviceKeys = resultValue;
}
function normalizeDeviceTree(mapValueSecondary) {
  var componentInstanceCached = sfcVm;
  return Array.isArray(mapValueSecondary) ? mapValueSecondary.map(function (entryItemOctonary?: DynamicValue) {
    var normalizeDeviceTreeValue = componentInstanceCached.normalizeDeviceTree(entryItemOctonary.children || []),
      selectedValueQuinary = entryItemOctonary.value && entryItemOctonary.value.type === 1;
    return mergeRecords(mergeRecords({}, entryItemOctonary), {}, {
      disabled: !selectedValueQuinary,
      disableCheckbox: !selectedValueQuinary,
      children: normalizeDeviceTreeValue
    });
  }) : [];
}
function getCheckedDevicePermissions() {
  var componentInstanceCandidate = sfcVm;
  return sfcVm.checkedDeviceKeys.filter(function (entryItemNonary?: DynamicValue) {
    return componentInstanceCandidate.findDeviceNode(componentInstanceCandidate.devicePermissionTree, entryItemNonary);
  });
}
function findDeviceNode(cellValue, rowValue) {
  var currentValueSecondary: DynamicValue,
    computedValueTertiary = createIterator(cellValue);
  try {
    for (computedValueTertiary.s(); !(currentValueSecondary = computedValueTertiary.n()).done;) {
      var fieldValue = currentValueSecondary.value;
      if (fieldValue.key === rowValue && fieldValue.value && fieldValue.value.type === 1) return true;
      if (fieldValue.children && sfcVm.findDeviceNode(fieldValue.children, rowValue)) return true;
    }
  } catch (currentValueTertiary: DynamicValue) {
    computedValueTertiary.e(currentValueTertiary);
  } finally {
    computedValueTertiary.f();
  }
  return false;
}
function handleMenuSelect(lengthValue) {
  lengthValue && lengthValue.length > 0 && (sfcVm.selectedMenuKey = lengthValue[0]);
}
function handleMenuCheck(lengthValueSecondary, nodeValue) {
  sfcVm.checkedKeys = lengthValueSecondary;
  nodeValue && nodeValue.node && nodeValue.node.eventKey ? sfcVm.selectedMenuKey = nodeValue.node.eventKey : !sfcVm.selectedMenuKey && lengthValueSecondary.length > 0 && (sfcVm.selectedMenuKey = lengthValueSecondary[0]);
  sfcVm.selectedMenuKey && -1 === lengthValueSecondary.indexOf(sfcVm.selectedMenuKey) && (sfcVm.selectedMenuKey = lengthValueSecondary.length > 0 ? lengthValueSecondary[0] : "");
  sfcVm.ensureCheckedOperationPermissions();
}
function getMenuOperations(payloadValue) {
  return sfcVm.operationPermissions[payloadValue] || ["view"];
}
function getOperationOptions(fieldValueSecondary) {
  var itemListTertiary: DynamicValue[] = [{
    label: sfcVm.$t("account.settings.roleManager.operationView"),
    value: "view"
  }, {
    label: sfcVm.$t("account.settings.roleManager.operationAdd"),
    value: "add"
  }, {
    label: sfcVm.$t("account.settings.roleManager.operationEdit"),
    value: "edit"
  }, {
    label: sfcVm.$t("account.settings.roleManager.operationDelete"),
    value: "delete"
  }];
  return "/DataRecipe" === fieldValueSecondary && (itemListTertiary.push({
    label: sfcVm.$t("account.settings.roleManager.operationExecute"),
    value: "execute"
  }), itemListTertiary.push({
    label: sfcVm.$t("account.settings.roleManager.operationApprove"),
    value: "approve"
  })), itemListTertiary;
}
function getMenuLabel(fieldValueTertiary) {
  var value11Value = sfcVm.permissionLabelMap[fieldValueTertiary];
  return value11Value ? sfcVm.$t(value11Value) : fieldValueTertiary;
}
function updateMenuOperations(fieldValueQuaternary, lengthValueTertiary) {
  var selectedValueSenary = lengthValueTertiary.length > 0 ? lengthValueTertiary : ["view"];
  sfcVm.operationPermissions = mergeRecords(mergeRecords({}, sfcVm.operationPermissions), {}, copyProperties({}, fieldValueQuaternary, selectedValueSenary));
}
function ensureCheckedOperationPermissions() {
  var computedValueQuaternary = mergeRecords({}, sfcVm.operationPermissions);
  sfcVm.checkedKeys.forEach(function (entryItemDenary?: DynamicValue) {
    computedValueQuaternary[entryItemDenary] && computedValueQuaternary[entryItemDenary].length !== 0 || (computedValueQuaternary[entryItemDenary] = ["view"]);
  });
  sfcVm.operationPermissions = computedValueQuaternary;
}
function getCheckedOperationPermissions() {
  var componentInstanceCaptured = sfcVm,
    resultRecordSecondary: Record<string, DynamicValue> = {};
  return sfcVm.checkedKeys.forEach(function (entryItemAuxiliary?: DynamicValue) {
    resultRecordSecondary[entryItemAuxiliary] = componentInstanceCaptured.operationPermissions[entryItemAuxiliary] && componentInstanceCaptured.operationPermissions[entryItemAuxiliary].length > 0 ? componentInstanceCaptured.operationPermissions[entryItemAuxiliary] : ["view"];
  }), fromResult(sfcVm.checkedKeys).forEach(function (entryItemAlternate?: DynamicValue) {
    if (!resultRecordSecondary[entryItemAlternate]) {
      var findValue = Object.keys(settingUserManagerRecord).find(function (entryItemBackup?: DynamicValue) {
        return -1 !== (settingUserManagerRecord[entryItemBackup] || []).indexOf(entryItemAlternate) && resultRecordSecondary[entryItemBackup];
      });
      resultRecordSecondary[entryItemAlternate] = findValue ? toArray(resultRecordSecondary[findValue]) : ["view"];
    }
  }), resultRecordSecondary;
}
function getCheckedMenuRoutes() {
  return fromResult(sfcVm.checkedKeys);
}
const __state: Record<string, DynamicValue> = {
  get pagination() {return pagination.value;},
  set pagination(v: DynamicValue) {pagination.value = v;},
  get roleList() {return roleList.value;},
  set roleList(v: DynamicValue) {roleList.value = v;},
  get refIconLoading() {return refIconLoading.value;},
  set refIconLoading(v: DynamicValue) {refIconLoading.value = v;},
  get messageShowLoad() {return messageShowLoad.value;},
  set messageShowLoad(v: DynamicValue) {messageShowLoad.value = v;},
  get submitLoading() {return submitLoading.value;},
  set submitLoading(v: DynamicValue) {submitLoading.value = v;},
  get roleModalVisible() {return roleModalVisible.value;},
  set roleModalVisible(v: DynamicValue) {roleModalVisible.value = v;},
  get permissionModalVisible() {return permissionModalVisible.value;},
  set permissionModalVisible(v: DynamicValue) {permissionModalVisible.value = v;},
  get devicePermissionModalVisible() {return devicePermissionModalVisible.value;},
  set devicePermissionModalVisible(v: DynamicValue) {devicePermissionModalVisible.value = v;},
  get isEdit() {return isEdit.value;},
  set isEdit(v: DynamicValue) {isEdit.value = v;},
  get currentRole() {return currentRole.value;},
  set currentRole(v: DynamicValue) {currentRole.value = v;},
  get checkedKeys() {return checkedKeys.value;},
  set checkedKeys(v: DynamicValue) {checkedKeys.value = v;},
  get checkedDeviceKeys() {return checkedDeviceKeys.value;},
  set checkedDeviceKeys(v: DynamicValue) {checkedDeviceKeys.value = v;},
  get selectedMenuKey() {return selectedMenuKey.value;},
  set selectedMenuKey(v: DynamicValue) {selectedMenuKey.value = v;},
  get operationPermissions() {return operationPermissions.value;},
  set operationPermissions(v: DynamicValue) {operationPermissions.value = v;},
  get permissionLoading() {return permissionLoading.value;},
  set permissionLoading(v: DynamicValue) {permissionLoading.value = v;},
  get devicePermissionLoading() {return devicePermissionLoading.value;},
  set devicePermissionLoading(v: DynamicValue) {devicePermissionLoading.value = v;},
  get devicePermissionSubmitLoading() {return devicePermissionSubmitLoading.value;},
  set devicePermissionSubmitLoading(v: DynamicValue) {devicePermissionSubmitLoading.value = v;},
  get permissionTree() {return permissionTree.value;},
  set permissionTree(v: DynamicValue) {permissionTree.value = v;},
  get allMenuPermissions() {return allMenuPermissions.value;},
  set allMenuPermissions(v: DynamicValue) {allMenuPermissions.value = v;},
  get fullMenuPermissions() {return fullMenuPermissions.value;},
  set fullMenuPermissions(v: DynamicValue) {fullMenuPermissions.value = v;},
  get scopedMenuPermissions() {return scopedMenuPermissions.value;},
  set scopedMenuPermissions(v: DynamicValue) {scopedMenuPermissions.value = v;},
  get menuScopeReady() {return menuScopeReady.value;},
  set menuScopeReady(v: DynamicValue) {menuScopeReady.value = v;},
  get devicePermissionTree() {return devicePermissionTree.value;},
  set devicePermissionTree(v: DynamicValue) {devicePermissionTree.value = v;},
  get permissionLabelMap() {return permissionLabelMap.value;},
  set permissionLabelMap(v: DynamicValue) {permissionLabelMap.value = v;},
  get columns() {return columns.value;},
  set columns(v: DynamicValue) {columns.value = v;},
  get roleForm() {return roleForm;},
  refresh: refresh,
  loadMenuScope: loadMenuScope,
  filterPermissionsByWhitelist: filterPermissionsByWhitelist,
  buildPermissionTree: buildPermissionTree,
  buildPermissionLabelMap: buildPermissionLabelMap,
  GetRoleList: GetRoleList,
  getRoleColor: getRoleColor,
  showAddModal: showAddModal,
  showEditModal: showEditModal,
  handleRoleSubmit: handleRoleSubmit,
  RoleDel: RoleDel,
  showPermissionModal: showPermissionModal,
  handlePermissionSubmit: handlePermissionSubmit,
  showDevicePermissionModal: showDevicePermissionModal,
  handleDevicePermissionSubmit: handleDevicePermissionSubmit,
  handleDeviceCheck: handleDeviceCheck,
  normalizeDeviceTree: normalizeDeviceTree,
  getCheckedDevicePermissions: getCheckedDevicePermissions,
  findDeviceNode: findDeviceNode,
  handleMenuSelect: handleMenuSelect,
  handleMenuCheck: handleMenuCheck,
  getMenuOperations: getMenuOperations,
  getOperationOptions: getOperationOptions,
  getMenuLabel: getMenuLabel,
  updateMenuOperations: updateMenuOperations,
  ensureCheckedOperationPermissions: ensureCheckedOperationPermissions,
  getCheckedOperationPermissions: getCheckedOperationPermissions,
  getCheckedMenuRoutes: getCheckedMenuRoutes
};
const __refsList: Record<string, DynamicValue> = {};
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
pagination.value = {
  pageSize: 15,
  showSizeChanger: true
};
roleList.value = [];
refIconLoading.value = false;
messageShowLoad.value = false;
submitLoading.value = false;
roleModalVisible.value = false;
permissionModalVisible.value = false;
devicePermissionModalVisible.value = false;
isEdit.value = false;
currentRole.value = {};
checkedKeys.value = [];
checkedDeviceKeys.value = [];
selectedMenuKey.value = "";
operationPermissions.value = {};
permissionLoading.value = false;
devicePermissionLoading.value = false;
devicePermissionSubmitLoading.value = false;
permissionTree.value = [];
allMenuPermissions.value = itemList;
fullMenuPermissions.value = itemList;
scopedMenuPermissions.value = itemList;
menuScopeReady.value = false;
devicePermissionTree.value = [];
permissionLabelMap.value = sfcVm.buildPermissionLabelMap(itemList);
columns.value = [{
  width: "15%",
  slotName: "account.settings.roleManager.roleId",
  scopedSlots: {
    customRender: "RoleId",
    title: "account.settings.roleManager.roleId"
  },
  dataIndex: "RoleId"
}, {
  width: "20%",
  slotName: "account.settings.roleManager.roleName",
  scopedSlots: {
    customRender: "serial",
    title: "account.settings.roleManager.roleName"
  },
  dataIndex: "RoleName"
}, {
  width: "35%",
  slotName: "account.settings.roleManager.roleDesc",
  scopedSlots: {
    customRender: "serial",
    title: "account.settings.roleManager.roleDesc"
  },
  dataIndex: "Description"
}, {
  slotName: "dataModel.modelTableOpt",
  scopedSlots: {
    customRender: "action",
    title: "dataModel.modelTableOpt"
  }
}];
__watch(() => __locale.value, function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.permissionTree = sfcVm.buildPermissionTree(sfcVm.allMenuPermissions);
});
(() => {
  sfcVm.loadMenuScope();
  sfcVm.GetRoleList();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/system/RoleManager.css"></style>
