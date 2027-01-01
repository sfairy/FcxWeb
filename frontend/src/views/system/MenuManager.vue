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
          <AppIcon name="database">
          </AppIcon>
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

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import * as systemApi from "@/api/services/SystemApi";
import * as projectApi from "@/api/services/ProjectApi";
import * as request from "@/api/services/ViewApi";
import cookie from "js-cookie";
import * as menuStorage from "@/utils/modules/MenuStorage";
import type { DynamicValue } from "@/types/dynamic";
defineOptions({ name: "MenuManager" });
const __emitDecl = defineEmits([]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const computedValue: DynamicValue = cookie;
var cNRecord: Record<string, DynamicValue> = {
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
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const ui = __ref(undefined);
const projectUuid = __ref(undefined);
const projectName = __ref(undefined);
const loading = __ref(undefined);
const saving = __ref(undefined);
const configured = __ref(undefined);
const treeData = __ref(undefined);
const checkedKeys = __ref(undefined);
const halfKeys = __ref(undefined);
const catalogNodes = __ref(undefined);
const dirty = __ref(undefined);
const totalNodes = __computed(function () {
  return sfcVm.catalogNodes;
});
function initCurrentProject() {
  var componentInstance = sfcVm,
    selectedValue = request.getAuthToken(request.authModes.AUTH1) || "",
    selectedValueSecondary = computedValue.get("ProjectName") || "";
  componentInstance.projectUuid = selectedValue;
  componentInstance.projectName = selectedValueSecondary;
  projectApi.getProjectList().then(function (response?: DynamicValue) {
    var derivedList = (response.data && response.data.list ? response.data.list : []).map(function (entryItem?: DynamicValue) {
      var selectedValueTertiary = entryItem.ProjectInfo || {};
      return {
        uuid: selectedValueTertiary.uuid || entryItem.uuid || "",
        name: selectedValueTertiary.name || entryItem.name || ""
      };
    }).filter(function (entryItemSecondary?: DynamicValue) {
      return !!entryItemSecondary.uuid;
    });
    componentInstance.projectUuid || derivedList.length !== 1 || (componentInstance.projectUuid = derivedList[0].uuid, componentInstance.projectName = derivedList[0].name);
    var findValue = derivedList.find(function (entryItemTertiary?: DynamicValue) {
      return entryItemTertiary.uuid === componentInstance.projectUuid;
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
}
function reload() {
  sfcVm.initCurrentProject();
}
function loadConfig(fieldValueSecondary) {
  var componentInstanceSecondary = sfcVm;
  componentInstanceSecondary.loading = true;
  systemApi.projectMenuGet({
    ProjectUuid: fieldValueSecondary
  }).then(function (responseSecondary?: DynamicValue) {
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
    } else __message.error(componentInstanceSecondary.ui.loadFail);
  }).catch(function () {
    __message.error(componentInstanceSecondary.ui.loadFail);
  }).finally(function () {
    componentInstanceSecondary.loading = false;
  });
}
function buildTree(itemValue, currentValue) {
  var componentInstanceTertiary = sfcVm,
    numericValue = 0,
    handleAction = function (fieldValue?: DynamicValue, entryValue?: DynamicValue) {
      return (fieldValue || []).map(function (entryItemQuaternary?: DynamicValue) {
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
}
function menuLabel(dataValue, optionValue) {
  var loadMenuStorageValue = menuStorage.loadMenuStorage(dataValue),
    textValue = "";
  try {
    textValue = sfcVm.$t(loadMenuStorageValue);
  } catch (currentValueSecondary: DynamicValue) {
    textValue = "";
  }
  return textValue && textValue !== loadMenuStorageValue ? textValue : optionValue;
}
function onCheck(inputValue, halfCheckedKeysValue) {
  sfcVm.checkedKeys = inputValue || [];
  sfcVm.halfKeys = halfCheckedKeysValue && halfCheckedKeysValue.halfCheckedKeys ? halfCheckedKeysValue.halfCheckedKeys : [];
  sfcVm.dirty = true;
}
function collectLeaves(resultValue, pushValue) {
  var componentInstanceQuaternary = sfcVm;
  return (resultValue || []).forEach(function (entryItemQuinary?: DynamicValue) {
    entryItemQuinary.children && entryItemQuinary.children.length ? componentInstanceQuaternary.collectLeaves(entryItemQuinary.children, pushValue) : entryItemQuinary.key && pushValue.push(entryItemQuinary.key);
  }), pushValue;
}
function selectAll() {
  sfcVm.checkedKeys = sfcVm.collectLeaves(sfcVm.treeData, []);
  sfcVm.halfKeys = [];
  sfcVm.dirty = true;
}
function unselectAll() {
  sfcVm.checkedKeys = [];
  sfcVm.halfKeys = [];
  sfcVm.dirty = true;
}
function clearAll() {
  var componentInstanceQuinary = sfcVm;
  componentInstanceQuinary.projectUuid && (componentInstanceQuinary.saving = true, systemApi.projectMenuSave({
    ProjectUuid: componentInstanceQuinary.projectUuid,
    Menus: []
  }).then(function (responseTertiary?: DynamicValue) {
    !responseTertiary.data || responseTertiary.data.code != 0 && responseTertiary.data.code != 200 ? __message.error(componentInstanceQuinary.ui.saveFail) : (__message.success(componentInstanceQuinary.ui.clearOk), componentInstanceQuinary.loadConfig(componentInstanceQuinary.projectUuid));
  }).catch(function () {
    __message.error(componentInstanceQuinary.ui.saveFail);
  }).finally(function () {
    componentInstanceQuinary.saving = false;
  }));
}
function save() {
  var componentInstanceSenary = sfcVm;
  if (componentInstanceSenary.projectUuid) {
    componentInstanceSenary.saving = true;
    var derivedListSecondary = componentInstanceSenary.checkedKeys.concat(componentInstanceSenary.halfKeys).filter(function (entryItemSenary?: DynamicValue, itemIndex?: DynamicValue, itemIndexSecondary?: DynamicValue) {
      return !!entryItemSenary && itemIndexSecondary.indexOf(entryItemSenary) === itemIndex;
    });
    systemApi.projectMenuSave({
      ProjectUuid: componentInstanceSenary.projectUuid,
      Menus: derivedListSecondary
    }).then(function (responseQuaternary?: DynamicValue) {
      !responseQuaternary.data || responseQuaternary.data.code != 0 && responseQuaternary.data.code != 200 ? __message.error(componentInstanceSenary.ui.saveFail) : (__message.success(componentInstanceSenary.ui.saveOk), componentInstanceSenary.dirty = false, componentInstanceSenary.configured = true);
    }).catch(function () {
      __message.error(componentInstanceSenary.ui.saveFail);
    }).finally(function () {
      componentInstanceSenary.saving = false;
    });
  }
}
const __state: Record<string, DynamicValue> = {
  get ui() {return ui.value;},
  set ui(v: DynamicValue) {ui.value = v;},
  get projectUuid() {return projectUuid.value;},
  set projectUuid(v: DynamicValue) {projectUuid.value = v;},
  get projectName() {return projectName.value;},
  set projectName(v: DynamicValue) {projectName.value = v;},
  get loading() {return loading.value;},
  set loading(v: DynamicValue) {loading.value = v;},
  get saving() {return saving.value;},
  set saving(v: DynamicValue) {saving.value = v;},
  get configured() {return configured.value;},
  set configured(v: DynamicValue) {configured.value = v;},
  get treeData() {return treeData.value;},
  set treeData(v: DynamicValue) {treeData.value = v;},
  get checkedKeys() {return checkedKeys.value;},
  set checkedKeys(v: DynamicValue) {checkedKeys.value = v;},
  get halfKeys() {return halfKeys.value;},
  set halfKeys(v: DynamicValue) {halfKeys.value = v;},
  get catalogNodes() {return catalogNodes.value;},
  set catalogNodes(v: DynamicValue) {catalogNodes.value = v;},
  get dirty() {return dirty.value;},
  set dirty(v: DynamicValue) {dirty.value = v;},
  get totalNodes() {return totalNodes.value;},
  initCurrentProject: initCurrentProject,
  reload: reload,
  loadConfig: loadConfig,
  buildTree: buildTree,
  menuLabel: menuLabel,
  onCheck: onCheck,
  collectLeaves: collectLeaves,
  selectAll: selectAll,
  unselectAll: unselectAll,
  clearAll: clearAll,
  save: save
};
const __refsList: Record<string, DynamicValue> = {};
const __refs = new Proxy({}, { get(_target, key) {if (typeof key !== "string") return undefined;const holder = __refsList[key];return holder ? holder.value : undefined;}, set(_target, key, value) {if (typeof key === "string" && __refsList[key]) {__refsList[key].value = value;return true;}return false;} });
const __i18nProxy: DynamicValue = { get locale() {return __locale.value;}, set locale(v: DynamicValue) {__locale.value = v;}, t: (...args: DynamicValue[]) => (__t as DynamicValue)(...args) };
const sfcVm: DynamicValue = new Proxy(__state, {
  get(target, key) {
    if (typeof key !== "string") return undefined;
    if (key in target) return target[key];
    if (key === "$route") return __route;
    if (key === "$router") return __router;
    if (key === "$store") return __vuex.store;
    if (key === "$refs") return __refs;
    if (key === "$t") return __t;
    if (key === "$te") return __te;
    if (key === "$tc") return __t;
    if (key === "$i18n") return __i18nProxy;
    if (key === "$EventBus") return __eventBus;
    if (key === "$emit") return __emitDecl;
    if (key === "$form") return { createForm: () => __createLegacyForm() };
    return undefined;
  },
  set(target, key, value) {
    if (typeof key === "string") {
      const desc = Object.getOwnPropertyDescriptor(target, key);
      if (desc && desc.set) {(target as DynamicValue)[key] = value;return true;}
      if (!(key in target)) {target[key] = value;return true;}
    }
    return true;
  }
});
ui.value = cNRecord.CN;
projectUuid.value = "";
projectName.value = "";
loading.value = false;
saving.value = false;
configured.value = false;
treeData.value = [];
checkedKeys.value = [];
halfKeys.value = [];
catalogNodes.value = 0;
dirty.value = false;
(() => {
  var normalizedText = (sfcVm.$store.state.setting.lang || "CN").toUpperCase();
  sfcVm.ui = normalizedText.indexOf("US") === 0 || normalizedText.indexOf("EN") === 0 ? cNRecord.US : cNRecord.CN;
  sfcVm.initCurrentProject();
})();
defineExpose(sfcVm);</script>
<style src="@/styles/views/system/MenuManager.css"></style>
