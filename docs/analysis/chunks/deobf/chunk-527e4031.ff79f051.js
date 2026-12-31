(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-527e4031"], {
  "0428": function (arg_1, arg_2, arg_3) {},
  "4bc7": function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("0428");
  },
  a03d: function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.r(arg_14);
    var v_16 = arg_15("5530"),
      v_17 = (arg_15("99af"), arg_15("7db0"), arg_15("14d9"), arg_15("b0c0"), arg_15("b64b"), arg_15("d3b7"), arg_15("0643"), arg_15("fffc"), arg_15("4e3e"), arg_15("159b"), arg_15("3f2c")),
      v_18 = arg_15.n(v_17),
      v_19 = arg_15("dc3d"),
      v_20 = arg_15("2f62"),
      v_21 = arg_15("3354"),
      v_22 = {
        name: "VideoManager",
        i18n: arg_15("89fe"),
        components: {
          LivePlayer: v_18.a,
          systemVideoModel: v_19.a
        },
        provide: function () {
          return {
            videoDiv: this
          };
        },
        data: function () {
          return {
            id: "".concat(new Date().getTime(), "-").concat(Math.floor(10 * Math.random())),
            fullScreen: !1,
            windowWidth: document.documentElement.clientWidth,
            windowHeight: document.documentElement.clientHeight,
            videoComponentData: {},
            gridShow: {
              gutter: 0,
              column: 1
            },
            VideoTitle: "",
            selectIndex: 0,
            videoStyle: {
              height: "300px",
              width: "auto"
            },
            videoType: 1,
            video_url: "",
            temp_video_url: "",
            messageShowLoad: !1,
            width: 600,
            height: 600,
            videoPlayerList: [],
            detectionTimers: {},
            base: {
              text: "configComponent.video.Text",
              icon: "icon-shipinjiankong",
              isFontIcon: !0,
              info: {
                type: "image",
                action: [],
                dataBind: [],
                style: {
                  position: {
                    x: 0,
                    y: 0,
                    w: 200,
                    h: 200
                  },
                  visible: 1,
                  backColor: "transparent",
                  zIndex: -1,
                  transform: 0,
                  diy: [{
                    name: "configComponent.video.Token",
                    type: 8,
                    value: {
                      type: 1,
                      key: ""
                    },
                    key: "token"
                  }]
                }
              }
            }
          };
        },
        authorize: {},
        computed: Object(v_16.a)({}, Object(v_20.e)("setting", ["videoServer"])),
        mounted: function () {
          this.getSystemVideoList(1), this.$EventBus.$on("VideoDetections", this.onVideoDetections);
          var v_37 = this;
          window.onresize = function () {
            return window.fullHeight = document.documentElement.clientHeight, window.fullWidth = document.documentElement.clientWidth, v_37.windowHeight = window.fullHeight, v_37.windowWidth = window.fullWidth, void (v_37.videoStyle.height = v_37.windowHeight + "px");
          };
        },
        activated: function () {},
        created: function () {
          this.addListener(), this.videoStyle.height = document.documentElement.clientHeight + "px";
        },
        beforeDestroy: function () {
          var v_39 = this;
          this.removeListener(), this.$EventBus.$off("VideoDetections", this.onVideoDetections), Object.keys(this.detectionTimers).forEach(function (arg_41) {
            return clearTimeout(v_39.detectionTimers[arg_41]);
          });
        },
        watch: {
          windowHeight: function (arg_43) {
            this.videoStyle.height = this.windowHeight / this.gridShow.column + "px";
          },
          windowWidth: function (arg_45) {}
        },
        methods: {
          toggleScreen: function () {
            this.fullScreen ? this.outFullScreen() : this.inFullScreen();
          },
          inFullScreen: function () {
            var v_47 = this.$refs.videoDiv;
            return v_47.classList.add("beauty-scroll"), v_47.requestFullscreen ? (v_47.requestFullscreen(), !0) : v_47.webkitRequestFullScreen ? (v_47.webkitRequestFullScreen(), !0) : v_47.mozRequestFullScreen ? (v_47.mozRequestFullScreen(), !0) : v_47.msRequestFullscreen ? (v_47.msRequestFullscreen(), !0) : (this.$message.warn(this.$t("VideoManager.BrowserFullScreenUnsupported")), !1);
          },
          outFullScreen: function () {
            document.exitFullscreen ? document.exitFullscreen() : document.webkitCancelFullScreen ? document.webkitCancelFullScreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.msExitFullscreen && document.msExitFullscreen(), this.$refs.videoDiv.classList.remove("beauty-scroll");
          },
          addListener: function () {
            document.addEventListener("fullscreenchange", this.fullScreenListener), document.addEventListener("webkitfullscreenchange", this.fullScreenListener), document.addEventListener("mozfullscreenchange", this.fullScreenListener), document.addEventListener("msfullscreenchange", this.fullScreenListener);
          },
          removeListener: function () {
            document.removeEventListener("fullscreenchange", this.fullScreenListener), document.removeEventListener("webkitfullscreenchange", this.fullScreenListener), document.removeEventListener("mozfullscreenchange", this.fullScreenListener), document.removeEventListener("msfullscreenchange", this.fullScreenListener);
          },
          fullScreenListener: function (arg_49) {
            arg_49.target.id === this.id && (this.fullScreen = !this.fullScreen);
          },
          showSystemVideoModel: function (arg_51) {
            this.$refs.systemVideoModel.showModal(), this.selectIndex = arg_51;
          },
          chargeVideoShow: function (arg_53) {
            "single" == arg_53.target.value ? (this.gridShow.column = 1, this.videoStyle.height = this.windowHeight / 1 + "px", this.getSystemVideoList(1)) : "four" == arg_53.target.value ? (this.gridShow.column = 2, this.videoStyle.height = this.windowHeight / 2 + "px", this.getSystemVideoList(4)) : "nine" == arg_53.target.value ? (this.gridShow.column = 3, this.getSystemVideoList(9), this.videoStyle.height = this.windowHeight / 3 + "px") : "sixth" == arg_53.target.value && (this.gridShow.column = 4, this.videoStyle.height = this.windowHeight / 4 + "px", this.getSystemVideoList(16));
          },
          getSystemVideoList: function (arg_55) {
            var v_56 = this;
            Object.keys(v_56.detectionTimers).forEach(function (arg_63) {
              return clearTimeout(v_56.detectionTimers[arg_63]);
            }), v_56.detectionTimers = {}, v_56.videoPlayerList = [];
            for (var v_57 = {}, v_58 = 0; v_58 < arg_55; v_58++) v_57.url = "", v_57.Name = "", v_57.status = 0, v_57.uuid = "", v_57.detections = [], v_57.analysisWidth = 0, v_57.analysisHeight = 0, v_56.videoPlayerList.push(v_57), v_57 = {};
          },
          onSelectVideo: function (arg_65) {
            var v_66 = this.videoPlayerList[this.selectIndex];
            v_66 && (1 == arg_65.type ? (this.$set(v_66, "url", Object(v_21.c)(this.videoServer, arg_65.key)), this.$set(v_66, "uuid", arg_65.uuid || arg_65.key)) : 3 == arg_65.type ? (this.$set(v_66, "url", arg_65.url), this.$set(v_66, "uuid", "")) : 4 == arg_65.type ? (this.$set(v_66, "url", Object(v_21.b)(arg_65.url)), this.$set(v_66, "uuid", "")) : (this.$set(v_66, "url", arg_65.key), this.$set(v_66, "uuid", "")), this.$set(v_66, "Name", arg_65.name), this.$set(v_66, "detections", []), this.$set(v_66, "analysisWidth", 0), this.$set(v_66, "analysisHeight", 0), this.visible = !1);
          },
          detectionLabel: function (arg_69) {
            return (arg_69.className || arg_69.modelName || "object") + " " + Math.round(100 * (arg_69.confidence || 0)) + "%";
          },
          onVideoDetections: function (arg_71) {
            var v_72 = this,
              v_73 = this.videoPlayerList.find(function (arg_77) {
                return arg_77.uuid && arg_77.uuid === arg_71.DeviceUuid;
              });
            v_73 && (this.detectionTimers[arg_71.DeviceUuid] && clearTimeout(this.detectionTimers[arg_71.DeviceUuid]), this.$set(v_73, "analysisWidth", arg_71.width || 0), this.$set(v_73, "analysisHeight", arg_71.height || 0), this.$set(v_73, "detections", Array.isArray(arg_71.detections) ? arg_71.detections : []), this.$set(this.detectionTimers, arg_71.DeviceUuid, setTimeout(function () {
              var v_79 = v_72.videoPlayerList.find(function (arg_81) {
                return arg_81.uuid === arg_71.DeviceUuid;
              });
              v_79 && v_72.$set(v_79, "detections", []), v_72.$delete(v_72.detectionTimers, arg_71.DeviceUuid);
            }, 5000)));
          }
        }
      },
      v_23 = (arg_15("4bc7"), arg_15("2877")),
      v_24 = Object(v_23.a)(v_22, function () {
        var v_83 = this,
          v_84 = v_83._self._c;
        return v_84("div", {
          ref: "videoDiv",
          attrs: {
            id: v_83.id
          }
        }, [v_84("a-layout", [v_83.fullScreen ? v_83._e() : v_84("a-card", [v_84("a-radio-group", {
          attrs: {
            "default-value": "horizontal"
          },
          on: {
            change: v_83.chargeVideoShow
          }
        }, [v_84("a-radio-button", {
          attrs: {
            value: "single"
          }
        }, [v_83._v(" " + v_83._s(v_83.$t("VideoManager.single")) + " ")]), v_84("a-radio-button", {
          attrs: {
            value: "four"
          }
        }, [v_83._v(" " + v_83._s(v_83.$t("VideoManager.four")) + " ")]), v_84("a-radio-button", {
          attrs: {
            value: "nine"
          }
        }, [v_83._v(" " + v_83._s(v_83.$t("VideoManager.nine")) + " ")]), v_84("a-radio-button", {
          attrs: {
            value: "sixth"
          }
        }, [v_83._v(" " + v_83._s(v_83.$t("VideoManager.sixth")) + " ")]), v_84("a-radio-button", {
          attrs: {
            value: "full"
          },
          on: {
            click: v_83.toggleScreen
          }
        }, [v_84("a-icon", {
          staticClass: "action",
          attrs: {
            type: v_83.fullScreen ? "fullscreen-exit" : "fullscreen"
          }
        }), v_83.fullScreen ? v_84("span", [v_83._v(v_83._s(v_83.$t("VideoManager.ExitFull")))]) : v_83._e(), v_83.fullScreen ? v_83._e() : v_84("span", [v_83._v(v_83._s(v_83.$t("VideoManager.full")))])], 1)], 1)], 1), v_84("a-layout-content", {
          staticStyle: {
            margin: "0 0px"
          }
        }, [v_84("a-card", {
          staticStyle: {
            padding: "0px"
          },
          attrs: {
            id: "viewCard"
          }
        }, [v_84("a-list", {
          attrs: {
            grid: v_83.gridShow,
            "data-source": v_83.videoPlayerList
          },
          scopedSlots: v_83._u([{
            key: "renderItem",
            fn: function (arg_87, arg_88) {
              return v_84("a-list-item", {}, [v_84("a-card", {
                staticClass: "video-cell-card",
                style: v_83.videoStyle
              }, [v_84("LivePlayer", {
                key: arg_88 + "-" + (arg_87.url || "empty"),
                attrs: {
                  "custom-buttons": v_83.$t("VideoManager.Intercom"),
                  "video-url": arg_87.url,
                  "video-title": arg_87.Name,
                  alt: v_83.VideoTitle + v_83.$t("configComponent.video.VideoOfflineTips"),
                  aspect: "fullscreen",
                  fluent: "",
                  autoplay: "",
                  live: "",
                  stretch: ""
                }
              }, [arg_87.uuid && arg_87.analysisWidth && arg_87.analysisHeight ? v_84("svg", {
                staticClass: "detection-overlay",
                attrs: {
                  viewBox: "0 0 " + arg_87.analysisWidth + " " + arg_87.analysisHeight,
                  preserveAspectRatio: "none",
                  "aria-hidden": "true"
                }
              }, v_83._l(arg_87.detections, function (arg_91, arg_92) {
                return v_84("g", {
                  key: arg_91.modelName + "-" + arg_91.classId + "-" + arg_92
                }, [v_84("rect", {
                  staticClass: "detection-box",
                  attrs: {
                    x: arg_91.x1,
                    y: arg_91.y1,
                    width: Math.max(0, arg_91.x2 - arg_91.x1),
                    height: Math.max(0, arg_91.y2 - arg_91.y1)
                  }
                }), v_84("text", {
                  staticClass: "detection-label",
                  attrs: {
                    x: arg_91.x1,
                    y: Math.max(14, arg_91.y1 - 4)
                  }
                }, [v_83._v(v_83._s(v_83.detectionLabel(arg_91)))])]);
              }), 0) : v_83._e()]), v_84("div", {
                staticClass: "video-close",
                staticStyle: {
                  display: "none"
                }
              }, [v_83._v(v_83._s(v_83.$t("VideoManager.Close")))]), v_84("div", {
                staticClass: "video-close channel-selector",
                on: {
                  click: function (arg_95) {
                    return v_83.showSystemVideoModel(arg_88);
                  }
                }
              }, [v_83._v(v_83._s(v_83.$t("VideoManager.SelectChannel")))])], 1)], 1);
            }
          }])
        })], 1)], 1), v_84("system-video-model", {
          ref: "systemVideoModel",
          attrs: {
            networkVideo: v_83.videoComponentData
          },
          on: {
            onSelectVideo: v_83.onSelectVideo
          }
        })], 1)], 1);
      }, [], !1, null, "46ad8935", null);
    arg_14.default = v_24.exports;
  }
}]);