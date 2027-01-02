<template>

<a-card class="view-role-manager">
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="showAddModal">
      {{ $t('account.settings.roleManager.addRole') }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="refresh()">
        {{ $t('dataModel.refModel') }}</a-button>
      </a-space>
      <a-spin wrapper-class-name="u-padding-1px" :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')">
        <a-table rowKey="RoleId" :pagination="pagination" :columns="columns" :data-source="roleList">
          <template #headerCell="{ column }"><span>{{ column.title || $t(column.slotName) }}</span></template>
            <template #bodyCell="{ column, record, index, text }">
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;RoleId&quot;) || column.key === &quot;RoleId&quot; || column.dataIndex === &quot;RoleId&quot; || column.slotName === &quot;RoleId&quot;">
              <div>
                <a-tag :color="getRoleColor(text)">
                  {{ text }}</a-tag>
                </div>
                        </template>
          <template v-if="(column.scopedSlots && column.scopedSlots.customRender === &quot;action&quot;) || column.key === &quot;action&quot; || column.dataIndex === &quot;action&quot; || column.slotName === &quot;action&quot;">
                <div>
                  <a @click="showPermissionModal(record)">
                    <AppIcon name="safety">
                    </AppIcon>
                    {{ $t('account.settings.roleManager.permission') }}</a>
                    <a-divider type="vertical">
                    </a-divider>
                    <a @click="showDevicePermissionModal(record)">
                      <AppIcon name="cluster">
                      </AppIcon>
                      {{ $t('account.settings.roleManager.devicePermission') }}</a>
                      <a-divider type="vertical">
                      </a-divider>
                      <a @click="showEditModal(record)">
                        <AppIcon name="edit">
                        </AppIcon>
                        {{ $t('account.settings.roleManager.edit') }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="RoleDel(record)">
                          <template #icon><AppIcon class="u-color-red" name="question-circle-o" >
                          </AppIcon></template>
                          <a class="u-color-eb2f96">
                            <AppIcon name="delete">
                            </AppIcon>
                            {{ $t('dataModel.delete') }}</a>
                          </a-popconfirm>
                        </div>
                                </template>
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
                              <a-tree :selectedKeys="selectedMenuKey?[selectedMenuKey]:[]" checkable="" :tree-data="permissionTree" :fieldNames="{title:'displayLabel',key:'value',children:'children'}" v-model:checkedKeys="checkedKeys" @select="handleMenuSelect" @check="handleMenuCheck">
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
                                    <a-tree checkable="" :tree-data="devicePermissionTree" :fieldNames="{title:'text',key:'key',children:'children'}" :selectable="false" v-model:checkedKeys="checkedDeviceKeys" @check="handleDeviceCheck">
                                    </a-tree>
                                  </div>
                                </div>
                              </a-spin>
                            </a-modal>
                          </a-card>

</template>

<script setup lang="ts">
import { ref, computed, watch, provide, onMounted, onActivated, onBeforeUnmount, onUnmounted, onUpdated, onDeactivated, nextTick } from "vue";
import { useRoute, useRouter, onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat } from "@/composables/usePiniaCompat";
import { message, confirm, notification } from "@/utils/feedback";
import { eventBus } from "@/utils/event-bus";
import { createLegacyForm } from "@/composables/useForm";
import { toArray } from "@/utils/common/collection";
import { copyProperties } from "@/utils/common/collection";
import { createIterator } from "@/utils/common/collection";
import { toPair } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as systemApi from "@/api/services/SystemApi";
import * as monitorApi from "@/api/services/MonitorApi";
import type { DynamicValue } from "@/types/dynamic";
import { isSuccessCode } from "@/utils/response";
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
    value: "/FcxWebScripts"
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
      label: "account.settings.roleManager.menuLabels.fcxwebNetwork",
      value: "/Network/FcxWebNetwork"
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
      (settingUserManagerRecord[entryItem] || []).forEach(function (entryItem) {
        valueSet.has(entryItem) || (valueSet.add(entryItem), flagValue = true);
      });
    });
  }
  return Array.from(valueSet);
}
const __route = useRoute();
const __router = useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = createPiniaCompat();
const __form_ref_roleForm = ref(null);
const roleForm = createLegacyForm({ formRef: __form_ref_roleForm }) as unknown as Record<string, DynamicValue>;
const pagination = ref(undefined);
const roleList = ref(undefined);
const refIconLoading = ref(undefined);
const messageShowLoad = ref(undefined);
const submitLoading = ref(undefined);
const roleModalVisible = ref(undefined);
const permissionModalVisible = ref(undefined);
const devicePermissionModalVisible = ref(undefined);
const isEdit = ref(undefined);
const currentRole = ref(undefined);
const checkedKeys = ref(undefined);
const checkedDeviceKeys = ref(undefined);
const selectedMenuKey = ref(undefined);
const operationPermissions = ref(undefined);
const permissionLoading = ref(undefined);
const devicePermissionLoading = ref(undefined);
const devicePermissionSubmitLoading = ref(undefined);
const permissionTree = ref(undefined);
const allMenuPermissions = ref(undefined);
const fullMenuPermissions = ref(undefined);
const scopedMenuPermissions = ref(undefined);
const menuScopeReady = ref(undefined);
const devicePermissionTree = ref(undefined);
const permissionLabelMap = ref(undefined);
const columns = ref(undefined);
function refresh() {
  state.refIconLoading = true;
  state.GetRoleList();
}
function loadMenuScope() {
  state.menuScopeReady = false;
  state.fullMenuPermissions = itemList;
  systemApi.projectMenuGetPool().then(function (response?: DynamicValue) {
    var selectedValue = response.data || {},
      localValue = itemList;
    if ((isSuccessCode(selectedValue.code) || isSuccessCode(selectedValue.code)) && selectedValue.configured && Array.isArray(selectedValue.menus) && selectedValue.menus.length > 0) {
      var resultRecord: DynamicValue = {};
      selectedValue.menus.forEach(function (entryItem) {
        resultRecord[entryItem] = true;
      });
      localValue = state.filterPermissionsByWhitelist(itemList, resultRecord);
    }
    state.scopedMenuPermissions = localValue;
    state.allMenuPermissions = localValue;
    state.permissionLabelMap = state.buildPermissionLabelMap(localValue);
    state.permissionTree = state.buildPermissionTree(localValue);
  }).catch(function () {
    state.scopedMenuPermissions = itemList;
    state.allMenuPermissions = itemList;
    state.permissionTree = state.buildPermissionTree(itemList);
  }).finally(function () {
    state.menuScopeReady = true;
  });
}
function filterPermissionsByWhitelist(fieldValue, entryValue) {
    var secondaryUuidList: DynamicValue[] = [];
  return (fieldValue || []).forEach(function (entryItem) {
    var endpointMap = entryItem.children && entryItem.children.length ? state.filterPermissionsByWhitelist(entryItem.children, entryValue) : [];
    if (entryValue[entryItem.value] || endpointMap.length > 0) {
      var computedValue = mergeRecords({}, entryItem);
      entryItem.children && entryItem.children.length ? computedValue.children = endpointMap : delete computedValue.children;
      secondaryUuidList.push(computedValue);
    }
  }), secondaryUuidList;
}
function buildPermissionTree(mapValue) {
  return mapValue.map(function (entryItem) {
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      displayLabel: state.$t(entryItem.label),
      children: entryItem.children ? state.buildPermissionTree(entryItem.children) : void 0
    });
  });
}
function buildPermissionLabelMap(forEachValue) {
    var selectedValue = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  return forEachValue.forEach(function (entryItem) {
    selectedValue[entryItem.value] = entryItem.label;
    entryItem.children && entryItem.children.length > 0 && state.buildPermissionLabelMap(entryItem.children, selectedValue);
  }), selectedValue;
}
function GetRoleList() {
  state.roleList = [];
  state.messageShowLoad = true;
  systemApi.systemRolesList().then(function (response) {
    isSuccessCode(response.data.code) && (state.roleList = response.data.list);
  }).finally(function () {
    state.messageShowLoad = false;
    state.refIconLoading = false;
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
  state.isEdit = false;
  state.currentRole = {};
  state.roleModalVisible = true;
  nextTick(function () {
    state.roleForm.resetFields();
  });
}
function showEditModal(roleIdValue) {
  state.isEdit = true;
  state.currentRole = mergeRecords({}, roleIdValue);
  state.roleModalVisible = true;
  nextTick(function () {
    state.roleForm.setFieldsValue({
      RoleId: roleIdValue.RoleId,
      RoleName: roleIdValue.RoleName,
      Description: roleIdValue.Description
    });
  });
}
function handleRoleSubmit() {
  state.roleForm.validateFields(function (optionValue?: DynamicValue, itemIndex?: DynamicValue) {
    if (!optionValue) {
      state.submitLoading = true;
      var roleIdRecord: Record<string, DynamicValue> = {
        RoleId: itemIndex.RoleId,
        RoleName: itemIndex.RoleName,
        Description: itemIndex.Description || ""
      };
      (state.isEdit ? systemApi.systemRoleEdit : systemApi.systemRoleAdd)(roleIdRecord).then(function (response) {
        isSuccessCode(response.data.code) || isSuccessCode(response.data.code) ? (message.success(state.isEdit ? state.$t("account.settings.roleManager.editSuccess") : state.$t("account.settings.roleManager.addSuccess")), state.roleModalVisible = false, state.GetRoleList()) : response.data.code == 1009 ? message.error(state.$t("account.settings.roleManager.roleExist")) : message.error(state.isEdit ? state.$t("account.settings.roleManager.editFailed") : state.$t("account.settings.roleManager.addFailed"));
      }).catch(function () {
        message.error(state.isEdit ? state.$t("account.settings.roleManager.editFailed") : state.$t("account.settings.roleManager.addFailed"));
      }).finally(function () {
        state.submitLoading = false;
      });
    }
  });
}
function RoleDel(roleIdValue) {
    var roleIdRecord = {
      RoleId: roleIdValue.RoleId
    };
  state.messageShowLoad = true;
  systemApi.systemRoleDel(roleIdRecord).then(function (response) {
    isSuccessCode(response.data.code) || isSuccessCode(response.data.code) ? state.GetRoleList() : response.data.code == 1011 ? message.error(state.$t("account.settings.roleManager.roleUserBound")) : message.error(state.$t("account.settings.roleManager.delFailed"));
  }).finally(function () {
    state.messageShowLoad = false;
  });
}
function showPermissionModal(roleIdValue) {
  state.currentRole = mergeRecords({}, roleIdValue);
  state.checkedKeys = [];
  state.selectedMenuKey = "";
  state.operationPermissions = {};
  state.permissionModalVisible = true;
  state.permissionLoading = true;
  var selectedValue = "Admin" === roleIdValue.RoleId ? state.fullMenuPermissions : state.scopedMenuPermissions;
  state.allMenuPermissions = selectedValue;
  state.permissionLabelMap = state.buildPermissionLabelMap(selectedValue);
  state.permissionTree = state.buildPermissionTree(selectedValue);
  systemApi.systemRolePermissions({
    RoleId: roleIdValue.RoleId
  }).then(function (response) {
    isSuccessCode(response.data.code) && (state.checkedKeys = (response.data.permissions || []).filter(function (entryItem) {
      return Object.prototype.hasOwnProperty.call(state.permissionLabelMap, entryItem);
    }), state.operationPermissions = response.data.operationPermissions || {}, state.ensureCheckedOperationPermissions(), state.selectedMenuKey = state.checkedKeys.length > 0 ? state.checkedKeys[0] : "");
  }).catch(function () {
    message.error(state.$t("account.settings.roleManager.loadPermissionFailed"));
  }).finally(function () {
    state.permissionLoading = false;
  });
}
function handlePermissionSubmit() {
  state.submitLoading = true;
  state.ensureCheckedOperationPermissions();
  var roleIdRecord = {
    RoleId: state.currentRole.RoleId,
    Permissions: state.getCheckedMenuRoutes(),
    OperationPermissions: state.getCheckedOperationPermissions()
  };
  systemApi.systemRoleUpdatePermissions(roleIdRecord).then(function (response) {
    isSuccessCode(response.data.code) || isSuccessCode(response.data.code) ? (message.success(state.$t("account.settings.roleManager.updatePermissionSuccess")), state.permissionModalVisible = false) : message.error(state.$t("account.settings.roleManager.updatePermissionFailed"));
  }).catch(function () {
    message.error(state.$t("account.settings.roleManager.updatePermissionFailed"));
  }).finally(function () {
    state.submitLoading = false;
  });
}
function showDevicePermissionModal(roleIdValue) {
  state.currentRole = mergeRecords({}, roleIdValue);
  state.checkedDeviceKeys = [];
  state.devicePermissionTree = [];
  state.devicePermissionModalVisible = true;
  state.devicePermissionLoading = true;
  Promise.all([systemApi.systemRolePermissions({
    RoleId: roleIdValue.RoleId
  }), monitorApi.monitorTree()]).then(function (inputValue?: DynamicValue) {
    var computedValue = toPair(inputValue, 2),
      memberValue = computedValue[0],
      memberValue2 = computedValue[1];
    isSuccessCode(memberValue.data.code) && (state.checkedDeviceKeys = memberValue.data.devicePermissions || []);
    state.devicePermissionTree = state.normalizeDeviceTree(memberValue2.data.list || []);
  }).catch(function () {
    message.error(state.$t("account.settings.roleManager.loadPermissionFailed"));
  }).finally(function () {
    state.devicePermissionLoading = false;
  });
}
function handleDevicePermissionSubmit() {
  state.devicePermissionSubmitLoading = true;
  var roleIdRecord = {
    RoleId: state.currentRole.RoleId,
    DevicePermissions: state.getCheckedDevicePermissions()
  };
  systemApi.systemRoleUpdateDevicePermissions(roleIdRecord).then(function (response) {
    isSuccessCode(response.data.code) || isSuccessCode(response.data.code) ? (message.success(state.$t("account.settings.roleManager.updatePermissionSuccess")), state.devicePermissionModalVisible = false) : message.error(state.$t("account.settings.roleManager.updatePermissionFailed"));
  }).catch(function () {
    message.error(state.$t("account.settings.roleManager.updatePermissionFailed"));
  }).finally(function () {
    state.devicePermissionSubmitLoading = false;
  });
}
function handleDeviceCheck(resultValue) {
  state.checkedDeviceKeys = resultValue;
}
function normalizeDeviceTree(mapValue) {
  var cachedComponentState = state;
  return Array.isArray(mapValue) ? mapValue.map(function (entryItem) {
    var normalizeDeviceTreeValue = cachedComponentState.normalizeDeviceTree(entryItem.children || []),
      selectedValue = entryItem.value && entryItem.value.type === 1;
    return mergeRecords(mergeRecords({}, entryItem), {}, {
      disabled: !selectedValue,
      disableCheckbox: !selectedValue,
      children: normalizeDeviceTreeValue
    });
  }) : [];
}
function getCheckedDevicePermissions() {
  return state.checkedDeviceKeys.filter(function (entryItem) {
    return state.findDeviceNode(state.devicePermissionTree, entryItem);
  });
}
function findDeviceNode(cellValue, rowValue) {
  var fieldValue2,
    computedValue = createIterator(cellValue);
  try {
    for (computedValue.s(); !(fieldValue2 = computedValue.n()).done;) {
      var fieldValue = fieldValue2.value;
      if (fieldValue.key === rowValue && fieldValue.value && fieldValue.value.type === 1) return true;
      if (fieldValue.children && state.findDeviceNode(fieldValue.children, rowValue)) return true;
    }
  } catch (fieldValue) {
    computedValue.e(fieldValue);
  } finally {
    computedValue.f();
  }
  return false;
}
function handleMenuSelect(lengthValue) {
  lengthValue && lengthValue.length > 0 && (state.selectedMenuKey = lengthValue[0]);
}
function handleMenuCheck(lengthValue, nodeValue) {
  state.checkedKeys = lengthValue;
  nodeValue && nodeValue.node && nodeValue.node.eventKey ? state.selectedMenuKey = nodeValue.node.eventKey : !state.selectedMenuKey && lengthValue.length > 0 && (state.selectedMenuKey = lengthValue[0]);
  state.selectedMenuKey && -1 === lengthValue.indexOf(state.selectedMenuKey) && (state.selectedMenuKey = lengthValue.length > 0 ? lengthValue[0] : "");
  state.ensureCheckedOperationPermissions();
}
function getMenuOperations(payloadValue) {
  return state.operationPermissions[payloadValue] || ["view"];
}
function getOperationOptions(fieldValue) {
  var aiProviders = [{
    label: state.$t("account.settings.roleManager.operationView"),
    value: "view"
  }, {
    label: state.$t("account.settings.roleManager.operationAdd"),
    value: "add"
  }, {
    label: state.$t("account.settings.roleManager.operationEdit"),
    value: "edit"
  }, {
    label: state.$t("account.settings.roleManager.operationDelete"),
    value: "delete"
  }];
  return "/DataRecipe" === fieldValue && (aiProviders.push({
    label: state.$t("account.settings.roleManager.operationExecute"),
    value: "execute"
  }), aiProviders.push({
    label: state.$t("account.settings.roleManager.operationApprove"),
    value: "approve"
  })), aiProviders;
}
function getMenuLabel(fieldValue) {
  var value11Value = state.permissionLabelMap[fieldValue];
  return value11Value ? state.$t(value11Value) : fieldValue;
}
function updateMenuOperations(fieldValue, lengthValue) {
  var selectedValue = lengthValue.length > 0 ? lengthValue : ["view"];
  state.operationPermissions = mergeRecords(mergeRecords({}, state.operationPermissions), {}, copyProperties({}, fieldValue, selectedValue));
}
function ensureCheckedOperationPermissions() {
  var computedValue = mergeRecords({}, state.operationPermissions);
  state.checkedKeys.forEach(function (entryItem) {
    computedValue[entryItem] && computedValue[entryItem].length !== 0 || (computedValue[entryItem] = ["view"]);
  });
  state.operationPermissions = computedValue;
}
function getCheckedOperationPermissions() {
    var resultRecord = {};
  return state.checkedKeys.forEach(function (entryItem) {
    resultRecord[entryItem] = state.operationPermissions[entryItem] && state.operationPermissions[entryItem].length > 0 ? state.operationPermissions[entryItem] : ["view"];
  }), fromResult(state.checkedKeys).forEach(function (entryItem) {
    if (!resultRecord[entryItem]) {
      var findValue = Object.keys(settingUserManagerRecord).find(function (entryItem) {
        return -1 !== (settingUserManagerRecord[entryItem] || []).indexOf(entryItem) && resultRecord[entryItem];
      });
      resultRecord[entryItem] = findValue ? toArray(resultRecord[findValue]) : ["view"];
    }
  }), resultRecord;
}
function getCheckedMenuRoutes() {
  return fromResult(state.checkedKeys);
}
const state: Record<string, DynamicValue> = { get $route() { return __route; }, get $router() { return __router; }, get $store() { return __vuex.store; }, get $refs() { return refs; }, get $t() { return __t; }, get $te() { return __te; }, get $tc() { return __t; }, get $i18n() { return __i18nProxy; }, get $EventBus() { return eventBus; }, get $emit() { return __emitDecl; }, get $form() { return { createForm: () => createLegacyForm() }; }, 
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
const refsList: Record<string, DynamicValue> = {};
const refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && refsList[key]) {refsList[key].value = value;return true;}return false;} });
  const __i18nProxy: DynamicValue = { get locale() { return __locale.value; }, set locale(v: DynamicValue) { __locale.value = v; }, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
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
permissionLabelMap.value = state.buildPermissionLabelMap(itemList);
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
watch(() => __locale.value, function (newValue: DynamicValue, oldValue: DynamicValue) {
  state.permissionTree = state.buildPermissionTree(state.allMenuPermissions);
});
(() => {
  state.loadMenuScope();
  state.GetRoleList();
})();
defineExpose(state);</script>
<style src="@/styles/views/system/RoleManager.css"></style>
