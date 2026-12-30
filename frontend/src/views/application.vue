<template>
<a-card>
  <div class="mm-head">
    <div class="mm-title">
      {{ ui.title }}</div>
      <div class="mm-desc">
        {{ ui.desc }}</div>
      </div>
      <template v-if="configured">
        <a-alert type="warning" show-icon="" :message="ui.limitedTip" :description="ui.limitedDesc" class="mm-alert">
        </a-alert>
      </template>
      <template v-else>
      </template>
      <a-space class="mm-toolbar">
        <span class="mm-current-project">
          <a-icon type="database">
          </a-icon>
          <b>
            {{ projectName||ui.currentProjectFallback }}</b>
          </span>
          <a-button type="default" icon="sync" :loading="loading" @click="reload">
            {{ ui.refresh }}</a-button>
            <a-popconfirm :title="ui.clearConfirm" @confirm="clearAll">
              <a-button type="danger" icon="delete" :disabled="!projectUuid">
                {{ ui.clear }}</a-button>
              </a-popconfirm>
            </a-space>
            <a-spin :spinning="loading" :tip="ui.loading">
              <template v-if="projectUuid">
                <div class="mm-body">
                  <div class="mm-tree-toolbar">
                    <a-button type="link" size="small" @click="selectAll">
                      {{ ui.selectAll }}</a-button>
                      <a-divider type="vertical">
                      </a-divider>
                      <a-button type="link" size="small" @click="unselectAll">
                        {{ ui.unselectAll }}</a-button>
                        <span class="mm-count">
                          {{ ui.selectedCount+": " }}
                          <b>
                            {{ checkedKeys.length }}</b>
                            {{ " / "+totalNodes }}</span>
                          </div>
                          <div class="mm-tree-wrap">
                            <template v-if="treeData.length">
                              <a-tree checkable="" :defaultExpandAll="true" :tree-data="treeData" :checkedKeys="checkedKeys" @check="onCheck">
                              </a-tree>
                            </template>
                            <template v-else>
                              <a-empty :description="ui.noCatalog">
                              </a-empty>
                            </template>
                          </div>
                          <div class="mm-footer">
                            <a-button type="primary" icon="save" :loading="saving" :disabled="!projectUuid" @click="save">
                              {{ " "+ui.save+" " }}</a-button>
                              <template v-if="dirty">
                                <span class="mm-dirty">
                                  {{ ui.unsaved }}</span>
                                </template>
                                <template v-else>
                                </template>
                              </div>
                            </div>
                          </template>
                          <template v-else>
                            <div class="mm-empty">
                              <a-empty :description="ui.noProject">
                              </a-empty>
                            </div>
                          </template>
                        </a-spin>
                      </a-card>
</template>

