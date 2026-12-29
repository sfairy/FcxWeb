var a76_0x5e4409 = function () {
    var _0x25da39 = !![];
    return function (_0x1a104d, _0x49ec87) {
      var _0x150604 = _0x25da39 ? function () {
        var _0xda4d69 = a76_0x3ce2;
        if (_0x49ec87) {
          var _0x2743d7 = _0x49ec87["apply"](_0x1a104d, arguments);
          return _0x49ec87 = null, _0x2743d7;
        }
      } : function () {};
      return _0x25da39 = ![], _0x150604;
    };
  }(),
  a76_0x1b823a = a76_0x5e4409(this, function () {
    var _0x248c17 = a76_0x3ce2,
      _0x49f65d;
    try {
      var _0x4528f3 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");");
      _0x49f65d = _0x4528f3();
    } catch (_0x5649fa) {
      _0x49f65d = window;
    }
    var _0x1c7e81 = _0x49f65d["console"] = _0x49f65d["console"] || {},
      _0x2cd38c = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0xc3b566 = 0x0; _0xc3b566 < _0x2cd38c["length"]; _0xc3b566++) {
      var _0x3c7f03 = a76_0x5e4409["constructor"]["prototype"]["bind"](a76_0x5e4409),
        _0x53aab0 = _0x2cd38c[_0xc3b566],
        _0x3d50d1 = _0x1c7e81[_0x53aab0] || _0x3c7f03;
      _0x3c7f03["__proto__"] = a76_0x5e4409["bind"](a76_0x5e4409), _0x3c7f03["toString"] = _0x3d50d1["toString"]["bind"](_0x3d50d1), _0x1c7e81[_0x53aab0] = _0x3c7f03;
    }
  });
