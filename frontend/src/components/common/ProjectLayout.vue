<template>

<a-layout :class="['admin-layout','beauty-scroll']">
  <a-layout class="admin-layout-main beauty-scroll">
    <project-header :class="[{'fixed-tabs':fixedTabs,'fixed-header':fixedHeader,'multi-page':multiPage}]" :style="headerStyle" :menuData="headMenuData">
    </project-header>
    <a-layout-content class="admin-layout-content" style="min-height: 100vh; margin: 10px 0px 20px 15px">
      <div style="position: relative">
        <slot name="default"/>
      </div>
    </a-layout-content>
    <a-layout-footer style="padding: 0px">
      <page-footer :link-list="footerLinks" :copyright="copyright" :version="systemVersion">
      </page-footer>
    </a-layout-footer>
  </a-layout>
</a-layout>

</template>

<script setup lang="ts">
import { ref as __ref, computed as __computed, watch as __watch, provide as __provide, onMounted as __onMounted, onActivated as __onActivated, onBeforeUnmount as __onBeforeUnmount, onUnmounted as __onUnmounted, onUpdated as __onUpdated, onDeactivated as __onDeactivated, nextTick as __nextTick } from "vue";
import { useRoute as __useRoute, useRouter as __useRouter, onBeforeRouteLeave as __onBeforeRouteLeave } from "vue-router";
import { useI18nLocale as __useI18nLocale } from "@/composables/useI18nLocale";
import { createPiniaCompat as __createPiniaCompat } from "@/composables/usePiniaCompat";
import { message as __message, confirm as __confirm, notification as __notification } from "@/utils/feedback";
import { eventBus as __eventBus } from "@/utils/event-bus";
import { createLegacyForm as __createLegacyForm } from "@/composables/useForm";
import { createIterator } from "@/utils/common/collection";
import { mergeRecords } from "@/utils/common/collection";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
import ProjectHeader from "./ProjectHeader.vue";
import * as pageFooter from "@/utils/modules/PageFooter";
import i18nModule from "@/locales";
import type { DynamicValue } from "@/types/dynamic";
import { getLocale as __getLocale } from "@/locales";
defineOptions({ name: "ProjectLayout" });
const __emitDecl = defineEmits(["toggleCollapse", "menuSelect"]);
function __getPath(obj: DynamicValue, pathValue: string): DynamicValue {const parts = pathValue.split(".");let cur = obj;for (const part of parts) {if (cur == null) return undefined;cur = cur[part];}return cur;}
const __route = __useRoute();
const __router = __useRouter();
const { t: __t, te: __te, locale: __locale } = __useI18nLocale();
const __vuex = __createPiniaCompat();
const minHeight = __ref(undefined);
const collapsed = __ref(undefined);
const showSetting = __ref(undefined);
const drawerOpen = __ref(undefined);
const isMobile = __computed(() => __vuex.state["setting"]["isMobile"]);
const theme = __computed(() => __vuex.state["setting"]["theme"]);
const layout = __computed(() => __vuex.state["setting"]["layout"]);
const footerLinks = __computed(() => __vuex.state["setting"]["footerLinks"]);
const copyright = __computed(() => __vuex.state["setting"]["copyright"]);
const fixedHeader = __computed(() => __vuex.state["setting"]["fixedHeader"]);
const fixedSideBar = __computed(() => __vuex.state["setting"]["fixedSideBar"]);
const fixedTabs = __computed(() => __vuex.state["setting"]["fixedTabs"]);
const hideSetting = __computed(() => __vuex.state["setting"]["hideSetting"]);
const multiPage = __computed(() => __vuex.state["setting"]["multiPage"]);
const systemVersion = __computed(() => __vuex.state["setting"]["systemVersion"]);
const firstMenu = __computed(() => __vuex.getters["setting/firstMenu"]);
const subMenu = __computed(() => __vuex.getters["setting/subMenu"]);
const menuData = __computed(() => __vuex.getters["setting/menuData"]);
const sideMenuWidth = __computed(function () {
  return sfcVm.collapsed ? "80px" : "256px";
});
const headerStyle = __computed(function () {
  var selectedValueSecondary = sfcVm.fixedHeader && "head" !== sfcVm.layout && !sfcVm.isMobile ? "calc(100% - ".concat(sfcVm.sideMenuWidth, ")") : "100%",
    selectedValueTertiary = sfcVm.fixedHeader ? "fixed" : "static";
  return "width: ".concat(selectedValueSecondary, "; position: ").concat(selectedValueTertiary, ";");
});
const headMenuData = __computed(function () {
  var layoutValueSecondary = sfcVm.layout,
    menuDataValue = sfcVm.menuData,
    firstMenuValue = sfcVm.firstMenu;
  return "mix" === layoutValueSecondary ? firstMenuValue : menuDataValue;
});
const sideMenuData = __computed(function () {
  var layoutValueTertiary = sfcVm.layout,
    menuDataValueSecondary = sfcVm.menuData,
    subMenuValue = sfcVm.subMenu;
  return "mix" === layoutValueTertiary ? subMenuValue : menuDataValueSecondary;
});
function correctPageMinHeight(...args: DynamicValue[]) {return __vuex.dispatch("setting/correctPageMinHeight", ...args);}
function setActivatedFirst(...args: DynamicValue[]) {return __vuex.dispatch("setting/setActivatedFirst", ...args);}
function toggleCollapse() {
  sfcVm.collapsed = !sfcVm.collapsed;
}
function onMenuSelect() {
  sfcVm.toggleCollapse();
}
function setActivated(matchedValue) {
  var componentInstanceQuinary = sfcVm;
  if ("mix" === sfcVm.layout) {
    var matchedValueSecondary = matchedValue.matched;
    matchedValueSecondary = matchedValueSecondary.slice(0, matchedValueSecondary.length - 1);
    var currentValueTertiary: DynamicValue,
      firstMenuValueSecondary = sfcVm.firstMenu,
      computedValue = createIterator(firstMenuValueSecondary);
    try {
      var handleAction = function () {
        var fieldValue = currentValueTertiary.value;
        if (-1 !== matchedValueSecondary.findIndex(function (entryItemTertiary?: DynamicValue) {
          return entryItemTertiary.path === fieldValue.fullPath;
        })) return componentInstanceQuinary.setActivatedFirst(fieldValue.fullPath), 1;
      };
      for (computedValue.s(); !(currentValueTertiary = computedValue.n()).done && !handleAction(););
    } catch (currentValueQuaternary: DynamicValue) {
      computedValue.e(currentValueQuaternary);
    } finally {
      computedValue.f();
    }
  }
}
const __state: Record<string, DynamicValue> = {
  get minHeight() {return minHeight.value;},
  set minHeight(v: DynamicValue) {minHeight.value = v;},
  get collapsed() {return collapsed.value;},
  set collapsed(v: DynamicValue) {collapsed.value = v;},
  get showSetting() {return showSetting.value;},
  set showSetting(v: DynamicValue) {showSetting.value = v;},
  get drawerOpen() {return drawerOpen.value;},
  set drawerOpen(v: DynamicValue) {drawerOpen.value = v;},
  get isMobile() {return isMobile.value;},
  get theme() {return theme.value;},
  get layout() {return layout.value;},
  get footerLinks() {return footerLinks.value;},
  get copyright() {return copyright.value;},
  get fixedHeader() {return fixedHeader.value;},
  get fixedSideBar() {return fixedSideBar.value;},
  get fixedTabs() {return fixedTabs.value;},
  get hideSetting() {return hideSetting.value;},
  get multiPage() {return multiPage.value;},
  get systemVersion() {return systemVersion.value;},
  get firstMenu() {return firstMenu.value;},
  get subMenu() {return subMenu.value;},
  get menuData() {return menuData.value;},
  get sideMenuWidth() {return sideMenuWidth.value;},
  get headerStyle() {return headerStyle.value;},
  get headMenuData() {return headMenuData.value;},
  get sideMenuData() {return sideMenuData.value;},
  correctPageMinHeight: correctPageMinHeight,
  setActivatedFirst: setActivatedFirst,
  toggleCollapse: toggleCollapse,
  onMenuSelect: onMenuSelect,
  setActivated: setActivated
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
minHeight.value = window.innerHeight - 64 - 122;
collapsed.value = false;
showSetting.value = false;
drawerOpen.value = false;
__watch(() => __getPath(sfcVm, "$route"), function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.setActivated(optionValue);
});
__watch(() => sfcVm["layout"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  sfcVm.setActivated(sfcVm.$route);
});
__watch(() => sfcVm["isMobile"], function (newValue: DynamicValue, oldValue: DynamicValue) {
  inputValue || (sfcVm.drawerOpen = false);
});
__onBeforeUnmount(function () {
  sfcVm.correctPageMinHeight(24 - sfcVm.minHeight);
});
__provide("adminLayout", sfcVm);
(() => {
  sfcVm.correctPageMinHeight(sfcVm.minHeight - 24);
  sfcVm.setActivated(sfcVm.$route);
})();
defineExpose(sfcVm);</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.logo{height:50px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;padding:0 20px;border-radius:8px;position:relative;overflow:hidden;-webkit-transition:all .4s cubic-bezier(.25,.8,.25,1);transition:all .4s cubic-bezier(.25,.8,.25,1)}.logo img{height:36px;width:auto;-o-object-fit:contain;object-fit:contain;border-radius:4px;-webkit-transition:all .4s ease;transition:all .4s ease}.logo:hover img{-webkit-transform:scale(1.12);transform:scale(1.12)}.logo h1{margin:0 0 0 12px;font-size:16px;color:#0d0d0d!important;font-weight:700;font-family:黑体,Microsoft YaHei,sans-serif;white-space:nowrap;-webkit-transition:all .3s ease;transition:all .3s ease;line-height:1}.logo:hover h1{-webkit-transform:scale(1.05);transform:scale(1.05)}.fancy-notification{border:none!important;padding:0!important;margin:0!important;overflow:visible!important;position:relative}.fancy-notification.ant-notification-notice{border:none!important;-webkit-box-shadow:none!important;box-shadow:none!important}.fancy-notification .ant-notification-notice-content{position:relative;background:#0f1736!important;border-radius:8px!important;padding:20px!important;padding-right:45px!important;border:1px solid rgba(0,240,255,.3)!important;-webkit-box-shadow:0 0 5px rgba(0,240,255,.5),0 0 10px rgba(0,240,255,.3),inset 0 0 10px rgba(0,240,255,.2)!important;box-shadow:0 0 5px rgba(0,240,255,.5),0 0 10px rgba(0,240,255,.3),inset 0 0 10px rgba(0,240,255,.2)!important;background-image:linear-gradient(rgba(15,23,54,.8) 1px,transparent 0),linear-gradient(90deg,rgba(15,23,54,.8) 1px,transparent 0)!important;background-size:20px 20px!important;-webkit-transition:all .3s ease;transition:all .3s ease}.fancy-notification .ant-notification-notice-content:before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;border-radius:8px;border:1px solid rgba(0,240,255,0);-webkit-box-shadow:0 0 20px rgba(0,240,255,0);box-shadow:0 0 20px rgba(0,240,255,0);-webkit-transition:all .5s ease;transition:all .5s ease}.fancy-notification:hover .ant-notification-notice-content:before{border-color:rgba(0,240,255,.8);-webkit-box-shadow:0 0 30px rgba(0,240,255,.6);box-shadow:0 0 30px rgba(0,240,255,.6);-webkit-animation:pulse 2s infinite;animation:pulse 2s infinite}.fancy-notification .ant-notification-notice-message{color:#00f0ff!important;font-size:18px!important;font-weight:600!important;margin-bottom:12px!important;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;text-shadow:0 0 20px rgba(0,240,255,.7);position:relative;-webkit-animation:glitch 3s infinite;animation:glitch 3s infinite}.fancy-notification .ant-notification-notice-message:before{content:attr(data-text);position:absolute;left:-1px;color:#ff00e4;opacity:.3}.fancy-notification .ant-notification-notice-description{color:#84f2ff!important;font-size:16px!important;line-height:1.6!important;font-family:Consolas,Monaco,monospace!important;text-shadow:0 0 2px rgba(132,242,255,.5)}.fancy-notification .ant-notification-notice-close{position:absolute!important;top:18px!important;right:18px!important;z-index:10!important;width:26px!important;height:26px!important;color:#ff4d4f!important;background:rgba(255,77,79,.1)!important;border-radius:50%!important;display:-webkit-box!important;display:-ms-flexbox!important;display:flex!important;-webkit-box-align:center!important;-ms-flex-align:center!important;align-items:center!important;-webkit-box-pack:center!important;-ms-flex-pack:center!important;justify-content:center!important;-webkit-transition:all .3s;transition:all .3s;border:1px solid rgba(255,77,79,.3)!important}.fancy-notification .ant-notification-notice-close:hover{color:#fff!important;background:#ff4d4f!important;-webkit-transform:scale(1.1) rotate(90deg);transform:scale(1.1) rotate(90deg);-webkit-box-shadow:0 0 15px rgba(255,77,79,.8)!important;box-shadow:0 0 15px rgba(255,77,79,.8)!important}.fancy-notification{-webkit-animation:techIn .6s cubic-bezier(.16,1,.3,1) forwards;animation:techIn .6s cubic-bezier(.16,1,.3,1) forwards;opacity:0;-webkit-transform:translateX(100%) scale(.8);transform:translateX(100%) scale(.8)}.fancy-notification.ant-notification-notice-close-ping{-webkit-animation:techOut .5s ease forwards!important;animation:techOut .5s ease forwards!important}@-webkit-keyframes techIn{0%{opacity:0;-webkit-transform:translateX(100%) scale(.8);transform:translateX(100%) scale(.8);-webkit-box-shadow:0 0 0 rgba(0,240,255,0);box-shadow:0 0 0 rgba(0,240,255,0)}70%{opacity:1;-webkit-transform:translateX(-10px) scale(1.05);transform:translateX(-10px) scale(1.05);-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}to{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1);-webkit-box-shadow:0 0 10px rgba(0,240,255,.4);box-shadow:0 0 10px rgba(0,240,255,.4)}}@keyframes techIn{0%{opacity:0;-webkit-transform:translateX(100%) scale(.8);transform:translateX(100%) scale(.8);-webkit-box-shadow:0 0 0 rgba(0,240,255,0);box-shadow:0 0 0 rgba(0,240,255,0)}70%{opacity:1;-webkit-transform:translateX(-10px) scale(1.05);transform:translateX(-10px) scale(1.05);-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}to{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1);-webkit-box-shadow:0 0 10px rgba(0,240,255,.4);box-shadow:0 0 10px rgba(0,240,255,.4)}}@-webkit-keyframes techOut{0%{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1)}to{opacity:0;-webkit-transform:translateX(50px) scale(.5);transform:translateX(50px) scale(.5)}}@keyframes techOut{0%{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1)}to{opacity:0;-webkit-transform:translateX(50px) scale(.5);transform:translateX(50px) scale(.5)}}@-webkit-keyframes pulse{0%,to{-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}50%{-webkit-box-shadow:0 0 40px rgba(0,240,255,.8);box-shadow:0 0 40px rgba(0,240,255,.8)}}@keyframes pulse{0%,to{-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}50%{-webkit-box-shadow:0 0 40px rgba(0,240,255,.8);box-shadow:0 0 40px rgba(0,240,255,.8)}}@-webkit-keyframes glitch{0%,95%,to{-webkit-transform:translate(0);transform:translate(0)}96%{-webkit-transform:translate(-1px,1px);transform:translate(-1px,1px)}97%{-webkit-transform:translate(1px,-1px);transform:translate(1px,-1px)}98%{-webkit-transform:translate(-1px,-1px);transform:translate(-1px,-1px)}99%{-webkit-transform:translate(1px,1px);transform:translate(1px,1px)}}@keyframes glitch{0%,95%,to{-webkit-transform:translate(0);transform:translate(0)}96%{-webkit-transform:translate(-1px,1px);transform:translate(-1px,1px)}97%{-webkit-transform:translate(1px,-1px);transform:translate(1px,-1px)}98%{-webkit-transform:translate(-1px,-1px);transform:translate(-1px,-1px)}99%{-webkit-transform:translate(1px,1px);transform:translate(1px,1px)}}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-302fd1a3 .4s linear infinite;animation:nprogress-spinner-302fd1a3 .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-302fd1a3{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-302fd1a3{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.admin-header{padding:0;z-index:2;height:50px;line-height:50px;-webkit-box-shadow:0 2px 8px rgba(0,0,0,.15);box-shadow:0 2px 8px rgba(0,0,0,.15);position:relative;background:#fff}.admin-header .head-menu{height:64px;line-height:64px;vertical-align:middle;-webkit-box-shadow:none;box-shadow:none}.admin-header.dark{background:#032121;color:white}.admin-header.night .head-menu{background:#fff}.admin-header .admin-header-wide{padding-left:5px}.admin-header .admin-header-wide.head.fixed{max-width:1400px;margin:auto;padding-left:0}.admin-header .admin-header-wide.side{padding-right:12px}.admin-header .admin-header-wide h1{font-size:18px;font-weight:900;color:#000;font-family:微软雅黑;cursor:pointer}.admin-header .admin-header-wide .logo{height:45px;line-height:45px;vertical-align:top;display:inline-block;padding:0 1px 0 2px;cursor:pointer;font-size:20px;color:inherit}.admin-header .admin-header-wide .logo.pc{padding:0 12px 0 0}.admin-header .admin-header-wide .logo img{vertical-align:middle}.admin-header .admin-header-wide .logo h1{color:inherit;display:inline-block;font-size:16px}.admin-header .admin-header-wide .trigger{font-size:20px;line-height:50px;padding:0 24px;cursor:pointer;-webkit-transition:color .3s;transition:color .3s}.admin-header .admin-header-wide .trigger:hover{color:#13c2c2}.admin-header .admin-header-wide .admin-header-menu{display:inline-block}.admin-header .admin-header-wide .admin-header-right{float:right;display:-webkit-box;display:-ms-flexbox;display:flex;color:inherit}.admin-header .admin-header-wide .admin-header-right .header-item{color:inherit;padding:0 12px;cursor:pointer;-ms-flex-item-align:center;align-self:center}.admin-header .admin-header-wide .admin-header-right .header-item a{color:inherit}.admin-header .admin-header-wide .admin-header-right .header-item a i{font-size:16px}.admin-header .admin-header-wide .admin-header-right.light .header-item:hover{background-color:rgba(0,0,0,.025)}.admin-header .admin-header-wide .admin-header-right.dark .header-item:hover{background-color:#08979c}.admin-header .admin-header-wide .admin-header-right.night .header-item:hover{background-color:rgba(255,255,255,.025)}.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-17a11d2e .4s linear infinite;animation:nprogress-spinner-17a11d2e .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner-17a11d2e{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-17a11d2e{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.admin-layout .side-menu.fixed-side{position:fixed;height:100vh;left:0;top:0}.admin-layout .virtual-side{-webkit-transition:all .2s;transition:all .2s}.admin-layout .virtual-header{-webkit-transition:all .2s;transition:all .2s;opacity:0}.admin-layout .virtual-header.fixed-tabs.multi-page:not(.fixed-header){height:0}.admin-layout .admin-layout-main .admin-header{top:0;right:0;overflow:hidden;-webkit-transition:all .2s;transition:all .2s}.admin-layout .admin-layout-main .admin-header.fixed-tabs.multi-page:not(.fixed-header){height:0}.admin-layout .admin-layout-content{padding:10px 5px 0}.admin-layout .setting{background-color:#13c2c2;color:#fff;border-radius:5px 0 0 5px;line-height:40px;font-size:22px;width:40px;height:40px;-webkit-box-shadow:-2px 0 8px rgba(0,0,0,.15);box-shadow:-2px 0 8px rgba(0,0,0,.15)}
</style>
