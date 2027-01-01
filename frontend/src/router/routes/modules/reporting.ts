// Router routes for the reporting domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
{
    path: "/CustomReportDesigner/:uuid",
    name: "报表设计器内容",
    component: () => import("@/views/reporting/CustomReportDesigner.vue"),
    meta:   {
    "name": "CustomReportDesigner",
    "title": "报表设计器内容",
    "hidden": false,
    "invisible": true,
    "authority": {
      "permission": "/CustomReport",
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-f30b4c2c",
      "chunk-c4f76c9c",
      "chunk-195292e5",
      "chunk-1d3a4fdc",
      "vendor"
    ]
  }
  },
{
    path: "/CustomReportPreview/:uuid",
    name: "报表预览",
    component: () => import("@/views/reporting/CustomReportPreview.vue"),
    meta:   {
    "name": "CustomReportPreview",
    "title": "报表预览",
    "hidden": false,
    "invisible": true,
    "authority": {
      "permission": "/CustomReport",
      "role": [
        "Admin",
        "Operator"
      ]
    },
    "chunks": [
      "chunk-f30b4c2c",
      "chunk-c4f76c9c",
      "chunk-2c16622c",
      "vendor"
    ]
  }
  }
];

export const children: RouteRecordRaw[] = [
{
      path: "/DataWarehouse",
      name: "数据仓库",
      component: () => import("@/views/reporting/DataWarehouse.vue"),
      meta:     {
      "name": "DataWarehouse",
      "title": "数据仓库",
      "parent": "root",
      "hidden": false,
      "icon": "container",
      "chunks": [
        "chunk-23184b51",
        "chunk-1d82d9c4",
        "chunk-72e8c9a2",
        "chunk-4fd2e0a6",
        "vendor"
      ]
    }
    },
{
      path: "/Reporting",
      name: "数据报表",
      component: () => import("@/views/reporting/Reporting.vue"),
      meta:     {
      "name": "Reporting",
      "title": "数据报表",
      "parent": "root",
      "hidden": false,
      "icon": "file-done"
    }
    },
{
      path: "/Reporting/AlarmHistory",
      name: "告警报表",
      component: () => import("@/views/ops/AlarmHistory.vue"),
      meta:     {
      "name": "AlarmHistory",
      "title": "告警报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-47f0d8c8",
        "vendor"
      ]
    }
    },
{
      path: "/Reporting/DataHistory",
      name: "历史数据",
      component: () => import("@/views/reporting/DataHistory.vue"),
      meta:     {
      "name": "DataHistory",
      "title": "历史数据",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-340a6cce",
        "vendor"
      ]
    }
    },
{
      path: "/Reporting/DataHistoryReport",
      name: "历史报表",
      component: () => import("@/views/reporting/DataHistoryReport.vue"),
      meta:     {
      "name": "DataHistoryReport",
      "title": "历史报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-23184b51",
        "vendor"
      ]
    }
    },
{
      path: "/Reporting/SqlReportTemplate",
      name: "SQL报表",
      component: () => import("@/views/reporting/SqlReportTemplate.vue"),
      meta:     {
      "name": "SqlReportTemplate",
      "title": "SQL报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-1a8a78ab",
        "vendor"
      ]
    }
    },
{
      path: "/Reporting/DiyReport",
      name: "自定义报表",
      component: () => import("@/views/reporting/DiyReport.vue"),
      meta:     {
      "name": "DiyReport",
      "title": "自定义报表",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-4980ca29",
        "chunk-26bc842a",
        "vendor"
      ]
    }
    },
{
      path: "/Reporting/DiyReportTemplete",
      name: "报表模板",
      component: () => import("@/views/reporting/DiyReportTemplate.vue"),
      meta:     {
      "name": "DiyReportTemplete",
      "title": "报表模板",
      "parent": "Reporting",
      "hidden": false,
      "chunks": [
        "chunk-8b68850e"
      ]
    }
    },
{
      path: "/Reporting/ReportTempleteContent/:uuid",
      name: "报表模板内容修改",
      component: () => import("@/views/reporting/DiyReportContent.vue"),
      meta:     {
      "name": "ReportTempleteContent",
      "title": "报表模板内容修改",
      "parent": "Reporting",
      "hidden": false,
      "invisible": true,
      "authority": {
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-4980ca29",
        "chunk-38ef5e08",
        "vendor"
      ]
    }
    },
{
      path: "/CustomReport",
      name: "报表设计器",
      component: () => import("@/views/reporting/CustomReport.vue"),
      meta:     {
      "name": "CustomReport",
      "title": "报表设计器",
      "parent": "root",
      "hidden": false,
      "icon": "table",
      "authority": {
        "permission": "/CustomReport",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-f30b4c2c",
        "chunk-195292e5",
        "chunk-55eb2f5a",
        "vendor"
      ]
    }
    },
{
      path: "/DataBase",
      name: "数据库管理",
      component: () => import("@/views/reporting/Database.vue"),
      meta:     {
      "name": "DataBase",
      "title": "数据库管理",
      "parent": "root",
      "hidden": false,
      "icon": "database"
    }
    },
{
      path: "/DataBase/DbManager",
      name: "实时数据库",
      component: () => import("@/views/reporting/Database.vue"),
      meta:     {
      "name": "DbManager",
      "title": "实时数据库",
      "parent": "DataBase",
      "hidden": false,
      "icon": "slack",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-7ba2c7b0"
      ]
    }
    },
{
      path: "/DataBase/HistoryManager",
      name: "历史数据库",
      component: () => import("@/views/ops/HistoryManager.vue"),
      meta:     {
      "name": "HistoryManager",
      "title": "历史数据库",
      "parent": "DataBase",
      "hidden": false,
      "icon": "code-sandbox",
      "authority": {
        "role": [
          "Admin"
        ]
      },
      "chunks": [
        "chunk-265e6bd4"
      ]
    }
    }
];
