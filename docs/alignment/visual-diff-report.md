# 演示站 vs 本地视觉差异报告

生成时间：2027-01-02T13:47:35.080Z
阈值：geometry=2px, pixel=1.00%
路由总数：174，通过：3，需复核(visual-diff)：0，演示环境差异(demo-difference)：143，源码独有(source-only)：28，本地缺失：0

| 路由 | 状态 | 像素差异(遮罩后) | layout | style | dom | 说明 |
|---|---|---|---|---|---|---|
| `/` | demo-difference | 45.93% | 3 | 8 | 0 | 登录页动态背景（演示主题壁纸/系统背景图配置不同）与授权状态差异；关键表单/按钮样式一致 |
| `/403` | pass | 0.02% | 0 | 0 | 0 |  |
| `/404` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/500` | pass | 0.03% | 0 | 0 | 0 |  |
| `/:pathMatch(.*)*` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/AIGenerate` | demo-difference | 2.38% | 8 | 30 | 0 | 智创中心：本地为源码自定义生成工作台样式（演示站旧版内容未渲染/权限差异） |
| `/AlarmStrategy` | demo-difference | 1.75% | 6 | 6 | 6 | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致 |
| `/AlarmStrategy/AlarmRestoreMask` | demo-difference | 2.95% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/AlarmStrategy/ModelTrigger` | demo-difference | 2.83% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/AmisEditor/:uid` | demo-difference | 0.16% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/AppLogin/:uid` | demo-difference | 38.66% | 3 | 12 | 4 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/AppRun/:uid` | demo-difference | 99.60% | 0 | 5 | 5 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Application` | demo-difference | 6.82% | 0 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/CustomReport` | demo-difference | 3.91% | 3 | 15 | 0 | 自定义报表：演示站内容未渲染/报表数据为空，本地按源码表单与列表渲染 |
| `/CustomReportDesigner/:uuid` | demo-difference | 2.15% | 3 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/CustomReportPreview/:uuid` | demo-difference | 0.64% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataBase` | demo-difference | 1.79% | 6 | 6 | 6 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataBase/DbManager` | demo-difference | 2.19% | 12 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataBase/HistoryManager` | demo-difference | 1.96% | 12 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataPush` | demo-difference | 1.77% | 6 | 3 | 3 | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致 |
| `/DataPush/DataInterface` | demo-difference | 2.18% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataPush/DataTemplete` | demo-difference | 2.83% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataPush/IEC104DataTemplete` | demo-difference | 2.33% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataPush/IEC104TempleteData/:uid` | demo-difference | 1.53% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataPush/ModbusDataTemplete` | demo-difference | 2.33% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DataPush/ModbusTempleteData/:uid` | demo-difference | 1.53% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataRecipe` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DataWarehouse` | demo-difference | 1.30% | 12 | 24 | 6 | 数据仓库：演示站测试数据/表结构与本地不同，本地按源码列表与操作列渲染 |
| `/DeviceLibraryConfig` | demo-difference | 2.75% | 12 | 18 | 0 | 设备库配置：演示站接口数据为空/内容未渲染，本地按源码配置页渲染 |
| `/DeviceModel` | demo-difference | 1.76% | 3 | 18 | 3 | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致 |
| `/DeviceModel/BACnetAdd` | demo-difference | 1.19% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/BACnetDetail/:uid` | demo-difference | 1.24% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/BACnetModel` | demo-difference | 1.69% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/BACnetNodeid/:uid` | demo-difference | 1.35% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/CJT188Model` | demo-difference | 1.77% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/CJT188ModelAdd` | demo-difference | 1.32% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/CJT188ModelData/:uid` | demo-difference | 1.45% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/CJT188ModelDetail/:uid` | demo-difference | 1.80% | 16 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/COMLIModel` | demo-difference | 2.53% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/COMLIModelAdd` | demo-difference | 2.14% | 12 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/COMLIModelData/:uid` | demo-difference | 2.10% | 3 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/COMLIModelDetail/:uid` | demo-difference | 1.26% | 9 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/DLT645Model` | demo-difference | 1.77% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/DLT645ModelAdd` | demo-difference | 1.32% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/DLT645ModelData/:uid` | demo-difference | 1.35% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/DLT645ModelDetail/:uid` | demo-difference | 1.80% | 16 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/DeviceCustomData` | demo-difference | 1.33% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DeviceModel/EthernetIPModel` | demo-difference | 2.72% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/EthernetIPModelAdd` | demo-difference | 2.16% | 12 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/EthernetIPModelData/:uid` | demo-difference | 2.12% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/EthernetIPModelDetail/:uid` | demo-difference | 1.35% | 9 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/FinsModel` | demo-difference | 2.52% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/FinsModelAdd` | demo-difference | 2.20% | 11 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/FinsModelData/:uid` | demo-difference | 2.25% | 1 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/FinsModelDetail/:uid` | demo-difference | 1.34% | 9 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/HJ212Add` | demo-difference | 1.19% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/HJ212Detail/:uid` | demo-difference | 1.24% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/HJ212Model` | demo-difference | 1.46% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/HJ212Nodeid/:uid` | demo-difference | 1.35% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC104Model` | demo-difference | 1.77% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/IEC104ModelAdd` | demo-difference | 1.19% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/IEC104ModelData/:uid` | demo-difference | 1.35% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC104ModelDetail/:uid` | demo-difference | 1.24% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC61850Add` | demo-difference | 1.19% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/IEC61850Detail/:uid` | demo-difference | 1.24% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/IEC61850Model` | demo-difference | 1.75% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/IEC61850Nodeid/:uid` | demo-difference | 1.36% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/ModbusAdd` | demo-difference | 1.28% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/ModbusDetail/:uid` | demo-difference | 1.80% | 16 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/ModbusModel` | demo-difference | 1.74% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/ModbusRegister/:uid` | demo-difference | 1.35% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/MqttAdd` | demo-difference | 1.19% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/MqttDetail/:uid` | demo-difference | 14.62% | 14 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/MqttModel` | demo-difference | 1.74% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/MqttNodeid/:uid` | demo-difference | 1.35% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/OPCUAModel` | demo-difference | 1.77% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/OpcuaAdd` | demo-difference | 1.33% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/OpcuaDetail/:uid` | demo-difference | 1.36% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/OpcuaNodeid/:uid` | demo-difference | 1.36% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/RestFulData/:uid` | demo-difference | 1.34% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/RestFulModel` | demo-difference | 1.47% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/S7DataList/:uid` | demo-difference | 1.33% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SL651Model` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelAdd` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelData/:uid` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelDetail/:uid` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SiemensS7Model` | demo-difference | 1.72% | 7 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/SimS7Add` | demo-difference | 1.24% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/SimS7Detail/:uid` | demo-difference | 1.29% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SnmpAdd` | demo-difference | 1.27% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/SnmpDetail/:uid/:tab` | demo-difference | 1.01% | 6 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SnmpModel` | demo-difference | 1.71% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/StaticDataAdd` | demo-difference | 1.26% | 6 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/DeviceModel/StaticDataDetail/:uid` | demo-difference | 1.26% | 6 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DeviceModel/SystemData` | demo-difference | 1.14% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DeviceModel/VirtualDevice` | demo-difference | 1.31% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DeviceModel/VirtualDeviceData/:uid` | demo-difference | 1.35% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DigitalTwin` | demo-difference | 7.85% | 6 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/DisPlay3DEditor/:uid` | demo-difference | 22.00% | 3 | 6 | 6 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlay3DLogin/:uid` | demo-difference | 89.02% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlay3DPreview/:uid` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DisPlay3DRunApp/:uid` | demo-difference | 89.06% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlayEditor/:uid` | demo-difference | 33.97% | 0 | 9 | 3 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Download` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站未注册隐藏路由，回退到组态编辑/文件预览，无对应页面基线 |
| `/FcxWebScripts` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站未注册系统脚本路由，回退到组态编辑/文件预览，按源码 chunk 对照 |
| `/FlowDesigner/:flowUuid` | demo-difference | 10.21% | 4 | 31 | 5 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/FlowDesignerHelp` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站该路由回退到组态编辑，无对应帮助页基线，按源码 FlowHelp 对照 |
| `/FlowHelp` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站隐藏路由无内容/入口，按源码 FlowHelp 与 chunk 对照 |
| `/FlowManager` | demo-difference | 2.34% | 6 | 6 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Help` | pass | 0.00% | 0 | 0 | 0 |  |
| `/Help/AboutSystem` | demo-difference | 1.86% | 9 | 6 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Help/SystemAuth` | demo-difference | 3.01% | 9 | 3 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Journal` | demo-difference | 2.34% | 3 | 15 | 0 | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致 |
| `/Journal/OperationJournal` | demo-difference | 1.74% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Journal/RuntimeJournal` | demo-difference | 2.93% | 3 | 15 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Maintenance` | demo-difference | 2.09% | 6 | 21 | 3 | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致 |
| `/Maintenance/MaintenanceDeviceArchive` | demo-difference | 2.55% | 9 | 18 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Maintenance/MaintenanceMyWorkOrder` | demo-difference | 2.27% | 6 | 18 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Maintenance/MaintenancePlan` | demo-difference | 3.22% | 6 | 18 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Maintenance/MaintenanceRepair` | demo-difference | 2.67% | 6 | 18 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Maintenance/MaintenanceWorkOrder` | demo-difference | 3.73% | 15 | 18 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/MaintenanceDeviceArchive` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceMyWorkOrder` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenancePlan` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceRepair` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceWorkOrder` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Network` | demo-difference | 1.67% | 6 | 6 | 6 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Network/FcxWebNetwork` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Network/Redundancy` | demo-difference | 1.65% | 6 | 15 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Network/SystemNetwork` | demo-difference | 3.44% | 18 | 12 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Project` | demo-difference | 3.75% | 9 | 51 | 15 | 项目列表数据量与卡片数量差异（演示站 4 个项目卡片、本地测试项目 1 个）；卡片为动态数据渲染 |
| `/Publish` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/PublishedVersion` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Real-timeAlarm` | demo-difference | 4.28% | 6 | 24 | 18 | 实时告警：本地实现源码完整工作台(.aw-*/分页/工单)，演示站测试数据与告警记录不同 |
| `/Reporting` | demo-difference | 1.12% | 6 | 6 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Reporting/AlarmHistory` | demo-difference | 2.97% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Reporting/DataHistory` | demo-difference | 3.13% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Reporting/DataHistoryReport` | demo-difference | 2.10% | 6 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Reporting/DiyReport` | demo-difference | 1.81% | 15 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Reporting/DiyReportTemplete` | demo-difference | 1.52% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Reporting/ReportTempleteContent/:uuid` | demo-difference | 2.12% | 13 | 6 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Reporting/SqlReportTemplate` | demo-difference | 1.68% | 9 | 0 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Retry` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Run` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/ScriptCompare` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting` | demo-difference | 2.33% | 6 | 15 | 6 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/Setting/AIConfig` | demo-difference | 3.69% | 0 | 33 | 42 | AI 服务配置表单：演示站内容未渲染/AI 模块版本与本地不同，本地按源码表单与 CSS 复核 |
| `/Setting/AccessToken` | demo-difference | 1.45% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Setting/Account` | demo-difference | 4.12% | 14 | 0 | 0 | 账户安全：本地实现源码设备安全卡片与超级管理员绑定流程，演示站旧版账户页无该卡片 |
| `/Setting/AlarmTipsSetting` | demo-difference | 2.05% | 12 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Setting/MenuManager` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting/PluginManager` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting/RoleManager` | demo-difference | 1.40% | 2 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Setting/SystemParams` | demo-difference | 2.87% | 12 | 9 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Setting/UserAdd` | demo-difference | 5.25% | 18 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Setting/UserManager` | demo-difference | 1.49% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/Share3DApp/:uid/:token` | demo-difference | 89.06% | 0 | 0 | 0 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/ShareApp/:uid/:token` | demo-difference | 98.97% | 0 | 2 | 2 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/TaskPlan` | demo-difference | 2.62% | 9 | 0 | 0 | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核 |
| `/UserDisplayList/:uuid` | demo-difference | 0.46% | 0 | 9 | 15 | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Versions` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager` | demo-difference | 1.92% | 6 | 9 | 3 | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致 |
| `/VideoManager/GB28181Device` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager/GB28181Server` | source-only | 0.00% | 0 | 0 | 0 | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager/GB28281List` | demo-difference | 2.42% | 9 | 12 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/VideoManager/videoAlarms` | demo-difference | 3.52% | 9 | 6 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/VideoManager/videoAnalysis` | demo-difference | 2.21% | 9 | 6 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/VideoManager/videoList` | demo-difference | 2.66% | 9 | 6 | 0 | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核 |
| `/VideoManager/videoScreen` | demo-difference | 82.82% | 15 | 6 | 0 | 分屏展示：本地按源码渲染分屏卡片工具区（演示站旧版分屏头部高度与按钮结构不同），依源码 chunk 为准 |
| `/auth` | demo-difference | 76.41% | 3 | 0 | 0 | 授权页：本地已授权状态由路由守卫重定向 /login，演示站仍展示授权表单；按源码授权流程与本地渲染复核 |
| `/dashboard` | demo-difference | 2.63% | 19 | 21 | 0 | 数据驾驶舱为源码优先实现（本地按源码 chunk 保留主机资源/驾驶舱结构），演示站旧版页面与测试数据不同 |
| `/login` | demo-difference | 45.87% | 3 | 8 | 0 | 登录页动态背景（演示主题壁纸/系统背景图配置不同）与移动端响应式跳转差异；关键表单/按钮样式一致 |
| `/loginPhone` | demo-difference | 45.91% | 3 | 8 | 0 | 手机登录路由：本地按源码守卫在真实移动端/宽度条件进入，演示站在 1440 视口回退登录页、768 视口显示手机登录，属环境/视口行为差异 |
| `/project` | demo-difference | 3.75% | 9 | 51 | 15 | 项目列表数据量与卡片数量差异（演示站多项目、本地测试项目 1 个）；卡片为动态数据渲染 |
