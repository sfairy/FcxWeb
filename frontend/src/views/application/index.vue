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

<script>import { interopDefault as __interopDefault } from "@/utils/runtime.js";
import * as module_4 from "@/constants/modules/1d40.js";
import * as module_5 from "@/utils/modules/a06e.js";
import * as module_6 from "@/api/services/b775.js";
import * as module_7 from "@/constants/modules/a78e.js";
import * as module_9 from "@/utils/modules/89a5.js";
import * as module_12 from "@/utils/modules/2877.js";
import * as __inline_ba7c from "@/constants/modules/ba7c.js";
const local8 = __interopDefault(module_7);
var record10 = {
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
      ui: record10.CN,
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
    var local27 = (this.$store.state.setting.lang || "CN").toUpperCase();
    this.ui = local27.indexOf("US") === 0 || local27.indexOf("EN") === 0 ? record10.US : record10.CN;
    this.initCurrentProject();
  },
  methods: {
    initCurrentProject: function () {
      var vm29 = this,
        local30 = module_6.d(module_6.a.AUTH1) || "",
        local31 = local8.a.get("ProjectName") || "";
      vm29.projectUuid = local30;
      vm29.projectName = local31;
      module_5.f().then(function (param35) {
        var local36 = (param35.data && param35.data.list ? param35.data.list : []).map(function (param41) {
          var local42 = param41.ProjectInfo || {};
          return {
            uuid: local42.uuid || param41.uuid || "",
            name: local42.name || param41.name || ""
          };
        }).filter(function (param45) {
          return !!param45.uuid;
        });
        vm29.projectUuid || local36.length !== 1 || (vm29.projectUuid = local36[0].uuid, vm29.projectName = local36[0].name);
        var local37 = local36.find(function (param47) {
          return param47.uuid === vm29.projectUuid;
        });
        local37 && local37.name && (vm29.projectName = local37.name);
        vm29.projectUuid && vm29.loadConfig(vm29.projectUuid);
      }).catch(function () {
        vm29.projectUuid && vm29.loadConfig(vm29.projectUuid);
      }).finally(function () {
        local30 && module_6.h({
          token: local30
        }, module_6.a.AUTH1);
      });
    },
    reload: function () {
      this.initCurrentProject();
    },
    loadConfig: function (param49) {
      var vm50 = this;
      vm50.loading = true;
      module_4.bb({
        ProjectUuid: param49
      }).then(function (param53) {
        var local54 = param53.data || {};
        if (local54.code == 0 || local54.code == 200) {
          vm50.configured = !!local54.configured;
          var local55 = Array.isArray(local54.catalog) ? local54.catalog : [],
            local56 = vm50.buildTree(local55, "");
          vm50.treeData = local56.nodes;
          vm50.catalogNodes = local56.count;
          vm50.configured && Array.isArray(local54.menus) ? vm50.checkedKeys = local54.menus.slice() : vm50.checkedKeys = vm50.collectLeaves(local56.nodes, []);
          vm50.halfKeys = [];
          vm50.dirty = false;
        } else vm50.$message.error(vm50.ui.loadFail);
      }).catch(function () {
        vm50.$message.error(vm50.ui.loadFail);
      }).finally(function () {
        vm50.loading = false;
      });
    },
    buildTree: function (param61, param62) {
      var vm63 = this,
        local64 = 0,
        handler65 = function (param75, param76) {
          return (param75 || []).map(function (param79) {
            var local80 = param79.router || "",
              local81 = "root" === local80 ? "" : param76 ? param76 + "/" + local80 : "/" + local80,
              local82 = handler65(param79.children, local81);
            return local64 += local81 ? 1 : 0, {
              key: local81,
              title: local81 ? vm63.menuLabel(local81, local80) : local80,
              children: local82.length ? local82 : void 0
            };
          });
        },
        local66 = handler65(param61, param62),
        local67 = local66;
      return local66.length === 1 && "" === local66[0].key && (local67 = local66[0].children || []), {
        nodes: local67,
        count: local64
      };
    },
    menuLabel: function (param87, param88) {
      var local89 = module_9.b(param87),
        local90 = "";
      try {
        local90 = this.$t(local89);
      } catch (local95) {
        local90 = "";
      }
      return local90 && local90 !== local89 ? local90 : param88;
    },
    onCheck: function (param97, param98) {
      this.checkedKeys = param97 || [];
      this.halfKeys = param98 && param98.halfCheckedKeys ? param98.halfCheckedKeys : [];
      this.dirty = true;
    },
    collectLeaves: function (param101, param102) {
      var vm103 = this;
      return (param101 || []).forEach(function (param107) {
        param107.children && param107.children.length ? vm103.collectLeaves(param107.children, param102) : param107.key && param102.push(param107.key);
      }), param102;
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
      var vm109 = this;
      vm109.projectUuid && (vm109.saving = true, module_4.db({
        ProjectUuid: vm109.projectUuid,
        Menus: []
      }).then(function (param111) {
        !param111.data || param111.data.code != 0 && param111.data.code != 200 ? vm109.$message.error(vm109.ui.saveFail) : (vm109.$message.success(vm109.ui.clearOk), vm109.loadConfig(vm109.projectUuid));
      }).catch(function () {
        vm109.$message.error(vm109.ui.saveFail);
      }).finally(function () {
        vm109.saving = false;
      }));
    },
    save: function () {
      var vm113 = this;
      if (vm113.projectUuid) {
        vm113.saving = true;
        var local114 = vm113.checkedKeys.concat(vm113.halfKeys).filter(function (param117, param118, param119) {
          return !!param117 && param119.indexOf(param117) === param118;
        });
        module_4.db({
          ProjectUuid: vm113.projectUuid,
          Menus: local114
        }).then(function (param123) {
          !param123.data || param123.data.code != 0 && param123.data.code != 200 ? vm113.$message.error(vm113.ui.saveFail) : (vm113.$message.success(vm113.ui.saveOk), vm113.dirty = false, vm113.configured = true);
        }).catch(function () {
          vm113.$message.error(vm113.ui.saveFail);
        }).finally(function () {
          vm113.saving = false;
        });
      }
    }
  }
};</script>
<style src="@/styles/chunks/chunk-4647540c.css"></style>
<style src="@/styles/chunks/chunk-cc2f2818.css"></style>
