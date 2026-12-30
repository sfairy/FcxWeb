<template>
<a-card>
  <a-space class="operator">
    <a-button type="primary" icon="plus" @click="showAddModal">
      {{ $t("account.settings.roleManager.addRole") }}</a-button>
      <a-button type="default" icon="sync" :loading="refIconLoading" @click="(event225) => (refresh())">
        {{ $t("dataModel.refModel") }}</a-button>
      </a-space>
      <a-spin :spinning="messageShowLoad" :tip="$t(&quot;account.settings.basic.loading&quot;)" style="padding: 1px">
        <a-table rowKey="RoleId" :pagination="pagination" :columns="columns" :data-source="roleList">
          <template v-for="(event241, event242) in columns">
            <template>
              <span :key="event242">
                {{ $t(event241.slotName) }}</span>
              </template>
            </template>
            <template #RoleId="slotProps">
              <div>
                <a-tag :color="getRoleColor(slotProps)">
                  {{ slotProps }}</a-tag>
                </div>
              </template>
              <template #action="slotProps">
                <div>
                  <a @click="(event233) => (showPermissionModal(slotIndex))">
                    <a-icon type="safety">
                    </a-icon>
                    {{ $t("account.settings.roleManager.permission") }}</a>
                    <a-divider type="vertical">
                    </a-divider>
                    <a @click="(event235) => (showDevicePermissionModal(slotIndex))">
                      <a-icon type="cluster">
                      </a-icon>
                      {{ $t("account.settings.roleManager.devicePermission") }}</a>
                      <a-divider type="vertical">
                      </a-divider>
                      <a @click="(event237) => (showEditModal(slotIndex))">
                        <a-icon type="edit">
                        </a-icon>
                        {{ $t("account.settings.roleManager.edit") }}</a>
                        <a-divider type="vertical">
                        </a-divider>
                        <a-popconfirm :title="$t(&quot;dataModel.deleteConfirm&quot;)" @confirm="(event239) => (RoleDel(slotIndex))">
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
                  <a-modal :title="isEdit?$t(&quot;account.settings.roleManager.editRole&quot;):$t(&quot;account.settings.roleManager.addRole&quot;)" :visible="roleModalVisible" :confirm-loading="submitLoading" @ok="handleRoleSubmit" @cancel="(event245) => { roleModalVisible=false; }">
                    <a-form :form="roleForm" layout="vertical">
                      <a-form-item :label="$t(&quot;account.settings.roleManager.roleId&quot;)">
                        <a-input :disabled="isEdit" :placeholder="$t(&quot;account.settings.roleManager.roleIdPlaceholder&quot;)" v-decorator="[&quot;RoleId&quot;,{rules:[{required:true,message:$t(&quot;account.settings.roleManager.roleIdRequired&quot;)}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t(&quot;account.settings.roleManager.roleName&quot;)">
                        <a-input :placeholder="$t(&quot;account.settings.roleManager.roleNamePlaceholder&quot;)" v-decorator="[&quot;RoleName&quot;,{rules:[{required:true,message:$t(&quot;account.settings.roleManager.roleNameRequired&quot;)}]}]">
                        </a-input>
                      </a-form-item>
                      <a-form-item :label="$t(&quot;account.settings.roleManager.roleDesc&quot;)">
                        <a-textarea :placeholder="$t(&quot;account.settings.roleManager.roleDescPlaceholder&quot;)" :auto-size="{minRows:2,maxRows:4}" v-decorator="[&quot;Description&quot;]">
                        </a-textarea>
                      </a-form-item>
                    </a-form>
                  </a-modal>
                  <a-modal :title="$t(&quot;account.settings.roleManager.permissionConfig&quot;)+&quot; - &quot;+currentRole.RoleName" :visible="permissionModalVisible" width="760px" :bodyStyle="{height:&quot;620px&quot;,overflow:&quot;hidden&quot;}" :confirm-loading="submitLoading" @ok="handlePermissionSubmit" @cancel="(event247) => { permissionModalVisible=false; }">
                    <a-spin :spinning="permissionLoading">
                      <div class="permission-block">
                        <div class="permission-title">
                          {{ $t("account.settings.roleManager.menuPermission") }}</div>
                          <div class="menu-permission-panel">
                            <div class="menu-tree-pane">
                              <a-tree :selectedKeys="selectedMenuKey?[selectedMenuKey]:[]" checkable="" :tree-data="permissionTree" :replaceFields="{title:&quot;displayLabel&quot;,key:&quot;value&quot;,children:&quot;children&quot;}" v-model="checkedKeys" @select="handleMenuSelect" @check="handleMenuCheck">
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
                                        <a-checkbox-group :value="getMenuOperations(selectedMenuKey)" :options="getOperationOptions(selectedMenuKey)" class="menu-operation-group" @change="(event251) => (updateMenuOperations(selectedMenuKey,event251))">
                                        </a-checkbox-group>
                                      </div>
                                    </div>
                                  </template>
                                  <template v-else>
                                    <a-empty :description="$t(&quot;account.settings.roleManager.menuPermission&quot;)">
                                    </a-empty>
                                  </template>
                                </div>
                              </div>
                            </div>
                          </a-spin>
                        </a-modal>
                        <a-modal :title="$t(&quot;account.settings.roleManager.devicePermissionConfig&quot;)+&quot; - &quot;+currentRole.RoleName" :visible="devicePermissionModalVisible" width="680px" :bodyStyle="{height:&quot;520px&quot;,overflow:&quot;hidden&quot;}" :confirm-loading="devicePermissionSubmitLoading" @ok="handleDevicePermissionSubmit" @cancel="(event253) => { devicePermissionModalVisible=false; }">
                          <a-spin :spinning="devicePermissionLoading">
                            <div class="permission-block device-permission-block">
                              <div class="permission-title">
                                {{ $t("account.settings.roleManager.devicePermission") }}</div>
                                <div class="device-permission-tip">
                                  {{ $t("account.settings.roleManager.devicePermissionTip") }}</div>
                                  <div class="device-tree-pane">
                                    <a-tree checkable="" :tree-data="devicePermissionTree" :replaceFields="{title:&quot;text&quot;,key:&quot;key&quot;,children:&quot;children&quot;}" :selectable="false" v-model="checkedDeviceKeys" @check="handleDeviceCheck">
                                    </a-tree>
                                  </div>
                                </div>
                              </a-spin>
                            </a-modal>
                          </a-card>
