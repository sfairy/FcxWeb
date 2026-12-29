var a87_0x3d2031 = function () {
    var _0x2a6761 = !![];
    return function (_0x2658de, _0x359e22) {
      var _0x53e415 = _0x2a6761 ? function () {
        var _0x33f6d2 = a87_0x2da1;
        if (_0x359e22) {
          var _0x2d6be7 = _0x359e22["apply"](_0x2658de, arguments);
          return _0x359e22 = null, _0x2d6be7;
        }
      } : function () {};
      return _0x2a6761 = ![], _0x53e415;
    };
  }(),
  a87_0x122162 = a87_0x3d2031(this, function () {
    var _0x4a2fa1 = a87_0x2da1,
      _0x6156bb = function () {
        var _0x41af83 = a87_0x2da1,
          _0x32ca33;
        try {
          _0x32ca33 = Function("return (function() " + "{}.constructor(\"return this\")( )" + ");")();
        } catch (_0xf30a5d) {
          _0x32ca33 = window;
        }
        return _0x32ca33;
      },
      _0x25c0ca = _0x6156bb(),
      _0xad6c2d = _0x25c0ca["console"] = _0x25c0ca["console"] || {},
      _0x424d4f = ["log", "warn", "info", "error", "exception", "table", "trace"];
    for (var _0x598630 = 0x0; _0x598630 < _0x424d4f["length"]; _0x598630++) {
      var _0x1d10a5 = a87_0x3d2031["constructor"]["prototype"]["bind"](a87_0x3d2031),
        _0x17f665 = _0x424d4f[_0x598630],
        _0x2c337c = _0xad6c2d[_0x17f665] || _0x1d10a5;
      _0x1d10a5["__proto__"] = a87_0x3d2031["bind"](a87_0x3d2031), _0x1d10a5["toString"] = _0x2c337c["toString"]["bind"](_0x2c337c), _0xad6c2d[_0x17f665] = _0x1d10a5;
    }
  });
