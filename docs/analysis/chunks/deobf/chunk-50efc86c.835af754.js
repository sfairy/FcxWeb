(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-50efc86c"], {
  4874: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("b0c0"), arg_3("4de4"), arg_3("a15b"), arg_3("d3b7"), arg_3("4d63"), arg_3("c607"), arg_3("ac1f"), arg_3("2c3e"), arg_3("00b4"), arg_3("25f0"), arg_3("1276"), arg_3("0643"), arg_3("2382");
    var v_4 = arg_3("1d40"),
      v_5 = {
        name: "GB28181ServerConfig",
        data: function () {
          return {
            messageShowLoad: !1,
            labelCol: {
              span: 4
            },
            wrapperCol: {
              span: 14
            },
            allowIpsText: "",
            gb28181Server: {
              enable: !0,
              sipIp: "0.0.0.0",
              sipPort: 5060,
              serverId: "34020000002000000001",
              realm: "3402000000",
              username: "",
              password: "",
              mediaIp: "",
              mediaPortStart: 58200,
              mediaPortEnd: 59200,
              inviteMode: "ondemand",
              registerExpire: 3600,
              keepaliveFactor: 3,
              recordEnable: !1,
              httpFlvPrefix: "/gb28181/hdl/",
              sipTransport: "both",
              sipVersion: "auto",
              replayGuard: !0,
              mediaTransport: "AUTO",
              audioEnable: !0,
              gopCache: !0,
              wsEnable: !1,
              hlosEnable: !1,
              rtmpEnable: !1,
              webrtcEnable: !1,
              rtmpListenAddr: "",
              playTokenTTL: 0,
              playTokenSecret: "",
              persistPath: "./conf/gb28181Server.persist.json",
              traceEnable: !1,
              logEnable: !0,
              recordPlan: !1,
              recordRetainDay: 7,
              controlAckWait: 5,
              cascade: {
                enable: !1,
                name: "ISM级联平台",
                manufacturer: "ISM",
                parentId: "",
                parentIp: "",
                parentPort: 5060,
                serverId: "",
                realm: "",
                username: "",
                password: "",
                catalogCycle: 60
              }
            },
            gbServerStatus: {
              running: !1,
              lastError: "",
              onlineDevices: 0,
              health: {}
            },
            gbServerStatusTimer: null,
            gbHealthLoading: !1,
            gbVisibilityHandler: null
          };
        },
        computed: {
          health: function () {
            return this.gbServerStatus && this.gbServerStatus.health || {};
          },
          cascadeState: function () {
            var v_15 = this.health.cascade;
            if (!v_15) return "-";
            var v_16 = void 0 !== v_15.enabled ? v_15.enabled : v_15.Enabled,
              v_17 = void 0 !== v_15.registered ? v_15.registered : v_15.Registered;
            return v_16 ? v_17 ? "OK" : "Registering" : "Disabled";
          }
        },
        created: function () {
          var v_21 = this;
          this.GetSystemGB28181Server(), this.loadGB28181ServerStatus(!0), this.gbServerStatusTimer = setInterval(function () {
            return v_21.loadGB28181ServerStatus();
          }, 15000), this.gbVisibilityHandler = function () {
            "undefined" == typeof document || document.hidden || v_21.loadGB28181ServerStatus(!0);
          }, "undefined" != typeof document && document.addEventListener("visibilitychange", this.gbVisibilityHandler);
        },
        beforeDestroy: function () {
          this.gbServerStatusTimer && (clearInterval(this.gbServerStatusTimer), this.gbServerStatusTimer = null), this.gbVisibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.gbVisibilityHandler), this.gbVisibilityHandler = null);
        },
        methods: {
          loadGB28181ServerStatus: function (arg_23) {
            var v_24 = this;
            this.gbHealthLoading || !arg_23 && "undefined" != typeof document && document.hidden || (this.gbHealthLoading = !0, Object(v_4.r)().then(function (arg_27) {
              var v_28 = arg_27 && void 0 !== arg_27.data ? arg_27.data : arg_27;
              if (v_28 && 0 === v_28.code && v_28.result) {
                var v_29 = v_28.result;
                v_24.gbServerStatus = {
                  running: !!v_29.running,
                  lastError: v_24.gbServerStatus.lastError,
                  onlineDevices: v_29.onlineDevices || 0,
                  health: v_29
                }, v_29.running ? v_24.gbServerStatus.lastError = "" : v_24.loadGB28181LastError();
              }
            }).catch(function () {}).then(function () {
              v_24.gbHealthLoading = !1;
            }));
          },
          loadGB28181LastError: function () {
            var v_33 = this;
            Object(v_4.s)({
              channelLimit: 1
            }).then(function (arg_35) {
              var v_36 = arg_35 && void 0 !== arg_35.data ? arg_35.data : arg_35;
              v_36 && 0 === v_36.code && v_36.result && (v_33.gbServerStatus.lastError = v_36.result.lastError || "");
            }).catch(function () {});
          },
          GetSystemGB28181Server: function () {
            var v_39 = this;
            this.messageShowLoad = !0, Object(v_4.q)().then(function (arg_41) {
              if (v_39.messageShowLoad = !1, arg_41 && arg_41.data && 0 === arg_41.data.code && arg_41.data.result) {
                var v_42 = arg_41.data.result,
                  v_43 = v_39.gb28181Server;
                v_43.enable = !0 === v_42.enable, v_43.sipIp = v_42.sipIp || "0.0.0.0", v_43.sipPort = v_42.sipPort || 5060, v_43.serverId = v_42.serverId || "", v_43.realm = v_42.realm || "", v_43.username = v_42.username || "", v_43.password = v_42.password || "", v_43.mediaIp = v_42.mediaIp || "", v_43.mediaPortStart = v_42.mediaPortStart || 58200, v_43.mediaPortEnd = v_42.mediaPortEnd || 59200, v_43.inviteMode = v_42.inviteMode || "ondemand", v_43.registerExpire = v_42.registerExpire || 3600, v_43.keepaliveFactor = v_42.keepaliveFactor || 3, v_43.recordEnable = !0 === v_42.recordEnable, v_43.httpFlvPrefix = v_42.httpFlvPrefix || "/gb28181/hdl/", v_43.sipTransport = v_42.sipTransport || "both", v_43.sipVersion = v_42.sipVersion || "auto", v_43.replayGuard = !1 !== v_42.replayGuard, v_39.allowIpsText = Array.isArray(v_42.allowIps) ? v_42.allowIps.join(", ") : "", v_43.mediaTransport = v_42.mediaTransport || "AUTO", v_43.audioEnable = !1 !== v_42.audioEnable, v_43.gopCache = !1 !== v_42.gopCache, v_43.wsEnable = !0 === v_42.wsEnable, v_43.hlosEnable = !0 === v_42.hlosEnable, v_43.rtmpEnable = !0 === v_42.rtmpEnable, v_43.webrtcEnable = !0 === v_42.webrtcEnable, v_43.rtmpListenAddr = v_42.rtmpListenAddr || "", v_43.playTokenTTL = v_42.playTokenTTL || 0, v_43.playTokenSecret = v_42.playTokenSecret || "", v_43.persistPath = v_42.persistPath || "./conf/gb28181Server.persist.json", v_43.traceEnable = !0 === v_42.traceEnable, v_43.logEnable = !1 !== v_42.logEnable, v_43.recordPlan = !0 === v_42.recordPlan, v_43.recordRetainDay = v_42.recordRetainDay || 7, v_43.controlAckWait = v_42.controlAckWait || 5;
                var v_44 = v_42.cascade || {};
                v_43.cascade = {
                  enable: !0 === v_44.enable,
                  name: v_44.name || "",
                  manufacturer: v_44.manufacturer || "",
                  parentId: v_44.parentId || "",
                  parentIp: v_44.parentIp || "",
                  parentPort: v_44.parentPort || 5060,
                  serverId: v_44.serverId || "",
                  realm: v_44.realm || "",
                  username: v_44.username || "",
                  password: v_44.password || "",
                  catalogCycle: v_44.catalogCycle || 60
                };
              } else arg_41 && arg_41.data && arg_41.data.result && v_39.$message.error(String(arg_41.data.result), 5);
            }).catch(function (arg_49) {
              v_39.messageShowLoad = !1, v_39.$message.error(v_39.$t("loginPage.serverError"), 3);
            });
          },
          SaveSystemGB28181Server: function () {
            var v_51 = this,
              v_52 = v_51.gb28181Server,
              v_53 = v_52.cascade;
            if (v_53.enable) {
              var v_54 = function (arg_61, arg_62) {
                return new RegExp("^\\d{" + arg_62 + "}$").test(arg_61 || "");
              };
              if (!(v_54(v_53.parentId, 20) && v_54(v_53.serverId, 20) && v_54(v_53.realm, 10) && v_53.parentIp)) return void v_51.$message.error(v_51.$t("SystemParams.GB28181Server.CascadeInvalid"), 5);
            }
            var v_55 = {
              enable: v_52.enable,
              sipIp: v_52.sipIp,
              sipPort: parseInt(v_52.sipPort),
              serverId: v_52.serverId,
              realm: v_52.realm,
              username: v_52.username,
              password: v_52.password,
              mediaIp: v_52.mediaIp,
              mediaPortStart: parseInt(v_52.mediaPortStart),
              mediaPortEnd: parseInt(v_52.mediaPortEnd),
              inviteMode: v_52.inviteMode,
              registerExpire: parseInt(v_52.registerExpire),
              keepaliveFactor: parseInt(v_52.keepaliveFactor),
              recordEnable: v_52.recordEnable,
              httpFlvPrefix: v_52.httpFlvPrefix,
              sipTransport: v_52.sipTransport,
              sipVersion: v_52.sipVersion,
              replayGuard: v_52.replayGuard,
              allowIps: (v_51.allowIpsText || "").split(/[,，\s]+/).filter(Boolean),
              mediaTransport: v_52.mediaTransport,
              audioEnable: v_52.audioEnable,
              gopCache: v_52.gopCache,
              wsEnable: v_52.wsEnable,
              hlosEnable: v_52.hlosEnable,
              rtmpEnable: v_52.rtmpEnable,
              webrtcEnable: v_52.webrtcEnable,
              rtmpListenAddr: v_52.rtmpListenAddr,
              playTokenTTL: parseInt(v_52.playTokenTTL) || 0,
              playTokenSecret: v_52.playTokenSecret,
              persistPath: v_52.persistPath,
              traceEnable: v_52.traceEnable,
              logEnable: v_52.logEnable,
              recordPlan: v_52.recordPlan,
              recordRetainDay: parseInt(v_52.recordRetainDay) || 7,
              controlAckWait: parseInt(v_52.controlAckWait) || 5,
              cascade: {
                enable: v_53.enable,
                name: v_53.name || "",
                manufacturer: v_53.manufacturer || "",
                parentId: v_53.parentId,
                parentIp: v_53.parentIp,
                parentPort: parseInt(v_53.parentPort),
                serverId: v_53.serverId,
                realm: v_53.realm,
                username: v_53.username,
                password: v_53.password,
                catalogCycle: parseInt(v_53.catalogCycle)
              }
            };
            this.messageShowLoad = !0, Object(v_4.N)(v_55).then(function (arg_65) {
              if (v_51.messageShowLoad = !1, arg_65 && arg_65.data && 0 === arg_65.data.code) v_51.$message.success(v_51.$t("NetWork.SystemNetwork.SaveSuccess"), 3), v_51.loadGB28181ServerStatus();else {
                var v_66 = arg_65 && arg_65.data && arg_65.data.result ? arg_65.data.result : "";
                v_51.$message.error(v_66 || v_51.$t("NetWork.SystemNetwork.SaveFailed"), 5);
              }
            }).catch(function (arg_69) {
              v_51.messageShowLoad = !1, v_51.$message.error(v_51.$t("loginPage.serverError"), 3);
            });
          }
        }
      },
      v_6 = (arg_3("8f8b"), arg_3("2877")),
      v_7 = Object(v_6.a)(v_5, function () {
        var v_71 = this,
          v_72 = v_71._self._c;
        return v_72("a-card", [v_72("a-spin", {
          attrs: {
            spinning: v_71.messageShowLoad
          }
        }, [v_72("a-tabs", {
          attrs: {
            "default-active-key": "basic",
            size: "large"
          }
        }, [v_72("a-tab-pane", {
          key: "basic"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabBasic")))]), v_72("a-form", {
          staticClass: "gb28181-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.Enable")
          }
        }, [v_72("a-switch", {
          attrs: {
            "checked-children": v_71.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_71.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_71.gb28181Server.enable,
            callback: function (arg_75) {
              v_71.$set(v_71.gb28181Server, "enable", arg_75);
            },
            expression: "gb28181Server.enable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.EnableTip")
          }
        }, [v_72("span", {
          staticStyle: {
            color: "#999"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.EnableTipDesc")))])]), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.SIPIP")
          }
        }, [v_72("a-input", {
          model: {
            value: v_71.gb28181Server.sipIp,
            callback: function (arg_77) {
              v_71.$set(v_71.gb28181Server, "sipIp", arg_77);
            },
            expression: "gb28181Server.sipIp"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.SIPPort")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          },
          model: {
            value: v_71.gb28181Server.sipPort,
            callback: function (arg_79) {
              v_71.$set(v_71.gb28181Server, "sipPort", arg_79);
            },
            expression: "gb28181Server.sipPort"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.ServerID")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.ServerIDTip")
          },
          model: {
            value: v_71.gb28181Server.serverId,
            callback: function (arg_81) {
              v_71.$set(v_71.gb28181Server, "serverId", arg_81);
            },
            expression: "gb28181Server.serverId"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.Realm")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.RealmTip")
          },
          model: {
            value: v_71.gb28181Server.realm,
            callback: function (arg_83) {
              v_71.$set(v_71.gb28181Server, "realm", arg_83);
            },
            expression: "gb28181Server.realm"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.UserName")
          }
        }, [v_72("a-input", {
          model: {
            value: v_71.gb28181Server.username,
            callback: function (arg_85) {
              v_71.$set(v_71.gb28181Server, "username", arg_85);
            },
            expression: "gb28181Server.username"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.Password")
          }
        }, [v_72("a-input", {
          attrs: {
            type: "password"
          },
          model: {
            value: v_71.gb28181Server.password,
            callback: function (arg_87) {
              v_71.$set(v_71.gb28181Server, "password", arg_87);
            },
            expression: "gb28181Server.password"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.RegisterExpire")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 60
          },
          model: {
            value: v_71.gb28181Server.registerExpire,
            callback: function (arg_89) {
              v_71.$set(v_71.gb28181Server, "registerExpire", arg_89);
            },
            expression: "gb28181Server.registerExpire"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.KeepaliveFactor")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 10
          },
          model: {
            value: v_71.gb28181Server.keepaliveFactor,
            callback: function (arg_91) {
              v_71.$set(v_71.gb28181Server, "keepaliveFactor", arg_91);
            },
            expression: "gb28181Server.keepaliveFactor"
          }
        })], 1)], 1)], 1), v_72("a-tab-pane", {
          key: "media"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabMedia")))]), v_72("a-form", {
          staticClass: "gb28181-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.MediaIP")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.MediaIPTip")
          },
          model: {
            value: v_71.gb28181Server.mediaIp,
            callback: function (arg_93) {
              v_71.$set(v_71.gb28181Server, "mediaIp", arg_93);
            },
            expression: "gb28181Server.mediaIp"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.MediaPortRange")
          }
        }, [v_72("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_72("a-col", {
          attrs: {
            span: 11
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          },
          model: {
            value: v_71.gb28181Server.mediaPortStart,
            callback: function (arg_95) {
              v_71.$set(v_71.gb28181Server, "mediaPortStart", arg_95);
            },
            expression: "gb28181Server.mediaPortStart"
          }
        })], 1), v_72("a-col", {
          staticStyle: {
            "text-align": "center"
          },
          attrs: {
            span: 2
          }
        }, [v_71._v("~")]), v_72("a-col", {
          attrs: {
            span: 11
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          },
          model: {
            value: v_71.gb28181Server.mediaPortEnd,
            callback: function (arg_97) {
              v_71.$set(v_71.gb28181Server, "mediaPortEnd", arg_97);
            },
            expression: "gb28181Server.mediaPortEnd"
          }
        })], 1)], 1)], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.InviteMode")
          }
        }, [v_72("a-select", {
          model: {
            value: v_71.gb28181Server.inviteMode,
            callback: function (arg_99) {
              v_71.$set(v_71.gb28181Server, "inviteMode", arg_99);
            },
            expression: "gb28181Server.inviteMode"
          }
        }, [v_72("a-select-option", {
          attrs: {
            value: "ondemand"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.InviteOnDemand")))]), v_72("a-select-option", {
          attrs: {
            value: "auto"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.InviteAuto")))])], 1)], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.HTTPFLVPrefix")
          }
        }, [v_72("a-input", {
          model: {
            value: v_71.gb28181Server.httpFlvPrefix,
            callback: function (arg_101) {
              v_71.$set(v_71.gb28181Server, "httpFlvPrefix", arg_101);
            },
            expression: "gb28181Server.httpFlvPrefix"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.RecordEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.recordEnable,
            callback: function (arg_103) {
              v_71.$set(v_71.gb28181Server, "recordEnable", arg_103);
            },
            expression: "gb28181Server.recordEnable"
          }
        })], 1)], 1)], 1), v_72("a-tab-pane", {
          key: "compat"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabCompat")))]), v_72("a-form", {
          staticClass: "gb28181-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.SIPTransport")
          }
        }, [v_72("a-select", {
          model: {
            value: v_71.gb28181Server.sipTransport,
            callback: function (arg_105) {
              v_71.$set(v_71.gb28181Server, "sipTransport", arg_105);
            },
            expression: "gb28181Server.sipTransport"
          }
        }, [v_72("a-select-option", {
          attrs: {
            value: "both"
          }
        }, [v_71._v("UDP + TCP")]), v_72("a-select-option", {
          attrs: {
            value: "udp"
          }
        }, [v_71._v("UDP")]), v_72("a-select-option", {
          attrs: {
            value: "tcp"
          }
        }, [v_71._v("TCP")])], 1)], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.SIPVersion")
          }
        }, [v_72("a-select", {
          model: {
            value: v_71.gb28181Server.sipVersion,
            callback: function (arg_107) {
              v_71.$set(v_71.gb28181Server, "sipVersion", arg_107);
            },
            expression: "gb28181Server.sipVersion"
          }
        }, [v_72("a-select-option", {
          attrs: {
            value: "auto"
          }
        }, [v_71._v("Auto")]), v_72("a-select-option", {
          attrs: {
            value: "2016"
          }
        }, [v_71._v("GB/T 28181-2016")]), v_72("a-select-option", {
          attrs: {
            value: "2022"
          }
        }, [v_71._v("GB/T 28181-2022")])], 1)], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.ReplayGuard")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.replayGuard,
            callback: function (arg_109) {
              v_71.$set(v_71.gb28181Server, "replayGuard", arg_109);
            },
            expression: "gb28181Server.replayGuard"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.AllowIPs")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.AllowIPsTip")
          },
          model: {
            value: v_71.allowIpsText,
            callback: function (arg_111) {
              v_71.allowIpsText = arg_111;
            },
            expression: "allowIpsText"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.MediaTransport")
          }
        }, [v_72("a-select", {
          model: {
            value: v_71.gb28181Server.mediaTransport,
            callback: function (arg_113) {
              v_71.$set(v_71.gb28181Server, "mediaTransport", arg_113);
            },
            expression: "gb28181Server.mediaTransport"
          }
        }, [v_72("a-select-option", {
          attrs: {
            value: "AUTO"
          }
        }, [v_71._v("AUTO")]), v_72("a-select-option", {
          attrs: {
            value: "UDP"
          }
        }, [v_71._v("UDP")]), v_72("a-select-option", {
          attrs: {
            value: "TCP-PASSIVE"
          }
        }, [v_71._v("TCP-PASSIVE")]), v_72("a-select-option", {
          attrs: {
            value: "TCP-ACTIVE"
          }
        }, [v_71._v("TCP-ACTIVE")])], 1)], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.AudioEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.audioEnable,
            callback: function (arg_115) {
              v_71.$set(v_71.gb28181Server, "audioEnable", arg_115);
            },
            expression: "gb28181Server.audioEnable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.GOPCache")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.gopCache,
            callback: function (arg_117) {
              v_71.$set(v_71.gb28181Server, "gopCache", arg_117);
            },
            expression: "gb28181Server.gopCache"
          }
        })], 1)], 1)], 1), v_72("a-tab-pane", {
          key: "outputs"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabOutputs")))]), v_72("a-form", {
          staticClass: "gb28181-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.WSEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.wsEnable,
            callback: function (arg_119) {
              v_71.$set(v_71.gb28181Server, "wsEnable", arg_119);
            },
            expression: "gb28181Server.wsEnable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.HLOSEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.hlosEnable,
            callback: function (arg_121) {
              v_71.$set(v_71.gb28181Server, "hlosEnable", arg_121);
            },
            expression: "gb28181Server.hlosEnable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.RTMPEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.rtmpEnable,
            callback: function (arg_123) {
              v_71.$set(v_71.gb28181Server, "rtmpEnable", arg_123);
            },
            expression: "gb28181Server.rtmpEnable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.WebRTCEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.webrtcEnable,
            callback: function (arg_125) {
              v_71.$set(v_71.gb28181Server, "webrtcEnable", arg_125);
            },
            expression: "gb28181Server.webrtcEnable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.RTMPListenAddr")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: ":1935"
          },
          model: {
            value: v_71.gb28181Server.rtmpListenAddr,
            callback: function (arg_127) {
              v_71.$set(v_71.gb28181Server, "rtmpListenAddr", arg_127);
            },
            expression: "gb28181Server.rtmpListenAddr"
          }
        })], 1), v_72("a-divider", {
          attrs: {
            orientation: "left"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.GroupToken")))]), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.PlayTokenTTL")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 0
          },
          model: {
            value: v_71.gb28181Server.playTokenTTL,
            callback: function (arg_129) {
              v_71.$set(v_71.gb28181Server, "playTokenTTL", arg_129);
            },
            expression: "gb28181Server.playTokenTTL"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.PlayTokenSecret")
          }
        }, [v_72("a-input", {
          attrs: {
            type: "password"
          },
          model: {
            value: v_71.gb28181Server.playTokenSecret,
            callback: function (arg_131) {
              v_71.$set(v_71.gb28181Server, "playTokenSecret", arg_131);
            },
            expression: "gb28181Server.playTokenSecret"
          }
        })], 1)], 1)], 1), v_72("a-tab-pane", {
          key: "ops"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabOps")))]), v_72("a-form", {
          staticClass: "gb28181-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.PersistPath")
          }
        }, [v_72("a-input", {
          model: {
            value: v_71.gb28181Server.persistPath,
            callback: function (arg_133) {
              v_71.$set(v_71.gb28181Server, "persistPath", arg_133);
            },
            expression: "gb28181Server.persistPath"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.TraceEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.traceEnable,
            callback: function (arg_135) {
              v_71.$set(v_71.gb28181Server, "traceEnable", arg_135);
            },
            expression: "gb28181Server.traceEnable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.LogEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.logEnable,
            callback: function (arg_137) {
              v_71.$set(v_71.gb28181Server, "logEnable", arg_137);
            },
            expression: "gb28181Server.logEnable"
          }
        }), v_72("span", {
          staticStyle: {
            "margin-left": "8px",
            color: "#999"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.LogEnableTip")))])], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.RecordPlan")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.recordPlan,
            callback: function (arg_139) {
              v_71.$set(v_71.gb28181Server, "recordPlan", arg_139);
            },
            expression: "gb28181Server.recordPlan"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.RecordRetainDay")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1
          },
          model: {
            value: v_71.gb28181Server.recordRetainDay,
            callback: function (arg_141) {
              v_71.$set(v_71.gb28181Server, "recordRetainDay", arg_141);
            },
            expression: "gb28181Server.recordRetainDay"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.ControlAckWait")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1
          },
          model: {
            value: v_71.gb28181Server.controlAckWait,
            callback: function (arg_143) {
              v_71.$set(v_71.gb28181Server, "controlAckWait", arg_143);
            },
            expression: "gb28181Server.controlAckWait"
          }
        })], 1)], 1)], 1), v_72("a-tab-pane", {
          key: "cascade"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabCascade")))]), v_72("a-form", {
          staticClass: "gb28181-form",
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadeEnable")
          }
        }, [v_72("a-switch", {
          model: {
            value: v_71.gb28181Server.cascade.enable,
            callback: function (arg_145) {
              v_71.$set(v_71.gb28181Server.cascade, "enable", arg_145);
            },
            expression: "gb28181Server.cascade.enable"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadeName")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.CascadeNameTip")
          },
          model: {
            value: v_71.gb28181Server.cascade.name,
            callback: function (arg_147) {
              v_71.$set(v_71.gb28181Server.cascade, "name", arg_147);
            },
            expression: "gb28181Server.cascade.name"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadeManufacturer")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.CascadeManufacturerTip")
          },
          model: {
            value: v_71.gb28181Server.cascade.manufacturer,
            callback: function (arg_149) {
              v_71.$set(v_71.gb28181Server.cascade, "manufacturer", arg_149);
            },
            expression: "gb28181Server.cascade.manufacturer"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.ParentID")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.TwentyDigits")
          },
          model: {
            value: v_71.gb28181Server.cascade.parentId,
            callback: function (arg_151) {
              v_71.$set(v_71.gb28181Server.cascade, "parentId", arg_151);
            },
            expression: "gb28181Server.cascade.parentId"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.ParentAddr")
          }
        }, [v_72("a-row", {
          attrs: {
            gutter: 8
          }
        }, [v_72("a-col", {
          attrs: {
            span: 16
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.ParentIPTip")
          },
          model: {
            value: v_71.gb28181Server.cascade.parentIp,
            callback: function (arg_153) {
              v_71.$set(v_71.gb28181Server.cascade, "parentIp", arg_153);
            },
            expression: "gb28181Server.cascade.parentIp"
          }
        })], 1), v_72("a-col", {
          attrs: {
            span: 8
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 1,
            max: 65535
          },
          model: {
            value: v_71.gb28181Server.cascade.parentPort,
            callback: function (arg_155) {
              v_71.$set(v_71.gb28181Server.cascade, "parentPort", arg_155);
            },
            expression: "gb28181Server.cascade.parentPort"
          }
        })], 1)], 1)], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadeServerID")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.TwentyDigits")
          },
          model: {
            value: v_71.gb28181Server.cascade.serverId,
            callback: function (arg_157) {
              v_71.$set(v_71.gb28181Server.cascade, "serverId", arg_157);
            },
            expression: "gb28181Server.cascade.serverId"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadeRealm")
          }
        }, [v_72("a-input", {
          attrs: {
            placeholder: v_71.$t("SystemParams.GB28181Server.TenDigits")
          },
          model: {
            value: v_71.gb28181Server.cascade.realm,
            callback: function (arg_159) {
              v_71.$set(v_71.gb28181Server.cascade, "realm", arg_159);
            },
            expression: "gb28181Server.cascade.realm"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadeUserName")
          }
        }, [v_72("a-input", {
          model: {
            value: v_71.gb28181Server.cascade.username,
            callback: function (arg_161) {
              v_71.$set(v_71.gb28181Server.cascade, "username", arg_161);
            },
            expression: "gb28181Server.cascade.username"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CascadePassword")
          }
        }, [v_72("a-input", {
          attrs: {
            type: "password"
          },
          model: {
            value: v_71.gb28181Server.cascade.password,
            callback: function (arg_163) {
              v_71.$set(v_71.gb28181Server.cascade, "password", arg_163);
            },
            expression: "gb28181Server.cascade.password"
          }
        })], 1), v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": v_71.wrapperCol,
            label: v_71.$t("SystemParams.GB28181Server.CatalogCycle")
          }
        }, [v_72("a-input-number", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            min: 10
          },
          model: {
            value: v_71.gb28181Server.cascade.catalogCycle,
            callback: function (arg_165) {
              v_71.$set(v_71.gb28181Server.cascade, "catalogCycle", arg_165);
            },
            expression: "gb28181Server.cascade.catalogCycle"
          }
        })], 1)], 1)], 1), v_72("a-tab-pane", {
          key: "status"
        }, [v_72("span", {
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.TabStatus")))]), v_72("div", {
          staticClass: "gb28181-form"
        }, [v_72("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_72("a-form-item", {
          attrs: {
            "label-col": v_71.labelCol,
            "wrapper-col": {
              span: 20
            },
            label: v_71.$t("SystemParams.GB28181Server.Status")
          }
        }, [v_72("a-tag", {
          attrs: {
            color: v_71.gbServerStatus.running ? "green" : "red"
          }
        }, [v_71._v(" " + v_71._s(v_71.gbServerStatus.running ? v_71.$t("SystemParams.GB28181Server.Running") : v_71.$t("SystemParams.GB28181Server.Stopped")) + " ")]), v_72("span", {
          staticStyle: {
            "margin-left": "12px"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.OnlineDevices")) + ": " + v_71._s(v_71.health.onlineDevices || 0) + " / " + v_71._s(v_71.health.totalDevices || 0))]), !v_71.gbServerStatus.running && v_71.gbServerStatus.lastError ? v_72("div", {
          staticStyle: {
            color: "#f5222d",
            "margin-top": "4px"
          }
        }, [v_71._v(" " + v_71._s(v_71.$t("SystemParams.GB28181Server.StartError")) + ": " + v_71._s(v_71.gbServerStatus.lastError) + " ")]) : v_71._e(), v_72("div", {
          staticStyle: {
            color: "#999",
            "margin-top": "4px"
          }
        }, [v_71._v(" " + v_71._s(v_71.$t("SystemParams.GB28181Server.HealthSummary")) + ": " + v_71._s(v_71.health.sipAddr || "-") + " (" + v_71._s(v_71.health.sipProtocol || "-") + ") · " + v_71._s(v_71.$t("SystemParams.GB28181Server.ActiveSessions")) + ": " + v_71._s(v_71.health.activeSessions || 0) + " · " + v_71._s(v_71.$t("SystemParams.GB28181Server.Streams")) + ": " + v_71._s((v_71.health.streams || []).length) + " · " + v_71._s(v_71.$t("SystemParams.GB28181Server.CascadeStatus")) + ": " + v_71._s(v_71.cascadeState) + " ")]), v_71.health.cascade && v_71.health.cascade.lastError ? v_72("div", {
          staticStyle: {
            color: "#f5222d",
            "margin-top": "4px"
          }
        }, [v_71._v(" " + v_71._s(v_71.$t("SystemParams.GB28181Server.CascadeError")) + ": " + v_71._s(v_71.health.cascade.lastError) + " ")]) : v_71._e()], 1)], 1), v_72("div", {
          staticStyle: {
            color: "#999",
            "margin-top": "8px"
          }
        }, [v_71._v(v_71._s(v_71.$t("SystemParams.GB28181Server.StatusTip")))])], 1)])], 1), v_72("a-divider", {
          staticStyle: {
            margin: "12px 0"
          }
        }), v_72("div", {
          staticClass: "gb28181-form",
          staticStyle: {
            "padding-top": "0"
          }
        }, [v_72("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_71.SaveSystemGB28181Server
          }
        }, [v_71._v(" " + v_71._s(v_71.$t("AlarmTips.Save")) + " ")])], 1)], 1)], 1);
      }, [], !1, null, "88d6c7ca", null);
    arg_2.default = v_7.exports;
  },
  "8f8b": function (arg_167, arg_168, arg_169) {
    'use strict';

    arg_169("f2e5");
  },
  f2e5: function (arg_173, arg_174, arg_175) {}
}]);