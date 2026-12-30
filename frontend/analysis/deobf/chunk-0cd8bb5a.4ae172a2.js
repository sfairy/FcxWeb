(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-0cd8bb5a"], {
  "57b7": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("a15b"), arg_3("b0c0"), arg_3("e9c4"), arg_3("d3b7");
    var v_4 = arg_3("1d40"),
      v_5 = arg_3("cadb"),
      v_6 = arg_3("c1df"),
      v_7 = arg_3.n(v_6),
      v_8 = (arg_3("5c3a"), arg_3("e1d3"), arg_3("90ea"), {
        name: "SystemParams",
        i18n: arg_3("89fe"),
        data: function () {
          return {
            moment: v_7.a,
            jump: {
              enable: !0
            },
            time: {
              timeZone: "Asia/Shanghai",
              timeCheckType: !1,
              timeNTPServer: "time.windows.com",
              timeNTPPort: 123,
              timeNTPCheckTime: 1440,
              deviceTime: "",
              setDeviceTime: ""
            },
            labelCol: {
              span: 2
            },
            tabKey: "1",
            HTTPPort: 8081,
            HTTPS_Port: 0,
            HTTPSEnable: !1,
            DebugEnable: !1,
            HttpsKey: "",
            HttpsCert: "",
            WSPort: 10215,
            messageShowLoad: !1,
            IECCallTime: 0,
            mqtt: {
              isEnable: !1,
              mqttCloudPlat: 1,
              BrokerHost: "",
              BrokerPort: 1883,
              UserName: "",
              PassWord: "",
              ClientID: "",
              TLS: !1,
              certPath: "",
              SubscribeTopic: "",
              PublishTopic: ""
            },
            modbus: {
              port: 3000
            },
            gb28181: {
              enable: !1,
              localSipPort: 5061,
              serverID: "",
              realm: "",
              serverAddr: "",
              userName: "",
              password: "",
              regExpire: 3600,
              keepaliveInterval: 60,
              maxKeepaliveRetry: 3,
              transport: "udp",
              name: "",
              manufacturer: "",
              model: "",
              gbId: "",
              codePrefix: "",
              publicIp: "",
              rtpPayloadType: 96,
              owner: "",
              civilCode: "",
              address: ""
            },
            gbStatusList: [],
            gbStatusColumns: [{
              title: this.$t("SystemParams.GB28181.StatusProject"),
              dataIndex: "projectUuid"
            }, {
              title: this.$t("SystemParams.GB28181.StatusGBID"),
              dataIndex: "gbId"
            }, {
              title: this.$t("SystemParams.GB28181.StatusRegistered"),
              dataIndex: "registered",
              scopedSlots: {
                customRender: "registered"
              },
              width: 100
            }, {
              title: this.$t("SystemParams.GB28181.StatusKeepalive"),
              dataIndex: "lastKeepalive"
            }, {
              title: this.$t("SystemParams.GB28181.StatusSessions"),
              dataIndex: "sessions",
              width: 90
            }],
            gbStatusTimer: null,
            opcua: {
              publish_enable: !0,
              require_external_cert: !1,
              allow_anonymous: !1,
              allow_username: !0,
              security_policy_none: !0,
              security_policies: ["None", "Basic128Rsa15", "Basic256", "Basic256Sha256", "Aes128Sha256RsaOaep", "Aes256Sha256RsaPss"],
              message_security_modes: ["None", "Sign", "SignAndEncrypt"],
              insecure_skip_verify: !0,
              server_diagnostics: !0,
              server_name: "ismopcua",
              product_URI: "https://www.ismctl.com",
              product_name: "ISM OPC UA Publisher2034",
              manufacturer_name: "ISM",
              host: "127.0.0.1",
              port: "4841",
              cert: "conf/192.168.199.120.crt",
              key: "conf/192.168.199.120.key",
              username: "ismopcua",
              password: "ism123456"
            },
            wrapperCol: {
              span: 10
            }
          };
        },
        components: {},
        created: function () {
          var v_21 = this;
          this.GetSystemWeb(), this.loadGB28181Status(), this.gbStatusTimer = setInterval(function () {
            return v_21.loadGB28181Status();
          }, 5000);
        },
        beforeDestroy: function () {
          this.gbStatusTimer && (clearInterval(this.gbStatusTimer), this.gbStatusTimer = null);
        },
        methods: {
          loadGB28181Status: function () {
            var v_23 = this;
            Object(v_4.t)().then(function (arg_25) {
              arg_25 && 0 === arg_25.code && Array.isArray(arg_25.result) && (v_23.gbStatusList = arg_25.result);
            }).catch(function () {});
          },
          SyncLocal: function () {
            this.time.setDeviceTime = Object(v_5.a)(Date.now(), "YYYY-MM-DD HH:mm:ss");
          },
          callback: function (arg_27) {
            1 == arg_27 || 0 == arg_27 ? this.GetSystemWeb() : 2 == arg_27 ? this.GetSystemMqtt() : 3 == arg_27 ? this.GetSystemModbus() : 4 == arg_27 ? this.GetSystemIec104() : 6 == arg_27 ? this.GetSystemOpcua() : 7 == arg_27 && this.GetSystemGB28181();
          },
          GetSystemWeb: function () {
            var v_29 = this,
              v_30 = {
                DebugEnable: this.DebugEnable
              };
            this.messageShowLoad = !0, Object(v_4.E)(v_30).then(function (arg_33) {
              v_29.messageShowLoad = !1, v_29.WSPort = arg_33.data.result.wsport, v_29.HTTPPort = arg_33.data.result.httpport, v_29.HTTPS_Port = arg_33.data.result.httpsport, v_29.HTTPSEnable = arg_33.data.result.enablehttps, v_29.HttpsKey = arg_33.data.result.httpskeyfile, v_29.HttpsCert = arg_33.data.result.httpscertfile, v_29.time.deviceTime = arg_33.data.result.systemtime, v_29.time.setDeviceTime = arg_33.data.result.systemtime, v_29.time.timeCheckType = 1 == arg_33.data.result.CheckType, v_29.time.timeNTPServer = arg_33.data.result.NTPServer, v_29.time.timeNTPPort = arg_33.data.result.NTPPort, v_29.time.timeZone = arg_33.data.result.TimeZone;
            }).catch(function (arg_35) {
              v_29.messageShowLoad = !1, v_29.$message.error(v_29.$t("loginPage.serverError"), 3);
            });
          },
          GetSystemMqtt: function () {
            var v_37 = this;
            this.messageShowLoad = !0, Object(v_4.A)().then(function (arg_39) {
              v_37.messageShowLoad = !1, v_37.mqtt.isEnable = arg_39.data.result.isEnable, v_37.mqtt.BrokerHost = arg_39.data.result.BrokerHost, v_37.mqtt.BrokerPort = arg_39.data.result.BrokerPort, v_37.mqtt.UserName = arg_39.data.result.UserName, v_37.mqtt.PassWord = arg_39.data.result.PassWord, v_37.mqtt.ClientID = arg_39.data.result.ClientID, v_37.mqtt.TLS = arg_39.data.result.TLS, v_37.mqtt.certPath = arg_39.data.result.certPath, v_37.mqtt.SubscribeTopic = arg_39.data.result.SubscribeTopic, v_37.mqtt.PublishTopic = arg_39.data.result.PublishTopic;
            }).catch(function (arg_41) {
              v_37.messageShowLoad = !1, v_37.$message.error(v_37.$t("loginPage.serverError"), 3);
            });
          },
          SaveSystemWeb: function () {
            var v_43 = this,
              v_44 = {
                HTTPPort: parseInt(v_43.HTTPPort),
                WSPort: parseInt(v_43.WSPort),
                HTTPsPort: parseInt(v_43.HTTPS_Port),
                HTTPSEnable: v_43.HTTPSEnable,
                HttpsKey: v_43.HttpsKey,
                HttpsCert: v_43.HttpsCert
              };
            this.messageShowLoad = !0, Object(v_4.U)(v_44).then(function (arg_47) {
              v_43.messageShowLoad = !1, 0 == arg_47.data.code ? v_43.$message.success(v_43.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : v_43.$message.error(v_43.$t("NetWork.SystemNetwork.SaveFailed"), 3);
            }).catch(function (arg_49) {
              v_43.messageShowLoad = !1, v_43.$message.error(v_43.$t("loginPage.serverError"), 3);
            });
          },
          SaveSystemMqtt: function () {
            var v_51 = this;
            if (-1 != v_51.mqtt.SubscribeTopic.indexOf("${ClientID}") && -1 != v_51.mqtt.PublishTopic.indexOf("${ClientID}")) {
              var v_52 = {
                isEnable: v_51.mqtt.isEnable,
                BrokerHost: v_51.mqtt.BrokerHost,
                BrokerPort: parseInt(v_51.mqtt.BrokerPort),
                UserName: v_51.mqtt.UserName,
                PassWord: v_51.mqtt.PassWord,
                ClientID: v_51.mqtt.ClientID,
                TLS: v_51.mqtt.TLS,
                certPath: v_51.mqtt.certPath,
                SubscribeTopic: v_51.mqtt.SubscribeTopic,
                PublishTopic: v_51.mqtt.PublishTopic
              };
              this.messageShowLoad = !0, Object(v_4.Q)(v_52).then(function (arg_55) {
                v_51.messageShowLoad = !1, 0 == arg_55.data.code ? v_51.$message.success(v_51.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : v_51.$message.error(v_51.$t("NetWork.SystemNetwork.SaveFailed"), 3);
              }).catch(function (arg_57) {
                v_51.messageShowLoad = !1, v_51.$message.error(v_51.$t("loginPage.serverError"), 3);
              });
            } else v_51.$message.error(v_51.$t("SystemParams.Mqtt.TopicError"), 3);
          },
          GetSystemModbus: function () {
            var v_59 = this,
              v_60 = {
                DebugEnable: this.DebugEnable
              };
            this.messageShowLoad = !0, Object(v_4.z)(v_60).then(function (arg_63) {
              v_59.messageShowLoad = !1, v_59.modbus.port = arg_63.data.result.modbusServerPort;
            }).catch(function (arg_65) {
              v_59.messageShowLoad = !1, v_59.$message.error(v_59.$t("loginPage.serverError"), 3);
            });
          },
          SaveSystemModbus: function () {
            var v_67 = this,
              v_68 = {
                ModbusServerPort: parseInt(v_67.modbus.port)
              };
            this.messageShowLoad = !0, Object(v_4.P)(v_68).then(function (arg_71) {
              v_67.messageShowLoad = !1, 0 == arg_71.data.code ? v_67.$message.success(v_67.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : v_67.$message.error(v_67.$t("NetWork.SystemNetwork.SaveFailed"), 3);
            }).catch(function (arg_73) {
              v_67.messageShowLoad = !1, v_67.$message.error(v_67.$t("loginPage.serverError"), 3);
            });
          },
          GetSystemIec104: function () {
            var v_75 = this,
              v_76 = {
                DebugEnable: this.DebugEnable
              };
            this.messageShowLoad = !0, Object(v_4.z)(v_76).then(function (arg_79) {
              v_75.messageShowLoad = !1, v_75.IECCallTime = arg_79.data.result.iec104calldelaytime;
            }).catch(function (arg_81) {
              v_75.messageShowLoad = !1, v_75.$message.error(v_75.$t("loginPage.serverError"), 3);
            });
          },
          saveJumpWindows: function () {
            var v_83 = {
              enable: this.jump.enable
            };
            localStorage.setItem("JumpWindow", JSON.stringify(v_83)), this.$message.success(this.$t("AlarmTips.SaveSuccess"));
          },
          SaveSystemIec104: function () {
            var v_85 = this,
              v_86 = {
                ModbusServerPort: parseInt(v_85.modbus.port),
                iec104calldelaytime: parseInt(v_85.IECCallTime)
              };
            this.messageShowLoad = !0, Object(v_4.P)(v_86).then(function (arg_89) {
              v_85.messageShowLoad = !1, 0 == arg_89.data.code ? v_85.$message.success(v_85.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : v_85.$message.error(v_85.$t("NetWork.SystemNetwork.SaveFailed"), 3);
            }).catch(function (arg_91) {
              v_85.messageShowLoad = !1, v_85.$message.error(v_85.$t("loginPage.serverError"), 3);
            });
          },
          GetSystemOpcua: function () {
            var v_93 = this;
            this.messageShowLoad = !0, Object(v_4.C)().then(function (arg_95) {
              v_93.messageShowLoad = !1, v_93.opcua.publish_enable = arg_95.data.result.opcua_publish_enable, v_93.opcua.require_external_cert = arg_95.data.result.opcua_publish_require_external_cert, v_93.opcua.allow_anonymous = arg_95.data.result.opcua_publish_allow_anonymous, v_93.opcua.allow_username = arg_95.data.result.opcua_publish_allow_username, v_93.opcua.security_policy_none = arg_95.data.result.opcua_publish_security_policy_none, v_93.opcua.security_policies = arg_95.data.result.opcua_publish_security_policies ? arg_95.data.result.opcua_publish_security_policies.split(",") : [], v_93.opcua.message_security_modes = arg_95.data.result.opcua_publish_message_security_modes ? arg_95.data.result.opcua_publish_message_security_modes.split(",") : [], v_93.opcua.insecure_skip_verify = arg_95.data.result.opcua_publish_insecure_skip_verify, v_93.opcua.server_diagnostics = arg_95.data.result.opcua_publish_server_diagnostics, v_93.opcua.server_name = arg_95.data.result.opcua_publish_server_name, v_93.opcua.product_URI = arg_95.data.result.opcua_publish_product_URI, v_93.opcua.product_name = arg_95.data.result.opcua_publish_product_name, v_93.opcua.manufacturer_name = arg_95.data.result.opcua_publish_manufacturer_name, v_93.opcua.host = arg_95.data.result.opcua_publish_host, v_93.opcua.port = arg_95.data.result.opcua_publish_port, v_93.opcua.cert = arg_95.data.result.opcua_publish_cert, v_93.opcua.key = arg_95.data.result.opcua_publish_key, v_93.opcua.username = arg_95.data.result.opcua_publish_username, v_93.opcua.password = arg_95.data.result.opcua_publish_password;
            }).catch(function (arg_97) {
              v_93.messageShowLoad = !1, v_93.$message.error(v_93.$t("loginPage.serverError"), 3);
            });
          },
          SaveSystemOpcua: function () {
            var v_99 = this,
              v_100 = {
                opcua_publish_enable: v_99.opcua.publish_enable,
                opcua_publish_require_external_cert: v_99.opcua.require_external_cert,
                opcua_publish_allow_anonymous: v_99.opcua.allow_anonymous,
                opcua_publish_allow_username: v_99.opcua.allow_username,
                opcua_publish_security_policy_none: v_99.opcua.security_policy_none,
                opcua_publish_security_policies: Array.isArray(v_99.opcua.security_policies) ? v_99.opcua.security_policies.join(",") : v_99.opcua.security_policies,
                opcua_publish_message_security_modes: Array.isArray(v_99.opcua.message_security_modes) ? v_99.opcua.message_security_modes.join(",") : v_99.opcua.message_security_modes,
                opcua_publish_insecure_skip_verify: v_99.opcua.insecure_skip_verify,
                opcua_publish_server_diagnostics: v_99.opcua.server_diagnostics,
                opcua_publish_server_name: v_99.opcua.server_name,
                opcua_publish_product_URI: v_99.opcua.product_URI,
                opcua_publish_product_name: v_99.opcua.product_name,
                opcua_publish_manufacturer_name: v_99.opcua.manufacturer_name,
                opcua_publish_host: v_99.opcua.host,
                opcua_publish_port: v_99.opcua.port,
                opcua_publish_cert: v_99.opcua.cert,
                opcua_publish_key: v_99.opcua.key,
                opcua_publish_username: v_99.opcua.username,
                opcua_publish_password: v_99.opcua.password
              };
            this.messageShowLoad = !0, Object(v_4.S)(v_100).then(function (arg_103) {
              v_99.messageShowLoad = !1, 0 == arg_103.data.code ? v_99.$message.success(v_99.$t("NetWork.SystemNetwork.SaveSuccess"), 3) : v_99.$message.error(v_99.$t("NetWork.SystemNetwork.SaveFailed"), 3);
            }).catch(function (arg_105) {
              v_99.messageShowLoad = !1, v_99.$message.error(v_99.$t("loginPage.serverError"), 3);
            });
          },
          GetSystemGB28181: function () {
            var v_107 = this;
            this.messageShowLoad = !0, Object(v_4.o)().then(function (arg_109) {
              if (v_107.messageShowLoad = !1, 0 == arg_109.data.code && arg_109.data.result) {
                var v_110 = arg_109.data.result;
                v_107.gb28181.enable = !0 === v_110.enable, v_107.gb28181.localSipPort = v_110.localSipPort, v_107.gb28181.serverID = v_110.serverID, v_107.gb28181.realm = v_110.realm, v_107.gb28181.serverAddr = v_110.serverAddr, v_107.gb28181.userName = v_110.userName, v_107.gb28181.password = v_110.password, v_107.gb28181.regExpire = v_110.regExpire, v_107.gb28181.keepaliveInterval = v_110.keepaliveInterval, v_107.gb28181.maxKeepaliveRetry = v_110.maxKeepaliveRetry, v_107.gb28181.transport = v_110.transport, v_107.gb28181.name = v_110.name, v_107.gb28181.manufacturer = v_110.manufacturer, v_107.gb28181.model = v_110.model, v_107.gb28181.gbId = v_110.gbId, v_107.gb28181.codePrefix = v_110.codePrefix, v_107.gb28181.publicIp = v_110.publicIp || "", v_107.gb28181.rtpPayloadType = v_110.rtpPayloadType || 96, v_107.gb28181.owner = v_110.owner || "", v_107.gb28181.civilCode = v_110.civilCode || "", v_107.gb28181.address = v_110.address || "";
              }
            }).catch(function (arg_113) {
              v_107.messageShowLoad = !1, v_107.$message.error(v_107.$t("loginPage.serverError"), 3);
            });
          },
          SaveSystemGB28181: function () {
            var v_115 = this,
              v_116 = {
                enable: v_115.gb28181.enable,
                localSipPort: parseInt(v_115.gb28181.localSipPort),
                serverID: v_115.gb28181.serverID,
                realm: v_115.gb28181.realm,
                serverAddr: v_115.gb28181.serverAddr,
                userName: v_115.gb28181.userName,
                password: v_115.gb28181.password,
                regExpire: parseInt(v_115.gb28181.regExpire),
                keepaliveInterval: parseInt(v_115.gb28181.keepaliveInterval),
                maxKeepaliveRetry: parseInt(v_115.gb28181.maxKeepaliveRetry),
                transport: v_115.gb28181.transport,
                name: v_115.gb28181.name,
                manufacturer: v_115.gb28181.manufacturer,
                model: v_115.gb28181.model,
                gbId: v_115.gb28181.gbId,
                codePrefix: v_115.gb28181.codePrefix,
                publicIp: v_115.gb28181.publicIp,
                rtpPayloadType: parseInt(v_115.gb28181.rtpPayloadType),
                owner: v_115.gb28181.owner,
                civilCode: v_115.gb28181.civilCode,
                address: v_115.gb28181.address
              };
            this.messageShowLoad = !0, Object(v_4.M)(v_116).then(function (arg_119) {
              if (v_115.messageShowLoad = !1, 0 == arg_119.data.code) v_115.$message.success(v_115.$t("NetWork.SystemNetwork.SaveSuccess"), 3);else {
                var v_120 = arg_119.data && arg_119.data.result ? arg_119.data.result : "";
                v_115.$message.error(v_120 || v_115.$t("NetWork.SystemNetwork.SaveFailed"), 5);
              }
            }).catch(function (arg_123) {
              v_115.messageShowLoad = !1, v_115.$message.error(v_115.$t("loginPage.serverError"), 3);
            });
          },
          SaveSysTime: function () {
            var v_125 = this,
              v_126 = {
                TimeZone: v_125.time.timeZone,
                CheckType: v_125.time.timeCheckType ? 1 : 0,
                NTPServer: v_125.time.timeNTPServer,
                NTPPort: parseInt(v_125.time.timeNTPPort),
                NTPCheckTime: parseInt(v_125.time.timeNTPCheckTime),
                SetTime: v_125.time.setDeviceTime
              };
            this.messageShowLoad = !0, Object(v_4.T)(v_126).then(function (arg_129) {
              v_125.messageShowLoad = !1, 0 == arg_129.data.code ? (v_125.$store.state.setting.siteTimeZone = v_125.time.timeZone, Object(v_5.f)(v_125.time.timeZone), v_125.$message.success(v_125.$t("NetWork.SystemNetwork.SaveSuccess"), 3)) : v_125.$message.error(v_125.$t("NetWork.SystemNetwork.SaveFailed"), 3);
            }).catch(function (arg_131) {
              v_125.messageShowLoad = !1, v_125.$message.error(v_125.$t("loginPage.serverError"), 3);
            });
          },
          TestNtpServer: function () {
            var v_133 = this,
              v_134 = {
                NTPServer: v_133.time.timeNTPServer,
                NTPPort: parseInt(v_133.time.timeNTPPort)
              };
            this.messageShowLoad = !0, Object(v_4.Y)(v_134).then(function (arg_137) {
              v_133.messageShowLoad = !1, 0 == arg_137.data.code ? v_133.$message.success(v_133.$t("SystemParams.SystemTime.TestNtpSuccess"), 3) : v_133.$message.error(v_133.$t("SystemParams.SystemTime.TestNtpError"), 3);
            }).catch(function (arg_139) {
              v_133.messageShowLoad = !1, v_133.$message.error(v_133.$t("SystemParams.SystemTime.TestNtpError"), 3);
            });
          },
          RebootSystemFunc: function () {
            var v_141 = this;
            v_141.messageShowLoad = !0, Object(v_4.K)().then(function (arg_143) {
              0 == arg_143.data.code || -5 == arg_143.data.code ? v_141.$message.success(v_141.$t("NetWork.SystemNetwork.RebootSuccess")) : v_141.$message.error(v_141.$t("NetWork.SystemNetwork.RebootFailed"));
            }).catch(function (arg_145) {
              v_141.messageShowLoad = !1, v_141.$message.success(v_141.$t("NetWork.SystemNetwork.RebootSuccess"));
            }).finally(function (arg_147) {
              v_141.messageShowLoad = !1;
            });
          }
        }
      }),
      v_9 = (arg_3("ccf9"), arg_3("2877")),
      v_10 = Object(v_9.a)(v_8, function () {
        var v_149 = this,
          v_150 = v_149._self._c;
        return v_150("a-card", [v_150("a-spin", {
          attrs: {
            spinning: v_149.messageShowLoad
          }
        }, [v_150("a-tabs", {
          attrs: {
            "default-active-key": "0"
          },
          on: {
            change: v_149.callback
          }
        }, [v_150("a-tab-pane", {
          key: "0"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-shijian-copy"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.SystemTime.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.SystemTime.TimeZone")
          }
        }, [v_150("a-select", {
          model: {
            value: v_149.time.timeZone,
            callback: function (arg_153) {
              v_149.$set(v_149.time, "timeZone", arg_153);
            },
            expression: "time.timeZone"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "Etc/UTC"
          }
        }, [v_149._v("Etc/UTC")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Shanghai"
          }
        }, [v_149._v("Asia/Shanghai")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Tokyo"
          }
        }, [v_149._v("Asia/Tokyo")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Kolkata"
          }
        }, [v_149._v("Asia/Kolkata")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Dubai"
          }
        }, [v_149._v("Asia/Dubai")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Singapore"
          }
        }, [v_149._v("Asia/Singapore")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Bangkok"
          }
        }, [v_149._v("Asia/Bangkok")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/London"
          }
        }, [v_149._v("Europe/London")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Paris"
          }
        }, [v_149._v("Europe/Paris")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Berlin"
          }
        }, [v_149._v("Europe/Berlin")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Moscow"
          }
        }, [v_149._v("Europe/Moscow")]), v_150("a-select-option", {
          attrs: {
            value: "America/New_York"
          }
        }, [v_149._v("America/New_York")]), v_150("a-select-option", {
          attrs: {
            value: "America/Chicago"
          }
        }, [v_149._v("America/Chicago")]), v_150("a-select-option", {
          attrs: {
            value: "America/Denver"
          }
        }, [v_149._v("America/Denver")]), v_150("a-select-option", {
          attrs: {
            value: "America/Los_Angeles"
          }
        }, [v_149._v("America/Los_Angeles")]), v_150("a-select-option", {
          attrs: {
            value: "America/Caracas"
          }
        }, [v_149._v("America/Caracas")]), v_150("a-select-option", {
          attrs: {
            value: "America/Argentina/Buenos_Aires"
          }
        }, [v_149._v("America/Argentina/Buenos_Aires")]), v_150("a-select-option", {
          attrs: {
            value: "Pacific/Auckland"
          }
        }, [v_149._v("Pacific/Auckland")]), v_150("a-select-option", {
          attrs: {
            value: "Pacific/Fiji"
          }
        }, [v_149._v("Pacific/Fiji")]), v_150("a-select-option", {
          attrs: {
            value: "Australia/Sydney"
          }
        }, [v_149._v("Australia/Sydney")]), v_150("a-select-option", {
          attrs: {
            value: "Atlantic/South_Georgia"
          }
        }, [v_149._v("Atlantic/South_Georgia")]), v_150("a-select-option", {
          attrs: {
            value: "Atlantic/Azores"
          }
        }, [v_149._v("Atlantic/Azores")]), v_150("a-select-option", {
          attrs: {
            value: "Africa/Cairo"
          }
        }, [v_149._v("Africa/Cairo")]), v_150("a-select-option", {
          attrs: {
            value: "Africa/Johannesburg"
          }
        }, [v_149._v("Africa/Johannesburg")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Seoul"
          }
        }, [v_149._v("Asia/Seoul")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Hong_Kong"
          }
        }, [v_149._v("Asia/Hong_Kong")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Manila"
          }
        }, [v_149._v("Asia/Manila")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Jakarta"
          }
        }, [v_149._v("Asia/Jakarta")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Tehran"
          }
        }, [v_149._v("Asia/Tehran")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Baghdad"
          }
        }, [v_149._v("Asia/Baghdad")]), v_150("a-select-option", {
          attrs: {
            value: "Asia/Riyadh"
          }
        }, [v_149._v("Asia/Riyadh")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Istanbul"
          }
        }, [v_149._v("Europe/Istanbul")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Madrid"
          }
        }, [v_149._v("Europe/Madrid")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Rome"
          }
        }, [v_149._v("Europe/Rome")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Amsterdam"
          }
        }, [v_149._v("Europe/Amsterdam")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Brussels"
          }
        }, [v_149._v("Europe/Brussels")]), v_150("a-select-option", {
          attrs: {
            value: "Europe/Zurich"
          }
        }, [v_149._v("Europe/Zurich")]), v_150("a-select-option", {
          attrs: {
            value: "America/Toronto"
          }
        }, [v_149._v("America/Toronto")]), v_150("a-select-option", {
          attrs: {
            value: "America/Vancouver"
          }
        }, [v_149._v("America/Vancouver")]), v_150("a-select-option", {
          attrs: {
            value: "America/Mexico_City"
          }
        }, [v_149._v("America/Mexico_City")]), v_150("a-select-option", {
          attrs: {
            value: "America/Sao_Paulo"
          }
        }, [v_149._v("America/Sao_Paulo")]), v_150("a-select-option", {
          attrs: {
            value: "America/Bogota"
          }
        }, [v_149._v("America/Bogota")]), v_150("a-select-option", {
          attrs: {
            value: "America/Lima"
          }
        }, [v_149._v("America/Lima")]), v_150("a-select-option", {
          attrs: {
            value: "America/Santiago"
          }
        }, [v_149._v("America/Santiago")]), v_150("a-select-option", {
          attrs: {
            value: "Pacific/Honolulu"
          }
        }, [v_149._v("Pacific/Honolulu")]), v_150("a-select-option", {
          attrs: {
            value: "Pacific/Guam"
          }
        }, [v_149._v("Pacific/Guam")]), v_150("a-select-option", {
          attrs: {
            value: "Pacific/Port_Moresby"
          }
        }, [v_149._v("Pacific/Port_Moresby")]), v_150("a-select-option", {
          attrs: {
            value: "Pacific/Tongatapu"
          }
        }, [v_149._v("Pacific/Tongatapu")]), v_150("a-select-option", {
          attrs: {
            value: "Antarctica/South_Pole"
          }
        }, [v_149._v("Antarctica/South_Pole")]), v_150("a-select-option", {
          attrs: {
            value: "Antarctica/McMurdo"
          }
        }, [v_149._v("Antarctica/McMurdo")])], 1)], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.SystemTime.DeviceTime")
          }
        }, [v_150("a-input", {
          attrs: {
            disabled: "disabled"
          },
          model: {
            value: v_149.time.deviceTime,
            callback: function (arg_155) {
              v_149.$set(v_149.time, "deviceTime", arg_155);
            },
            expression: "time.deviceTime"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.SystemTime.CheckType")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("SystemParams.SystemTime.CheckNTP"),
            "un-checked-children": v_149.$t("SystemParams.SystemTime.CheckHandle")
          },
          model: {
            value: v_149.time.timeCheckType,
            callback: function (arg_157) {
              v_149.$set(v_149.time, "timeCheckType", arg_157);
            },
            expression: "time.timeCheckType"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.SystemTime.NtpServer")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.time.timeNTPServer,
            callback: function (arg_159) {
              v_149.$set(v_149.time, "timeNTPServer", arg_159);
            },
            expression: "time.timeNTPServer"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.SystemTime.NtpPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.time.timeNTPPort,
            callback: function (arg_161) {
              v_149.$set(v_149.time, "timeNTPPort", arg_161);
            },
            expression: "time.timeNTPPort"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.SystemTime.SetTime")
          }
        }, [v_150("a-row", {
          attrs: {
            gutter: 24
          }
        }, [v_150("a-col", {
          attrs: {
            span: 18
          }
        }, [v_150("a-date-picker", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-time": "",
            defaultValue: v_149.moment(),
            valueFormat: "YYYY-MM-DD HH:mm:ss",
            format: "YYYY-MM-DD HH:mm:ss"
          },
          model: {
            value: v_149.time.setDeviceTime,
            callback: function (arg_163) {
              v_149.$set(v_149.time, "setDeviceTime", arg_163);
            },
            expression: "time.setDeviceTime"
          }
        })], 1), v_150("a-col", {
          attrs: {
            span: 4
          }
        }, [v_150("a-button", {
          on: {
            click: v_149.SyncLocal
          }
        }, [v_149._v(v_149._s(v_149.$t("SystemParams.SystemTime.SyncLocal")))])], 1)], 1)], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSysTime
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("SystemParams.SystemTime.SaveTime")) + " ")]), v_150("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "default"
          },
          on: {
            click: v_149.TestNtpServer
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("SystemParams.SystemTime.TestNtp")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "1"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-xitongshezhi"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.System.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.System.WebSocketPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.WSPort,
            callback: function (arg_165) {
              v_149.WSPort = arg_165;
            },
            expression: "WSPort"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.System.HttpPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.HTTPPort,
            callback: function (arg_167) {
              v_149.HTTPPort = arg_167;
            },
            expression: "HTTPPort"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.System.HttpsEnable")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.HTTPSEnable,
            callback: function (arg_169) {
              v_149.HTTPSEnable = arg_169;
            },
            expression: "HTTPSEnable"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.System.HttpsPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.HTTPS_Port,
            callback: function (arg_171) {
              v_149.HTTPS_Port = arg_171;
            },
            expression: "HTTPS_Port"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.System.HttpsCert")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.HttpsCert,
            callback: function (arg_173) {
              v_149.HttpsCert = arg_173;
            },
            expression: "HttpsCert"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.System.HttpsKey")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.HttpsKey,
            callback: function (arg_175) {
              v_149.HttpsKey = arg_175;
            },
            expression: "HttpsKey"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSystemWeb
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")]), v_150("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "default"
          },
          on: {
            click: v_149.RebootSystemFunc
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("NetWork.SystemNetwork.Reboot")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "2"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-mqttx"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.Mqtt.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.mqttCloudPlat")
          }
        }, [v_150("a-input", {
          attrs: {
            disabled: !0,
            value: v_149.$t("SystemParams.Mqtt.supportedBrokerOnly")
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.mqttEnable")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.mqtt.isEnable,
            callback: function (arg_177) {
              v_149.$set(v_149.mqtt, "isEnable", arg_177);
            },
            expression: "mqtt.isEnable"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.BrokerHost")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.BrokerHost,
            callback: function (arg_179) {
              v_149.$set(v_149.mqtt, "BrokerHost", arg_179);
            },
            expression: "mqtt.BrokerHost"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.BrokerPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.BrokerPort,
            callback: function (arg_181) {
              v_149.$set(v_149.mqtt, "BrokerPort", arg_181);
            },
            expression: "mqtt.BrokerPort"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.BrokerUser")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.UserName,
            callback: function (arg_183) {
              v_149.$set(v_149.mqtt, "UserName", arg_183);
            },
            expression: "mqtt.UserName"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.BrokerPassword")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.PassWord,
            callback: function (arg_185) {
              v_149.$set(v_149.mqtt, "PassWord", arg_185);
            },
            expression: "mqtt.PassWord"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.BrokerClientID")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.ClientID,
            callback: function (arg_187) {
              v_149.$set(v_149.mqtt, "ClientID", arg_187);
            },
            expression: "mqtt.ClientID"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.ttsEnable")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.mqtt.TLS,
            callback: function (arg_189) {
              v_149.$set(v_149.mqtt, "TLS", arg_189);
            },
            expression: "mqtt.TLS"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.SubscribeTopic")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.SubscribeTopic,
            callback: function (arg_191) {
              v_149.$set(v_149.mqtt, "SubscribeTopic", arg_191);
            },
            expression: "mqtt.SubscribeTopic"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Mqtt.PublishTopic")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.mqtt.PublishTopic,
            callback: function (arg_193) {
              v_149.$set(v_149.mqtt, "PublishTopic", arg_193);
            },
            expression: "mqtt.PublishTopic"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSystemMqtt
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")]), v_150("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "default"
          },
          on: {
            click: v_149.RebootSystemFunc
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("NetWork.SystemNetwork.Reboot")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "3"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-DTUkongzhiqi"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.Modbus.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Modbus.DTUPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.modbus.port,
            callback: function (arg_195) {
              v_149.$set(v_149.modbus, "port", arg_195);
            },
            expression: "modbus.port"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSystemModbus
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")]), v_150("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "default"
          },
          on: {
            click: v_149.RebootSystemFunc
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("NetWork.SystemNetwork.Reboot")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "4"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-zhaohuan"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.IEC104.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.IEC104.CallTime")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.IECCallTime,
            callback: function (arg_197) {
              v_149.IECCallTime = arg_197;
            },
            expression: "IECCallTime"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSystemIec104
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")]), v_150("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "default"
          },
          on: {
            click: v_149.RebootSystemFunc
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("NetWork.SystemNetwork.Reboot")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "5"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-tiaozhuanjiedian"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.PageJump.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.PageJump.jump")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("SystemParams.PageJump.jumpEnable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.jump.enable,
            callback: function (arg_199) {
              v_149.$set(v_149.jump, "enable", arg_199);
            },
            expression: "jump.enable"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.saveJumpWindows
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "6"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-opcUa"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.Opcua.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.publish_enable")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.publish_enable,
            callback: function (arg_201) {
              v_149.$set(v_149.opcua, "publish_enable", arg_201);
            },
            expression: "opcua.publish_enable"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.require_external_cert")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.require_external_cert,
            callback: function (arg_203) {
              v_149.$set(v_149.opcua, "require_external_cert", arg_203);
            },
            expression: "opcua.require_external_cert"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.allow_anonymous")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.allow_anonymous,
            callback: function (arg_205) {
              v_149.$set(v_149.opcua, "allow_anonymous", arg_205);
            },
            expression: "opcua.allow_anonymous"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.allow_username")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.allow_username,
            callback: function (arg_207) {
              v_149.$set(v_149.opcua, "allow_username", arg_207);
            },
            expression: "opcua.allow_username"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.security_policy_none")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.security_policy_none,
            callback: function (arg_209) {
              v_149.$set(v_149.opcua, "security_policy_none", arg_209);
            },
            expression: "opcua.security_policy_none"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.security_policies")
          }
        }, [v_150("a-select", {
          attrs: {
            mode: "multiple",
            placeholder: v_149.$t("SystemParams.Opcua.select_policies")
          },
          model: {
            value: v_149.opcua.security_policies,
            callback: function (arg_211) {
              v_149.$set(v_149.opcua, "security_policies", arg_211);
            },
            expression: "opcua.security_policies"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "None"
          }
        }, [v_149._v("None")]), v_150("a-select-option", {
          attrs: {
            value: "Basic128Rsa15"
          }
        }, [v_149._v("Basic128Rsa15")]), v_150("a-select-option", {
          attrs: {
            value: "Basic256"
          }
        }, [v_149._v("Basic256")]), v_150("a-select-option", {
          attrs: {
            value: "Basic256Sha256"
          }
        }, [v_149._v("Basic256Sha256")]), v_150("a-select-option", {
          attrs: {
            value: "Aes128Sha256RsaOaep"
          }
        }, [v_149._v("Aes128Sha256RsaOaep")]), v_150("a-select-option", {
          attrs: {
            value: "Aes256Sha256RsaPss"
          }
        }, [v_149._v("Aes256Sha256RsaPss")])], 1)], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.message_security_modes")
          }
        }, [v_150("a-select", {
          attrs: {
            mode: "multiple",
            placeholder: v_149.$t("SystemParams.Opcua.select_modes")
          },
          model: {
            value: v_149.opcua.message_security_modes,
            callback: function (arg_213) {
              v_149.$set(v_149.opcua, "message_security_modes", arg_213);
            },
            expression: "opcua.message_security_modes"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "None"
          }
        }, [v_149._v("None")]), v_150("a-select-option", {
          attrs: {
            value: "Sign"
          }
        }, [v_149._v("Sign")]), v_150("a-select-option", {
          attrs: {
            value: "SignAndEncrypt"
          }
        }, [v_149._v("SignAndEncrypt")])], 1)], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.insecure_skip_verify")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.insecure_skip_verify,
            callback: function (arg_215) {
              v_149.$set(v_149.opcua, "insecure_skip_verify", arg_215);
            },
            expression: "opcua.insecure_skip_verify"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.server_diagnostics")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.opcua.server_diagnostics,
            callback: function (arg_217) {
              v_149.$set(v_149.opcua, "server_diagnostics", arg_217);
            },
            expression: "opcua.server_diagnostics"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.server_name")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.server_name,
            callback: function (arg_219) {
              v_149.$set(v_149.opcua, "server_name", arg_219);
            },
            expression: "opcua.server_name"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.product_URI")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.product_URI,
            callback: function (arg_221) {
              v_149.$set(v_149.opcua, "product_URI", arg_221);
            },
            expression: "opcua.product_URI"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.product_name")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.product_name,
            callback: function (arg_223) {
              v_149.$set(v_149.opcua, "product_name", arg_223);
            },
            expression: "opcua.product_name"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.manufacturer_name")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.manufacturer_name,
            callback: function (arg_225) {
              v_149.$set(v_149.opcua, "manufacturer_name", arg_225);
            },
            expression: "opcua.manufacturer_name"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.host")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.host,
            callback: function (arg_227) {
              v_149.$set(v_149.opcua, "host", arg_227);
            },
            expression: "opcua.host"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.port")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.port,
            callback: function (arg_229) {
              v_149.$set(v_149.opcua, "port", arg_229);
            },
            expression: "opcua.port"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.cert")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.cert,
            callback: function (arg_231) {
              v_149.$set(v_149.opcua, "cert", arg_231);
            },
            expression: "opcua.cert"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.key")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.key,
            callback: function (arg_233) {
              v_149.$set(v_149.opcua, "key", arg_233);
            },
            expression: "opcua.key"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.username")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.username,
            callback: function (arg_235) {
              v_149.$set(v_149.opcua, "username", arg_235);
            },
            expression: "opcua.username"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.Opcua.password")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.opcua.password,
            callback: function (arg_237) {
              v_149.$set(v_149.opcua, "password", arg_237);
            },
            expression: "opcua.password"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSystemOpcua
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")]), v_150("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "default"
          },
          on: {
            click: v_149.RebootSystemFunc
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("NetWork.SystemNetwork.Reboot")) + " ")])], 1)], 1)], 1), v_150("a-tab-pane", {
          key: "7"
        }, [v_150("span", {
          staticStyle: {
            "font-size": "20px"
          },
          attrs: {
            slot: "tab"
          },
          slot: "tab"
        }, [v_150("icon-font", {
          attrs: {
            type: "icon-shipin"
          }
        }), v_149._v(" " + v_149._s(v_149.$t("SystemParams.GB28181.title")) + " ")], 1), v_150("a-form", {
          staticStyle: {
            padding: "10px"
          },
          attrs: {
            layout: "vertical"
          }
        }, [v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.Enable")
          }
        }, [v_150("a-switch", {
          attrs: {
            "checked-children": v_149.$t("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": v_149.$t("AlarmTips.WEBSpeech.Disable")
          },
          model: {
            value: v_149.gb28181.enable,
            callback: function (arg_239) {
              v_149.$set(v_149.gb28181, "enable", arg_239);
            },
            expression: "gb28181.enable"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.EnableTip")
          }
        }, [v_150("span", {
          staticStyle: {
            color: "#999"
          }
        }, [v_149._v(v_149._s(v_149.$t("SystemParams.GB28181.EnableTipDesc")))])]), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.LocalSipPort")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.localSipPort,
            callback: function (arg_241) {
              v_149.$set(v_149.gb28181, "localSipPort", arg_241);
            },
            expression: "gb28181.localSipPort"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.ServerID")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.serverID,
            callback: function (arg_243) {
              v_149.$set(v_149.gb28181, "serverID", arg_243);
            },
            expression: "gb28181.serverID"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.Realm")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.realm,
            callback: function (arg_245) {
              v_149.$set(v_149.gb28181, "realm", arg_245);
            },
            expression: "gb28181.realm"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.ServerAddr")
          }
        }, [v_150("a-input", {
          attrs: {
            placeholder: v_149.$t("SystemParams.GB28181.ServerAddrTip")
          },
          model: {
            value: v_149.gb28181.serverAddr,
            callback: function (arg_247) {
              v_149.$set(v_149.gb28181, "serverAddr", arg_247);
            },
            expression: "gb28181.serverAddr"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.GBID")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.gbId,
            callback: function (arg_249) {
              v_149.$set(v_149.gb28181, "gbId", arg_249);
            },
            expression: "gb28181.gbId"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.UserName")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.userName,
            callback: function (arg_251) {
              v_149.$set(v_149.gb28181, "userName", arg_251);
            },
            expression: "gb28181.userName"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.Password")
          }
        }, [v_150("a-input", {
          attrs: {
            type: "password"
          },
          model: {
            value: v_149.gb28181.password,
            callback: function (arg_253) {
              v_149.$set(v_149.gb28181, "password", arg_253);
            },
            expression: "gb28181.password"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.CodePrefix")
          }
        }, [v_150("a-input", {
          attrs: {
            placeholder: v_149.$t("SystemParams.GB28181.CodePrefixTip")
          },
          model: {
            value: v_149.gb28181.codePrefix,
            callback: function (arg_255) {
              v_149.$set(v_149.gb28181, "codePrefix", arg_255);
            },
            expression: "gb28181.codePrefix"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.Transport")
          }
        }, [v_150("a-select", {
          model: {
            value: v_149.gb28181.transport,
            callback: function (arg_257) {
              v_149.$set(v_149.gb28181, "transport", arg_257);
            },
            expression: "gb28181.transport"
          }
        }, [v_150("a-select-option", {
          attrs: {
            value: "udp"
          }
        }, [v_149._v("UDP")]), v_150("a-select-option", {
          attrs: {
            value: "tcp",
            disabled: ""
          }
        }, [v_149._v("TCP（暂不支持）")])], 1)], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.RegExpire")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.regExpire,
            callback: function (arg_259) {
              v_149.$set(v_149.gb28181, "regExpire", arg_259);
            },
            expression: "gb28181.regExpire"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.KeepaliveInterval")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.keepaliveInterval,
            callback: function (arg_261) {
              v_149.$set(v_149.gb28181, "keepaliveInterval", arg_261);
            },
            expression: "gb28181.keepaliveInterval"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.MaxKeepaliveRetry")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.maxKeepaliveRetry,
            callback: function (arg_263) {
              v_149.$set(v_149.gb28181, "maxKeepaliveRetry", arg_263);
            },
            expression: "gb28181.maxKeepaliveRetry"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.PublicIP")
          }
        }, [v_150("a-input", {
          attrs: {
            placeholder: v_149.$t("SystemParams.GB28181.PublicIPTip")
          },
          model: {
            value: v_149.gb28181.publicIp,
            callback: function (arg_265) {
              v_149.$set(v_149.gb28181, "publicIp", arg_265);
            },
            expression: "gb28181.publicIp"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.RtpPayloadType")
          }
        }, [v_150("a-input-number", {
          attrs: {
            min: 0,
            max: 127
          },
          model: {
            value: v_149.gb28181.rtpPayloadType,
            callback: function (arg_267) {
              v_149.$set(v_149.gb28181, "rtpPayloadType", arg_267);
            },
            expression: "gb28181.rtpPayloadType"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.CivilCode")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.civilCode,
            callback: function (arg_269) {
              v_149.$set(v_149.gb28181, "civilCode", arg_269);
            },
            expression: "gb28181.civilCode"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": v_149.wrapperCol,
            label: v_149.$t("SystemParams.GB28181.Address")
          }
        }, [v_150("a-input", {
          model: {
            value: v_149.gb28181.address,
            callback: function (arg_271) {
              v_149.$set(v_149.gb28181, "address", arg_271);
            },
            expression: "gb28181.address"
          }
        })], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 3
            },
            "wrapper-col": {
              span: 20
            },
            label: v_149.$t("SystemParams.GB28181.Status")
          }
        }, [v_150("a-table", {
          staticStyle: {
            "margin-top": "8px"
          },
          attrs: {
            columns: v_149.gbStatusColumns,
            "data-source": v_149.gbStatusList,
            "row-key": "projectUuid",
            size: "small",
            pagination: !1
          },
          scopedSlots: v_149._u([{
            key: "registered",
            fn: function (arg_273) {
              return [v_150("a-tag", {
                attrs: {
                  color: arg_273 ? "green" : "red"
                }
              }, [v_149._v(v_149._s(arg_273 ? v_149.$t("SystemParams.GB28181.Online") : v_149.$t("SystemParams.GB28181.Offline")))])];
            }
          }])
        }), v_150("span", {
          staticStyle: {
            color: "#999"
          }
        }, [v_149._v(v_149._s(v_149.$t("SystemParams.GB28181.StatusTip")))])], 1), v_150("a-form-item", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 7
            },
            label: "    "
          }
        }, [v_150("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_149.SaveSystemGB28181
          }
        }, [v_149._v(" " + v_149._s(v_149.$t("AlarmTips.Save")) + " ")])], 1)], 1)], 1)], 1)], 1)], 1);
      }, [], !1, null, "1fa94b20", null);
    arg_2.default = v_10.exports;
  },
  9074: function (arg_275, arg_276, arg_277) {},
  ccf9: function (arg_281, arg_282, arg_283) {
    'use strict';

    arg_283("9074");
  }
}]);