// Router routes for the ops domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/root",
    redirect: "/dashboard"
  }
];

export const children: RouteRecordRaw[] = [
{
      path: "/dashboard",
      name: "资源统计",
      component: () => import("@/views/ops/Dashboard.vue"),
      meta:     {
      "name": "dashboard",
      "title": "资源统计",
      "parent": "root",
      "hidden": false,
      "icon": "dashboard",
      "chunks": [
        "chunk-15affcd2",
        "vendor"
      ]
    }
    },
{
      path: "/Maintenance",
      name: "维保管理",
      component: () => import("@/views/ops/Maintenance.vue"),
      meta:     {
      "name": "Maintenance",
      "title": "维保管理",
      "parent": "root",
      "hidden": false,
      "icon": "tool",
      "authority": {
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      }
    }
    },
{
      path: "/Maintenance/MaintenancePlan",
      name: "维保计划",
      component: () => import("@/views/ops/MaintenancePlan.vue"),
      meta:     {
      "name": "MaintenancePlan",
      "title": "维保计划",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/Plan",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
{
      path: "/Maintenance/MaintenanceRepair",
      name: "维保报修",
      component: () => import("@/views/ops/MaintenanceRepair.vue"),
      meta:     {
      "name": "MaintenanceRepair",
      "title": "维保报修",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/Repair",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
{
      path: "/Maintenance/MaintenanceWorkOrder",
      name: "工单管理",
      component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
      meta:     {
      "name": "MaintenanceWorkOrder",
      "title": "工单管理",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/WorkOrder",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
{
      path: "/Maintenance/MaintenanceMyWorkOrder",
      name: "我的工单",
      component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
      meta:     {
      "name": "MaintenanceMyWorkOrder",
      "title": "我的工单",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/MyWorkOrder",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
{
      path: "/Maintenance/MaintenanceDeviceArchive",
      name: "设备档案",
      component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
      meta:     {
      "name": "MaintenanceDeviceArchive",
      "title": "设备档案",
      "parent": "Maintenance",
      "hidden": false,
      "authority": {
        "permission": "/Maintenance/DeviceArchive",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-6da76c56",
        "vendor"
      ]
    }
    },
{
      path: "/Real-timeAlarm",
      name: "实时告警",
      component: () => import("@/views/ops/RealTimeAlarm.vue"),
      meta:     {
      "name": "Real-timeAlarm",
      "title": "实时告警",
      "parent": "root",
      "hidden": false,
      "icon": "bell",
      "chunks": [
        "chunk-3e1a3405",
        "vendor"
      ]
    }
    },
{
      path: "/AlarmStrategy",
      name: "告警策略",
      component: () => import("@/views/ops/AlarmStrategy.vue"),
      meta:     {
      "name": "AlarmStrategy",
      "title": "告警策略",
      "parent": "root",
      "hidden": false,
      "icon": "alert"
    }
    },
{
      path: "/AlarmStrategy/ModelTrigger",
      name: "模型触发器",
      component: () => import("@/views/ops/ModelTrigger.vue"),
      meta:     {
      "name": "ModelTrigger",
      "title": "模型触发器",
      "parent": "AlarmStrategy",
      "hidden": false,
      "icon": "thunderbolt",
      "chunks": [
        "chunk-e2f24bde"
      ]
    }
    },
{
      path: "/AlarmStrategy/AlarmRestoreMask",
      name: "告警恢复",
      component: () => import("@/views/ops/AlarmRestoreMask.vue"),
      meta:     {
      "name": "AlarmRestoreMask",
      "title": "告警恢复",
      "parent": "AlarmStrategy",
      "hidden": false,
      "icon": "undo",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-05a7519c"
      ]
    }
    },
{
      path: "/TaskPlan",
      name: "任务计划",
      component: () => import("@/views/ops/TaskPlan.vue"),
      meta:     {
      "name": "TaskPlan",
      "title": "任务计划",
      "parent": "root",
      "hidden": false,
      "icon": "schedule",
      "chunks": [
        "chunk-a1452214",
        "chunk-48563df2",
        "vendor"
      ]
    }
    },
{
      path: "/Network/Redundancy",
      name: "冗余",
      component: () => import("@/views/ops/Redundancy.vue"),
      meta:     {
      "name": "Redundancy",
      "title": "冗余",
      "parent": "Network",
      "hidden": false,
      "icon": "cluster",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-5a871558"
      ]
    }
    },
{
      path: "/Setting",
      name: "设置中心",
      component: () => import("@/views/system/Setting.vue"),
      meta:     {
      "name": "Setting",
      "title": "设置中心",
      "parent": "root",
      "hidden": false,
      "icon": "setting"
    }
    },
{
      path: "/Setting/Account",
      name: "个人设置",
      component: () => import("@/views/system/Account.vue"),
      meta:     {
      "name": "Account",
      "title": "个人设置",
      "parent": "Setting",
      "hidden": false,
      "icon": "user",
      "chunks": [
        "chunk-6f86cad4",
        "vendor"
      ]
    }
    },
{
      path: "/Setting/UserAdd",
      name: "用户添加",
      component: () => import("@/views/system/UserAdd.vue"),
      meta:     {
      "name": "UserAdd",
      "title": "用户添加",
      "parent": "Setting",
      "hidden": false,
      "icon": "user-add",
      "invisible": true,
      "authority": {
        "permission": "/Setting/UserAdd"
      },
      "chunks": [
        "chunk-4f8e5e61",
        "vendor"
      ]
    }
    },
{
      path: "/Setting/UserManager",
      name: "用户管理",
      component: () => import("@/views/system/UserManager.vue"),
      meta:     {
      "name": "UserManager",
      "title": "用户管理",
      "parent": "Setting",
      "hidden": false,
      "icon": "solution",
      "authority": {
        "permission": "/Setting/UserManager"
      },
      "chunks": [
        "chunk-20ddf892"
      ]
    }
    },
{
      path: "/Setting/AlarmTipsSetting",
      name: "告警通知",
      component: () => import("@/views/ops/AlarmTipsSetting.vue"),
      meta:     {
      "name": "AlarmTipsSetting",
      "title": "告警通知",
      "parent": "Setting",
      "hidden": false,
      "icon": "sound",
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-4d69e510"
      ]
    }
    },
{
      path: "/Journal",
      name: "系统日志",
      component: () => import("@/views/ops/Journal.vue"),
      meta:     {
      "name": "Journal",
      "title": "系统日志",
      "parent": "root",
      "hidden": false,
      "icon": "file-text"
    }
    },
{
      path: "/Journal/RuntimeJournal",
      name: "运行日志",
      component: () => import("@/views/ops/RuntimeJournal.vue"),
      meta:     {
      "name": "RuntimeJournal",
      "title": "运行日志",
      "parent": "Journal",
      "hidden": false,
      "chunks": [
        "chunk-07bb6393",
        "vendor"
      ]
    }
    },
{
      path: "/Journal/OperationJournal",
      name: "操作日志",
      component: () => import("@/views/ops/OperationJournal.vue"),
      meta:     {
      "name": "OperationJournal",
      "title": "操作日志",
      "parent": "Journal",
      "hidden": false,
      "chunks": [
        "chunk-df2dd9fc",
        "vendor"
      ]
    }
    },
{
      path: "/Setting/PluginManager",
      name: "ext_PluginManager",
      component: () => import("@/views/ops/PluginManager.vue"),
      meta: {"name":"PluginManager","title":"PluginManager","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/MaintenanceDeviceArchive",
      name: "ext_hidden_MaintenanceDeviceArchive",
      component: () => import("@/views/ops/MaintenanceDeviceArchive.vue"),
      meta: {"name":"hidden_MaintenanceDeviceArchive","title":"hidden_MaintenanceDeviceArchive","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/MaintenanceMyWorkOrder",
      name: "ext_hidden_MaintenanceMyWorkOrder",
      component: () => import("@/views/ops/MaintenanceMyWorkOrder.vue"),
      meta: {"name":"hidden_MaintenanceMyWorkOrder","title":"hidden_MaintenanceMyWorkOrder","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/MaintenancePlan",
      name: "ext_hidden_MaintenancePlan",
      component: () => import("@/views/ops/MaintenancePlan.vue"),
      meta: {"name":"hidden_MaintenancePlan","title":"hidden_MaintenancePlan","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/MaintenanceRepair",
      name: "ext_hidden_MaintenanceRepair",
      component: () => import("@/views/ops/MaintenanceRepair.vue"),
      meta: {"name":"hidden_MaintenanceRepair","title":"hidden_MaintenanceRepair","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/MaintenanceWorkOrder",
      name: "ext_hidden_MaintenanceWorkOrder",
      component: () => import("@/views/ops/MaintenanceWorkOrder.vue"),
      meta: {"name":"hidden_MaintenanceWorkOrder","title":"hidden_MaintenanceWorkOrder","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/404",
      name: "ext_hidden_404",
      component: () => import("@/views/ops/Error404.vue"),
      meta: {"name":"hidden_404","title":"hidden_404","parent":"root","hidden":true,"extension":true}
    },
{
      path: "/:pathMatch(.*)*",
      name: "ext_404",
      component: () => import("@/views/ops/Error404.vue"),
      meta: {"name":"404","title":"404","parent":"root","hidden":true,"extension":true}
    }
];
