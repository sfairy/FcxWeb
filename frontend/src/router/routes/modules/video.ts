// Router routes for the video domain.
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
];

export const children: RouteRecordRaw[] = [
{
      path: "/VideoManager",
      name: "视频管理",
      component: () => import("@/views/video/VideoManager.vue"),
      meta:     {
      "name": "VideoManager",
      "title": "视频管理",
      "parent": "root",
      "hidden": false,
      "icon": "video-camera"
    }
    },
{
      path: "/VideoManager/videoScreen",
      name: "分屏展示",
      component: () => import("@/views/video/VideoScreen.vue"),
      meta:     {
      "name": "videoScreen",
      "title": "分屏展示",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "table",
      "chunks": [
        "chunk-1d82d9c4",
        "chunk-527e4031",
        "vendor"
      ]
    }
    },
{
      path: "/VideoManager/videoList",
      name: "视频列表",
      component: () => import("@/views/video/VideoList.vue"),
      meta:     {
      "name": "videoList",
      "title": "视频列表",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "unordered-list",
      "chunks": [
        "chunk-67810f14"
      ]
    }
    },
{
      path: "/VideoManager/videoAnalysis",
      name: "检测模型",
      component: () => import("@/views/video/VideoAnalysis.vue"),
      meta:     {
      "name": "videoAnalysis",
      "title": "检测模型",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "deployment-unit",
      "authority": {
        "permission": "/VideoManager/videoAnalysis",
        "role": [
          "Admin",
          "Operator"
        ]
      },
      "chunks": [
        "chunk-19182c8e"
      ]
    }
    },
{
      path: "/VideoManager/videoAlarms",
      name: "Video alarms",
      component: () => import("@/views/video/VideoAlarms.vue"),
      meta:     {
      "name": "videoAlarms",
      "title": "视频告警",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "picture",
      "authority": {
        "permission": "/VideoManager/videoAlarms",
        "role": [
          "Admin",
          "Operator",
          "User"
        ]
      },
      "chunks": [
        "chunk-1a3d0350"
      ]
    }
    },
{
      path: "/VideoManager/GB28281List",
      name: "国标视频",
      component: () => import("@/views/video/Gb28281List.vue"),
      meta:     {
      "name": "GB28281List",
      "title": "国标视频",
      "parent": "VideoManager",
      "hidden": false,
      "icon": "youtube",
      "chunks": [
        "chunk-05ad317c",
        "vendor"
      ]
    }
    }
];
