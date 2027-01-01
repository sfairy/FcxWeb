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

<script lang="ts">import { defineLooseComponent } from "@/utils/ComponentFactory";

// any-boundary: restored decompiled component script
import createForOfIteratorHelper from "@babel/runtime/helpers/esm/createForOfIteratorHelper";
import extendsHelper from "@babel/runtime/helpers/esm/extends";
import * as headerAvatar from "@/utils/modules/HeaderAvatar";
import * as iMenu from "@/utils/modules/IMenu";
import * as vuexHelpers from "vuex";
import * as dateFormat from "@/utils/modules/DateFormat";
import * as i18nMessageUtils from "@/utils/modules/I18nMessageUtils";
import * as alarmCardAggregator from "@/utils/modules/AlarmCardAggregator";
import * as componentNormalizer from "@/utils/modules/ComponentNormalizer";
import * as pageFooter from "@/utils/modules/PageFooter";
import i18nModule from "@/locales/Index";
var componentOptions: Record<string, any> = {
    name: "ProjectHeader",
    components: {
      IMenu: iMenu.IMenu,
      HeaderAvatar: headerAvatar.HeaderAvatar
    },
    props: ["collapsed", "menuData"],
    i18n: i18nModule,
    data: function(this: any) {
      return {
        searchActive: false
      };
    },
    created: function(this: any) {
      var componentInstance = this,
        $createElementValue = this.$createElement,
        componentInstanceSecondary = this;
      this._alarmCardAggregator = new alarmCardAggregator.AlarmCardAggregator(this.$notification);
      this.$EventBus.$off("RealAlarm");
      this.$EventBus.$on("RealAlarm", function(this: any, itemValue?: any) {
        var localValue = itemValue,
          textValue = "",
          textValueSecondary = "",
          textValueTertiary = "",
          textValueQuaternary = "",
          formatDateTimeValue = componentInstanceSecondary.formatDateTime(localValue.HappenTime);
        if ("1" == localValue.Value) {
          textValue = componentInstanceSecondary.$t("monitor.Notification.MessageAlarmTitle");
          var formatLocalizedMessageValue = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmMessage, componentInstanceSecondary.$i18n.locale);
          textValueSecondary = formatLocalizedMessageValue === localValue.AlarmMessage ? componentInstance.$t(localValue.AlarmMessage) : formatLocalizedMessageValue;
          textValueQuaternary = componentInstanceSecondary.$t("alarm.Speech.tips");
        } else {
          textValue = componentInstanceSecondary.$t("monitor.Notification.MessageClearAlarmTitle");
          var formatLocalizedMessageValueSecondary = i18nMessageUtils.formatLocalizedMessage(localValue.AlarmClearMessage, componentInstanceSecondary.$i18n.locale);
          textValueSecondary = formatLocalizedMessageValueSecondary === localValue.AlarmClearMessage ? componentInstance.$t(localValue.AlarmClearMessage) : formatLocalizedMessageValueSecondary;
        }
        "videoConnectStatusAlarm" == localValue.DataUuid && (localValue.AlarmLevel = 3, localValue.DataName = componentInstanceSecondary.$t("monitor.Notification.public.videoDataName"), textValueSecondary = "1" == localValue.Value ? componentInstanceSecondary.$t("monitor.Notification.public.videoOffline") : componentInstanceSecondary.$t("monitor.Notification.public.videoOnline"));
        var translateLocalizedMessageValue = i18nMessageUtils.translateLocalizedMessage(componentInstanceSecondary.$t(localValue.DataName), componentInstanceSecondary.$i18n.locale);
        localValue.AlarmLevel == 0 ? textValueTertiary = componentInstanceSecondary.$t("dataModel.alarm.Tips") : localValue.AlarmLevel == 1 ? textValueTertiary = componentInstanceSecondary.$t("dataModel.alarm.Minor") : localValue.AlarmLevel == 2 ? textValueTertiary = componentInstanceSecondary.$t("dataModel.alarm.Importance") : localValue.AlarmLevel == 3 ? textValueTertiary = componentInstanceSecondary.$t("dataModel.alarm.Urgency") : localValue.AlarmLevel == 4 && (textValueTertiary = componentInstanceSecondary.$t("dataModel.alarm.Deadly"));
        textValueQuaternary += componentInstanceSecondary.$t("monitor.Notification.DeviceTitle");
        textValueQuaternary += componentInstanceSecondary.$t(localValue.DeviceName);
        textValueQuaternary += componentInstanceSecondary.$t("monitor.Notification.DataTitle");
        textValueQuaternary += translateLocalizedMessageValue;
        textValueQuaternary += componentInstanceSecondary.$t("dataModel.AlarmLevel");
        textValueQuaternary += textValueTertiary;
        textValueQuaternary += componentInstanceSecondary.$t("monitor.Notification.HappenTime");
        textValueQuaternary += formatDateTimeValue;
        textValueQuaternary += componentInstanceSecondary.$t("monitor.Notification.Message");
        textValueQuaternary += textValueSecondary;
        var cachedValue: any = localStorage.getItem("AlarmWindow");
        if ("null" == cachedValue || null == cachedValue || "" == cachedValue ? ((cachedValue = {} as any).enable = true, cachedValue.isClose = true) : cachedValue = JSON.parse(cachedValue), cachedValue.enable) {
          var flagValue = false;
          void 0 !== cachedValue.Level ? (flagValue = cachedValue.Level.find(function(this: any, entryItem?: any) {
            return entryItem == localValue.AlarmLevel;
          }), cachedValue.Level.length == 0 && (flagValue = true)) : flagValue = true;
          flagValue && (componentInstanceSecondary._alarmCardAggregator.push({
            groupKey: [textValue, translateLocalizedMessageValue, textValueTertiary, textValueSecondary].join("|"),
            messageTitle: textValue,
            record: {
              deviceName: componentInstanceSecondary.$t(localValue.DeviceName),
              happenTime: formatDateTimeValue
            },
            resetMs: cachedValue.isClose ? 5000 : 0,
            labels: {
              mergedPrefix: componentInstanceSecondary.$t("monitor.Notification.AggregateMerged"),
              mergedSuffix: componentInstanceSecondary.$t("monitor.Notification.AggregateMergedSuffix"),
              viewAll: componentInstanceSecondary.$t("monitor.Notification.AggregateViewAll")
            },
            onOpenDetail: function(this: any) {
              componentInstanceSecondary.$router.push({
                name: "实时告警"
              }).catch(function(this: any) {});
            },
            notice: {
              message: $createElementValue("span", [textValue]),
              description: $createElementValue("div", [$createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstanceSecondary.$t("monitor.Notification.DeviceTitle"), ":"]), $createElementValue("span", [componentInstanceSecondary.$t(localValue.DeviceName)]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstanceSecondary.$t("monitor.Notification.DataTitle"), ":"]), $createElementValue("span", [translateLocalizedMessageValue]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstanceSecondary.$t("dataModel.AlarmLevel"), ":"]), $createElementValue("span", [textValueTertiary]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstanceSecondary.$t("monitor.Notification.HappenTime"), ":"]), $createElementValue("span", [formatDateTimeValue]), $createElementValue("br"), $createElementValue("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [componentInstanceSecondary.$t("monitor.Notification.Message"), ":"]), $createElementValue("span", [textValueSecondary]), $createElementValue("br")]),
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
          }), componentInstanceSecondary.alarmSoundSpeech().start({
            container: "#sppekContent",
            Lang: componentInstanceSecondary.$i18n.locale,
            rate: 1
          }, textValueQuaternary));
        }
      });
      this.$EventBus.$off("PlayVoice");
      this.$EventBus.$on("PlayVoice", function(this: any, currentValue?: any) {
        var currentValueSecondary = currentValue;
        componentInstanceSecondary.alarmSoundSpeech().start({
          container: "#sppekContent",
          Lang: componentInstanceSecondary.$i18n.locale,
          rate: 1
        }, currentValueSecondary.VoiceString);
      });
    },
    computed: extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["langList", "theme", "isMobile", "layout", "systemName", "lang", "pageWidth"])), {}, {
      headerTheme: function(this: any) {
        return "side" != this.layout || "dark" != this.theme.mode || this.isMobile ? this.theme.mode : "light";
      },
      systemLogo: function(this: any) {
        return this.$store.state.setting.SystemLogo;
      },
      langAlias: function(this: any) {
        var componentInstanceTertiary = this;
        return this.langList.find(function(this: any, entryItemSecondary?: any) {
          return entryItemSecondary.key == componentInstanceTertiary.lang;
        }).alias;
      },
      menuWidth: function(this: any) {
        var layoutValue = this.layout,
          selectedValue = this.searchActive ? "600px" : "400px";
        return "calc(".concat("head" === layoutValue ? "100% - 188px" : "100%", " - ").concat(selectedValue, ")");
      }
    }),
    methods: extendsHelper({
      formatDateTime: function(this: any, entryValue?: any) {
        return dateFormat.formatDateTimeValue(entryValue, "yyyy-MM-dd hh:mm:ss");
      },
      toggleCollapse: function(this: any) {
        this.$emit("toggleCollapse");
      },
      onSelect: function(this: any, dataValue?: any) {
        this.$emit("menuSelect", dataValue);
      }
    }, vuexHelpers.mapActions("setting", ["setLang"])),
    beforeDestroy: function(this: any) {
      speechSynthesis.cancel();
      this._alarmCardAggregator && this._alarmCardAggregator.destroy();
      this.$notification.destroy();
    }
  },
  componentOptionsSecondary = componentNormalizer.normalizeComponent(componentOptions, function(this: any) {
    var componentInstanceQuaternary = this,
      cValue = componentInstanceQuaternary._self._c;
    return cValue("a-layout-header", {
      class: [componentInstanceQuaternary.headerTheme, "admin-header"]
    }, [cValue("div", {
      class: ["admin-header-wide", componentInstanceQuaternary.layout, componentInstanceQuaternary.pageWidth],
      staticStyle: {
        position: "relative"
      }
    }, [cValue("router-link", {
      class: ["logo", componentInstanceQuaternary.isMobile ? null : "pc", componentInstanceQuaternary.headerTheme],
      attrs: {
        to: "/Project"
      }
    }, [cValue("img", {
      attrs: {
        width: "32",
        src: componentInstanceQuaternary.systemLogo
      }
    }), cValue("h1", [componentInstanceQuaternary._v(componentInstanceQuaternary._s(componentInstanceQuaternary.systemName))])]), componentInstanceQuaternary.isMobile ? cValue("a-divider", {
      attrs: {
        type: "vertical"
      }
    }) : componentInstanceQuaternary._e(), "side" === componentInstanceQuaternary.layout || componentInstanceQuaternary.isMobile ? componentInstanceQuaternary._e() : cValue("div", {
      staticClass: "admin-header-menu",
      style: "width: ".concat(componentInstanceQuaternary.menuWidth, ";")
    }, [cValue("i-menu", {
      staticClass: "head-menu",
      attrs: {
        theme: componentInstanceQuaternary.headerTheme,
        mode: "horizontal",
        options: componentInstanceQuaternary.menuData
      },
      on: {
        select: componentInstanceQuaternary.onSelect
      }
    })], 1), cValue("div", {
      class: ["admin-header-right", componentInstanceQuaternary.headerTheme]
    }, [cValue("header-avatar", {
      staticClass: "header-item"
    }), cValue("a-dropdown", {
      staticClass: "lang header-item"
    }, [cValue("div", [cValue("a-icon", {
      attrs: {
        type: "global"
      }
    }), componentInstanceQuaternary._v(" " + componentInstanceQuaternary._s(componentInstanceQuaternary.langAlias) + " ")], 1), cValue("a-menu", {
      attrs: {
        slot: "overlay",
        "selected-keys": [componentInstanceQuaternary.lang]
      },
      on: {
        click: function(this: any, recordData?: any) {
          return componentInstanceQuaternary.setLang(recordData.key);
        }
      },
      slot: "overlay"
    }, componentInstanceQuaternary._l(componentInstanceQuaternary.langList, function(this: any, recordItem?: any) {
      return cValue("a-menu-item", {
        key: recordItem.key
      }, [componentInstanceQuaternary._v(" " + componentInstanceQuaternary._s(recordItem.name))]);
    }), 1)], 1)], 1)], 1)]);
  }, [], false, null, "302fd1a3", null).exports;