a76_0x1b823a(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-4b1a4b2e"], {
  "009f": function (_0x1b5a4a, _0x5cf0fa, _0xf7c70f) {
    'use strict';

    var _0x4936af = a76_0x508bf3;
    _0xf7c70f["r"](_0x5cf0fa), _0xf7c70f("b0c0");
    var _0x19951c = _0xf7c70f("ade3"),
      _0x6df776 = (_0xf7c70f("99af"), _0xf7c70f("4de4"), _0xf7c70f("7db0"), _0xf7c70f("a15b"), _0xf7c70f("d81d"), _0xf7c70f("14d9"), _0xf7c70f("fb6a"), _0xf7c70f("bc01"), _0xf7c70f("a9e3"), _0xf7c70f("d3b7"), _0xf7c70f("ac1f"), _0xf7c70f("00b4"), _0xf7c70f("5319"), _0xf7c70f("498a"), _0xf7c70f("0643"), _0xf7c70f("2382"), _0xf7c70f("fffc"), _0xf7c70f("4e3e"), _0xf7c70f("9a9a"), _0xf7c70f("159b"), _0xf7c70f("1d40")),
      _0x3600c9 = _0xf7c70f("3f2c"),
      _0x50daed = _0xf7c70f["n"](_0x3600c9),
      _0x56a58e = (_0xf7c70f("d9e2"), _0xf7c70f("e9c4"), {
        "name": "GB28181WebRTCPlayer",
        "props": {
          "offerUrl": {
            "type": String,
            "default": ""
          },
          "videoTitle": {
            "type": String,
            "default": ""
          }
        },
        "data": function () {
          return {
            "pc": null,
            "activeUrl": "",
            "message": ""
          };
        },
        "watch": {
          "offerUrl": function () {
            this["start"]();
          }
        },
        "mounted": function () {
          var _0x78b167 = _0x4936af;
          this["start"]();
        },
        "beforeDestroy": function () {
          var _0x42fcff = _0x4936af;
          this["stop"](!0x0);
        },
        "methods": {
          "start": function () {
            var _0x4dc28e = _0x4936af,
              _0x88c2de = this;
            if (this["stop"](!0x0), this["offerUrl"]) {
              if ("undefined" != typeof RTCPeerConnection) {
                this["activeUrl"] = this["offerUrl"], this["message"] = "";
                var _0x9b8a38 = new RTCPeerConnection({
                  "iceServers": []
                });
                this["pc"] = _0x9b8a38;
                var _0x1c482b = this["$refs"]["video"];
                _0x9b8a38["ontrack"] = function (_0x17ca6c) {
                  var _0x22b38c = _0x4dc28e;
                  if (_0x1c482b) {
                    var _0x3ac903 = _0x17ca6c["streams"] && _0x17ca6c["streams"][0x0];
                    _0x3ac903 ? _0x1c482b["srcObject"] = _0x3ac903 : _0x17ca6c["track"] && (_0x1c482b["srcObject"] = new MediaStream([_0x17ca6c["track"]]));
                    var _0x185047 = _0x1c482b["play"]();
                    _0x185047 && _0x185047["catch"] && _0x185047["catch"](function () {}), _0x88c2de["$emit"]("play");
                  }
                }, _0x9b8a38["oniceconnectionstatechange"] = function () {
                  var _0x41ff9e = _0x4dc28e;
                  "failed" === _0x9b8a38["iceConnectionState"] && _0x88c2de["$emit"]("error", new Error("WebRTC ICE failed"));
                }, fetch(this["offerUrl"], {
                  "method": "GET"
                })["then"](function (_0x491586) {
                  var _0x1c609b = _0x4dc28e;
                  if (!_0x491586["ok"]) throw new Error("WebRTC offer HTTP " + _0x491586["status"]);
                  return _0x491586["json"]();
                })["then"](function (_0x2c18c1) {
                  var _0x78e380 = _0x4dc28e;
                  return _0x9b8a38["setRemoteDescription"]({
                    "type": _0x2c18c1["type"] || "offer",
                    "sdp": _0x2c18c1["sdp"]
                  });
                })["then"](function () {
                  var _0x59e320 = _0x4dc28e;
                  return _0x9b8a38["createAnswer"]();
                })["then"](function (_0x51f4ab) {
                  return _0x9b8a38["setLocalDescription"](_0x51f4ab);
                })["then"](function () {
                  var _0x4cd76c = _0x4dc28e;
                  return fetch(_0x88c2de["offerUrl"], {
                    "method": "POST",
                    "headers": {
                      "Content-Type": "application/json"
                    },
                    "body": JSON["stringify"](_0x9b8a38["localDescription"])
                  });
                })["then"](function (_0x514c9e) {
                  var _0x4decbf = _0x4dc28e;
                  if (!_0x514c9e["ok"]) throw new Error("WebRTC answer HTTP " + _0x514c9e["status"]);
                })["catch"](function (_0x47c395) {
                  var _0x40f920 = _0x4dc28e;
                  _0x88c2de["message"] = _0x47c395 && _0x47c395["message"] ? _0x47c395["message"] : String(_0x47c395), _0x88c2de["$emit"]("error", _0x47c395);
                });
              } else this["$emit"]("error", new Error("WebRTC not supported"));
            }
          },
          "stop": function (_0x54a725) {
            var _0x377452 = _0x4936af;
            if (this["pc"]) {
              try {
                this["pc"]["close"]();
              } catch (_0x1f5b43) {}
              this["pc"] = null;
            }
            this["$refs"]["video"] && (this["$refs"]["video"]["srcObject"] = null), _0x54a725 && this["activeUrl"] && fetch(this["activeUrl"], {
              "method": "DELETE"
            })["catch"](function () {}), this["activeUrl"] = "";
          }
        }
      }),
      _0xda7b89 = (_0xf7c70f("fe87"), _0xf7c70f("2877")),
      _0x13c54e = Object(_0xda7b89["a"])(_0x56a58e, function () {
        var _0x16f532 = _0x4936af,
          _0x5b5060 = this,
          _0x2d06ff = _0x5b5060["_self"]["_c"];
        return _0x2d06ff("div", {
          "staticClass": "gb-webrtc-player"
        }, [_0x2d06ff("video", {
          "ref": "video",
          "staticClass": "gb-webrtc-video",
          "attrs": {
            "autoplay": "",
            "muted": "",
            "playsinline": "",
            "controls": ""
          },
          "domProps": {
            "muted": !0x0
          }
        }), _0x5b5060["message"] ? _0x2d06ff("div", {
          "staticClass": "gb-webrtc-msg"
        }, [_0x5b5060["_v"](_0x5b5060["_s"](_0x5b5060["message"]))]) : _0x5b5060["_e"]()]);
      }, [], !0x1, null, "164ba378", null)["exports"],
      _0x294bdf = _0xf7c70f("ba56"),
      _0xcfac5a = _0xf7c70f["n"](_0x294bdf),
      _0x496850 = {
        "name": "GB28181HLSPlayer",
        "props": {
          "playUrl": {
            "type": String,
            "default": ""
          },
          "videoTitle": {
            "type": String,
            "default": ""
          }
        },
        "data": function () {
          return {
            "hls": null,
            "message": ""
          };
        },
        "watch": {
          "playUrl": function () {
            var _0x3397c8 = _0x4936af;
            this["start"]();
          }
        },
        "mounted": function () {
          var _0x117aa1 = _0x4936af;
          this["start"]();
        },
        "beforeDestroy": function () {
          var _0x5c8765 = _0x4936af;
          this["stop"]();
        },
        "methods": {
          "start": function () {
            var _0x2d5af5 = _0x4936af,
              _0x3cfcdc = this;
            if (this["stop"](), this["playUrl"]) {
              var _0x4abef0 = this["$refs"]["video"];
              if (_0x4abef0) {
                if (this["message"] = "", _0xcfac5a["a"]["isSupported"]()) {
                  var _0x210bd9 = new _0xcfac5a["a"]({
                    "enableWorker": !0x1,
                    "lowLatencyMode": !0x1,
                    "maxBufferLength": 0xa,
                    "liveSyncDurationCount": 0x3
                  });
                  this["hls"] = _0x210bd9;
                  var _0x15d0ff = !0x1;
                  _0x210bd9["on"](_0xcfac5a["a"]["Events"]["ERROR"], function (_0x57dce7, _0x1ef069) {
                    var _0x107b56 = _0x2d5af5;
                    if (_0x1ef069 && _0x1ef069["fatal"]) {
                      if (_0x1ef069["type"] === _0xcfac5a["a"]["ErrorTypes"]["NETWORK_ERROR"] && !_0x15d0ff) return _0x15d0ff = !0x0, void _0x210bd9["startLoad"]();
                      if (_0x1ef069["type"] === _0xcfac5a["a"]["ErrorTypes"]["MEDIA_ERROR"] && !_0x15d0ff) return _0x15d0ff = !0x0, void _0x210bd9["recoverMediaError"]();
                      _0x3cfcdc["message"] = _0x1ef069["details"] || "HLS error", _0x3cfcdc["$emit"]("error", _0x1ef069);
                    }
                  }), _0x210bd9["on"](_0xcfac5a["a"]["Events"]["MANIFEST_PARSED"], function () {
                    var _0x4b4891 = _0x2d5af5;
                    _0x4abef0["play"]()["catch"](function () {});
                  }), _0x210bd9["loadSource"](this["playUrl"]), _0x210bd9["attachMedia"](_0x4abef0), _0x4abef0["play"]()["catch"](function () {});
                } else _0x4abef0["canPlayType"]("application/vnd.apple.mpegurl") ? (_0x4abef0["src"] = this["playUrl"], _0x4abef0["play"]()["catch"](function () {})) : (this["message"] = "HLS not supported", this["$emit"]("error", new Error(this["message"])));
              }
            }
          },
          "onPlaying": function () {
            var _0x57b61c = _0x4936af;
            this["message"] = "", this["$refs"]["video"] && this["$emit"]("play", this["$refs"]["video"]["currentTime"]);
          },
          "stop": function () {
            var _0x76edb7 = _0x4936af;
            if (this["hls"]) {
              try {
                this["hls"]["destroy"]();
              } catch (_0x56eeac) {}
              this["hls"] = null;
            }
            var _0x2a17b1 = this["$refs"]["video"];
            _0x2a17b1 && (_0x2a17b1["removeAttribute"]("src"), _0x2a17b1["load"]());
          }
        }
      },
      _0x52bac1 = (_0xf7c70f("b384"), Object(_0xda7b89["a"])(_0x496850, function () {
        var _0x4d0343 = _0x4936af,
          _0x570f1e = this,
          _0x11fcc4 = _0x570f1e["_self"]["_c"];
        return _0x11fcc4("div", {
          "staticClass": "gb-hls-player"
        }, [_0x11fcc4("video", {
          "ref": "video",
          "staticClass": "gb-hls-video",
          "attrs": {
            "autoplay": "",
            "muted": "",
            "playsinline": "",
            "controls": ""
          },
          "domProps": {
            "muted": !0x0
          },
          "on": {
            "playing": _0x570f1e["onPlaying"]
          }
        }), _0x570f1e["videoTitle"] ? _0x11fcc4("div", {
          "staticClass": "gb-hls-title"
        }, [_0x570f1e["_v"](_0x570f1e["_s"](_0x570f1e["videoTitle"]))]) : _0x570f1e["_e"](), _0x570f1e["message"] ? _0x11fcc4("div", {
          "staticClass": "gb-hls-msg"
        }, [_0x570f1e["_v"](_0x570f1e["_s"](_0x570f1e["message"]))]) : _0x570f1e["_e"]()]);
      }, [], !0x1, null, "7d8ebf71", null)["exports"]),
      _0x45c152 = _0xf7c70f("e86c"),
      _0x5ad01d = {
        "name": "GB28181DeviceManager",
        "components": {
          "LivePlayer": _0x50daed["a"],
          "GB28181WebRTCPlayer": _0x13c54e,
          "GB28181HLSPlayer": _0x52bac1,
          "GB28181TalkPanel": _0x45c152["a"]
        },
        "data": function () {
          var _0x1ff6d2 = _0x4936af;
          return {
            "loading": !0x1,
            "autoRefresh": !0x0,
            "timer": null,
            "status": {
              "running": !0x1,
              "onlineDevices": 0x0,
              "totalDevices": 0x0,
              "totalChannels": 0x0,
              "allChannels": 0x0,
              "channelPaged": !0x1,
              "devices": [],
              "channels": [],
              "health": {},
              "outputs": {}
            },
            "deviceKeyword": "",
            "deviceStatusFilter": "all",
            "channelKeyword": "",
            "devicePage": 0x1,
            "devicePageSize": 0x14,
            "channelPage": 0x1,
            "channelPageSize": 0x14,
            "loadingRequest": !0x1,
            "pendingRefresh": !0x1,
            "deviceSignature": "",
            "channelSignature": "",
            "statusInitialized": !0x1,
            "deviceOnlineMap": {},
            "channelRowCache": {},
            "channelSearchTimer": null,
            "visibilityHandler": null,
            "selectedDeviceId": "",
            "playerVisible": !0x1,
            "playerUrl": "",
            "playerTitle": "",
            "playerError": "",
            "playerProtocol": "httpFlv",
            "playerRecord": null,
            "ptzDeviceId": "",
            "ptzSpeed": 0x80,
            "ptzRepeatTimer": null,
            "ptzPositionSubscribed": !0x1,
            "ptzSubmitting": !0x1,
            "ptzCurrent": {
              "panAngle": "",
              "tiltAngle": "",
              "zoomMultiple": ""
            },
            "ptzPrecise": {
              "pan": void 0x0,
              "tilt": void 0x0,
              "zoom": void 0x0
            },
            "editingInLibrary": !0x1,
            "channelAnalysisMap": {},
            "channelAnalysisModels": [],
            "channelAnalysisVisible": !0x1,
            "channelAnalysisLoading": !0x1,
            "channelAnalysisSaving": !0x1,
            "channelAnalysisRequesting": !0x1,
            "channelAnalysisRecord": null,
            "channelAnalysisSelected": [],
            "channelAnalysisEnabled": !0x1,
            "channelAnalysisConfigured": !0x1,
            "eventVisible": !0x1,
            "eventLoading": !0x1,
            "subscribeLoading": !0x1,
            "eventTab": "alarm",
            "eventDeviceId": void 0x0,
            "eventType": "MobilePosition",
            "alarmEvents": [],
            "positionEvents": [],
            "latestPosition": null,
            "alarmEventColumns": [{
              "title": this["$t"]("SystemParams.GB28181Server.ChannelStream"),
              "dataIndex": "channelId",
              "width": 0xaa
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.AlarmPriority"),
              "dataIndex": "alarmPriority",
              "width": 0x50
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.AlarmMethod"),
              "dataIndex": "alarmMethod",
              "width": 0x5a
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.AlarmDescription"),
              "dataIndex": "alarmDescription"
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.PositionLongLat"),
              "dataIndex": "longitude",
              "width": 0xaa,
              "customRender": function (_0x54a93f, _0x4ba348) {
                var _0x26795b = _0x1ff6d2;
                return _0x4ba348["longitude"] && _0x4ba348["latitude"] ? ""["concat"](_0x4ba348["longitude"], ", ")["concat"](_0x4ba348["latitude"]) : "";
              }
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.HappenTime"),
              "dataIndex": "happenTime",
              "width": 0xa0,
              "scopedSlots": {
                "customRender": "happenTime"
              }
            }],
            "positionColumns": [{
              "title": this["$t"]("SystemParams.GB28181Server.DeviceID"),
              "dataIndex": "deviceId",
              "width": 0xaa
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.ChannelStream"),
              "dataIndex": "channelId",
              "width": 0xaa
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.PositionLongLat"),
              "dataIndex": "longitude",
              "width": 0xaa,
              "customRender": function (_0x151d60, _0x691706) {
                var _0x15a0ff = _0x1ff6d2;
                return _0x691706["longitude"] && _0x691706["latitude"] ? ""["concat"](_0x691706["longitude"], ", ")["concat"](_0x691706["latitude"]) : "";
              }
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.PositionSpeed"),
              "dataIndex": "speed",
              "width": 0x5a
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.PositionBearing"),
              "dataIndex": "bearing",
              "width": 0x5a
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.HappenTime"),
              "dataIndex": "happenTime",
              "width": 0xa0,
              "scopedSlots": {
                "customRender": "happenTime"
              }
            }]
          };
        },
        "watch": {
          "playerVisible": function (_0x1ad686) {
            var _0x456657 = _0x4936af;
            _0x1ad686 || (this["playerUrl"] = "", this["playerTitle"] = "", this["playerError"] = "");
          }
        },
        "computed": {
          "devices": function () {
            var _0x556f88 = _0x4936af;
            return this["status"]["devices"] || [];
          },
          "channels": function () {
            var _0x21c2d0 = _0x4936af;
            return this["status"]["channels"] || [];
          },
          "deviceSearchPlaceholder": function () {
            var _0x4651f0 = _0x4936af;
            return this["$t"]("SystemParams.GB28181Server.DeviceID") + " / " + this["$t"]("SystemParams.GB28181Server.DeviceIP");
          },
          "channelSearchPlaceholder": function () {
            var _0x4bc13c = _0x4936af;
            return this["$t"]("SystemParams.GB28181Server.ChannelName") + " / " + this["$t"]("SystemParams.GB28181Server.DeviceID");
          },
          "onlineDeviceCount": function () {
            var _0x5b6ca7 = _0x4936af;
            return this["devices"]["filter"](function (_0x454bf6) {
              var _0x5690d2 = _0x5b6ca7;
              return !!_0x454bf6["online"];
            })["length"];
          },
          "offlineDeviceCount": function () {
            var _0x3c5b0c = _0x4936af;
            return this["devices"]["length"] - this["onlineDeviceCount"];
          },
          "filteredDevices": function () {
            var _0x53b227 = _0x4936af,
              _0x41d6ae = this["deviceKeyword"]["trim"]()["toLowerCase"](),
              _0x44dcb5 = this["deviceStatusFilter"];
            return this["devices"]["filter"](function (_0x3c231f) {
              var _0x5eefe9 = _0x53b227;
              return !("online" === _0x44dcb5 && !_0x3c231f["online"]) && ("offline" !== _0x44dcb5 || !_0x3c231f["online"]) && (!_0x41d6ae || String(_0x3c231f["deviceId"] || "")["toLowerCase"]()["indexOf"](_0x41d6ae) >= 0x0 || String(_0x3c231f["ip"] || "")["toLowerCase"]()["indexOf"](_0x41d6ae) >= 0x0 || String(_0x3c231f["contactIp"] || "")["toLowerCase"]()["indexOf"](_0x41d6ae) >= 0x0);
            });
          },
          "pagedDevices": function () {
            var _0x4d04ad = _0x4936af;
            return this["filteredDevices"]["slice"]((this["devicePage"] - 0x1) * this["devicePageSize"], this["devicePage"] * this["devicePageSize"]);
          },
          "filteredChannels": function () {
            var _0x249fda = _0x4936af;
            if (this["status"]["channelPaged"]) return this["channels"];
            var _0x202286 = this["selectedDeviceId"],
              _0xfa7a89 = this["channelKeyword"]["trim"]()["toLowerCase"]();
            return this["channels"]["filter"](function (_0x5b016c) {
              var _0x406f46 = _0x249fda;
              return (!_0x202286 || _0x5b016c["deviceId"] === _0x202286 || _0x5b016c["parentId"] === _0x202286) && (!_0xfa7a89 || String(_0x5b016c["deviceId"] || "")["toLowerCase"]()["indexOf"](_0xfa7a89) >= 0x0 || String(_0x5b016c["name"] || "")["toLowerCase"]()["indexOf"](_0xfa7a89) >= 0x0 || String(_0x5b016c["stream"] || "")["toLowerCase"]()["indexOf"](_0xfa7a89) >= 0x0);
            });
          },
          "pagedChannels": function () {
            var _0x488046 = _0x4936af;
            return this["status"]["channelPaged"] ? this["channels"] : this["filteredChannels"]["slice"]((this["channelPage"] - 0x1) * this["channelPageSize"], this["channelPage"] * this["channelPageSize"]);
          },
          "channelTotal": function () {
            var _0x591502 = _0x4936af;
            return this["status"]["channelPaged"] ? this["status"]["totalChannels"] || 0x0 : this["filteredChannels"]["length"];
          },
          "health": function () {
            var _0x4dcc1a = _0x4936af;
            return this["status"]["health"] || {};
          },
          "protocolOptions": function () {
            var _0x56ef10 = _0x4936af,
              _0x1283c4 = this["status"]["outputs"] || {},
              _0x291b30 = function (_0x16efa7) {
                var _0x98fb3a = _0x56ef10;
                return void 0x0 !== _0x1283c4[_0x16efa7] ? !!_0x1283c4[_0x16efa7] : "httpFlv" === _0x16efa7;
              };
            return [{
              "value": "httpFlv",
              "label": "HTTP-FLV",
              "disabled": !0x1
            }, {
              "value": "wsFlv",
              "label": "WebSocket-FLV",
              "disabled": !_0x291b30("wsFlv")
            }, {
              "value": "hls",
              "label": "HLS",
              "disabled": !_0x291b30("hls")
            }, {
              "value": "webrtc",
              "label": "WebRTC",
              "disabled": !_0x291b30("webrtc")
            }, {
              "value": "rtmp",
              "label": "RTMP",
              "disabled": !_0x291b30("rtmp")
            }];
          },
          "isLivePlayerProtocol": function () {
            var _0x52a3f9 = _0x4936af;
            return ["httpFlv", "wsFlv"]["indexOf"](this["playerProtocol"]) >= 0x0;
          },
          "cascadeState": function () {
            var _0x45853f = _0x4936af,
              _0x31bd08 = this["health"]["cascade"];
            if (!_0x31bd08) return "-";
            var _0x48081a = void 0x0 !== _0x31bd08["enabled"] ? _0x31bd08["enabled"] : _0x31bd08["Enabled"],
              _0x40ef8f = void 0x0 !== _0x31bd08["registered"] ? _0x31bd08["registered"] : _0x31bd08["Registered"];
            return _0x48081a ? _0x40ef8f ? "OK" : "Registering" : "Disabled";
          },
          "channelColumns": function () {
            var _0x549e9d = _0x4936af;
            return [{
              "title": this["$t"]("SystemParams.GB28181Server.DeviceID"),
              "dataIndex": "deviceId",
              "width": 0xdc,
              "ellipsis": !0x0
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.ChannelName"),
              "dataIndex": "name",
              "width": 0xa0,
              "scopedSlots": {
                "customRender": "channelName"
              }
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.ChannelCodec"),
              "dataIndex": "codec",
              "width": 0x5a
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.ChannelStatus"),
              "dataIndex": "status",
              "width": 0x5a
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.ChannelStream"),
              "dataIndex": "stream",
              "width": 0xdc,
              "ellipsis": !0x0
            }, {
              "title": this["$t"]("SystemParams.GB28181Server.Action"),
              "key": "action",
              "scopedSlots": {
                "customRender": "action"
              },
              "width": 0x190
            }];
          },
          "channelAnalysisTitle": function () {
            var _0x1a62e1 = _0x4936af,
              _0x3bb781 = this["$t"]("SystemParams.GB28181Server.ChannelAnalysisTitle"),
              _0x1dee17 = this["channelAnalysisRecord"];
            if (!_0x1dee17) return _0x3bb781;
            var _0x3919f3 = _0x1dee17["name"] || _0x1dee17["deviceId"] || _0x1dee17["stream"] || "";
            return _0x3919f3 ? _0x3bb781 + " - " + _0x3919f3 : _0x3bb781;
          },
          "channelAnalysisState": function () {
            var _0x57f825 = _0x4936af,
              _0x3f579e = this["channelAnalysisRecord"];
            return _0x3f579e ? this["analysisOf"](_0x3f579e) : null;
          }
        },
        "created": function () {
          var _0x2f2f52 = _0x4936af,
            _0x510373 = this;
          this["loadStatus"](!0x0), this["refreshChannelAnalysisList"](), this["timer"] = setInterval(function () {
            var _0x25ee13 = _0x2f2f52;
            _0x510373["autoRefresh"] && _0x510373["loadStatus"]();
          }, 0x2710), this["visibilityHandler"] = function () {
            var _0x3a77a0 = _0x2f2f52;
            "undefined" == typeof document || document["hidden"] || _0x510373["loadStatus"](!0x0);
          }, "undefined" != typeof document && document["addEventListener"]("visibilitychange", this["visibilityHandler"]), this["$EventBus"] && (this["$EventBus"]["$on"]("GB28181Position", this["onPositionEvent"]), this["$EventBus"]["$on"]("GB28181PTZPosition", this["onPTZPositionEvent"]));
        },
        "beforeDestroy": function () {
          var _0x296b67 = _0x4936af;
          this["timer"] && (clearInterval(this["timer"]), this["timer"] = null), this["channelSearchTimer"] && (clearTimeout(this["channelSearchTimer"]), this["channelSearchTimer"] = null), this["ptzRepeatTimer"] && (clearInterval(this["ptzRepeatTimer"]), this["ptzRepeatTimer"] = null), this["visibilityHandler"] && "undefined" != typeof document && (document["removeEventListener"]("visibilitychange", this["visibilityHandler"]), this["visibilityHandler"] = null), this["$EventBus"] && (this["$EventBus"]["$off"]("GB28181Position", this["onPositionEvent"]), this["$EventBus"]["$off"]("GB28181PTZPosition", this["onPTZPositionEvent"]));
        },
        "methods": Object(_0x19951c["a"])({
          "payloadOf": function (_0x4a5be7) {
            var _0x5e3301 = _0x4936af;
            return _0x4a5be7 && void 0x0 !== _0x4a5be7["data"] ? _0x4a5be7["data"] : _0x4a5be7;
          },
          "loadStatus": function (_0x542dc3) {
            var _0x407500 = _0x4936af,
              _0x154bf2 = this;
            this["loadingRequest"] ? this["pendingRefresh"] = !0x0 : !_0x542dc3 && "undefined" != typeof document && document["hidden"] || (this["loadingRequest"] = !0x0, Object(_0x6df776["s"])(this["statusQuery"]())["then"](function (_0x359788) {
              var _0x13383b = _0x407500,
                _0x473b98 = _0x154bf2["payloadOf"](_0x359788);
              _0x473b98 && 0x0 === _0x473b98["code"] && _0x473b98["result"] && (_0x154bf2["applyStatus"](_0x473b98["result"]), _0x154bf2["refreshChannelAnalysisList"]());
            })["catch"](function () {})["then"](function () {
              var _0x528adb = _0x407500;
              _0x154bf2["loadingRequest"] = !0x1, _0x154bf2["pendingRefresh"] && (_0x154bf2["pendingRefresh"] = !0x1, _0x154bf2["loadStatus"](!0x0));
            }));
          },
          "statusQuery": function () {
            var _0x3c3398 = _0x4936af,
              _0x3fec68 = {
                "channelOffset": (this["channelPage"] - 0x1) * this["channelPageSize"],
                "channelLimit": this["channelPageSize"]
              };
            return this["selectedDeviceId"] && (_0x3fec68["deviceId"] = this["selectedDeviceId"]), this["channelKeyword"]["trim"]() && (_0x3fec68["channelKeyword"] = this["channelKeyword"]["trim"]()), _0x3fec68;
          },
          "hashList": function (_0x5c0e2c, _0x1c3854) {
            var _0x40c9c4 = _0x4936af,
              _0x42b0c2 = 0x811c9dc5,
              _0x4d5f3a = function (_0x183ebb) {
                var _0xfee612 = a76_0x3ce2;
                for (var _0x1c3245 = String(null == _0x183ebb ? "" : _0x183ebb), _0x449484 = 0x0; _0x449484 < _0x1c3245["length"]; _0x449484++) _0x42b0c2 ^= _0x1c3245["charCodeAt"](_0x449484), _0x42b0c2 = Math["imul"](_0x42b0c2, 0x1000193);
              },
              _0x4dea30 = _0x5c0e2c || [];
            _0x4d5f3a(_0x4dea30["length"]);
            for (var _0x3439f6 = 0x0; _0x3439f6 < _0x4dea30["length"]; _0x3439f6++) for (var _0x422147 = _0x4dea30[_0x3439f6], _0x3b7540 = 0x0; _0x3b7540 < _0x1c3854["length"]; _0x3b7540++) _0x4d5f3a(_0x422147[_0x1c3854[_0x3b7540]]);
            return _0x42b0c2 >>> 0x0;
          },
          "applyStatus": function (_0x75af2d) {
            var _0x12c6c1 = _0x4936af,
              _0x3ddb9d = this["hashList"](_0x75af2d["devices"], ["deviceId", "online", "channels", "ip"]),
              _0x2ce42a = this["hashList"](_0x75af2d["channels"], ["deviceId", "status", "name"]),
              _0x1f024c = _0x3ddb9d !== this["deviceSignature"] || !this["statusInitialized"],
              _0x5c1af2 = _0x2ce42a !== this["channelSignature"] || !this["statusInitialized"],
              _0x293bb4 = !!_0x75af2d["channelPaged"];
            this["statusInitialized"] = !0x0, this["deviceSignature"] = _0x3ddb9d, this["channelSignature"] = _0x2ce42a, this["status"]["running"] = _0x75af2d["running"], this["status"]["lastError"] = _0x75af2d["lastError"], this["status"]["onlineDevices"] = _0x75af2d["onlineDevices"], this["status"]["totalDevices"] = _0x75af2d["totalDevices"], this["status"]["totalChannels"] = _0x75af2d["totalChannels"], this["status"]["allChannels"] = _0x75af2d["allChannels"], this["status"]["channelPaged"] = _0x293bb4, this["status"]["health"] = _0x75af2d["health"] || {}, this["status"]["outputs"] = _0x75af2d["outputs"] || {}, _0x1f024c && (this["status"]["devices"] = _0x75af2d["devices"] || [], this["rebuildDeviceIndex"]()), (_0x293bb4 || _0x5c1af2) && (this["status"]["channels"] = _0x75af2d["channels"] || [], this["channelRowCache"] = {});
          },
          "rebuildDeviceIndex": function () {
            var _0xb66dad = _0x4936af;
            for (var _0x511cdb = {}, _0x26093c = this["status"]["devices"] || [], _0x2361c1 = 0x0; _0x2361c1 < _0x26093c["length"]; _0x2361c1++) _0x511cdb[_0x26093c[_0x2361c1]["deviceId"]] = !!_0x26093c[_0x2361c1]["online"];
            this["deviceOnlineMap"] = _0x511cdb;
          },
          "showTotal": function (_0x37bb6e) {
            return function (_0x52bd9a) {
              return _0x37bb6e + ": " + _0x52bd9a;
            };
          },
          "onDeviceKeywordChange": function () {
            var _0x681ddf = _0x4936af;
            this["devicePage"] = 0x1;
          },
          "onDeviceStatusFilterChange": function () {
            var _0x2c43af = _0x4936af,
              _0x58f630 = this;
            this["devicePage"] = 0x1, this["selectedDeviceId"] && !this["filteredDevices"]["some"](function (_0x23a3e4) {
              var _0x56418a = _0x2c43af;
              return _0x23a3e4["deviceId"] === _0x58f630["selectedDeviceId"];
            }) && this["selectDevice"]("");
          },
          "onChannelKeywordChange": function () {
            var _0x1c73ac = _0x4936af,
              _0xf0a4cc = this;
            this["channelPage"] = 0x1, this["status"]["channelPaged"] && (this["channelSearchTimer"] && clearTimeout(this["channelSearchTimer"]), this["channelSearchTimer"] = setTimeout(function () {
              var _0x3d4a2e = _0x1c73ac;
              _0xf0a4cc["channelSearchTimer"] = null, _0xf0a4cc["loadStatus"](!0x0);
            }, 0x12c));
          },
          "onDevicePageChange": function (_0x3b35a3, _0x54aeb6) {
            var _0x48638e = _0x4936af;
            this["devicePage"] = _0x3b35a3, this["devicePageSize"] = _0x54aeb6;
          },
          "onChannelPageChange": function (_0x462227, _0x31208e) {
            var _0x3ed2ed = _0x4936af;
            this["channelPage"] = _0x462227, this["channelPageSize"] = _0x31208e, this["status"]["channelPaged"] && this["loadStatus"](!0x0);
          },
          "onAutoRefreshChange": function (_0x10b7e7) {
            var _0x1946eb = _0x4936af;
            this["autoRefresh"] = _0x10b7e7;
          },
          "selectDevice": function (_0x33c59a) {
            var _0x4ec0aa = _0x4936af;
            this["selectedDeviceId"] = this["selectedDeviceId"] === _0x33c59a ? "" : _0x33c59a, this["channelPage"] = 0x1, this["status"]["channelPaged"] && this["loadStatus"](!0x0);
          },
          "channelRowProps": function (_0xf26853) {
            var _0x57966f = _0x4936af,
              _0x5c705b = this,
              _0x42ef20 = _0xf26853["stream"] || _0xf26853["deviceId"],
              _0x527782 = this["channelRowCache"][_0x42ef20];
            if (!_0x527782) {
              var _0x1f4402 = _0xf26853;
              _0x527782 = {
                "on": {
                  "click": function () {
                    var _0x936246 = _0x57966f;
                    return _0x5c705b["playChannel"](_0x1f4402);
                  }
                }
              }, this["channelRowCache"][_0x42ef20] = _0x527782;
            }
            return _0x527782;
          },
          "channelRowClass": function (_0x345351) {
            var _0x28b2cf = _0x4936af;
            return this["playerVisible"] && this["playerRecord"] && this["playerRecord"]["deviceId"] === _0x345351["deviceId"] ? "gb-device-row-selected" : "";
          },
          "formatTime": function (_0xfe4520) {
            var _0x1aec9c = _0x4936af;
            return _0xfe4520 ? String(_0xfe4520)["replace"]("T", " ")["slice"](0x0, 0x13) : "-";
          },
          "unregister": function (_0x56b8a1) {
            var _0x47d16a = _0x4936af,
              _0x1c7dd4 = this;
            Object(_0x6df776["Z"])({
              "deviceId": _0x56b8a1["deviceId"]
            })["then"](function (_0x5dac53) {
              var _0x1c34f5 = _0x47d16a,
                _0x167645 = _0x1c7dd4["payloadOf"](_0x5dac53);
              _0x167645 && 0x0 === _0x167645["code"] ? (_0x1c7dd4["$message"]["success"](_0x1c7dd4["$t"]("SystemParams.GB28181Server.Unregister") + " OK"), _0x1c7dd4["selectedDeviceId"] === _0x56b8a1["deviceId"] && (_0x1c7dd4["selectedDeviceId"] = "", _0x1c7dd4["channelPage"] = 0x1), _0x1c7dd4["loadStatus"](!0x0)) : _0x1c7dd4["$message"]["error"](_0x167645 && _0x167645["result"] || "error");
            })["catch"](function () {
              var _0x2122b8 = _0x47d16a;
              _0x1c7dd4["$message"]["error"]("error");
            });
          },
          "buildStreamUrl": function (_0x44d51a, _0x1e6487) {
            var _0x1efc22 = _0x4936af,
              _0x4763a4 = [];
            _0x44d51a["parentId"] && _0x44d51a["parentId"] !== _0x44d51a["deviceId"] && _0x4763a4["push"](_0x44d51a["parentId"]), _0x4763a4["push"](_0x44d51a["deviceId"] || _0x44d51a["stream"]);
            var _0x5eaff6 = _0x4763a4["map"](function (_0x1f922d) {
                return encodeURIComponent(_0x1f922d);
              })["join"]("/"),
              _0x505b88 = window["location"]["origin"];
            switch (_0x1e6487 || this["playerProtocol"]) {
              case "wsFlv":
                return _0x505b88["replace"](/^http/i, "ws") + "/gb28181/ws/" + _0x5eaff6 + ".flv";
              case "hls":
                return _0x505b88 + "/gb28181/hls/" + _0x5eaff6 + "/index.m3u8";
              case "webrtc":
                return _0x505b88 + "/gb28181/webrtc/" + _0x5eaff6;
              case "rtmp":
                return "rtmp://" + window["location"]["hostname"] + ":1935/live/" + _0x5eaff6;
              default:
                return _0x505b88 + "/gb28181/hdl/" + _0x5eaff6 + ".flv";
            }
          },
          "isVideoChannel": function (_0x1c82a2) {
            var _0x278807 = _0x4936af;
            if (!_0x1c82a2) return !0x1;
            if (Object["prototype"]["hasOwnProperty"]["call"](_0x1c82a2, "video")) return !!_0x1c82a2["video"];
            var _0xe0217d = String(_0x1c82a2["deviceId"] || "");
            if (!/^\d{20}$/["test"](_0xe0217d)) return !0x0;
            var _0x875663 = _0xe0217d["slice"](0xa, 0xd);
            return "131" === _0x875663 || "132" === _0x875663;
          },
          "channelAnalysisKey": function (_0xff3e3e) {
            var _0xd470ca = _0x4936af;
            return _0xff3e3e ? String(_0xff3e3e["deviceId"] || _0xff3e3e["stream"] || "") : "";
          },
          "errorTextOf": function (_0x7fc290) {
            var _0x54e60f = _0x4936af;
            return _0x7fc290 ? "string" == typeof _0x7fc290["result"] && _0x7fc290["result"] ? _0x7fc290["result"] : "string" == typeof _0x7fc290["msg"] && _0x7fc290["msg"] ? _0x7fc290["msg"] : "" : "";
          },
          "applyChannelAnalysisList": function (_0x5a9e9f) {
            var _0x1741d0 = _0x4936af,
              _0x31ebe7 = {};
            (_0x5a9e9f && Array["isArray"](_0x5a9e9f["list"]) ? _0x5a9e9f["list"] : [])["forEach"](function (_0x526783) {
              var _0x565186 = _0x1741d0;
              _0x526783 && _0x526783["channelId"] && (_0x31ebe7[String(_0x526783["channelId"])] = _0x526783);
            }), this["channelAnalysisMap"] = _0x31ebe7, this["channelAnalysisModels"] = _0x5a9e9f && Array["isArray"](_0x5a9e9f["models"]) ? _0x5a9e9f["models"] : [];
          },
          "refreshChannelAnalysisList": function () {
            var _0x50fbc3 = _0x4936af,
              _0x16eea2 = this;
            this["channelAnalysisRequesting"] || (this["channelAnalysisRequesting"] = !0x0, Object(_0x6df776["e"])({})["then"](function (_0x28a496) {
              var _0x3463b1 = _0x50fbc3,
                _0x56bceb = _0x16eea2["payloadOf"](_0x28a496);
              _0x56bceb && 0x0 === _0x56bceb["code"] && _0x56bceb["result"] && (_0x16eea2["applyChannelAnalysisList"](_0x56bceb["result"]), _0x16eea2["channelAnalysisRecord"] && (_0x16eea2["channelAnalysisConfigured"] = !!_0x16eea2["analysisOf"](_0x16eea2["channelAnalysisRecord"])));
            })["catch"](function () {})["then"](function () {
              var _0x9d3957 = _0x50fbc3;
              _0x16eea2["channelAnalysisRequesting"] = !0x1;
            }));
          },
          "analysisOf": function (_0x1e120e) {
            var _0x119dd7 = _0x4936af,
              _0x121e22 = this["channelAnalysisKey"](_0x1e120e);
            return _0x121e22 && this["channelAnalysisMap"][_0x121e22] || null;
          },
          "analysisTagLabel": function (_0x26bf0e) {
            var _0x5dd8bd = _0x4936af;
            return _0x26bf0e ? _0x26bf0e["enabled"] ? _0x26bf0e["active"] ? this["$t"]("SystemParams.GB28181Server.ChannelAnalysisActive") : this["$t"]("SystemParams.GB28181Server.ChannelAnalysisConfigured") : this["$t"]("SystemParams.GB28181Server.ChannelAnalysisInactive") : "";
          },
          "analysisTagColor": function (_0x3a2f66) {
            var _0x2516c8 = _0x4936af;
            return _0x3a2f66 && _0x3a2f66["enabled"] ? _0x3a2f66["active"] ? "green" : "blue" : "";
          },
          "analysisModelsText": function (_0x580924) {
            var _0x51de4d = _0x4936af,
              _0x55d4de = _0x580924 && Array["isArray"](_0x580924["models"]) ? _0x580924["models"] : [];
            return _0x55d4de["length"] ? _0x55d4de["join"](", ") : "-";
          },
          "analysisTooltip": function (_0x5a2b20) {
            var _0x1d17d4 = _0x4936af;
            return _0x5a2b20 ? this["analysisTagLabel"](_0x5a2b20) + ": " + this["analysisModelsText"](_0x5a2b20) : "";
          },
          "openChannelAnalysis": function (_0x594a91) {
            var _0x5ecaa6 = _0x4936af,
              _0x266415 = this;
            if (this["isVideoChannel"](_0x594a91)) {
              this["channelAnalysisRecord"] = _0x594a91, this["channelAnalysisVisible"] = !0x0, this["channelAnalysisSaving"] = !0x1, this["channelAnalysisLoading"] = !0x0;
              var _0x510b98 = this["channelAnalysisKey"](_0x594a91),
                _0x97d47d = this["channelAnalysisMap"][_0x510b98];
              this["channelAnalysisSelected"] = _0x97d47d && Array["isArray"](_0x97d47d["models"]) ? _0x97d47d["models"]["slice"]() : [], this["channelAnalysisEnabled"] = !_0x97d47d || !!_0x97d47d["enabled"], this["channelAnalysisConfigured"] = !!_0x97d47d, Object(_0x6df776["e"])({})["then"](function (_0x598179) {
                var _0x42ecea = _0x5ecaa6,
                  _0x1c7a90 = _0x266415["payloadOf"](_0x598179);
                if (_0x1c7a90 && 0x0 === _0x1c7a90["code"] && _0x1c7a90["result"]) {
                  _0x266415["applyChannelAnalysisList"](_0x1c7a90["result"]);
                  var _0x4e230d = _0x266415["channelAnalysisMap"][_0x510b98];
                  _0x266415["channelAnalysisSelected"] = _0x4e230d && Array["isArray"](_0x4e230d["models"]) ? _0x4e230d["models"]["slice"]() : [], _0x266415["channelAnalysisEnabled"] = !_0x4e230d || !!_0x4e230d["enabled"], _0x266415["channelAnalysisConfigured"] = !!_0x4e230d;
                } else _0x266415["$message"] && _0x266415["$message"]["error"](_0x266415["errorTextOf"](_0x1c7a90) || _0x266415["$t"]("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
              })["catch"](function () {
                var _0x52e5a1 = _0x5ecaa6;
                _0x266415["$message"] && _0x266415["$message"]["error"](_0x266415["$t"]("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
              })["then"](function () {
                var _0x3b036b = _0x5ecaa6;
                _0x266415["channelAnalysisLoading"] = !0x1;
              });
            }
          },
          "closeChannelAnalysis": function () {
            var _0x32972c = _0x4936af;
            this["channelAnalysisVisible"] = !0x1;
          },
          "saveChannelAnalysis": function () {
            var _0x2a9520 = _0x4936af,
              _0x261b0e = this,
              _0x43dc6c = this["channelAnalysisRecord"];
            if (_0x43dc6c && !this["channelAnalysisSaving"]) {
              var _0x37b50a = {};
              this["channelAnalysisModels"]["forEach"](function (_0x571407) {
                var _0x50da33 = _0x2a9520;
                _0x571407 && _0x571407["enabled"] && (_0x37b50a[_0x571407["name"]] = !0x0);
              });
              var _0x3f1e61 = (this["channelAnalysisSelected"] || [])["filter"](function (_0x33ea9c) {
                  return _0x37b50a[_0x33ea9c];
                }),
                _0x3171fe = !!this["channelAnalysisEnabled"];
              if (!_0x3171fe || _0x3f1e61["length"]) {
                this["channelAnalysisSaving"] = !0x0;
                var _0x51e229 = {
                  "channelId": _0x43dc6c["deviceId"] || _0x43dc6c["stream"] || "",
                  "deviceId": _0x43dc6c["parentId"] || _0x43dc6c["deviceId"] || "",
                  "channelName": _0x43dc6c["name"] || "",
                  "models": _0x3f1e61,
                  "enabled": _0x3171fe
                };
                Object(_0x6df776["f"])(_0x51e229)["then"](function (_0x51de51) {
                  var _0x3bddc0 = _0x2a9520,
                    _0xa94eac = _0x261b0e["payloadOf"](_0x51de51);
                  _0xa94eac && 0x0 === _0xa94eac["code"] ? (_0x261b0e["$message"] && _0x261b0e["$message"]["success"](_0x261b0e["$t"]("SystemParams.GB28181Server.ChannelAnalysisSaveSuccess")), _0x261b0e["channelAnalysisVisible"] = !0x1, _0x261b0e["refreshChannelAnalysisList"]()) : _0x261b0e["$message"] && _0x261b0e["$message"]["error"](_0x261b0e["errorTextOf"](_0xa94eac) || _0x261b0e["$t"]("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
                })["catch"](function () {
                  var _0x10d339 = _0x2a9520;
                  _0x261b0e["$message"] && _0x261b0e["$message"]["error"](_0x261b0e["$t"]("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
                })["then"](function () {
                  var _0xbd73ec = _0x2a9520;
                  _0x261b0e["channelAnalysisSaving"] = !0x1;
                });
              } else this["$message"] && this["$message"]["warning"](this["$t"]("SystemParams.GB28181Server.ChannelAnalysisModelRequired"));
            }
          },
          "deleteChannelAnalysis": function () {
            var _0x2112bf = _0x4936af,
              _0x3f55d5 = this,
              _0x4db137 = this["channelAnalysisRecord"];
            _0x4db137 && !this["channelAnalysisSaving"] && (this["channelAnalysisSaving"] = !0x0, Object(_0x6df776["d"])({
              "channelId": _0x4db137["deviceId"] || _0x4db137["stream"] || ""
            })["then"](function (_0x3246ac) {
              var _0x4a0613 = _0x2112bf,
                _0x49dcd8 = _0x3f55d5["payloadOf"](_0x3246ac);
              _0x49dcd8 && 0x0 === _0x49dcd8["code"] ? (_0x3f55d5["$message"] && _0x3f55d5["$message"]["success"](_0x3f55d5["$t"]("SystemParams.GB28181Server.ChannelAnalysisDeleteSuccess")), _0x3f55d5["channelAnalysisSelected"] = [], _0x3f55d5["channelAnalysisEnabled"] = !0x1, _0x3f55d5["channelAnalysisConfigured"] = !0x1, _0x3f55d5["channelAnalysisVisible"] = !0x1, _0x3f55d5["refreshChannelAnalysisList"]()) : _0x3f55d5["$message"] && _0x3f55d5["$message"]["error"](_0x3f55d5["errorTextOf"](_0x49dcd8) || _0x3f55d5["$t"]("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
            })["catch"](function () {
              var _0x55304d = _0x2112bf;
              _0x3f55d5["$message"] && _0x3f55d5["$message"]["error"](_0x3f55d5["$t"]("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
            })["then"](function () {
              var _0x56ccd0 = _0x2112bf;
              _0x3f55d5["channelAnalysisSaving"] = !0x1;
            }));
          },
          "isChannelOnline": function (_0x343223) {
            var _0x19c587 = _0x4936af;
            if (!_0x343223) return !0x1;
            if (_0x343223["status"] && "OFF" === String(_0x343223["status"])["toUpperCase"]()) return !0x1;
            var _0x2c3f43 = _0x343223["parentId"] || _0x343223["deviceId"];
            return !Object["prototype"]["hasOwnProperty"]["call"](this["deviceOnlineMap"], _0x2c3f43) || !!this["deviceOnlineMap"][_0x2c3f43];
          },
          "playChannel": function (_0x2df578) {
            var _0x115f11 = _0x4936af,
              _0x2b72ec = this;
            if (this["isVideoChannel"](_0x2df578)) {
              if (this["isChannelOnline"](_0x2df578)) {
                var _0x343694 = this["protocolOptions"]["find"](function (_0x9076a8) {
                  var _0x34270b = _0x115f11;
                  return _0x9076a8["value"] === _0x2b72ec["playerProtocol"];
                });
                _0x343694 && !_0x343694["disabled"] || (this["playerProtocol"] = "httpFlv"), this["playerRecord"] = _0x2df578, this["ptzDeviceId"] = _0x2df578["stream"] || _0x2df578["deviceId"] || "", this["ptzCurrent"] = {
                  "panAngle": "",
                  "tiltAngle": "",
                  "zoomMultiple": ""
                }, this["playerTitle"] = (_0x2df578["name"] || _0x2df578["deviceId"] || _0x2df578["stream"]) + " - " + this["$t"]("SystemParams.GB28181Server.PlayerTitle"), this["playerError"] = "", this["playerUrl"] = "", this["$nextTick"](function () {
                  var _0x266720 = _0x115f11;
                  _0x2b72ec["playerUrl"] = _0x2b72ec["buildStreamUrl"](_0x2df578, _0x2b72ec["playerProtocol"]), _0x2b72ec["playerVisible"] = !0x0;
                });
              } else this["$message"]["warning"](this["$t"]("SystemParams.GB28181Server.DeviceOfflineTip"));
            }
          },
          "onProtocolChange": function (_0x392c32) {
            var _0x29e9aa = _0x4936af,
              _0x4c0b40 = this;
            this["playerProtocol"] = _0x392c32, this["playerError"] = "", this["playerVisible"] && this["playerRecord"] && (this["playerUrl"] = "", this["$nextTick"](function () {
              var _0x7986b0 = _0x29e9aa;
              _0x4c0b40["playerUrl"] = _0x4c0b40["buildStreamUrl"](_0x4c0b40["playerRecord"], _0x392c32);
            }));
          },
          "onPlayerError": function () {
            var _0x2c8896 = _0x4936af;
            this["playerError"] = this["$t"]("SystemParams.GB28181Server.PlayFailedTip");
          },
          "onPlayerPlay": function () {
            var _0x10cdf8 = _0x4936af;
            this["playerError"] = "";
          },
          "retryPlay": function () {
            var _0x1474c6 = _0x4936af,
              _0x6d836f = this;
            if (this["loadStatus"](!0x0), this["playerRecord"]) this["playChannel"](this["playerRecord"]);else {
              this["playerError"] = "";
              var _0x29057c = this["playerUrl"];
              this["playerUrl"] = "", this["$nextTick"](function () {
                var _0x277709 = _0x1474c6;
                _0x6d836f["playerUrl"] = _0x29057c;
              });
            }
          },
          "copyText": function (_0x453723) {
            var _0x1bc05b = _0x4936af,
              _0x572657 = this;
            _0x453723 && navigator["clipboard"] && navigator["clipboard"]["writeText"] && navigator["clipboard"]["writeText"](_0x453723)["then"](function () {
              var _0xf7f53a = _0x1bc05b;
              _0x572657["$message"]["success"](_0x572657["$t"]("SystemParams.GB28181Server.CopyPlayUrl"));
            })["catch"](function () {});
          },
          "copyCurrentUrl": function () {
            var _0x31d0e0 = _0x4936af;
            this["copyText"](this["playerUrl"]);
          },
          "copyStreamURL": function (_0x48f33f) {
            var _0x1d86e2 = _0x4936af;
            this["copyText"](this["buildStreamUrl"](_0x48f33f));
          },
          "editInDeviceLibrary": function (_0xc05e37, _0x1417fb) {
            var _0x581f75 = _0x4936af,
              _0x2f9809 = this;
            if (!this["editingInLibrary"]) {
              var _0x3ea8b8 = _0x1417fb && _0xc05e37["parentId"] || _0xc05e37["deviceId"],
                _0x4e8432 = _0x1417fb ? _0xc05e37["deviceId"] : "",
                _0x12121c = _0x1417fb ? _0xc05e37["name"] || _0xc05e37["deviceId"] : _0xc05e37["deviceId"] || "";
              this["editingInLibrary"] = !0x0, Object(_0x6df776["H"])({
                "deviceId": _0x3ea8b8,
                "channelId": _0x4e8432,
                "name": _0x12121c
              })["then"](function (_0x2f9302) {
                var _0x50c926 = _0x581f75,
                  _0x316d41 = _0x2f9809["payloadOf"](_0x2f9302);
                if (_0x316d41 && 0x0 === _0x316d41["code"]) {
                  var _0x2c9fb9 = _0x316d41["result"] && _0x316d41["result"]["uuid"];
                  _0x2c9fb9 ? _0x2f9809["$router"]["push"]({
                    "path": "/DeviceLibraryConfig",
                    "query": {
                      "gbEditUuid": _0x2c9fb9
                    }
                  })["catch"](function () {}) : _0x2f9809["$message"] && _0x2f9809["$message"]["warning"]("设备已导入，但未返回设备UUID，请在设备管理中手动选择编辑");
                } else _0x2f9809["$message"] && _0x2f9809["$message"]["error"](_0x316d41 && _0x316d41["result"] || "error");
              })["catch"](function () {
                var _0x440a67 = _0x581f75;
                _0x2f9809["$message"] && _0x2f9809["$message"]["error"]("error");
              })["finally"](function () {
                var _0x1d748d = _0x581f75;
                _0x2f9809["editingInLibrary"] = !0x1;
              });
            }
          },
          "onPositionEvent": function (_0x377ec3) {
            var _0x3497ef = _0x4936af;
            _0x377ec3 && _0x377ec3["DeviceID"] && (this["latestPosition"] = _0x377ec3, this["eventVisible"] && "position" === this["eventTab"] && this["loadPositionEvents"]());
          },
          "openEventCenter": function () {
            var _0x141b74 = _0x4936af;
            this["eventVisible"] = !0x0, this["loadEventData"]();
          },
          "loadEventData": function () {
            var _0x5144b9 = _0x4936af;
            this["loadAlarmEvents"](), this["loadPositionEvents"]();
          },
          "loadAlarmEvents": function () {
            var _0x6928a7 = _0x4936af,
              _0xbe373b = this;
            this["eventLoading"] = !0x0, Object(_0x6df776["n"])({
              "deviceId": this["eventDeviceId"] || "",
              "limit": 0x64
            })["then"](function (_0x54bb8a) {
              var _0x1cf10c = _0x6928a7,
                _0x15f47b = _0xbe373b["payloadOf"](_0x54bb8a);
              _0x15f47b && 0x0 === _0x15f47b["code"] && Array["isArray"](_0x15f47b["result"]) && (_0xbe373b["alarmEvents"] = _0x15f47b["result"]);
            })["catch"](function () {})["finally"](function () {
              var _0x328423 = _0x6928a7;
              _0xbe373b["eventLoading"] = !0x1;
            });
          },
          "loadPositionEvents": function () {
            var _0x2ddedb = _0x4936af,
              _0x49049b = this;
            Object(_0x6df776["p"])({
              "deviceId": this["eventDeviceId"] || "",
              "limit": 0x64
            })["then"](function (_0x1d9bef) {
              var _0x46b73 = _0x2ddedb,
                _0x3ab6bb = _0x49049b["payloadOf"](_0x1d9bef);
              _0x3ab6bb && 0x0 === _0x3ab6bb["code"] && Array["isArray"](_0x3ab6bb["result"]) && (_0x49049b["positionEvents"] = _0x3ab6bb["result"]);
            })["catch"](function () {});
          },
          "subscribeEvent": function () {
            var _0x18a0be = _0x4936af,
              _0x55e512 = this;
            this["eventDeviceId"] && (this["subscribeLoading"] = !0x0, Object(_0x6df776["X"])({
              "deviceId": this["eventDeviceId"],
              "event": this["eventType"],
              "duration": 0xe10
            })["then"](function (_0x337428) {
              var _0x44e115 = _0x18a0be,
                _0x5d2436 = _0x55e512["payloadOf"](_0x337428);
              _0x5d2436 && 0x0 === _0x5d2436["code"] ? _0x55e512["$message"] && _0x55e512["$message"]["success"](_0x55e512["$t"]("SystemParams.GB28181Server.SubscribeSuccess")) : _0x55e512["$message"] && _0x55e512["$message"]["error"](_0x5d2436 && _0x5d2436["msg"] || _0x55e512["$t"]("SystemParams.GB28181Server.SubscribeFailed"));
            })["catch"](function () {
              var _0x1ade63 = _0x18a0be;
              _0x55e512["$message"] && _0x55e512["$message"]["error"](_0x55e512["$t"]("SystemParams.GB28181Server.SubscribeFailed"));
            })["finally"](function () {
              _0x55e512["subscribeLoading"] = !0x1;
            }));
          },
          "onTalkChange": function (_0x3d2149) {
            var _0x42d9cf = _0x4936af;
            !_0x3d2149 && this["playerVisible"] && this["retryPlay"]();
          },
          "onPTZPositionEvent": function (_0x84fdd0) {
            var _0x16c4a2 = _0x4936af;
            if (_0x84fdd0 && this["playerVisible"]) {
              var _0x581ab2 = this["playerRecord"] && this["playerRecord"]["deviceId"],
                _0x46e2c7 = this["ptzDeviceId"];
              _0x46e2c7 && _0x84fdd0["DeviceID"] !== _0x46e2c7 && _0x84fdd0["ChannelID"] !== _0x46e2c7 && (!_0x581ab2 || _0x84fdd0["DeviceID"] !== _0x581ab2 && _0x84fdd0["ChannelID"] !== _0x581ab2) || (this["ptzCurrent"] = {
                "panAngle": _0x84fdd0["PanAngle"] || "",
                "tiltAngle": _0x84fdd0["TiltAngle"] || "",
                "zoomMultiple": _0x84fdd0["ZoomMultiple"] || ""
              });
            }
          },
          "ptzSend": function (_0x1ee4b9) {
            var _0x41b759 = _0x4936af;
            if (this["ptzDeviceId"]) {
              var _0x36e025 = Number(this["ptzSpeed"]) || 0x80,
                _0x2aadce = 0x9 === _0x1ee4b9 || 0xa === _0x1ee4b9 ? Math["max"](0x1, Math["min"](0xf, Math["round"](_0x36e025 / 0x11))) : 0x0;
              Object(_0x6df776["g"])({
                "deviceId": this["ptzDeviceId"],
                "action": _0x1ee4b9,
                "pan": _0x36e025,
                "tilt": _0x36e025,
                "zoom": _0x2aadce
              })["catch"](function () {});
            }
          },
          "ptzMove": function (_0x4d70f7) {
            var _0x394c75 = _0x4936af,
              _0x5e9244 = this;
            this["ptzRepeatTimer"] && (clearInterval(this["ptzRepeatTimer"]), this["ptzRepeatTimer"] = null), this["ptzSend"](_0x4d70f7), this["ptzRepeatTimer"] = setInterval(function () {
              return _0x5e9244["ptzSend"](_0x4d70f7);
            }, 0xb4);
          },
          "ptzStop": function () {
            var _0x5a94cd = _0x4936af;
            this["ptzRepeatTimer"] && (clearInterval(this["ptzRepeatTimer"]), this["ptzRepeatTimer"] = null), this["ptzSend"](0x0);
          },
          "submitPTZPrecise": function () {
            var _0x5c587d = _0x4936af,
              _0x36bdfc = this;
            if (this["ptzDeviceId"]) {
              var _0x210569 = this["ptzPrecise"] || {};
              void 0x0 !== _0x210569["pan"] || void 0x0 !== _0x210569["tilt"] || void 0x0 !== _0x210569["zoom"] ? (this["ptzSubmitting"] = !0x0, Object(_0x6df776["j"])({
                "deviceId": this["ptzDeviceId"],
                "panAngle": void 0x0 === _0x210569["pan"] || null === _0x210569["pan"] ? void 0x0 : String(_0x210569["pan"]),
                "tiltAngle": void 0x0 === _0x210569["tilt"] || null === _0x210569["tilt"] ? void 0x0 : String(_0x210569["tilt"]),
                "zoomMultiple": void 0x0 === _0x210569["zoom"] || null === _0x210569["zoom"] ? void 0x0 : String(_0x210569["zoom"])
              })["then"](function (_0x1bb61c) {
                var _0x5d9387 = _0x5c587d;
                _0x36bdfc["ptzSubmitting"] = !0x1;
                var _0x1faeb5 = _0x36bdfc["payloadOf"](_0x1bb61c);
                _0x1faeb5 && 0x0 === _0x1faeb5["code"] ? _0x36bdfc["$message"] && _0x36bdfc["$message"]["success"](_0x36bdfc["$t"]("SystemParams.GB28181Server.PTZSendSuccess")) : _0x36bdfc["$message"] && _0x36bdfc["$message"]["error"](_0x1faeb5 && (_0x1faeb5["msg"] || _0x1faeb5["result"]) || "error");
              })["catch"](function () {
                var _0x45e7cc = _0x5c587d;
                _0x36bdfc["ptzSubmitting"] = !0x1, _0x36bdfc["$message"] && _0x36bdfc["$message"]["error"]("error");
              })) : this["$message"] && this["$message"]["warning"](this["$t"]("SystemParams.GB28181Server.PTZPreciseTip"));
            }
          },
          "queryPTZPosition": function () {
            var _0x5f0f7f = _0x4936af,
              _0x530853 = this;
            this["ptzDeviceId"] && Object(_0x6df776["h"])({
              "deviceId": this["ptzDeviceId"]
            })["then"](function (_0xbabaa) {
              var _0x47e844 = _0x5f0f7f,
                _0x1e9dda = _0x530853["payloadOf"](_0xbabaa);
              _0x1e9dda && 0x0 === _0x1e9dda["code"] ? _0x530853["$message"] && _0x530853["$message"]["success"](_0x530853["$t"]("SystemParams.GB28181Server.PTZQuerySent")) : _0x530853["$message"] && _0x530853["$message"]["error"](_0x1e9dda && (_0x1e9dda["msg"] || _0x1e9dda["result"]) || "error");
            })["catch"](function () {});
          },
          "onPTZSubscribeChange": function (_0x35d303) {
            var _0x27660a = _0x4936af,
              _0x364f19 = this;
            this["ptzDeviceId"] && Object(_0x6df776["i"])({
              "deviceId": this["ptzDeviceId"],
              "interval": 0x0,
              "duration": _0x35d303 ? 0xe10 : 0x0
            })["then"](function (_0xe7aa85) {
              var _0x236a3b = _0x27660a,
                _0x237662 = _0x364f19["payloadOf"](_0xe7aa85);
              _0x237662 && 0x0 === _0x237662["code"] ? (_0x364f19["ptzPositionSubscribed"] = _0x35d303, _0x364f19["$message"] && _0x364f19["$message"]["success"](_0x364f19["$t"]("SystemParams.GB28181Server.SubscribeSuccess"))) : _0x364f19["$message"] && _0x364f19["$message"]["error"](_0x237662 && (_0x237662["msg"] || _0x237662["result"]) || "error");
            })["catch"](function () {
              var _0x38c531 = _0x27660a;
              _0x364f19["$message"] && _0x364f19["$message"]["error"](_0x364f19["$t"]("SystemParams.GB28181Server.SubscribeFailed"));
            });
          }
        }, "formatTime", function (_0x7e2fd7) {
          var _0x332f7f = _0x4936af;
          if (!_0x7e2fd7) return "";
          var _0x2c2abf = new Date(_0x7e2fd7);
          if (isNaN(_0x2c2abf["getTime"]())) return String(_0x7e2fd7);
          var _0x41ec19 = function (_0x1074ff) {
            return _0x1074ff < 0xa ? "0" + _0x1074ff : "" + _0x1074ff;
          };
          return ""["concat"](_0x2c2abf["getFullYear"](), "-")["concat"](_0x41ec19(_0x2c2abf["getMonth"]() + 0x1), "-")["concat"](_0x41ec19(_0x2c2abf["getDate"]()), " ")["concat"](_0x41ec19(_0x2c2abf["getHours"]()), ":")["concat"](_0x41ec19(_0x2c2abf["getMinutes"]()), ":")["concat"](_0x41ec19(_0x2c2abf["getSeconds"]()));
        })
      },
      _0x23e8a6 = (_0xf7c70f("cb29c"), Object(_0xda7b89["a"])(_0x5ad01d, function () {
        var _0x160ba8 = _0x4936af,
          _0xe0aee7 = this,
          _0x14bf01 = _0xe0aee7["_self"]["_c"];
        return _0x14bf01("a-card", [_0x14bf01("a-spin", {
          "attrs": {
            "spinning": _0xe0aee7["loading"]
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-device-header"
        }, [_0x14bf01("div", [_0x14bf01("div", {
          "staticClass": "gb-device-title"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.DeviceManagerTitle")))]), _0x14bf01("div", {
          "staticClass": "gb-device-desc"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.DeviceManagerDesc")))])]), _0x14bf01("div", {
          "staticClass": "gb-device-tools"
        }, [_0x14bf01("a-input", {
          "staticStyle": {
            "width": "220px"
          },
          "attrs": {
            "size": "small",
            "allow-clear": "",
            "placeholder": _0xe0aee7["deviceSearchPlaceholder"]
          },
          "on": {
            "change": _0xe0aee7["onDeviceKeywordChange"]
          },
          "model": {
            "value": _0xe0aee7["deviceKeyword"],
            "callback": function (_0x46293e) {
              var _0x59e6d6 = _0x160ba8;
              _0xe0aee7["deviceKeyword"] = _0x46293e;
            },
            "expression": "deviceKeyword"
          }
        }), _0x14bf01("span", {
          "staticClass": "gb-device-auto"
        }, [_0x14bf01("a-switch", {
          "attrs": {
            "checked": _0xe0aee7["autoRefresh"],
            "size": "small"
          },
          "on": {
            "change": _0xe0aee7["onAutoRefreshChange"]
          }
        }), _0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.AutoRefresh")) + " ")], 0x1), _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "icon": "reload"
          },
          "on": {
            "click": function (_0x5521aa) {
              return _0xe0aee7["loadStatus"](!0x0);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Refresh")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "icon": "alert"
          },
          "on": {
            "click": _0xe0aee7["openEventCenter"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.EventCenter")))])], 0x1)]), _0x14bf01("a-row", {
          "staticClass": "gb-device-summary",
          "attrs": {
            "gutter": 0xc
          }
        }, [_0x14bf01("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0xc,
            "lg": 0x6
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric"
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric-label"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Status")))]), _0x14bf01("div", {
          "staticClass": "gb-metric-value"
        }, [_0x14bf01("a-tag", {
          "attrs": {
            "color": _0xe0aee7["status"]["running"] ? "green" : "red"
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["status"]["running"] ? _0xe0aee7["$t"]("SystemParams.GB28181Server.Running") : _0xe0aee7["$t"]("SystemParams.GB28181Server.Stopped")) + " ")]), !_0xe0aee7["status"]["running"] && _0xe0aee7["status"]["lastError"] ? _0x14bf01("div", {
          "staticStyle": {
            "color": "#f5222d",
            "font-size": "12px",
            "margin-top": "4px"
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.StartError")) + ": " + _0xe0aee7["_s"](_0xe0aee7["status"]["lastError"]) + " ")]) : _0xe0aee7["_e"]()], 0x1)])]), _0x14bf01("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0xc,
            "lg": 0x6
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric"
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric-label"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.OnlineDevices")))]), _0x14bf01("div", {
          "staticClass": "gb-metric-value"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["status"]["onlineDevices"] || 0x0) + " / " + _0xe0aee7["_s"](_0xe0aee7["status"]["totalDevices"] || _0xe0aee7["devices"]["length"]))])])]), _0x14bf01("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0xc,
            "lg": 0x6
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric"
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric-label"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.TotalDevices")))]), _0x14bf01("div", {
          "staticClass": "gb-metric-value"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["status"]["totalDevices"] || _0xe0aee7["devices"]["length"]))])])]), _0x14bf01("a-col", {
          "attrs": {
            "xs": 0x18,
            "sm": 0xc,
            "lg": 0x6
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric"
        }, [_0x14bf01("div", {
          "staticClass": "gb-metric-label"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.TotalChannels")))]), _0x14bf01("div", {
          "staticClass": "gb-metric-value"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["status"]["allChannels"] || _0xe0aee7["channels"]["length"]))])])])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-probe"
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.HealthSummary")) + ": " + _0xe0aee7["_s"](_0xe0aee7["health"]["sipAddr"] || "-") + " (" + _0xe0aee7["_s"](_0xe0aee7["health"]["sipProtocol"] || "-") + ") · " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ActiveSessions")) + ": " + _0xe0aee7["_s"](_0xe0aee7["health"]["activeSessions"] || 0x0) + " · " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Streams")) + ": " + _0xe0aee7["_s"]((_0xe0aee7["health"]["streams"] || [])["length"]) + " · " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.CascadeStatus")) + ": " + _0xe0aee7["_s"](_0xe0aee7["cascadeState"]) + " ")]), _0x14bf01("div", {
          "staticClass": "gb-split"
        }, [_0x14bf01("div", {
          "staticClass": "gb-split-pane gb-device-pane"
        }, [_0x14bf01("div", {
          "staticClass": "gb-pane-header"
        }, [_0x14bf01("span", {
          "staticClass": "gb-section-title"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.GroupStatus")))])]), _0x14bf01("div", {
          "staticClass": "gb-device-filter"
        }, [_0x14bf01("a-input", {
          "attrs": {
            "size": "small",
            "allow-clear": "",
            "placeholder": _0xe0aee7["deviceSearchPlaceholder"]
          },
          "on": {
            "change": _0xe0aee7["onDeviceKeywordChange"]
          },
          "model": {
            "value": _0xe0aee7["deviceKeyword"],
            "callback": function (_0x1fc0f9) {
              var _0x55c94d = _0x160ba8;
              _0xe0aee7["deviceKeyword"] = _0x1fc0f9;
            },
            "expression": "deviceKeyword"
          }
        }), _0x14bf01("a-radio-group", {
          "staticClass": "gb-device-status-filter",
          "attrs": {
            "size": "small",
            "button-style": "solid"
          },
          "on": {
            "change": _0xe0aee7["onDeviceStatusFilterChange"]
          },
          "model": {
            "value": _0xe0aee7["deviceStatusFilter"],
            "callback": function (_0x1beb85) {
              var _0x58daa0 = _0x160ba8;
              _0xe0aee7["deviceStatusFilter"] = _0x1beb85;
            },
            "expression": "deviceStatusFilter"
          }
        }, [_0x14bf01("a-radio-button", {
          "attrs": {
            "value": "all"
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.FilterAll")) + " (" + _0xe0aee7["_s"](_0xe0aee7["devices"]["length"]) + ") ")]), _0x14bf01("a-radio-button", {
          "attrs": {
            "value": "online"
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.FilterOnline")) + " (" + _0xe0aee7["_s"](_0xe0aee7["onlineDeviceCount"]) + ") ")]), _0x14bf01("a-radio-button", {
          "attrs": {
            "value": "offline"
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.FilterOffline")) + " (" + _0xe0aee7["_s"](_0xe0aee7["offlineDeviceCount"]) + ") ")])], 0x1)], 0x1), _0x14bf01("div", {
          "staticClass": "gb-device-list"
        }, [_0x14bf01("div", {
          "staticClass": "gb-device-item gb-device-item-all",
          "class": {
            "gb-device-item-active": !_0xe0aee7["selectedDeviceId"]
          },
          "on": {
            "click": function (_0x18a514) {
              var _0x4f3999 = _0x160ba8;
              return _0xe0aee7["selectDevice"]("");
            }
          }
        }, [_0x14bf01("span", {
          "staticClass": "gb-device-item-title"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.AllDevices")))]), _0x14bf01("span", {
          "staticClass": "gb-device-item-count"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.TotalDevices")) + ": " + _0xe0aee7["_s"](_0xe0aee7["filteredDevices"]["length"]))])]), _0xe0aee7["_l"](_0xe0aee7["pagedDevices"], function (_0x2301ef) {
          var _0x91d181 = _0x160ba8;
          return _0x14bf01("div", {
            "key": _0x2301ef["deviceId"],
            "staticClass": "gb-device-item",
            "class": {
              "gb-device-item-active": _0xe0aee7["selectedDeviceId"] === _0x2301ef["deviceId"]
            },
            "on": {
              "click": function (_0x39e080) {
                var _0x42f4e4 = _0x91d181;
                return _0xe0aee7["selectDevice"](_0x2301ef["deviceId"]);
              }
            }
          }, [_0x14bf01("div", {
            "staticClass": "gb-device-item-head"
          }, [_0x14bf01("span", {
            "staticClass": "gb-status-dot",
            "class": _0x2301ef["online"] ? "gb-status-dot-online" : "gb-status-dot-offline"
          }), _0x14bf01("span", {
            "staticClass": "gb-device-item-code",
            "attrs": {
              "title": _0x2301ef["deviceId"]
            }
          }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0x2301ef["deviceId"]))]), _0x14bf01("span", {
            "staticClass": "gb-device-item-channels"
          }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0x2301ef["channels"] || 0x0) + " " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.DeviceChannels")))])]), _0x14bf01("div", {
            "staticClass": "gb-device-item-meta"
          }, [_0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0x2301ef["ip"] || "-") + ":" + _0xe0aee7["_s"](_0x2301ef["port"] || "-"))]), _0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0x2301ef["transport"] || "-") + " · SIP " + _0xe0aee7["_s"](_0x2301ef["sipVersion"] || "-"))])]), _0x14bf01("div", {
            "staticClass": "gb-device-item-foot"
          }, [_0x14bf01("span", {
            "attrs": {
              "title": _0xe0aee7["formatTime"](_0x2301ef["registeredAt"])
            }
          }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["formatTime"](_0x2301ef["registeredAt"])))]), _0x14bf01("span", {
            "staticClass": "gb-action-links",
            "on": {
              "click": function (_0x9710f9) {
                _0x9710f9["stopPropagation"]();
              }
            }
          }, [_0x14bf01("a", {
            "on": {
              "click": function (_0x23380f) {
                var _0x92ee14 = _0x91d181;
                return _0xe0aee7["editInDeviceLibrary"](_0x2301ef, !0x1);
              }
            }
          }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.EditToDeviceLibrary")))]), _0x14bf01("a-divider", {
            "attrs": {
              "type": "vertical"
            }
          }), _0x14bf01("a-popconfirm", {
            "attrs": {
              "title": _0xe0aee7["$t"]("SystemParams.GB28181Server.UnregisterConfirm")
            },
            "on": {
              "confirm": function (_0x459464) {
                var _0xfc9a21 = _0x91d181;
                return _0xe0aee7["unregister"](_0x2301ef);
              }
            }
          }, [_0x14bf01("a", {
            "staticStyle": {
              "color": "#f5222d"
            }
          }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Unregister")))])])], 0x1)])]);
        }), _0xe0aee7["pagedDevices"]["length"] ? _0xe0aee7["_e"]() : _0x14bf01("a-empty")], 0x2), _0x14bf01("div", {
          "staticClass": "gb-pane-pager"
        }, [_0x14bf01("a-pagination", {
          "attrs": {
            "size": "small",
            "current": _0xe0aee7["devicePage"],
            "page-size": _0xe0aee7["devicePageSize"],
            "total": _0xe0aee7["filteredDevices"]["length"],
            "show-size-changer": !0x0,
            "page-size-options": ["20", "50", "100"],
            "show-total": _0xe0aee7["showTotal"](_0xe0aee7["$t"]("SystemParams.GB28181Server.TotalDevices"))
          },
          "on": {
            "change": _0xe0aee7["onDevicePageChange"],
            "showSizeChange": _0xe0aee7["onDevicePageChange"]
          }
        })], 0x1)]), _0x14bf01("div", {
          "staticClass": "gb-split-pane gb-channel-pane"
        }, [_0x14bf01("div", {
          "staticClass": "gb-pane-header"
        }, [_0x14bf01("span", {
          "staticClass": "gb-section-title"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelList")))]), _0x14bf01("span", {
          "staticClass": "gb-pane-scope",
          "attrs": {
            "title": _0xe0aee7["selectedDeviceId"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["selectedDeviceId"] || _0xe0aee7["$t"]("SystemParams.GB28181Server.AllDevices")))])]), _0x14bf01("div", {
          "staticClass": "gb-channel-filter"
        }, [_0x14bf01("div", {
          "staticClass": "gb-channel-filter-left"
        }, [_0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.TotalChannels")) + ": " + _0xe0aee7["_s"](_0xe0aee7["channelTotal"]))]), _0xe0aee7["selectedDeviceId"] ? _0x14bf01("a", {
          "on": {
            "click": function (_0x364329) {
              var _0x3e0924 = _0x160ba8;
              return _0xe0aee7["selectDevice"]("");
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.AllDevices")))]) : _0xe0aee7["_e"]()]), _0x14bf01("a-input", {
          "staticStyle": {
            "width": "240px"
          },
          "attrs": {
            "size": "small",
            "allow-clear": "",
            "placeholder": _0xe0aee7["channelSearchPlaceholder"]
          },
          "on": {
            "change": _0xe0aee7["onChannelKeywordChange"]
          },
          "model": {
            "value": _0xe0aee7["channelKeyword"],
            "callback": function (_0x53f11d) {
              var _0x76e4c6 = _0x160ba8;
              _0xe0aee7["channelKeyword"] = _0x53f11d;
            },
            "expression": "channelKeyword"
          }
        })], 0x1), _0x14bf01("a-table", {
          "staticClass": "gb-table gb-channel-table",
          "attrs": {
            "columns": _0xe0aee7["channelColumns"],
            "data-source": _0xe0aee7["pagedChannels"],
            "row-key": "stream",
            "size": "small",
            "pagination": !0x1,
            "scroll": {
              "y": 0x168
            },
            "customRow": _0xe0aee7["channelRowProps"],
            "rowClassName": _0xe0aee7["channelRowClass"]
          },
          "scopedSlots": _0xe0aee7["_u"]([{
            "key": "channelName",
            "fn": function (_0x3f1731, _0x10d934) {
              var _0x1c2a6f = _0x160ba8;
              return [_0x14bf01("div", {
                "staticClass": "gb-channel-name-cell"
              }, [_0x14bf01("span", {
                "staticClass": "gb-channel-name-text",
                "attrs": {
                  "title": _0x3f1731
                }
              }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0x3f1731))]), _0xe0aee7["analysisOf"](_0x10d934) ? _0x14bf01("a-tag", {
                "staticClass": "gb-channel-analysis-tag",
                "attrs": {
                  "color": _0xe0aee7["analysisTagColor"](_0xe0aee7["analysisOf"](_0x10d934)),
                  "title": _0xe0aee7["analysisTooltip"](_0xe0aee7["analysisOf"](_0x10d934))
                }
              }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["analysisTagLabel"](_0xe0aee7["analysisOf"](_0x10d934))))]) : _0xe0aee7["_e"]()], 0x1)];
            }
          }, {
            "key": "action",
            "fn": function (_0x5b354e, _0x5ad90a) {
              var _0x160e5e = _0x160ba8;
              return [_0x14bf01("span", {
                "staticClass": "gb-action-links"
              }, [_0xe0aee7["isVideoChannel"](_0x5ad90a) ? [_0x14bf01("a", {
                "on": {
                  "click": function (_0x164dff) {
                    var _0x5aa55e = _0x160e5e;
                    return _0x164dff["stopPropagation"](), _0xe0aee7["playChannel"](_0x5ad90a);
                  }
                }
              }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Play")))]), _0x14bf01("a-divider", {
                "attrs": {
                  "type": "vertical"
                }
              }), _0x14bf01("a", {
                "on": {
                  "click": function (_0x5aa358) {
                    var _0x28d0ff = _0x160e5e;
                    return _0x5aa358["stopPropagation"](), _0xe0aee7["copyStreamURL"](_0x5ad90a);
                  }
                }
              }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.CopyStreamURL")))]), _0x14bf01("a-divider", {
                "attrs": {
                  "type": "vertical"
                }
              }), _0x14bf01("a", {
                "on": {
                  "click": function (_0x24815e) {
                    var _0x4261cb = _0x160e5e;
                    return _0x24815e["stopPropagation"](), _0xe0aee7["editInDeviceLibrary"](_0x5ad90a, !0x0);
                  }
                }
              }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.EditToDeviceLibrary")))]), _0x14bf01("a-divider", {
                "attrs": {
                  "type": "vertical"
                }
              }), _0x14bf01("a", {
                "on": {
                  "click": function (_0x436494) {
                    var _0x14673f = _0x160e5e;
                    return _0x436494["stopPropagation"](), _0xe0aee7["openChannelAnalysis"](_0x5ad90a);
                  }
                }
              }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysis")))])] : _0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.AlarmChannel")))])], 0x2)];
            }
          }])
        }), _0x14bf01("div", {
          "staticClass": "gb-table-pager"
        }, [_0x14bf01("a-pagination", {
          "attrs": {
            "size": "small",
            "current": _0xe0aee7["channelPage"],
            "page-size": _0xe0aee7["channelPageSize"],
            "total": _0xe0aee7["channelTotal"],
            "show-size-changer": !0x0,
            "page-size-options": ["20", "50", "100"],
            "show-total": _0xe0aee7["showTotal"](_0xe0aee7["$t"]("SystemParams.GB28181Server.TotalChannels"))
          },
          "on": {
            "change": _0xe0aee7["onChannelPageChange"],
            "showSizeChange": _0xe0aee7["onChannelPageChange"]
          }
        })], 0x1)], 0x1)])], 0x1), _0x14bf01("a-modal", {
          "attrs": {
            "title": _0xe0aee7["playerTitle"],
            "footer": null,
            "width": 0x3c0,
            "destroyOnClose": !0x0
          },
          "model": {
            "value": _0xe0aee7["playerVisible"],
            "callback": function (_0x92638b) {
              var _0x328de4 = _0x160ba8;
              _0xe0aee7["playerVisible"] = _0x92638b;
            },
            "expression": "playerVisible"
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-player-toolbar"
        }, [_0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PlayProtocol")))]), _0x14bf01("a-select", {
          "staticStyle": {
            "width": "150px"
          },
          "attrs": {
            "value": _0xe0aee7["playerProtocol"],
            "size": "small"
          },
          "on": {
            "change": _0xe0aee7["onProtocolChange"]
          }
        }, _0xe0aee7["_l"](_0xe0aee7["protocolOptions"], function (_0x2aad28) {
          var _0x1dbdc5 = _0x160ba8;
          return _0x14bf01("a-select-option", {
            "key": _0x2aad28["value"],
            "attrs": {
              "disabled": _0x2aad28["disabled"]
            }
          }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0x2aad28["label"]) + " ")]);
        }), 0x1), _0xe0aee7["playerUrl"] ? _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "icon": "copy"
          },
          "on": {
            "click": _0xe0aee7["copyCurrentUrl"]
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.CopyPlayUrl")) + " ")]) : _0xe0aee7["_e"](), _0x14bf01("span", {
          "staticClass": "gb-player-url",
          "attrs": {
            "title": _0xe0aee7["playerUrl"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["playerUrl"]))])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-player-stage"
        }, [_0xe0aee7["playerUrl"] && _0xe0aee7["isLivePlayerProtocol"] ? _0x14bf01("LivePlayer", {
          "key": _0xe0aee7["playerUrl"],
          "attrs": {
            "video-url": _0xe0aee7["playerUrl"],
            "video-title": _0xe0aee7["playerTitle"],
            "aspect": "fullscreen",
            "fluent": "",
            "autoplay": "",
            "live": "",
            "stretch": ""
          },
          "on": {
            "error": _0xe0aee7["onPlayerError"],
            "play": _0xe0aee7["onPlayerPlay"]
          }
        }) : _0xe0aee7["playerUrl"] && "hls" === _0xe0aee7["playerProtocol"] ? _0x14bf01("GB28181HLSPlayer", {
          "key": _0xe0aee7["playerUrl"],
          "attrs": {
            "play-url": _0xe0aee7["playerUrl"],
            "video-title": _0xe0aee7["playerTitle"]
          },
          "on": {
            "error": _0xe0aee7["onPlayerError"],
            "play": _0xe0aee7["onPlayerPlay"]
          }
        }) : _0xe0aee7["playerUrl"] && "webrtc" === _0xe0aee7["playerProtocol"] ? _0x14bf01("GB28181WebRTCPlayer", {
          "key": _0xe0aee7["playerUrl"],
          "attrs": {
            "offer-url": _0xe0aee7["playerUrl"],
            "video-title": _0xe0aee7["playerTitle"]
          },
          "on": {
            "error": _0xe0aee7["onPlayerError"],
            "play": _0xe0aee7["onPlayerPlay"]
          }
        }) : _0xe0aee7["_e"](), "rtmp" === _0xe0aee7["playerProtocol"] ? _0x14bf01("div", {
          "staticClass": "gb-player-error"
        }, [_0x14bf01("div", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.RTMPExternalTip")))]), _0x14bf01("div", {
          "staticClass": "gb-player-url-inline"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["playerUrl"]))])]) : _0xe0aee7["playerError"] ? _0x14bf01("div", {
          "staticClass": "gb-player-error"
        }, [_0x14bf01("div", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["playerError"]))]), _0x14bf01("a-button", {
          "staticStyle": {
            "margin-top": "12px"
          },
          "attrs": {
            "size": "small",
            "type": "primary"
          },
          "on": {
            "click": _0xe0aee7["retryPlay"]
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Retry")) + " ")])], 0x1) : _0xe0aee7["_e"]()], 0x1), _0x14bf01("div", {
          "staticClass": "gb-ptz-panel"
        }, [_0x14bf01("div", {
          "staticClass": "gb-ptz-toolbar"
        }, [_0x14bf01("strong", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZControl")))]), _0x14bf01("span", {
          "staticClass": "gb-ptz-target",
          "attrs": {
            "title": _0xe0aee7["ptzDeviceId"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["ptzDeviceId"]))]), _0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZSpeed")))]), _0x14bf01("a-slider", {
          "staticStyle": {
            "width": "110px",
            "display": "inline-block",
            "vertical-align": "middle"
          },
          "attrs": {
            "min": 0x1,
            "max": 0xff
          },
          "model": {
            "value": _0xe0aee7["ptzSpeed"],
            "callback": function (_0x3a93f3) {
              var _0x367d30 = _0x160ba8;
              _0xe0aee7["ptzSpeed"] = _0x3a93f3;
            },
            "expression": "ptzSpeed"
          }
        }), _0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["ptzSpeed"]))]), _0x14bf01("a-switch", {
          "attrs": {
            "size": "small",
            "checked": _0xe0aee7["ptzPositionSubscribed"]
          },
          "on": {
            "change": _0xe0aee7["onPTZSubscribeChange"]
          }
        }), _0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZSubscribe")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "on": {
            "click": _0xe0aee7["queryPTZPosition"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZQuery")))])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-ptz-body"
        }, [_0x14bf01("div", {
          "staticClass": "gb-ptz-pad"
        }, [_0x14bf01("div", {
          "staticClass": "gb-ptz-row"
        }, [_0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x271e6c) {
              var _0x114152 = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x5);
            },
            "mouseup": function (_0x2ab291) {
              var _0x414677 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0xdd0e9a) {
              var _0x4a3737 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x24b5b3) {
              var _0x5c19a0 = _0x160ba8;
              return _0x24b5b3["preventDefault"](), _0xe0aee7["ptzMove"](0x5);
            },
            "touchend": function (_0x3e3c6b) {
              var _0x35e5c5 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZLeftUp")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x332da8) {
              var _0x2efba6 = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x3);
            },
            "mouseup": function (_0xfb821f) {
              var _0x313ef9 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x2c89a7) {
              var _0x5e504a = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x26f9a2) {
              var _0x559536 = _0x160ba8;
              return _0x26f9a2["preventDefault"](), _0xe0aee7["ptzMove"](0x3);
            },
            "touchend": function (_0x311700) {
              var _0x58693f = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZUp")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0xcbc938) {
              var _0x47c71d = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x6);
            },
            "mouseup": function (_0x14d4f2) {
              var _0x3581ec = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0xa58b22) {
              var _0x3fcf30 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x3ff09a) {
              var _0x4ade5e = _0x160ba8;
              return _0x3ff09a["preventDefault"](), _0xe0aee7["ptzMove"](0x6);
            },
            "touchend": function (_0x1f0765) {
              var _0x5af641 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZRightUp")))])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-ptz-row"
        }, [_0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x2e342b) {
              var _0x37d2be = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x1);
            },
            "mouseup": function (_0x5dac3c) {
              var _0xf8a536 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x5a7e82) {
              var _0x44cc08 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x24e345) {
              var _0x459e2e = _0x160ba8;
              return _0x24e345["preventDefault"](), _0xe0aee7["ptzMove"](0x1);
            },
            "touchend": function (_0x338ca6) {
              var _0x34797b = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZLeft")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "type": "primary"
          },
          "on": {
            "click": _0xe0aee7["ptzStop"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZStop")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x92d4f0) {
              return _0xe0aee7["ptzMove"](0x2);
            },
            "mouseup": function (_0x199979) {
              var _0x179b2e = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x5548dc) {
              var _0x2d97c9 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x413970) {
              var _0x228e52 = _0x160ba8;
              return _0x413970["preventDefault"](), _0xe0aee7["ptzMove"](0x2);
            },
            "touchend": function (_0x4f8f16) {
              var _0xfb4f5 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZRight")))])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-ptz-row"
        }, [_0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x37cea6) {
              var _0x135672 = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x7);
            },
            "mouseup": function (_0x51f169) {
              var _0x374a21 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x41b52d) {
              var _0x1df326 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x242dc3) {
              var _0x1d8dfe = _0x160ba8;
              return _0x242dc3["preventDefault"](), _0xe0aee7["ptzMove"](0x7);
            },
            "touchend": function (_0x1ada81) {
              var _0x243f9d = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZLeftDown")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x25e13b) {
              var _0x403687 = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x4);
            },
            "mouseup": function (_0x3c5ea6) {
              var _0x15bc9c = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x49945e) {
              var _0x527dde = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x106f6b) {
              var _0x461280 = _0x160ba8;
              return _0x106f6b["preventDefault"](), _0xe0aee7["ptzMove"](0x4);
            },
            "touchend": function (_0x1d83a8) {
              var _0x28c343 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZDown")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x82c7b) {
              var _0x516f4a = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x8);
            },
            "mouseup": function (_0x1001f2) {
              var _0x36658 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x1e2604) {
              var _0x44b93d = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x353687) {
              var _0xa15b1c = _0x160ba8;
              return _0x353687["preventDefault"](), _0xe0aee7["ptzMove"](0x8);
            },
            "touchend": function (_0x18a0f3) {
              var _0xc3d7dc = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZRightDown")))])], 0x1)]), _0x14bf01("div", {
          "staticClass": "gb-ptz-zoom"
        }, [_0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x5350a4) {
              var _0x1a3ee5 = _0x160ba8;
              return _0xe0aee7["ptzMove"](0x9);
            },
            "mouseup": function (_0x1d300f) {
              var _0x3fcb36 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x5cf1f3) {
              var _0x15d034 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x58f956) {
              var _0x23421c = _0x160ba8;
              return _0x58f956["preventDefault"](), _0xe0aee7["ptzMove"](0x9);
            },
            "touchend": function (_0x4cb7b8) {
              var _0x3cabdb = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZZoomIn")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x467c40) {
              var _0x56056e = _0x160ba8;
              return _0xe0aee7["ptzMove"](0xa);
            },
            "mouseup": function (_0x568997) {
              var _0x56697b = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x2df17e) {
              var _0x337606 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x229372) {
              var _0x137b6d = _0x160ba8;
              return _0x229372["preventDefault"](), _0xe0aee7["ptzMove"](0xa);
            },
            "touchend": function (_0x4ae067) {
              var _0x16f7ad = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZZoomOut")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x398cf5) {
              var _0x2733e6 = _0x160ba8;
              return _0xe0aee7["ptzMove"](0xb);
            },
            "mouseup": function (_0x357f8d) {
              var _0x3eb296 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x121696) {
              var _0x1112ac = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x50fb78) {
              var _0x5b65b8 = _0x160ba8;
              return _0x50fb78["preventDefault"](), _0xe0aee7["ptzMove"](0xb);
            },
            "touchend": function (_0x5cd682) {
              var _0x43f777 = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZFocusNear")))]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small"
          },
          "nativeOn": {
            "mousedown": function (_0x3cd544) {
              var _0x2b87bb = _0x160ba8;
              return _0xe0aee7["ptzMove"](0xc);
            },
            "mouseup": function (_0x469838) {
              var _0x476acf = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "mouseleave": function (_0x1c8e0c) {
              var _0x5eb1bc = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            },
            "touchstart": function (_0x4e6a2d) {
              var _0x1b4db9 = _0x160ba8;
              return _0x4e6a2d["preventDefault"](), _0xe0aee7["ptzMove"](0xc);
            },
            "touchend": function (_0x5082f2) {
              var _0x46075b = _0x160ba8;
              return _0xe0aee7["ptzStop"]["apply"](null, arguments);
            }
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZFocusFar")))])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-ptz-precise"
        }, [_0x14bf01("div", {
          "staticClass": "gb-ptz-readout"
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZCurrent")) + ": "), _0xe0aee7["ptzCurrent"]["panAngle"] || _0xe0aee7["ptzCurrent"]["tiltAngle"] || _0xe0aee7["ptzCurrent"]["zoomMultiple"] ? _0x14bf01("span", [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTPanAngle")) + " " + _0xe0aee7["_s"](_0xe0aee7["ptzCurrent"]["panAngle"] || "--") + "° / " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTTiltAngle")) + " " + _0xe0aee7["_s"](_0xe0aee7["ptzCurrent"]["tiltAngle"] || "--") + "° / " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZZoomMultiple")) + " " + _0xe0aee7["_s"](_0xe0aee7["ptzCurrent"]["zoomMultiple"] || "--") + " ")]) : _0x14bf01("span", [_0xe0aee7["_v"]("--")])]), _0x14bf01("div", {
          "staticClass": "gb-ptz-inputs"
        }, [_0x14bf01("a-input-number", {
          "staticStyle": {
            "width": "115px"
          },
          "attrs": {
            "size": "small",
            "placeholder": _0xe0aee7["$t"]("SystemParams.GB28181Server.PTPanAngle")
          },
          "model": {
            "value": _0xe0aee7["ptzPrecise"]["pan"],
            "callback": function (_0x32a50a) {
              var _0x449ab3 = _0x160ba8;
              _0xe0aee7["$set"](_0xe0aee7["ptzPrecise"], "pan", _0x32a50a);
            },
            "expression": "ptzPrecise.pan"
          }
        }), _0x14bf01("a-input-number", {
          "staticStyle": {
            "width": "115px"
          },
          "attrs": {
            "size": "small",
            "placeholder": _0xe0aee7["$t"]("SystemParams.GB28181Server.PTTiltAngle")
          },
          "model": {
            "value": _0xe0aee7["ptzPrecise"]["tilt"],
            "callback": function (_0x3dea32) {
              var _0xef64c1 = _0x160ba8;
              _0xe0aee7["$set"](_0xe0aee7["ptzPrecise"], "tilt", _0x3dea32);
            },
            "expression": "ptzPrecise.tilt"
          }
        }), _0x14bf01("a-input-number", {
          "staticStyle": {
            "width": "115px"
          },
          "attrs": {
            "size": "small",
            "placeholder": _0xe0aee7["$t"]("SystemParams.GB28181Server.PTZZoomMultiple")
          },
          "model": {
            "value": _0xe0aee7["ptzPrecise"]["zoom"],
            "callback": function (_0x41c204) {
              var _0x5c11f7 = _0x160ba8;
              _0xe0aee7["$set"](_0xe0aee7["ptzPrecise"], "zoom", _0x41c204);
            },
            "expression": "ptzPrecise.zoom"
          }
        }), _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "type": "primary",
            "loading": _0xe0aee7["ptzSubmitting"]
          },
          "on": {
            "click": _0xe0aee7["submitPTZPrecise"]
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.PTZPreciseGo")) + " ")])], 0x1)])])]), _0xe0aee7["playerVisible"] && _0xe0aee7["ptzDeviceId"] ? _0x14bf01("GB28181TalkPanel", {
          "attrs": {
            "device-id": _0xe0aee7["ptzDeviceId"]
          },
          "on": {
            "change": _0xe0aee7["onTalkChange"]
          }
        }) : _0xe0aee7["_e"]()], 0x1), _0x14bf01("a-modal", {
          "attrs": {
            "title": _0xe0aee7["$t"]("SystemParams.GB28181Server.EventCenter"),
            "width": 0x3e8,
            "footer": null,
            "destroyOnClose": !0x0
          },
          "model": {
            "value": _0xe0aee7["eventVisible"],
            "callback": function (_0x43db9d) {
              var _0x6e29cc = _0x160ba8;
              _0xe0aee7["eventVisible"] = _0x43db9d;
            },
            "expression": "eventVisible"
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-event-toolbar"
        }, [_0x14bf01("a-select", {
          "staticStyle": {
            "width": "260px"
          },
          "attrs": {
            "size": "small",
            "allow-clear": "",
            "placeholder": _0xe0aee7["$t"]("SystemParams.GB28181Server.AllDevices")
          },
          "model": {
            "value": _0xe0aee7["eventDeviceId"],
            "callback": function (_0x58e66d) {
              var _0x2917e7 = _0x160ba8;
              _0xe0aee7["eventDeviceId"] = _0x58e66d;
            },
            "expression": "eventDeviceId"
          }
        }, _0xe0aee7["_l"](_0xe0aee7["devices"], function (_0x20491b) {
          var _0x49372e = _0x160ba8;
          return _0x14bf01("a-select-option", {
            "key": _0x20491b["deviceId"],
            "attrs": {
              "value": _0x20491b["deviceId"]
            }
          }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0x20491b["deviceId"]))]);
        }), 0x1), _0x14bf01("a-select", {
          "staticStyle": {
            "width": "160px"
          },
          "attrs": {
            "size": "small"
          },
          "model": {
            "value": _0xe0aee7["eventType"],
            "callback": function (_0x2cc304) {
              var _0x4f2db1 = _0x160ba8;
              _0xe0aee7["eventType"] = _0x2cc304;
            },
            "expression": "eventType"
          }
        }, [_0x14bf01("a-select-option", {
          "attrs": {
            "value": "MobilePosition"
          }
        }, [_0xe0aee7["_v"]("MobilePosition")]), _0x14bf01("a-select-option", {
          "attrs": {
            "value": "Alarm"
          }
        }, [_0xe0aee7["_v"]("Alarm")]), _0x14bf01("a-select-option", {
          "attrs": {
            "value": "Catalog"
          }
        }, [_0xe0aee7["_v"]("Catalog")])], 0x1), _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "type": "primary",
            "disabled": !_0xe0aee7["eventDeviceId"] || _0xe0aee7["subscribeLoading"]
          },
          "on": {
            "click": _0xe0aee7["subscribeEvent"]
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.SubscribeEvent")) + " ")]), _0x14bf01("a-button", {
          "attrs": {
            "size": "small",
            "icon": "reload"
          },
          "on": {
            "click": _0xe0aee7["loadEventData"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.Refresh")))])], 0x1), _0xe0aee7["latestPosition"] ? _0x14bf01("div", {
          "staticClass": "gb-latest-position"
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.LatestPosition")) + ": " + _0xe0aee7["_s"](_0xe0aee7["latestPosition"]["DeviceID"]) + " / " + _0xe0aee7["_s"](_0xe0aee7["latestPosition"]["ChannelID"]) + " — " + _0xe0aee7["_s"](_0xe0aee7["latestPosition"]["Longitude"]) + ", " + _0xe0aee7["_s"](_0xe0aee7["latestPosition"]["Latitude"]) + " (" + _0xe0aee7["_s"](_0xe0aee7["formatTime"](_0xe0aee7["latestPosition"]["HappenTime"])) + ") ")]) : _0xe0aee7["_e"](), _0x14bf01("a-tabs", {
          "attrs": {
            "size": "small"
          },
          "model": {
            "value": _0xe0aee7["eventTab"],
            "callback": function (_0x3d5dcc) {
              _0xe0aee7["eventTab"] = _0x3d5dcc;
            },
            "expression": "eventTab"
          }
        }, [_0x14bf01("a-tab-pane", {
          "key": "alarm",
          "attrs": {
            "tab": _0xe0aee7["$t"]("SystemParams.GB28181Server.AlarmChannel")
          }
        }, [_0x14bf01("a-table", {
          "attrs": {
            "row-key": "ID",
            "size": "small",
            "columns": _0xe0aee7["alarmEventColumns"],
            "data-source": _0xe0aee7["alarmEvents"],
            "pagination": {
              "pageSize": 0xa
            },
            "loading": _0xe0aee7["eventLoading"]
          },
          "scopedSlots": _0xe0aee7["_u"]([{
            "key": "happenTime",
            "fn": function (_0x5ea3df) {
              var _0x26a4a0 = _0x160ba8;
              return [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["formatTime"](_0x5ea3df)))];
            }
          }])
        })], 0x1), _0x14bf01("a-tab-pane", {
          "key": "position",
          "attrs": {
            "tab": _0xe0aee7["$t"]("SystemParams.GB28181Server.PositionReport")
          }
        }, [_0x14bf01("a-table", {
          "attrs": {
            "row-key": "ID",
            "size": "small",
            "columns": _0xe0aee7["positionColumns"],
            "data-source": _0xe0aee7["positionEvents"],
            "pagination": {
              "pageSize": 0xa
            },
            "loading": _0xe0aee7["eventLoading"]
          },
          "scopedSlots": _0xe0aee7["_u"]([{
            "key": "happenTime",
            "fn": function (_0x25e84c) {
              var _0x58f7d8 = _0x160ba8;
              return [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["formatTime"](_0x25e84c)))];
            }
          }])
        })], 0x1)], 0x1)], 0x1), _0x14bf01("a-modal", {
          "attrs": {
            "title": _0xe0aee7["channelAnalysisTitle"],
            "width": 0x230,
            "mask-closable": !0x1,
            "destroyOnClose": !0x0
          },
          "on": {
            "cancel": _0xe0aee7["closeChannelAnalysis"]
          },
          "model": {
            "value": _0xe0aee7["channelAnalysisVisible"],
            "callback": function (_0x29725e) {
              _0xe0aee7["channelAnalysisVisible"] = _0x29725e;
            },
            "expression": "channelAnalysisVisible"
          }
        }, [_0x14bf01("a-alert", {
          "staticStyle": {
            "margin-bottom": "12px"
          },
          "attrs": {
            "type": "info",
            "show-icon": "",
            "message": _0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisHint")
          }
        }), _0x14bf01("a-spin", {
          "attrs": {
            "spinning": _0xe0aee7["channelAnalysisLoading"]
          }
        }, [_0x14bf01("div", {
          "staticClass": "gb-analysis-row"
        }, [_0x14bf01("div", {
          "staticClass": "gb-analysis-label"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisModels")))]), _0xe0aee7["channelAnalysisModels"]["length"] ? _0x14bf01("a-checkbox-group", {
          "staticClass": "gb-analysis-models",
          "model": {
            "value": _0xe0aee7["channelAnalysisSelected"],
            "callback": function (_0x526111) {
              var _0x3cab2c = _0x160ba8;
              _0xe0aee7["channelAnalysisSelected"] = _0x526111;
            },
            "expression": "channelAnalysisSelected"
          }
        }, _0xe0aee7["_l"](_0xe0aee7["channelAnalysisModels"], function (_0x4043c3) {
          var _0x2c9672 = _0x160ba8;
          return _0x14bf01("a-checkbox", {
            "key": _0x4043c3["name"],
            "attrs": {
              "value": _0x4043c3["name"],
              "disabled": !_0x4043c3["enabled"]
            }
          }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0x4043c3["name"]) + " "), _0x4043c3["enabled"] ? _0xe0aee7["_e"]() : _0x14bf01("span", {
            "staticClass": "gb-analysis-model-disabled"
          }, [_0xe0aee7["_v"]("(" + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisModelDisabled")) + ")")])]);
        }), 0x1) : _0x14bf01("div", {
          "staticClass": "gb-analysis-empty"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisNoModels")))])], 0x1), _0x14bf01("div", {
          "staticClass": "gb-analysis-row"
        }, [_0x14bf01("div", {
          "staticClass": "gb-analysis-label"
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisEnabled")))]), _0x14bf01("a-switch", {
          "attrs": {
            "size": "small"
          },
          "model": {
            "value": _0xe0aee7["channelAnalysisEnabled"],
            "callback": function (_0x2d65b9) {
              var _0x33f1da = _0x160ba8;
              _0xe0aee7["channelAnalysisEnabled"] = _0x2d65b9;
            },
            "expression": "channelAnalysisEnabled"
          }
        })], 0x1), _0xe0aee7["channelAnalysisState"] ? _0x14bf01("div", {
          "staticClass": "gb-analysis-state"
        }, [_0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisCurrent")) + "：")]), _0x14bf01("a-tag", {
          "staticStyle": {
            "margin-right": "4px"
          },
          "attrs": {
            "color": _0xe0aee7["analysisTagColor"](_0xe0aee7["channelAnalysisState"])
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["analysisTagLabel"](_0xe0aee7["channelAnalysisState"])))]), _0x14bf01("span", [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["analysisModelsText"](_0xe0aee7["channelAnalysisState"])))])], 0x1) : _0xe0aee7["_e"]()]), _0x14bf01("template", {
          "slot": "footer"
        }, [_0xe0aee7["channelAnalysisConfigured"] ? _0x14bf01("a-popconfirm", {
          "attrs": {
            "title": _0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisDeleteConfirm")
          },
          "on": {
            "confirm": _0xe0aee7["deleteChannelAnalysis"]
          }
        }, [_0x14bf01("a-button", {
          "staticStyle": {
            "float": "left"
          },
          "attrs": {
            "type": "danger",
            "loading": _0xe0aee7["channelAnalysisSaving"]
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisClear")) + " ")])], 0x1) : _0xe0aee7["_e"](), _0x14bf01("a-button", {
          "on": {
            "click": _0xe0aee7["closeChannelAnalysis"]
          }
        }, [_0xe0aee7["_v"](_0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisCancel")))]), _0x14bf01("a-button", {
          "attrs": {
            "type": "primary",
            "loading": _0xe0aee7["channelAnalysisSaving"]
          },
          "on": {
            "click": _0xe0aee7["saveChannelAnalysis"]
          }
        }, [_0xe0aee7["_v"](" " + _0xe0aee7["_s"](_0xe0aee7["$t"]("SystemParams.GB28181Server.ChannelAnalysisConfirm")) + " ")])], 0x1)], 0x2)], 0x1);
      }, [], !0x1, null, "05b41cc1", null));
    _0x5cf0fa["default"] = _0x23e8a6["exports"];
  },
  "5a70": function (_0x35c23d, _0x4db5d5, _0x346f53) {
    'use strict';

    var _0x3ddd1d = a76_0x508bf3;
    _0x346f53("d47b");
  },
  "a590": function (_0x5770df, _0x7b4656, _0x8ca2be) {},
  "b384": function (_0x3317d7, _0x558d3e, _0x3f1e3f) {
    'use strict';

    _0x3f1e3f("f2f5");
  },
  "cb29c": function (_0xdbc51c, _0x1d83b8, _0x5865d7) {
    'use strict';

    var _0x331a47 = a76_0x508bf3;
    _0x5865d7("a590");
  },
  "d47b": function (_0x13d6c7, _0x4c89a7, _0x3e8de3) {},
  "e00a": function (_0x570901, _0x5916ff, _0x142c1b) {},
  "e86c": function (_0x4aa767, _0x2323e6, _0x4fb704) {
    'use strict';

    var _0x4b89cf = a76_0x508bf3;
    _0x4fb704("d9e2"), _0x4fb704("14d9"), _0x4fb704("a434"), _0x4fb704("c19f"), _0x4fb704("ace4"), _0x4fb704("2c66"), _0x4fb704("249d"), _0x4fb704("40e9"), _0x4fb704("d3b7"), _0x4fb704("5cc6"), _0x4fb704("907a"), _0x4fb704("9a8c"), _0x4fb704("a975"), _0x4fb704("735e"), _0x4fb704("c1ac"), _0x4fb704("d139"), _0x4fb704("3a7b"), _0x4fb704("986a"), _0x4fb704("1d02"), _0x4fb704("d5d6"), _0x4fb704("82f8"), _0x4fb704("e91f"), _0x4fb704("60bd"), _0x4fb704("5f96"), _0x4fb704("3280"), _0x4fb704("3fcc"), _0x4fb704("ca91"), _0x4fb704("25a1"), _0x4fb704("cd26"), _0x4fb704("3c5d"), _0x4fb704("2954"), _0x4fb704("649e"), _0x4fb704("219c"), _0x4fb704("170b"), _0x4fb704("b39a"), _0x4fb704("6ce5"), _0x4fb704("2834"), _0x4fb704("72f7"), _0x4fb704("4ea1"), _0x4fb704("0643"), _0x4fb704("4e3e"), _0x4fb704("313d"), _0x4fb704("159b"), _0x4fb704("0eb6"), _0x4fb704("b7ef"), _0x4fb704("8bd4");
    var _0x3f0268 = _0x4fb704("1d40"),
      _0x572ef5 = 0xa0;
    function _0x59619c(_0x45b8a8) {
      var _0x2da19f = 0x0,
        _0x579a26 = _0x45b8a8;
      _0x579a26 < 0x0 ? _0x579a26 = -_0x579a26 : _0x2da19f = 0x80, _0x579a26 > 0x7fff && (_0x579a26 = 0x7fff), _0x579a26 >>= 0x3;
      for (var _0x2b4f3d = 0x0, _0x2fd7d7 = 0x20; _0x2b4f3d < 0x7 && _0x579a26 >= _0x2fd7d7;) _0x2b4f3d++, _0x2fd7d7 <<= 0x1;
      return 0x55 ^ (_0x2da19f | _0x2b4f3d << 0x4 | _0x579a26 >> _0x2b4f3d + 0x1 & 0xf);
    }
    function _0x224a9f(_0x71ce2) {
      var _0x497d0c = _0x4b89cf;
      for (var _0x932ee = "", _0x3bced4 = 0x0; _0x3bced4 < _0x71ce2["length"]; _0x3bced4 += 0x8000) _0x932ee += String["fromCharCode"]["apply"](null, _0x71ce2["subarray"](_0x3bced4, _0x3bced4 + 0x8000));
      return btoa(_0x932ee);
    }
    var _0x1388df = {
        "name": "GB28181TalkPanel",
        "props": {
          "deviceId": {
            "type": String,
            "default": ""
          },
          "compact": {
            "type": Boolean,
            "default": !0x1
          }
        },
        "data": function () {
          var _0x38e17a = _0x4b89cf;
          return {
            "talkMode": "talk",
            "active": !0x1,
            "starting": !0x1,
            "error": "",
            "audioContext": null,
            "processor": null,
            "stream": null,
            "source": null,
            "resamplePos": 0x0,
            "frame": [],
            "queue": [],
            "sending": !0x1,
            "failCount": 0x0
          };
        },
        "destroyed": function () {
          var _0x3a0d10 = _0x4b89cf;
          this["releaseAudio"](), this["active"] && (this["active"] = !0x1, Object(_0x3f0268["W"])({
            "deviceId": this["deviceId"]
          })["catch"](function () {}));
        },
        "methods": {
          "payloadOf": function (_0x1e60b0) {
            var _0x37c5ec = _0x4b89cf;
            return _0x1e60b0 && void 0x0 !== _0x1e60b0["data"] ? _0x1e60b0["data"] : _0x1e60b0;
          },
          "releaseAudio": function () {
            var _0x38d96e = _0x4b89cf;
            if (this["processor"]) {
              try {
                this["processor"]["disconnect"]();
              } catch (_0x19545d) {}
              this["processor"]["onaudioprocess"] = null, this["processor"] = null;
            }
            if (this["source"]) {
              try {
                this["source"]["disconnect"]();
              } catch (_0x4ac8e4) {}
              this["source"] = null;
            }
            if (this["stream"] && (this["stream"]["getTracks"]()["forEach"](function (_0x217057) {
              var _0x1b8178 = _0x38d96e;
              try {
                _0x217057["stop"]();
              } catch (_0x32fb22) {}
            }), this["stream"] = null), this["audioContext"]) {
              var _0x317d16 = this["audioContext"];
              this["audioContext"] = null, _0x317d16["close"] && _0x317d16["close"]()["catch"](function () {});
            }
            this["frame"] = [], this["queue"] = [], this["sending"] = !0x1, this["resamplePos"] = 0x0, this["failCount"] = 0x0;
          },
          "startTalk": function () {
            var _0x4c2e3d = _0x4b89cf,
              _0x4fe036 = this;
            !this["deviceId"] || this["starting"] || this["active"] || (this["error"] = "", navigator["mediaDevices"] && navigator["mediaDevices"]["getUserMedia"] ? (this["starting"] = !0x0, navigator["mediaDevices"]["getUserMedia"]({
              "audio": {
                "channelCount": 0x1,
                "echoCancellation": !0x0,
                "noiseSuppression": !0x0,
                "autoGainControl": !0x0
              }
            })["then"](function (_0xbe0621) {
              var _0x7dd664 = _0x4c2e3d;
              return _0x4fe036["stream"] = _0xbe0621, Object(_0x3f0268["V"])({
                "deviceId": _0x4fe036["deviceId"],
                "mode": _0x4fe036["talkMode"]
              })["then"](function (_0x5f4797) {
                var _0x50b433 = _0x7dd664,
                  _0x6de1a = _0x4fe036["payloadOf"](_0x5f4797);
                if (_0x6de1a && 0x0 !== _0x6de1a["code"]) throw new Error(_0x6de1a["msg"] || _0x6de1a["result"] || "start talk failed");
                return _0xbe0621;
              });
            })["then"](function (_0x217eed) {
              var _0xbac120 = _0x4c2e3d,
                _0x1e34d6 = window["AudioContext"] || window["webkitAudioContext"];
              if (!_0x1e34d6) throw new Error("AudioContext unsupported");
              var _0x347606 = new _0x1e34d6();
              _0x4fe036["audioContext"] = _0x347606, _0x4fe036["source"] = _0x347606["createMediaStreamSource"](_0x217eed), _0x4fe036["processor"] = _0x347606["createScriptProcessor"](0x400, 0x1, 0x1), _0x4fe036["processor"]["onaudioprocess"] = _0x4fe036["onAudioProcess"], _0x4fe036["source"]["connect"](_0x4fe036["processor"]), _0x4fe036["processor"]["connect"](_0x347606["destination"]), _0x4fe036["active"] = !0x0, _0x4fe036["starting"] = !0x1, _0x4fe036["$emit"]("change", !0x0);
            })["catch"](function (_0x1ff9ac) {
              var _0x285205 = _0x4c2e3d;
              _0x4fe036["releaseAudio"](), _0x4fe036["starting"] = !0x1, _0x4fe036["active"] = !0x1, _0x4fe036["error"] = _0x1ff9ac && _0x1ff9ac["message"] || _0x4fe036["$t"]("SystemParams.GB28181Server.TalkStartFailed");
            })) : this["error"] = this["$t"]("SystemParams.GB28181Server.TalkMicDenied"));
          },
          "onAudioProcess": function (_0x3534b7) {
            var _0x34229a = _0x4b89cf;
            if (this["active"]) {
              var _0x39539b = _0x3534b7["inputBuffer"]["getChannelData"](0x0);
              if (_0x39539b && _0x39539b["length"] && this["audioContext"]) {
                for (var _0x167a17 = (this["audioContext"]["sampleRate"] || 0xac44) / 0x1f40, _0x4fb0e5 = this["resamplePos"]; _0x4fb0e5 < _0x39539b["length"];) {
                  var _0x3c3da3 = Math["floor"](_0x4fb0e5),
                    _0x3681db = _0x4fb0e5 - _0x3c3da3,
                    _0xaf2a5f = _0x39539b[_0x3c3da3] || 0x0,
                    _0x1f33a9 = void 0x0 !== _0x39539b[_0x3c3da3 + 0x1] ? _0x39539b[_0x3c3da3 + 0x1] : _0xaf2a5f;
                  if (this["frame"]["push"](Math["max"](-0x1, Math["min"](0x1, _0xaf2a5f + (_0x1f33a9 - _0xaf2a5f) * _0x3681db))), this["frame"]["length"] >= _0x572ef5) {
                    var _0x406255 = this["frame"]["splice"](0x0, _0x572ef5);
                    this["queue"]["length"] >= 0x5 && this["queue"]["shift"](), this["queue"]["push"](_0x406255), this["flushQueue"]();
                  }
                  _0x4fb0e5 += _0x167a17;
                }
                this["resamplePos"] = _0x4fb0e5 - _0x39539b["length"];
              }
            }
          },
          "flushQueue": function () {
            var _0x410155 = _0x4b89cf,
              _0x46ba59 = this;
            if (!this["sending"] && this["active"] && this["queue"]["length"]) {
              for (var _0xab05a0 = this["queue"]["shift"](), _0x232cb6 = new Uint8Array(_0x572ef5), _0x428f75 = 0x0; _0x428f75 < _0x572ef5; _0x428f75++) _0x232cb6[_0x428f75] = _0x59619c(Math["round"](0x7fff * _0xab05a0[_0x428f75]));
              this["sending"] = !0x0, Object(_0x3f0268["J"])({
                "deviceId": this["deviceId"],
                "data": _0x224a9f(_0x232cb6)
              })["then"](function (_0x474d4e) {
                var _0xc347a6 = _0x410155,
                  _0x2de40f = _0x46ba59["payloadOf"](_0x474d4e);
                _0x2de40f && 0x0 === _0x2de40f["code"] ? _0x46ba59["failCount"] = 0x0 : _0x46ba59["failCount"]++;
              })["catch"](function () {
                var _0x5e92bf = _0x410155;
                _0x46ba59["failCount"]++;
              })["finally"](function () {
                var _0x141802 = _0x410155;
                _0x46ba59["sending"] = !0x1, _0x46ba59["active"] && _0x46ba59["queue"]["length"] && _0x46ba59["flushQueue"]();
              });
            }
          },
          "stopTalk": function (_0x3d0d4a) {
            var _0x57e915 = _0x4b89cf;
            if (this["active"] || this["starting"]) {
              this["active"] = !0x1, this["releaseAudio"]();
              var _0x16953a = this["deviceId"];
              _0x16953a && !0x0 !== _0x3d0d4a && (Object(_0x3f0268["W"])({
                "deviceId": _0x16953a
              })["catch"](function () {}), this["$emit"]("change", !0x1));
            }
          }
        }
      },
      _0x389171 = (_0x4fb704("5a70"), _0x4fb704("2877")),
      _0x36cd42 = Object(_0x389171["a"])(_0x1388df, function () {
        var _0x5ed352 = _0x4b89cf,
          _0x3be65e = this,
          _0x42fbf3 = _0x3be65e["_self"]["_c"];
        return _0x42fbf3("div", {
          "staticClass": "gb-talk-panel",
          "class": {
            "gb-talk-panel-compact": _0x3be65e["compact"]
          }
        }, [_0x42fbf3("div", {
          "staticClass": "gb-talk-toolbar"
        }, [_0x42fbf3("strong", [_0x3be65e["_v"](_0x3be65e["_s"](_0x3be65e["$t"]("SystemParams.GB28181Server.TalkControl")))]), _0x42fbf3("span", {
          "staticClass": "gb-talk-target",
          "attrs": {
            "title": _0x3be65e["deviceId"]
          }
        }, [_0x3be65e["_v"](_0x3be65e["_s"](_0x3be65e["deviceId"]))]), _0x42fbf3("a-select", {
          "staticStyle": {
            "width": "120px"
          },
          "attrs": {
            "size": "small",
            "disabled": _0x3be65e["active"] || _0x3be65e["starting"]
          },
          "model": {
            "value": _0x3be65e["talkMode"],
            "callback": function (_0x15678a) {
              var _0x8256fb = _0x5ed352;
              _0x3be65e["talkMode"] = _0x15678a;
            },
            "expression": "talkMode"
          }
        }, [_0x42fbf3("a-select-option", {
          "attrs": {
            "value": "talk"
          }
        }, [_0x3be65e["_v"](_0x3be65e["_s"](_0x3be65e["$t"]("SystemParams.GB28181Server.TalkModeTalk")))]), _0x42fbf3("a-select-option", {
          "attrs": {
            "value": "broadcast"
          }
        }, [_0x3be65e["_v"](_0x3be65e["_s"](_0x3be65e["$t"]("SystemParams.GB28181Server.TalkModeBroadcast")))])], 0x1), _0x3be65e["active"] ? _0x42fbf3("a-button", {
          "attrs": {
            "size": "small",
            "type": "danger"
          },
          "on": {
            "click": function (_0x49dc52) {
              var _0x2faa3a = _0x5ed352;
              return _0x3be65e["stopTalk"](!0x1);
            }
          }
        }, [_0x3be65e["_v"](" " + _0x3be65e["_s"](_0x3be65e["$t"]("SystemParams.GB28181Server.TalkStop")) + " ")]) : _0x42fbf3("a-button", {
          "attrs": {
            "size": "small",
            "type": "primary",
            "loading": _0x3be65e["starting"]
          },
          "on": {
            "click": _0x3be65e["startTalk"]
          }
        }, [_0x3be65e["_v"](" " + _0x3be65e["_s"](_0x3be65e["$t"]("SystemParams.GB28181Server.TalkStart")) + " ")]), _0x42fbf3("span", {
          "staticClass": "gb-talk-state",
          "class": {
            "gb-talk-state-active": _0x3be65e["active"]
          }
        }, [_0x3be65e["_v"](" " + _0x3be65e["_s"](_0x3be65e["active"] ? _0x3be65e["$t"]("SystemParams.GB28181Server.TalkActive") : _0x3be65e["$t"]("SystemParams.GB28181Server.TalkIdle")) + " ")])], 0x1), _0x3be65e["error"] ? _0x42fbf3("div", {
          "staticClass": "gb-talk-error"
        }, [_0x3be65e["_v"](_0x3be65e["_s"](_0x3be65e["error"]))]) : _0x3be65e["_e"](), _0x42fbf3("div", {
          "staticClass": "gb-talk-tip"
        }, [_0x3be65e["_v"](_0x3be65e["_s"](_0x3be65e["$t"]("SystemParams.GB28181Server.TalkTip")))])]);
      }, [], !0x1, null, "3a07f211", null);
    _0x2323e6["a"] = _0x36cd42["exports"];
  },
  "f2f5": function (_0x19c20d, _0x3e83b5, _0x364281) {},
  "fe87": function (_0x56a701, _0x52d6a7, _0x504011) {
    'use strict';

    _0x504011("e00a");
  }
}]);