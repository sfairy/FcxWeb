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

<script>import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as headerAvatar from "@/utils/modules/headerAvatar.js";
import * as iMenu from "@/utils/modules/iMenu.js";
import * as vuexHelpers from "vuex";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as i18nMessageUtils from "@/utils/modules/i18nMessageUtils.js";
import * as alarmCardAggregator from "@/utils/modules/alarmCardAggregator.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as pageFooter from "@/utils/modules/pageFooter.js";
import i18nModule from "@/locales";
var componentOptions = {
    name: "ProjectHeader",
    components: {
      IMenu: iMenu.IMenu,
      HeaderAvatar: headerAvatar.HeaderAvatar
    },
    props: ["collapsed", "menuData"],
    i18n: i18nModule,
    data: function () {
      return {
        searchActive: false
      };
    },
    created: function () {
      var componentInstance = this,
        $createElementValue = this.$createElement,
        componentInstance2 = this;
      this._alarmCardAggregator = new alarmCardAggregator.AlarmCardAggregator(this.$notification);
      this.$EventBus.$off("RealAlarm");
      this.$EventBus.$on("RealAlarm", function (itemValue) {
        var localValue = itemValue,
          textValue = "",
          textValue2 = "",
          textValue3 = "",
          textValue4 = "",
          formatDateTimeValue2 = componentInstance2.formatDateTime(localValue.HappenTime);
        if ("1" == localValue.Value) {
          textValue = componentInstance2.$t("monitor.Notification.MessageAlarmTitle");
          var formatLocalizedMessageValue = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmMessage, componentInstance2.$i18n.locale);
          textValue2 = formatLocalizedMessageValue === localValue.AlarmMessage ? componentInstance.$t(localValue.AlarmMessage) : formatLocalizedMessageValue;
          textValue4 = componentInstance2.$t("alarm.Speech.tips");
        } else {
          textValue = componentInstance2.$t("monitor.Notification.MessageClearAlarmTitle");
          var formatLocalizedMessageValue2 = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmClearMessage, componentInstance2.$i18n.locale);
          textValue2 = formatLocalizedMessageValue2 === localValue.AlarmClearMessage ? componentInstance.$t(localValue.AlarmClearMessage) : formatLocalizedMessageValue2;
        }
        "videoConnectStatusAlarm" == localValue.DataUuid && (localValue.AlarmLevel = 3, localValue.DataName = componentInstance2.$t("monitor.Notification.public.videoDataName"), textValue2 = "1" == localValue.Value ? componentInstance2.$t("monitor.Notification.public.videoOffline") : componentInstance2.$t("monitor.Notification.public.videoOnline"));
        var translateLocalizedMessageValue = i18nMessageUtils.translateLocalizedMessage(componentInstance2.$t(localValue.DataName), componentInstance2.$i18n.locale);
        localValue.AlarmLevel == 0 ? textValue3 = componentInstance2.$t("dataModel.alarm.Tips") : localValue.AlarmLevel == 1 ? textValue3 = componentInstance2.$t("dataModel.alarm.Minor") : localValue.AlarmLevel == 2 ? textValue3 = componentInstance2.$t("dataModel.alarm.Importance") : localValue.AlarmLevel == 3 ? textValue3 = componentInstance2.$t("dataModel.alarm.Urgency") : localValue.AlarmLevel == 4 && (textValue3 = componentInstance2.$t("dataModel.alarm.Deadly"));
        textValue4 += componentInstance2.$t("monitor.Notification.DeviceTitle");
        textValue4 += componentInstance2.$t(localValue.DeviceName);
        textValue4 += componentInstance2.$t("monitor.Notification.DataTitle");
        textValue4 += translateLocalizedMessageValue;
        textValue4 += componentInstance2.$t("dataModel.AlarmLevel");
        textValue4 += textValue3;
        textValue4 += componentInstance2.$t("monitor.Notification.HappenTime");
        textValue4 += formatDateTimeValue2;
        textValue4 += componentInstance2.$t("monitor.Notification.Message");
        textValue4 += textValue2;
        var cachedValue = localStorage.getItem("AlarmWindow");
        if ("null" == cachedValue || null == cachedValue || "" == cachedValue ? ((cachedValue = {}).enable = true, cachedValue.isClose = true) : cachedValue = JSON.parse(cachedValue), cachedValue.enable) {
          var flagValue = false;
          void 0 !== cachedValue.Level ? (flagValue = cachedValue.Level.find(function (item) {
            return item == localValue.AlarmLevel;
          }), cachedValue.Level.length == 0 && (flagValue = true)) : flagValue = true;
          flagValue && (componentInstance2._alarmCardAggregator.push({
            groupKey: [textValue, translateLocalizedMessageValue, textValue3, textValue2].join("|"),
            messageTitle: textValue,
            record: {
              deviceName: componentInstance2.$t(localValue.DeviceName),
              happenTime: formatDateTimeValue2
            },
            resetMs: cachedValue.isClose ? 5000 : 0,
            labels: {
              mergedPrefix: componentInstance2.$t("monitor.Notification.AggregateMerged"),
              mergedSuffix: componentInstance2.$t("monitor.Notification.AggregateMergedSuffix"),
              viewAll: componentInstance2.$t("monitor.Notification.AggregateViewAll")
            },
            onOpenDetail: function () {
              componentInstance2.$router.push({
                name: "实时告警"
              }).catch(function () {});
            },
            notice: {
              message: $createElementValue("span", [textValue]),
              description: $createElementValue("div", [$createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstance2.$t("monitor.Notification.DeviceTitle"), ":"]), $createElementValue("span", [componentInstance2.$t(localValue.DeviceName)]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstance2.$t("monitor.Notification.DataTitle"), ":"]), $createElementValue("span", [translateLocalizedMessageValue]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstance2.$t("dataModel.AlarmLevel"), ":"]), $createElementValue("span", [textValue3]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstance2.$t("monitor.Notification.HappenTime"), ":"]), $createElementValue("span", [formatDateTimeValue2]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstance2.$t("monitor.Notification.Message"), ":"]), $createElementValue("span", [textValue2]), $createElementValue("br")]),
              class: "fancy-notification",
              placement: "bottomRight",
              duration: cachedValue.isClose ? 5 : null,
              icon: $createElementValue("a-icon", {
                attrs: {
                  type: "alert",
                  theme: "filled"
                },
                style: {
                  position: "absolute",
                  "margin-left": "4px",
                  "font-size": "24px",
                  "line-height": "24px",
                  color: "red"
                }
              }),
              style: {
                padding: "10px 5px"
              }
            }
          }), componentInstance2.alarmSoundSpeech().start({
            container: "#sppekContent",
            Lang: componentInstance2.$i18n.locale,
            rate: 1
          }, textValue4));
        }
      });
      this.$EventBus.$off("PlayVoice");
      this.$EventBus.$on("PlayVoice", function (currentValue) {
        var localValue2 = currentValue;
        componentInstance2.alarmSoundSpeech().start({
          container: "#sppekContent",
          Lang: componentInstance2.$i18n.locale,
          rate: 1
        }, localValue2.VoiceString);
      });
    },
    computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "theme", "isMobile", "layout", "systemName", "lang", "pageWidth"])), {}, {
      headerTheme: function () {
        return "side" != this.layout || "dark" != this.theme.mode || this.isMobile ? this.theme.mode : "light";
      },
      systemLogo: function () {
        return this.$store.state.setting.SystemLogo;
      },
      langAlias: function () {
        var componentInstance3 = this;
        return this.langList.find(function (item2) {
          return item2.key == componentInstance3.lang;
        }).alias;
      },
      menuWidth: function () {
        var layoutValue = this.layout,
          selectedValue = this.searchActive ? "600px" : "400px";
        return "calc(".concat("head" === layoutValue ? "100% - 188px" : "100%", " - ").concat(selectedValue, ")");
      }
    }),
    methods: extendsHelper({
      formatDateTime: function (entryValue) {
        return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
      },
      toggleCollapse: function () {
        this.$emit("toggleCollapse");
      },
      onSelect: function (dataValue) {
        this.$emit("menuSelect", dataValue);
      }
    }, vuexHelpers.mapActions("setting", ["setLang"])),
    beforeDestroy: function () {
      speechSynthesis.cancel();
      this._alarmCardAggregator && this._alarmCardAggregator.destroy();
      this.$notification.destroy();
    }
  },
  componentOptions2 = componentNormalizer.normalizeComponent(componentOptions, function () {
    var componentInstance4 = this,
      cValue = componentInstance4._self._c;
    return cValue("a-layout-header", {
      class: [componentInstance4.headerTheme, "admin-header"]
    }, [cValue("div", {
      class: ["admin-header-wide", componentInstance4.layout, componentInstance4.pageWidth],
      staticStyle: {
        position: "relative"
      }
    }, [cValue("router-link", {
      class: ["logo", componentInstance4.isMobile ? null : "pc", componentInstance4.headerTheme],
      attrs: {
        to: "/Project"
      }
    }, [cValue("img", {
      attrs: {
        width: "32",
        src: componentInstance4.systemLogo
      }
    }), cValue("h1", [componentInstance4._v(componentInstance4._s(componentInstance4.systemName))])]), componentInstance4.isMobile ? cValue("a-divider", {
      attrs: {
        type: "vertical"
      }
    }) : componentInstance4._e(), "side" === componentInstance4.layout || componentInstance4.isMobile ? componentInstance4._e() : cValue("div", {
      staticClass: "admin-header-menu",
      style: "width: ".concat(componentInstance4.menuWidth, ";")
    }, [cValue("i-menu", {
      staticClass: "head-menu",
      attrs: {
        theme: componentInstance4.headerTheme,
        mode: "horizontal",
        options: componentInstance4.menuData
      },
      on: {
        select: componentInstance4.onSelect
      }
    })], 1), cValue("div", {
      class: ["admin-header-right", componentInstance4.headerTheme]
    }, [cValue("header-avatar", {
      staticClass: "header-item"
    }), cValue("a-dropdown", {
      staticClass: "lang header-item"
    }, [cValue("div", [cValue("a-icon", {
      attrs: {
        type: "global"
      }
    }), componentInstance4._v(" " + componentInstance4._s(componentInstance4.langAlias) + " ")], 1), cValue("a-menu", {
      attrs: {
        slot: "overlay",
        "selected-keys": [componentInstance4.lang]
      },
      on: {
        click: function (recordData) {
          return componentInstance4.setLang(recordData.key);
        }
      },
      slot: "overlay"
    }, componentInstance4._l(componentInstance4.langList, function (recordItem) {
      return cValue("a-menu-item", {
        key: recordItem.key
      }, [componentInstance4._v(" " + componentInstance4._s(recordItem.name))]);
    }), 1)], 1)], 1)], 1)]);
  }, [], false, null, "302fd1a3", null).exports;