<script>import * as systemApi from "@/api/services/systemApi.js";
import * as projectApi from "@/api/services/projectApi.js";
import * as request from "@/api/services/request.js";
import cookie from "js-cookie";
import * as menuStorage from "@/utils/modules/menuStorage.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
const computedValue = cookie;
var cNRecord = {
  CN: {
    title: "项目菜单配置",
    desc: "列表为系统全量菜单，默认全部勾选。取消勾选要排除的菜单并保存后，勾选项立即纳入全局菜单池；普通角色授权时只能从全局菜单池中选择，管理员不受此限制。所有项目保存的配置合并构成全局菜单池。仅超级管理员可配置。",
    limitedTip: "当前项目配置已纳入全局菜单池",
    limitedDesc: "普通角色授权时只能从全局菜单池中选择，用户登录可见菜单也受全局菜单池限制；管理员不受此限制。取消勾选并保存即可排除菜单，清空配置后该项目不再向菜单池贡献菜单。",
    currentProject: "当前项目",
    currentProjectFallback: "当前项目",
    noProject: "未获取到当前项目，请在页面顶部选择项目后重试",
    refresh: "刷新",
    clear: "清空配置",
    clearConfirm: "确定清空当前项目的菜单配置吗？清空后该项目将不再向全局菜单池贡献菜单。",
    loading: "加载中...",
    selectAll: "全选",
    unselectAll: "全不选",
    selectedCount: "已选菜单数",
    noCatalog: "未获取到系统菜单目录",
    save: "保存配置",
    unsaved: "有未保存的修改",
    loadFail: "加载配置失败",
    saveOk: "保存成功",
    saveFail: "保存失败",
    clearOk: "已清空配置"
  },
  US: {
    title: "Project Menu Configuration",
    desc: "The full system menu is listed and all items are checked by default. Uncheck menus to exclude them; once saved, the checked items immediately contribute to the global menu pool. Non-admin roles can only be granted menus from the pool; administrators are not restricted. All projects combine into the global pool. Admin only.",
    limitedTip: "This project is contributing to the global menu pool",
    limitedDesc: "Non-admin roles can only be granted menus from the global pool, and user-visible menus are limited by it; administrators are not restricted. Uncheck and save to exclude menus; clearing the config stops this project from contributing.",
    currentProject: "Current project",
    currentProjectFallback: "Current project",
    noProject: "No active project detected. Please select a project from the header.",
    refresh: "Refresh",
    clear: "Clear config",
    clearConfirm: "Clear menu config for the current project? This project will no longer contribute to the global menu pool.",
    loading: "Loading...",
    selectAll: "Select all",
    unselectAll: "Clear all",
    selectedCount: "Selected menus",
    noCatalog: "No menu catalog available",
    save: "Save config",
    unsaved: "Unsaved changes",
    loadFail: "Failed to load config",
    saveOk: "Saved",
    saveFail: "Failed to save",
    clearOk: "Config cleared"
  }
};
export default {
  name: "MenuManager",
  data: function () {
    return {
      ui: cNRecord.CN,
      projectUuid: "",
      projectName: "",
      loading: false,
      saving: false,
      configured: false,
      treeData: [],
      checkedKeys: [],
      halfKeys: [],
      catalogNodes: 0,
      dirty: false
    };
  },
  computed: {
    totalNodes: function () {
      return this.catalogNodes;
    }
  },
  created: function () {
    var normalizedText = (this.$store.state.setting.lang || "CN").toUpperCase();
    this.ui = normalizedText.indexOf("US") === 0 || normalizedText.indexOf("EN") === 0 ? cNRecord.US : cNRecord.CN;
    this.initCurrentProject();
  },
  methods: {
    initCurrentProject: function () {
      var componentInstance = this,
        selectedValue = request.getAuthToken(request.authModes.AUTH1) || "",
        selectedValue2 = computedValue.a.get("ProjectName") || "";
      componentInstance.projectUuid = selectedValue;
      componentInstance.projectName = selectedValue2;
      projectApi.getProjectList().then(function (response) {
        var derivedList = (response.data && response.data.list ? response.data.list : []).map(function (item) {
          var selectedValue3 = item.ProjectInfo || {};
          return {
            uuid: selectedValue3.uuid || item.uuid || "",
            name: selectedValue3.name || item.name || ""
          };
        }).filter(function (item2) {
          return !!item2.uuid;
        });
        componentInstance.projectUuid || derivedList.length !== 1 || (componentInstance.projectUuid = derivedList[0].uuid, componentInstance.projectName = derivedList[0].name);
        var findValue = derivedList.find(function (item3) {
          return item3.uuid === componentInstance.projectUuid;
        });
        findValue && findValue.name && (componentInstance.projectName = findValue.name);
        componentInstance.projectUuid && componentInstance.loadConfig(componentInstance.projectUuid);
      }).catch(function () {
        componentInstance.projectUuid && componentInstance.loadConfig(componentInstance.projectUuid);
      }).finally(function () {
        selectedValue && request.setAuthToken({
          token: selectedValue
        }, request.authModes.AUTH1);
      });
    },
    reload: function () {
      this.initCurrentProject();
    },
    loadConfig: function (value) {
      var componentInstance2 = this;
      componentInstance2.loading = true;
      systemApi.projectMenuGet({
        ProjectUuid: value
      }).then(function (response2) {
        var selectedValue4 = response2.data || {};
        if (selectedValue4.code == 0 || selectedValue4.code == 200) {
          componentInstance2.configured = !!selectedValue4.configured;
          var selectedValue5 = Array.isArray(selectedValue4.catalog) ? selectedValue4.catalog : [],
            buildTreeValue = componentInstance2.buildTree(selectedValue5, "");
          componentInstance2.treeData = buildTreeValue.nodes;
          componentInstance2.catalogNodes = buildTreeValue.count;
          componentInstance2.configured && Array.isArray(selectedValue4.menus) ? componentInstance2.checkedKeys = selectedValue4.menus.slice() : componentInstance2.checkedKeys = componentInstance2.collectLeaves(buildTreeValue.nodes, []);
          componentInstance2.halfKeys = [];
          componentInstance2.dirty = false;
        } else componentInstance2.$message.error(componentInstance2.ui.loadFail);
      }).catch(function () {
        componentInstance2.$message.error(componentInstance2.ui.loadFail);
      }).finally(function () {
        componentInstance2.loading = false;
      });
    },
    buildTree: function (itemValue, currentValue) {
      var componentInstance3 = this,
        numericValue = 0,
        handleAction = function (fieldValue, entryValue) {
          return (fieldValue || []).map(function (item4) {
            var selectedValue6 = item4.router || "",
              selectedValue7 = "root" === selectedValue6 ? "" : entryValue ? entryValue + "/" + selectedValue6 : "/" + selectedValue6,
              computedValue3 = handleAction(item4.children, selectedValue7);
            return numericValue += selectedValue7 ? 1 : 0, {
              key: selectedValue7,
              title: selectedValue7 ? componentInstance3.menuLabel(selectedValue7, selectedValue6) : selectedValue6,
              children: computedValue3.length ? computedValue3 : void 0
            };
          });
        },
        computedValue2 = handleAction(itemValue, currentValue),
        localValue = computedValue2;
      return computedValue2.length === 1 && "" === computedValue2[0].key && (localValue = computedValue2[0].children || []), {
        nodes: localValue,
        count: numericValue
      };
    },
    menuLabel: function (dataValue, optionValue) {
      var loadMenuStorageValue = menuStorage.loadMenuStorage(dataValue),
        textValue = "";
      try {
        textValue = this.$t(loadMenuStorageValue);
      } catch (localValue2) {
        textValue = "";
      }
      return textValue && textValue !== loadMenuStorageValue ? textValue : optionValue;
    },
    onCheck: function (inputValue, halfCheckedKeysValue) {
      this.checkedKeys = inputValue || [];
      this.halfKeys = halfCheckedKeysValue && halfCheckedKeysValue.halfCheckedKeys ? halfCheckedKeysValue.halfCheckedKeys : [];
      this.dirty = true;
    },
    collectLeaves: function (resultValue, pushValue) {
      var componentInstance4 = this;
      return (resultValue || []).forEach(function (item5) {
        item5.children && item5.children.length ? componentInstance4.collectLeaves(item5.children, pushValue) : item5.key && pushValue.push(item5.key);
      }), pushValue;
    },
    selectAll: function () {
      this.checkedKeys = this.collectLeaves(this.treeData, []);
      this.halfKeys = [];
      this.dirty = true;
    },
    unselectAll: function () {
      this.checkedKeys = [];
      this.halfKeys = [];
      this.dirty = true;
    },
    clearAll: function () {
      var componentInstance5 = this;
      componentInstance5.projectUuid && (componentInstance5.saving = true, systemApi.projectMenuSave({
        ProjectUuid: componentInstance5.projectUuid,
        Menus: []
      }).then(function (response3) {
        !response3.data || response3.data.code != 0 && response3.data.code != 200 ? componentInstance5.$message.error(componentInstance5.ui.saveFail) : (componentInstance5.$message.success(componentInstance5.ui.clearOk), componentInstance5.loadConfig(componentInstance5.projectUuid));
      }).catch(function () {
        componentInstance5.$message.error(componentInstance5.ui.saveFail);
      }).finally(function () {
        componentInstance5.saving = false;
      }));
    },
    save: function () {
      var componentInstance6 = this;
      if (componentInstance6.projectUuid) {
        componentInstance6.saving = true;
        var derivedList2 = componentInstance6.checkedKeys.concat(componentInstance6.halfKeys).filter(function (item6, itemIndex, itemIndex2) {
          return !!item6 && itemIndex2.indexOf(item6) === itemIndex;
        });
        systemApi.projectMenuSave({
          ProjectUuid: componentInstance6.projectUuid,
          Menus: derivedList2
        }).then(function (response4) {
          !response4.data || response4.data.code != 0 && response4.data.code != 200 ? componentInstance6.$message.error(componentInstance6.ui.saveFail) : (componentInstance6.$message.success(componentInstance6.ui.saveOk), componentInstance6.dirty = false, componentInstance6.configured = true);
        }).catch(function () {
          componentInstance6.$message.error(componentInstance6.ui.saveFail);
        }).finally(function () {
          componentInstance6.saving = false;
        });
      }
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
<style>
/* 反编译自原项目编译样式 chunk-cc2f2818.css */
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
  -webkit-animation: nprogress-spinner-17a9edc1 0.4s linear infinite;
  animation: nprogress-spinner-17a9edc1 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-17a9edc1 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-17a9edc1 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.mm-head {
  margin-bottom: 16px;
}
.mm-title {
  font-size: 20px;
  font-weight: 600;
  color: #1d2739;
}
.mm-desc {
  margin-top: 6px;
  font-size: 13px;
  color: #61708a;
  line-height: 1.6;
}
.mm-alert,
.mm-toolbar {
  margin-bottom: 16px;
}
.mm-current-project {
  display: -webkit-inline-box;
  display: -ms-inline-flexbox;
  display: inline-flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  height: 32px;
  padding: 0 12px;
  border: 1px solid #e8ecf2;
  border-radius: 4px;
  color: #1d2739;
  font-size: 14px;
}
.mm-current-project .anticon {
  margin-right: 6px;
  color: #13c2c2;
}
.mm-empty {
  padding: 60px 0;
}
.mm-tree-toolbar {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  margin-bottom: 8px;
}
.mm-count {
  margin-left: auto;
  font-size: 12px;
  color: #61708a;
}
.mm-count b {
  color: #13c2c2;
}
.mm-tree-wrap {
  border: 1px solid #e8ecf2;
  border-radius: 7px;
  padding: 14px 16px;
  max-height: 460px;
  overflow: auto;
}
.mm-footer {
  margin-top: 16px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.mm-dirty {
  margin-left: 12px;
  font-size: 12px;
  color: #fa8c16;
}
</style>
