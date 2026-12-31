(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-034569a9"], {
  "028b": function (arg_1, arg_2, arg_3) {
    'use strict';

    var v_4 = arg_3("b85c"),
      v_5 = arg_3("5530"),
      v_6 = (arg_3("99af"), arg_3("c740"), arg_3("fb6a"), arg_3("b0c0"), arg_3("7db0"), arg_3("a15b"), arg_3("14d9"), arg_3("b64b"), arg_3("d3b7"), arg_3("0643"), arg_3("fffc"), arg_3("2b49")),
      v_7 = arg_3("301a"),
      v_8 = arg_3("2f62"),
      v_9 = arg_3("cf45"),
      v_10 = arg_3("3266"),
      v_11 = arg_3("4761"),
      v_12 = {
        name: "ProjectHeader",
        components: {
          IMenu: v_7.a,
          HeaderAvatar: v_6.a
        },
        props: ["collapsed", "menuData"],
        i18n: arg_3("89fe"),
        data: function () {
          return {
            searchActive: !1
          };
        },
        created: function () {
          var v_37 = this,
            v_38 = this.$createElement,
            v_39 = this;
          this._alarmCardAggregator = new v_11.a(this.$notification), this.$EventBus.$off("RealAlarm"), this.$EventBus.$on("RealAlarm", function (arg_43) {
            var v_44 = arg_43,
              v_45 = "",
              v_46 = "",
              v_47 = "",
              v_48 = "",
              v_49 = v_39.formatDateTime(v_44.HappenTime);
            if ("1" == v_44.Value) {
              v_45 = v_39.$t("monitor.Notification.MessageAlarmTitle");
              var v_50 = Object(v_10.a)(v_44.AlarmMessage, v_39.$i18n.locale);
              v_46 = v_50 === v_44.AlarmMessage ? v_37.$t(v_44.AlarmMessage) : v_50, v_48 = v_39.$t("alarm.Speech.tips");
            } else {
              v_45 = v_39.$t("monitor.Notification.MessageClearAlarmTitle");
              var v_51 = Object(v_10.a)(v_44.AlarmClearMessage, v_39.$i18n.locale);
              v_46 = v_51 === v_44.AlarmClearMessage ? v_37.$t(v_44.AlarmClearMessage) : v_51;
            }
            "videoConnectStatusAlarm" == v_44.DataUuid && (v_44.AlarmLevel = 3, v_44.DataName = v_39.$t("monitor.Notification.public.videoDataName"), v_46 = "1" == v_44.Value ? v_39.$t("monitor.Notification.public.videoOffline") : v_39.$t("monitor.Notification.public.videoOnline"));
            var v_52 = Object(v_10.b)(v_39.$t(v_44.DataName), v_39.$i18n.locale);
            0 == v_44.AlarmLevel ? v_47 = v_39.$t("dataModel.alarm.Tips") : 1 == v_44.AlarmLevel ? v_47 = v_39.$t("dataModel.alarm.Minor") : 2 == v_44.AlarmLevel ? v_47 = v_39.$t("dataModel.alarm.Importance") : 3 == v_44.AlarmLevel ? v_47 = v_39.$t("dataModel.alarm.Urgency") : 4 == v_44.AlarmLevel && (v_47 = v_39.$t("dataModel.alarm.Deadly")), v_48 += v_39.$t("monitor.Notification.DeviceTitle"), v_48 += v_39.$t(v_44.DeviceName), v_48 += v_39.$t("monitor.Notification.DataTitle"), v_48 += v_52, v_48 += v_39.$t("dataModel.AlarmLevel"), v_48 += v_47, v_48 += v_39.$t("monitor.Notification.HappenTime"), v_48 += v_49, v_48 += v_39.$t("monitor.Notification.Message"), v_48 += v_46;
            var v_53 = localStorage.getItem("AlarmWindow");
            if ("null" == v_53 || null == v_53 || "" == v_53 ? ((v_53 = {}).enable = !0, v_53.isClose = !0) : v_53 = JSON.parse(v_53), v_53.enable) {
              var v_54 = !1;
              void 0 !== v_53.Level ? (v_54 = v_53.Level.find(function (arg_67) {
                return arg_67 == v_44.AlarmLevel;
              }), 0 == v_53.Level.length && (v_54 = !0)) : v_54 = !0, v_54 && (v_39._alarmCardAggregator.push({
                groupKey: [v_45, v_52, v_47, v_46].join("|"),
                messageTitle: v_45,
                record: {
                  deviceName: v_39.$t(v_44.DeviceName),
                  happenTime: v_49
                },
                resetMs: v_53.isClose ? 5000 : 0,
                labels: {
                  mergedPrefix: v_39.$t("monitor.Notification.AggregateMerged"),
                  mergedSuffix: v_39.$t("monitor.Notification.AggregateMergedSuffix"),
                  viewAll: v_39.$t("monitor.Notification.AggregateViewAll")
                },
                onOpenDetail: function () {
                  v_39.$router.push({
                    name: "实时告警"
                  }).catch(function () {});
                },
                notice: {
                  message: v_38("span", [v_45]),
                  description: v_38("div", [v_38("span", {
                    style: "font-size: 14px;font-weight: bold;"
                  }, [v_39.$t("monitor.Notification.DeviceTitle"), ":"]), v_38("span", [v_39.$t(v_44.DeviceName)]), v_38("br"), v_38("span", {
                    style: "font-size: 14px;font-weight: bold;"
                  }, [v_39.$t("monitor.Notification.DataTitle"), ":"]), v_38("span", [v_52]), v_38("br"), v_38("span", {
                    style: "font-size: 14px;font-weight: bold;"
                  }, [v_39.$t("dataModel.AlarmLevel"), ":"]), v_38("span", [v_47]), v_38("br"), v_38("span", {
                    style: "font-size: 14px;font-weight: bold;"
                  }, [v_39.$t("monitor.Notification.HappenTime"), ":"]), v_38("span", [v_49]), v_38("br"), v_38("span", {
                    style: "font-size: 14px;font-weight: bold;"
                  }, [v_39.$t("monitor.Notification.Message"), ":"]), v_38("span", [v_46]), v_38("br")]),
                  class: "fancy-notification",
                  placement: "bottomRight",
                  duration: v_53.isClose ? 5 : null,
                  icon: v_38("a-icon", {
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
              }), v_39.alarmSoundSpeech().start({
                container: "#sppekContent",
                Lang: v_39.$i18n.locale,
                rate: 1
              }, v_48));
            }
          }), this.$EventBus.$off("PlayVoice"), this.$EventBus.$on("PlayVoice", function (arg_69) {
            var v_70 = arg_69;
            v_39.alarmSoundSpeech().start({
              container: "#sppekContent",
              Lang: v_39.$i18n.locale,
              rate: 1
            }, v_70.VoiceString);
          });
        },
        computed: Object(v_5.a)(Object(v_5.a)({}, Object(v_8.e)("setting", ["langList", "theme", "isMobile", "layout", "systemName", "lang", "pageWidth"])), {}, {
          headerTheme: function () {
            return "side" != this.layout || "dark" != this.theme.mode || this.isMobile ? this.theme.mode : "light";
          },
          systemLogo: function () {
            return this.$store.state.setting.SystemLogo;
          },
          langAlias: function () {
            var v_73 = this;
            return this.langList.find(function (arg_75) {
              return arg_75.key == v_73.lang;
            }).alias;
          },
          menuWidth: function () {
            var v_77 = this.layout,
              v_78 = this.searchActive ? "600px" : "400px";
            return "calc(".concat("head" === v_77 ? "100% - 188px" : "100%", " - ").concat(v_78, ")");
          }
        }),
        methods: Object(v_5.a)({
          formatDateTime: function (arg_81) {
            return Object(v_9.a)(arg_81, "yyyy-MM-dd hh:mm:ss");
          },
          toggleCollapse: function () {
            this.$emit("toggleCollapse");
          },
          onSelect: function (arg_83) {
            this.$emit("menuSelect", arg_83);
          }
        }, Object(v_8.d)("setting", ["setLang"])),
        beforeDestroy: function () {
          speechSynthesis.cancel(), this._alarmCardAggregator && this._alarmCardAggregator.destroy(), this.$notification.destroy();
        }
      },
      v_13 = (arg_3("996c"), arg_3("a95e"), arg_3("2877")),
      v_14 = Object(v_13.a)(v_12, function () {
        var v_85 = this,
          v_86 = v_85._self._c;
        return v_86("a-layout-header", {
          class: [v_85.headerTheme, "admin-header"]
        }, [v_86("div", {
          class: ["admin-header-wide", v_85.layout, v_85.pageWidth],
          staticStyle: {
            position: "relative"
          }
        }, [v_86("router-link", {
          class: ["logo", v_85.isMobile ? null : "pc", v_85.headerTheme],
          attrs: {
            to: "/Project"
          }
        }, [v_86("img", {
          attrs: {
            width: "32",
            src: v_85.systemLogo
          }
        }), v_86("h1", [v_85._v(v_85._s(v_85.systemName))])]), v_85.isMobile ? v_86("a-divider", {
          attrs: {
            type: "vertical"
          }
        }) : v_85._e(), "side" === v_85.layout || v_85.isMobile ? v_85._e() : v_86("div", {
          staticClass: "admin-header-menu",
          style: "width: ".concat(v_85.menuWidth, ";")
        }, [v_86("i-menu", {
          staticClass: "head-menu",
          attrs: {
            theme: v_85.headerTheme,
            mode: "horizontal",
            options: v_85.menuData
          },
          on: {
            select: v_85.onSelect
          }
        })], 1), v_86("div", {
          class: ["admin-header-right", v_85.headerTheme]
        }, [v_86("header-avatar", {
          staticClass: "header-item"
        }), v_86("a-dropdown", {
          staticClass: "lang header-item"
        }, [v_86("div", [v_86("a-icon", {
          attrs: {
            type: "global"
          }
        }), v_85._v(" " + v_85._s(v_85.langAlias) + " ")], 1), v_86("a-menu", {
          attrs: {
            slot: "overlay",
            "selected-keys": [v_85.lang]
          },
          on: {
            click: function (arg_89) {
              return v_85.setLang(arg_89.key);
            }
          },
          slot: "overlay"
        }, v_85._l(v_85.langList, function (arg_91) {
          return v_86("a-menu-item", {
            key: arg_91.key
          }, [v_85._v(" " + v_85._s(arg_91.name))]);
        }), 1)], 1)], 1)], 1)]);
      }, [], !1, null, "302fd1a3", null).exports,
      v_15 = arg_3("613e"),
      v_16 = (arg_3("a41c"), arg_3("e5f9"), arg_3("060e"), {
        name: "ProjectLayout",
        components: {
          PageFooter: v_15.a,
          ProjectHeader: v_14
        },
        data: function () {
          return {
            minHeight: window.innerHeight - 64 - 122,
            collapsed: !1,
            showSetting: !1,
            drawerOpen: !1
          };
        },
        provide: function () {
          return {
            adminLayout: this
          };
        },
        watch: {
          $route: function (arg_93) {
            this.setActivated(arg_93);
          },
          layout: function () {
            this.setActivated(this.$route);
          },
          isMobile: function (arg_95) {
            arg_95 || (this.drawerOpen = !1);
          }
        },
        computed: Object(v_5.a)(Object(v_5.a)(Object(v_5.a)({}, Object(v_8.e)("setting", ["isMobile", "theme", "layout", "footerLinks", "copyright", "fixedHeader", "fixedSideBar", "fixedTabs", "hideSetting", "multiPage", "systemVersion"])), Object(v_8.c)("setting", ["firstMenu", "subMenu", "menuData"])), {}, {
          sideMenuWidth: function () {
            return this.collapsed ? "80px" : "256px";
          },
          headerStyle: function () {
            var v_97 = this.fixedHeader && "head" !== this.layout && !this.isMobile ? "calc(100% - ".concat(this.sideMenuWidth, ")") : "100%",
              v_98 = this.fixedHeader ? "fixed" : "static";
            return "width: ".concat(v_97, "; position: ").concat(v_98, ";");
          },
          headMenuData: function () {
            var v_101 = this.layout,
              v_102 = this.menuData,
              v_103 = this.firstMenu;
            return "mix" === v_101 ? v_103 : v_102;
          },
          sideMenuData: function () {
            var v_107 = this.layout,
              v_108 = this.menuData,
              v_109 = this.subMenu;
            return "mix" === v_107 ? v_109 : v_108;
          }
        }),
        methods: Object(v_5.a)(Object(v_5.a)({}, Object(v_8.d)("setting", ["correctPageMinHeight", "setActivatedFirst"])), {}, {
          toggleCollapse: function () {
            this.collapsed = !this.collapsed;
          },
          onMenuSelect: function () {
            this.toggleCollapse();
          },
          setActivated: function (arg_113) {
            var v_114 = this;
            if ("mix" === this.layout) {
              var v_115 = arg_113.matched;
              v_115 = v_115.slice(0, v_115.length - 1);
              var v_116,
                v_117 = this.firstMenu,
                v_118 = Object(v_4.a)(v_117);
              try {
                var v_119 = function () {
                  var v_127 = v_116.value;
                  if (-1 !== v_115.findIndex(function (arg_129) {
                    return arg_129.path === v_127.fullPath;
                  })) return v_114.setActivatedFirst(v_127.fullPath), 1;
                };
                for (v_118.s(); !(v_116 = v_118.n()).done && !v_119(););
              } catch (v_131) {
                v_118.e(v_131);
              } finally {
                v_118.f();
              }
            }
          }
        }),
        created: function () {
          this.correctPageMinHeight(this.minHeight - 24), this.setActivated(this.$route);
        },
        beforeDestroy: function () {
          this.correctPageMinHeight(24 - this.minHeight);
        }
      }),
      v_17 = v_16,
      v_18 = (arg_3("6ed2"), Object(v_13.a)(v_17, function () {
        var v_133 = this,
          v_134 = v_133._self._c;
        return v_134("a-layout", {
          class: ["admin-layout", "beauty-scroll"]
        }, [v_134("a-layout", {
          staticClass: "admin-layout-main beauty-scroll"
        }, [v_134("project-header", {
          class: [{
            "fixed-tabs": v_133.fixedTabs,
            "fixed-header": v_133.fixedHeader,
            "multi-page": v_133.multiPage
          }],
          style: v_133.headerStyle,
          attrs: {
            menuData: v_133.headMenuData
          }
        }), v_134("a-layout-content", {
          staticClass: "admin-layout-content",
          staticStyle: {
            "min-height": "100vh",
            margin: "10px 0px 20px 15px"
          }
        }, [v_134("div", {
          staticStyle: {
            position: "relative"
          }
        }, [v_133._t("default")], 2)]), v_134("a-layout-footer", {
          staticStyle: {
            padding: "0px"
          }
        }, [v_134("page-footer", {
          attrs: {
            "link-list": v_133.footerLinks,
            copyright: v_133.copyright,
            version: v_133.systemVersion
          }
        })], 1)], 1)], 1);
      }, [], !1, null, "17a11d2e", null));
    arg_2.a = v_18.exports;
  },
  "1c0fc": function (arg_137, arg_138, arg_139) {},
  "4ff0": function (arg_143, arg_144, arg_145) {},
  "6ed2": function (arg_149, arg_150, arg_151) {
    'use strict';

    arg_151("1c0fc");
  },
  "996c": function (arg_155, arg_156, arg_157) {
    'use strict';

    arg_157("4ff0");
  },
  a95e: function (arg_161, arg_162, arg_163) {
    'use strict';

    arg_163("ecab");
  },
  ecab: function (arg_167, arg_168, arg_169) {}
}]);