export default {
  name: "ProjectLayout",
  components: {
    PageFooter: pageFooter.PageFooter,
    ProjectHeader: componentOptions2
  },
  data: function () {
    return {
      minHeight: window.innerHeight - 64 - 122,
      collapsed: false,
      showSetting: false,
      drawerOpen: false
    };
  },
  provide: function () {
    return {
      adminLayout: this
    };
  },
  watch: {
    $route: function (optionValue) {
      this.setActivated(optionValue);
    },
    layout: function () {
      this.setActivated(this.$route);
    },
    isMobile: function (inputValue) {
      inputValue || (this.drawerOpen = false);
    }
  },
  computed: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "theme", "layout", "footerLinks", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "hideSetting", "multiPage", "systemVersion"])), vuexHelpers.mapGetters("setting", ["firstMenu", "subMenu", "menuData"])), {}, {
    sideMenuWidth: function () {
      return this.collapsed ? "80px" : "256px";
    },
    headerStyle: function () {
      var selectedValue2 = this.fixedHeader && "head" !== this.layout && !this.isMobile ? "calc(100% - ".concat(this.sideMenuWidth, ")") : "100%",
        selectedValue3 = this.fixedHeader ? "fixed" : "static";
      return "width: ".concat(selectedValue2, "; position: ").concat(selectedValue3, ";");
    },
    headMenuData: function () {
      var layoutValue2 = this.layout,
        menuDataValue = this.menuData,
        firstMenuValue = this.firstMenu;
      return "mix" === layoutValue2 ? firstMenuValue : menuDataValue;
    },
    sideMenuData: function () {
      var layoutValue3 = this.layout,
        menuDataValue2 = this.menuData,
        subMenuValue = this.subMenu;
      return "mix" === layoutValue3 ? subMenuValue : menuDataValue2;
    }
  }),
  methods: extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["correctPageMinHeight", "setActivatedFirst"])), {}, {
    toggleCollapse: function () {
      this.collapsed = !this.collapsed;
    },
    onMenuSelect: function () {
      this.toggleCollapse();
    },
    setActivated: function (matchedValue) {
      var componentInstance5 = this;
      if ("mix" === this.layout) {
        var matchedValue2 = matchedValue.matched;
        matchedValue2 = matchedValue2.slice(0, matchedValue2.length - 1);
        var localValue3,
          firstMenuValue2 = this.firstMenu,
          computedValue = createForOfIteratorHelper(firstMenuValue2);
        try {
          var handleAction = function () {
            var fieldValue = localValue3.value;
            if (-1 !== matchedValue2.findIndex(function (item3) {
              return item3.path === fieldValue.fullPath;
            })) return componentInstance5.setActivatedFirst(fieldValue.fullPath), 1;
          };
          for (computedValue.s(); !(localValue3 = computedValue.n()).done && !handleAction(););
        } catch (localValue4) {
          computedValue.e(localValue4);
        } finally {
          computedValue.f();
        }
      }
    }
  }),
  created: function () {
    this.correctPageMinHeight(this.minHeight - 24);
    this.setActivated(this.$route);
  },
  beforeDestroy: function () {
    this.correctPageMinHeight(24 - this.minHeight);
  }
};</script>
<style>
/* 反编译自原项目编译样式 chunk-034569a9.css */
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
}
.disabled,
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
  -webkit-animation: nprogress-spinner 0.4s linear infinite;
  animation: nprogress-spinner 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.logo {
  height: 50px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  padding: 0 20px;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
  -webkit-transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.logo img {
  height: 36px;
  width: auto;
  -o-object-fit: contain;
  object-fit: contain;
  border-radius: 4px;
  -webkit-transition: all 0.4s ease;
  transition: all 0.4s ease;
}
.logo:hover img {
  -webkit-transform: scale(1.12);
  transform: scale(1.12);
}
.logo h1 {
  margin: 0 0 0 12px;
  font-size: 16px;
  color: #0d0d0d !important;
  font-weight: 700;
  font-family: 黑体, Microsoft YaHei, sans-serif;
  white-space: nowrap;
  -webkit-transition: all 0.3s ease;
  transition: all 0.3s ease;
  line-height: 1;
}
.logo:hover h1 {
  -webkit-transform: scale(1.05);
  transform: scale(1.05);
}
.fancy-notification {
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  overflow: visible !important;
  position: relative;
}
.fancy-notification.ant-notification-notice {
  border: none !important;
  -webkit-box-shadow: none !important;
  box-shadow: none !important;
}
.fancy-notification .ant-notification-notice-content {
  position: relative;
  background: #0f1736 !important;
  border-radius: 8px !important;
  padding: 20px !important;
  padding-right: 45px !important;
  border: 1px solid rgba(0, 240, 255, 0.3) !important;
  -webkit-box-shadow: 0 0 5px rgba(0, 240, 255, 0.5), 0 0 10px rgba(0, 240, 255, 0.3),
    inset 0 0 10px rgba(0, 240, 255, 0.2) !important;
  box-shadow: 0 0 5px rgba(0, 240, 255, 0.5), 0 0 10px rgba(0, 240, 255, 0.3), inset 0 0 10px rgba(0, 240, 255, 0.2) !important;
  background-image: linear-gradient(rgba(15, 23, 54, 0.8) 1px, transparent 0),
    linear-gradient(90deg, rgba(15, 23, 54, 0.8) 1px, transparent 0) !important;
  background-size: 20px 20px !important;
  -webkit-transition: all 0.3s ease;
  transition: all 0.3s ease;
}
.fancy-notification .ant-notification-notice-content:before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 8px;
  border: 1px solid rgba(0, 240, 255, 0);
  -webkit-box-shadow: 0 0 20px rgba(0, 240, 255, 0);
  box-shadow: 0 0 20px rgba(0, 240, 255, 0);
  -webkit-transition: all 0.5s ease;
  transition: all 0.5s ease;
}
.fancy-notification:hover .ant-notification-notice-content:before {
  border-color: rgba(0, 240, 255, 0.8);
  -webkit-box-shadow: 0 0 30px rgba(0, 240, 255, 0.6);
  box-shadow: 0 0 30px rgba(0, 240, 255, 0.6);
  -webkit-animation: pulse 2s infinite;
  animation: pulse 2s infinite;
}
.fancy-notification .ant-notification-notice-message {
  color: #00f0ff !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  margin-bottom: 12px !important;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  gap: 10px;
  text-shadow: 0 0 20px rgba(0, 240, 255, 0.7);
  position: relative;
  -webkit-animation: glitch 3s infinite;
  animation: glitch 3s infinite;
}
.fancy-notification .ant-notification-notice-message:before {
  content: attr(data-text);
  position: absolute;
  left: -1px;
  color: #ff00e4;
  opacity: 0.3;
}
.fancy-notification .ant-notification-notice-description {
  color: #84f2ff !important;
  font-size: 16px !important;
  line-height: 1.6 !important;
  font-family: Consolas, Monaco, monospace !important;
  text-shadow: 0 0 2px rgba(132, 242, 255, 0.5);
}
.fancy-notification .ant-notification-notice-close {
  position: absolute !important;
  top: 18px !important;
  right: 18px !important;
  z-index: 10 !important;
  width: 26px !important;
  height: 26px !important;
  color: #ff4d4f !important;
  background: rgba(255, 77, 79, 0.1) !important;
  border-radius: 50% !important;
  display: -webkit-box !important;
  display: -ms-flexbox !important;
  display: flex !important;
  -webkit-box-align: center !important;
  -ms-flex-align: center !important;
  align-items: center !important;
  -webkit-box-pack: center !important;
  -ms-flex-pack: center !important;
  justify-content: center !important;
  -webkit-transition: all 0.3s;
  transition: all 0.3s;
  border: 1px solid rgba(255, 77, 79, 0.3) !important;
}
.fancy-notification .ant-notification-notice-close:hover {
  color: #fff !important;
  background: #ff4d4f !important;
  -webkit-transform: scale(1.1) rotate(90deg);
  transform: scale(1.1) rotate(90deg);
  -webkit-box-shadow: 0 0 15px rgba(255, 77, 79, 0.8) !important;
  box-shadow: 0 0 15px rgba(255, 77, 79, 0.8) !important;
}
.fancy-notification {
  -webkit-animation: techIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation: techIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
  -webkit-transform: translateX(100%) scale(0.8);
  transform: translateX(100%) scale(0.8);
}
.fancy-notification.ant-notification-notice-close-ping {
  -webkit-animation: techOut 0.5s ease forwards !important;
  animation: techOut 0.5s ease forwards !important;
}
@-webkit-keyframes techIn {
  0% {
    opacity: 0;
    -webkit-transform: translateX(100%) scale(0.8);
    transform: translateX(100%) scale(0.8);
    -webkit-box-shadow: 0 0 0 rgba(0, 240, 255, 0);
    box-shadow: 0 0 0 rgba(0, 240, 255, 0);
  }
  70% {
    opacity: 1;
    -webkit-transform: translateX(-10px) scale(1.05);
    transform: translateX(-10px) scale(1.05);
    -webkit-box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
  }
  to {
    opacity: 1;
    -webkit-transform: translateX(0) scale(1);
    transform: translateX(0) scale(1);
    -webkit-box-shadow: 0 0 10px rgba(0, 240, 255, 0.4);
    box-shadow: 0 0 10px rgba(0, 240, 255, 0.4);
  }
}
@keyframes techIn {
  0% {
    opacity: 0;
    -webkit-transform: translateX(100%) scale(0.8);
    transform: translateX(100%) scale(0.8);
    -webkit-box-shadow: 0 0 0 rgba(0, 240, 255, 0);
    box-shadow: 0 0 0 rgba(0, 240, 255, 0);
  }
  70% {
    opacity: 1;
    -webkit-transform: translateX(-10px) scale(1.05);
    transform: translateX(-10px) scale(1.05);
    -webkit-box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
  }
  to {
    opacity: 1;
    -webkit-transform: translateX(0) scale(1);
    transform: translateX(0) scale(1);
    -webkit-box-shadow: 0 0 10px rgba(0, 240, 255, 0.4);
    box-shadow: 0 0 10px rgba(0, 240, 255, 0.4);
  }
}
@-webkit-keyframes techOut {
  0% {
    opacity: 1;
    -webkit-transform: translateX(0) scale(1);
    transform: translateX(0) scale(1);
  }
  to {
    opacity: 0;
    -webkit-transform: translateX(50px) scale(0.5);
    transform: translateX(50px) scale(0.5);
  }
}
@keyframes techOut {
  0% {
    opacity: 1;
    -webkit-transform: translateX(0) scale(1);
    transform: translateX(0) scale(1);
  }
  to {
    opacity: 0;
    -webkit-transform: translateX(50px) scale(0.5);
    transform: translateX(50px) scale(0.5);
  }
}
@-webkit-keyframes pulse {
  0%,
  to {
    -webkit-box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
  }
  50% {
    -webkit-box-shadow: 0 0 40px rgba(0, 240, 255, 0.8);
    box-shadow: 0 0 40px rgba(0, 240, 255, 0.8);
  }
}
@keyframes pulse {
  0%,
  to {
    -webkit-box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.6);
  }
  50% {
    -webkit-box-shadow: 0 0 40px rgba(0, 240, 255, 0.8);
    box-shadow: 0 0 40px rgba(0, 240, 255, 0.8);
  }
}
@-webkit-keyframes glitch {
  0%,
  95%,
  to {
    -webkit-transform: translate(0);
    transform: translate(0);
  }
  96% {
    -webkit-transform: translate(-1px, 1px);
    transform: translate(-1px, 1px);
  }
  97% {
    -webkit-transform: translate(1px, -1px);
    transform: translate(1px, -1px);
  }
  98% {
    -webkit-transform: translate(-1px, -1px);
    transform: translate(-1px, -1px);
  }
  99% {
    -webkit-transform: translate(1px, 1px);
    transform: translate(1px, 1px);
  }
}
@keyframes glitch {
  0%,
  95%,
  to {
    -webkit-transform: translate(0);
    transform: translate(0);
  }
  96% {
    -webkit-transform: translate(-1px, 1px);
    transform: translate(-1px, 1px);
  }
  97% {
    -webkit-transform: translate(1px, -1px);
    transform: translate(1px, -1px);
  }
  98% {
    -webkit-transform: translate(-1px, -1px);
    transform: translate(-1px, -1px);
  }
  99% {
    -webkit-transform: translate(1px, 1px);
    transform: translate(1px, 1px);
  }
}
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
  -webkit-animation: nprogress-spinner-302fd1a3 0.4s linear infinite;
  animation: nprogress-spinner-302fd1a3 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-302fd1a3 {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-302fd1a3 {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.admin-header {
  padding: 0;
  z-index: 2;
  height: 50px;
  line-height: 50px;
  -webkit-box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  position: relative;
  background: #fff;
}
.admin-header .head-menu {
  height: 64px;
  line-height: 64px;
  vertical-align: middle;
  -webkit-box-shadow: none;
  box-shadow: none;
}
.admin-header.dark {
  background: #032121;
  color: white;
}
.admin-header.night .head-menu {
  background: #fff;
}
.admin-header .admin-header-wide {
  padding-left: 5px;
}
.admin-header .admin-header-wide.head.fixed {
  max-width: 1400px;
  margin: auto;
  padding-left: 0;
}
.admin-header .admin-header-wide.side {
  padding-right: 12px;
}
.admin-header .admin-header-wide h1 {
  font-size: 18px;
  font-weight: 900;
  color: #000;
  font-family: 微软雅黑;
  cursor: pointer;
}
.admin-header .admin-header-wide .logo {
  height: 45px;
  line-height: 45px;
  vertical-align: top;
  display: inline-block;
  padding: 0 1px 0 2px;
  cursor: pointer;
  font-size: 20px;
  color: inherit;
}
.admin-header .admin-header-wide .logo.pc {
  padding: 0 12px 0 0;
}
.admin-header .admin-header-wide .logo img {
  vertical-align: middle;
}
.admin-header .admin-header-wide .logo h1 {
  color: inherit;
  display: inline-block;
  font-size: 16px;
}
.admin-header .admin-header-wide .trigger {
  font-size: 20px;
  line-height: 50px;
  padding: 0 24px;
  cursor: pointer;
  -webkit-transition: color 0.3s;
  transition: color 0.3s;
}
.admin-header .admin-header-wide .trigger:hover {
  color: #13c2c2;
}
.admin-header .admin-header-wide .admin-header-menu {
  display: inline-block;
}
.admin-header .admin-header-wide .admin-header-right {
  float: right;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  color: inherit;
}
.admin-header .admin-header-wide .admin-header-right .header-item {
  color: inherit;
  padding: 0 12px;
  cursor: pointer;
  -ms-flex-item-align: center;
  align-self: center;
}
.admin-header .admin-header-wide .admin-header-right .header-item a {
  color: inherit;
}
.admin-header .admin-header-wide .admin-header-right .header-item a i {
  font-size: 16px;
}
.admin-header .admin-header-wide .admin-header-right.light .header-item:hover {
  background-color: rgba(0, 0, 0, 0.025);
}
.admin-header .admin-header-wide .admin-header-right.dark .header-item:hover {
  background-color: #08979c;
}
.admin-header .admin-header-wide .admin-header-right.night .header-item:hover {
  background-color: rgba(255, 255, 255, 0.025);
}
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
  -webkit-animation: nprogress-spinner-17a11d2e 0.4s linear infinite;
  animation: nprogress-spinner-17a11d2e 0.4s linear infinite;
}
.nprogress-custom-parent {
  overflow: hidden;
  position: relative;
}
.nprogress-custom-parent #nprogress .bar,
.nprogress-custom-parent #nprogress .spinner {
  position: absolute;
}
@-webkit-keyframes nprogress-spinner-17a11d2e {
  0% {
    -webkit-transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
  }
}
@keyframes nprogress-spinner-17a11d2e {
  0% {
    -webkit-transform: rotate(0deg);
    transform: rotate(0deg);
  }
  to {
    -webkit-transform: rotate(1turn);
    transform: rotate(1turn);
  }
}
.admin-layout .side-menu.fixed-side {
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
}
.admin-layout .virtual-side {
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.admin-layout .virtual-header {
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
  opacity: 0;
}
.admin-layout .virtual-header.fixed-tabs.multi-page:not(.fixed-header) {
  height: 0;
}
.admin-layout .admin-layout-main .admin-header {
  top: 0;
  right: 0;
  overflow: hidden;
  -webkit-transition: all 0.2s;
  transition: all 0.2s;
}
.admin-layout .admin-layout-main .admin-header.fixed-tabs.multi-page:not(.fixed-header) {
  height: 0;
}
.admin-layout .admin-layout-content {
  padding: 10px 5px 0;
}
.admin-layout .setting {
  background-color: #13c2c2;
  color: #fff;
  border-radius: 5px 0 0 5px;
  line-height: 40px;
  font-size: 22px;
  width: 40px;
  height: 40px;
  -webkit-box-shadow: -2px 0 8px rgba(0, 0, 0, 0.15);
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.15);
}
</style>
