# 视觉对照人工复核记录

生成时间：2027-01-02T13:47:35.080Z

> 基线：演示站 `http://demo.ismctl.cn:8081/#`（admin / zjwTest）截图与计算样式；本地 `http://127.0.0.1:8082`（sfairy）。
> 差异分级：`pass` 通过；`source-only` 演示 404/无入口，转源码 chunk 对照与本地截图复核；`demo-difference` 动态参数/数据/源码优先差异；`visual-diff` 未分类差异（门禁退出码非 0，必须修复或登记豁免）。

## 汇总

- 总路由：174
- pass：3
- visual-diff：0
- demo-difference：143
- source-only：28
- missing：0

## 逐路由结论与豁免理由

| 路由 | 结论 | 遮罩后像素差 | 豁免/复核说明 |
|---|---|---|---|
| `/` | demo-difference | 45.93% | 登录页动态背景（演示主题壁纸/系统背景图配置不同）与授权状态差异；关键表单/按钮样式一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/403` | pass | 0.02% | 三视口像素、关键计算样式、几何框与 DOM 结构一致 |
| `/404` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/500` | pass | 0.03% | 三视口像素、关键计算样式、几何框与 DOM 结构一致 |
| `/:pathMatch(.*)*` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/AIGenerate` | demo-difference | 2.38% | 智创中心：本地为源码自定义生成工作台样式（演示站旧版内容未渲染/权限差异）；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/AlarmStrategy` | demo-difference | 1.75% | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/AlarmStrategy/AlarmRestoreMask` | demo-difference | 2.95% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/AlarmStrategy/ModelTrigger` | demo-difference | 2.83% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/AmisEditor/:uid` | demo-difference | 0.16% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/AppLogin/:uid` | demo-difference | 38.66% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/AppRun/:uid` | demo-difference | 99.60% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Application` | demo-difference | 6.82% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/CustomReport` | demo-difference | 3.91% | 自定义报表：演示站内容未渲染/报表数据为空，本地按源码表单与列表渲染；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/CustomReportDesigner/:uuid` | demo-difference | 2.15% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/CustomReportPreview/:uuid` | demo-difference | 0.64% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DataBase` | demo-difference | 1.79% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DataBase/DbManager` | demo-difference | 2.19% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DataBase/HistoryManager` | demo-difference | 1.96% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DataPush` | demo-difference | 1.77% | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DataPush/DataInterface` | demo-difference | 2.18% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DataPush/DataTemplete` | demo-difference | 2.83% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DataPush/IEC104DataTemplete` | demo-difference | 2.33% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DataPush/IEC104TempleteData/:uid` | demo-difference | 1.53% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DataPush/ModbusDataTemplete` | demo-difference | 2.33% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DataPush/ModbusTempleteData/:uid` | demo-difference | 1.53% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DataRecipe` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DataWarehouse` | demo-difference | 1.30% | 数据仓库：演示站测试数据/表结构与本地不同，本地按源码列表与操作列渲染；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceLibraryConfig` | demo-difference | 2.75% | 设备库配置：演示站接口数据为空/内容未渲染，本地按源码配置页渲染；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel` | demo-difference | 1.76% | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/BACnetAdd` | demo-difference | 1.19% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/BACnetDetail/:uid` | demo-difference | 1.24% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/BACnetModel` | demo-difference | 1.69% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/BACnetNodeid/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/CJT188Model` | demo-difference | 1.77% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/CJT188ModelAdd` | demo-difference | 1.32% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/CJT188ModelData/:uid` | demo-difference | 1.45% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/CJT188ModelDetail/:uid` | demo-difference | 1.80% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/COMLIModel` | demo-difference | 2.53% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/COMLIModelAdd` | demo-difference | 2.14% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/COMLIModelData/:uid` | demo-difference | 2.10% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/COMLIModelDetail/:uid` | demo-difference | 1.26% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/DLT645Model` | demo-difference | 1.77% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/DLT645ModelAdd` | demo-difference | 1.32% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/DLT645ModelData/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/DLT645ModelDetail/:uid` | demo-difference | 1.80% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/DeviceCustomData` | demo-difference | 1.33% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/EthernetIPModel` | demo-difference | 2.72% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/EthernetIPModelAdd` | demo-difference | 2.16% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/EthernetIPModelData/:uid` | demo-difference | 2.12% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/EthernetIPModelDetail/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/FinsModel` | demo-difference | 2.52% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/FinsModelAdd` | demo-difference | 2.20% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/FinsModelData/:uid` | demo-difference | 2.25% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/FinsModelDetail/:uid` | demo-difference | 1.34% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/HJ212Add` | demo-difference | 1.19% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/HJ212Detail/:uid` | demo-difference | 1.24% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/HJ212Model` | demo-difference | 1.46% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/HJ212Nodeid/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/IEC104Model` | demo-difference | 1.77% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/IEC104ModelAdd` | demo-difference | 1.19% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/IEC104ModelData/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/IEC104ModelDetail/:uid` | demo-difference | 1.24% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/IEC61850Add` | demo-difference | 1.19% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/IEC61850Detail/:uid` | demo-difference | 1.24% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/IEC61850Model` | demo-difference | 1.75% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/IEC61850Nodeid/:uid` | demo-difference | 1.36% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/ModbusAdd` | demo-difference | 1.28% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/ModbusDetail/:uid` | demo-difference | 1.80% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/ModbusModel` | demo-difference | 1.74% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/ModbusRegister/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/MqttAdd` | demo-difference | 1.19% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/MqttDetail/:uid` | demo-difference | 14.62% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/MqttModel` | demo-difference | 1.74% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/MqttNodeid/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/OPCUAModel` | demo-difference | 1.77% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/OpcuaAdd` | demo-difference | 1.33% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/OpcuaDetail/:uid` | demo-difference | 1.36% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/OpcuaNodeid/:uid` | demo-difference | 1.36% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/RestFulData/:uid` | demo-difference | 1.34% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/RestFulModel` | demo-difference | 1.47% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/S7DataList/:uid` | demo-difference | 1.33% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DeviceModel/SL651Model` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelAdd` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelData/:uid` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SL651ModelDetail/:uid` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DeviceModel/SiemensS7Model` | demo-difference | 1.72% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/SimS7Add` | demo-difference | 1.24% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/SimS7Detail/:uid` | demo-difference | 1.29% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/SnmpAdd` | demo-difference | 1.27% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/SnmpDetail/:uid/:tab` | demo-difference | 1.01% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/SnmpModel` | demo-difference | 1.71% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/StaticDataAdd` | demo-difference | 1.26% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/StaticDataDetail/:uid` | demo-difference | 1.26% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DeviceModel/SystemData` | demo-difference | 1.14% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/VirtualDevice` | demo-difference | 1.31% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/DeviceModel/VirtualDeviceData/:uid` | demo-difference | 1.35% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/DigitalTwin` | demo-difference | 7.85% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/DisPlay3DEditor/:uid` | demo-difference | 22.00% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlay3DLogin/:uid` | demo-difference | 89.02% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlay3DPreview/:uid` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/DisPlay3DRunApp/:uid` | demo-difference | 89.06% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/DisPlayEditor/:uid` | demo-difference | 33.97% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/Download` | source-only | 0.00% | source-only：演示站未注册隐藏路由，回退到组态编辑/文件预览，无对应页面基线 |
| `/FcxWebScripts` | source-only | 0.00% | source-only：演示站未注册系统脚本路由，回退到组态编辑/文件预览，按源码 chunk 对照 |
| `/FlowDesigner/:flowUuid` | demo-difference | 10.21% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/FlowDesignerHelp` | source-only | 0.00% | source-only：演示站该路由回退到组态编辑，无对应帮助页基线，按源码 FlowHelp 对照 |
| `/FlowHelp` | source-only | 0.00% | source-only：演示站隐藏路由无内容/入口，按源码 FlowHelp 与 chunk 对照 |
| `/FlowManager` | demo-difference | 2.34% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Help` | pass | 0.00% | 三视口像素、关键计算样式、几何框与 DOM 结构一致 |
| `/Help/AboutSystem` | demo-difference | 1.86% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Help/SystemAuth` | demo-difference | 3.01% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Journal` | demo-difference | 2.34% | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Journal/OperationJournal` | demo-difference | 1.74% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Journal/RuntimeJournal` | demo-difference | 2.93% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Maintenance` | demo-difference | 2.09% | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Maintenance/MaintenanceDeviceArchive` | demo-difference | 2.55% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Maintenance/MaintenanceMyWorkOrder` | demo-difference | 2.27% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Maintenance/MaintenancePlan` | demo-difference | 3.22% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Maintenance/MaintenanceRepair` | demo-difference | 2.67% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Maintenance/MaintenanceWorkOrder` | demo-difference | 3.73% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/MaintenanceDeviceArchive` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceMyWorkOrder` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenancePlan` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceRepair` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/MaintenanceWorkOrder` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Network` | demo-difference | 1.67% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Network/FcxWebNetwork` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Network/Redundancy` | demo-difference | 1.65% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Network/SystemNetwork` | demo-difference | 3.44% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Project` | demo-difference | 3.75% | 项目列表数据量与卡片数量差异（演示站 4 个项目卡片、本地测试项目 1 个）；卡片为动态数据渲染；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Publish` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/PublishedVersion` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Real-timeAlarm` | demo-difference | 4.28% | 实时告警：本地实现源码完整工作台(.aw-*/分页/工单)，演示站测试数据与告警记录不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Reporting` | demo-difference | 1.12% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Reporting/AlarmHistory` | demo-difference | 2.97% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Reporting/DataHistory` | demo-difference | 3.13% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Reporting/DataHistoryReport` | demo-difference | 2.10% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Reporting/DiyReport` | demo-difference | 1.81% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Reporting/DiyReportTemplete` | demo-difference | 1.52% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Reporting/ReportTempleteContent/:uuid` | demo-difference | 2.12% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Reporting/SqlReportTemplate` | demo-difference | 1.68% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/Retry` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Run` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/ScriptCompare` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting` | demo-difference | 2.33% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Setting/AIConfig` | demo-difference | 3.69% | AI 服务配置表单：演示站内容未渲染/AI 模块版本与本地不同，本地按源码表单与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Setting/AccessToken` | demo-difference | 1.45% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Setting/Account` | demo-difference | 4.12% | 账户安全：本地实现源码设备安全卡片与超级管理员绑定流程，演示站旧版账户页无该卡片；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Setting/AlarmTipsSetting` | demo-difference | 2.05% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Setting/MenuManager` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting/PluginManager` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/Setting/RoleManager` | demo-difference | 1.40% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Setting/SystemParams` | demo-difference | 2.87% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Setting/UserAdd` | demo-difference | 5.25% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Setting/UserManager` | demo-difference | 1.49% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/Share3DApp/:uid/:token` | demo-difference | 89.06% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/ShareApp/:uid/:token` | demo-difference | 98.97% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同 |
| `/TaskPlan` | demo-difference | 2.62% | 动态表单/列表数据差异：演示站测试记录、下拉数据与隐藏弹窗 DOM 不同（.ant-btn 为隐藏弹窗按钮命中）；本地按源码页面与 CSS 复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/UserDisplayList/:uuid` | demo-difference | 0.46% | 动态参数路由：演示站空参数占位无法加载真实数据，演示与本地加载/权限状态不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/Versions` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager` | demo-difference | 1.92% | 演示站该路由业务内容/列表未渲染或数据为空，本地按源码页面与列表表单渲染；动态表格与页脚企业配置差异已遮罩，关键样式/几何框一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/VideoManager/GB28181Device` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager/GB28181Server` | source-only | 0.00% | source-only：演示站 404 / 无菜单入口，转源码 CSS/JS chunk 对照与本地渲染复核 |
| `/VideoManager/GB28281List` | demo-difference | 2.42% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/VideoManager/videoAlarms` | demo-difference | 3.52% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）) |
| `/VideoManager/videoAnalysis` | demo-difference | 2.21% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/VideoManager/videoList` | demo-difference | 2.66% | 动态数据与演示环境差异：演示站测试数据/业务配置与本地测试项目不同，动态表格/页脚企业配置已遮罩，源码样式与结构已复核；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）)、.ant-table(动态列表数据差异（演示站业务记录数量/内容与本地测试项目不同）)、.ant-pagination(动态列表分页差异（随演示站数据条数变化）) |
| `/VideoManager/videoScreen` | demo-difference | 82.82% | 分屏展示：本地按源码渲染分屏卡片工具区（演示站旧版分屏头部高度与按钮结构不同），依源码 chunk 为准；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/auth` | demo-difference | 76.41% | 授权页：本地已授权状态由路由守卫重定向 /login，演示站仍展示授权表单；按源码授权流程与本地渲染复核 |
| `/dashboard` | demo-difference | 2.63% | 数据驾驶舱为源码优先实现（本地按源码 chunk 保留主机资源/驾驶舱结构），演示站旧版页面与测试数据不同；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/login` | demo-difference | 45.87% | 登录页动态背景（演示主题壁纸/系统背景图配置不同）与移动端响应式跳转差异；关键表单/按钮样式一致；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/loginPhone` | demo-difference | 45.91% | 手机登录路由：本地按源码守卫在真实移动端/宽度条件进入，演示站在 1440 视口回退登录页、768 视口显示手机登录，属环境/视口行为差异；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
| `/project` | demo-difference | 3.75% | 项目列表数据量与卡片数量差异（演示站多项目、本地测试项目 1 个）；卡片为动态数据渲染；dynamicMasks=.footer(运营主体/版本号等 OEM 品牌配置差异（演示站与本地企业名、版本号不同）) |
