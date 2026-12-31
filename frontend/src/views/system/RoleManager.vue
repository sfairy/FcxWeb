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

<script>import toConsumableArray from "@babel/runtime/helpers/esm/toConsumableArray";
import objectSpread from "@babel/runtime/helpers/esm/objectSpread2";
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import slicedToArray from "@babel/runtime/helpers/esm/slicedToArray";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as systemApi from "@/api/services/SystemApi";
import * as monitorApi from "@/api/services/MonitorApi";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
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
    Array.from(valueSet).forEach(function (entryItem) {
      (settingUserManagerRecord[entryItem] || []).forEach(function (entryItemSecondary) {
        valueSet.has(entryItemSecondary) || (valueSet.add(entryItemSecondary), flagValue = true);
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
          selectedValue.menus.forEach(function (entryItemTertiary) {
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
    },
    filterPermissionsByWhitelist: function (currentValue, entryValue) {
      var componentInstanceSecondary = this,
        itemListSecondary = [];
      return (currentValue || []).forEach(function (entryItemQuaternary) {
        var selectedValueSecondary = entryItemQuaternary.children && entryItemQuaternary.children.length ? componentInstanceSecondary.filterPermissionsByWhitelist(entryItemQuaternary.children, entryValue) : [];
        if (entryValue[entryItemQuaternary.value] || selectedValueSecondary.length > 0) {
          var computedValue = extendsHelper({}, entryItemQuaternary);
          entryItemQuaternary.children && entryItemQuaternary.children.length ? computedValue.children = selectedValueSecondary : delete computedValue.children;
          itemListSecondary.push(computedValue);
        }
      }), itemListSecondary;
    },
    buildPermissionTree: function (mapValue) {
      var componentInstanceTertiary = this;
      return mapValue.map(function (entryItemQuinary) {
        return extendsHelper(extendsHelper({}, entryItemQuinary), {}, {
          displayLabel: componentInstanceTertiary.$t(entryItemQuinary.label),
          children: entryItemQuinary.children ? componentInstanceTertiary.buildPermissionTree(entryItemQuinary.children) : void 0
        });
      });
    },
    buildPermissionLabelMap: function (forEachValue) {
      var componentInstanceQuaternary = this,
        selectedValueTertiary = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return forEachValue.forEach(function (entryItemSenary) {
        selectedValueTertiary[entryItemSenary.value] = entryItemSenary.label;
        entryItemSenary.children && entryItemSenary.children.length > 0 && componentInstanceQuaternary.buildPermissionLabelMap(entryItemSenary.children, selectedValueTertiary);
      }), selectedValueTertiary;
    },
    GetRoleList: function () {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.roleList = [];
      componentInstanceQuinary.messageShowLoad = true;
      systemApi.systemRolesList().then(function (responseSecondary) {
        responseSecondary.data.code == 0 && (componentInstanceQuinary.roleList = responseSecondary.data.list);
      }).finally(function () {
        componentInstanceQuinary.messageShowLoad = false;
        componentInstanceQuinary.refIconLoading = false;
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
      var componentInstanceSenary = this;
      this.isEdit = false;
      this.currentRole = {};
      this.roleModalVisible = true;
      this.$nextTick(function () {
        componentInstanceSenary.roleForm.resetFields();
      });
    },
    showEditModal: function (roleIdValue) {
      var componentInstanceSeptenary = this;
      this.isEdit = true;
      this.currentRole = extendsHelper({}, roleIdValue);
      this.roleModalVisible = true;
      this.$nextTick(function () {
        componentInstanceSeptenary.roleForm.setFieldsValue({
          RoleId: roleIdValue.RoleId,
          RoleName: roleIdValue.RoleName,
          Description: roleIdValue.Description
        });
      });
    },
    handleRoleSubmit: function () {
      var componentInstanceOctonary = this;
      this.roleForm.validateFields(function (optionValue, itemIndex) {
        if (!optionValue) {
          componentInstanceOctonary.submitLoading = true;
          var roleIdRecord = {
            RoleId: itemIndex.RoleId,
            RoleName: itemIndex.RoleName,
            Description: itemIndex.Description || ""
          };
          (componentInstanceOctonary.isEdit ? systemApi.systemRoleEdit : systemApi.systemRoleAdd)(roleIdRecord).then(function (responseTertiary) {
            responseTertiary.data.code == 200 || responseTertiary.data.code == 0 ? (componentInstanceOctonary.$message.success(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editSuccess") : componentInstanceOctonary.$t("account.settings.roleManager.addSuccess")), componentInstanceOctonary.roleModalVisible = false, componentInstanceOctonary.GetRoleList()) : responseTertiary.data.code == 1009 ? componentInstanceOctonary.$message.error(componentInstanceOctonary.$t("account.settings.roleManager.roleExist")) : componentInstanceOctonary.$message.error(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editFailed") : componentInstanceOctonary.$t("account.settings.roleManager.addFailed"));
          }).catch(function () {
            componentInstanceOctonary.$message.error(componentInstanceOctonary.isEdit ? componentInstanceOctonary.$t("account.settings.roleManager.editFailed") : componentInstanceOctonary.$t("account.settings.roleManager.addFailed"));
          }).finally(function () {
            componentInstanceOctonary.submitLoading = false;
          });
        }
      });
    },
    RoleDel: function (roleIdValueSecondary) {
      var componentInstanceNonary = this,
        roleIdRecordSecondary = {
          RoleId: roleIdValueSecondary.RoleId
        };
      componentInstanceNonary.messageShowLoad = true;
      systemApi.systemRoleDel(roleIdRecordSecondary).then(function (responseQuaternary) {
        responseQuaternary.data.code == 200 || responseQuaternary.data.code == 0 ? componentInstanceNonary.GetRoleList() : responseQuaternary.data.code == 1011 ? componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.roleManager.roleUserBound")) : componentInstanceNonary.$message.error(componentInstanceNonary.$t("account.settings.roleManager.delFailed"));
      }).finally(function () {
        componentInstanceNonary.messageShowLoad = false;
      });
    },
    showPermissionModal: function (roleIdValueTertiary) {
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
      }).then(function (responseQuinary) {
        responseQuinary.data.code == 0 && (componentInstanceDenary.checkedKeys = (responseQuinary.data.permissions || []).filter(function (entryItemSeptenary) {
          return Object.prototype.hasOwnProperty.call(componentInstanceDenary.permissionLabelMap, entryItemSeptenary);
        }), componentInstanceDenary.operationPermissions = responseQuinary.data.operationPermissions || {}, componentInstanceDenary.ensureCheckedOperationPermissions(), componentInstanceDenary.selectedMenuKey = componentInstanceDenary.checkedKeys.length > 0 ? componentInstanceDenary.checkedKeys[0] : "");
      }).catch(function () {
        componentInstanceDenary.$message.error(componentInstanceDenary.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function () {
        componentInstanceDenary.permissionLoading = false;
      });
    },
    handlePermissionSubmit: function () {
      var componentInstanceAuxiliary = this;
      componentInstanceAuxiliary.submitLoading = true;
      componentInstanceAuxiliary.ensureCheckedOperationPermissions();
      var roleIdRecordTertiary = {
        RoleId: componentInstanceAuxiliary.currentRole.RoleId,
        Permissions: componentInstanceAuxiliary.getCheckedMenuRoutes(),
        OperationPermissions: componentInstanceAuxiliary.getCheckedOperationPermissions()
      };
      systemApi.systemRoleUpdatePermissions(roleIdRecordTertiary).then(function (responseSenary) {
        responseSenary.data.code == 200 || responseSenary.data.code == 0 ? (componentInstanceAuxiliary.$message.success(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstanceAuxiliary.permissionModalVisible = false) : componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function () {
        componentInstanceAuxiliary.$message.error(componentInstanceAuxiliary.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function () {
        componentInstanceAuxiliary.submitLoading = false;
      });
    },
    showDevicePermissionModal: function (roleIdValueQuaternary) {
      this.currentRole = extendsHelper({}, roleIdValueQuaternary);
      this.checkedDeviceKeys = [];
      this.devicePermissionTree = [];
      this.devicePermissionModalVisible = true;
      this.devicePermissionLoading = true;
      var componentInstanceAlternate = this;
      Promise.all([systemApi.systemRolePermissions({
        RoleId: roleIdValueQuaternary.RoleId
      }), monitorApi.monitorTree()]).then(function (inputValue) {
        var computedValueSecondary = slicedToArray(inputValue, 2),
          memberValue = computedValueSecondary[0],
          memberValueSecondary = computedValueSecondary[1];
        memberValue.data.code == 0 && (componentInstanceAlternate.checkedDeviceKeys = memberValue.data.devicePermissions || []);
        componentInstanceAlternate.devicePermissionTree = componentInstanceAlternate.normalizeDeviceTree(memberValueSecondary.data.list || []);
      }).catch(function () {
        componentInstanceAlternate.$message.error(componentInstanceAlternate.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function () {
        componentInstanceAlternate.devicePermissionLoading = false;
      });
    },
    handleDevicePermissionSubmit: function () {
      var componentInstanceBackup = this;
      componentInstanceBackup.devicePermissionSubmitLoading = true;
      var roleIdRecordQuaternary = {
        RoleId: componentInstanceBackup.currentRole.RoleId,
        DevicePermissions: componentInstanceBackup.getCheckedDevicePermissions()
      };
      systemApi.systemRoleUpdateDevicePermissions(roleIdRecordQuaternary).then(function (responseSeptenary) {
        responseSeptenary.data.code == 200 || responseSeptenary.data.code == 0 ? (componentInstanceBackup.$message.success(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionSuccess")), componentInstanceBackup.devicePermissionModalVisible = false) : componentInstanceBackup.$message.error(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function () {
        componentInstanceBackup.$message.error(componentInstanceBackup.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function () {
        componentInstanceBackup.devicePermissionSubmitLoading = false;
      });
    },
    handleDeviceCheck: function (resultValue) {
      this.checkedDeviceKeys = resultValue;
    },
    normalizeDeviceTree: function (mapValueSecondary) {
      var componentInstanceCached = this;
      return Array.isArray(mapValueSecondary) ? mapValueSecondary.map(function (entryItemOctonary) {
        var normalizeDeviceTreeValue = componentInstanceCached.normalizeDeviceTree(entryItemOctonary.children || []),
          selectedValueQuinary = entryItemOctonary.value && entryItemOctonary.value.type === 1;
        return extendsHelper(extendsHelper({}, entryItemOctonary), {}, {
          disabled: !selectedValueQuinary,
          disableCheckbox: !selectedValueQuinary,
          children: normalizeDeviceTreeValue
        });
      }) : [];
    },
    getCheckedDevicePermissions: function () {
      var componentInstanceCandidate = this;
      return this.checkedDeviceKeys.filter(function (entryItemNonary) {
        return componentInstanceCandidate.findDeviceNode(componentInstanceCandidate.devicePermissionTree, entryItemNonary);
      });
    },
    findDeviceNode: function (cellValue, rowValue) {
      var currentValueSecondary,
        computedValueTertiary = createForOfIteratorHelper(cellValue);
      try {
        for (computedValueTertiary.s(); !(currentValueSecondary = computedValueTertiary.n()).done;) {
          var fieldValue = currentValueSecondary.value;
          if (fieldValue.key === rowValue && fieldValue.value && fieldValue.value.type === 1) return true;
          if (fieldValue.children && this.findDeviceNode(fieldValue.children, rowValue)) return true;
        }
      } catch (currentValueTertiary) {
        computedValueTertiary.e(currentValueTertiary);
      } finally {
        computedValueTertiary.f();
      }
      return false;
    },
    handleMenuSelect: function (lengthValue) {
      lengthValue && lengthValue.length > 0 && (this.selectedMenuKey = lengthValue[0]);
    },
    handleMenuCheck: function (lengthValueSecondary, nodeValue) {
      this.checkedKeys = lengthValueSecondary;
      nodeValue && nodeValue.node && nodeValue.node.eventKey ? this.selectedMenuKey = nodeValue.node.eventKey : !this.selectedMenuKey && lengthValueSecondary.length > 0 && (this.selectedMenuKey = lengthValueSecondary[0]);
      this.selectedMenuKey && -1 === lengthValueSecondary.indexOf(this.selectedMenuKey) && (this.selectedMenuKey = lengthValueSecondary.length > 0 ? lengthValueSecondary[0] : "");
      this.ensureCheckedOperationPermissions();
    },
    getMenuOperations: function (payloadValue) {
      return this.operationPermissions[payloadValue] || ["view"];
    },
    getOperationOptions: function (fieldValueSecondary) {
      var itemListTertiary = [{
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
    getMenuLabel: function (fieldValueTertiary) {
      var value11Value = this.permissionLabelMap[fieldValueTertiary];
      return value11Value ? this.$t(value11Value) : fieldValueTertiary;
    },
    updateMenuOperations: function (fieldValueQuaternary, lengthValueTertiary) {
      var selectedValueSenary = lengthValueTertiary.length > 0 ? lengthValueTertiary : ["view"];
      this.operationPermissions = extendsHelper(extendsHelper({}, this.operationPermissions), {}, objectSpread({}, fieldValueQuaternary, selectedValueSenary));
    },
    ensureCheckedOperationPermissions: function () {
      var computedValueQuaternary = extendsHelper({}, this.operationPermissions);
      this.checkedKeys.forEach(function (entryItemDenary) {
        computedValueQuaternary[entryItemDenary] && computedValueQuaternary[entryItemDenary].length !== 0 || (computedValueQuaternary[entryItemDenary] = ["view"]);
      });
      this.operationPermissions = computedValueQuaternary;
    },
    getCheckedOperationPermissions: function () {
      var componentInstanceCaptured = this,
        resultRecordSecondary = {};
      return this.checkedKeys.forEach(function (entryItemAuxiliary) {
        resultRecordSecondary[entryItemAuxiliary] = componentInstanceCaptured.operationPermissions[entryItemAuxiliary] && componentInstanceCaptured.operationPermissions[entryItemAuxiliary].length > 0 ? componentInstanceCaptured.operationPermissions[entryItemAuxiliary] : ["view"];
      }), fromResult(this.checkedKeys).forEach(function (entryItemAlternate) {
        if (!resultRecordSecondary[entryItemAlternate]) {
          var findValue = Object.keys(settingUserManagerRecord).find(function (entryItemBackup) {
            return -1 !== (settingUserManagerRecord[entryItemBackup] || []).indexOf(entryItemAlternate) && resultRecordSecondary[entryItemBackup];
          });
          resultRecordSecondary[entryItemAlternate] = findValue ? toConsumableArray(resultRecordSecondary[findValue]) : ["view"];
        }
      }), resultRecordSecondary;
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
