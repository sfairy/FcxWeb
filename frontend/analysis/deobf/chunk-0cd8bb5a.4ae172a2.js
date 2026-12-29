var a10_0x241306 = function () {
    var _0x442293 = !![];
    return function (_0x42adc5, _0xdc33b5) {
      var _0x5d6144 = _0x442293 ? function () {
        var _0xab09c9 = a10_0x2577;
        if (_0xdc33b5) {
          var _0x4c81ca = _0xdc33b5["apply"](_0x42adc5, arguments);
          return _0xdc33b5 = null, _0x4c81ca;
        }
      } : function () {};
      return _0x442293 = ![], _0x5d6144;
    };
  }(),
  a10_0x1ef88d = a10_0x241306(this, function () {
    var _0x5b525d = a10_0x2577,
      _0x2d7908 = function () {
        var _0x3a71cd = a10_0x2577,
          _0x41f227;
        try {
          _0x41f227 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");")();
        } catch (_0x5742f7) {
          _0x41f227 = window;
        }
        return _0x41f227;
      },
      _0x49aede = _0x2d7908(),
      _0x419721 = _0x49aede["console"] = _0x49aede["console"] || {},
      _0x2054a2 = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x400aba = 0x0; _0x400aba < _0x2054a2["length"]; _0x400aba++) {
      var _0x2b65d9 = a10_0x241306["constructor"]["prototype"]["bind"](a10_0x241306),
        _0x24fda6 = _0x2054a2[_0x400aba],
        _0x4a7dbe = _0x419721[_0x24fda6] || _0x2b65d9;
      _0x2b65d9["__proto__"] = a10_0x241306["bind"](a10_0x241306), _0x2b65d9["toString"] = _0x4a7dbe["toString"]["bind"](_0x4a7dbe), _0x419721[_0x24fda6] = _0x2b65d9;
    }
  });