export default defineLooseComponent({
  name: "ProjectLayout",
  components: {
    PageFooter: pageFooter.PageFooter,
    ProjectHeader: componentOptionsSecondary
  },
  data: function(this: any) {
    return {
      minHeight: window.innerHeight - 64 - 122,
      collapsed: false,
      showSetting: false,
      drawerOpen: false
    };
  },
  provide: function(this: any) {
    return {
      adminLayout: this
    };
  },
  watch: {
    $route: function(this: any, optionValue?: any) {
      this.setActivated(optionValue);
    },
    layout: function(this: any) {
      this.setActivated(this.$route);
    },
    isMobile: function(this: any, inputValue?: any) {
      inputValue || (this.drawerOpen = false);
    }
  },
  computed: extendsHelper(extendsHelper(extendsHelper({}, vuexHelpers.mapState("setting", ["isMobile", "theme", "layout", "footerLinks", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "hideSetting", "multiPage", "systemVersion"])), vuexHelpers.mapGetters("setting", ["firstMenu", "subMenu", "menuData"])), {}, {
    sideMenuWidth: function(this: any) {
      return this.collapsed ? "80px" : "256px";
    },
    headerStyle: function(this: any) {
      var selectedValueSecondary = this.fixedHeader && "head" !== this.layout && !this.isMobile ? "calc(100% - ".concat(this.sideMenuWidth, ")") : "100%",
        selectedValueTertiary = this.fixedHeader ? "fixed" : "static";
      return "width: ".concat(selectedValueSecondary, "; position: ").concat(selectedValueTertiary, ";");
    },
    headMenuData: function(this: any) {
      var layoutValueSecondary = this.layout,
        menuDataValue = this.menuData,
        firstMenuValue = this.firstMenu;
      return "mix" === layoutValueSecondary ? firstMenuValue : menuDataValue;
    },
    sideMenuData: function(this: any) {
      var layoutValueTertiary = this.layout,
        menuDataValueSecondary = this.menuData,
        subMenuValue = this.subMenu;
      return "mix" === layoutValueTertiary ? subMenuValue : menuDataValueSecondary;
    }
  }),
  methods: extendsHelper(extendsHelper({}, vuexHelpers.mapActions("setting", ["correctPageMinHeight", "setActivatedFirst"])), {}, {
    toggleCollapse: function(this: any) {
      this.collapsed = !this.collapsed;
    },
    onMenuSelect: function(this: any) {
      this.toggleCollapse();
    },
    setActivated: function(this: any, matchedValue?: any) {
      var componentInstanceQuinary = this;
      if ("mix" === this.layout) {
        var matchedValueSecondary = matchedValue.matched;
        matchedValueSecondary = matchedValueSecondary.slice(0, matchedValueSecondary.length - 1);
        var currentValueTertiary: any,
          firstMenuValueSecondary = this.firstMenu,
          computedValue = createForOfIteratorHelper(firstMenuValueSecondary);
        try {
          var handleAction = function(this: any) {
            var fieldValue = currentValueTertiary.value;
            if (-1 !== matchedValueSecondary.findIndex(function(this: any, entryItemTertiary?: any) {
              return entryItemTertiary.path === fieldValue.fullPath;
            })) return componentInstanceQuinary.setActivatedFirst(fieldValue.fullPath), 1;
          };
          for (computedValue.s(); !(currentValueTertiary = computedValue.n()).done && !handleAction(););
        } catch (currentValueQuaternary: any) {
          computedValue.e(currentValueQuaternary);
        } finally {
          computedValue.f();
        }
      }
    }
  }),
  created: function(this: any) {
    this.correctPageMinHeight(this.minHeight - 24);
    this.setActivated(this.$route);
  },
  beforeDestroy: function(this: any) {
    this.correctPageMinHeight(24 - this.minHeight);
  }
});
</script>
<style>
.week-mode{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll{-ms-overflow-style:none;position:relative}.beauty-scroll::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu,.ant-select-dropdown-menu,.ant-select-tree{-ms-overflow-style:none}.ant-cascader-menu::-webkit-scrollbar,.ant-select-dropdown-menu::-webkit-scrollbar,.ant-select-tree::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu::-webkit-scrollbar-thumb,.ant-select-dropdown-menu::-webkit-scrollbar-thumb,.ant-select-tree::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu::-webkit-scrollbar-track,.ant-select-dropdown-menu::-webkit-scrollbar-track,.ant-select-tree::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu::-webkit-scrollbar-button,.ant-select-dropdown-menu::-webkit-scrollbar-button,.ant-select-tree::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled{cursor:not-allowed;color:rgba(0,0,0,.25)}.disabled,#nprogress{pointer-events:none}#nprogress .bar{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner .4s linear infinite;animation:nprogress-spinner .4s linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.logo{height:50px;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;padding:0 20px;border-radius:8px;position:relative;overflow:hidden;-webkit-transition:all .4s cubic-bezier(.25,.8,.25,1);transition:all .4s cubic-bezier(.25,.8,.25,1)}.logo img{height:36px;width:auto;-o-object-fit:contain;object-fit:contain;border-radius:4px;-webkit-transition:all .4s ease;transition:all .4s ease}.logo:hover img{-webkit-transform:scale(1.12);transform:scale(1.12)}.logo h1{margin:0 0 0 12px;font-size:16px;color:#0d0d0d!important;font-weight:700;font-family:黑体,Microsoft YaHei,sans-serif;white-space:nowrap;-webkit-transition:all .3s ease;transition:all .3s ease;line-height:1}.logo:hover h1{-webkit-transform:scale(1.05);transform:scale(1.05)}.fancy-notification{border:none!important;padding:0!important;margin:0!important;overflow:visible!important;position:relative}.fancy-notification.ant-notification-notice{border:none!important;-webkit-box-shadow:none!important;box-shadow:none!important}.fancy-notification .ant-notification-notice-content{position:relative;background:#0f1736!important;border-radius:8px!important;padding:20px!important;padding-right:45px!important;border:1px solid rgba(0,240,255,.3)!important;-webkit-box-shadow:0 0 5px rgba(0,240,255,.5),0 0 10px rgba(0,240,255,.3),inset 0 0 10px rgba(0,240,255,.2)!important;box-shadow:0 0 5px rgba(0,240,255,.5),0 0 10px rgba(0,240,255,.3),inset 0 0 10px rgba(0,240,255,.2)!important;background-image:linear-gradient(rgba(15,23,54,.8) 1px,transparent 0),linear-gradient(90deg,rgba(15,23,54,.8) 1px,transparent 0)!important;background-size:20px 20px!important;-webkit-transition:all .3s ease;transition:all .3s ease}.fancy-notification .ant-notification-notice-content:before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;border-radius:8px;border:1px solid rgba(0,240,255,0);-webkit-box-shadow:0 0 20px rgba(0,240,255,0);box-shadow:0 0 20px rgba(0,240,255,0);-webkit-transition:all .5s ease;transition:all .5s ease}.fancy-notification:hover .ant-notification-notice-content:before{border-color:rgba(0,240,255,.8);-webkit-box-shadow:0 0 30px rgba(0,240,255,.6);box-shadow:0 0 30px rgba(0,240,255,.6);-webkit-animation:pulse 2s infinite;animation:pulse 2s infinite}.fancy-notification .ant-notification-notice-message{color:#00f0ff!important;font-size:18px!important;font-weight:600!important;margin-bottom:12px!important;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;gap:10px;text-shadow:0 0 20px rgba(0,240,255,.7);position:relative;-webkit-animation:glitch 3s infinite;animation:glitch 3s infinite}.fancy-notification .ant-notification-notice-message:before{content:attr(data-text);position:absolute;left:-1px;color:#ff00e4;opacity:.3}.fancy-notification .ant-notification-notice-description{color:#84f2ff!important;font-size:16px!important;line-height:1.6!important;font-family:Consolas,Monaco,monospace!important;text-shadow:0 0 2px rgba(132,242,255,.5)}.fancy-notification .ant-notification-notice-close{position:absolute!important;top:18px!important;right:18px!important;z-index:10!important;width:26px!important;height:26px!important;color:#ff4d4f!important;background:rgba(255,77,79,.1)!important;border-radius:50%!important;display:-webkit-box!important;display:-ms-flexbox!important;display:flex!important;-webkit-box-align:center!important;-ms-flex-align:center!important;align-items:center!important;-webkit-box-pack:center!important;-ms-flex-pack:center!important;justify-content:center!important;-webkit-transition:all .3s;transition:all .3s;border:1px solid rgba(255,77,79,.3)!important}.fancy-notification .ant-notification-notice-close:hover{color:#fff!important;background:#ff4d4f!important;-webkit-transform:scale(1.1) rotate(90deg);transform:scale(1.1) rotate(90deg);-webkit-box-shadow:0 0 15px rgba(255,77,79,.8)!important;box-shadow:0 0 15px rgba(255,77,79,.8)!important}.fancy-notification{-webkit-animation:techIn .6s cubic-bezier(.16,1,.3,1) forwards;animation:techIn .6s cubic-bezier(.16,1,.3,1) forwards;opacity:0;-webkit-transform:translateX(100%) scale(.8);transform:translateX(100%) scale(.8)}.fancy-notification.ant-notification-notice-close-ping{-webkit-animation:techOut .5s ease forwards!important;animation:techOut .5s ease forwards!important}@-webkit-keyframes techIn{0%{opacity:0;-webkit-transform:translateX(100%) scale(.8);transform:translateX(100%) scale(.8);-webkit-box-shadow:0 0 0 rgba(0,240,255,0);box-shadow:0 0 0 rgba(0,240,255,0)}70%{opacity:1;-webkit-transform:translateX(-10px) scale(1.05);transform:translateX(-10px) scale(1.05);-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}to{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1);-webkit-box-shadow:0 0 10px rgba(0,240,255,.4);box-shadow:0 0 10px rgba(0,240,255,.4)}}@keyframes techIn{0%{opacity:0;-webkit-transform:translateX(100%) scale(.8);transform:translateX(100%) scale(.8);-webkit-box-shadow:0 0 0 rgba(0,240,255,0);box-shadow:0 0 0 rgba(0,240,255,0)}70%{opacity:1;-webkit-transform:translateX(-10px) scale(1.05);transform:translateX(-10px) scale(1.05);-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}to{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1);-webkit-box-shadow:0 0 10px rgba(0,240,255,.4);box-shadow:0 0 10px rgba(0,240,255,.4)}}@-webkit-keyframes techOut{0%{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1)}to{opacity:0;-webkit-transform:translateX(50px) scale(.5);transform:translateX(50px) scale(.5)}}@keyframes techOut{0%{opacity:1;-webkit-transform:translateX(0) scale(1);transform:translateX(0) scale(1)}to{opacity:0;-webkit-transform:translateX(50px) scale(.5);transform:translateX(50px) scale(.5)}}@-webkit-keyframes pulse{0%,to{-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}50%{-webkit-box-shadow:0 0 40px rgba(0,240,255,.8);box-shadow:0 0 40px rgba(0,240,255,.8)}}@keyframes pulse{0%,to{-webkit-box-shadow:0 0 20px rgba(0,240,255,.6);box-shadow:0 0 20px rgba(0,240,255,.6)}50%{-webkit-box-shadow:0 0 40px rgba(0,240,255,.8);box-shadow:0 0 40px rgba(0,240,255,.8)}}@-webkit-keyframes glitch{0%,95%,to{-webkit-transform:translate(0);transform:translate(0)}96%{-webkit-transform:translate(-1px,1px);transform:translate(-1px,1px)}97%{-webkit-transform:translate(1px,-1px);transform:translate(1px,-1px)}98%{-webkit-transform:translate(-1px,-1px);transform:translate(-1px,-1px)}99%{-webkit-transform:translate(1px,1px);transform:translate(1px,1px)}}@keyframes glitch{0%,95%,to{-webkit-transform:translate(0);transform:translate(0)}96%{-webkit-transform:translate(-1px,1px);transform:translate(-1px,1px)}97%{-webkit-transform:translate(1px,-1px);transform:translate(1px,-1px)}98%{-webkit-transform:translate(-1px,-1px);transform:translate(-1px,-1px)}99%{-webkit-transform:translate(1px,1px);transform:translate(1px,1px)}}.week-mode[data-v-302fd1a3]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-302fd1a3]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-302fd1a3]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-302fd1a3]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-302fd1a3]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-302fd1a3],.ant-select-dropdown-menu[data-v-302fd1a3],.ant-select-tree[data-v-302fd1a3]{-ms-overflow-style:none}.ant-cascader-menu[data-v-302fd1a3]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-302fd1a3]::-webkit-scrollbar,.ant-select-tree[data-v-302fd1a3]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-302fd1a3]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-302fd1a3]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-302fd1a3]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-302fd1a3]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-302fd1a3]::-webkit-scrollbar-track,.ant-select-tree[data-v-302fd1a3]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-302fd1a3]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-302fd1a3]::-webkit-scrollbar-button,.ant-select-tree[data-v-302fd1a3]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-302fd1a3]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-302fd1a3]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-302fd1a3]{pointer-events:none}#nprogress .bar[data-v-302fd1a3]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-302fd1a3]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-302fd1a3]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-302fd1a3]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-302fd1a3 .4s linear infinite;animation:nprogress-spinner-302fd1a3 .4s linear infinite}.nprogress-custom-parent[data-v-302fd1a3]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-302fd1a3],.nprogress-custom-parent #nprogress .spinner[data-v-302fd1a3]{position:absolute}@-webkit-keyframes nprogress-spinner-302fd1a3{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-302fd1a3{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.admin-header[data-v-302fd1a3]{padding:0;z-index:2;height:50px;line-height:50px;-webkit-box-shadow:0 2px 8px rgba(0,0,0,.15);box-shadow:0 2px 8px rgba(0,0,0,.15);position:relative;background:#fff}.admin-header .head-menu[data-v-302fd1a3]{height:64px;line-height:64px;vertical-align:middle;-webkit-box-shadow:none;box-shadow:none}.admin-header.dark[data-v-302fd1a3]{background:#032121;color:white}.admin-header.night .head-menu[data-v-302fd1a3]{background:#fff}.admin-header .admin-header-wide[data-v-302fd1a3]{padding-left:5px}.admin-header .admin-header-wide.head.fixed[data-v-302fd1a3]{max-width:1400px;margin:auto;padding-left:0}.admin-header .admin-header-wide.side[data-v-302fd1a3]{padding-right:12px}.admin-header .admin-header-wide h1[data-v-302fd1a3]{font-size:18px;font-weight:900;color:#000;font-family:微软雅黑;cursor:pointer}.admin-header .admin-header-wide .logo[data-v-302fd1a3]{height:45px;line-height:45px;vertical-align:top;display:inline-block;padding:0 1px 0 2px;cursor:pointer;font-size:20px;color:inherit}.admin-header .admin-header-wide .logo.pc[data-v-302fd1a3]{padding:0 12px 0 0}.admin-header .admin-header-wide .logo img[data-v-302fd1a3]{vertical-align:middle}.admin-header .admin-header-wide .logo h1[data-v-302fd1a3]{color:inherit;display:inline-block;font-size:16px}.admin-header .admin-header-wide .trigger[data-v-302fd1a3]{font-size:20px;line-height:50px;padding:0 24px;cursor:pointer;-webkit-transition:color .3s;transition:color .3s}.admin-header .admin-header-wide .trigger[data-v-302fd1a3]:hover{color:#13c2c2}.admin-header .admin-header-wide .admin-header-menu[data-v-302fd1a3]{display:inline-block}.admin-header .admin-header-wide .admin-header-right[data-v-302fd1a3]{float:right;display:-webkit-box;display:-ms-flexbox;display:flex;color:inherit}.admin-header .admin-header-wide .admin-header-right .header-item[data-v-302fd1a3]{color:inherit;padding:0 12px;cursor:pointer;-ms-flex-item-align:center;align-self:center}.admin-header .admin-header-wide .admin-header-right .header-item a[data-v-302fd1a3]{color:inherit}.admin-header .admin-header-wide .admin-header-right .header-item a i[data-v-302fd1a3]{font-size:16px}.admin-header .admin-header-wide .admin-header-right.light .header-item[data-v-302fd1a3]:hover{background-color:rgba(0,0,0,.025)}.admin-header .admin-header-wide .admin-header-right.dark .header-item[data-v-302fd1a3]:hover{background-color:#08979c}.admin-header .admin-header-wide .admin-header-right.night .header-item[data-v-302fd1a3]:hover{background-color:rgba(255,255,255,.025)}.week-mode[data-v-17a11d2e]{overflow:hidden;-webkit-filter:invert(80%);filter:invert(80%)}.beauty-scroll[data-v-17a11d2e]{-ms-overflow-style:none;position:relative}.beauty-scroll[data-v-17a11d2e]::-webkit-scrollbar{width:3px;height:1px}.beauty-scroll[data-v-17a11d2e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.beauty-scroll[data-v-17a11d2e]::-webkit-scrollbar-track{-webkit-box-shadow:inset 0 0 1px rgba(0,0,0,0);border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-17a11d2e],.ant-select-dropdown-menu[data-v-17a11d2e],.ant-select-tree[data-v-17a11d2e]{-ms-overflow-style:none}.ant-cascader-menu[data-v-17a11d2e]::-webkit-scrollbar,.ant-select-dropdown-menu[data-v-17a11d2e]::-webkit-scrollbar,.ant-select-tree[data-v-17a11d2e]::-webkit-scrollbar{width:3px;height:1px}.ant-cascader-menu[data-v-17a11d2e]::-webkit-scrollbar-thumb,.ant-select-dropdown-menu[data-v-17a11d2e]::-webkit-scrollbar-thumb,.ant-select-tree[data-v-17a11d2e]::-webkit-scrollbar-thumb{border-radius:3px;background:#13c2c2}.ant-cascader-menu[data-v-17a11d2e]::-webkit-scrollbar-track,.ant-select-dropdown-menu[data-v-17a11d2e]::-webkit-scrollbar-track,.ant-select-tree[data-v-17a11d2e]::-webkit-scrollbar-track{border-radius:3px;background:#87e8de}.ant-cascader-menu[data-v-17a11d2e]::-webkit-scrollbar-button,.ant-select-dropdown-menu[data-v-17a11d2e]::-webkit-scrollbar-button,.ant-select-tree[data-v-17a11d2e]::-webkit-scrollbar-button{display:none;width:0;height:0}.split-right[data-v-17a11d2e]:not(:last-child){border-right:1px solid rgba(98,98,98,.2)}.disabled[data-v-17a11d2e]{cursor:not-allowed;color:rgba(0,0,0,.25);pointer-events:none}#nprogress[data-v-17a11d2e]{pointer-events:none}#nprogress .bar[data-v-17a11d2e]{background:#13c2c2;position:fixed;z-index:1031;top:0;left:0;width:100%;height:2px}#nprogress .peg[data-v-17a11d2e]{display:block;position:absolute;right:0;width:100px;height:100%;-webkit-box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;box-shadow:0 0 10px #13c2c2,0 0 5px #13c2c2;opacity:1;-webkit-transform:rotate(3deg) translateY(-4px);transform:rotate(3deg) translateY(-4px)}#nprogress .spinner[data-v-17a11d2e]{display:block;position:fixed;z-index:1031;top:15px;right:15px}#nprogress .spinner-icon[data-v-17a11d2e]{width:18px;height:18px;-webkit-box-sizing:border-box;box-sizing:border-box;border:2px solid transparent;border-top-color:#13c2c2;border-left-color:#13c2c2;border-radius:50%;-webkit-animation:nprogress-spinner-17a11d2e .4s linear infinite;animation:nprogress-spinner-17a11d2e .4s linear infinite}.nprogress-custom-parent[data-v-17a11d2e]{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar[data-v-17a11d2e],.nprogress-custom-parent #nprogress .spinner[data-v-17a11d2e]{position:absolute}@-webkit-keyframes nprogress-spinner-17a11d2e{0%{-webkit-transform:rotate(0deg)}to{-webkit-transform:rotate(1turn)}}@keyframes nprogress-spinner-17a11d2e{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg)}to{-webkit-transform:rotate(1turn);transform:rotate(1turn)}}.admin-layout .side-menu.fixed-side[data-v-17a11d2e]{position:fixed;height:100vh;left:0;top:0}.admin-layout .virtual-side[data-v-17a11d2e]{-webkit-transition:all .2s;transition:all .2s}.admin-layout .virtual-header[data-v-17a11d2e]{-webkit-transition:all .2s;transition:all .2s;opacity:0}.admin-layout .virtual-header.fixed-tabs.multi-page[data-v-17a11d2e]:not(.fixed-header){height:0}.admin-layout .admin-layout-main .admin-header[data-v-17a11d2e]{top:0;right:0;overflow:hidden;-webkit-transition:all .2s;transition:all .2s}.admin-layout .admin-layout-main .admin-header.fixed-tabs.multi-page[data-v-17a11d2e]:not(.fixed-header){height:0}.admin-layout .admin-layout-content[data-v-17a11d2e]{padding:10px 5px 0}.admin-layout .setting[data-v-17a11d2e]{background-color:#13c2c2;color:#fff;border-radius:5px 0 0 5px;line-height:40px;font-size:22px;width:40px;height:40px;-webkit-box-shadow:-2px 0 8px rgba(0,0,0,.15);box-shadow:-2px 0 8px rgba(0,0,0,.15)}
</style>
