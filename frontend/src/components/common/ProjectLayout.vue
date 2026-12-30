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
import * as vuexHelpers from "@/constants/modules/vuexHelpers.js";
import * as dateFormat from "@/utils/modules/dateFormat.js";
import * as i18nMessageUtils from "@/utils/modules/i18nMessageUtils.js";
import * as alarmCardAggregator from "@/utils/modules/alarmCardAggregator.js";
import * as componentNormalizer from "@/utils/modules/componentNormalizer.js";
import * as pageFooter from "@/utils/modules/pageFooter.js";
import * as i18nModule from "@/constants/modules/i18n.js";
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
<style src="@/styles/chunks/chunk-034569a9.css"></style>
