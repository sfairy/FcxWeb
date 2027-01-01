<template>
<a-card>
  <div class="mm-head">
    <div class="mm-title">
      {{ ui.title }}</div>
      <div class="mm-desc">
        {{ ui.desc }}</div>
      </div>
      <template v-if="configured">
        <a-alert class="mm-alert" type="warning" show-icon="" :message="ui.limitedTip" :description="ui.limitedDesc">
        </a-alert>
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
                          {{ ui.selectedCount }}:
                          <b>
                            {{ checkedKeys.length }}</b>
                            / {{ totalNodes }}</span>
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
                              {{ ui.save }}</a-button>
                              <template v-if="dirty">
                                <span class="mm-dirty">
                                  {{ ui.unsaved }}</span>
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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import * as systemApi from "@/api/services/SystemApi";
import * as projectApi from "@/api/services/ProjectApi";
import * as request from "@/api/services/Request";
import cookie from "js-cookie";
import * as menuStorage from "@/utils/modules/MenuStorage";
const computedValue: any = cookie;
var cNRecord: Record<string, any> = {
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
export default defineLooseComponent({
  name: "MenuManager",
  data: function(this: any) {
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
    totalNodes: function(this: any) {
      return this.catalogNodes;
    }
  },
  created: function(this: any) {
    var normalizedText = (this.$store.state.setting.lang || "CN").toUpperCase();
    this.ui = normalizedText.indexOf("US") === 0 || normalizedText.indexOf("EN") === 0 ? cNRecord.US : cNRecord.CN;
    this.initCurrentProject();
  },
  methods: {
    initCurrentProject: function(this: any) {
      var componentInstance = this,
        selectedValue = request.getAuthToken(request.authModes.AUTH1) || "",
        selectedValueSecondary = computedValue.a.get("ProjectName") || "";
      componentInstance.projectUuid = selectedValue;
      componentInstance.projectName = selectedValueSecondary;
      projectApi.getProjectList().then(function(this: any, response?: any) {
        var derivedList = (response.data && response.data.list ? response.data.list : []).map(function(this: any, entryItem?: any) {
          var selectedValueTertiary = entryItem.ProjectInfo || {};
          return {
            uuid: selectedValueTertiary.uuid || entryItem.uuid || "",
            name: selectedValueTertiary.name || entryItem.name || ""
          };
        }).filter(function(this: any, entryItemSecondary?: any) {
          return !!entryItemSecondary.uuid;
        });
        componentInstance.projectUuid || derivedList.length !== 1 || (componentInstance.projectUuid = derivedList[0].uuid, componentInstance.projectName = derivedList[0].name);
        var findValue = derivedList.find(function(this: any, entryItemTertiary?: any) {
          return entryItemTertiary.uuid === componentInstance.projectUuid;
        });
        findValue && findValue.name && (componentInstance.projectName = findValue.name);
        componentInstance.projectUuid && componentInstance.loadConfig(componentInstance.projectUuid);
      }).catch(function(this: any) {
        componentInstance.projectUuid && componentInstance.loadConfig(componentInstance.projectUuid);
      }).finally(function(this: any) {
        selectedValue && request.setAuthToken({
          token: selectedValue
        }, request.authModes.AUTH1);
      });
    },
    reload: function(this: any) {
      this.initCurrentProject();
    },
    loadConfig: function(this: any, fieldValueSecondary?: any) {
      var componentInstanceSecondary = this;
      componentInstanceSecondary.loading = true;
      systemApi.projectMenuGet({
        ProjectUuid: fieldValueSecondary
      }).then(function(this: any, responseSecondary?: any) {
        var selectedValueQuaternary = responseSecondary.data || {};
        if (selectedValueQuaternary.code == 0 || selectedValueQuaternary.code == 200) {
          componentInstanceSecondary.configured = !!selectedValueQuaternary.configured;
          var selectedValueQuinary = Array.isArray(selectedValueQuaternary.catalog) ? selectedValueQuaternary.catalog : [],
            buildTreeValue = componentInstanceSecondary.buildTree(selectedValueQuinary, "");
          componentInstanceSecondary.treeData = buildTreeValue.nodes;
          componentInstanceSecondary.catalogNodes = buildTreeValue.count;
          componentInstanceSecondary.configured && Array.isArray(selectedValueQuaternary.menus) ? componentInstanceSecondary.checkedKeys = selectedValueQuaternary.menus.slice() : componentInstanceSecondary.checkedKeys = componentInstanceSecondary.collectLeaves(buildTreeValue.nodes, []);
          componentInstanceSecondary.halfKeys = [];
          componentInstanceSecondary.dirty = false;
        } else componentInstanceSecondary.$message.error(componentInstanceSecondary.ui.loadFail);
      }).catch(function(this: any) {
        componentInstanceSecondary.$message.error(componentInstanceSecondary.ui.loadFail);
      }).finally(function(this: any) {
        componentInstanceSecondary.loading = false;
      });
    },
    buildTree: function(this: any, itemValue?: any, currentValue?: any) {
      var componentInstanceTertiary = this,
        numericValue = 0,
        handleAction = function(this: any, fieldValue?: any, entryValue?: any) {
          return (fieldValue || []).map(function(this: any, entryItemQuaternary?: any) {
            var selectedValueSenary = entryItemQuaternary.router || "",
              selectedValueSeptenary = "root" === selectedValueSenary ? "" : entryValue ? entryValue + "/" + selectedValueSenary : "/" + selectedValueSenary,
              computedValueTertiary = handleAction(entryItemQuaternary.children, selectedValueSeptenary);
            return numericValue += selectedValueSeptenary ? 1 : 0, {
              key: selectedValueSeptenary,
              title: selectedValueSeptenary ? componentInstanceTertiary.menuLabel(selectedValueSeptenary, selectedValueSenary) : selectedValueSenary,
              children: computedValueTertiary.length ? computedValueTertiary : void 0
            };
          });
        },
        computedValueSecondary = handleAction(itemValue, currentValue),
        localValue = computedValueSecondary;
      return computedValueSecondary.length === 1 && "" === computedValueSecondary[0].key && (localValue = computedValueSecondary[0].children || []), {
        nodes: localValue,
        count: numericValue
      };
    },
    menuLabel: function(this: any, dataValue?: any, optionValue?: any) {
      var loadMenuStorageValue = menuStorage.loadMenuStorage(dataValue),
        textValue = "";
      try {
        textValue = this.$t(loadMenuStorageValue);
      } catch (currentValueSecondary: any) {
        textValue = "";
      }
      return textValue && textValue !== loadMenuStorageValue ? textValue : optionValue;
    },
    onCheck: function(this: any, inputValue?: any, halfCheckedKeysValue?: any) {
      this.checkedKeys = inputValue || [];
      this.halfKeys = halfCheckedKeysValue && halfCheckedKeysValue.halfCheckedKeys ? halfCheckedKeysValue.halfCheckedKeys : [];
      this.dirty = true;
    },
    collectLeaves: function(this: any, resultValue?: any, pushValue?: any) {
      var componentInstanceQuaternary = this;
      return (resultValue || []).forEach(function(this: any, entryItemQuinary?: any) {
        entryItemQuinary.children && entryItemQuinary.children.length ? componentInstanceQuaternary.collectLeaves(entryItemQuinary.children, pushValue) : entryItemQuinary.key && pushValue.push(entryItemQuinary.key);
      }), pushValue;
    },
    selectAll: function(this: any) {
      this.checkedKeys = this.collectLeaves(this.treeData, []);
      this.halfKeys = [];
      this.dirty = true;
    },
    unselectAll: function(this: any) {
      this.checkedKeys = [];
      this.halfKeys = [];
      this.dirty = true;
    },
    clearAll: function(this: any) {
      var componentInstanceQuinary = this;
      componentInstanceQuinary.projectUuid && (componentInstanceQuinary.saving = true, systemApi.projectMenuSave({
        ProjectUuid: componentInstanceQuinary.projectUuid,
        Menus: []
      }).then(function(this: any, responseTertiary?: any) {
        !responseTertiary.data || responseTertiary.data.code != 0 && responseTertiary.data.code != 200 ? componentInstanceQuinary.$message.error(componentInstanceQuinary.ui.saveFail) : (componentInstanceQuinary.$message.success(componentInstanceQuinary.ui.clearOk), componentInstanceQuinary.loadConfig(componentInstanceQuinary.projectUuid));
      }).catch(function(this: any) {
        componentInstanceQuinary.$message.error(componentInstanceQuinary.ui.saveFail);
      }).finally(function(this: any) {
        componentInstanceQuinary.saving = false;
      }));
    },
    save: function(this: any) {
      var componentInstanceSenary = this;
      if (componentInstanceSenary.projectUuid) {
        componentInstanceSenary.saving = true;
        var derivedListSecondary = componentInstanceSenary.checkedKeys.concat(componentInstanceSenary.halfKeys).filter(function(this: any, entryItemSenary?: any, itemIndex?: any, itemIndexSecondary?: any) {
          return !!entryItemSenary && itemIndexSecondary.indexOf(entryItemSenary) === itemIndex;
        });
        systemApi.projectMenuSave({
          ProjectUuid: componentInstanceSenary.projectUuid,
          Menus: derivedListSecondary
        }).then(function(this: any, responseQuaternary?: any) {
          !responseQuaternary.data || responseQuaternary.data.code != 0 && responseQuaternary.data.code != 200 ? componentInstanceSenary.$message.error(componentInstanceSenary.ui.saveFail) : (componentInstanceSenary.$message.success(componentInstanceSenary.ui.saveOk), componentInstanceSenary.dirty = false, componentInstanceSenary.configured = true);
        }).catch(function(this: any) {
          componentInstanceSenary.$message.error(componentInstanceSenary.ui.saveFail);
        }).finally(function(this: any) {
          componentInstanceSenary.saving = false;
        });
      }
    }
  }
});
</script>
<style src="@/styles/views/system/MenuManager.css"></style>
