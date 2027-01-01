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
          <template v-for="(item, index) in columns">
            <template :slot="item.slotName">
              <span :key="index">
                {{ $t(item.slotName) }}</span>
              </template>
            </template>
            <template #RoleId="slotScope">
              <div>
                <a-tag :color="getRoleColor(slotScope)">
                  {{ slotScope }}</a-tag>
                </div>
              </template>
              <template #action="slotScope, slotData">
                <div>
                  <a @click="showPermissionModal(slotData)">
                    <a-icon type="safety">
                    </a-icon>
                    {{ $t('account.settings.roleManager.permission') }}</a>
                    <a-divider type="vertical">
                    </a-divider>
                    <a @click="showDevicePermissionModal(slotData)">
                      <a-icon type="cluster">
                      </a-icon>
                      {{ $t('account.settings.roleManager.devicePermission') }}</a>
                      <a-divider type="vertical">
                      </a-divider>
                      <a @click="showEditModal(slotData)">
                        <a-icon type="edit">
                        </a-icon>
                        {{ $t('account.settings.roleManager.edit') }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="RoleDel(slotData)">
                          <a-icon style="color: red" type="question-circle-o" slot="icon">
                          </a-icon>
                          <a style="color: #eb2f96">
                            <a-icon type="delete">
                            </a-icon>
                            {{ $t('dataModel.delete') }}</a>
                          </a-popconfirm>
                        </div>
                      </template>
                    </a-table>
                  </a-spin>
                  <a-modal :title="isEdit?$t('account.settings.roleManager.editRole'):$t('account.settings.roleManager.addRole')" :visible="roleModalVisible" :confirm-loading="submitLoading" @ok="handleRoleSubmit" @cancel="(event) => { roleModalVisible=false; }">
                    <a-form :form="roleForm" layout="vertical">
                      <a-form-item :label="$t('account.settings.roleManager.roleId')">
                        <a-input :disabled="isEdit" :placeholder="$t('account.settings.roleManager.roleIdPlaceholder')" v-decorator="['RoleId',{rules:[{required:true,message:$t('account.settings.roleManager.roleIdRequired')}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t('account.settings.roleManager.roleName')">
                        <a-input :placeholder="$t('account.settings.roleManager.roleNamePlaceholder')" v-decorator="['RoleName',{rules:[{required:true,message:$t('account.settings.roleManager.roleNameRequired')}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t('account.settings.roleManager.roleDesc')">
                        <a-textarea :placeholder="$t('account.settings.roleManager.roleDescPlaceholder')" :auto-size="{minRows:2,maxRows:4}" v-decorator="['Description']">
                        </a-textarea>
                      </a-form-item>
                    </a-form>
                  </a-modal>
                  <a-modal :title="$t('account.settings.roleManager.permissionConfig')+' - '+currentRole.RoleName" :visible="permissionModalVisible" width="760px" :bodyStyle="{height:'620px',overflow:'hidden'}" :confirm-loading="submitLoading" @ok="handlePermissionSubmit" @cancel="(event) => { permissionModalVisible=false; }">
                    <a-spin :spinning="permissionLoading">
                      <div class="permission-block">
                        <div class="permission-title">
                          {{ $t('account.settings.roleManager.menuPermission') }}</div>
                          <div class="menu-permission-panel">
                            <div class="menu-tree-pane">
                              <a-tree :selectedKeys="selectedMenuKey?[selectedMenuKey]:[]" checkable="" :tree-data="permissionTree" :replaceFields="{title:'displayLabel',key:'value',children:'children'}" v-model="checkedKeys" @select="handleMenuSelect" @check="handleMenuCheck">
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
                        <a-modal :title="$t('account.settings.roleManager.devicePermissionConfig')+' - '+currentRole.RoleName" :visible="devicePermissionModalVisible" width="680px" :bodyStyle="{height:'520px',overflow:'hidden'}" :confirm-loading="devicePermissionSubmitLoading" @ok="handleDevicePermissionSubmit" @cancel="(event) => { devicePermissionModalVisible=false; }">
                          <a-spin :spinning="devicePermissionLoading">
                            <div class="permission-block device-permission-block">
                              <div class="permission-title">
                                {{ $t('account.settings.roleManager.devicePermission') }}</div>
                                <div class="device-permission-tip">
                                  {{ $t('account.settings.roleManager.devicePermissionTip') }}</div>
                                  <div class="device-tree-pane">
                                    <a-tree checkable="" :tree-data="devicePermissionTree" :replaceFields="{title:'text',key:'key',children:'children'}" :selectable="false" v-model="checkedDeviceKeys" @check="handleDeviceCheck">
                                    </a-tree>
                                  </div>
                                </div>
                              </a-spin>
                            </a-modal>
                          </a-card>
</template>

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as systemApi from "@/api/services/SystemApi";
import * as monitorApi from "@/api/services/MonitorApi";
var itemList: any[] = [{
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
  settingUserManagerRecord: Record<string, any> = {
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
function fromResult(this: any, itemValue?: any) {
  for (var valueSet = new Set(itemValue), flagValue = true; flagValue;) {
    flagValue = false;
    Array.from(valueSet).forEach(function(this: any, entryItem?: any) {
      (settingUserManagerRecord[entryItem] || []).forEach(function(this: any, entryItemSecondary?: any) {
        valueSet.has(entryItemSecondary) || (valueSet.add(entryItemSecondary), flagValue = true);
      });
    });
  }
  return Array.from(valueSet);
}
export default defineLooseComponent({
  name: "RoleManager",
  data: function(this: any) {
    return {
      pagination: {
        pageSize: 15,
        showSizeChanger: true
      },
      roleList: [],
      refIconLoading: false,
      messageShowLoad: false,
      submitLoading: false,
      roleModalVisible: false,
      permissionModalVisible: false,
      devicePermissionModalVisible: false,
      isEdit: false,
      currentRole: {},
      checkedKeys: [],
      checkedDeviceKeys: [],
      selectedMenuKey: "",
      operationPermissions: {},
      permissionLoading: false,
      devicePermissionLoading: false,
      devicePermissionSubmitLoading: false,
      permissionTree: [],
      allMenuPermissions: itemList,
      fullMenuPermissions: itemList,
      scopedMenuPermissions: itemList,
      menuScopeReady: false,
      devicePermissionTree: [],
      permissionLabelMap: this.buildPermissionLabelMap(itemList),
      roleForm: this.$form.createForm(this),
      columns: [{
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
      }]
    };
  },
  created: function(this: any) {
    this.loadMenuScope();
    this.GetRoleList();
  },
  methods: {
    refresh: function(this: any) {
      this.refIconLoading = true;
      this.GetRoleList();
    },
    loadMenuScope: function(this: any) {
      var componentInstance = this;
      componentInstance.menuScopeReady = false;
      componentInstance.fullMenuPermissions = itemList;
      systemApi.projectMenuGetPool().then(function(this: any, response?: any) {
        var selectedValue = response.data || {},
          localValue = itemList;
        if ((selectedValue.code == 0 || selectedValue.code == 200) && selectedValue.configured && Array.isArray(selectedValue.menus) && selectedValue.menus.length > 0) {
          var resultRecord: any = {};
          selectedValue.menus.forEach(function(this: any, entryItemTertiary?: any) {
            resultRecord[entryItemTertiary] = true;
          });
          localValue = componentInstance.filterPermissionsByWhitelist(itemList, resultRecord);
        }
        componentInstance.scopedMenuPermissions = localValue;
        componentInstance.allMenuPermissions = localValue;
        componentInstance.permissionLabelMap = componentInstance.buildPermissionLabelMap(localValue);
        componentInstance.permissionTree = componentInstance.buildPermissionTree(localValue);
      }).catch(function(this: any) {
        componentInstance.scopedMenuPermissions = itemList;
        componentInstance.allMenuPermissions = itemList;
        componentInstance.permissionTree = componentInstance.buildPermissionTree(itemList);
      }).finally(function(this: any) {
        componentInstance.menuScopeReady = true;
      });
    },
    filterPermissionsByWhitelist: function(this: any, currentValue?: any, entryValue?: any) {
      var componentInstanceSecondary = this,
        itemListSecondary: any[] = [];
      return (currentValue || []).forEach(function(this: any, entryItemQuaternary?: any) {
        var selectedValueSecondary = entryItemQuaternary.children && entryItemQuaternary.children.length ? componentInstanceSecondary.filterPermissionsByWhitelist(entryItemQuaternary.children, entryValue) : [];
        if (entryValue[entryItemQuaternary.value] || selectedValueSecondary.length > 0) {
          var computedValue = extendsHelper({}, entryItemQuaternary);
          entryItemQuaternary.children && entryItemQuaternary.children.length ? computedValue.children = selectedValueSecondary : delete computedValue.children;
          itemListSecondary.push(computedValue);
        }
      }), itemListSecondary;
    },
    buildPermissionTree: function(this: any, mapValue?: any) {
      var componentInstanceTertiary = this;
      return mapValue.map(function(this: any, entryItemQuinary?: any) {
        return extendsHelper(extendsHelper({}, entryItemQuinary), {}, {
          displayLabel: componentInstanceTertiary.$t(entryItemQuinary.label),
          children: entryItemQuinary.children ? componentInstanceTertiary.buildPermissionTree(entryItemQuinary.children) : void 0
        });
      });
    },
    buildPermissionLabelMap: function(this: any, forEachValue?: any, _extraArg2?: any, _extraArg3?: any, _extraArg4?: any, _extraArg5?: any, _extraArg6?: any, _extraArg7?: any, _extraArg8?: any) {
      var componentInstanceQuaternary = this,
        selectedValueTertiary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return forEachValue.forEach(function(this: any, entryItemSenary?: any) {
        selectedValueTertiary[entryItemSenary.value] = entryItemSenary.label;
        entryItemSenary.children && entryItemSenary.children.length > 0 && componentInstanceQuaternary.buildPermissionLabelMap(entryItemSenary.children, selectedValueTertiary);
      }), selectedValueTertiary;
    },
    GetRoleList: function(this: any) {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.roleList = [];
      componentInstanceQuinary.messageShowLoad = true;
      systemApi.systemRolesList().then(function(this: any, responseSecondary?: any) {
        responseSecondary.data.code == 0 && (componentInstanceQuinary.roleList = responseSecondary.data.list);
      }).finally(function(this: any) {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.refIconLoading = false;
      });
    },
    getRoleColor: function(this: any, dataValue?: any) {
      return ({
        Admin: "red",
        Operator: "blue",
        User: "green"
      } as Record<string, any>)[dataValue] || "orange";
    },
    showAddModal: function(this: any) {
      var componentInstanceSenary = this;
      this.isEdit = false;
      this.currentRole = {};
      this.roleModalVisible = true;
      this.$nextTick(function(this: any) {
        componentInstanceSenary.roleForm.resetFields();
      });
    },
    showEditModal: function(this: any, roleIdValue?: any) {
      var componentInstanceSeptenary = this;
      this.isEdit = true;
      this.currentRole = extendsHelper({}, roleIdValue);
      this.roleModalVisible = true;
      this.$nextTick(function(this: any) {
        componentInstanceSeptenary.roleForm.setFieldsValue({
          RoleId: roleIdValue.RoleId,
          RoleName: roleIdValue.RoleName,
          Description: roleIdValue.Description
        });
      });
    },
    handleRoleSubmit: function(this: any) {
      var componentInstanceOctonary = this;
      this.roleForm.validateFields(function(this: any, optionValue?: any, itemIndex?: any) {
        if (!optionValue) {
          componentInstanceOctonary.submitLoading = true;
          var roleIdRecord: Record<string, any> = {
            RoleId: itemIndex.RoleId,
            RoleName: itemIndex.RoleName,
            Description: itemIndex.Description || ""
          };
          (componentInstanceOctonary.isEdit ? systemApi.systemRoleEdit : systemApi.systemRoleAdd)(roleIdRecord).then(function(this: any, responseTertiary?: any) {
            responseTertiary.data.code == 200 || responseTertiary.data.code == 0 ? (componentInstanceOctonary.$message.success(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editSuccess") : componentInstanceOctonary.$t("account.settings.roleManager.addSuccess")), componentInstanceOctonary.roleModalVisible = false, componentInstanceOctonary.GetRoleList()) : responseTertiary.data.code == 1009 ? componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("account.settings.roleManager.roleExist")) : componentInstanceOctonary.$message.error(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editFailed") : componentInstanceOctonary.$t("account.settings.roleManager.addFailed"));
          }).catch(function(this: any) {
            componentInstanceOctonary.$message.error(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editFailed") : componentInstanceOctonary.$t("account.settings.roleManager.addFailed"));
          }).finally(function(this: any) {
            componentInstanceOctonary.submitLoading = false;
          });
        }
      });
    },
    RoleDel: function(this: any, roleIdValueSecondary?: any) {
      var componentInstanceNonary = this,
        roleIdRecordSecondary: Record<string, any> = {
          RoleId: roleIdValueSecondary.RoleId
        };
      componentInstanceNonary.messageShowLoad = true;
      systemApi.systemRoleDel(roleIdRecordSecondary).then(function(this: any, responseQuaternary?: any) {
        responseQuaternary.data.code == 200 || responseQuaternary.data.code == 0 ? componentInstanceNonary.GetRoleList() : responseQuaternary.data.code == 1011 ? componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.roleManager.roleUserBound")) : componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.roleManager.delFailed"));
      }).finally(function(this: any) {
        componentInstanceNonary.messageShowLoad = false;
      });
    },
    showPermissionModal: function(this: any, roleIdValueTertiary?: any) {
      var componentInstanceDenary = this;
      componentInstanceDenary.currentRole = extendsHelper({}, roleIdValueTertiary);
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
      }).then(function(this: any, responseQuinary?: any) {
        responseQuinary.data.code == 0 && (componentInstanceDenary.checkedKeys = (responseQuinary.data.permissions || []).filter(function(this: any, entryItemSeptenary?: any) {
          return Object.prototype.hasOwnProperty.call(componentInstanceDenary.permissionLabelMap, entryItemSeptenary);
        }), componentInstanceDenary.operationPermissions = responseQuinary.data.operationPermissions || {}, componentInstanceDenary.ensureCheckedOperationPermissions(), componentInstanceDenary.selectedMenuKey = componentInstanceDenary.checkedKeys.length > 0 ? componentInstanceDenary.checkedKeys[0] : "");
      }).catch(function(this: any) {
        componentInstanceDenary.$message.error(componentInstanceDenary.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function(this: any) {
        componentInstanceDenary.permissionLoading = false;
      });
    },
    handlePermissionSubmit: function(this: any) {
      var componentInstanceAuxiliary = this;
      componentInstanceAuxiliary.submitLoading = true;
      componentInstanceAuxiliary.ensureCheckedOperationPermissions();
      var roleIdRecordTertiary: Record<string, any> = {
        RoleId: componentInstanceAuxiliary.currentRole.RoleId,
        Permissions: componentInstanceAuxiliary.getCheckedMenuRoutes(),
        OperationPermissions: componentInstanceAuxiliary.getCheckedOperationPermissions()
      };
      systemApi.systemRoleUpdatePermissions(roleIdRecordTertiary).then(function(this: any, responseSenary?: any) {
        responseSenary.data.code == 200 || responseSenary.data.code == 0 ? (componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstanceAuxiliary.permissionModalVisible = false) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function(this: any) {
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function(this: any) {
        componentInstanceAuxiliary.submitLoading = false;
      });
    },
    showDevicePermissionModal: function(this: any, roleIdValueQuaternary?: any) {
      this.currentRole = extendsHelper({}, roleIdValueQuaternary);
      this.checkedDeviceKeys = [];
      this.devicePermissionTree = [];
      this.devicePermissionModalVisible = true;
      this.devicePermissionLoading = true;
      var componentInstanceAlternate = this;
      Promise.all([systemApi.systemRolePermissions({
        RoleId: roleIdValueQuaternary.RoleId
      }), monitorApi.monitorTree()]).then(function(this: any, inputValue?: any) {
        var computedValueSecondary = slicedToArray(inputValue, 2),
          memberValue = computedValueSecondary[0],
          memberValueSecondary = computedValueSecondary[1];
        memberValue.data.code == 0 && (componentInstanceAlternate.checkedDeviceKeys = memberValue.data.devicePermissions || []);
        componentInstanceAlternate.devicePermissionTree = componentInstanceAlternate.normalizeDeviceTree(memberValueSecondary.data.list || []);
      }).catch(function(this: any) {
        componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function(this: any) {
        componentInstanceAlternate.devicePermissionLoading = false;
      });
    },
    handleDevicePermissionSubmit: function(this: any) {
      var componentInstanceBackup = this;
      componentInstanceBackup.devicePermissionSubmitLoading = true;
      var roleIdRecordQuaternary: Record<string, any> = {
        RoleId: componentInstanceBackup.currentRole.RoleId,
        DevicePermissions: componentInstanceBackup.getCheckedDevicePermissions()
      };
      systemApi.systemRoleUpdateDevicePermissions(roleIdRecordQuaternary).then(function(this: any, responseSeptenary?: any) {
        responseSeptenary.data.code == 200 || responseSeptenary.data.code == 0 ? (componentInstanceBackup.$message.success(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstanceBackup.devicePermissionModalVisible = false) : componentInstanceBackup.$message.error(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function(this: any) {
        componentInstanceBackup.$message.error(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function(this: any) {
        componentInstanceBackup.devicePermissionSubmitLoading = false;
      });
    },
    handleDeviceCheck: function(this: any, resultValue?: any) {
      this.checkedDeviceKeys = resultValue;
    },
    normalizeDeviceTree: function(this: any, mapValueSecondary?: any) {
      var componentInstanceCached = this;
      return Array.isArray(mapValueSecondary) ? mapValueSecondary.map(function(this: any, entryItemOctonary?: any) {
        var normalizeDeviceTreeValue = componentInstanceCached.normalizeDeviceTree(entryItemOctonary.children || []),
          selectedValueQuinary = entryItemOctonary.value && entryItemOctonary.value.type === 1;
        return extendsHelper(extendsHelper({}, entryItemOctonary), {}, {
          disabled: !selectedValueQuinary,
          disableCheckbox: !selectedValueQuinary,
          children: normalizeDeviceTreeValue
        });
      }) : [];
    },
    getCheckedDevicePermissions: function(this: any) {
      var componentInstanceCandidate = this;
      return this.checkedDeviceKeys.filter(function(this: any, entryItemNonary?: any) {
        return componentInstanceCandidate.findDeviceNode(componentInstanceCandidate.devicePermissionTree, entryItemNonary);
      });
    },
    findDeviceNode: function(this: any, cellValue?: any, rowValue?: any) {
      var currentValueSecondary: any,
        computedValueTertiary = createForOfIteratorHelper(cellValue);
      try {
        for (computedValueTertiary.s(); !(currentValueSecondary = computedValueTertiary.n()).done;) {
          var fieldValue = currentValueSecondary.value;
          if (fieldValue.key === rowValue && fieldValue.value && fieldValue.value.type === 1) return true;
          if (fieldValue.children && this.findDeviceNode(fieldValue.children, rowValue)) return true;
        }
      } catch (currentValueTertiary: any) {
        computedValueTertiary.e(currentValueTertiary);
      } finally {
        computedValueTertiary.f();
      }
      return false;
    },
    handleMenuSelect: function(this: any, lengthValue?: any) {
      lengthValue && lengthValue.length > 0 && (this.selectedMenuKey = lengthValue[0]);
    },
    handleMenuCheck: function(this: any, lengthValueSecondary?: any, nodeValue?: any) {
      this.checkedKeys = lengthValueSecondary;
      nodeValue && nodeValue.node && nodeValue.node.eventKey ? this.selectedMenuKey = nodeValue.node.eventKey : !this.selectedMenuKey && lengthValueSecondary.length > 0 && (this.selectedMenuKey = lengthValueSecondary[0]);
      this.selectedMenuKey && -1 === lengthValueSecondary.indexOf(this.selectedMenuKey) && (this.selectedMenuKey = lengthValueSecondary.length > 0 ? lengthValueSecondary[0] : "");
      this.ensureCheckedOperationPermissions();
    },
    getMenuOperations: function(this: any, payloadValue?: any) {
      return this.operationPermissions[payloadValue] || ["view"];
    },
    getOperationOptions: function(this: any, fieldValueSecondary?: any) {
      var itemListTertiary: any[] = [{
        label: this.$t("account.settings.roleManager.operationView"),
        value: "view"
      }, {
        label: this.$t("account.settings.roleManager.operationAdd"),
        value: "add"
      }, {
        label: this.$t("account.settings.roleManager.operationEdit"),
        value: "edit"
      }, {
        label: this.$t("account.settings.roleManager.operationDelete"),
        value: "delete"
      }];
      return "/DataRecipe" === fieldValueSecondary && (itemListTertiary.push({
        label: this.$t("account.settings.roleManager.operationExecute"),
        value: "execute"
      }), itemListTertiary.push({
        label: this.$t("account.settings.roleManager.operationApprove"),
        value: "approve"
      })), itemListTertiary;
    },
    getMenuLabel: function(this: any, fieldValueTertiary?: any) {
      var value11Value = this.permissionLabelMap[fieldValueTertiary];
      return value11Value ? this.$t(value11Value) : fieldValueTertiary;
    },
    updateMenuOperations: function(this: any, fieldValueQuaternary?: any, lengthValueTertiary?: any) {
      var selectedValueSenary = lengthValueTertiary.length > 0 ? lengthValueTertiary : ["view"];
      this.operationPermissions = extendsHelper(extendsHelper({}, this.operationPermissions), {}, objectSpread({}, fieldValueQuaternary, selectedValueSenary));
    },
    ensureCheckedOperationPermissions: function(this: any) {
      var computedValueQuaternary = extendsHelper({}, this.operationPermissions);
      this.checkedKeys.forEach(function(this: any, entryItemDenary?: any) {
        computedValueQuaternary[entryItemDenary] && computedValueQuaternary[entryItemDenary].length !== 0 || (computedValueQuaternary[entryItemDenary] = ["view"]);
      });
      this.operationPermissions = computedValueQuaternary;
    },
    getCheckedOperationPermissions: function(this: any) {
      var componentInstanceCaptured = this,
        resultRecordSecondary: Record<string, any> = {};
      return this.checkedKeys.forEach(function(this: any, entryItemAuxiliary?: any) {
        resultRecordSecondary[entryItemAuxiliary] = componentInstanceCaptured.operationPermissions[entryItemAuxiliary] && componentInstanceCaptured.operationPermissions[entryItemAuxiliary].length > 0 ? componentInstanceCaptured.operationPermissions[entryItemAuxiliary] : ["view"];
      }), fromResult(this.checkedKeys).forEach(function(this: any, entryItemAlternate?: any) {
        if (!resultRecordSecondary[entryItemAlternate]) {
          var findValue = Object.keys(settingUserManagerRecord).find(function(this: any, entryItemBackup?: any) {
            return -1 !== (settingUserManagerRecord[entryItemBackup] || []).indexOf(entryItemAlternate) && resultRecordSecondary[entryItemBackup];
          });
          resultRecordSecondary[entryItemAlternate] = findValue ? toConsumableArray(resultRecordSecondary[findValue]) : ["view"];
        }
      }), resultRecordSecondary;
    },
    getCheckedMenuRoutes: function(this: any) {
      return fromResult(this.checkedKeys);
    }
  },
  watch: {
    "$i18n.locale": function(this: any) {
      this.permissionTree = this.buildPermissionTree(this.allMenuPermissions);
    }
  }
});
</script>
<style src="@/styles/views/system/RoleManager.css"></style>