a10_0x1ef88d(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-0cd8bb5a"], {
  "57b7": function (_0x16fd4d, _0x4d217f, _0x43c15c) {
    'use strict';

    var _0x1a90aa = a10_0x2f40bd;
    _0x43c15c["r"](_0x4d217f), _0x43c15c("a15b"), _0x43c15c("b0c0"), _0x43c15c("e9c4"), _0x43c15c("d3b7");
    var _0xdacd5 = _0x43c15c("1d40"),
      _0x5782f5 = _0x43c15c("cadb"),
      _0x93e9f9 = _0x43c15c("c1df"),
      _0xb7225d = _0x43c15c["n"](_0x93e9f9),
      _0x5a1f32 = (_0x43c15c("5c3a"), _0x43c15c("e1d3"), _0x43c15c("90ea"), {
        "name": "SystemParams",
        "i18n": _0x43c15c("89fe"),
        "data": function () {
          var _0x4174d0 = _0x1a90aa;
          return {
            "moment": _0xb7225d["a"],
            "jump": {
              "enable": !0x0
            },
            "time": {
              "timeZone": "Asia/Shanghai",
              "timeCheckType": !0x1,
              "timeNTPServer": "time.windows.com",
              "timeNTPPort": 0x7b,
              "timeNTPCheckTime": 0x5a0,
              "deviceTime": "",
              "setDeviceTime": ""
            },
            "labelCol": {
              "span": 0x2
            },
            "tabKey": "1",
            "HTTPPort": 0x1f91,
            "HTTPS_Port": 0x0,
            "HTTPSEnable": !0x1,
            "DebugEnable": !0x1,
            "HttpsKey": "",
            "HttpsCert": "",
            "WSPort": 0x27e7,
            "messageShowLoad": !0x1,
            "IECCallTime": 0x0,
            "mqtt": {
              "isEnable": !0x1,
              "mqttCloudPlat": 0x1,
              "BrokerHost": "",
              "BrokerPort": 0x75b,
              "UserName": "",
              "PassWord": "",
              "ClientID": "",
              "TLS": !0x1,
              "certPath": "",
              "SubscribeTopic": "",
              "PublishTopic": ""
            },
            "modbus": {
              "port": 0xbb8
            },
            "gb28181": {
              "enable": !0x1,
              "localSipPort": 0x13c5,
              "serverID": "",
              "realm": "",
              "serverAddr": "",
              "userName": "",
              "password": "",
              "regExpire": 0xe10,
              "keepaliveInterval": 0x3c,
              "maxKeepaliveRetry": 0x3,
              "transport": "udp",
              "name": "",
              "manufacturer": "",
              "model": "",
              "gbId": "",
              "codePrefix": "",
              "publicIp": "",
              "rtpPayloadType": 0x60,
              "owner": "",
              "civilCode": "",
              "address": ""
            },
            "gbStatusList": [],
            "gbStatusColumns": [{
              "title": this["$t"]("SystemParams.GB28181.StatusProject"),
              "dataIndex": "projectUuid"
            }, {
              "title": this["$t"]("SystemParams.GB28181.StatusGBID"),
              "dataIndex": "gbId"
            }, {
              "title": this["$t"]("SystemParams.GB28181.StatusRegistered"),
              "dataIndex": "registered",
              "scopedSlots": {
                "customRender": "registered"
              },
              "width": 0x64
            }, {
              "title": this["$t"]("SystemParams.GB28181.StatusKeepalive"),
              "dataIndex": "lastKeepalive"
            }, {
              "title": this["$t"]("SystemParams.GB28181.StatusSessions"),
              "dataIndex": "sessions",
              "width": 0x5a
            }],
            "gbStatusTimer": null,
            "opcua": {
              "publish_enable": !0x0,
              "require_external_cert": !0x1,
              "allow_anonymous": !0x1,
              "allow_username": !0x0,
              "security_policy_none": !0x0,
              "security_policies": ["None", "Basic128Rsa15", "Basic256", "Basic256Sha256", "Aes128Sha256RsaOaep", "Aes256Sha256RsaPss"],
              "message_security_modes": ["None", "Sign", "SignAndEncrypt"],
              "insecure_skip_verify": !0x0,
              "server_diagnostics": !0x0,
              "server_name": "ismopcua",
              "product_URI": "https://www.ismctl.com",
              "product_name": "ISM OPC UA Publisher2034",
              "manufacturer_name": "ISM",
              "host": "127.0.0.1",
              "port": "4841",
              "cert": "conf/192.168.199.120.crt",
              "key": "conf/192.168.199.120.key",
              "username": "ismopcua",
              "password": "ism123456"
            },
            "wrapperCol": {
              "span": 0xa
            }
          };
        },
        "components": {},
        "created": function () {
          var _0x445b6c = _0x1a90aa,
            _0x5dd4e0 = this;
          this["GetSystemWeb"](), this["loadGB28181Status"](), this["gbStatusTimer"] = setInterval(function () {
            var _0x53ff95 = _0x445b6c;
            return _0x5dd4e0["loadGB28181Status"]();
          }, 0x1388);
        },
        "beforeDestroy": function () {
          var _0x1dc92d = _0x1a90aa;
          this["gbStatusTimer"] && (clearInterval(this["gbStatusTimer"]), this["gbStatusTimer"] = null);
        },
        "methods": {
          "loadGB28181Status": function () {
            var _0x1f7a55 = _0x1a90aa,
              _0x196328 = this;
            Object(_0xdacd5["t"])()["then"](function (_0x41f1b8) {
              var _0x1e063f = _0x1f7a55;
              _0x41f1b8 && 0x0 === _0x41f1b8["code"] && Array["isArray"](_0x41f1b8["result"]) && (_0x196328["gbStatusList"] = _0x41f1b8["result"]);
            })["catch"](function () {});
          },
          "SyncLocal": function () {
            var _0x2ba801 = _0x1a90aa;
            this["time"]["setDeviceTime"] = Object(_0x5782f5["a"])(Date["now"](), "YYYY-MM-DD HH:mm:ss");
          },
          "callback": function (_0x3741e1) {
            var _0xbf6780 = _0x1a90aa;
            0x1 == _0x3741e1 || 0x0 == _0x3741e1 ? this["GetSystemWeb"]() : 0x2 == _0x3741e1 ? this["GetSystemMqtt"]() : 0x3 == _0x3741e1 ? this["GetSystemModbus"]() : 0x4 == _0x3741e1 ? this["GetSystemIec104"]() : 0x6 == _0x3741e1 ? this["GetSystemOpcua"]() : 0x7 == _0x3741e1 && this["GetSystemGB28181"]();
          },
          "GetSystemWeb": function () {
            var _0x58b2d4 = _0x1a90aa,
              _0x35f6dc = this,
              _0x54b007 = {
                "DebugEnable": this["DebugEnable"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["E"])(_0x54b007)["then"](function (_0x358b66) {
              var _0x26f669 = _0x58b2d4;
              _0x35f6dc["messageShowLoad"] = !0x1, _0x35f6dc["WSPort"] = _0x358b66["data"]["result"]["wsport"], _0x35f6dc["HTTPPort"] = _0x358b66["data"]["result"]["httpport"], _0x35f6dc["HTTPS_Port"] = _0x358b66["data"]["result"]["httpsport"], _0x35f6dc["HTTPSEnable"] = _0x358b66["data"]["result"]["enablehttps"], _0x35f6dc["HttpsKey"] = _0x358b66["data"]["result"]["httpskeyfile"], _0x35f6dc["HttpsCert"] = _0x358b66["data"]["result"]["httpscertfile"], _0x35f6dc["time"]["deviceTime"] = _0x358b66["data"]["result"]["systemtime"], _0x35f6dc["time"]["setDeviceTime"] = _0x358b66["data"]["result"]["systemtime"], _0x35f6dc["time"]["timeCheckType"] = 0x1 == _0x358b66["data"]["result"]["CheckType"], _0x35f6dc["time"]["timeNTPServer"] = _0x358b66["data"]["result"]["NTPServer"], _0x35f6dc["time"]["timeNTPPort"] = _0x358b66["data"]["result"]["NTPPort"], _0x35f6dc["time"]["timeZone"] = _0x358b66["data"]["result"]["TimeZone"];
            })["catch"](function (_0x63b5e8) {
              var _0x4c04d7 = _0x58b2d4;
              _0x35f6dc["messageShowLoad"] = !0x1, _0x35f6dc["$message"]["error"](_0x35f6dc["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "GetSystemMqtt": function () {
            var _0x4a555c = _0x1a90aa,
              _0x276265 = this;
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["A"])()["then"](function (_0x384b51) {
              var _0xd360a6 = _0x4a555c;
              _0x276265["messageShowLoad"] = !0x1, _0x276265["mqtt"]["isEnable"] = _0x384b51["data"]["result"]["isEnable"], _0x276265["mqtt"]["BrokerHost"] = _0x384b51["data"]["result"]["BrokerHost"], _0x276265["mqtt"]["BrokerPort"] = _0x384b51["data"]["result"]["BrokerPort"], _0x276265["mqtt"]["UserName"] = _0x384b51["data"]["result"]["UserName"], _0x276265["mqtt"]["PassWord"] = _0x384b51["data"]["result"]["PassWord"], _0x276265["mqtt"]["ClientID"] = _0x384b51["data"]["result"]["ClientID"], _0x276265["mqtt"]["TLS"] = _0x384b51["data"]["result"]["TLS"], _0x276265["mqtt"]["certPath"] = _0x384b51["data"]["result"]["certPath"], _0x276265["mqtt"]["SubscribeTopic"] = _0x384b51["data"]["result"]["SubscribeTopic"], _0x276265["mqtt"]["PublishTopic"] = _0x384b51["data"]["result"]["PublishTopic"];
            })["catch"](function (_0x3fc6d0) {
              var _0x24dbd0 = _0x4a555c;
              _0x276265["messageShowLoad"] = !0x1, _0x276265["$message"]["error"](_0x276265["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSystemWeb": function () {
            var _0x305a4c = _0x1a90aa,
              _0x896208 = this,
              _0x75786d = {
                "HTTPPort": parseInt(_0x896208["HTTPPort"]),
                "WSPort": parseInt(_0x896208["WSPort"]),
                "HTTPsPort": parseInt(_0x896208["HTTPS_Port"]),
                "HTTPSEnable": _0x896208["HTTPSEnable"],
                "HttpsKey": _0x896208["HttpsKey"],
                "HttpsCert": _0x896208["HttpsCert"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["U"])(_0x75786d)["then"](function (_0x122a4f) {
              var _0x4a6803 = _0x305a4c;
              _0x896208["messageShowLoad"] = !0x1, 0x0 == _0x122a4f["data"]["code"] ? _0x896208["$message"]["success"](_0x896208["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3) : _0x896208["$message"]["error"](_0x896208["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x3);
            })["catch"](function (_0x50c952) {
              var _0x3c6536 = _0x305a4c;
              _0x896208["messageShowLoad"] = !0x1, _0x896208["$message"]["error"](_0x896208["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSystemMqtt": function () {
            var _0x5d54a7 = _0x1a90aa,
              _0x9d5011 = this;
            if (-0x1 != _0x9d5011["mqtt"]["SubscribeTopic"]["indexOf"]("${ClientID}") && -0x1 != _0x9d5011["mqtt"]["PublishTopic"]["indexOf"]("${ClientID}")) {
              var _0x30e1e3 = {
                "isEnable": _0x9d5011["mqtt"]["isEnable"],
                "BrokerHost": _0x9d5011["mqtt"]["BrokerHost"],
                "BrokerPort": parseInt(_0x9d5011["mqtt"]["BrokerPort"]),
                "UserName": _0x9d5011["mqtt"]["UserName"],
                "PassWord": _0x9d5011["mqtt"]["PassWord"],
                "ClientID": _0x9d5011["mqtt"]["ClientID"],
                "TLS": _0x9d5011["mqtt"]["TLS"],
                "certPath": _0x9d5011["mqtt"]["certPath"],
                "SubscribeTopic": _0x9d5011["mqtt"]["SubscribeTopic"],
                "PublishTopic": _0x9d5011["mqtt"]["PublishTopic"]
              };
              this["messageShowLoad"] = !0x0, Object(_0xdacd5["Q"])(_0x30e1e3)["then"](function (_0x534f07) {
                var _0x136c91 = _0x5d54a7;
                _0x9d5011["messageShowLoad"] = !0x1, 0x0 == _0x534f07["data"]["code"] ? _0x9d5011["$message"]["success"](_0x9d5011["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3) : _0x9d5011["$message"]["error"](_0x9d5011["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x3);
              })["catch"](function (_0x3ea7ea) {
                var _0x2d2fe6 = _0x5d54a7;
                _0x9d5011["messageShowLoad"] = !0x1, _0x9d5011["$message"]["error"](_0x9d5011["$t"]("loginPage.serverError"), 0x3);
              });
            } else _0x9d5011["$message"]["error"](_0x9d5011["$t"]("SystemParams.Mqtt.TopicError"), 0x3);
          },
          "GetSystemModbus": function () {
            var _0x6bac65 = _0x1a90aa,
              _0x3dc4b2 = this,
              _0x582d50 = {
                "DebugEnable": this["DebugEnable"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["z"])(_0x582d50)["then"](function (_0x38ee7d) {
              var _0x4fc778 = _0x6bac65;
              _0x3dc4b2["messageShowLoad"] = !0x1, _0x3dc4b2["modbus"]["port"] = _0x38ee7d["data"]["result"]["modbusServerPort"];
            })["catch"](function (_0xb3689b) {
              var _0x49f1e9 = _0x6bac65;
              _0x3dc4b2["messageShowLoad"] = !0x1, _0x3dc4b2["$message"]["error"](_0x3dc4b2["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSystemModbus": function () {
            var _0x418a64 = _0x1a90aa,
              _0x3d32d2 = this,
              _0x31fd50 = {
                "ModbusServerPort": parseInt(_0x3d32d2["modbus"]["port"])
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["P"])(_0x31fd50)["then"](function (_0x25647d) {
              var _0x27e16b = _0x418a64;
              _0x3d32d2["messageShowLoad"] = !0x1, 0x0 == _0x25647d["data"]["code"] ? _0x3d32d2["$message"]["success"](_0x3d32d2["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3) : _0x3d32d2["$message"]["error"](_0x3d32d2["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x3);
            })["catch"](function (_0x48ac20) {
              var _0x234425 = _0x418a64;
              _0x3d32d2["messageShowLoad"] = !0x1, _0x3d32d2["$message"]["error"](_0x3d32d2["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "GetSystemIec104": function () {
            var _0x2a1f67 = _0x1a90aa,
              _0x275fcd = this,
              _0x1cd9de = {
                "DebugEnable": this["DebugEnable"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["z"])(_0x1cd9de)["then"](function (_0x4edd38) {
              var _0x2c8beb = _0x2a1f67;
              _0x275fcd["messageShowLoad"] = !0x1, _0x275fcd["IECCallTime"] = _0x4edd38["data"]["result"]["iec104calldelaytime"];
            })["catch"](function (_0x1b15f1) {
              var _0x3b681e = _0x2a1f67;
              _0x275fcd["messageShowLoad"] = !0x1, _0x275fcd["$message"]["error"](_0x275fcd["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "saveJumpWindows": function () {
            var _0x10ac23 = _0x1a90aa,
              _0x305184 = {
                "enable": this["jump"]["enable"]
              };
            localStorage["setItem"]("JumpWindow", JSON["stringify"](_0x305184)), this["$message"]["success"](this["$t"]("AlarmTips.SaveSuccess"));
          },
          "SaveSystemIec104": function () {
            var _0x50d6ee = _0x1a90aa,
              _0x58dafc = this,
              _0x5d5597 = {
                "ModbusServerPort": parseInt(_0x58dafc["modbus"]["port"]),
                "iec104calldelaytime": parseInt(_0x58dafc["IECCallTime"])
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["P"])(_0x5d5597)["then"](function (_0x269837) {
              var _0x3d063d = _0x50d6ee;
              _0x58dafc["messageShowLoad"] = !0x1, 0x0 == _0x269837["data"]["code"] ? _0x58dafc["$message"]["success"](_0x58dafc["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3) : _0x58dafc["$message"]["error"](_0x58dafc["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x3);
            })["catch"](function (_0x3fc987) {
              var _0x3ca7d5 = _0x50d6ee;
              _0x58dafc["messageShowLoad"] = !0x1, _0x58dafc["$message"]["error"](_0x58dafc["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "GetSystemOpcua": function () {
            var _0x48791b = _0x1a90aa,
              _0x3f88e1 = this;
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["C"])()["then"](function (_0x27c2e6) {
              var _0x18de4c = _0x48791b;
              _0x3f88e1["messageShowLoad"] = !0x1, _0x3f88e1["opcua"]["publish_enable"] = _0x27c2e6["data"]["result"]["opcua_publish_enable"], _0x3f88e1["opcua"]["require_external_cert"] = _0x27c2e6["data"]["result"]["opcua_publish_require_external_cert"], _0x3f88e1["opcua"]["allow_anonymous"] = _0x27c2e6["data"]["result"]["opcua_publish_allow_anonymous"], _0x3f88e1["opcua"]["allow_username"] = _0x27c2e6["data"]["result"]["opcua_publish_allow_username"], _0x3f88e1["opcua"]["security_policy_none"] = _0x27c2e6["data"]["result"]["opcua_publish_security_policy_none"], _0x3f88e1["opcua"]["security_policies"] = _0x27c2e6["data"]["result"]["opcua_publish_security_policies"] ? _0x27c2e6["data"]["result"]["opcua_publish_security_policies"]["split"](",") : [], _0x3f88e1["opcua"]["message_security_modes"] = _0x27c2e6["data"]["result"]["opcua_publish_message_security_modes"] ? _0x27c2e6["data"]["result"]["opcua_publish_message_security_modes"]["split"](",") : [], _0x3f88e1["opcua"]["insecure_skip_verify"] = _0x27c2e6["data"]["result"]["opcua_publish_insecure_skip_verify"], _0x3f88e1["opcua"]["server_diagnostics"] = _0x27c2e6["data"]["result"]["opcua_publish_server_diagnostics"], _0x3f88e1["opcua"]["server_name"] = _0x27c2e6["data"]["result"]["opcua_publish_server_name"], _0x3f88e1["opcua"]["product_URI"] = _0x27c2e6["data"]["result"]["opcua_publish_product_URI"], _0x3f88e1["opcua"]["product_name"] = _0x27c2e6["data"]["result"]["opcua_publish_product_name"], _0x3f88e1["opcua"]["manufacturer_name"] = _0x27c2e6["data"]["result"]["opcua_publish_manufacturer_name"], _0x3f88e1["opcua"]["host"] = _0x27c2e6["data"]["result"]["opcua_publish_host"], _0x3f88e1["opcua"]["port"] = _0x27c2e6["data"]["result"]["opcua_publish_port"], _0x3f88e1["opcua"]["cert"] = _0x27c2e6["data"]["result"]["opcua_publish_cert"], _0x3f88e1["opcua"]["key"] = _0x27c2e6["data"]["result"]["opcua_publish_key"], _0x3f88e1["opcua"]["username"] = _0x27c2e6["data"]["result"]["opcua_publish_username"], _0x3f88e1["opcua"]["password"] = _0x27c2e6["data"]["result"]["opcua_publish_password"];
            })["catch"](function (_0x4a24bf) {
              var _0x3be1e4 = _0x48791b;
              _0x3f88e1["messageShowLoad"] = !0x1, _0x3f88e1["$message"]["error"](_0x3f88e1["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSystemOpcua": function () {
            var _0x2756d2 = _0x1a90aa,
              _0x167532 = this,
              _0x27d6f3 = {
                "opcua_publish_enable": _0x167532["opcua"]["publish_enable"],
                "opcua_publish_require_external_cert": _0x167532["opcua"]["require_external_cert"],
                "opcua_publish_allow_anonymous": _0x167532["opcua"]["allow_anonymous"],
                "opcua_publish_allow_username": _0x167532["opcua"]["allow_username"],
                "opcua_publish_security_policy_none": _0x167532["opcua"]["security_policy_none"],
                "opcua_publish_security_policies": Array["isArray"](_0x167532["opcua"]["security_policies"]) ? _0x167532["opcua"]["security_policies"]["join"](",") : _0x167532["opcua"]["security_policies"],
                "opcua_publish_message_security_modes": Array["isArray"](_0x167532["opcua"]["message_security_modes"]) ? _0x167532["opcua"]["message_security_modes"]["join"](",") : _0x167532["opcua"]["message_security_modes"],
                "opcua_publish_insecure_skip_verify": _0x167532["opcua"]["insecure_skip_verify"],
                "opcua_publish_server_diagnostics": _0x167532["opcua"]["server_diagnostics"],
                "opcua_publish_server_name": _0x167532["opcua"]["server_name"],
                "opcua_publish_product_URI": _0x167532["opcua"]["product_URI"],
                "opcua_publish_product_name": _0x167532["opcua"]["product_name"],
                "opcua_publish_manufacturer_name": _0x167532["opcua"]["manufacturer_name"],
                "opcua_publish_host": _0x167532["opcua"]["host"],
                "opcua_publish_port": _0x167532["opcua"]["port"],
                "opcua_publish_cert": _0x167532["opcua"]["cert"],
                "opcua_publish_key": _0x167532["opcua"]["key"],
                "opcua_publish_username": _0x167532["opcua"]["username"],
                "opcua_publish_password": _0x167532["opcua"]["password"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["S"])(_0x27d6f3)["then"](function (_0x318151) {
              var _0x590f0c = _0x2756d2;
              _0x167532["messageShowLoad"] = !0x1, 0x0 == _0x318151["data"]["code"] ? _0x167532["$message"]["success"](_0x167532["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3) : _0x167532["$message"]["error"](_0x167532["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x3);
            })["catch"](function (_0x2f0244) {
              var _0x5ef6d9 = _0x2756d2;
              _0x167532["messageShowLoad"] = !0x1, _0x167532["$message"]["error"](_0x167532["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "GetSystemGB28181": function () {
            var _0x4fcf44 = _0x1a90aa,
              _0x188ce2 = this;
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["o"])()["then"](function (_0x34b035) {
              var _0x565f0c = _0x4fcf44;
              if (_0x188ce2["messageShowLoad"] = !0x1, 0x0 == _0x34b035["data"]["code"] && _0x34b035["data"]["result"]) {
                var _0x36b5ed = _0x34b035["data"]["result"];
                _0x188ce2["gb28181"]["enable"] = !0x0 === _0x36b5ed["enable"], _0x188ce2["gb28181"]["localSipPort"] = _0x36b5ed["localSipPort"], _0x188ce2["gb28181"]["serverID"] = _0x36b5ed["serverID"], _0x188ce2["gb28181"]["realm"] = _0x36b5ed["realm"], _0x188ce2["gb28181"]["serverAddr"] = _0x36b5ed["serverAddr"], _0x188ce2["gb28181"]["userName"] = _0x36b5ed["userName"], _0x188ce2["gb28181"]["password"] = _0x36b5ed["password"], _0x188ce2["gb28181"]["regExpire"] = _0x36b5ed["regExpire"], _0x188ce2["gb28181"]["keepaliveInterval"] = _0x36b5ed["keepaliveInterval"], _0x188ce2["gb28181"]["maxKeepaliveRetry"] = _0x36b5ed["maxKeepaliveRetry"], _0x188ce2["gb28181"]["transport"] = _0x36b5ed["transport"], _0x188ce2["gb28181"]["name"] = _0x36b5ed["name"], _0x188ce2["gb28181"]["manufacturer"] = _0x36b5ed["manufacturer"], _0x188ce2["gb28181"]["model"] = _0x36b5ed["model"], _0x188ce2["gb28181"]["gbId"] = _0x36b5ed["gbId"], _0x188ce2["gb28181"]["codePrefix"] = _0x36b5ed["codePrefix"], _0x188ce2["gb28181"]["publicIp"] = _0x36b5ed["publicIp"] || "", _0x188ce2["gb28181"]["rtpPayloadType"] = _0x36b5ed["rtpPayloadType"] || 0x60, _0x188ce2["gb28181"]["owner"] = _0x36b5ed["owner"] || "", _0x188ce2["gb28181"]["civilCode"] = _0x36b5ed["civilCode"] || "", _0x188ce2["gb28181"]["address"] = _0x36b5ed["address"] || "";
              }
            })["catch"](function (_0x2cfd4b) {
              var _0x5df23a = _0x4fcf44;
              _0x188ce2["messageShowLoad"] = !0x1, _0x188ce2["$message"]["error"](_0x188ce2["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSystemGB28181": function () {
            var _0x21634a = _0x1a90aa,
              _0x8eb027 = this,
              _0x59b185 = {
                "enable": _0x8eb027["gb28181"]["enable"],
                "localSipPort": parseInt(_0x8eb027["gb28181"]["localSipPort"]),
                "serverID": _0x8eb027["gb28181"]["serverID"],
                "realm": _0x8eb027["gb28181"]["realm"],
                "serverAddr": _0x8eb027["gb28181"]["serverAddr"],
                "userName": _0x8eb027["gb28181"]["userName"],
                "password": _0x8eb027["gb28181"]["password"],
                "regExpire": parseInt(_0x8eb027["gb28181"]["regExpire"]),
                "keepaliveInterval": parseInt(_0x8eb027["gb28181"]["keepaliveInterval"]),
                "maxKeepaliveRetry": parseInt(_0x8eb027["gb28181"]["maxKeepaliveRetry"]),
                "transport": _0x8eb027["gb28181"]["transport"],
                "name": _0x8eb027["gb28181"]["name"],
                "manufacturer": _0x8eb027["gb28181"]["manufacturer"],
                "model": _0x8eb027["gb28181"]["model"],
                "gbId": _0x8eb027["gb28181"]["gbId"],
                "codePrefix": _0x8eb027["gb28181"]["codePrefix"],
                "publicIp": _0x8eb027["gb28181"]["publicIp"],
                "rtpPayloadType": parseInt(_0x8eb027["gb28181"]["rtpPayloadType"]),
                "owner": _0x8eb027["gb28181"]["owner"],
                "civilCode": _0x8eb027["gb28181"]["civilCode"],
                "address": _0x8eb027["gb28181"]["address"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["M"])(_0x59b185)["then"](function (_0x57b200) {
              var _0x40ef3e = _0x21634a;
              if (_0x8eb027["messageShowLoad"] = !0x1, 0x0 == _0x57b200["data"]["code"]) _0x8eb027["$message"]["success"](_0x8eb027["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3);else {
                var _0x375609 = _0x57b200["data"] && _0x57b200["data"]["result"] ? _0x57b200["data"]["result"] : "";
                _0x8eb027["$message"]["error"](_0x375609 || _0x8eb027["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x5);
              }
            })["catch"](function (_0x363c15) {
              var _0x1a1b74 = _0x21634a;
              _0x8eb027["messageShowLoad"] = !0x1, _0x8eb027["$message"]["error"](_0x8eb027["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "SaveSysTime": function () {
            var _0x1ff837 = _0x1a90aa,
              _0x1418ef = this,
              _0xd08f03 = {
                "TimeZone": _0x1418ef["time"]["timeZone"],
                "CheckType": _0x1418ef["time"]["timeCheckType"] ? 0x1 : 0x0,
                "NTPServer": _0x1418ef["time"]["timeNTPServer"],
                "NTPPort": parseInt(_0x1418ef["time"]["timeNTPPort"]),
                "NTPCheckTime": parseInt(_0x1418ef["time"]["timeNTPCheckTime"]),
                "SetTime": _0x1418ef["time"]["setDeviceTime"]
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["T"])(_0xd08f03)["then"](function (_0xe3ce65) {
              var _0x45fa5c = _0x1ff837;
              _0x1418ef["messageShowLoad"] = !0x1, 0x0 == _0xe3ce65["data"]["code"] ? (_0x1418ef["$store"]["state"]["setting"]["siteTimeZone"] = _0x1418ef["time"]["timeZone"], Object(_0x5782f5["f"])(_0x1418ef["time"]["timeZone"]), _0x1418ef["$message"]["success"](_0x1418ef["$t"]("NetWork.SystemNetwork.SaveSuccess"), 0x3)) : _0x1418ef["$message"]["error"](_0x1418ef["$t"]("NetWork.SystemNetwork.SaveFailed"), 0x3);
            })["catch"](function (_0x1bf717) {
              var _0x5e74aa = _0x1ff837;
              _0x1418ef["messageShowLoad"] = !0x1, _0x1418ef["$message"]["error"](_0x1418ef["$t"]("loginPage.serverError"), 0x3);
            });
          },
          "TestNtpServer": function () {
            var _0x156b9d = _0x1a90aa,
              _0x485ab3 = this,
              _0x553aee = {
                "NTPServer": _0x485ab3["time"]["timeNTPServer"],
                "NTPPort": parseInt(_0x485ab3["time"]["timeNTPPort"])
              };
            this["messageShowLoad"] = !0x0, Object(_0xdacd5["Y"])(_0x553aee)["then"](function (_0x27df2e) {
              var _0x4a01a6 = _0x156b9d;
              _0x485ab3["messageShowLoad"] = !0x1, 0x0 == _0x27df2e["data"]["code"] ? _0x485ab3["$message"]["success"](_0x485ab3["$t"]("SystemParams.SystemTime.TestNtpSuccess"), 0x3) : _0x485ab3["$message"]["error"](_0x485ab3["$t"]("SystemParams.SystemTime.TestNtpError"), 0x3);
            })["catch"](function (_0x597f45) {
              var _0x776cb8 = _0x156b9d;
              _0x485ab3["messageShowLoad"] = !0x1, _0x485ab3["$message"]["error"](_0x485ab3["$t"]("SystemParams.SystemTime.TestNtpError"), 0x3);
            });
          },
          "RebootSystemFunc": function () {
            var _0x211dfa = _0x1a90aa,
              _0xa78334 = this;
            _0xa78334["messageShowLoad"] = !0x0, Object(_0xdacd5["K"])()["then"](function (_0x47185f) {
              var _0x45d8b4 = _0x211dfa;
              0x0 == _0x47185f["data"]["code"] || -0x5 == _0x47185f["data"]["code"] ? _0xa78334["$message"]["success"](_0xa78334["$t"]("NetWork.SystemNetwork.RebootSuccess")) : _0xa78334["$message"]["error"](_0xa78334["$t"]("NetWork.SystemNetwork.RebootFailed"));
            })["catch"](function (_0x140734) {
              var _0x1299d9 = _0x211dfa;
              _0xa78334["messageShowLoad"] = !0x1, _0xa78334["$message"]["success"](_0xa78334["$t"]("NetWork.SystemNetwork.RebootSuccess"));
            })["finally"](function (_0x38547b) {
              var _0x3a3390 = _0x211dfa;
              _0xa78334["messageShowLoad"] = !0x1;
            });
          }
        }
      }),
      _0x429049 = (_0x43c15c("ccf9"), _0x43c15c("2877")),
      _0x4d48d4 = Object(_0x429049["a"])(_0x5a1f32, function () {
        var _0x17fb6c = _0x1a90aa,
          _0x1a9864 = this,
          _0x458f51 = _0x1a9864["_self"]["_c"];
        return _0x458f51("a-card", [_0x458f51("a-spin", {
          "attrs": {
            "spinning": _0x1a9864["messageShowLoad"]
          }
        }, [_0x458f51("a-tabs", {
          "attrs": {
            "default-active-key": "0"
          },
          "on": {
            "change": _0x1a9864["callback"]
          }
        }, [_0x458f51("a-tab-pane", {
          "key": "0"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-shijian-copy"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.SystemTime.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.SystemTime.TimeZone")
          }
        }, [_0x458f51("a-select", {
          "model": {
            "value": _0x1a9864["time"]["timeZone"],
            "callback": function (_0x22c927) {
              var _0x3b0083 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["time"], "timeZone", _0x22c927);
            },
            "expression": "time.timeZone"
          }
        }, [_0x458f51("a-select-option", {
          "attrs": {
            "value": "Etc/UTC"
          }
        }, [_0x1a9864["_v"]("Etc/UTC")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Shanghai"
          }
        }, [_0x1a9864["_v"]("Asia/Shanghai")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Tokyo"
          }
        }, [_0x1a9864["_v"]("Asia/Tokyo")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Kolkata"
          }
        }, [_0x1a9864["_v"]("Asia/Kolkata")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Dubai"
          }
        }, [_0x1a9864["_v"]("Asia/Dubai")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Singapore"
          }
        }, [_0x1a9864["_v"]("Asia/Singapore")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Bangkok"
          }
        }, [_0x1a9864["_v"]("Asia/Bangkok")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/London"
          }
        }, [_0x1a9864["_v"]("Europe/London")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Paris"
          }
        }, [_0x1a9864["_v"]("Europe/Paris")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Berlin"
          }
        }, [_0x1a9864["_v"]("Europe/Berlin")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Moscow"
          }
        }, [_0x1a9864["_v"]("Europe/Moscow")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/New_York"
          }
        }, [_0x1a9864["_v"]("America/New_York")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Chicago"
          }
        }, [_0x1a9864["_v"]("America/Chicago")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Denver"
          }
        }, [_0x1a9864["_v"]("America/Denver")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Los_Angeles"
          }
        }, [_0x1a9864["_v"]("America/Los_Angeles")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Caracas"
          }
        }, [_0x1a9864["_v"]("America/Caracas")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Argentina/Buenos_Aires"
          }
        }, [_0x1a9864["_v"]("America/Argentina/Buenos_Aires")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Pacific/Auckland"
          }
        }, [_0x1a9864["_v"]("Pacific/Auckland")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Pacific/Fiji"
          }
        }, [_0x1a9864["_v"]("Pacific/Fiji")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Australia/Sydney"
          }
        }, [_0x1a9864["_v"]("Australia/Sydney")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Atlantic/South_Georgia"
          }
        }, [_0x1a9864["_v"]("Atlantic/South_Georgia")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Atlantic/Azores"
          }
        }, [_0x1a9864["_v"]("Atlantic/Azores")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Africa/Cairo"
          }
        }, [_0x1a9864["_v"]("Africa/Cairo")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Africa/Johannesburg"
          }
        }, [_0x1a9864["_v"]("Africa/Johannesburg")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Seoul"
          }
        }, [_0x1a9864["_v"]("Asia/Seoul")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Hong_Kong"
          }
        }, [_0x1a9864["_v"]("Asia/Hong_Kong")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Manila"
          }
        }, [_0x1a9864["_v"]("Asia/Manila")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Jakarta"
          }
        }, [_0x1a9864["_v"]("Asia/Jakarta")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Tehran"
          }
        }, [_0x1a9864["_v"]("Asia/Tehran")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Baghdad"
          }
        }, [_0x1a9864["_v"]("Asia/Baghdad")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Asia/Riyadh"
          }
        }, [_0x1a9864["_v"]("Asia/Riyadh")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Istanbul"
          }
        }, [_0x1a9864["_v"]("Europe/Istanbul")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Madrid"
          }
        }, [_0x1a9864["_v"]("Europe/Madrid")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Rome"
          }
        }, [_0x1a9864["_v"]("Europe/Rome")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Amsterdam"
          }
        }, [_0x1a9864["_v"]("Europe/Amsterdam")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Brussels"
          }
        }, [_0x1a9864["_v"]("Europe/Brussels")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Europe/Zurich"
          }
        }, [_0x1a9864["_v"]("Europe/Zurich")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Toronto"
          }
        }, [_0x1a9864["_v"]("America/Toronto")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Vancouver"
          }
        }, [_0x1a9864["_v"]("America/Vancouver")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Mexico_City"
          }
        }, [_0x1a9864["_v"]("America/Mexico_City")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Sao_Paulo"
          }
        }, [_0x1a9864["_v"]("America/Sao_Paulo")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Bogota"
          }
        }, [_0x1a9864["_v"]("America/Bogota")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Lima"
          }
        }, [_0x1a9864["_v"]("America/Lima")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "America/Santiago"
          }
        }, [_0x1a9864["_v"]("America/Santiago")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Pacific/Honolulu"
          }
        }, [_0x1a9864["_v"]("Pacific/Honolulu")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Pacific/Guam"
          }
        }, [_0x1a9864["_v"]("Pacific/Guam")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Pacific/Port_Moresby"
          }
        }, [_0x1a9864["_v"]("Pacific/Port_Moresby")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Pacific/Tongatapu"
          }
        }, [_0x1a9864["_v"]("Pacific/Tongatapu")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Antarctica/South_Pole"
          }
        }, [_0x1a9864["_v"]("Antarctica/South_Pole")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Antarctica/McMurdo"
          }
        }, [_0x1a9864["_v"]("Antarctica/McMurdo")])], 0x1)], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.SystemTime.DeviceTime")
          }
        }, [_0x458f51("a-input", {
          "attrs": {
            "disabled": "disabled"
          },
          "model": {
            "value": _0x1a9864["time"]["deviceTime"],
            "callback": function (_0x435a04) {
              var _0x5be732 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["time"], "deviceTime", _0x435a04);
            },
            "expression": "time.deviceTime"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.SystemTime.CheckType")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("SystemParams.SystemTime.CheckNTP"),
            "un-checked-children": _0x1a9864["$t"]("SystemParams.SystemTime.CheckHandle")
          },
          "model": {
            "value": _0x1a9864["time"]["timeCheckType"],
            "callback": function (_0x20e488) {
              var _0x2e729f = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["time"], "timeCheckType", _0x20e488);
            },
            "expression": "time.timeCheckType"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.SystemTime.NtpServer")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["time"]["timeNTPServer"],
            "callback": function (_0x2a352b) {
              var _0x54ad1d = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["time"], "timeNTPServer", _0x2a352b);
            },
            "expression": "time.timeNTPServer"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.SystemTime.NtpPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["time"]["timeNTPPort"],
            "callback": function (_0x59196f) {
              var _0x35f9ce = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["time"], "timeNTPPort", _0x59196f);
            },
            "expression": "time.timeNTPPort"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.SystemTime.SetTime")
          }
        }, [_0x458f51("a-row", {
          "attrs": {
            "gutter": 0x18
          }
        }, [_0x458f51("a-col", {
          "attrs": {
            "span": 0x12
          }
        }, [_0x458f51("a-date-picker", {
          "staticStyle": {
            "width": "100%"
          },
          "attrs": {
            "show-time": "",
            "defaultValue": _0x1a9864["moment"](),
            "valueFormat": "YYYY-MM-DD HH:mm:ss",
            "format": "YYYY-MM-DD HH:mm:ss"
          },
          "model": {
            "value": _0x1a9864["time"]["setDeviceTime"],
            "callback": function (_0x29f680) {
              var _0x1d4a65 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["time"], "setDeviceTime", _0x29f680);
            },
            "expression": "time.setDeviceTime"
          }
        })], 0x1), _0x458f51("a-col", {
          "attrs": {
            "span": 0x4
          }
        }, [_0x458f51("a-button", {
          "on": {
            "click": _0x1a9864["SyncLocal"]
          }
        }, [_0x1a9864["_v"](_0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.SystemTime.SyncLocal")))])], 0x1)], 0x1)], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSysTime"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.SystemTime.SaveTime")) + " ")]), _0x458f51("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "attrs": {
            "type": "default"
          },
          "on": {
            "click": _0x1a9864["TestNtpServer"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.SystemTime.TestNtp")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "1"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-xitongshezhi"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.System.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.System.WebSocketPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["WSPort"],
            "callback": function (_0x2653b7) {
              var _0x1ddbaa = _0x17fb6c;
              _0x1a9864["WSPort"] = _0x2653b7;
            },
            "expression": "WSPort"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.System.HttpPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["HTTPPort"],
            "callback": function (_0x240223) {
              var _0x1a5b1f = _0x17fb6c;
              _0x1a9864["HTTPPort"] = _0x240223;
            },
            "expression": "HTTPPort"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.System.HttpsEnable")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["HTTPSEnable"],
            "callback": function (_0x596873) {
              var _0x3da47d = _0x17fb6c;
              _0x1a9864["HTTPSEnable"] = _0x596873;
            },
            "expression": "HTTPSEnable"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.System.HttpsPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["HTTPS_Port"],
            "callback": function (_0x27f215) {
              var _0x330d93 = _0x17fb6c;
              _0x1a9864["HTTPS_Port"] = _0x27f215;
            },
            "expression": "HTTPS_Port"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.System.HttpsCert")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["HttpsCert"],
            "callback": function (_0x3e05e3) {
              var _0x5437a5 = _0x17fb6c;
              _0x1a9864["HttpsCert"] = _0x3e05e3;
            },
            "expression": "HttpsCert"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.System.HttpsKey")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["HttpsKey"],
            "callback": function (_0x33f59e) {
              var _0x4affa7 = _0x17fb6c;
              _0x1a9864["HttpsKey"] = _0x33f59e;
            },
            "expression": "HttpsKey"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSystemWeb"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")]), _0x458f51("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "attrs": {
            "type": "default"
          },
          "on": {
            "click": _0x1a9864["RebootSystemFunc"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("NetWork.SystemNetwork.Reboot")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "2"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-mqttx"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.Mqtt.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.mqttCloudPlat")
          }
        }, [_0x458f51("a-input", {
          "attrs": {
            "disabled": !0x0,
            "value": _0x1a9864["$t"]("SystemParams.Mqtt.supportedBrokerOnly")
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.mqttEnable")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["mqtt"]["isEnable"],
            "callback": function (_0x471b46) {
              var _0x7c04f2 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "isEnable", _0x471b46);
            },
            "expression": "mqtt.isEnable"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.BrokerHost")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["BrokerHost"],
            "callback": function (_0x429994) {
              var _0x1a02f9 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "BrokerHost", _0x429994);
            },
            "expression": "mqtt.BrokerHost"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.BrokerPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["BrokerPort"],
            "callback": function (_0x355d39) {
              var _0x597ba1 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "BrokerPort", _0x355d39);
            },
            "expression": "mqtt.BrokerPort"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.BrokerUser")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["UserName"],
            "callback": function (_0x29689a) {
              var _0x27d559 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "UserName", _0x29689a);
            },
            "expression": "mqtt.UserName"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.BrokerPassword")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["PassWord"],
            "callback": function (_0x22e56d) {
              var _0x2babe3 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "PassWord", _0x22e56d);
            },
            "expression": "mqtt.PassWord"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.BrokerClientID")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["ClientID"],
            "callback": function (_0x56a975) {
              var _0x2e0b2c = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "ClientID", _0x56a975);
            },
            "expression": "mqtt.ClientID"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.ttsEnable")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["mqtt"]["TLS"],
            "callback": function (_0x17b68e) {
              var _0x3849f8 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "TLS", _0x17b68e);
            },
            "expression": "mqtt.TLS"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.SubscribeTopic")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["SubscribeTopic"],
            "callback": function (_0x5cdfc5) {
              var _0x86c770 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "SubscribeTopic", _0x5cdfc5);
            },
            "expression": "mqtt.SubscribeTopic"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Mqtt.PublishTopic")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["mqtt"]["PublishTopic"],
            "callback": function (_0x3f46df) {
              var _0x3943fb = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["mqtt"], "PublishTopic", _0x3f46df);
            },
            "expression": "mqtt.PublishTopic"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSystemMqtt"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")]), _0x458f51("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "attrs": {
            "type": "default"
          },
          "on": {
            "click": _0x1a9864["RebootSystemFunc"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("NetWork.SystemNetwork.Reboot")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "3"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-DTUkongzhiqi"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.Modbus.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Modbus.DTUPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["modbus"]["port"],
            "callback": function (_0x544bcf) {
              var _0x299552 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["modbus"], "port", _0x544bcf);
            },
            "expression": "modbus.port"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSystemModbus"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")]), _0x458f51("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "attrs": {
            "type": "default"
          },
          "on": {
            "click": _0x1a9864["RebootSystemFunc"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("NetWork.SystemNetwork.Reboot")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "4"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-zhaohuan"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.IEC104.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.IEC104.CallTime")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["IECCallTime"],
            "callback": function (_0x1d02e6) {
              var _0x55154d = _0x17fb6c;
              _0x1a9864["IECCallTime"] = _0x1d02e6;
            },
            "expression": "IECCallTime"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSystemIec104"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")]), _0x458f51("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "attrs": {
            "type": "default"
          },
          "on": {
            "click": _0x1a9864["RebootSystemFunc"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("NetWork.SystemNetwork.Reboot")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "5"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-tiaozhuanjiedian"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.PageJump.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.PageJump.jump")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("SystemParams.PageJump.jumpEnable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["jump"]["enable"],
            "callback": function (_0x3c566f) {
              var _0x127b93 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["jump"], "enable", _0x3c566f);
            },
            "expression": "jump.enable"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["saveJumpWindows"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "6"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-opcUa"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.Opcua.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.publish_enable")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["publish_enable"],
            "callback": function (_0x312744) {
              var _0x23204b = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "publish_enable", _0x312744);
            },
            "expression": "opcua.publish_enable"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.require_external_cert")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["require_external_cert"],
            "callback": function (_0x599aca) {
              var _0x8d9d19 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "require_external_cert", _0x599aca);
            },
            "expression": "opcua.require_external_cert"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.allow_anonymous")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["allow_anonymous"],
            "callback": function (_0x589455) {
              var _0x56b769 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "allow_anonymous", _0x589455);
            },
            "expression": "opcua.allow_anonymous"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.allow_username")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["allow_username"],
            "callback": function (_0x918505) {
              var _0xefd2b7 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "allow_username", _0x918505);
            },
            "expression": "opcua.allow_username"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.security_policy_none")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["security_policy_none"],
            "callback": function (_0x3f463d) {
              var _0x18a745 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "security_policy_none", _0x3f463d);
            },
            "expression": "opcua.security_policy_none"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.security_policies")
          }
        }, [_0x458f51("a-select", {
          "attrs": {
            "mode": "multiple",
            "placeholder": _0x1a9864["$t"]("SystemParams.Opcua.select_policies")
          },
          "model": {
            "value": _0x1a9864["opcua"]["security_policies"],
            "callback": function (_0x17a13c) {
              var _0x582416 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "security_policies", _0x17a13c);
            },
            "expression": "opcua.security_policies"
          }
        }, [_0x458f51("a-select-option", {
          "attrs": {
            "value": "None"
          }
        }, [_0x1a9864["_v"]("None")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Basic128Rsa15"
          }
        }, [_0x1a9864["_v"]("Basic128Rsa15")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Basic256"
          }
        }, [_0x1a9864["_v"]("Basic256")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Basic256Sha256"
          }
        }, [_0x1a9864["_v"]("Basic256Sha256")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Aes128Sha256RsaOaep"
          }
        }, [_0x1a9864["_v"]("Aes128Sha256RsaOaep")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Aes256Sha256RsaPss"
          }
        }, [_0x1a9864["_v"]("Aes256Sha256RsaPss")])], 0x1)], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.message_security_modes")
          }
        }, [_0x458f51("a-select", {
          "attrs": {
            "mode": "multiple",
            "placeholder": _0x1a9864["$t"]("SystemParams.Opcua.select_modes")
          },
          "model": {
            "value": _0x1a9864["opcua"]["message_security_modes"],
            "callback": function (_0x3ffe25) {
              var _0x2cfb5b = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "message_security_modes", _0x3ffe25);
            },
            "expression": "opcua.message_security_modes"
          }
        }, [_0x458f51("a-select-option", {
          "attrs": {
            "value": "None"
          }
        }, [_0x1a9864["_v"]("None")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "Sign"
          }
        }, [_0x1a9864["_v"]("Sign")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "SignAndEncrypt"
          }
        }, [_0x1a9864["_v"]("SignAndEncrypt")])], 0x1)], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.insecure_skip_verify")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["insecure_skip_verify"],
            "callback": function (_0x4eac28) {
              var _0x3f3f3c = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "insecure_skip_verify", _0x4eac28);
            },
            "expression": "opcua.insecure_skip_verify"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.server_diagnostics")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["opcua"]["server_diagnostics"],
            "callback": function (_0x979f62) {
              var _0x37964b = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "server_diagnostics", _0x979f62);
            },
            "expression": "opcua.server_diagnostics"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.server_name")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["server_name"],
            "callback": function (_0x2a3419) {
              var _0x93d937 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "server_name", _0x2a3419);
            },
            "expression": "opcua.server_name"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.product_URI")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["product_URI"],
            "callback": function (_0x357b1a) {
              var _0x5c044a = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "product_URI", _0x357b1a);
            },
            "expression": "opcua.product_URI"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.product_name")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["product_name"],
            "callback": function (_0x2e9f05) {
              var _0x578eca = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "product_name", _0x2e9f05);
            },
            "expression": "opcua.product_name"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.manufacturer_name")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["manufacturer_name"],
            "callback": function (_0x53540d) {
              var _0x5b0e58 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "manufacturer_name", _0x53540d);
            },
            "expression": "opcua.manufacturer_name"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.host")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["host"],
            "callback": function (_0x1ce581) {
              var _0x42a016 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "host", _0x1ce581);
            },
            "expression": "opcua.host"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.port")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["port"],
            "callback": function (_0x265490) {
              var _0x196a3d = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "port", _0x265490);
            },
            "expression": "opcua.port"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.cert")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["cert"],
            "callback": function (_0x2f0448) {
              var _0x69dd2c = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "cert", _0x2f0448);
            },
            "expression": "opcua.cert"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.key")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["key"],
            "callback": function (_0x29db9e) {
              var _0x349cfd = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "key", _0x29db9e);
            },
            "expression": "opcua.key"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.username")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["username"],
            "callback": function (_0x48ad0c) {
              var _0x275f2e = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "username", _0x48ad0c);
            },
            "expression": "opcua.username"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.Opcua.password")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["opcua"]["password"],
            "callback": function (_0x4465f8) {
              var _0x54f904 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["opcua"], "password", _0x4465f8);
            },
            "expression": "opcua.password"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSystemOpcua"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")]), _0x458f51("a-button", {
          "staticStyle": {
            "margin-left": "8px"
          },
          "attrs": {
            "type": "default"
          },
          "on": {
            "click": _0x1a9864["RebootSystemFunc"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("NetWork.SystemNetwork.Reboot")) + " ")])], 0x1)], 0x1)], 0x1), _0x458f51("a-tab-pane", {
          "key": "7"
        }, [_0x458f51("span", {
          "staticStyle": {
            "font-size": "20px"
          },
          "attrs": {
            "slot": "tab"
          },
          "slot": "tab"
        }, [_0x458f51("icon-font", {
          "attrs": {
            "type": "icon-shipin"
          }
        }), _0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.GB28181.title")) + " ")], 0x1), _0x458f51("a-form", {
          "staticStyle": {
            "padding": "10px"
          },
          "attrs": {
            "layout": "vertical"
          }
        }, [_0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.Enable")
          }
        }, [_0x458f51("a-switch", {
          "attrs": {
            "checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Enable"),
            "un-checked-children": _0x1a9864["$t"]("AlarmTips.WEBSpeech.Disable")
          },
          "model": {
            "value": _0x1a9864["gb28181"]["enable"],
            "callback": function (_0x49d662) {
              var _0x375b2a = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "enable", _0x49d662);
            },
            "expression": "gb28181.enable"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.EnableTip")
          }
        }, [_0x458f51("span", {
          "staticStyle": {
            "color": "#999"
          }
        }, [_0x1a9864["_v"](_0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.GB28181.EnableTipDesc")))])]), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.LocalSipPort")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["localSipPort"],
            "callback": function (_0x4fced9) {
              var _0x38d2ba = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "localSipPort", _0x4fced9);
            },
            "expression": "gb28181.localSipPort"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.ServerID")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["serverID"],
            "callback": function (_0x1ca265) {
              var _0x184f1c = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "serverID", _0x1ca265);
            },
            "expression": "gb28181.serverID"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.Realm")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["realm"],
            "callback": function (_0x2d310b) {
              _0x1a9864["$set"](_0x1a9864["gb28181"], "realm", _0x2d310b);
            },
            "expression": "gb28181.realm"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.ServerAddr")
          }
        }, [_0x458f51("a-input", {
          "attrs": {
            "placeholder": _0x1a9864["$t"]("SystemParams.GB28181.ServerAddrTip")
          },
          "model": {
            "value": _0x1a9864["gb28181"]["serverAddr"],
            "callback": function (_0x62c9a4) {
              var _0x450c21 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "serverAddr", _0x62c9a4);
            },
            "expression": "gb28181.serverAddr"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.GBID")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["gbId"],
            "callback": function (_0x4624be) {
              var _0x33c3bb = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "gbId", _0x4624be);
            },
            "expression": "gb28181.gbId"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.UserName")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["userName"],
            "callback": function (_0x12d37c) {
              var _0x22ef0e = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "userName", _0x12d37c);
            },
            "expression": "gb28181.userName"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.Password")
          }
        }, [_0x458f51("a-input", {
          "attrs": {
            "type": "password"
          },
          "model": {
            "value": _0x1a9864["gb28181"]["password"],
            "callback": function (_0x7e3126) {
              var _0x1c55d5 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "password", _0x7e3126);
            },
            "expression": "gb28181.password"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.CodePrefix")
          }
        }, [_0x458f51("a-input", {
          "attrs": {
            "placeholder": _0x1a9864["$t"]("SystemParams.GB28181.CodePrefixTip")
          },
          "model": {
            "value": _0x1a9864["gb28181"]["codePrefix"],
            "callback": function (_0x1e3f10) {
              var _0x4c6692 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "codePrefix", _0x1e3f10);
            },
            "expression": "gb28181.codePrefix"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.Transport")
          }
        }, [_0x458f51("a-select", {
          "model": {
            "value": _0x1a9864["gb28181"]["transport"],
            "callback": function (_0x4ef247) {
              var _0xf6620a = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "transport", _0x4ef247);
            },
            "expression": "gb28181.transport"
          }
        }, [_0x458f51("a-select-option", {
          "attrs": {
            "value": "udp"
          }
        }, [_0x1a9864["_v"]("UDP")]), _0x458f51("a-select-option", {
          "attrs": {
            "value": "tcp",
            "disabled": ""
          }
        }, [_0x1a9864["_v"]("TCP（暂不支持）")])], 0x1)], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.RegExpire")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["regExpire"],
            "callback": function (_0x43b86e) {
              var _0x588228 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "regExpire", _0x43b86e);
            },
            "expression": "gb28181.regExpire"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.KeepaliveInterval")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["keepaliveInterval"],
            "callback": function (_0x24d98d) {
              var _0x402103 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "keepaliveInterval", _0x24d98d);
            },
            "expression": "gb28181.keepaliveInterval"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.MaxKeepaliveRetry")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["maxKeepaliveRetry"],
            "callback": function (_0x3e59da) {
              var _0x591dc5 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "maxKeepaliveRetry", _0x3e59da);
            },
            "expression": "gb28181.maxKeepaliveRetry"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.PublicIP")
          }
        }, [_0x458f51("a-input", {
          "attrs": {
            "placeholder": _0x1a9864["$t"]("SystemParams.GB28181.PublicIPTip")
          },
          "model": {
            "value": _0x1a9864["gb28181"]["publicIp"],
            "callback": function (_0x30881a) {
              var _0x2a89c7 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "publicIp", _0x30881a);
            },
            "expression": "gb28181.publicIp"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.RtpPayloadType")
          }
        }, [_0x458f51("a-input-number", {
          "attrs": {
            "min": 0x0,
            "max": 0x7f
          },
          "model": {
            "value": _0x1a9864["gb28181"]["rtpPayloadType"],
            "callback": function (_0x48dc74) {
              var _0x4cad5d = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "rtpPayloadType", _0x48dc74);
            },
            "expression": "gb28181.rtpPayloadType"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.CivilCode")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["civilCode"],
            "callback": function (_0x34798a) {
              var _0x5d78d3 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "civilCode", _0x34798a);
            },
            "expression": "gb28181.civilCode"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": _0x1a9864["wrapperCol"],
            "label": _0x1a9864["$t"]("SystemParams.GB28181.Address")
          }
        }, [_0x458f51("a-input", {
          "model": {
            "value": _0x1a9864["gb28181"]["address"],
            "callback": function (_0x38532d) {
              var _0x4307f5 = _0x17fb6c;
              _0x1a9864["$set"](_0x1a9864["gb28181"], "address", _0x38532d);
            },
            "expression": "gb28181.address"
          }
        })], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x3
            },
            "wrapper-col": {
              "span": 0x14
            },
            "label": _0x1a9864["$t"]("SystemParams.GB28181.Status")
          }
        }, [_0x458f51("a-table", {
          "staticStyle": {
            "margin-top": "8px"
          },
          "attrs": {
            "columns": _0x1a9864["gbStatusColumns"],
            "data-source": _0x1a9864["gbStatusList"],
            "row-key": "projectUuid",
            "size": "small",
            "pagination": !0x1
          },
          "scopedSlots": _0x1a9864["_u"]([{
            "key": "registered",
            "fn": function (_0x61c2f0) {
              var _0x5c6ce3 = _0x17fb6c;
              return [_0x458f51("a-tag", {
                "attrs": {
                  "color": _0x61c2f0 ? "green" : "red"
                }
              }, [_0x1a9864["_v"](_0x1a9864["_s"](_0x61c2f0 ? _0x1a9864["$t"]("SystemParams.GB28181.Online") : _0x1a9864["$t"]("SystemParams.GB28181.Offline")))])];
            }
          }])
        }), _0x458f51("span", {
          "staticStyle": {
            "color": "#999"
          }
        }, [_0x1a9864["_v"](_0x1a9864["_s"](_0x1a9864["$t"]("SystemParams.GB28181.StatusTip")))])], 0x1), _0x458f51("a-form-item", {
          "attrs": {
            "label-col": {
              "span": 0x4
            },
            "wrapper-col": {
              "span": 0x7
            },
            "label": "    "
          }
        }, [_0x458f51("a-button", {
          "attrs": {
            "type": "primary"
          },
          "on": {
            "click": _0x1a9864["SaveSystemGB28181"]
          }
        }, [_0x1a9864["_v"](" " + _0x1a9864["_s"](_0x1a9864["$t"]("AlarmTips.Save")) + " ")])], 0x1)], 0x1)], 0x1)], 0x1)], 0x1)], 0x1);
      }, [], !0x1, null, "1fa94b20", null);
    _0x4d217f["default"] = _0x4d48d4["exports"];
  },
  0x2372: function (_0x2c8e91, _0x4698bd, _0x379de3) {},
  "ccf9": function (_0x55d254, _0x24e628, _0x5026e5) {
    'use strict';

    var _0x57d220 = a10_0x2f40bd;
    _0x5026e5("9074");
  }
}]);