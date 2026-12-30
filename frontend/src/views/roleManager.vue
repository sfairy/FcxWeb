<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="showAddModal">
      {{ $t("account.settings.roleManager.addRole") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(clickEvent) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" :tip="$t('account.settings.basic.loading')" style="padding: 1px">
        <a-table rowKey="RoleId" :pagination="pagination" :columns="columns" :data-source="roleList">
          <template v-for="(vforEvent, vforEvent2) in columns">
            <template>
              <span :key="vforEvent2">
                {{ $t(vforEvent.slotName) }}</span>
              </template>
            </template>
            <template #RoleId="slotScope">
              <div>
                <a-tag :color="getRoleColor(slotScope)">
                  {{ slotScope }}</a-tag>
                </div>
              </template>
              <template #action="slotScope">
                <div>
                  <a @click="(clickEvent2) => (showPermissionModal(slotData))">
                    <a-icon type="safety">
                    </a-icon>
                    {{ $t("account.settings.roleManager.permission") }}</a>
                    <a-divider type="vertical">
                    </a-divider>
                    <a @click="(clickEvent3) => (showDevicePermissionModal(slotData))">
                      <a-icon type="cluster">
                      </a-icon>
                      {{ $t("account.settings.roleManager.devicePermission") }}</a>
                      <a-divider type="vertical">
                      </a-divider>
                      <a @click="(clickEvent4) => (showEditModal(slotData))">
                        <a-icon type="edit">
                        </a-icon>
                        {{ $t("account.settings.roleManager.edit") }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t('dataModel.deleteConfirm')" @confirm="(confirmEvent) => (RoleDel(slotData))">
                          <a-icon slot="icon" type="question-circle-o" style="color: red">
                          </a-icon>
                          <a style="color: #eb2f96">
                            <a-icon type="delete">
                            </a-icon>
                            {{ $t("dataModel.delete") }}</a>
                          </a-popconfirm>
                        </div>
                      </template>
                    </a-table>
                  </a-spin>
                  <a-modal :title="isEdit?$t('account.settings.roleManager.editRole'):$t('account.settings.roleManager.addRole')" :visible="roleModalVisible" :confirm-loading="submitLoading" @ok="handleRoleSubmit" @cancel="(cancelEvent) => { roleModalVisible=false; }">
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
                  <a-modal :title="$t('account.settings.roleManager.permissionConfig')+' - '+currentRole.RoleName" :visible="permissionModalVisible" width="760px" :bodyStyle="{height:'620px',overflow:'hidden'}" :confirm-loading="submitLoading" @ok="handlePermissionSubmit" @cancel="(cancelEvent2) => { permissionModalVisible=false; }">
                    <a-spin :spinning="permissionLoading">
                      <div class="permission-block">
                        <div class="permission-title">
                          {{ $t("account.settings.roleManager.menuPermission") }}</div>
                          <div class="menu-permission-panel">
                            <div class="menu-tree-pane">
                              <a-tree :selectedKeys="selectedMenuKey?[selectedMenuKey]:[]" checkable="" :tree-data="permissionTree" :replaceFields="{title:'displayLabel',key:'value',children:'children'}" v-model="checkedKeys" @select="handleMenuSelect" @check="handleMenuCheck">
                              </a-tree>
                            </div>
                            <div class="menu-operation-pane">
                              <div class="menu-operation-title">
                                {{ $t("account.settings.roleManager.operationPermission") }}</div>
                                <template v-if="selectedMenuKey">
                                  <div class="menu-operation-list">
                                    <div class="menu-operation-row">
                                      <div :title="getMenuLabel(selectedMenuKey)" class="menu-operation-name">
                                        {{ getMenuLabel(selectedMenuKey) }}</div>
                                        <a-checkbox-group :value="getMenuOperations(selectedMenuKey)" :options="getOperationOptions(selectedMenuKey)" class="menu-operation-group" @change="(changeEvent) => (updateMenuOperations(selectedMenuKey,changeEvent))">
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
                        <a-modal :title="$t('account.settings.roleManager.devicePermissionConfig')+' - '+currentRole.RoleName" :visible="devicePermissionModalVisible" width="680px" :bodyStyle="{height:'520px',overflow:'hidden'}" :confirm-loading="devicePermissionSubmitLoading" @ok="handleDevicePermissionSubmit" @cancel="(cancelEvent3) => { devicePermissionModalVisible=false; }">
                          <a-spin :spinning="devicePermissionLoading">
                            <div class="permission-block device-permission-block">
                              <div class="permission-title">
                                {{ $t("account.settings.roleManager.devicePermission") }}</div>
                                <div class="device-permission-tip">
                                  {{ $t("account.settings.roleManager.devicePermissionTip") }}</div>
                                  <div class="device-tree-pane">
                                    <a-tree checkable="" :tree-data="devicePermissionTree" :replaceFields="{title:'text',key:'key',children:'children'}" :selectable="false" v-model="checkedDeviceKeys" @check="handleDeviceCheck">
                                    </a-tree>
                                  </div>
                                </div>
                              </a-spin>
                            </a-modal>
                          </a-card>
</template>

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as systemApi from "@/api/services/systemApi.js";
import * as monitorApi from "@/api/services/monitorApi.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
var itemList = [{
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
  settingUserManagerRecord = {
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
function fromResult(itemValue) {
  for (var valueSet = new Set(itemValue), flagValue = true; flagValue;) {
    flagValue = false;
    Array.from(valueSet).forEach(function (item) {
      (settingUserManagerRecord[item] || []).forEach(function (item2) {
        valueSet.has(item2) || (valueSet.add(item2), flagValue = true);
      });
    });
  }
  return Array.from(valueSet);
}
export default {
  name: "RoleManager",
  data: function () {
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
  created: function () {
    this.loadMenuScope();
    this.GetRoleList();
  },
  methods: {
    refresh: function () {
      this.refIconLoading = true;
      this.GetRoleList();
    },
    loadMenuScope: function () {
      var componentInstance = this;
      componentInstance.menuScopeReady = false;
      componentInstance.fullMenuPermissions = itemList;
      systemApi.projectMenuGetPool().then(function (response) {
        var selectedValue = response.data || {},
          localValue = itemList;
        if ((selectedValue.code == 0 || selectedValue.code == 200) && selectedValue.configured && Array.isArray(selectedValue.menus) && selectedValue.menus.length > 0) {
          var resultRecord = {};
          selectedValue.menus.forEach(function (item3) {
            resultRecord[item3] = true;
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
    },
    filterPermissionsByWhitelist: function (currentValue, entryValue) {
      var componentInstance2 = this,
        itemList2 = [];
      return (currentValue || []).forEach(function (item4) {
        var selectedValue2 = item4.children && item4.children.length ? componentInstance2.filterPermissionsByWhitelist(item4.children, entryValue) : [];
        if (entryValue[item4.value] || selectedValue2.length > 0) {
          var computedValue = extendsHelper({}, item4);
          item4.children && item4.children.length ? computedValue.children = selectedValue2 : delete computedValue.children;
          itemList2.push(computedValue);
        }
      }), itemList2;
    },
    buildPermissionTree: function (mapValue) {
      var componentInstance3 = this;
      return mapValue.map(function (item5) {
        return extendsHelper(extendsHelper({}, item5), {}, {
          displayLabel: componentInstance3.$t(item5.label),
          children: item5.children ? componentInstance3.buildPermissionTree(item5.children) : void 0
        });
      });
    },
    buildPermissionLabelMap: function (forEachValue) {
      var componentInstance4 = this,
        selectedValue3 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return forEachValue.forEach(function (item6) {
        selectedValue3[item6.value] = item6.label;
        item6.children && item6.children.length > 0 && componentInstance4.buildPermissionLabelMap(item6.children, selectedValue3);
      }), selectedValue3;
    },
    GetRoleList: function () {
      var componentInstance5 = this;
      componentInstance5.roleList = [];
      componentInstance5.messageShowLoad = true;
      systemApi.systemRolesList().then(function (response2) {
        response2.data.code == 0 && (componentInstance5.roleList = response2.data.list);
      }).finally(function () {
        componentInstance5.messageShowLoad = false;
        componentInstance5.refIconLoading = false;
      });
    },
    getRoleColor: function (dataValue) {
      return {
        Admin: "red",
        Operator: "blue",
        User: "green"
      }[dataValue] || "orange";
    },
    showAddModal: function () {
      var componentInstance6 = this;
      this.isEdit = false;
      this.currentRole = {};
      this.roleModalVisible = true;
      this.$nextTick(function () {
        componentInstance6.roleForm.resetFields();
      });
    },
    showEditModal: function (roleIdValue) {
      var componentInstance7 = this;
      this.isEdit = true;
      this.currentRole = extendsHelper({}, roleIdValue);
      this.roleModalVisible = true;
      this.$nextTick(function () {
        componentInstance7.roleForm.setFieldsValue({
          RoleId: roleIdValue.RoleId,
          RoleName: roleIdValue.RoleName,
          Description: roleIdValue.Description
        });
      });
    },
    handleRoleSubmit: function () {
      var componentInstance8 = this;
      this.roleForm.validateFields(function (optionValue, itemIndex) {
        if (!optionValue) {
          componentInstance8.submitLoading = true;
          var roleIdRecord = {
            RoleId: itemIndex.RoleId,
            RoleName: itemIndex.RoleName,
            Description: itemIndex.Description || ""
          };
          (componentInstance8.isEdit ? systemApi.systemRoleEdit : systemApi.systemRoleAdd)(roleIdRecord).then(function (response3) {
            response3.data.code == 200 || response3.data.code == 0 ? (componentInstance8.$message.success(componentInstance8.isEdit ? componentInstance8.$t("account.settings.roleManager.editSuccess") : componentInstance8.$t("account.settings.roleManager.addSuccess")), componentInstance8.roleModalVisible = false, componentInstance8.GetRoleList()) : response3.data.code == 1009 ? componentInstance8.$message.error(componentInstance8.$t("account.settings.roleManager.roleExist")) : componentInstance8.$message.error(componentInstance8.isEdit ? componentInstance8.$t("account.settings.roleManager.editFailed") : componentInstance8.$t("account.settings.roleManager.addFailed"));
          }).catch(function () {
            componentInstance8.$message.error(componentInstance8.isEdit ? componentInstance8.$t("account.settings.roleManager.editFailed") : componentInstance8.$t("account.settings.roleManager.addFailed"));
          }).finally(function () {
            componentInstance8.submitLoading = false;
          });
        }
      });
    },
    RoleDel: function (roleIdValue2) {
      var componentInstance9 = this,
        roleIdRecord2 = {
          RoleId: roleIdValue2.RoleId
        };
      componentInstance9.messageShowLoad = true;
      systemApi.systemRoleDel(roleIdRecord2).then(function (response4) {
        response4.data.code == 200 || response4.data.code == 0 ? componentInstance9.GetRoleList() : response4.data.code == 1011 ? componentInstance9.$message.error(componentInstance9.$t("account.settings.roleManager.roleUserBound")) : componentInstance9.$message.error(componentInstance9.$t("account.settings.roleManager.delFailed"));
      }).finally(function () {
        componentInstance9.messageShowLoad = false;
      });
    },
    showPermissionModal: function (roleIdValue3) {
      var componentInstance10 = this;
      componentInstance10.currentRole = extendsHelper({}, roleIdValue3);
      componentInstance10.checkedKeys = [];
      componentInstance10.selectedMenuKey = "";
      componentInstance10.operationPermissions = {};
      componentInstance10.permissionModalVisible = true;
      componentInstance10.permissionLoading = true;
      var selectedValue4 = "Admin" === roleIdValue3.RoleId ? componentInstance10.fullMenuPermissions : componentInstance10.scopedMenuPermissions;
      componentInstance10.allMenuPermissions = selectedValue4;
      componentInstance10.permissionLabelMap = componentInstance10.buildPermissionLabelMap(selectedValue4);
      componentInstance10.permissionTree = componentInstance10.buildPermissionTree(selectedValue4);
      systemApi.systemRolePermissions({
        RoleId: roleIdValue3.RoleId
      }).then(function (response5) {
        response5.data.code == 0 && (componentInstance10.checkedKeys = (response5.data.permissions || []).filter(function (item7) {
          return Object.prototype.hasOwnProperty.call(componentInstance10.permissionLabelMap, item7);
        }), componentInstance10.operationPermissions = response5.data.operationPermissions || {}, componentInstance10.ensureCheckedOperationPermissions(), componentInstance10.selectedMenuKey = componentInstance10.checkedKeys.length > 0 ? componentInstance10.checkedKeys[0] : "");
      }).catch(function () {
        componentInstance10.$message.error(componentInstance10.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function () {
        componentInstance10.permissionLoading = false;
      });
    },
    handlePermissionSubmit: function () {
      var componentInstance11 = this;
      componentInstance11.submitLoading = true;
      componentInstance11.ensureCheckedOperationPermissions();
      var roleIdRecord3 = {
        RoleId: componentInstance11.currentRole.RoleId,
        Permissions: componentInstance11.getCheckedMenuRoutes(),
        OperationPermissions: componentInstance11.getCheckedOperationPermissions()
      };
      systemApi.systemRoleUpdatePermissions(roleIdRecord3).then(function (response6) {
        response6.data.code == 200 || response6.data.code == 0 ? (componentInstance11.$message.success(componentInstance11.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstance11.permissionModalVisible = false) : componentInstance11.$message.error(componentInstance11.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function () {
        componentInstance11.$message.error(componentInstance11.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function () {
        componentInstance11.submitLoading = false;
      });
    },
    showDevicePermissionModal: function (roleIdValue4) {
      this.currentRole = extendsHelper({}, roleIdValue4);
      this.checkedDeviceKeys = [];
      this.devicePermissionTree = [];
      this.devicePermissionModalVisible = true;
      this.devicePermissionLoading = true;
      var componentInstance12 = this;
      Promise.all([systemApi.systemRolePermissions({
        RoleId: roleIdValue4.RoleId
      }), monitorApi.monitorTree()]).then(function (inputValue) {
        var computedValue2 = slicedToArray(inputValue, 2),
          memberValue = computedValue2[0],
          memberValue2 = computedValue2[1];
        memberValue.data.code == 0 && (componentInstance12.checkedDeviceKeys = memberValue.data.devicePermissions || []);
        componentInstance12.devicePermissionTree = componentInstance12.normalizeDeviceTree(memberValue2.data.list || []);
      }).catch(function () {
        componentInstance12.$message.error(componentInstance12.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function () {
        componentInstance12.devicePermissionLoading = false;
      });
    },
    handleDevicePermissionSubmit: function () {
      var componentInstance13 = this;
      componentInstance13.devicePermissionSubmitLoading = true;
      var roleIdRecord4 = {
        RoleId: componentInstance13.currentRole.RoleId,
        DevicePermissions: componentInstance13.getCheckedDevicePermissions()
      };
      systemApi.systemRoleUpdateDevicePermissions(roleIdRecord4).then(function (response7) {
        response7.data.code == 200 || response7.data.code == 0 ? (componentInstance13.$message.success(componentInstance13.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstance13.devicePermissionModalVisible = false) : componentInstance13.$message.error(componentInstance13.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function () {
        componentInstance13.$message.error(componentInstance13.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function () {
        componentInstance13.devicePermissionSubmitLoading = false;
      });
    },
    handleDeviceCheck: function (resultValue) {
      this.checkedDeviceKeys = resultValue;
    },
    normalizeDeviceTree: function (mapValue2) {
      var componentInstance14 = this;
      return Array.isArray(mapValue2) ? mapValue2.map(function (item8) {
        var normalizeDeviceTreeValue = componentInstance14.normalizeDeviceTree(item8.children || []),
          selectedValue5 = item8.value && item8.value.type === 1;
        return extendsHelper(extendsHelper({}, item8), {}, {
          disabled: !selectedValue5,
          disableCheckbox: !selectedValue5,
          children: normalizeDeviceTreeValue
        });
      }) : [];
    },
    getCheckedDevicePermissions: function () {
      var componentInstance15 = this;
      return this.checkedDeviceKeys.filter(function (item9) {
        return componentInstance15.findDeviceNode(componentInstance15.devicePermissionTree, item9);
      });
    },
    findDeviceNode: function (cellValue, rowValue) {
      var localValue2,
        computedValue3 = createForOfIteratorHelper(cellValue);
      try {
        for (computedValue3.s(); !(localValue2 = computedValue3.n()).done;) {
          var fieldValue = localValue2.value;
          if (fieldValue.key === rowValue && fieldValue.value && fieldValue.value.type === 1) return true;
          if (fieldValue.children && this.findDeviceNode(fieldValue.children, rowValue)) return true;
        }
      } catch (localValue3) {
        computedValue3.e(localValue3);
      } finally {
        computedValue3.f();
      }
      return false;
    },
    handleMenuSelect: function (lengthValue) {
      lengthValue && lengthValue.length > 0 && (this.selectedMenuKey = lengthValue[0]);
    },
    handleMenuCheck: function (lengthValue2, nodeValue) {
      this.checkedKeys = lengthValue2;
      nodeValue && nodeValue.node && nodeValue.node.eventKey ? this.selectedMenuKey = nodeValue.node.eventKey : !this.selectedMenuKey && lengthValue2.length > 0 && (this.selectedMenuKey = lengthValue2[0]);
      this.selectedMenuKey && -1 === lengthValue2.indexOf(this.selectedMenuKey) && (this.selectedMenuKey = lengthValue2.length > 0 ? lengthValue2[0] : "");
      this.ensureCheckedOperationPermissions();
    },
    getMenuOperations: function (payloadValue) {
      return this.operationPermissions[payloadValue] || ["view"];
    },
    getOperationOptions: function (valueA) {
      var itemList3 = [{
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
      return "/DataRecipe" === valueA && (itemList3.push({
        label: this.$t("account.settings.roleManager.operationExecute"),
        value: "execute"
      }), itemList3.push({
        label: this.$t("account.settings.roleManager.operationApprove"),
        value: "approve"
      })), itemList3;
    },
    getMenuLabel: function (valueB) {
      var value11Value = this.permissionLabelMap[valueB];
      return value11Value ? this.$t(value11Value) : valueB;
    },
    updateMenuOperations: function (valueC, lengthValue3) {
      var selectedValue6 = lengthValue3.length > 0 ? lengthValue3 : ["view"];
      this.operationPermissions = extendsHelper(extendsHelper({}, this.operationPermissions), {}, objectSpread({}, valueC, selectedValue6));
    },
    ensureCheckedOperationPermissions: function () {
      var computedValue4 = extendsHelper({}, this.operationPermissions);
      this.checkedKeys.forEach(function (item10) {
        computedValue4[item10] && computedValue4[item10].length !== 0 || (computedValue4[item10] = ["view"]);
      });
      this.operationPermissions = computedValue4;
    },
    getCheckedOperationPermissions: function () {
      var componentInstance16 = this,
        resultRecord2 = {};
      return this.checkedKeys.forEach(function (item11) {
        resultRecord2[item11] = componentInstance16.operationPermissions[item11] && componentInstance16.operationPermissions[item11].length > 0 ? componentInstance16.operationPermissions[item11] : ["view"];
      }), fromResult(this.checkedKeys).forEach(function (item12) {
        if (!resultRecord2[item12]) {
          var findValue = Object.keys(settingUserManagerRecord).find(function (item13) {
            return -1 !== (settingUserManagerRecord[item13] || []).indexOf(item12) && resultRecord2[item13];
          });
          resultRecord2[item12] = findValue ? toConsumableArray(resultRecord2[findValue]) : ["view"];
        }
      }), resultRecord2;
    },
    getCheckedMenuRoutes: function () {
      return fromResult(this.checkedKeys);
    }
  },
  watch: {
    "$i18n.locale": function () {
      this.permissionTree = this.buildPermissionTree(this.allMenuPermissions);
    }
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-4647540c.css */
.week-mode {
  overflow: hidden;
  -webkit-filter: invert(80%);
  filter: invert(80%);
}
.beauty-scroll {
  -ms-overflow-style: none;
  position: relative;
}
.beauty-scroll::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.beauty-scroll::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.beauty-scroll::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0);
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu,
.ant-select-dropdown-menu,
.ant-select-tree {
  -ms-overflow-style: none;
}
.ant-cascader-menu::-webkit-scrollbar,
.ant-select-dropdown-menu::-webkit-scrollbar,
.ant-select-tree::-webkit-scrollbar {
  width: 3px;
  height: 1px;
}
.ant-cascader-menu::-webkit-scrollbar-thumb,
.ant-select-dropdown-menu::-webkit-scrollbar-thumb,
.ant-select-tree::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #13c2c2;
}
.ant-cascader-menu::-webkit-scrollbar-track,
.ant-select-dropdown-menu::-webkit-scrollbar-track,
.ant-select-tree::-webkit-scrollbar-track {
  border-radius: 3px;
  background: #87e8de;
}
.ant-cascader-menu::-webkit-scrollbar-button,
.ant-select-dropdown-menu::-webkit-scrollbar-button,
.ant-select-tree::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.split-right:not(:last-child) {
  border-right: 1px solid rgba(98, 98, 98, 0.2);
}
.disabled {
  cursor: not-allowed;
  color: rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
#nprogress {
  pointer-events: none;
}
#nprogress .bar {
  background: #13c2c2;
  position: fixed;
  z-index: 1031;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
#nprogress .peg {
  display: block;
  position: absolute;
  right: 0;
  width: 100px;
  height: 100%;
  -webkit-box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  box-shadow: 0 0 10px #13c2c2, 0 0 5px #13c2c2;
  opacity: 1;
  -webkit-transform: rotate(3deg) translateY(-4px);
  transform: rotate(3deg) translateY(-4px);
}
#nprogress .spinner {
  display: block;
  position: fixed;
  z-index: 1031;
  top: 15px;
  right: 15px;
}
#nprogress .spinner-icon {
  width: 18px;
  height: 18px;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border: 2px solid transparent;
  border-top-color: #13c2c2;
  border-left-color: #13c2c2;
  border-radius: 50%;
  -webkit-animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
  animation: nprogress-spinner-5fe1246f 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-5fe1246f {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.operator {
  margin-bottom: 18px;
}
.ant-table-thead > tr > th {
  padding: 10px 10px;
  overflow-wrap: break-word;
}
.ant-table-tbody > tr > td {
  padding: 7px 5px;
  overflow-wrap: break-word;
}
.ant-table-thead > tr > th {
  color: #909399;
  font-weight: 500;
  text-align: left;
  -webkit-transition: background 0.3s ease;
  transition: background 0.3s ease;
}
.permission-block {
  margin-bottom: 8px;
}
.permission-title {
  margin-bottom: 10px;
  color: #606266;
  font-weight: 500;
}
.menu-permission-panel {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  gap: 12px;
  min-height: 320px;
}
.menu-operation-pane,
.menu-tree-pane {
  max-height: 470px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  background: #fff;
}
.menu-tree-pane {
  padding: 8px 8px 8px 4px;
  min-height: 310px;
}
.menu-operation-pane {
  padding: 10px 12px;
  max-height: none;
}
.menu-operation-title {
  margin-bottom: 10px;
  color: #606266;
  font-size: 13px;
  font-weight: 500;
}
.menu-operation-list {
  display: block;
}
.menu-operation-row {
  display: grid;
  grid-template-columns: minmax(120px, 160px) 1fr;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 16px;
  min-height: 38px;
  padding: 4px 0;
}
.menu-operation-name {
  min-width: 0;
  overflow: hidden;
  color: #303133;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu-operation-group {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  min-width: 0;
  -webkit-column-gap: 22px;
  -moz-column-gap: 22px;
  column-gap: 22px;
  -ms-flex-wrap: nowrap;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.menu-operation-group .ant-checkbox-wrapper {
  margin-left: 0;
  line-height: 24px;
  white-space: nowrap;
}
.device-permission-block {
  height: 100%;
  margin-bottom: 0;
}
.device-permission-tip {
  margin-bottom: 8px;
  color: #909399;
  font-size: 12px;
}
.device-tree-pane {
  height: 430px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 8px 8px 8px 4px;
  background: #fff;
}
</style>
