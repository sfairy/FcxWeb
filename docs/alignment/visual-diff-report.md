# 演示站 vs 本地视觉差异报告

生成时间：2027-01-02T13:05:48.537Z
阈值：geometry=2px, pixel=1.00%
路由总数：174，通过：3，需复核(visual-diff)：101，演示环境差异(demo-difference)：46，源码独有(source-only)：24，本地缺失：0

| 路由 | 状态 | 像素差异(遮罩后) | layout | style | dom | 说明 |
|---|---|---|---|---|---|---|
| `/` | visual-diff | 45.93% | 3 | 9 | 2 | 未分类视觉差异：maskedPixel=45.93% layout=3 style=9 dom=2 |
| `/403` | pass | 0.02% | 0 | 0 | 0 |  |
| `/404` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/500` | pass | 0.03% | 0 | 0 | 0 |  |
| `/:pathMatch(.*)*` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/AIGenerate` | visual-diff | 2.40% | 8 | 30 | 0 | 未分类视觉差异：maskedPixel=2.40% layout=8 style=30 dom=0 |
| `/AlarmStrategy` | visual-diff | 1.57% | 6 | 9 | 9 | 未分类视觉差异：maskedPixel=1.57% layout=6 style=9 dom=9 |
| `/AlarmStrategy/AlarmRestoreMask` | visual-diff | 2.25% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.25% layout=12 style=0 dom=0 |
| `/AlarmStrategy/ModelTrigger` | visual-diff | 2.33% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.33% layout=12 style=0 dom=0 |
| `/AmisEditor/:uid` | demo-difference | 0.16% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/AppLogin/:uid` | demo-difference | 38.66% | 3 | 13 | 6 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/AppRun/:uid` | demo-difference | 99.60% | 0 | 5 | 5 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Application` | visual-diff | 6.60% | 0 | 0 | 0 | 未分类视觉差异：maskedPixel=6.60% layout=0 style=0 dom=0 |
| `/CustomReport` | visual-diff | 3.37% | 6 | 17 | 2 | 未分类视觉差异：maskedPixel=3.37% layout=6 style=17 dom=2 |
| `/CustomReportDesigner/:uuid` | demo-difference | 2.15% | 3 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/CustomReportPreview/:uuid` | demo-difference | 0.64% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataBase` | visual-diff | 1.77% | 6 | 6 | 6 | 未分类视觉差异：maskedPixel=1.77% layout=6 style=6 dom=6 |
| `/DataBase/DbManager` | visual-diff | 2.13% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.13% layout=12 style=0 dom=0 |
| `/DataBase/HistoryManager` | visual-diff | 1.93% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.93% layout=12 style=0 dom=0 |
| `/DataPush` | visual-diff | 1.54% | 6 | 6 | 6 | 未分类视觉差异：maskedPixel=1.54% layout=6 style=6 dom=6 |
| `/DataPush/DataInterface` | visual-diff | 1.73% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.73% layout=12 style=0 dom=0 |
| `/DataPush/DataTemplete` | visual-diff | 2.17% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.17% layout=12 style=0 dom=0 |
| `/DataPush/IEC104DataTemplete` | visual-diff | 2.02% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=2.02% layout=12 style=3 dom=3 |
| `/DataPush/IEC104TempleteData/:uid` | demo-difference | 1.52% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataPush/ModbusDataTemplete` | visual-diff | 1.84% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.84% layout=12 style=0 dom=0 |
| `/DataPush/ModbusTempleteData/:uid` | demo-difference | 1.28% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataRecipe` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DataWarehouse` | visual-diff | 1.29% | 12 | 24 | 6 | 未分类视觉差异：maskedPixel=1.29% layout=12 style=24 dom=6 |
| `/DeviceLibraryConfig` | visual-diff | 2.44% | 15 | 21 | 3 | 未分类视觉差异：maskedPixel=2.44% layout=15 style=21 dom=3 |
| `/DeviceModel` | visual-diff | 1.75% | 3 | 24 | 9 | 未分类视觉差异：maskedPixel=1.75% layout=3 style=24 dom=9 |
| `/DeviceModel/BACnetAdd` | visual-diff | 1.24% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.24% layout=6 style=0 dom=0 |
| `/DeviceModel/BACnetDetail/:uid` | demo-difference | 1.29% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/BACnetModel` | visual-diff | 1.39% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.39% layout=12 style=0 dom=0 |
| `/DeviceModel/BACnetNodeid/:uid` | demo-difference | 1.35% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/CJT188Model` | visual-diff | 1.45% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.45% layout=12 style=0 dom=0 |
| `/DeviceModel/CJT188ModelAdd` | visual-diff | 1.32% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.32% layout=6 style=0 dom=0 |
| `/DeviceModel/CJT188ModelData/:uid` | demo-difference | 1.38% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/CJT188ModelDetail/:uid` | demo-difference | 2.02% | 16 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/COMLIModel` | visual-diff | 2.03% | 9 | 0 | 0 | 未分类视觉差异：maskedPixel=2.03% layout=9 style=0 dom=0 |
| `/DeviceModel/COMLIModelAdd` | visual-diff | 2.08% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.08% layout=12 style=0 dom=0 |
| `/DeviceModel/COMLIModelData/:uid` | demo-difference | 1.85% | 6 | 3 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/COMLIModelDetail/:uid` | demo-difference | 1.31% | 9 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/DLT645Model` | visual-diff | 1.58% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.58% layout=12 style=3 dom=3 |
| `/DeviceModel/DLT645ModelAdd` | visual-diff | 1.32% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.32% layout=6 style=0 dom=0 |
| `/DeviceModel/DLT645ModelData/:uid` | demo-difference | 1.32% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/DLT645ModelDetail/:uid` | demo-difference | 2.02% | 16 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/DeviceCustomData` | visual-diff | 1.15% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.15% layout=12 style=0 dom=0 |
| `/DeviceModel/EthernetIPModel` | visual-diff | 2.25% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=2.25% layout=12 style=3 dom=3 |
| `/DeviceModel/EthernetIPModelAdd` | visual-diff | 2.10% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.10% layout=12 style=0 dom=0 |
| `/DeviceModel/EthernetIPModelData/:uid` | demo-difference | 1.89% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/EthernetIPModelDetail/:uid` | demo-difference | 1.39% | 9 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/FinsModel` | visual-diff | 2.11% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=2.11% layout=12 style=3 dom=3 |
| `/DeviceModel/FinsModelAdd` | visual-diff | 2.13% | 11 | 0 | 0 | 未分类视觉差异：maskedPixel=2.13% layout=11 style=0 dom=0 |
| `/DeviceModel/FinsModelData/:uid` | demo-difference | 1.95% | 4 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/FinsModelDetail/:uid` | demo-difference | 1.37% | 9 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/HJ212Add` | visual-diff | 1.24% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.24% layout=6 style=0 dom=0 |
| `/DeviceModel/HJ212Detail/:uid` | demo-difference | 1.29% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/HJ212Model` | visual-diff | 1.22% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.22% layout=12 style=0 dom=0 |
| `/DeviceModel/HJ212Nodeid/:uid` | demo-difference | 1.30% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC104Model` | visual-diff | 1.45% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.45% layout=12 style=0 dom=0 |
| `/DeviceModel/IEC104ModelAdd` | visual-diff | 1.24% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.24% layout=6 style=0 dom=0 |
| `/DeviceModel/IEC104ModelData/:uid` | demo-difference | 1.16% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC104ModelDetail/:uid` | demo-difference | 1.29% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC61850Add` | visual-diff | 1.24% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.24% layout=6 style=0 dom=0 |
| `/DeviceModel/IEC61850Detail/:uid` | demo-difference | 1.29% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC61850Model` | visual-diff | 1.67% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.67% layout=12 style=3 dom=3 |
| `/DeviceModel/IEC61850Nodeid/:uid` | demo-difference | 1.31% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/ModbusAdd` | visual-diff | 1.28% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.28% layout=6 style=0 dom=0 |
| `/DeviceModel/ModbusDetail/:uid` | demo-difference | 2.01% | 16 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/ModbusModel` | visual-diff | 1.77% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.77% layout=12 style=3 dom=3 |
| `/DeviceModel/ModbusRegister/:uid` | demo-difference | 1.16% | 9 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/MqttAdd` | visual-diff | 1.24% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.24% layout=6 style=0 dom=0 |
| `/DeviceModel/MqttDetail/:uid` | demo-difference | 13.22% | 14 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/MqttModel` | visual-diff | 1.59% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.59% layout=12 style=3 dom=3 |
| `/DeviceModel/MqttNodeid/:uid` | demo-difference | 1.17% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/OPCUAModel` | visual-diff | 1.63% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.63% layout=12 style=3 dom=3 |
| `/DeviceModel/OpcuaAdd` | visual-diff | 1.37% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.37% layout=6 style=0 dom=0 |
| `/DeviceModel/OpcuaDetail/:uid` | demo-difference | 1.39% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/OpcuaNodeid/:uid` | demo-difference | 1.30% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/RestFulData/:uid` | demo-difference | 1.15% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/RestFulModel` | visual-diff | 1.22% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.22% layout=12 style=0 dom=0 |
| `/DeviceModel/S7DataList/:uid` | demo-difference | 1.15% | 9 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SL651Model` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelAdd` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelData/:uid` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelDetail/:uid` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SiemensS7Model` | visual-diff | 1.82% | 10 | 3 | 3 | 未分类视觉差异：maskedPixel=1.82% layout=10 style=3 dom=3 |
| `/DeviceModel/SimS7Add` | visual-diff | 1.28% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.28% layout=6 style=0 dom=0 |
| `/DeviceModel/SimS7Detail/:uid` | demo-difference | 1.33% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SnmpAdd` | visual-diff | 1.31% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.31% layout=6 style=0 dom=0 |
| `/DeviceModel/SnmpDetail/:uid/:tab` | demo-difference | 1.09% | 6 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SnmpModel` | visual-diff | 1.56% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.56% layout=12 style=3 dom=3 |
| `/DeviceModel/StaticDataAdd` | visual-diff | 1.31% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=1.31% layout=6 style=0 dom=0 |
| `/DeviceModel/StaticDataDetail/:uid` | demo-difference | 1.31% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SystemData` | visual-diff | 1.40% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.40% layout=12 style=3 dom=3 |
| `/DeviceModel/VirtualDevice` | visual-diff | 1.28% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.28% layout=12 style=3 dom=3 |
| `/DeviceModel/VirtualDeviceData/:uid` | demo-difference | 1.16% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DigitalTwin` | visual-diff | 7.63% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=7.63% layout=6 style=0 dom=0 |
| `/DisPlay3DEditor/:uid` | demo-difference | 22.00% | 3 | 6 | 6 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlay3DLogin/:uid` | demo-difference | 89.02% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlay3DPreview/:uid` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DisPlay3DRunApp/:uid` | demo-difference | 89.06% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlayEditor/:uid` | demo-difference | 33.97% | 0 | 9 | 3 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Download` | visual-diff | 2.85% | 5 | 38 | 36 | 未分类视觉差异：maskedPixel=2.85% layout=5 style=38 dom=36 |
| `/FcxWebScripts` | visual-diff | 3.99% | 6 | 40 | 41 | 未分类视觉差异：maskedPixel=3.99% layout=6 style=40 dom=41 |
| `/FlowDesigner/:flowUuid` | demo-difference | 10.21% | 4 | 31 | 5 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/FlowDesignerHelp` | visual-diff | 5.35% | 3 | 23 | 9 | 未分类视觉差异：maskedPixel=5.35% layout=3 style=23 dom=9 |
| `/FlowHelp` | visual-diff | 3.43% | 15 | 21 | 0 | 未分类视觉差异：maskedPixel=3.43% layout=15 style=21 dom=0 |
| `/FlowManager` | visual-diff | 2.06% | 9 | 6 | 0 | 未分类视觉差异：maskedPixel=2.06% layout=9 style=6 dom=0 |
| `/Help` | pass | 0.00% | 0 | 0 | 0 |  |
| `/Help/AboutSystem` | visual-diff | 1.83% | 9 | 6 | 0 | 未分类视觉差异：maskedPixel=1.83% layout=9 style=6 dom=0 |
| `/Help/SystemAuth` | visual-diff | 2.86% | 9 | 3 | 0 | 未分类视觉差异：maskedPixel=2.86% layout=9 style=3 dom=0 |
| `/Journal` | visual-diff | 1.99% | 3 | 18 | 3 | 未分类视觉差异：maskedPixel=1.99% layout=3 style=18 dom=3 |
| `/Journal/OperationJournal` | visual-diff | 1.42% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.42% layout=12 style=0 dom=0 |
| `/Journal/RuntimeJournal` | visual-diff | 2.61% | 6 | 15 | 0 | 未分类视觉差异：maskedPixel=2.61% layout=6 style=15 dom=0 |
| `/Maintenance` | visual-diff | 1.75% | 6 | 24 | 6 | 未分类视觉差异：maskedPixel=1.75% layout=6 style=24 dom=6 |
| `/Maintenance/MaintenanceDeviceArchive` | visual-diff | 2.23% | 12 | 21 | 3 | 未分类视觉差异：maskedPixel=2.23% layout=12 style=21 dom=3 |
| `/Maintenance/MaintenanceMyWorkOrder` | visual-diff | 2.03% | 9 | 18 | 0 | 未分类视觉差异：maskedPixel=2.03% layout=9 style=18 dom=0 |
| `/Maintenance/MaintenancePlan` | visual-diff | 2.83% | 9 | 21 | 3 | 未分类视觉差异：maskedPixel=2.83% layout=9 style=21 dom=3 |
| `/Maintenance/MaintenanceRepair` | visual-diff | 2.36% | 9 | 21 | 3 | 未分类视觉差异：maskedPixel=2.36% layout=9 style=21 dom=3 |
| `/Maintenance/MaintenanceWorkOrder` | visual-diff | 3.08% | 18 | 21 | 3 | 未分类视觉差异：maskedPixel=3.08% layout=18 style=21 dom=3 |
| `/MaintenanceDeviceArchive` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceMyWorkOrder` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenancePlan` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceRepair` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceWorkOrder` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Network` | visual-diff | 1.67% | 6 | 6 | 6 | 未分类视觉差异：maskedPixel=1.67% layout=6 style=6 dom=6 |
| `/Network/FcxWebNetwork` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Network/Redundancy` | visual-diff | 1.65% | 6 | 15 | 0 | 未分类视觉差异：maskedPixel=1.65% layout=6 style=15 dom=0 |
| `/Network/SystemNetwork` | visual-diff | 3.42% | 21 | 12 | 0 | 未分类视觉差异：maskedPixel=3.42% layout=21 style=12 dom=0 |
| `/Project` | visual-diff | 3.75% | 9 | 54 | 21 | 未分类视觉差异：maskedPixel=3.75% layout=9 style=54 dom=21 |
| `/Publish` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/PublishedVersion` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Real-timeAlarm` | visual-diff | 4.67% | 7 | 30 | 23 | 未分类视觉差异：maskedPixel=4.67% layout=7 style=30 dom=23 |
| `/Reporting` | visual-diff | 1.18% | 6 | 6 | 0 | 未分类视觉差异：maskedPixel=1.18% layout=6 style=6 dom=0 |
| `/Reporting/AlarmHistory` | visual-diff | 2.31% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.31% layout=12 style=0 dom=0 |
| `/Reporting/DataHistory` | visual-diff | 2.46% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.46% layout=12 style=0 dom=0 |
| `/Reporting/DataHistoryReport` | visual-diff | 2.03% | 6 | 0 | 0 | 未分类视觉差异：maskedPixel=2.03% layout=6 style=0 dom=0 |
| `/Reporting/DiyReport` | visual-diff | 1.74% | 15 | 0 | 0 | 未分类视觉差异：maskedPixel=1.74% layout=15 style=0 dom=0 |
| `/Reporting/DiyReportTemplete` | visual-diff | 1.27% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.27% layout=12 style=0 dom=0 |
| `/Reporting/ReportTempleteContent/:uuid` | demo-difference | 2.09% | 13 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Reporting/SqlReportTemplate` | visual-diff | 1.38% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=1.38% layout=12 style=0 dom=0 |
| `/Retry` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Run` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/ScriptCompare` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting` | visual-diff | 2.25% | 6 | 15 | 6 | 未分类视觉差异：maskedPixel=2.25% layout=6 style=15 dom=6 |
| `/Setting/AIConfig` | visual-diff | 3.69% | 0 | 36 | 48 | 未分类视觉差异：maskedPixel=3.69% layout=0 style=36 dom=48 |
| `/Setting/AccessToken` | visual-diff | 1.47% | 12 | 2 | 2 | 未分类视觉差异：maskedPixel=1.47% layout=12 style=2 dom=2 |
| `/Setting/Account` | visual-diff | 4.13% | 14 | 0 | 0 | 未分类视觉差异：maskedPixel=4.13% layout=14 style=0 dom=0 |
| `/Setting/AlarmTipsSetting` | visual-diff | 2.00% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.00% layout=12 style=0 dom=0 |
| `/Setting/MenuManager` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting/PluginManager` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting/RoleManager` | visual-diff | 1.98% | 7 | 3 | 0 | 未分类视觉差异：maskedPixel=1.98% layout=7 style=3 dom=0 |
| `/Setting/SystemParams` | visual-diff | 2.73% | 12 | 9 | 0 | 未分类视觉差异：maskedPixel=2.73% layout=12 style=9 dom=0 |
| `/Setting/UserAdd` | visual-diff | 5.01% | 18 | 0 | 0 | 未分类视觉差异：maskedPixel=5.01% layout=18 style=0 dom=0 |
| `/Setting/UserManager` | visual-diff | 1.48% | 12 | 3 | 3 | 未分类视觉差异：maskedPixel=1.48% layout=12 style=3 dom=3 |
| `/Share3DApp/:uid/:token` | demo-difference | 89.06% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/ShareApp/:uid/:token` | demo-difference | 98.97% | 0 | 2 | 2 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/TaskPlan` | visual-diff | 2.03% | 12 | 0 | 0 | 未分类视觉差异：maskedPixel=2.03% layout=12 style=0 dom=0 |
| `/UserDisplayList/:uuid` | demo-difference | 0.46% | 0 | 12 | 21 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Versions` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager` | visual-diff | 1.70% | 6 | 12 | 6 | 未分类视觉差异：maskedPixel=1.70% layout=6 style=12 dom=6 |
| `/VideoManager/GB28181Device` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager/GB28181Server` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager/GB28281List` | visual-diff | 1.88% | 12 | 12 | 0 | 未分类视觉差异：maskedPixel=1.88% layout=12 style=12 dom=0 |
| `/VideoManager/videoAlarms` | visual-diff | 2.94% | 12 | 6 | 0 | 未分类视觉差异：maskedPixel=2.94% layout=12 style=6 dom=0 |
| `/VideoManager/videoAnalysis` | visual-diff | 2.51% | 12 | 9 | 3 | 未分类视觉差异：maskedPixel=2.51% layout=12 style=9 dom=3 |
| `/VideoManager/videoList` | visual-diff | 2.54% | 12 | 9 | 3 | 未分类视觉差异：maskedPixel=2.54% layout=12 style=9 dom=3 |
| `/VideoManager/videoScreen` | visual-diff | 82.82% | 15 | 6 | 0 | 未分类视觉差异：maskedPixel=82.82% layout=15 style=6 dom=0 |
| `/auth` | visual-diff | 76.41% | 3 | 0 | 0 | 未分类视觉差异：maskedPixel=76.41% layout=3 style=0 dom=0 |
| `/dashboard` | visual-diff | 2.63% | 19 | 21 | 0 | 未分类视觉差异：maskedPixel=2.63% layout=19 style=21 dom=0 |
| `/login` | visual-diff | 45.87% | 3 | 9 | 2 | 未分类视觉差异：maskedPixel=45.87% layout=3 style=9 dom=2 |
| `/loginPhone` | visual-diff | 45.91% | 3 | 9 | 2 | 未分类视觉差异：maskedPixel=45.91% layout=3 style=9 dom=2 |
| `/project` | visual-diff | 3.75% | 9 | 54 | 21 | 未分类视觉差异：maskedPixel=3.75% layout=9 style=54 dom=21 |