</template>

<script>import * as module_10 from "@/utils/modules/2909.js";
import * as module_11 from "@/utils/modules/ade3.js";
import * as module_12 from "@/utils/modules/b85c.js";
import * as module_13 from "@/utils/modules/3835.js";
import * as module_14 from "@/constants/modules/5530.js";
import * as module_15 from "@/constants/modules/1d40.js";
import * as module_16 from "@/constants/modules/600d.js";
import * as module_22 from "@/utils/modules/2877.js";
import * as __inline_c004 from "@/constants/modules/c004.js";
var list17 = [{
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
  record18 = {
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
function fn19(param41) {
  for (var instance42 = new Set(param41), local43 = true; local43;) {
    local43 = false;
    Array.from(instance42).forEach(function (param47) {
      (record18[param47] || []).forEach(function (param49) {
        instance42.has(param49) || (instance42.add(param49), local43 = true);
      });
    });
  }
  return Array.from(instance42);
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
      allMenuPermissions: list17,
      fullMenuPermissions: list17,
      scopedMenuPermissions: list17,
      menuScopeReady: false,
      devicePermissionTree: [],
      permissionLabelMap: this.buildPermissionLabelMap(list17),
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
      var vm51 = this;
      vm51.menuScopeReady = false;
      vm51.fullMenuPermissions = list17;
      module_15.cb().then(function (param53) {
        var local54 = param53.data || {},
          local55 = list17;
        if ((local54.code == 0 || local54.code == 200) && local54.configured && Array.isArray(local54.menus) && local54.menus.length > 0) {
          var record56 = {};
          local54.menus.forEach(function (param61) {
            record56[param61] = true;
          });
          local55 = vm51.filterPermissionsByWhitelist(list17, record56);
        }
        vm51.scopedMenuPermissions = local55;
        vm51.allMenuPermissions = local55;
        vm51.permissionLabelMap = vm51.buildPermissionLabelMap(local55);
        vm51.permissionTree = vm51.buildPermissionTree(local55);
      }).catch(function () {
        vm51.scopedMenuPermissions = list17;
        vm51.allMenuPermissions = list17;
        vm51.permissionTree = vm51.buildPermissionTree(list17);
      }).finally(function () {
        vm51.menuScopeReady = true;
      });
    },
    filterPermissionsByWhitelist: function (param63, param64) {
      var vm65 = this,
        list66 = [];
      return (param63 || []).forEach(function (param71) {
        var local72 = param71.children && param71.children.length ? vm65.filterPermissionsByWhitelist(param71.children, param64) : [];
        if (param64[param71.value] || local72.length > 0) {
          var local73 = module_14.a({}, param71);
          param71.children && param71.children.length ? local73.children = local72 : delete local73.children;
          list66.push(local73);
        }
      }), list66;
    },
    buildPermissionTree: function (param77) {
      var vm78 = this;
      return param77.map(function (param81) {
        return module_14.a(module_14.a({}, param81), {}, {
          displayLabel: vm78.$t(param81.label),
          children: param81.children ? vm78.buildPermissionTree(param81.children) : void 0
        });
      });
    },
    buildPermissionLabelMap: function (param83) {
      var vm84 = this,
        local85 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return param83.forEach(function (param89) {
        local85[param89.value] = param89.label;
        param89.children && param89.children.length > 0 && vm84.buildPermissionLabelMap(param89.children, local85);
      }), local85;
    },
    GetRoleList: function () {
      var vm91 = this;
      vm91.roleList = [];
      vm91.messageShowLoad = true;
      module_15.lb().then(function (param93) {
        param93.data.code == 0 && (vm91.roleList = param93.data.list);
      }).finally(function () {
        vm91.messageShowLoad = false;
        vm91.refIconLoading = false;
      });
    },
    getRoleColor: function (param95) {
      return {
        Admin: "red",
        Operator: "blue",
        User: "green"
      }[param95] || "orange";
    },
    showAddModal: function () {
      var vm97 = this;
      this.isEdit = false;
      this.currentRole = {};
      this.roleModalVisible = true;
      this.$nextTick(function () {
        vm97.roleForm.resetFields();
      });
    },
    showEditModal: function (param99) {
      var vm100 = this;
      this.isEdit = true;
      this.currentRole = module_14.a({}, param99);
      this.roleModalVisible = true;
      this.$nextTick(function () {
        vm100.roleForm.setFieldsValue({
          RoleId: param99.RoleId,
          RoleName: param99.RoleName,
          Description: param99.Description
        });
      });
    },
    handleRoleSubmit: function () {
      var vm103 = this;
      this.roleForm.validateFields(function (param105, param106) {
        if (!param105) {
          vm103.submitLoading = true;
          var record107 = {
            RoleId: param106.RoleId,
            RoleName: param106.RoleName,
            Description: param106.Description || ""
          };
          (vm103.isEdit ? module_15.hb : module_15.fb)(record107).then(function (param111) {
            param111.data.code == 200 || param111.data.code == 0 ? (vm103.$message.success(vm103.isEdit ? vm103.$t("account.settings.roleManager.editSuccess") : vm103.$t("account.settings.roleManager.addSuccess")), vm103.roleModalVisible = false, vm103.GetRoleList()) : param111.data.code == 1009 ? vm103.$message.error(vm103.$t("account.settings.roleManager.roleExist")) : vm103.$message.error(vm103.isEdit ? vm103.$t("account.settings.roleManager.editFailed") : vm103.$t("account.settings.roleManager.addFailed"));
          }).catch(function () {
            vm103.$message.error(vm103.isEdit ? vm103.$t("account.settings.roleManager.editFailed") : vm103.$t("account.settings.roleManager.addFailed"));
          }).finally(function () {
            vm103.submitLoading = false;
          });
        }
      });
    },
    RoleDel: function (param113) {
      var vm114 = this,
        record115 = {
          RoleId: param113.RoleId
        };
      vm114.messageShowLoad = true;
      module_15.gb(record115).then(function (param119) {
        param119.data.code == 200 || param119.data.code == 0 ? vm114.GetRoleList() : param119.data.code == 1011 ? vm114.$message.error(vm114.$t("account.settings.roleManager.roleUserBound")) : vm114.$message.error(vm114.$t("account.settings.roleManager.delFailed"));
      }).finally(function () {
        vm114.messageShowLoad = false;
      });
    },
    showPermissionModal: function (param121) {
      var vm122 = this;
      vm122.currentRole = module_14.a({}, param121);
      vm122.checkedKeys = [];
      vm122.selectedMenuKey = "";
      vm122.operationPermissions = {};
      vm122.permissionModalVisible = true;
      vm122.permissionLoading = true;
      var local123 = "Admin" === param121.RoleId ? vm122.fullMenuPermissions : vm122.scopedMenuPermissions;
      vm122.allMenuPermissions = local123;
      vm122.permissionLabelMap = vm122.buildPermissionLabelMap(local123);
      vm122.permissionTree = vm122.buildPermissionTree(local123);
      module_15.ib({
        RoleId: param121.RoleId
      }).then(function (param127) {
        param127.data.code == 0 && (vm122.checkedKeys = (param127.data.permissions || []).filter(function (param129) {
          return Object.prototype.hasOwnProperty.call(vm122.permissionLabelMap, param129);
        }), vm122.operationPermissions = param127.data.operationPermissions || {}, vm122.ensureCheckedOperationPermissions(), vm122.selectedMenuKey = vm122.checkedKeys.length > 0 ? vm122.checkedKeys[0] : "");
      }).catch(function () {
        vm122.$message.error(vm122.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function () {
        vm122.permissionLoading = false;
      });
    },
    handlePermissionSubmit: function () {
      var vm131 = this;
      vm131.submitLoading = true;
      vm131.ensureCheckedOperationPermissions();
      var record132 = {
        RoleId: vm131.currentRole.RoleId,
        Permissions: vm131.getCheckedMenuRoutes(),
        OperationPermissions: vm131.getCheckedOperationPermissions()
      };
      module_15.kb(record132).then(function (param135) {
        param135.data.code == 200 || param135.data.code == 0 ? (vm131.$message.success(vm131.$t("account.settings.roleManager.updatePermissionSuccess")), vm131.permissionModalVisible = false) : vm131.$message.error(vm131.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function () {
        vm131.$message.error(vm131.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function () {
        vm131.submitLoading = false;
      });
    },
    showDevicePermissionModal: function (param137) {
      this.currentRole = module_14.a({}, param137);
      this.checkedDeviceKeys = [];
      this.devicePermissionTree = [];
      this.devicePermissionModalVisible = true;
      this.devicePermissionLoading = true;
      var vm138 = this;
      Promise.all([module_15.ib({
        RoleId: param137.RoleId
      }), module_16.j()]).then(function (param141) {
        var local142 = module_13.a(param141, 2),
          local143 = local142[0],
          local144 = local142[1];
        local143.data.code == 0 && (vm138.checkedDeviceKeys = local143.data.devicePermissions || []);
        vm138.devicePermissionTree = vm138.normalizeDeviceTree(local144.data.list || []);
      }).catch(function () {
        vm138.$message.error(vm138.$t("account.settings.roleManager.loadPermissionFailed"));
      }).finally(function () {
        vm138.devicePermissionLoading = false;
      });
    },
    handleDevicePermissionSubmit: function () {
      var vm149 = this;
      vm149.devicePermissionSubmitLoading = true;
      var record150 = {
        RoleId: vm149.currentRole.RoleId,
        DevicePermissions: vm149.getCheckedDevicePermissions()
      };
      module_15.jb(record150).then(function (param153) {
        param153.data.code == 200 || param153.data.code == 0 ? (vm149.$message.success(vm149.$t("account.settings.roleManager.updatePermissionSuccess")), vm149.devicePermissionModalVisible = false) : vm149.$message.error(vm149.$t("account.settings.roleManager.updatePermissionFailed"));
      }).catch(function () {
        vm149.$message.error(vm149.$t("account.settings.roleManager.updatePermissionFailed"));
      }).finally(function () {
        vm149.devicePermissionSubmitLoading = false;
      });
    },
    handleDeviceCheck: function (param155) {
      this.checkedDeviceKeys = param155;
    },
    normalizeDeviceTree: function (param157) {
      var vm158 = this;
      return Array.isArray(param157) ? param157.map(function (param161) {
        var local162 = vm158.normalizeDeviceTree(param161.children || []),
          local163 = param161.value && param161.value.type === 1;
        return module_14.a(module_14.a({}, param161), {}, {
          disabled: !local163,
          disableCheckbox: !local163,
          children: local162
        });
      }) : [];
    },
    getCheckedDevicePermissions: function () {
      var vm167 = this;
      return this.checkedDeviceKeys.filter(function (param169) {
        return vm167.findDeviceNode(vm167.devicePermissionTree, param169);
      });
    },
    findDeviceNode: function (param171, param172) {
      var local173,
        local174 = module_12.a(param171);
      try {
        for (local174.s(); !(local173 = local174.n()).done;) {
          var local175 = local173.value;
          if (local175.key === param172 && local175.value && local175.value.type === 1) return true;
          if (local175.children && this.findDeviceNode(local175.children, param172)) return true;
        }
      } catch (local181) {
        local174.e(local181);
      } finally {
        local174.f();
      }
      return false;
    },
    handleMenuSelect: function (param183) {
      param183 && param183.length > 0 && (this.selectedMenuKey = param183[0]);
    },
    handleMenuCheck: function (param185, param186) {
      this.checkedKeys = param185;
      param186 && param186.node && param186.node.eventKey ? this.selectedMenuKey = param186.node.eventKey : !this.selectedMenuKey && param185.length > 0 && (this.selectedMenuKey = param185[0]);
      this.selectedMenuKey && -1 === param185.indexOf(this.selectedMenuKey) && (this.selectedMenuKey = param185.length > 0 ? param185[0] : "");
      this.ensureCheckedOperationPermissions();
    },
    getMenuOperations: function (param189) {
      return this.operationPermissions[param189] || ["view"];
    },
    getOperationOptions: function (param191) {
      var list192 = [{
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
      return "/DataRecipe" === param191 && (list192.push({
        label: this.$t("account.settings.roleManager.operationExecute"),
        value: "execute"
      }), list192.push({
        label: this.$t("account.settings.roleManager.operationApprove"),
        value: "approve"
      })), list192;
    },
    getMenuLabel: function (param195) {
      var local196 = this.permissionLabelMap[param195];
      return local196 ? this.$t(local196) : param195;
    },
    updateMenuOperations: function (param199, param200) {
      var local201 = param200.length > 0 ? param200 : ["view"];
      this.operationPermissions = module_14.a(module_14.a({}, this.operationPermissions), {}, module_11.a({}, param199, local201));
    },
    ensureCheckedOperationPermissions: function () {
      var local205 = module_14.a({}, this.operationPermissions);
      this.checkedKeys.forEach(function (param207) {
        local205[param207] && local205[param207].length !== 0 || (local205[param207] = ["view"]);
      });
      this.operationPermissions = local205;
    },
    getCheckedOperationPermissions: function () {
      var vm209 = this,
        record210 = {};
      return this.checkedKeys.forEach(function (param213) {
        record210[param213] = vm209.operationPermissions[param213] && vm209.operationPermissions[param213].length > 0 ? vm209.operationPermissions[param213] : ["view"];
      }), fn19(this.checkedKeys).forEach(function (param215) {
        if (!record210[param215]) {
          var local216 = Object.keys(record18).find(function (param219) {
            return -1 !== (record18[param219] || []).indexOf(param215) && record210[param219];
          });
          record210[param215] = local216 ? module_10.a(record210[local216]) : ["view"];
        }
      }), record210;
    },
    getCheckedMenuRoutes: function () {
      return fn19(this.checkedKeys);
    }
  },
  watch: {
    "$i18n.locale": function () {
      this.permissionTree = this.buildPermissionTree(this.allMenuPermissions);
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
