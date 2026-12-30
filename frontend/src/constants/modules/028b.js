// Recovered external module 028b (mapped from original bundle evidence).
// Extracted shared module 028b
import * as module_4 from "@/utils/modules/b85c";
import * as module_5 from "@/constants/modules/5530";
import * as module_6 from "@/utils/modules/2b49";
import * as module_7 from "@/utils/modules/301a";
import * as module_8 from "@/constants/modules/2f62";
import * as module_9 from "@/utils/modules/cf45";
import * as module_10 from "@/utils/modules/3266";
import * as module_11 from "@/utils/modules/4761";
import * as module_13 from "@/utils/modules/2877";
import * as module_15 from "@/utils/modules/613e";
import * as __req_89fe from "@/constants/modules/89fe";
var record12 = {
    name: "ProjectHeader",
    components: {
      IMenu: module_7.a,
      HeaderAvatar: module_6.a
    },
    props: ["collapsed", "menuData"],
    i18n: __req_89fe,
    data: function () {
      return {
        searchActive: false
      };
    },
    created: function () {
      var vm37 = this,
        local38 = this.$createElement,
        vm39 = this;
      this._alarmCardAggregator = new module_11.a(this.$notification);
      this.$EventBus.$off("RealAlarm");
      this.$EventBus.$on("RealAlarm", function (param43) {
        var local44 = param43,
          local45 = "",
          local46 = "",
          local47 = "",
          local48 = "",
          local49 = vm39.formatDateTime(local44.HappenTime);
        if ("1" == local44.Value) {
          local45 = vm39.$t("monitor.Notification.MessageAlarmTitle");
          var local50 = module_10.a(local44.AlarmMessage, vm39.$i18n.locale);
          local46 = local50 === local44.AlarmMessage ? vm37.$t(local44.AlarmMessage) : local50;
          local48 = vm39.$t("alarm.Speech.tips");
        } else {
          local45 = vm39.$t("monitor.Notification.MessageClearAlarmTitle");
          var local51 = module_10.a(local44.AlarmClearMessage, vm39.$i18n.locale);
          local46 = local51 === local44.AlarmClearMessage ? vm37.$t(local44.AlarmClearMessage) : local51;
        }
        "videoConnectStatusAlarm" == local44.DataUuid && (local44.AlarmLevel = 3, local44.DataName = vm39.$t("monitor.Notification.public.videoDataName"), local46 = "1" == local44.Value ? vm39.$t("monitor.Notification.public.videoOffline") : vm39.$t("monitor.Notification.public.videoOnline"));
        var local52 = module_10.b(vm39.$t(local44.DataName), vm39.$i18n.locale);
        local44.AlarmLevel == 0 ? local47 = vm39.$t("dataModel.alarm.Tips") : local44.AlarmLevel == 1 ? local47 = vm39.$t("dataModel.alarm.Minor") : local44.AlarmLevel == 2 ? local47 = vm39.$t("dataModel.alarm.Importance") : local44.AlarmLevel == 3 ? local47 = vm39.$t("dataModel.alarm.Urgency") : local44.AlarmLevel == 4 && (local47 = vm39.$t("dataModel.alarm.Deadly"));
        local48 += vm39.$t("monitor.Notification.DeviceTitle");
        local48 += vm39.$t(local44.DeviceName);
        local48 += vm39.$t("monitor.Notification.DataTitle");
        local48 += local52;
        local48 += vm39.$t("dataModel.AlarmLevel");
        local48 += local47;
        local48 += vm39.$t("monitor.Notification.HappenTime");
        local48 += local49;
        local48 += vm39.$t("monitor.Notification.Message");
        local48 += local46;
        var local53 = localStorage.getItem("AlarmWindow");
        if ("null" == local53 || null == local53 || "" == local53 ? ((local53 = {}).enable = true, local53.isClose = true) : local53 = JSON.parse(local53), local53.enable) {
          var local54 = false;
          void 0 !== local53.Level ? (local54 = local53.Level.find(function (param67) {
            return param67 == local44.AlarmLevel;
          }), local53.Level.length == 0 && (local54 = true)) : local54 = true;
          local54 && (vm39._alarmCardAggregator.push({
            groupKey: [local45, local52, local47, local46].join("|"),
            messageTitle: local45,
            record: {
              deviceName: vm39.$t(local44.DeviceName),
              happenTime: local49
            },
            resetMs: local53.isClose ? 5000 : 0,
            labels: {
              mergedPrefix: vm39.$t("monitor.Notification.AggregateMerged"),
              mergedSuffix: vm39.$t("monitor.Notification.AggregateMergedSuffix"),
              viewAll: vm39.$t("monitor.Notification.AggregateViewAll")
            },
            onOpenDetail: function () {
              vm39.$router.push({
                name: "实时告警"
              }).catch(function () {});
            },
            notice: {
              message: local38("span", [local45]),
              description: local38("div", [local38("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [vm39.$t("monitor.Notification.DeviceTitle"), ":"]), local38("span", [vm39.$t(local44.DeviceName)]), local38("br"), local38("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [vm39.$t("monitor.Notification.DataTitle"), ":"]), local38("span", [local52]), local38("br"), local38("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [vm39.$t("dataModel.AlarmLevel"), ":"]), local38("span", [local47]), local38("br"), local38("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [vm39.$t("monitor.Notification.HappenTime"), ":"]), local38("span", [local49]), local38("br"), local38("span", {
                style: "font-size: 14px;font-weight: bold;"
              }, [vm39.$t("monitor.Notification.Message"), ":"]), local38("span", [local46]), local38("br")]),
              class: "fancy-notification",
              placement: "bottomRight",
              duration: local53.isClose ? 5 : null,
              icon: local38("a-icon", {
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
          }), vm39.alarmSoundSpeech().start({
            container: "#sppekContent",
            Lang: vm39.$i18n.locale,
            rate: 1
          }, local48));
        }
      });
      this.$EventBus.$off("PlayVoice");
      this.$EventBus.$on("PlayVoice", function (param69) {
        var local70 = param69;
        vm39.alarmSoundSpeech().start({
          container: "#sppekContent",
          Lang: vm39.$i18n.locale,
          rate: 1
        }, local70.VoiceString);
      });
    },
    computed: module_5.a(module_5.a({}, module_8.e("setting", ["langList", "theme", "isMobile", "layout", "systemName", "lang", "pageWidth"])), {}, {
      headerTheme: function () {
        return "side" != this.layout || "dark" != this.theme.mode || this.isMobile ? this.theme.mode : "light";
      },
      systemLogo: function () {
        return this.$store.state.setting.SystemLogo;
      },
      langAlias: function () {
        var vm73 = this;
        return this.langList.find(function (param75) {
          return param75.key == vm73.lang;
        }).alias;
      },
      menuWidth: function () {
        var local77 = this.layout,
          local78 = this.searchActive ? "600px" : "400px";
        return "calc(".concat("head" === local77 ? "100% - 188px" : "100%", " - ").concat(local78, ")");
      }
    }),
    methods: module_5.a({
      formatDateTime: function (param81) {
        return module_9.a(param81, "yyyy-MM-dd hh:mm:ss");
      },
      toggleCollapse: function () {
        this.$emit("toggleCollapse");
      },
      onSelect: function (param83) {
        this.$emit("menuSelect", param83);
      }
    }, module_8.d("setting", ["setLang"])),
    beforeDestroy: function () {
      speechSynthesis.cancel();
      this._alarmCardAggregator && this._alarmCardAggregator.destroy();
      this.$notification.destroy();
    }
  },
  local14 = module_13.a(record12, function () {
    var vm85 = this,
      local86 = vm85._self._c;
    return local86("a-layout-header", {
      class: [vm85.headerTheme, "admin-header"]
    }, [local86("div", {
      class: ["admin-header-wide", vm85.layout, vm85.pageWidth],
      staticStyle: {
        position: "relative"
      }
    }, [local86("router-link", {
      class: ["logo", vm85.isMobile ? null : "pc", vm85.headerTheme],
      attrs: {
        to: "/Project"
      }
    }, [local86("img", {
      attrs: {
        width: "32",
        src: vm85.systemLogo
      }
    }), local86("h1", [vm85._v(vm85._s(vm85.systemName))])]), vm85.isMobile ? local86("a-divider", {
      attrs: {
        type: "vertical"
      }
    }) : vm85._e(), "side" === vm85.layout || vm85.isMobile ? vm85._e() : local86("div", {
      staticClass: "admin-header-menu",
      style: "width: ".concat(vm85.menuWidth, ";")
    }, [local86("i-menu", {
      staticClass: "head-menu",
      attrs: {
        theme: vm85.headerTheme,
        mode: "horizontal",
        options: vm85.menuData
      },
      on: {
        select: vm85.onSelect
      }
    })], 1), local86("div", {
      class: ["admin-header-right", vm85.headerTheme]
    }, [local86("header-avatar", {
      staticClass: "header-item"
    }), local86("a-dropdown", {
      staticClass: "lang header-item"
    }, [local86("div", [local86("a-icon", {
      attrs: {
        type: "global"
      }
    }), vm85._v(" " + vm85._s(vm85.langAlias) + " ")], 1), local86("a-menu", {
      attrs: {
        slot: "overlay",
        "selected-keys": [vm85.lang]
      },
      on: {
        click: function (param89) {
          return vm85.setLang(param89.key);
        }
      },
      slot: "overlay"
    }, vm85._l(vm85.langList, function (param91) {
      return local86("a-menu-item", {
        key: param91.key
      }, [vm85._v(" " + vm85._s(param91.name))]);
    }), 1)], 1)], 1)], 1)]);
  }, [], false, null, "302fd1a3", null).exports,
  record16 = {
    name: "ProjectLayout",
    components: {
      PageFooter: module_15.a,
      ProjectHeader: local14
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
      $route: function (param93) {
        this.setActivated(param93);
      },
      layout: function () {
        this.setActivated(this.$route);
      },
      isMobile: function (param95) {
        param95 || (this.drawerOpen = false);
      }
    },
    computed: module_5.a(module_5.a(module_5.a({}, module_8.e("setting", ["isMobile", "theme", "layout", "footerLinks", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "hideSetting", "multiPage", "systemVersion"])), module_8.c("setting", ["firstMenu", "subMenu", "menuData"])), {}, {
      sideMenuWidth: function () {
        return this.collapsed ? "80px" : "256px";
      },
      headerStyle: function () {
        var local97 = this.fixedHeader && "head" !== this.layout && !this.isMobile ? "calc(100% - ".concat(this.sideMenuWidth, ")") : "100%",
          local98 = this.fixedHeader ? "fixed" : "static";
        return "width: ".concat(local97, "; position: ").concat(local98, ";");
      },
      headMenuData: function () {
        var local101 = this.layout,
          local102 = this.menuData,
          local103 = this.firstMenu;
        return "mix" === local101 ? local103 : local102;
      },
      sideMenuData: function () {
        var local107 = this.layout,
          local108 = this.menuData,
          local109 = this.subMenu;
        return "mix" === local107 ? local109 : local108;
      }
    }),
    methods: module_5.a(module_5.a({}, module_8.d("setting", ["correctPageMinHeight", "setActivatedFirst"])), {}, {
      toggleCollapse: function () {
        this.collapsed = !this.collapsed;
      },
      onMenuSelect: function () {
        this.toggleCollapse();
      },
      setActivated: function (param113) {
        var vm114 = this;
        if ("mix" === this.layout) {
          var local115 = param113.matched;
          local115 = local115.slice(0, local115.length - 1);
          var local116,
            local117 = this.firstMenu,
            local118 = module_4.a(local117);
          try {
            var handler119 = function () {
              var local127 = local116.value;
              if (-1 !== local115.findIndex(function (param129) {
                return param129.path === local127.fullPath;
              })) return vm114.setActivatedFirst(local127.fullPath), 1;
            };
            for (local118.s(); !(local116 = local118.n()).done && !handler119(););
          } catch (local131) {
            local118.e(local131);
          } finally {
            local118.f();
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
  },
  local17 = record16,
  local18 = module_13.a(local17, function () {
    var vm133 = this,
      local134 = vm133._self._c;
    return local134("a-layout", {
      class: ["admin-layout", "beauty-scroll"]
    }, [local134("a-layout", {
      staticClass: "admin-layout-main beauty-scroll"
    }, [local134("project-header", {
      class: [{
        "fixed-tabs": vm133.fixedTabs,
        "fixed-header": vm133.fixedHeader,
        "multi-page": vm133.multiPage
      }],
      style: vm133.headerStyle,
      attrs: {
        menuData: vm133.headMenuData
      }
    }), local134("a-layout-content", {
      staticClass: "admin-layout-content",
      staticStyle: {
        "min-height": "100vh",
        margin: "10px 0px 20px 15px"
      }
    }, [local134("div", {
      staticStyle: {
        position: "relative"
      }
    }, [vm133._t("default")], 2)]), local134("a-layout-footer", {
      staticStyle: {
        padding: "0px"
      }
    }, [local134("page-footer", {
      attrs: {
        "link-list": vm133.footerLinks,
        copyright: vm133.copyright,
        version: vm133.systemVersion
      }
    })], 1)], 1)], 1);
  }, [], false, null, "17a11d2e", null);
export default local18.exports;
