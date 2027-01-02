# 批次 D：设备、2D/3D 组态、数据模板与配方

- 范围：DeviceLibraryConfig、DeviceModel、Display*（2D/3D 编辑器与预览）、DigitalTwin、DataTemplate/DataPush、DataRecipe、VirtualDevice 等 29 个视图
- 状态：aligned
- 核对项：`/DeviceModel` 指向 `DeviceLibraryConfig.vue`；`/DeviceModel` 演示为模型总览页的空态已保留（本地为设备树，差异在矩阵备注中说明）；19 个组件样式已抽离为独立 CSS；内联样式归零。