a87_0x122162(), (window["webpackJsonp"] = window["webpackJsonp"] || [])["push"]([["chunk-527e4031"], {
  "0428": function (_0x28aac3, _0x33328f, _0x2bed5b) {},
  "4bc7": function (_0x181751, _0xcd20be, _0x10e641) {
    'use strict';

    var _0x1a99df = a87_0x7275b6;
    _0x10e641("0428");
  },
  "a03d": function (_0x39bc1a, _0x23d04e, _0xf7e642) {
    'use strict';

    var _0x17716e = a87_0x7275b6;
    _0xf7e642["r"](_0x23d04e);
    var _0x3dea0e = _0xf7e642("5530"),
      _0x2f144f = (_0xf7e642("99af"), _0xf7e642("7db0"), _0xf7e642("14d9"), _0xf7e642("b0c0"), _0xf7e642("b64b"), _0xf7e642("d3b7"), _0xf7e642("0643"), _0xf7e642("fffc"), _0xf7e642("4e3e"), _0xf7e642("159b"), _0xf7e642("3f2c")),
      _0x1ffd8c = _0xf7e642["n"](_0x2f144f),
      _0x50176e = _0xf7e642("dc3d"),
      _0x78809d = _0xf7e642("2f62"),
      _0xb9e2d9 = _0xf7e642("3354"),
      _0x801d30 = {
        "name": "VideoManager",
        "i18n": _0xf7e642("89fe"),
        "components": {
          "LivePlayer": _0x1ffd8c["a"],
          "systemVideoModel": _0x50176e["a"]
        },
        "provide": function () {
          return {
            "videoDiv": this
          };
        },
        "data": function () {
          var _0x464912 = _0x17716e;
          return {
            "id": ""["concat"](new Date()["getTime"](), "-")["concat"](Math["floor"](0xa * Math["random"]())),
            "fullScreen": !0x1,
            "windowWidth": document["documentElement"]["clientWidth"],
            "windowHeight": document["documentElement"]["clientHeight"],
            "videoComponentData": {},
            "gridShow": {
              "gutter": 0x0,
              "column": 0x1
            },
            "VideoTitle": "",
            "selectIndex": 0x0,
            "videoStyle": {
              "height": "300px",
              "width": "auto"
            },
            "videoType": 0x1,
            "video_url": "",
            "temp_video_url": "",
            "messageShowLoad": !0x1,
            "width": 0x258,
            "height": 0x258,
            "videoPlayerList": [],
            "detectionTimers": {},
            "base": {
              "text": "configComponent.video.Text",
              "icon": "icon-shipinjiankong",
              "isFontIcon": !0x0,
              "info": {
                "type": "image",
                "action": [],
                "dataBind": [],
                "style": {
                  "position": {
                    "x": 0x0,
                    "y": 0x0,
                    "w": 0xc8,
                    "h": 0xc8
                  },
                  "visible": 0x1,
                  "backColor": "transparent",
                  "zIndex": -0x1,
                  "transform": 0x0,
                  "diy": [{
                    "name": "configComponent.video.Token",
                    "type": 0x8,
                    "value": {
                      "type": 0x1,
                      "key": ""
                    },
                    "key": "token"
                  }]
                }
              }
            }
          };
        },
        "authorize": {},
        "computed": Object(_0x3dea0e["a"])({}, Object(_0x78809d["e"])("setting", ["videoServer"])),
        "mounted": function () {
          var _0x337c1d = _0x17716e;
          this["getSystemVideoList"](0x1), this["$EventBus"]["$on"]("VideoDetections", this["onVideoDetections"]);
          var _0x3c3e22 = this;
          window["onresize"] = function () {
            var _0x459aac = _0x337c1d;
            return window["fullHeight"] = document["documentElement"]["clientHeight"], window["fullWidth"] = document["documentElement"]["clientWidth"], _0x3c3e22["windowHeight"] = window["fullHeight"], _0x3c3e22["windowWidth"] = window["fullWidth"], void (_0x3c3e22["videoStyle"]["height"] = _0x3c3e22["windowHeight"] + "px");
          };
        },
        "activated": function () {},
        "created": function () {
          var _0x43bf24 = _0x17716e;
          this["addListener"](), this["videoStyle"]["height"] = document["documentElement"]["clientHeight"] + "px";
        },
        "beforeDestroy": function () {
          var _0x202a1a = _0x17716e,
            _0x3a5480 = this;
          this["removeListener"](), this["$EventBus"]["$off"]("VideoDetections", this["onVideoDetections"]), Object["keys"](this["detectionTimers"])["forEach"](function (_0x506ec4) {
            var _0x4cf2fe = _0x202a1a;
            return clearTimeout(_0x3a5480["detectionTimers"][_0x506ec4]);
          });
        },
        "watch": {
          "windowHeight": function (_0x2d2e9a) {
            var _0x58a9c7 = _0x17716e;
            this["videoStyle"]["height"] = this["windowHeight"] / this["gridShow"]["column"] + "px";
          },
          "windowWidth": function (_0x3bb752) {}
        },
        "methods": {
          "toggleScreen": function () {
            var _0x59c673 = _0x17716e;
            this["fullScreen"] ? this["outFullScreen"]() : this["inFullScreen"]();
          },
          "inFullScreen": function () {
            var _0x1855cf = _0x17716e,
              _0x3d7575 = this["$refs"]["videoDiv"];
            return _0x3d7575["classList"]["add"]("beauty-scroll"), _0x3d7575["requestFullscreen"] ? (_0x3d7575["requestFullscreen"](), !0x0) : _0x3d7575["webkitRequestFullScreen"] ? (_0x3d7575["webkitRequestFullScreen"](), !0x0) : _0x3d7575["mozRequestFullScreen"] ? (_0x3d7575["mozRequestFullScreen"](), !0x0) : _0x3d7575["msRequestFullscreen"] ? (_0x3d7575["msRequestFullscreen"](), !0x0) : (this["$message"]["warn"](this["$t"]("VideoManager.BrowserFullScreenUnsupported")), !0x1);
          },
          "outFullScreen": function () {
            var _0x11cb2c = _0x17716e;
            document["exitFullscreen"] ? document["exitFullscreen"]() : document["webkitCancelFullScreen"] ? document["webkitCancelFullScreen"]() : document["mozCancelFullScreen"] ? document["mozCancelFullScreen"]() : document["msExitFullscreen"] && document["msExitFullscreen"](), this["$refs"]["videoDiv"]["classList"]["remove"]("beauty-scroll");
          },
          "addListener": function () {
            var _0x24374a = _0x17716e;
            document["addEventListener"]("fullscreenchange", this["fullScreenListener"]), document["addEventListener"]("webkitfullscreenchange", this["fullScreenListener"]), document["addEventListener"]("mozfullscreenchange", this["fullScreenListener"]), document["addEventListener"]("msfullscreenchange", this["fullScreenListener"]);
          },
          "removeListener": function () {
            var _0x13d75b = _0x17716e;
            document["removeEventListener"]("fullscreenchange", this["fullScreenListener"]), document["removeEventListener"]("webkitfullscreenchange", this["fullScreenListener"]), document["removeEventListener"]("mozfullscreenchange", this["fullScreenListener"]), document["removeEventListener"]("msfullscreenchange", this["fullScreenListener"]);
          },
          "fullScreenListener": function (_0x500f85) {
            var _0x1093c2 = _0x17716e;
            _0x500f85["target"]["id"] === this["id"] && (this["fullScreen"] = !this["fullScreen"]);
          },
          "showSystemVideoModel": function (_0x1295e1) {
            var _0x1b47a6 = _0x17716e;
            this["$refs"]["systemVideoModel"]["showModal"](), this["selectIndex"] = _0x1295e1;
          },
          "chargeVideoShow": function (_0x2458a4) {
            var _0xc0a281 = _0x17716e;
            "single" == _0x2458a4["target"]["value"] ? (this["gridShow"]["column"] = 0x1, this["videoStyle"]["height"] = this["windowHeight"] / 0x1 + "px", this["getSystemVideoList"](0x1)) : "four" == _0x2458a4["target"]["value"] ? (this["gridShow"]["column"] = 0x2, this["videoStyle"]["height"] = this["windowHeight"] / 0x2 + "px", this["getSystemVideoList"](0x4)) : "nine" == _0x2458a4["target"]["value"] ? (this["gridShow"]["column"] = 0x3, this["getSystemVideoList"](0x9), this["videoStyle"]["height"] = this["windowHeight"] / 0x3 + "px") : "sixth" == _0x2458a4["target"]["value"] && (this["gridShow"]["column"] = 0x4, this["videoStyle"]["height"] = this["windowHeight"] / 0x4 + "px", this["getSystemVideoList"](0x10));
          },
          "getSystemVideoList": function (_0x208f05) {
            var _0x1844a2 = _0x17716e,
              _0x20affe = this;
            Object["keys"](_0x20affe["detectionTimers"])["forEach"](function (_0x20fbde) {
              var _0x4e568e = _0x1844a2;
              return clearTimeout(_0x20affe["detectionTimers"][_0x20fbde]);
            }), _0x20affe["detectionTimers"] = {}, _0x20affe["videoPlayerList"] = [];
            for (var _0x2d9d22 = {}, _0x2e93cb = 0x0; _0x2e93cb < _0x208f05; _0x2e93cb++) _0x2d9d22["url"] = "", _0x2d9d22["Name"] = "", _0x2d9d22["status"] = 0x0, _0x2d9d22["uuid"] = "", _0x2d9d22["detections"] = [], _0x2d9d22["analysisWidth"] = 0x0, _0x2d9d22["analysisHeight"] = 0x0, _0x20affe["videoPlayerList"]["push"](_0x2d9d22), _0x2d9d22 = {};
          },
          "onSelectVideo": function (_0x104763) {
            var _0x36c154 = _0x17716e,
              _0x570040 = this["videoPlayerList"][this["selectIndex"]];
            _0x570040 && (0x1 == _0x104763["type"] ? (this["$set"](_0x570040, "url", Object(_0xb9e2d9["c"])(this["videoServer"], _0x104763["key"])), this["$set"](_0x570040, "uuid", _0x104763["uuid"] || _0x104763["key"])) : 0x3 == _0x104763["type"] ? (this["$set"](_0x570040, "url", _0x104763["url"]), this["$set"](_0x570040, "uuid", "")) : 0x4 == _0x104763["type"] ? (this["$set"](_0x570040, "url", Object(_0xb9e2d9["b"])(_0x104763["url"])), this["$set"](_0x570040, "uuid", "")) : (this["$set"](_0x570040, "url", _0x104763["key"]), this["$set"](_0x570040, "uuid", "")), this["$set"](_0x570040, "Name", _0x104763["name"]), this["$set"](_0x570040, "detections", []), this["$set"](_0x570040, "analysisWidth", 0x0), this["$set"](_0x570040, "analysisHeight", 0x0), this["visible"] = !0x1);
          },
          "detectionLabel": function (_0x4af314) {
            var _0x13e5fe = _0x17716e;
            return (_0x4af314["className"] || _0x4af314["modelName"] || "object") + " " + Math["round"](0x64 * (_0x4af314["confidence"] || 0x0)) + "%";
          },
          "onVideoDetections": function (_0x129ae6) {
            var _0x4f7394 = _0x17716e,
              _0x85be74 = this,
              _0x3fecb = this["videoPlayerList"]["find"](function (_0x1c3792) {
                var _0x298b17 = _0x4f7394;
                return _0x1c3792["uuid"] && _0x1c3792["uuid"] === _0x129ae6["DeviceUuid"];
              });
            _0x3fecb && (this["detectionTimers"][_0x129ae6["DeviceUuid"]] && clearTimeout(this["detectionTimers"][_0x129ae6["DeviceUuid"]]), this["$set"](_0x3fecb, "analysisWidth", _0x129ae6["width"] || 0x0), this["$set"](_0x3fecb, "analysisHeight", _0x129ae6["height"] || 0x0), this["$set"](_0x3fecb, "detections", Array["isArray"](_0x129ae6["detections"]) ? _0x129ae6["detections"] : []), this["$set"](this["detectionTimers"], _0x129ae6["DeviceUuid"], setTimeout(function () {
              var _0x587888 = _0x4f7394,
                _0x19c6cb = _0x85be74["videoPlayerList"]["find"](function (_0x3cb7a6) {
                  var _0x2be3e1 = _0x587888;
                  return _0x3cb7a6["uuid"] === _0x129ae6["DeviceUuid"];
                });
              _0x19c6cb && _0x85be74["$set"](_0x19c6cb, "detections", []), _0x85be74["$delete"](_0x85be74["detectionTimers"], _0x129ae6["DeviceUuid"]);
            }, 0x1388)));
          }
        }
      },
      _0x1aa91f = (_0xf7e642("4bc7"), _0xf7e642("2877")),
      _0x38f2ac = Object(_0x1aa91f["a"])(_0x801d30, function () {
        var _0x5d3880 = _0x17716e,
          _0x303356 = this,
          _0x514ecb = _0x303356["_self"]["_c"];
        return _0x514ecb("div", {
          "ref": "videoDiv",
          "attrs": {
            "id": _0x303356["id"]
          }
        }, [_0x514ecb("a-layout", [_0x303356["fullScreen"] ? _0x303356["_e"]() : _0x514ecb("a-card", [_0x514ecb("a-radio-group", {
          "attrs": {
            "default-value": "horizontal"
          },
          "on": {
            "change": _0x303356["chargeVideoShow"]
          }
        }, [_0x514ecb("a-radio-button", {
          "attrs": {
            "value": "single"
          }
        }, [_0x303356["_v"](" " + _0x303356["_s"](_0x303356["$t"]("VideoManager.single")) + " ")]), _0x514ecb("a-radio-button", {
          "attrs": {
            "value": "four"
          }
        }, [_0x303356["_v"](" " + _0x303356["_s"](_0x303356["$t"]("VideoManager.four")) + " ")]), _0x514ecb("a-radio-button", {
          "attrs": {
            "value": "nine"
          }
        }, [_0x303356["_v"](" " + _0x303356["_s"](_0x303356["$t"]("VideoManager.nine")) + " ")]), _0x514ecb("a-radio-button", {
          "attrs": {
            "value": "sixth"
          }
        }, [_0x303356["_v"](" " + _0x303356["_s"](_0x303356["$t"]("VideoManager.sixth")) + " ")]), _0x514ecb("a-radio-button", {
          "attrs": {
            "value": "full"
          },
          "on": {
            "click": _0x303356["toggleScreen"]
          }
        }, [_0x514ecb("a-icon", {
          "staticClass": "action",
          "attrs": {
            "type": _0x303356["fullScreen"] ? "fullscreen-exit" : "fullscreen"
          }
        }), _0x303356["fullScreen"] ? _0x514ecb("span", [_0x303356["_v"](_0x303356["_s"](_0x303356["$t"]("VideoManager.ExitFull")))]) : _0x303356["_e"](), _0x303356["fullScreen"] ? _0x303356["_e"]() : _0x514ecb("span", [_0x303356["_v"](_0x303356["_s"](_0x303356["$t"]("VideoManager.full")))])], 0x1)], 0x1)], 0x1), _0x514ecb("a-layout-content", {
          "staticStyle": {
            "margin": "0 0px"
          }
        }, [_0x514ecb("a-card", {
          "staticStyle": {
            "padding": "0px"
          },
          "attrs": {
            "id": "viewCard"
          }
        }, [_0x514ecb("a-list", {
          "attrs": {
            "grid": _0x303356["gridShow"],
            "data-source": _0x303356["videoPlayerList"]
          },
          "scopedSlots": _0x303356["_u"]([{
            "key": "renderItem",
            "fn": function (_0x1c33b3, _0x2e207b) {
              var _0x20302b = _0x5d3880;
              return _0x514ecb("a-list-item", {}, [_0x514ecb("a-card", {
                "staticClass": "video-cell-card",
                "style": _0x303356["videoStyle"]
              }, [_0x514ecb("LivePlayer", {
                "key": _0x2e207b + "-" + (_0x1c33b3["url"] || "empty"),
                "attrs": {
                  "custom-buttons": _0x303356["$t"]("VideoManager.Intercom"),
                  "video-url": _0x1c33b3["url"],
                  "video-title": _0x1c33b3["Name"],
                  "alt": _0x303356["VideoTitle"] + _0x303356["$t"]("configComponent.video.VideoOfflineTips"),
                  "aspect": "fullscreen",
                  "fluent": "",
                  "autoplay": "",
                  "live": "",
                  "stretch": ""
                }
              }, [_0x1c33b3["uuid"] && _0x1c33b3["analysisWidth"] && _0x1c33b3["analysisHeight"] ? _0x514ecb("svg", {
                "staticClass": "detection-overlay",
                "attrs": {
                  "viewBox": "0 0 " + _0x1c33b3["analysisWidth"] + " " + _0x1c33b3["analysisHeight"],
                  "preserveAspectRatio": "none",
                  "aria-hidden": "true"
                }
              }, _0x303356["_l"](_0x1c33b3["detections"], function (_0x41ca3c, _0x163f3c) {
                var _0x40b3c4 = _0x20302b;
                return _0x514ecb("g", {
                  "key": _0x41ca3c["modelName"] + "-" + _0x41ca3c["classId"] + "-" + _0x163f3c
                }, [_0x514ecb("rect", {
                  "staticClass": "detection-box",
                  "attrs": {
                    "x": _0x41ca3c["x1"],
                    "y": _0x41ca3c["y1"],
                    "width": Math["max"](0x0, _0x41ca3c["x2"] - _0x41ca3c["x1"]),
                    "height": Math["max"](0x0, _0x41ca3c["y2"] - _0x41ca3c["y1"])
                  }
                }), _0x514ecb("text", {
                  "staticClass": "detection-label",
                  "attrs": {
                    "x": _0x41ca3c["x1"],
                    "y": Math["max"](0xe, _0x41ca3c["y1"] - 0x4)
                  }
                }, [_0x303356["_v"](_0x303356["_s"](_0x303356["detectionLabel"](_0x41ca3c)))])]);
              }), 0x0) : _0x303356["_e"]()]), _0x514ecb("div", {
                "staticClass": "video-close",
                "staticStyle": {
                  "display": "none"
                }
              }, [_0x303356["_v"](_0x303356["_s"](_0x303356["$t"]("VideoManager.Close")))]), _0x514ecb("div", {
                "staticClass": "video-close channel-selector",
                "on": {
                  "click": function (_0x13fd9e) {
                    return _0x303356["showSystemVideoModel"](_0x2e207b);
                  }
                }
              }, [_0x303356["_v"](_0x303356["_s"](_0x303356["$t"]("VideoManager.SelectChannel")))])], 0x1)], 0x1);
            }
          }])
        })], 0x1)], 0x1), _0x514ecb("system-video-model", {
          "ref": "systemVideoModel",
          "attrs": {
            "networkVideo": _0x303356["videoComponentData"]
          },
          "on": {
            "onSelectVideo": _0x303356["onSelectVideo"]
          }
        })], 0x1)], 0x1);
      }, [], !0x1, null, "46ad8935", null);
    _0x23d04e["default"] = _0x38f2ac["exports"];
  }
}]);