(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-b7c20b10"], {
  "009f": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("b0c0");
    var v_4 = arg_3("ade3"),
      v_5 = (arg_3("99af"), arg_3("4de4"), arg_3("7db0"), arg_3("a15b"), arg_3("d81d"), arg_3("14d9"), arg_3("fb6a"), arg_3("bc01"), arg_3("a9e3"), arg_3("d3b7"), arg_3("ac1f"), arg_3("00b4"), arg_3("5319"), arg_3("498a"), arg_3("0643"), arg_3("2382"), arg_3("fffc"), arg_3("4e3e"), arg_3("9a9a"), arg_3("159b"), arg_3("1d40")),
      v_6 = arg_3("3f2c"),
      v_7 = arg_3.n(v_6),
      v_8 = (arg_3("d9e2"), arg_3("e9c4"), {
        name: "GB28181WebRTCPlayer",
        props: {
          offerUrl: {
            type: String,
            default: ""
          },
          videoTitle: {
            type: String,
            default: ""
          }
        },
        data: function () {
          return {
            pc: null,
            activeUrl: "",
            message: ""
          };
        },
        watch: {
          offerUrl: function () {
            this.start();
          }
        },
        mounted: function () {
          this.start();
        },
        beforeDestroy: function () {
          this.stop(!0);
        },
        methods: {
          start: function () {
            var v_37 = this;
            if (this.stop(!0), this.offerUrl) {
              if ("undefined" != typeof RTCPeerConnection) {
                this.activeUrl = this.offerUrl, this.message = "";
                var v_38 = new RTCPeerConnection({
                  iceServers: []
                });
                this.pc = v_38;
                var v_39 = this.$refs.video;
                v_38.ontrack = function (arg_43) {
                  if (v_39) {
                    var v_44 = arg_43.streams && arg_43.streams[0];
                    v_44 ? v_39.srcObject = v_44 : arg_43.track && (v_39.srcObject = new MediaStream([arg_43.track]));
                    var v_45 = v_39.play();
                    v_45 && v_45.catch && v_45.catch(function () {}), v_37.$emit("play");
                  }
                }, v_38.oniceconnectionstatechange = function () {
                  "failed" === v_38.iceConnectionState && v_37.$emit("error", new Error("WebRTC ICE failed"));
                }, fetch(this.offerUrl, {
                  method: "GET"
                }).then(function (arg_49) {
                  if (!arg_49.ok) throw new Error("WebRTC offer HTTP " + arg_49.status);
                  return arg_49.json();
                }).then(function (arg_51) {
                  return v_38.setRemoteDescription({
                    type: arg_51.type || "offer",
                    sdp: arg_51.sdp
                  });
                }).then(function () {
                  return v_38.createAnswer();
                }).then(function (arg_53) {
                  return v_38.setLocalDescription(arg_53);
                }).then(function () {
                  return fetch(v_37.offerUrl, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json"
                    },
                    body: JSON.stringify(v_38.localDescription)
                  });
                }).then(function (arg_55) {
                  if (!arg_55.ok) throw new Error("WebRTC answer HTTP " + arg_55.status);
                }).catch(function (arg_57) {
                  v_37.message = arg_57 && arg_57.message ? arg_57.message : String(arg_57), v_37.$emit("error", arg_57);
                });
              } else this.$emit("error", new Error("WebRTC not supported"));
            }
          },
          stop: function (arg_59) {
            if (this.pc) {
              try {
                this.pc.close();
              } catch (v_61) {}
              this.pc = null;
            }
            this.$refs.video && (this.$refs.video.srcObject = null), arg_59 && this.activeUrl && fetch(this.activeUrl, {
              method: "DELETE"
            }).catch(function () {}), this.activeUrl = "";
          }
        }
      }),
      v_9 = (arg_3("fe87"), arg_3("2877")),
      v_10 = Object(v_9.a)(v_8, function () {
        var v_63 = this,
          v_64 = v_63._self._c;
        return v_64("div", {
          staticClass: "gb-webrtc-player"
        }, [v_64("video", {
          ref: "video",
          staticClass: "gb-webrtc-video",
          attrs: {
            autoplay: "",
            muted: "",
            playsinline: "",
            controls: ""
          },
          domProps: {
            muted: !0
          }
        }), v_63.message ? v_64("div", {
          staticClass: "gb-webrtc-msg"
        }, [v_63._v(v_63._s(v_63.message))]) : v_63._e()]);
      }, [], !1, null, "164ba378", null).exports,
      v_11 = arg_3("ba56"),
      v_12 = arg_3.n(v_11),
      v_13 = {
        name: "GB28181HLSPlayer",
        props: {
          playUrl: {
            type: String,
            default: ""
          },
          videoTitle: {
            type: String,
            default: ""
          }
        },
        data: function () {
          return {
            hls: null,
            message: ""
          };
        },
        watch: {
          playUrl: function () {
            this.start();
          }
        },
        mounted: function () {
          this.start();
        },
        beforeDestroy: function () {
          this.stop();
        },
        methods: {
          start: function () {
            var v_67 = this;
            if (this.stop(), this.playUrl) {
              var v_68 = this.$refs.video;
              if (v_68) {
                if (this.message = "", v_12.a.isSupported()) {
                  var v_69 = new v_12.a({
                    enableWorker: !1,
                    lowLatencyMode: !1,
                    maxBufferLength: 10,
                    liveSyncDurationCount: 3
                  });
                  this.hls = v_69;
                  var v_70 = !1;
                  v_69.on(v_12.a.Events.ERROR, function (arg_75, arg_76) {
                    if (arg_76 && arg_76.fatal) {
                      if (arg_76.type === v_12.a.ErrorTypes.NETWORK_ERROR && !v_70) return v_70 = !0, void v_69.startLoad();
                      if (arg_76.type === v_12.a.ErrorTypes.MEDIA_ERROR && !v_70) return v_70 = !0, void v_69.recoverMediaError();
                      v_67.message = arg_76.details || "HLS error", v_67.$emit("error", arg_76);
                    }
                  }), v_69.on(v_12.a.Events.MANIFEST_PARSED, function () {
                    v_68.play().catch(function () {});
                  }), v_69.loadSource(this.playUrl), v_69.attachMedia(v_68), v_68.play().catch(function () {});
                } else v_68.canPlayType("application/vnd.apple.mpegurl") ? (v_68.src = this.playUrl, v_68.play().catch(function () {})) : (this.message = "HLS not supported", this.$emit("error", new Error(this.message)));
              }
            }
          },
          onPlaying: function () {
            this.message = "", this.$refs.video && this.$emit("play", this.$refs.video.currentTime);
          },
          stop: function () {
            if (this.hls) {
              try {
                this.hls.destroy();
              } catch (v_81) {}
              this.hls = null;
            }
            var v_79 = this.$refs.video;
            v_79 && (v_79.removeAttribute("src"), v_79.load());
          }
        }
      },
      v_14 = (arg_3("b384"), Object(v_9.a)(v_13, function () {
        var v_83 = this,
          v_84 = v_83._self._c;
        return v_84("div", {
          staticClass: "gb-hls-player"
        }, [v_84("video", {
          ref: "video",
          staticClass: "gb-hls-video",
          attrs: {
            autoplay: "",
            muted: "",
            playsinline: "",
            controls: ""
          },
          domProps: {
            muted: !0
          },
          on: {
            playing: v_83.onPlaying
          }
        }), v_83.videoTitle ? v_84("div", {
          staticClass: "gb-hls-title"
        }, [v_83._v(v_83._s(v_83.videoTitle))]) : v_83._e(), v_83.message ? v_84("div", {
          staticClass: "gb-hls-msg"
        }, [v_83._v(v_83._s(v_83.message))]) : v_83._e()]);
      }, [], !1, null, "7d8ebf71", null).exports),
      v_15 = arg_3("e86c"),
      v_16 = arg_3("6f9d"),
      v_17 = {
        name: "GB28181DeviceManager",
        components: {
          LivePlayer: v_7.a,
          GB28181WebRTCPlayer: v_10,
          GB28181HLSPlayer: v_14,
          GB28181TalkPanel: v_15.a,
          VideoDetectionOverlay: v_16.a
        },
        data: function () {
          return {
            loading: !1,
            autoRefresh: !0,
            timer: null,
            status: {
              running: !1,
              onlineDevices: 0,
              totalDevices: 0,
              totalChannels: 0,
              allChannels: 0,
              channelPaged: !1,
              devices: [],
              channels: [],
              health: {},
              outputs: {}
            },
            deviceKeyword: "",
            deviceStatusFilter: "all",
            channelKeyword: "",
            devicePage: 1,
            devicePageSize: 20,
            channelPage: 1,
            channelPageSize: 20,
            loadingRequest: !1,
            pendingRefresh: !1,
            deviceSignature: "",
            channelSignature: "",
            statusInitialized: !1,
            deviceOnlineMap: {},
            channelRowCache: {},
            channelSearchTimer: null,
            visibilityHandler: null,
            selectedDeviceId: "",
            playerVisible: !1,
            playerUrl: "",
            playerTitle: "",
            playerError: "",
            playerProtocol: "httpFlv",
            playerRecord: null,
            ptzDeviceId: "",
            playerChannelId: "",
            ptzSpeed: 128,
            ptzRepeatTimer: null,
            ptzPositionSubscribed: !1,
            ptzSubmitting: !1,
            ptzCurrent: {
              panAngle: "",
              tiltAngle: "",
              zoomMultiple: ""
            },
            ptzPrecise: {
              pan: void 0,
              tilt: void 0,
              zoom: void 0
            },
            editingInLibrary: !1,
            channelAnalysisMap: {},
            channelAnalysisModels: [],
            channelAnalysisVisible: !1,
            channelAnalysisLoading: !1,
            channelAnalysisSaving: !1,
            channelAnalysisRequesting: !1,
            channelAnalysisRecord: null,
            channelAnalysisSelected: [],
            channelAnalysisEnabled: !1,
            channelAnalysisConfigured: !1,
            eventVisible: !1,
            eventLoading: !1,
            subscribeLoading: !1,
            eventTab: "alarm",
            eventDeviceId: void 0,
            eventType: "MobilePosition",
            alarmEvents: [],
            positionEvents: [],
            latestPosition: null,
            alarmEventColumns: [{
              title: this.$t("SystemParams.GB28181Server.ChannelStream"),
              dataIndex: "channelId",
              width: 170
            }, {
              title: this.$t("SystemParams.GB28181Server.AlarmPriority"),
              dataIndex: "alarmPriority",
              width: 80
            }, {
              title: this.$t("SystemParams.GB28181Server.AlarmMethod"),
              dataIndex: "alarmMethod",
              width: 90
            }, {
              title: this.$t("SystemParams.GB28181Server.AlarmDescription"),
              dataIndex: "alarmDescription"
            }, {
              title: this.$t("SystemParams.GB28181Server.PositionLongLat"),
              dataIndex: "longitude",
              width: 170,
              customRender: function (arg_87, arg_88) {
                return arg_88.longitude && arg_88.latitude ? "".concat(arg_88.longitude, ", ").concat(arg_88.latitude) : "";
              }
            }, {
              title: this.$t("SystemParams.GB28181Server.HappenTime"),
              dataIndex: "happenTime",
              width: 160,
              scopedSlots: {
                customRender: "happenTime"
              }
            }],
            positionColumns: [{
              title: this.$t("SystemParams.GB28181Server.DeviceID"),
              dataIndex: "deviceId",
              width: 170
            }, {
              title: this.$t("SystemParams.GB28181Server.ChannelStream"),
              dataIndex: "channelId",
              width: 170
            }, {
              title: this.$t("SystemParams.GB28181Server.PositionLongLat"),
              dataIndex: "longitude",
              width: 170,
              customRender: function (arg_91, arg_92) {
                return arg_92.longitude && arg_92.latitude ? "".concat(arg_92.longitude, ", ").concat(arg_92.latitude) : "";
              }
            }, {
              title: this.$t("SystemParams.GB28181Server.PositionSpeed"),
              dataIndex: "speed",
              width: 90
            }, {
              title: this.$t("SystemParams.GB28181Server.PositionBearing"),
              dataIndex: "bearing",
              width: 90
            }, {
              title: this.$t("SystemParams.GB28181Server.HappenTime"),
              dataIndex: "happenTime",
              width: 160,
              scopedSlots: {
                customRender: "happenTime"
              }
            }]
          };
        },
        watch: {
          playerVisible: function (arg_95) {
            arg_95 || (this.playerUrl = "", this.playerTitle = "", this.playerError = "");
          }
        },
        computed: {
          devices: function () {
            return this.status.devices || [];
          },
          channels: function () {
            return this.status.channels || [];
          },
          deviceSearchPlaceholder: function () {
            return this.$t("SystemParams.GB28181Server.DeviceID") + " / " + this.$t("SystemParams.GB28181Server.DeviceIP");
          },
          channelSearchPlaceholder: function () {
            return this.$t("SystemParams.GB28181Server.ChannelName") + " / " + this.$t("SystemParams.GB28181Server.DeviceID");
          },
          onlineDeviceCount: function () {
            return this.devices.filter(function (arg_97) {
              return !!arg_97.online;
            }).length;
          },
          offlineDeviceCount: function () {
            return this.devices.length - this.onlineDeviceCount;
          },
          filteredDevices: function () {
            var v_99 = this.deviceKeyword.trim().toLowerCase(),
              v_100 = this.deviceStatusFilter;
            return this.devices.filter(function (arg_103) {
              return !("online" === v_100 && !arg_103.online) && ("offline" !== v_100 || !arg_103.online) && (!v_99 || String(arg_103.deviceId || "").toLowerCase().indexOf(v_99) >= 0 || String(arg_103.ip || "").toLowerCase().indexOf(v_99) >= 0 || String(arg_103.contactIp || "").toLowerCase().indexOf(v_99) >= 0);
            });
          },
          pagedDevices: function () {
            return this.filteredDevices.slice((this.devicePage - 1) * this.devicePageSize, this.devicePage * this.devicePageSize);
          },
          filteredChannels: function () {
            if (this.status.channelPaged) return this.channels;
            var v_105 = this.selectedDeviceId,
              v_106 = this.channelKeyword.trim().toLowerCase();
            return this.channels.filter(function (arg_109) {
              return (!v_105 || arg_109.deviceId === v_105 || arg_109.parentId === v_105) && (!v_106 || String(arg_109.deviceId || "").toLowerCase().indexOf(v_106) >= 0 || String(arg_109.name || "").toLowerCase().indexOf(v_106) >= 0 || String(arg_109.stream || "").toLowerCase().indexOf(v_106) >= 0);
            });
          },
          pagedChannels: function () {
            return this.status.channelPaged ? this.channels : this.filteredChannels.slice((this.channelPage - 1) * this.channelPageSize, this.channelPage * this.channelPageSize);
          },
          channelTotal: function () {
            return this.status.channelPaged ? this.status.totalChannels || 0 : this.filteredChannels.length;
          },
          health: function () {
            return this.status.health || {};
          },
          protocolOptions: function () {
            var v_111 = this.status.outputs || {},
              v_112 = function (arg_115) {
                return void 0 !== v_111[arg_115] ? !!v_111[arg_115] : "httpFlv" === arg_115;
              };
            return [{
              value: "httpFlv",
              label: "HTTP-FLV",
              disabled: !1
            }, {
              value: "wsFlv",
              label: "WebSocket-FLV",
              disabled: !v_112("wsFlv")
            }, {
              value: "hls",
              label: "HLS",
              disabled: !v_112("hls")
            }, {
              value: "webrtc",
              label: "WebRTC",
              disabled: !v_112("webrtc")
            }, {
              value: "rtmp",
              label: "RTMP",
              disabled: !v_112("rtmp")
            }];
          },
          isLivePlayerProtocol: function () {
            return ["httpFlv", "wsFlv"].indexOf(this.playerProtocol) >= 0;
          },
          cascadeState: function () {
            var v_117 = this.health.cascade;
            if (!v_117) return "-";
            var v_118 = void 0 !== v_117.enabled ? v_117.enabled : v_117.Enabled,
              v_119 = void 0 !== v_117.registered ? v_117.registered : v_117.Registered;
            return v_118 ? v_119 ? "OK" : "Registering" : "Disabled";
          },
          channelColumns: function () {
            return [{
              title: this.$t("SystemParams.GB28181Server.DeviceID"),
              dataIndex: "deviceId",
              width: 220,
              ellipsis: !0
            }, {
              title: this.$t("SystemParams.GB28181Server.ChannelName"),
              dataIndex: "name",
              width: 160,
              scopedSlots: {
                customRender: "channelName"
              }
            }, {
              title: this.$t("SystemParams.GB28181Server.ChannelCodec"),
              dataIndex: "codec",
              width: 90
            }, {
              title: this.$t("SystemParams.GB28181Server.ChannelStatus"),
              dataIndex: "status",
              width: 90
            }, {
              title: this.$t("SystemParams.GB28181Server.ChannelStream"),
              dataIndex: "stream",
              width: 220,
              ellipsis: !0
            }, {
              title: this.$t("SystemParams.GB28181Server.Action"),
              key: "action",
              scopedSlots: {
                customRender: "action"
              },
              width: 400
            }];
          },
          channelAnalysisTitle: function () {
            var v_123 = this.$t("SystemParams.GB28181Server.ChannelAnalysisTitle"),
              v_124 = this.channelAnalysisRecord;
            if (!v_124) return v_123;
            var v_125 = v_124.name || v_124.deviceId || v_124.stream || "";
            return v_125 ? v_123 + " - " + v_125 : v_123;
          },
          channelAnalysisState: function () {
            var v_129 = this.channelAnalysisRecord;
            return v_129 ? this.analysisOf(v_129) : null;
          }
        },
        created: function () {
          var v_131 = this;
          this.loadStatus(!0), this.refreshChannelAnalysisList(), this.timer = setInterval(function () {
            v_131.autoRefresh && v_131.loadStatus();
          }, 10000), this.visibilityHandler = function () {
            "undefined" == typeof document || document.hidden || v_131.loadStatus(!0);
          }, "undefined" != typeof document && document.addEventListener("visibilitychange", this.visibilityHandler), this.$EventBus && (this.$EventBus.$on("GB28181Position", this.onPositionEvent), this.$EventBus.$on("GB28181PTZPosition", this.onPTZPositionEvent));
        },
        beforeDestroy: function () {
          this.timer && (clearInterval(this.timer), this.timer = null), this.channelSearchTimer && (clearTimeout(this.channelSearchTimer), this.channelSearchTimer = null), this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null), this.visibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.visibilityHandler), this.visibilityHandler = null), this.$EventBus && (this.$EventBus.$off("GB28181Position", this.onPositionEvent), this.$EventBus.$off("GB28181PTZPosition", this.onPTZPositionEvent));
        },
        methods: Object(v_4.a)({
          payloadOf: function (arg_133) {
            return arg_133 && void 0 !== arg_133.data ? arg_133.data : arg_133;
          },
          loadStatus: function (arg_135) {
            var v_136 = this;
            this.loadingRequest ? this.pendingRefresh = !0 : !arg_135 && "undefined" != typeof document && document.hidden || (this.loadingRequest = !0, Object(v_5.s)(this.statusQuery()).then(function (arg_139) {
              var v_140 = v_136.payloadOf(arg_139);
              v_140 && 0 === v_140.code && v_140.result && (v_136.applyStatus(v_140.result), v_136.refreshChannelAnalysisList());
            }).catch(function () {}).then(function () {
              v_136.loadingRequest = !1, v_136.pendingRefresh && (v_136.pendingRefresh = !1, v_136.loadStatus(!0));
            }));
          },
          statusQuery: function () {
            var v_143 = {
              channelOffset: (this.channelPage - 1) * this.channelPageSize,
              channelLimit: this.channelPageSize
            };
            return this.selectedDeviceId && (v_143.deviceId = this.selectedDeviceId), this.channelKeyword.trim() && (v_143.channelKeyword = this.channelKeyword.trim()), v_143;
          },
          hashList: function (arg_145, arg_146) {
            var v_147 = 2166136261,
              v_148 = function (arg_161) {
                for (var v_162 = String(null == arg_161 ? "" : arg_161), v_163 = 0; v_163 < v_162.length; v_163++) v_147 ^= v_162.charCodeAt(v_163), v_147 = Math.imul(v_147, 16777619);
              },
              v_149 = arg_145 || [];
            v_148(v_149.length);
            for (var v_150 = 0; v_150 < v_149.length; v_150++) for (var v_151 = v_149[v_150], v_152 = 0; v_152 < arg_146.length; v_152++) v_148(v_151[arg_146[v_152]]);
            return v_147 >>> 0;
          },
          applyStatus: function (arg_167) {
            var v_168 = this.hashList(arg_167.devices, ["deviceId", "online", "channels", "ip"]),
              v_169 = this.hashList(arg_167.channels, ["deviceId", "status", "name"]),
              v_170 = v_168 !== this.deviceSignature || !this.statusInitialized,
              v_171 = v_169 !== this.channelSignature || !this.statusInitialized,
              v_172 = !!arg_167.channelPaged;
            this.statusInitialized = !0, this.deviceSignature = v_168, this.channelSignature = v_169, this.status.running = arg_167.running, this.status.lastError = arg_167.lastError, this.status.onlineDevices = arg_167.onlineDevices, this.status.totalDevices = arg_167.totalDevices, this.status.totalChannels = arg_167.totalChannels, this.status.allChannels = arg_167.allChannels, this.status.channelPaged = v_172, this.status.health = arg_167.health || {}, this.status.outputs = arg_167.outputs || {}, v_170 && (this.status.devices = arg_167.devices || [], this.rebuildDeviceIndex()), (v_172 || v_171) && (this.status.channels = arg_167.channels || [], this.channelRowCache = {});
          },
          rebuildDeviceIndex: function () {
            for (var v_179 = {}, v_180 = this.status.devices || [], v_181 = 0; v_181 < v_180.length; v_181++) v_179[v_180[v_181].deviceId] = !!v_180[v_181].online;
            this.deviceOnlineMap = v_179;
          },
          showTotal: function (arg_185) {
            return function (arg_187) {
              return arg_185 + ": " + arg_187;
            };
          },
          onDeviceKeywordChange: function () {
            this.devicePage = 1;
          },
          onDeviceStatusFilterChange: function () {
            var v_189 = this;
            this.devicePage = 1, this.selectedDeviceId && !this.filteredDevices.some(function (arg_191) {
              return arg_191.deviceId === v_189.selectedDeviceId;
            }) && this.selectDevice("");
          },
          onChannelKeywordChange: function () {
            var v_193 = this;
            this.channelPage = 1, this.status.channelPaged && (this.channelSearchTimer && clearTimeout(this.channelSearchTimer), this.channelSearchTimer = setTimeout(function () {
              v_193.channelSearchTimer = null, v_193.loadStatus(!0);
            }, 300));
          },
          onDevicePageChange: function (arg_195, arg_196) {
            this.devicePage = arg_195, this.devicePageSize = arg_196;
          },
          onChannelPageChange: function (arg_199, arg_200) {
            this.channelPage = arg_199, this.channelPageSize = arg_200, this.status.channelPaged && this.loadStatus(!0);
          },
          onAutoRefreshChange: function (arg_203) {
            this.autoRefresh = arg_203;
          },
          selectDevice: function (arg_205) {
            this.selectedDeviceId = this.selectedDeviceId === arg_205 ? "" : arg_205, this.channelPage = 1, this.status.channelPaged && this.loadStatus(!0);
          },
          channelRowProps: function (arg_207) {
            var v_208 = this,
              v_209 = arg_207.stream || arg_207.deviceId,
              v_210 = this.channelRowCache[v_209];
            if (!v_210) {
              var v_211 = arg_207;
              v_210 = {
                on: {
                  click: function () {
                    return v_208.playChannel(v_211);
                  }
                }
              }, this.channelRowCache[v_209] = v_210;
            }
            return v_210;
          },
          channelRowClass: function (arg_217) {
            return this.playerVisible && this.playerRecord && this.playerRecord.deviceId === arg_217.deviceId ? "gb-device-row-selected" : "";
          },
          formatTime: function (arg_219) {
            return arg_219 ? String(arg_219).replace("T", " ").slice(0, 19) : "-";
          },
          unregister: function (arg_221) {
            var v_222 = this;
            Object(v_5.Z)({
              deviceId: arg_221.deviceId
            }).then(function (arg_225) {
              var v_226 = v_222.payloadOf(arg_225);
              v_226 && 0 === v_226.code ? (v_222.$message.success(v_222.$t("SystemParams.GB28181Server.Unregister") + " OK"), v_222.selectedDeviceId === arg_221.deviceId && (v_222.selectedDeviceId = "", v_222.channelPage = 1), v_222.loadStatus(!0)) : v_222.$message.error(v_226 && v_226.result || "error");
            }).catch(function () {
              v_222.$message.error("error");
            });
          },
          buildStreamUrl: function (arg_229, arg_230) {
            var v_231 = [];
            arg_229.parentId && arg_229.parentId !== arg_229.deviceId && v_231.push(arg_229.parentId), v_231.push(arg_229.deviceId || arg_229.stream);
            var v_232 = v_231.map(function (arg_239) {
                return encodeURIComponent(arg_239);
              }).join("/"),
              v_233 = window.location.origin;
            switch (arg_230 || this.playerProtocol) {
              case "wsFlv":
                return v_233.replace(/^http/i, "ws") + "/gb28181/ws/" + v_232 + ".flv";
              case "hls":
                return v_233 + "/gb28181/hls/" + v_232 + "/index.m3u8";
              case "webrtc":
                return v_233 + "/gb28181/webrtc/" + v_232;
              case "rtmp":
                return "rtmp://" + window.location.hostname + ":1935/live/" + v_232;
              default:
                return v_233 + "/gb28181/hdl/" + v_232 + ".flv";
            }
          },
          isVideoChannel: function (arg_241) {
            if (!arg_241) return !1;
            if (Object.prototype.hasOwnProperty.call(arg_241, "video")) return !!arg_241.video;
            var v_242 = String(arg_241.deviceId || "");
            if (!/^\d{20}$/.test(v_242)) return !0;
            var v_243 = v_242.slice(10, 13);
            return "131" === v_243 || "132" === v_243;
          },
          channelAnalysisKey: function (arg_247) {
            return arg_247 ? String(arg_247.deviceId || arg_247.stream || "") : "";
          },
          errorTextOf: function (arg_249) {
            return arg_249 ? "string" == typeof arg_249.result && arg_249.result ? arg_249.result : "string" == typeof arg_249.msg && arg_249.msg ? arg_249.msg : "" : "";
          },
          applyChannelAnalysisList: function (arg_251) {
            var v_252 = {};
            (arg_251 && Array.isArray(arg_251.list) ? arg_251.list : []).forEach(function (arg_255) {
              arg_255 && arg_255.channelId && (v_252[String(arg_255.channelId)] = arg_255);
            }), this.channelAnalysisMap = v_252, this.channelAnalysisModels = arg_251 && Array.isArray(arg_251.models) ? arg_251.models : [];
          },
          refreshChannelAnalysisList: function () {
            var v_257 = this;
            this.channelAnalysisRequesting || (this.channelAnalysisRequesting = !0, Object(v_5.e)({}).then(function (arg_259) {
              var v_260 = v_257.payloadOf(arg_259);
              v_260 && 0 === v_260.code && v_260.result && (v_257.applyChannelAnalysisList(v_260.result), v_257.channelAnalysisRecord && (v_257.channelAnalysisConfigured = !!v_257.analysisOf(v_257.channelAnalysisRecord)));
            }).catch(function () {}).then(function () {
              v_257.channelAnalysisRequesting = !1;
            }));
          },
          analysisOf: function (arg_263) {
            var v_264 = this.channelAnalysisKey(arg_263);
            return v_264 && this.channelAnalysisMap[v_264] || null;
          },
          analysisTagLabel: function (arg_267) {
            return arg_267 ? arg_267.enabled ? arg_267.active ? this.$t("SystemParams.GB28181Server.ChannelAnalysisActive") : this.$t("SystemParams.GB28181Server.ChannelAnalysisConfigured") : this.$t("SystemParams.GB28181Server.ChannelAnalysisInactive") : "";
          },
          analysisTagColor: function (arg_269) {
            return arg_269 && arg_269.enabled ? arg_269.active ? "green" : "blue" : "";
          },
          analysisModelsText: function (arg_271) {
            var v_272 = arg_271 && Array.isArray(arg_271.models) ? arg_271.models : [];
            return v_272.length ? v_272.join(", ") : "-";
          },
          analysisTooltip: function (arg_275) {
            return arg_275 ? this.analysisTagLabel(arg_275) + ": " + this.analysisModelsText(arg_275) : "";
          },
          openChannelAnalysis: function (arg_277) {
            var v_278 = this;
            if (this.isVideoChannel(arg_277)) {
              this.channelAnalysisRecord = arg_277, this.channelAnalysisVisible = !0, this.channelAnalysisSaving = !1, this.channelAnalysisLoading = !0;
              var v_279 = this.channelAnalysisKey(arg_277),
                v_280 = this.channelAnalysisMap[v_279];
              this.channelAnalysisSelected = v_280 && Array.isArray(v_280.models) ? v_280.models.slice() : [], this.channelAnalysisEnabled = !v_280 || !!v_280.enabled, this.channelAnalysisConfigured = !!v_280, Object(v_5.e)({}).then(function (arg_285) {
                var v_286 = v_278.payloadOf(arg_285);
                if (v_286 && 0 === v_286.code && v_286.result) {
                  v_278.applyChannelAnalysisList(v_286.result);
                  var v_287 = v_278.channelAnalysisMap[v_279];
                  v_278.channelAnalysisSelected = v_287 && Array.isArray(v_287.models) ? v_287.models.slice() : [], v_278.channelAnalysisEnabled = !v_287 || !!v_287.enabled, v_278.channelAnalysisConfigured = !!v_287;
                } else v_278.$message && v_278.$message.error(v_278.errorTextOf(v_286) || v_278.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
              }).catch(function () {
                v_278.$message && v_278.$message.error(v_278.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
              }).then(function () {
                v_278.channelAnalysisLoading = !1;
              });
            }
          },
          closeChannelAnalysis: function () {
            this.channelAnalysisVisible = !1;
          },
          saveChannelAnalysis: function () {
            var v_291 = this,
              v_292 = this.channelAnalysisRecord;
            if (v_292 && !this.channelAnalysisSaving) {
              var v_293 = {};
              this.channelAnalysisModels.forEach(function (arg_303) {
                arg_303 && arg_303.enabled && (v_293[arg_303.name] = !0);
              });
              var v_294 = (this.channelAnalysisSelected || []).filter(function (arg_305) {
                  return v_293[arg_305];
                }),
                v_295 = !!this.channelAnalysisEnabled;
              if (!v_295 || v_294.length) {
                this.channelAnalysisSaving = !0;
                var v_296 = {
                  channelId: v_292.deviceId || v_292.stream || "",
                  deviceId: v_292.parentId || v_292.deviceId || "",
                  channelName: v_292.name || "",
                  models: v_294,
                  enabled: v_295
                };
                Object(v_5.f)(v_296).then(function (arg_307) {
                  var v_308 = v_291.payloadOf(arg_307);
                  v_308 && 0 === v_308.code ? (v_291.$message && v_291.$message.success(v_291.$t("SystemParams.GB28181Server.ChannelAnalysisSaveSuccess")), v_291.channelAnalysisVisible = !1, v_291.refreshChannelAnalysisList()) : v_291.$message && v_291.$message.error(v_291.errorTextOf(v_308) || v_291.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
                }).catch(function () {
                  v_291.$message && v_291.$message.error(v_291.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
                }).then(function () {
                  v_291.channelAnalysisSaving = !1;
                });
              } else this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.ChannelAnalysisModelRequired"));
            }
          },
          deleteChannelAnalysis: function () {
            var v_311 = this,
              v_312 = this.channelAnalysisRecord;
            v_312 && !this.channelAnalysisSaving && (this.channelAnalysisSaving = !0, Object(v_5.d)({
              channelId: v_312.deviceId || v_312.stream || ""
            }).then(function (arg_315) {
              var v_316 = v_311.payloadOf(arg_315);
              v_316 && 0 === v_316.code ? (v_311.$message && v_311.$message.success(v_311.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteSuccess")), v_311.channelAnalysisSelected = [], v_311.channelAnalysisEnabled = !1, v_311.channelAnalysisConfigured = !1, v_311.channelAnalysisVisible = !1, v_311.refreshChannelAnalysisList()) : v_311.$message && v_311.$message.error(v_311.errorTextOf(v_316) || v_311.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
            }).catch(function () {
              v_311.$message && v_311.$message.error(v_311.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
            }).then(function () {
              v_311.channelAnalysisSaving = !1;
            }));
          },
          isChannelOnline: function (arg_319) {
            if (!arg_319) return !1;
            if (arg_319.status && "OFF" === String(arg_319.status).toUpperCase()) return !1;
            var v_320 = arg_319.parentId || arg_319.deviceId;
            return !Object.prototype.hasOwnProperty.call(this.deviceOnlineMap, v_320) || !!this.deviceOnlineMap[v_320];
          },
          playChannel: function (arg_323) {
            var v_324 = this;
            if (this.isVideoChannel(arg_323)) {
              if (this.isChannelOnline(arg_323)) {
                var v_325 = this.protocolOptions.find(function (arg_329) {
                  return arg_329.value === v_324.playerProtocol;
                });
                v_325 && !v_325.disabled || (this.playerProtocol = "httpFlv"), this.playerRecord = arg_323, this.ptzDeviceId = arg_323.stream || arg_323.deviceId || "", this.playerChannelId = arg_323.stream || arg_323.deviceId || "", this.ptzCurrent = {
                  panAngle: "",
                  tiltAngle: "",
                  zoomMultiple: ""
                }, this.playerTitle = (arg_323.name || arg_323.deviceId || arg_323.stream) + " - " + this.$t("SystemParams.GB28181Server.PlayerTitle"), this.playerError = "", this.playerUrl = "", this.$nextTick(function () {
                  v_324.playerUrl = v_324.buildStreamUrl(arg_323, v_324.playerProtocol), v_324.playerVisible = !0;
                });
              } else this.$message.warning(this.$t("SystemParams.GB28181Server.DeviceOfflineTip"));
            }
          },
          onProtocolChange: function (arg_331) {
            var v_332 = this;
            this.playerProtocol = arg_331, this.playerError = "", this.playerVisible && this.playerRecord && (this.playerUrl = "", this.$nextTick(function () {
              v_332.playerUrl = v_332.buildStreamUrl(v_332.playerRecord, arg_331);
            }));
          },
          onPlayerError: function () {
            this.playerError = this.$t("SystemParams.GB28181Server.PlayFailedTip");
          },
          onPlayerPlay: function () {
            this.playerError = "";
          },
          retryPlay: function () {
            var v_335 = this;
            if (this.loadStatus(!0), this.playerRecord) this.playChannel(this.playerRecord);else {
              this.playerError = "";
              var v_336 = this.playerUrl;
              this.playerUrl = "", this.$nextTick(function () {
                v_335.playerUrl = v_336;
              });
            }
          },
          copyText: function (arg_339) {
            var v_340 = this;
            arg_339 && navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(arg_339).then(function () {
              v_340.$message.success(v_340.$t("SystemParams.GB28181Server.CopyPlayUrl"));
            }).catch(function () {});
          },
          copyCurrentUrl: function () {
            this.copyText(this.playerUrl);
          },
          copyStreamURL: function (arg_343) {
            this.copyText(this.buildStreamUrl(arg_343));
          },
          editInDeviceLibrary: function (arg_345, arg_346) {
            var v_347 = this;
            if (!this.editingInLibrary) {
              var v_348 = arg_346 && arg_345.parentId || arg_345.deviceId,
                v_349 = arg_346 ? arg_345.deviceId : "",
                v_350 = arg_346 ? arg_345.name || arg_345.deviceId : arg_345.deviceId || "";
              this.editingInLibrary = !0, Object(v_5.H)({
                deviceId: v_348,
                channelId: v_349,
                name: v_350
              }).then(function (arg_357) {
                var v_358 = v_347.payloadOf(arg_357);
                if (v_358 && 0 === v_358.code) {
                  var v_359 = v_358.result && v_358.result.uuid;
                  v_359 ? v_347.$router.push({
                    path: "/DeviceLibraryConfig",
                    query: {
                      gbEditUuid: v_359
                    }
                  }).catch(function () {}) : v_347.$message && v_347.$message.warning("设备已导入，但未返回设备UUID，请在设备管理中手动选择编辑");
                } else v_347.$message && v_347.$message.error(v_358 && v_358.result || "error");
              }).catch(function () {
                v_347.$message && v_347.$message.error("error");
              }).finally(function () {
                v_347.editingInLibrary = !1;
              });
            }
          },
          onPositionEvent: function (arg_363) {
            arg_363 && arg_363.DeviceID && (this.latestPosition = arg_363, this.eventVisible && "position" === this.eventTab && this.loadPositionEvents());
          },
          openEventCenter: function () {
            this.eventVisible = !0, this.loadEventData();
          },
          loadEventData: function () {
            this.loadAlarmEvents(), this.loadPositionEvents();
          },
          loadAlarmEvents: function () {
            var v_365 = this;
            this.eventLoading = !0, Object(v_5.n)({
              deviceId: this.eventDeviceId || "",
              limit: 100
            }).then(function (arg_367) {
              var v_368 = v_365.payloadOf(arg_367);
              v_368 && 0 === v_368.code && Array.isArray(v_368.result) && (v_365.alarmEvents = v_368.result);
            }).catch(function () {}).finally(function () {
              v_365.eventLoading = !1;
            });
          },
          loadPositionEvents: function () {
            var v_371 = this;
            Object(v_5.p)({
              deviceId: this.eventDeviceId || "",
              limit: 100
            }).then(function (arg_373) {
              var v_374 = v_371.payloadOf(arg_373);
              v_374 && 0 === v_374.code && Array.isArray(v_374.result) && (v_371.positionEvents = v_374.result);
            }).catch(function () {});
          },
          subscribeEvent: function () {
            var v_377 = this;
            this.eventDeviceId && (this.subscribeLoading = !0, Object(v_5.X)({
              deviceId: this.eventDeviceId,
              event: this.eventType,
              duration: 3600
            }).then(function (arg_379) {
              var v_380 = v_377.payloadOf(arg_379);
              v_380 && 0 === v_380.code ? v_377.$message && v_377.$message.success(v_377.$t("SystemParams.GB28181Server.SubscribeSuccess")) : v_377.$message && v_377.$message.error(v_380 && v_380.msg || v_377.$t("SystemParams.GB28181Server.SubscribeFailed"));
            }).catch(function () {
              v_377.$message && v_377.$message.error(v_377.$t("SystemParams.GB28181Server.SubscribeFailed"));
            }).finally(function () {
              v_377.subscribeLoading = !1;
            }));
          },
          onTalkChange: function (arg_383) {
            if (arg_383) return this.playerError = "", void (this.playerUrl = "");
            this.playerVisible && this.retryPlay();
          },
          onPTZPositionEvent: function (arg_385) {
            if (arg_385 && this.playerVisible) {
              var v_386 = this.playerRecord && this.playerRecord.deviceId,
                v_387 = this.ptzDeviceId;
              v_387 && arg_385.DeviceID !== v_387 && arg_385.ChannelID !== v_387 && (!v_386 || arg_385.DeviceID !== v_386 && arg_385.ChannelID !== v_386) || (this.ptzCurrent = {
                panAngle: arg_385.PanAngle || "",
                tiltAngle: arg_385.TiltAngle || "",
                zoomMultiple: arg_385.ZoomMultiple || ""
              });
            }
          },
          ptzSend: function (arg_391) {
            if (this.ptzDeviceId) {
              var v_392 = Number(this.ptzSpeed) || 128,
                v_393 = 9 === arg_391 || 10 === arg_391 ? Math.max(1, Math.min(15, Math.round(v_392 / 17))) : 0;
              Object(v_5.g)({
                deviceId: this.ptzDeviceId,
                action: arg_391,
                pan: v_392,
                tilt: v_392,
                zoom: v_393
              }).catch(function () {});
            }
          },
          ptzMove: function (arg_397) {
            var v_398 = this;
            this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null), this.ptzSend(arg_397), this.ptzRepeatTimer = setInterval(function () {
              return v_398.ptzSend(arg_397);
            }, 180);
          },
          ptzStop: function () {
            this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null), this.ptzSend(0);
          },
          submitPTZPrecise: function () {
            var v_401 = this;
            if (this.ptzDeviceId) {
              var v_402 = this.ptzPrecise || {};
              void 0 !== v_402.pan || void 0 !== v_402.tilt || void 0 !== v_402.zoom ? (this.ptzSubmitting = !0, Object(v_5.j)({
                deviceId: this.ptzDeviceId,
                panAngle: void 0 === v_402.pan || null === v_402.pan ? void 0 : String(v_402.pan),
                tiltAngle: void 0 === v_402.tilt || null === v_402.tilt ? void 0 : String(v_402.tilt),
                zoomMultiple: void 0 === v_402.zoom || null === v_402.zoom ? void 0 : String(v_402.zoom)
              }).then(function (arg_405) {
                v_401.ptzSubmitting = !1;
                var v_406 = v_401.payloadOf(arg_405);
                v_406 && 0 === v_406.code ? v_401.$message && v_401.$message.success(v_401.$t("SystemParams.GB28181Server.PTZSendSuccess")) : v_401.$message && v_401.$message.error(v_406 && (v_406.msg || v_406.result) || "error");
              }).catch(function () {
                v_401.ptzSubmitting = !1, v_401.$message && v_401.$message.error("error");
              })) : this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.PTZPreciseTip"));
            }
          },
          queryPTZPosition: function () {
            var v_409 = this;
            this.ptzDeviceId && Object(v_5.h)({
              deviceId: this.ptzDeviceId
            }).then(function (arg_411) {
              var v_412 = v_409.payloadOf(arg_411);
              v_412 && 0 === v_412.code ? v_409.$message && v_409.$message.success(v_409.$t("SystemParams.GB28181Server.PTZQuerySent")) : v_409.$message && v_409.$message.error(v_412 && (v_412.msg || v_412.result) || "error");
            }).catch(function () {});
          },
          onPTZSubscribeChange: function (arg_415) {
            var v_416 = this;
            this.ptzDeviceId && Object(v_5.i)({
              deviceId: this.ptzDeviceId,
              interval: 0,
              duration: arg_415 ? 3600 : 0
            }).then(function (arg_419) {
              var v_420 = v_416.payloadOf(arg_419);
              v_420 && 0 === v_420.code ? (v_416.ptzPositionSubscribed = arg_415, v_416.$message && v_416.$message.success(v_416.$t("SystemParams.GB28181Server.SubscribeSuccess"))) : v_416.$message && v_416.$message.error(v_420 && (v_420.msg || v_420.result) || "error");
            }).catch(function () {
              v_416.$message && v_416.$message.error(v_416.$t("SystemParams.GB28181Server.SubscribeFailed"));
            });
          }
        }, "formatTime", function (arg_423) {
          if (!arg_423) return "";
          var v_424 = new Date(arg_423);
          if (isNaN(v_424.getTime())) return String(arg_423);
          var v_425 = function (arg_429) {
            return arg_429 < 10 ? "0" + arg_429 : "" + arg_429;
          };
          return "".concat(v_424.getFullYear(), "-").concat(v_425(v_424.getMonth() + 1), "-").concat(v_425(v_424.getDate()), " ").concat(v_425(v_424.getHours()), ":").concat(v_425(v_424.getMinutes()), ":").concat(v_425(v_424.getSeconds()));
        })
      },
      v_18 = (arg_3("00f5"), Object(v_9.a)(v_17, function () {
        var v_431 = this,
          v_432 = v_431._self._c;
        return v_432("a-card", [v_432("a-spin", {
          attrs: {
            spinning: v_431.loading
          }
        }, [v_432("div", {
          staticClass: "gb-device-header"
        }, [v_432("div", [v_432("div", {
          staticClass: "gb-device-title"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.DeviceManagerTitle")))]), v_432("div", {
          staticClass: "gb-device-desc"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.DeviceManagerDesc")))])]), v_432("div", {
          staticClass: "gb-device-tools"
        }, [v_432("a-input", {
          staticStyle: {
            width: "220px"
          },
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_431.deviceSearchPlaceholder
          },
          on: {
            change: v_431.onDeviceKeywordChange
          },
          model: {
            value: v_431.deviceKeyword,
            callback: function (arg_435) {
              v_431.deviceKeyword = arg_435;
            },
            expression: "deviceKeyword"
          }
        }), v_432("span", {
          staticClass: "gb-device-auto"
        }, [v_432("a-switch", {
          attrs: {
            checked: v_431.autoRefresh,
            size: "small"
          },
          on: {
            change: v_431.onAutoRefreshChange
          }
        }), v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.AutoRefresh")) + " ")], 1), v_432("a-button", {
          attrs: {
            size: "small",
            icon: "reload"
          },
          on: {
            click: function (arg_437) {
              return v_431.loadStatus(!0);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.Refresh")))]), v_432("a-button", {
          attrs: {
            size: "small",
            icon: "alert"
          },
          on: {
            click: v_431.openEventCenter
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.EventCenter")))])], 1)]), v_432("a-row", {
          staticClass: "gb-device-summary",
          attrs: {
            gutter: 12
          }
        }, [v_432("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_432("div", {
          staticClass: "gb-metric"
        }, [v_432("div", {
          staticClass: "gb-metric-label"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.Status")))]), v_432("div", {
          staticClass: "gb-metric-value"
        }, [v_432("a-tag", {
          attrs: {
            color: v_431.status.running ? "green" : "red"
          }
        }, [v_431._v(" " + v_431._s(v_431.status.running ? v_431.$t("SystemParams.GB28181Server.Running") : v_431.$t("SystemParams.GB28181Server.Stopped")) + " ")]), !v_431.status.running && v_431.status.lastError ? v_432("div", {
          staticStyle: {
            color: "#f5222d",
            "font-size": "12px",
            "margin-top": "4px"
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.StartError")) + ": " + v_431._s(v_431.status.lastError) + " ")]) : v_431._e()], 1)])]), v_432("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_432("div", {
          staticClass: "gb-metric"
        }, [v_432("div", {
          staticClass: "gb-metric-label"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.OnlineDevices")))]), v_432("div", {
          staticClass: "gb-metric-value"
        }, [v_431._v(v_431._s(v_431.status.onlineDevices || 0) + " / " + v_431._s(v_431.status.totalDevices || v_431.devices.length))])])]), v_432("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_432("div", {
          staticClass: "gb-metric"
        }, [v_432("div", {
          staticClass: "gb-metric-label"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.TotalDevices")))]), v_432("div", {
          staticClass: "gb-metric-value"
        }, [v_431._v(v_431._s(v_431.status.totalDevices || v_431.devices.length))])])]), v_432("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_432("div", {
          staticClass: "gb-metric"
        }, [v_432("div", {
          staticClass: "gb-metric-label"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.TotalChannels")))]), v_432("div", {
          staticClass: "gb-metric-value"
        }, [v_431._v(v_431._s(v_431.status.allChannels || v_431.channels.length))])])])], 1), v_432("div", {
          staticClass: "gb-probe"
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.HealthSummary")) + ": " + v_431._s(v_431.health.sipAddr || "-") + " (" + v_431._s(v_431.health.sipProtocol || "-") + ") · " + v_431._s(v_431.$t("SystemParams.GB28181Server.ActiveSessions")) + ": " + v_431._s(v_431.health.activeSessions || 0) + " · " + v_431._s(v_431.$t("SystemParams.GB28181Server.Streams")) + ": " + v_431._s((v_431.health.streams || []).length) + " · " + v_431._s(v_431.$t("SystemParams.GB28181Server.CascadeStatus")) + ": " + v_431._s(v_431.cascadeState) + " ")]), v_432("div", {
          staticClass: "gb-split"
        }, [v_432("div", {
          staticClass: "gb-split-pane gb-device-pane"
        }, [v_432("div", {
          staticClass: "gb-pane-header"
        }, [v_432("span", {
          staticClass: "gb-section-title"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.GroupStatus")))])]), v_432("div", {
          staticClass: "gb-device-filter"
        }, [v_432("a-input", {
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_431.deviceSearchPlaceholder
          },
          on: {
            change: v_431.onDeviceKeywordChange
          },
          model: {
            value: v_431.deviceKeyword,
            callback: function (arg_439) {
              v_431.deviceKeyword = arg_439;
            },
            expression: "deviceKeyword"
          }
        }), v_432("a-radio-group", {
          staticClass: "gb-device-status-filter",
          attrs: {
            size: "small",
            "button-style": "solid"
          },
          on: {
            change: v_431.onDeviceStatusFilterChange
          },
          model: {
            value: v_431.deviceStatusFilter,
            callback: function (arg_441) {
              v_431.deviceStatusFilter = arg_441;
            },
            expression: "deviceStatusFilter"
          }
        }, [v_432("a-radio-button", {
          attrs: {
            value: "all"
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.FilterAll")) + " (" + v_431._s(v_431.devices.length) + ") ")]), v_432("a-radio-button", {
          attrs: {
            value: "online"
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.FilterOnline")) + " (" + v_431._s(v_431.onlineDeviceCount) + ") ")]), v_432("a-radio-button", {
          attrs: {
            value: "offline"
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.FilterOffline")) + " (" + v_431._s(v_431.offlineDeviceCount) + ") ")])], 1)], 1), v_432("div", {
          staticClass: "gb-device-list"
        }, [v_432("div", {
          staticClass: "gb-device-item gb-device-item-all",
          class: {
            "gb-device-item-active": !v_431.selectedDeviceId
          },
          on: {
            click: function (arg_443) {
              return v_431.selectDevice("");
            }
          }
        }, [v_432("span", {
          staticClass: "gb-device-item-title"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.AllDevices")))]), v_432("span", {
          staticClass: "gb-device-item-count"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.TotalDevices")) + ": " + v_431._s(v_431.filteredDevices.length))])]), v_431._l(v_431.pagedDevices, function (arg_445) {
          return v_432("div", {
            key: arg_445.deviceId,
            staticClass: "gb-device-item",
            class: {
              "gb-device-item-active": v_431.selectedDeviceId === arg_445.deviceId
            },
            on: {
              click: function (arg_447) {
                return v_431.selectDevice(arg_445.deviceId);
              }
            }
          }, [v_432("div", {
            staticClass: "gb-device-item-head"
          }, [v_432("span", {
            staticClass: "gb-status-dot",
            class: arg_445.online ? "gb-status-dot-online" : "gb-status-dot-offline"
          }), v_432("span", {
            staticClass: "gb-device-item-code",
            attrs: {
              title: arg_445.deviceId
            }
          }, [v_431._v(v_431._s(arg_445.deviceId))]), v_432("span", {
            staticClass: "gb-device-item-channels"
          }, [v_431._v(v_431._s(arg_445.channels || 0) + " " + v_431._s(v_431.$t("SystemParams.GB28181Server.DeviceChannels")))])]), v_432("div", {
            staticClass: "gb-device-item-meta"
          }, [v_432("span", [v_431._v(v_431._s(arg_445.ip || "-") + ":" + v_431._s(arg_445.port || "-"))]), v_432("span", [v_431._v(v_431._s(arg_445.transport || "-") + " · SIP " + v_431._s(arg_445.sipVersion || "-"))])]), v_432("div", {
            staticClass: "gb-device-item-foot"
          }, [v_432("span", {
            attrs: {
              title: v_431.formatTime(arg_445.registeredAt)
            }
          }, [v_431._v(v_431._s(v_431.formatTime(arg_445.registeredAt)))]), v_432("span", {
            staticClass: "gb-action-links",
            on: {
              click: function (arg_449) {
                arg_449.stopPropagation();
              }
            }
          }, [v_432("a", {
            on: {
              click: function (arg_451) {
                return v_431.editInDeviceLibrary(arg_445, !1);
              }
            }
          }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.EditToDeviceLibrary")))]), v_432("a-divider", {
            attrs: {
              type: "vertical"
            }
          }), v_432("a-popconfirm", {
            attrs: {
              title: v_431.$t("SystemParams.GB28181Server.UnregisterConfirm")
            },
            on: {
              confirm: function (arg_453) {
                return v_431.unregister(arg_445);
              }
            }
          }, [v_432("a", {
            staticStyle: {
              color: "#f5222d"
            }
          }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.Unregister")))])])], 1)])]);
        }), v_431.pagedDevices.length ? v_431._e() : v_432("a-empty")], 2), v_432("div", {
          staticClass: "gb-pane-pager"
        }, [v_432("a-pagination", {
          attrs: {
            size: "small",
            current: v_431.devicePage,
            "page-size": v_431.devicePageSize,
            total: v_431.filteredDevices.length,
            "show-size-changer": !0,
            "page-size-options": ["20", "50", "100"],
            "show-total": v_431.showTotal(v_431.$t("SystemParams.GB28181Server.TotalDevices"))
          },
          on: {
            change: v_431.onDevicePageChange,
            showSizeChange: v_431.onDevicePageChange
          }
        })], 1)]), v_432("div", {
          staticClass: "gb-split-pane gb-channel-pane"
        }, [v_432("div", {
          staticClass: "gb-pane-header"
        }, [v_432("span", {
          staticClass: "gb-section-title"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelList")))]), v_432("span", {
          staticClass: "gb-pane-scope",
          attrs: {
            title: v_431.selectedDeviceId
          }
        }, [v_431._v(v_431._s(v_431.selectedDeviceId || v_431.$t("SystemParams.GB28181Server.AllDevices")))])]), v_432("div", {
          staticClass: "gb-channel-filter"
        }, [v_432("div", {
          staticClass: "gb-channel-filter-left"
        }, [v_432("span", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.TotalChannels")) + ": " + v_431._s(v_431.channelTotal))]), v_431.selectedDeviceId ? v_432("a", {
          on: {
            click: function (arg_455) {
              return v_431.selectDevice("");
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.AllDevices")))]) : v_431._e()]), v_432("a-input", {
          staticStyle: {
            width: "240px"
          },
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_431.channelSearchPlaceholder
          },
          on: {
            change: v_431.onChannelKeywordChange
          },
          model: {
            value: v_431.channelKeyword,
            callback: function (arg_457) {
              v_431.channelKeyword = arg_457;
            },
            expression: "channelKeyword"
          }
        })], 1), v_432("a-table", {
          staticClass: "gb-table gb-channel-table",
          attrs: {
            columns: v_431.channelColumns,
            "data-source": v_431.pagedChannels,
            "row-key": "stream",
            size: "small",
            pagination: !1,
            scroll: {
              y: 360
            },
            customRow: v_431.channelRowProps,
            rowClassName: v_431.channelRowClass
          },
          scopedSlots: v_431._u([{
            key: "channelName",
            fn: function (arg_459, arg_460) {
              return [v_432("div", {
                staticClass: "gb-channel-name-cell"
              }, [v_432("span", {
                staticClass: "gb-channel-name-text",
                attrs: {
                  title: arg_459
                }
              }, [v_431._v(v_431._s(arg_459))]), v_431.analysisOf(arg_460) ? v_432("a-tag", {
                staticClass: "gb-channel-analysis-tag",
                attrs: {
                  color: v_431.analysisTagColor(v_431.analysisOf(arg_460)),
                  title: v_431.analysisTooltip(v_431.analysisOf(arg_460))
                }
              }, [v_431._v(v_431._s(v_431.analysisTagLabel(v_431.analysisOf(arg_460))))]) : v_431._e()], 1)];
            }
          }, {
            key: "action",
            fn: function (arg_463, arg_464) {
              return [v_432("span", {
                staticClass: "gb-action-links"
              }, [v_431.isVideoChannel(arg_464) ? [v_432("a", {
                on: {
                  click: function (arg_467) {
                    return arg_467.stopPropagation(), v_431.playChannel(arg_464);
                  }
                }
              }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.Play")))]), v_432("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_432("a", {
                on: {
                  click: function (arg_469) {
                    return arg_469.stopPropagation(), v_431.copyStreamURL(arg_464);
                  }
                }
              }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.CopyStreamURL")))]), v_432("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_432("a", {
                on: {
                  click: function (arg_471) {
                    return arg_471.stopPropagation(), v_431.editInDeviceLibrary(arg_464, !0);
                  }
                }
              }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.EditToDeviceLibrary")))]), v_432("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_432("a", {
                on: {
                  click: function (arg_473) {
                    return arg_473.stopPropagation(), v_431.openChannelAnalysis(arg_464);
                  }
                }
              }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysis")))])] : v_432("span", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.AlarmChannel")))])], 2)];
            }
          }])
        }), v_432("div", {
          staticClass: "gb-table-pager"
        }, [v_432("a-pagination", {
          attrs: {
            size: "small",
            current: v_431.channelPage,
            "page-size": v_431.channelPageSize,
            total: v_431.channelTotal,
            "show-size-changer": !0,
            "page-size-options": ["20", "50", "100"],
            "show-total": v_431.showTotal(v_431.$t("SystemParams.GB28181Server.TotalChannels"))
          },
          on: {
            change: v_431.onChannelPageChange,
            showSizeChange: v_431.onChannelPageChange
          }
        })], 1)], 1)])], 1), v_432("a-modal", {
          attrs: {
            title: v_431.playerTitle,
            footer: null,
            width: 960,
            destroyOnClose: !0
          },
          model: {
            value: v_431.playerVisible,
            callback: function (arg_475) {
              v_431.playerVisible = arg_475;
            },
            expression: "playerVisible"
          }
        }, [v_432("div", {
          staticClass: "gb-player-toolbar"
        }, [v_432("span", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PlayProtocol")))]), v_432("a-select", {
          staticStyle: {
            width: "150px"
          },
          attrs: {
            value: v_431.playerProtocol,
            size: "small"
          },
          on: {
            change: v_431.onProtocolChange
          }
        }, v_431._l(v_431.protocolOptions, function (arg_477) {
          return v_432("a-select-option", {
            key: arg_477.value,
            attrs: {
              disabled: arg_477.disabled
            }
          }, [v_431._v(" " + v_431._s(arg_477.label) + " ")]);
        }), 1), v_431.playerUrl ? v_432("a-button", {
          attrs: {
            size: "small",
            icon: "copy"
          },
          on: {
            click: v_431.copyCurrentUrl
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.CopyPlayUrl")) + " ")]) : v_431._e(), v_432("span", {
          staticClass: "gb-player-url",
          attrs: {
            title: v_431.playerUrl
          }
        }, [v_431._v(v_431._s(v_431.playerUrl))])], 1), v_432("div", {
          staticClass: "gb-player-stage"
        }, [v_431.playerUrl && v_431.isLivePlayerProtocol ? v_432("LivePlayer", {
          key: v_431.playerUrl,
          attrs: {
            "video-url": v_431.playerUrl,
            "video-title": v_431.playerTitle,
            aspect: "fullscreen",
            fluent: "",
            autoplay: "",
            live: "",
            stretch: ""
          },
          on: {
            error: v_431.onPlayerError,
            play: v_431.onPlayerPlay
          }
        }) : v_431.playerUrl && "hls" === v_431.playerProtocol ? v_432("GB28181HLSPlayer", {
          key: v_431.playerUrl,
          attrs: {
            "play-url": v_431.playerUrl,
            "video-title": v_431.playerTitle
          },
          on: {
            error: v_431.onPlayerError,
            play: v_431.onPlayerPlay
          }
        }) : v_431.playerUrl && "webrtc" === v_431.playerProtocol ? v_432("GB28181WebRTCPlayer", {
          key: v_431.playerUrl,
          attrs: {
            "offer-url": v_431.playerUrl,
            "video-title": v_431.playerTitle
          },
          on: {
            error: v_431.onPlayerError,
            play: v_431.onPlayerPlay
          }
        }) : v_431._e(), v_432("VideoDetectionOverlay", {
          attrs: {
            "device-uuid": v_431.playerChannelId,
            "video-url": v_431.playerUrl,
            active: !!v_431.playerUrl
          }
        }), "rtmp" === v_431.playerProtocol ? v_432("div", {
          staticClass: "gb-player-error"
        }, [v_432("div", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.RTMPExternalTip")))]), v_432("div", {
          staticClass: "gb-player-url-inline"
        }, [v_431._v(v_431._s(v_431.playerUrl))])]) : v_431.playerError ? v_432("div", {
          staticClass: "gb-player-error"
        }, [v_432("div", [v_431._v(v_431._s(v_431.playerError))]), v_432("a-button", {
          staticStyle: {
            "margin-top": "12px"
          },
          attrs: {
            size: "small",
            type: "primary"
          },
          on: {
            click: v_431.retryPlay
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.Retry")) + " ")])], 1) : v_431._e()], 1), v_432("div", {
          staticClass: "gb-ptz-panel"
        }, [v_432("div", {
          staticClass: "gb-ptz-toolbar"
        }, [v_432("strong", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZControl")))]), v_432("span", {
          staticClass: "gb-ptz-target",
          attrs: {
            title: v_431.ptzDeviceId
          }
        }, [v_431._v(v_431._s(v_431.ptzDeviceId))]), v_432("span", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZSpeed")))]), v_432("a-slider", {
          staticStyle: {
            width: "110px",
            display: "inline-block",
            "vertical-align": "middle"
          },
          attrs: {
            min: 1,
            max: 255
          },
          model: {
            value: v_431.ptzSpeed,
            callback: function (arg_479) {
              v_431.ptzSpeed = arg_479;
            },
            expression: "ptzSpeed"
          }
        }), v_432("span", [v_431._v(v_431._s(v_431.ptzSpeed))]), v_432("a-switch", {
          attrs: {
            size: "small",
            checked: v_431.ptzPositionSubscribed
          },
          on: {
            change: v_431.onPTZSubscribeChange
          }
        }), v_432("span", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZSubscribe")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          on: {
            click: v_431.queryPTZPosition
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZQuery")))])], 1), v_432("div", {
          staticClass: "gb-ptz-body"
        }, [v_432("div", {
          staticClass: "gb-ptz-pad"
        }, [v_432("div", {
          staticClass: "gb-ptz-row"
        }, [v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_481) {
              return v_431.ptzMove(5);
            },
            mouseup: function (arg_483) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_485) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_487) {
              return arg_487.preventDefault(), v_431.ptzMove(5);
            },
            touchend: function (arg_489) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZLeftUp")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_491) {
              return v_431.ptzMove(3);
            },
            mouseup: function (arg_493) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_495) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_497) {
              return arg_497.preventDefault(), v_431.ptzMove(3);
            },
            touchend: function (arg_499) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZUp")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_501) {
              return v_431.ptzMove(6);
            },
            mouseup: function (arg_503) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_505) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_507) {
              return arg_507.preventDefault(), v_431.ptzMove(6);
            },
            touchend: function (arg_509) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZRightUp")))])], 1), v_432("div", {
          staticClass: "gb-ptz-row"
        }, [v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_511) {
              return v_431.ptzMove(1);
            },
            mouseup: function (arg_513) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_515) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_517) {
              return arg_517.preventDefault(), v_431.ptzMove(1);
            },
            touchend: function (arg_519) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZLeft")))]), v_432("a-button", {
          attrs: {
            size: "small",
            type: "primary"
          },
          on: {
            click: v_431.ptzStop
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZStop")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_521) {
              return v_431.ptzMove(2);
            },
            mouseup: function (arg_523) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_525) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_527) {
              return arg_527.preventDefault(), v_431.ptzMove(2);
            },
            touchend: function (arg_529) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZRight")))])], 1), v_432("div", {
          staticClass: "gb-ptz-row"
        }, [v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_531) {
              return v_431.ptzMove(7);
            },
            mouseup: function (arg_533) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_535) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_537) {
              return arg_537.preventDefault(), v_431.ptzMove(7);
            },
            touchend: function (arg_539) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZLeftDown")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_541) {
              return v_431.ptzMove(4);
            },
            mouseup: function (arg_543) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_545) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_547) {
              return arg_547.preventDefault(), v_431.ptzMove(4);
            },
            touchend: function (arg_549) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZDown")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_551) {
              return v_431.ptzMove(8);
            },
            mouseup: function (arg_553) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_555) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_557) {
              return arg_557.preventDefault(), v_431.ptzMove(8);
            },
            touchend: function (arg_559) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZRightDown")))])], 1)]), v_432("div", {
          staticClass: "gb-ptz-zoom"
        }, [v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_561) {
              return v_431.ptzMove(9);
            },
            mouseup: function (arg_563) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_565) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_567) {
              return arg_567.preventDefault(), v_431.ptzMove(9);
            },
            touchend: function (arg_569) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZZoomIn")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_571) {
              return v_431.ptzMove(10);
            },
            mouseup: function (arg_573) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_575) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_577) {
              return arg_577.preventDefault(), v_431.ptzMove(10);
            },
            touchend: function (arg_579) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZZoomOut")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_581) {
              return v_431.ptzMove(11);
            },
            mouseup: function (arg_583) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_585) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_587) {
              return arg_587.preventDefault(), v_431.ptzMove(11);
            },
            touchend: function (arg_589) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZFocusNear")))]), v_432("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_591) {
              return v_431.ptzMove(12);
            },
            mouseup: function (arg_593) {
              return v_431.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_595) {
              return v_431.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_597) {
              return arg_597.preventDefault(), v_431.ptzMove(12);
            },
            touchend: function (arg_599) {
              return v_431.ptzStop.apply(null, arguments);
            }
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.PTZFocusFar")))])], 1), v_432("div", {
          staticClass: "gb-ptz-precise"
        }, [v_432("div", {
          staticClass: "gb-ptz-readout"
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.PTZCurrent")) + ": "), v_431.ptzCurrent.panAngle || v_431.ptzCurrent.tiltAngle || v_431.ptzCurrent.zoomMultiple ? v_432("span", [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.PTPanAngle")) + " " + v_431._s(v_431.ptzCurrent.panAngle || "--") + "° / " + v_431._s(v_431.$t("SystemParams.GB28181Server.PTTiltAngle")) + " " + v_431._s(v_431.ptzCurrent.tiltAngle || "--") + "° / " + v_431._s(v_431.$t("SystemParams.GB28181Server.PTZZoomMultiple")) + " " + v_431._s(v_431.ptzCurrent.zoomMultiple || "--") + " ")]) : v_432("span", [v_431._v("--")])]), v_432("div", {
          staticClass: "gb-ptz-inputs"
        }, [v_432("a-input-number", {
          staticStyle: {
            width: "115px"
          },
          attrs: {
            size: "small",
            placeholder: v_431.$t("SystemParams.GB28181Server.PTPanAngle")
          },
          model: {
            value: v_431.ptzPrecise.pan,
            callback: function (arg_601) {
              v_431.$set(v_431.ptzPrecise, "pan", arg_601);
            },
            expression: "ptzPrecise.pan"
          }
        }), v_432("a-input-number", {
          staticStyle: {
            width: "115px"
          },
          attrs: {
            size: "small",
            placeholder: v_431.$t("SystemParams.GB28181Server.PTTiltAngle")
          },
          model: {
            value: v_431.ptzPrecise.tilt,
            callback: function (arg_603) {
              v_431.$set(v_431.ptzPrecise, "tilt", arg_603);
            },
            expression: "ptzPrecise.tilt"
          }
        }), v_432("a-input-number", {
          staticStyle: {
            width: "115px"
          },
          attrs: {
            size: "small",
            placeholder: v_431.$t("SystemParams.GB28181Server.PTZZoomMultiple")
          },
          model: {
            value: v_431.ptzPrecise.zoom,
            callback: function (arg_605) {
              v_431.$set(v_431.ptzPrecise, "zoom", arg_605);
            },
            expression: "ptzPrecise.zoom"
          }
        }), v_432("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            loading: v_431.ptzSubmitting
          },
          on: {
            click: v_431.submitPTZPrecise
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.PTZPreciseGo")) + " ")])], 1)])])]), v_431.playerVisible && v_431.ptzDeviceId ? v_432("GB28181TalkPanel", {
          attrs: {
            "device-id": v_431.ptzDeviceId
          },
          on: {
            change: v_431.onTalkChange
          }
        }) : v_431._e()], 1), v_432("a-modal", {
          attrs: {
            title: v_431.$t("SystemParams.GB28181Server.EventCenter"),
            width: 1000,
            footer: null,
            destroyOnClose: !0
          },
          model: {
            value: v_431.eventVisible,
            callback: function (arg_607) {
              v_431.eventVisible = arg_607;
            },
            expression: "eventVisible"
          }
        }, [v_432("div", {
          staticClass: "gb-event-toolbar"
        }, [v_432("a-select", {
          staticStyle: {
            width: "260px"
          },
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_431.$t("SystemParams.GB28181Server.AllDevices")
          },
          model: {
            value: v_431.eventDeviceId,
            callback: function (arg_609) {
              v_431.eventDeviceId = arg_609;
            },
            expression: "eventDeviceId"
          }
        }, v_431._l(v_431.devices, function (arg_611) {
          return v_432("a-select-option", {
            key: arg_611.deviceId,
            attrs: {
              value: arg_611.deviceId
            }
          }, [v_431._v(v_431._s(arg_611.deviceId))]);
        }), 1), v_432("a-select", {
          staticStyle: {
            width: "160px"
          },
          attrs: {
            size: "small"
          },
          model: {
            value: v_431.eventType,
            callback: function (arg_613) {
              v_431.eventType = arg_613;
            },
            expression: "eventType"
          }
        }, [v_432("a-select-option", {
          attrs: {
            value: "MobilePosition"
          }
        }, [v_431._v("MobilePosition")]), v_432("a-select-option", {
          attrs: {
            value: "Alarm"
          }
        }, [v_431._v("Alarm")]), v_432("a-select-option", {
          attrs: {
            value: "Catalog"
          }
        }, [v_431._v("Catalog")])], 1), v_432("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            disabled: !v_431.eventDeviceId || v_431.subscribeLoading
          },
          on: {
            click: v_431.subscribeEvent
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.SubscribeEvent")) + " ")]), v_432("a-button", {
          attrs: {
            size: "small",
            icon: "reload"
          },
          on: {
            click: v_431.loadEventData
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.Refresh")))])], 1), v_431.latestPosition ? v_432("div", {
          staticClass: "gb-latest-position"
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.LatestPosition")) + ": " + v_431._s(v_431.latestPosition.DeviceID) + " / " + v_431._s(v_431.latestPosition.ChannelID) + " — " + v_431._s(v_431.latestPosition.Longitude) + ", " + v_431._s(v_431.latestPosition.Latitude) + " (" + v_431._s(v_431.formatTime(v_431.latestPosition.HappenTime)) + ") ")]) : v_431._e(), v_432("a-tabs", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_431.eventTab,
            callback: function (arg_615) {
              v_431.eventTab = arg_615;
            },
            expression: "eventTab"
          }
        }, [v_432("a-tab-pane", {
          key: "alarm",
          attrs: {
            tab: v_431.$t("SystemParams.GB28181Server.AlarmChannel")
          }
        }, [v_432("a-table", {
          attrs: {
            "row-key": "ID",
            size: "small",
            columns: v_431.alarmEventColumns,
            "data-source": v_431.alarmEvents,
            pagination: {
              pageSize: 10
            },
            loading: v_431.eventLoading
          },
          scopedSlots: v_431._u([{
            key: "happenTime",
            fn: function (arg_617) {
              return [v_431._v(v_431._s(v_431.formatTime(arg_617)))];
            }
          }])
        })], 1), v_432("a-tab-pane", {
          key: "position",
          attrs: {
            tab: v_431.$t("SystemParams.GB28181Server.PositionReport")
          }
        }, [v_432("a-table", {
          attrs: {
            "row-key": "ID",
            size: "small",
            columns: v_431.positionColumns,
            "data-source": v_431.positionEvents,
            pagination: {
              pageSize: 10
            },
            loading: v_431.eventLoading
          },
          scopedSlots: v_431._u([{
            key: "happenTime",
            fn: function (arg_619) {
              return [v_431._v(v_431._s(v_431.formatTime(arg_619)))];
            }
          }])
        })], 1)], 1)], 1), v_432("a-modal", {
          attrs: {
            title: v_431.channelAnalysisTitle,
            width: 560,
            "mask-closable": !1,
            destroyOnClose: !0
          },
          on: {
            cancel: v_431.closeChannelAnalysis
          },
          model: {
            value: v_431.channelAnalysisVisible,
            callback: function (arg_621) {
              v_431.channelAnalysisVisible = arg_621;
            },
            expression: "channelAnalysisVisible"
          }
        }, [v_432("a-alert", {
          staticStyle: {
            "margin-bottom": "12px"
          },
          attrs: {
            type: "info",
            "show-icon": "",
            message: v_431.$t("SystemParams.GB28181Server.ChannelAnalysisHint")
          }
        }), v_432("a-spin", {
          attrs: {
            spinning: v_431.channelAnalysisLoading
          }
        }, [v_432("div", {
          staticClass: "gb-analysis-row"
        }, [v_432("div", {
          staticClass: "gb-analysis-label"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisModels")))]), v_431.channelAnalysisModels.length ? v_432("a-checkbox-group", {
          staticClass: "gb-analysis-models",
          model: {
            value: v_431.channelAnalysisSelected,
            callback: function (arg_623) {
              v_431.channelAnalysisSelected = arg_623;
            },
            expression: "channelAnalysisSelected"
          }
        }, v_431._l(v_431.channelAnalysisModels, function (arg_625) {
          return v_432("a-checkbox", {
            key: arg_625.name,
            attrs: {
              value: arg_625.name,
              disabled: !arg_625.enabled
            }
          }, [v_431._v(" " + v_431._s(arg_625.name) + " "), arg_625.enabled ? v_431._e() : v_432("span", {
            staticClass: "gb-analysis-model-disabled"
          }, [v_431._v("(" + v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisModelDisabled")) + ")")])]);
        }), 1) : v_432("div", {
          staticClass: "gb-analysis-empty"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisNoModels")))])], 1), v_432("div", {
          staticClass: "gb-analysis-row"
        }, [v_432("div", {
          staticClass: "gb-analysis-label"
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisEnabled")))]), v_432("a-switch", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_431.channelAnalysisEnabled,
            callback: function (arg_627) {
              v_431.channelAnalysisEnabled = arg_627;
            },
            expression: "channelAnalysisEnabled"
          }
        })], 1), v_431.channelAnalysisState ? v_432("div", {
          staticClass: "gb-analysis-state"
        }, [v_432("span", [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisCurrent")) + "：")]), v_432("a-tag", {
          staticStyle: {
            "margin-right": "4px"
          },
          attrs: {
            color: v_431.analysisTagColor(v_431.channelAnalysisState)
          }
        }, [v_431._v(v_431._s(v_431.analysisTagLabel(v_431.channelAnalysisState)))]), v_432("span", [v_431._v(v_431._s(v_431.analysisModelsText(v_431.channelAnalysisState)))])], 1) : v_431._e()]), v_432("template", {
          slot: "footer"
        }, [v_431.channelAnalysisConfigured ? v_432("a-popconfirm", {
          attrs: {
            title: v_431.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteConfirm")
          },
          on: {
            confirm: v_431.deleteChannelAnalysis
          }
        }, [v_432("a-button", {
          staticStyle: {
            float: "left"
          },
          attrs: {
            type: "danger",
            loading: v_431.channelAnalysisSaving
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisClear")) + " ")])], 1) : v_431._e(), v_432("a-button", {
          on: {
            click: v_431.closeChannelAnalysis
          }
        }, [v_431._v(v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisCancel")))]), v_432("a-button", {
          attrs: {
            type: "primary",
            loading: v_431.channelAnalysisSaving
          },
          on: {
            click: v_431.saveChannelAnalysis
          }
        }, [v_431._v(" " + v_431._s(v_431.$t("SystemParams.GB28181Server.ChannelAnalysisConfirm")) + " ")])], 1)], 2)], 1);
      }, [], !1, null, "8bbae7b6", null));
    arg_2.default = v_18.exports;
  },
  "00f5": function (arg_629, arg_630, arg_631) {
    'use strict';

    arg_631("2acd");
  },
  "29c8": function (arg_635, arg_636, arg_637) {
    'use strict';

    arg_637("d76a");
  },
  "2acd": function (arg_641, arg_642, arg_643) {},
  5165: function (arg_647, arg_648, arg_649) {
    'use strict';

    arg_649("bac1");
  },
  "6f9d": function (arg_653, arg_654, arg_655) {
    'use strict';

    arg_655("33d1"), arg_655("4de4"), arg_655("a15b"), arg_655("14d9"), arg_655("fb6a"), arg_655("4e82"), arg_655("a9e3"), arg_655("f00c"), arg_655("d3b7"), arg_655("ac1f"), arg_655("ea98"), arg_655("466d"), arg_655("5319"), arg_655("0643"), arg_655("2382");
    var v_656 = arg_655("3266"),
      v_657 = {
        name: "VideoDetectionOverlay",
        props: {
          deviceUuid: {
            type: String,
            default: ""
          },
          videoUrl: {
            type: String,
            default: ""
          },
          active: {
            type: Boolean,
            default: !0
          }
        },
        data: function () {
          return {
            analysisWidth: 0,
            analysisHeight: 0,
            detections: [],
            clearTimer: null,
            pendingMessages: [],
            applyTimer: null
          };
        },
        computed: {
          targetDeviceUuid: function () {
            return this.deviceUuid || function (arg_667) {
              if ("string" != typeof arg_667) return "";
              var v_668 = arg_667.match(/\/webrtcstream\/([^/?#]+)/i);
              if (v_668) try {
                return decodeURIComponent(v_668[1]);
              } catch (v_677) {
                return v_668[1];
              }
              var v_669 = arg_667.match(/\/hdl\/([^?#]+?)(?:\.flv)?(?:[?#]|$)/i);
              if (!v_669) return "";
              var v_670 = v_669[1].split("/").filter(Boolean),
                v_671 = v_670.length ? v_670[v_670.length - 1] : "";
              try {
                return decodeURIComponent(v_671.replace(/\.flv$/i, ""));
              } catch (v_679) {
                return v_671.replace(/\.flv$/i, "");
              }
            }(this.videoUrl);
          },
          visible: function () {
            return this.active && this.analysisWidth > 0 && this.analysisHeight > 0 && this.detections.length > 0;
          }
        },
        watch: {
          targetDeviceUuid: function () {
            this.clearDetections();
          },
          active: function (arg_681) {
            arg_681 || this.clearDetections();
          }
        },
        mounted: function () {
          this.$EventBus.$on("VideoDetections", this.onVideoDetections);
        },
        beforeDestroy: function () {
          this.$EventBus.$off("VideoDetections", this.onVideoDetections), this.clearDetections();
        },
        methods: {
          onVideoDetections: function (arg_683) {
            if (this.active && arg_683 && this.targetDeviceUuid && String(arg_683.DeviceUuid) === String(this.targetDeviceUuid)) {
              var v_684 = this.estimatePlaybackLatencyMs(),
                v_685 = Date.parse(arg_683.at),
                v_686 = Number.isFinite(v_685) ? Date.now() - v_685 : 0;
              (!Number.isFinite(v_686) || v_686 < 0 || v_686 > 15000) && (v_686 = 0);
              var v_687 = Math.max(0, Math.min(15000, v_684 - v_686));
              if (v_687 < 80) this.applyDetectionMessage(arg_683);else {
                var v_688 = Date.now() + v_687;
                this.pendingMessages.push({
                  applyAt: v_688,
                  message: arg_683
                }), this.pendingMessages.sort(function (arg_695, arg_696) {
                  return arg_695.applyAt - arg_696.applyAt;
                }), this.pendingMessages.length > 20 && (this.pendingMessages = this.pendingMessages.slice(-20)), this.schedulePendingApply();
              }
            }
          },
          findPlayerVideo: function () {
            for (var v_699 = this.$el && this.$el.parentElement, v_700 = 0; v_699 && v_700 < 4; v_700++) {
              for (var v_701 = v_699.querySelectorAll ? v_699.querySelectorAll("video") : [], v_702 = 0; v_702 < v_701.length; v_702++) {
                var v_703 = v_701[v_702];
                if (v_703 && v_703.readyState >= 2 && v_703.clientWidth > 0 && v_703.clientHeight > 0) return v_703;
              }
              v_699 = v_699.parentElement;
            }
            return null;
          },
          estimatePlaybackLatencyMs: function () {
            var v_709 = this.findPlayerVideo();
            if (!v_709) return 0;
            var v_710 = 250;
            try {
              var v_711 = v_709.buffered;
              if (v_711 && v_711.length > 0) {
                var v_712 = v_711.end(v_711.length - 1) - v_709.currentTime;
                Number.isFinite(v_712) && v_712 > 0 && v_712 < 30 && (v_710 += 1000 * v_712);
              }
            } catch (v_717) {
              return v_710;
            }
            return v_710;
          },
          schedulePendingApply: function () {
            if (this.applyTimer && (clearTimeout(this.applyTimer), this.applyTimer = null), this.pendingMessages.length) {
              var v_719 = Math.max(0, this.pendingMessages[0].applyAt - Date.now());
              this.applyTimer = setTimeout(this.flushPendingMessages, v_719);
            }
          },
          flushPendingMessages: function () {
            this.applyTimer = null;
            for (var v_721 = Date.now(), v_722 = null; this.pendingMessages.length && this.pendingMessages[0].applyAt <= v_721;) v_722 = this.pendingMessages.shift().message;
            v_722 && this.applyDetectionMessage(v_722), this.pendingMessages.length && this.schedulePendingApply();
          },
          applyDetectionMessage: function (arg_725) {
            var v_726 = Number(arg_725.width),
              v_727 = Number(arg_725.height);
            this.analysisWidth = Number.isFinite(v_726) && v_726 > 0 ? v_726 : 0, this.analysisHeight = Number.isFinite(v_727) && v_727 > 0 ? v_727 : 0, this.detections = Array.isArray(arg_725.detections) ? arg_725.detections : [], this.clearTimer && clearTimeout(this.clearTimer), this.clearTimer = setTimeout(this.clearDetections, 5000);
          },
          clearDetections: function () {
            this.clearTimer && (clearTimeout(this.clearTimer), this.clearTimer = null), this.applyTimer && (clearTimeout(this.applyTimer), this.applyTimer = null), this.pendingMessages = [], this.analysisWidth = 0, this.analysisHeight = 0, this.detections = [];
          },
          detectionKey: function (arg_731, arg_732) {
            return [arg_731.modelName, arg_731.classId, arg_731.x1, arg_731.y1, arg_732].join("-");
          },
          detectionLabel: function (arg_735) {
            var v_736 = arg_735.className || arg_735.modelName || "object";
            return Object(v_656.b)(v_736, this.$i18n && this.$i18n.locale) + " " + Math.round(100 * (Number(arg_735.confidence) || 0)) + "%";
          }
        }
      },
      v_658 = (arg_655("5165"), arg_655("2877")),
      v_659 = Object(v_658.a)(v_657, function () {
        var v_739 = this,
          v_740 = v_739._self._c;
        return v_739.visible ? v_740("svg", {
          staticClass: "video-detection-overlay",
          attrs: {
            viewBox: "0 0 " + v_739.analysisWidth + " " + v_739.analysisHeight,
            preserveAspectRatio: "none",
            "aria-hidden": "true"
          }
        }, v_739._l(v_739.detections, function (arg_743, arg_744) {
          return v_740("g", {
            key: v_739.detectionKey(arg_743, arg_744)
          }, [v_740("rect", {
            staticClass: "video-detection-box",
            attrs: {
              x: arg_743.x1,
              y: arg_743.y1,
              width: Math.max(0, arg_743.x2 - arg_743.x1),
              height: Math.max(0, arg_743.y2 - arg_743.y1)
            }
          }), v_740("text", {
            staticClass: "video-detection-label",
            attrs: {
              x: arg_743.x1,
              y: Math.max(14, arg_743.y1 - 4)
            }
          }, [v_739._v(v_739._s(v_739.detectionLabel(arg_743)))])]);
        }), 0) : v_739._e();
      }, [], !1, null, "444c04d6", null);
    arg_654.a = v_659.exports;
  },
  b384: function (arg_747, arg_748, arg_749) {
    'use strict';

    arg_749("f2f5");
  },
  bac1: function (arg_753, arg_754, arg_755) {},
  d76a: function (arg_759, arg_760, arg_761) {},
  e00a: function (arg_765, arg_766, arg_767) {},
  e86c: function (arg_771, arg_772, arg_773) {
    'use strict';

    arg_773("d9e2"), arg_773("14d9"), arg_773("a434"), arg_773("c19f"), arg_773("ace4"), arg_773("2c66"), arg_773("249d"), arg_773("40e9"), arg_773("d3b7"), arg_773("5cc6"), arg_773("907a"), arg_773("9a8c"), arg_773("a975"), arg_773("735e"), arg_773("c1ac"), arg_773("d139"), arg_773("3a7b"), arg_773("986a"), arg_773("1d02"), arg_773("d5d6"), arg_773("82f8"), arg_773("e91f"), arg_773("60bd"), arg_773("5f96"), arg_773("3280"), arg_773("3fcc"), arg_773("ca91"), arg_773("25a1"), arg_773("cd26"), arg_773("3c5d"), arg_773("2954"), arg_773("649e"), arg_773("219c"), arg_773("170b"), arg_773("b39a"), arg_773("6ce5"), arg_773("2834"), arg_773("72f7"), arg_773("4ea1"), arg_773("0643"), arg_773("4e3e"), arg_773("313d"), arg_773("159b"), arg_773("0eb6"), arg_773("b7ef"), arg_773("8bd4");
    var v_774 = arg_773("1d40"),
      v_775 = 160;
    function v_776(arg_791) {
      var v_792,
        v_793 = 0 | arg_791;
      v_793 >= 0 ? v_792 = 213 : (v_792 = 85, v_793 = -v_793 - 1), v_793 > 32767 && (v_793 = 32767), v_793 >>= 3;
      for (var v_794 = [31, 63, 127, 255, 511, 1023, 2047, 4095], v_795 = 0; v_795 < 8 && v_793 > v_794[v_795];) v_795++;
      if (v_795 >= 8) return 127 ^ v_792;
      var v_796 = v_795 << 4;
      return (v_796 |= v_795 < 2 ? v_793 >> 1 & 15 : v_793 >> v_795 & 15) ^ v_792;
    }
    function v_777(arg_803) {
      for (var v_804 = "", v_805 = 0; v_805 < arg_803.length; v_805 += 32768) v_804 += String.fromCharCode.apply(null, arg_803.subarray(v_805, v_805 + 32768));
      return btoa(v_804);
    }
    var v_778 = {
        name: "GB28181TalkPanel",
        props: {
          deviceId: {
            type: String,
            default: ""
          },
          compact: {
            type: Boolean,
            default: !1
          }
        },
        data: function () {
          return {
            talkMode: "talk",
            active: !1,
            starting: !1,
            error: "",
            audioContext: null,
            processor: null,
            stream: null,
            source: null,
            resamplePos: 0,
            frame: [],
            queue: [],
            sending: !1,
            failCount: 0
          };
        },
        destroyed: function () {
          this.releaseAudio(), this.active && (this.active = !1, Object(v_774.W)({
            deviceId: this.deviceId
          }).catch(function () {}));
        },
        methods: {
          payloadOf: function (arg_809) {
            return arg_809 && void 0 !== arg_809.data ? arg_809.data : arg_809;
          },
          releaseAudio: function () {
            if (this.processor) {
              try {
                this.processor.disconnect();
              } catch (v_813) {}
              this.processor.onaudioprocess = null, this.processor = null;
            }
            if (this.source) {
              try {
                this.source.disconnect();
              } catch (v_815) {}
              this.source = null;
            }
            if (this.stream && (this.stream.getTracks().forEach(function (arg_817) {
              try {
                arg_817.stop();
              } catch (v_819) {}
            }), this.stream = null), this.audioContext) {
              var v_811 = this.audioContext;
              this.audioContext = null, v_811.close && v_811.close().catch(function () {});
            }
            this.frame = [], this.queue = [], this.sending = !1, this.resamplePos = 0, this.failCount = 0;
          },
          startTalk: function () {
            var v_821 = this;
            !this.deviceId || this.starting || this.active || (this.error = "", navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? (this.starting = !0, navigator.mediaDevices.getUserMedia({
              audio: {
                channelCount: 1,
                echoCancellation: !0,
                noiseSuppression: !0,
                autoGainControl: !0
              }
            }).then(function (arg_823) {
              return v_821.stream = arg_823, Object(v_774.V)({
                deviceId: v_821.deviceId,
                mode: v_821.talkMode
              }).then(function (arg_825) {
                var v_826 = v_821.payloadOf(arg_825);
                if (v_826 && 0 !== v_826.code) throw new Error(v_826.msg || v_826.result || "start talk failed");
                return arg_823;
              });
            }).then(function (arg_829) {
              var v_830 = window.AudioContext || window.webkitAudioContext;
              if (!v_830) throw new Error("AudioContext unsupported");
              var v_831 = new v_830();
              v_821.audioContext = v_831, v_821.source = v_831.createMediaStreamSource(arg_829), v_821.processor = v_831.createScriptProcessor(1024, 1, 1), v_821.processor.onaudioprocess = v_821.onAudioProcess, v_821.source.connect(v_821.processor), v_821.processor.connect(v_831.destination), "suspended" === v_831.state && v_831.resume && v_831.resume().catch(function () {}), v_821.active = !0, v_821.starting = !1, v_821.$emit("change", !0);
            }).catch(function (arg_835) {
              v_821.releaseAudio(), v_821.starting = !1, v_821.active = !1, v_821.error = arg_835 && arg_835.message || v_821.$t("SystemParams.GB28181Server.TalkStartFailed");
            })) : this.error = this.$t("SystemParams.GB28181Server.TalkMicDenied"));
          },
          onAudioProcess: function (arg_837) {
            if (this.active) {
              var v_838 = arg_837.inputBuffer.getChannelData(0);
              if (v_838 && v_838.length && this.audioContext) {
                for (var v_839 = (this.audioContext.sampleRate || 44100) / 8000, v_840 = this.resamplePos; v_840 < v_838.length;) {
                  var v_841 = Math.floor(v_840),
                    v_842 = v_840 - v_841,
                    v_843 = v_838[v_841] || 0,
                    v_844 = void 0 !== v_838[v_841 + 1] ? v_838[v_841 + 1] : v_843;
                  if (this.frame.push(Math.max(-1, Math.min(1, v_843 + (v_844 - v_843) * v_842))), this.frame.length >= v_775) {
                    var v_845 = this.frame.splice(0, v_775);
                    this.queue.length >= 5 && this.queue.shift(), this.queue.push(v_845), this.flushQueue();
                  }
                  v_840 += v_839;
                }
                this.resamplePos = v_840 - v_838.length;
              }
            }
          },
          flushQueue: function () {
            var v_855 = this;
            if (!this.sending && this.active && this.queue.length) {
              for (var v_856 = this.queue.shift(), v_857 = new Uint8Array(v_775), v_858 = 0; v_858 < v_775; v_858++) v_857[v_858] = v_776(Math.round(32767 * v_856[v_858]));
              this.sending = !0, Object(v_774.J)({
                deviceId: this.deviceId,
                data: v_777(v_857)
              }).then(function (arg_863) {
                var v_864 = v_855.payloadOf(arg_863);
                v_864 && 0 === v_864.code ? v_855.failCount = 0 : v_855.handlePushFail();
              }).catch(function () {
                v_855.handlePushFail();
              }).finally(function () {
                v_855.sending = !1, v_855.active && v_855.queue.length && v_855.flushQueue();
              });
            }
          },
          handlePushFail: function () {
            this.failCount++, this.failCount >= 10 && (this.stopTalk(!0), this.error = this.$t("SystemParams.GB28181Server.TalkInterrupted"), this.$emit("change", !1));
          },
          stopTalk: function (arg_867) {
            if (this.active || this.starting) {
              this.active = !1, this.releaseAudio();
              var v_868 = this.deviceId;
              v_868 && !0 !== arg_867 && (Object(v_774.W)({
                deviceId: v_868
              }).catch(function () {}), this.$emit("change", !1));
            }
          }
        }
      },
      v_779 = (arg_773("29c8"), arg_773("2877")),
      v_780 = Object(v_779.a)(v_778, function () {
        var v_871 = this,
          v_872 = v_871._self._c;
        return v_872("div", {
          staticClass: "gb-talk-panel",
          class: {
            "gb-talk-panel-compact": v_871.compact
          }
        }, [v_872("div", {
          staticClass: "gb-talk-toolbar"
        }, [v_872("strong", [v_871._v(v_871._s(v_871.$t("SystemParams.GB28181Server.TalkControl")))]), v_872("span", {
          staticClass: "gb-talk-target",
          attrs: {
            title: v_871.deviceId
          }
        }, [v_871._v(v_871._s(v_871.deviceId))]), v_872("a-select", {
          staticStyle: {
            width: "120px"
          },
          attrs: {
            size: "small",
            disabled: v_871.active || v_871.starting
          },
          model: {
            value: v_871.talkMode,
            callback: function (arg_875) {
              v_871.talkMode = arg_875;
            },
            expression: "talkMode"
          }
        }, [v_872("a-select-option", {
          attrs: {
            value: "talk"
          }
        }, [v_871._v(v_871._s(v_871.$t("SystemParams.GB28181Server.TalkModeTalk")))]), v_872("a-select-option", {
          attrs: {
            value: "broadcast"
          }
        }, [v_871._v(v_871._s(v_871.$t("SystemParams.GB28181Server.TalkModeBroadcast")))])], 1), v_871.active ? v_872("a-button", {
          attrs: {
            size: "small",
            type: "danger"
          },
          on: {
            click: function (arg_877) {
              return v_871.stopTalk(!1);
            }
          }
        }, [v_871._v(" " + v_871._s(v_871.$t("SystemParams.GB28181Server.TalkStop")) + " ")]) : v_872("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            loading: v_871.starting
          },
          on: {
            click: v_871.startTalk
          }
        }, [v_871._v(" " + v_871._s(v_871.$t("SystemParams.GB28181Server.TalkStart")) + " ")]), v_872("span", {
          staticClass: "gb-talk-state",
          class: {
            "gb-talk-state-active": v_871.active
          }
        }, [v_871._v(" " + v_871._s(v_871.active ? v_871.$t("SystemParams.GB28181Server.TalkActive") : v_871.$t("SystemParams.GB28181Server.TalkIdle")) + " ")])], 1), v_871.error ? v_872("div", {
          staticClass: "gb-talk-error"
        }, [v_871._v(v_871._s(v_871.error))]) : v_871._e(), v_872("div", {
          staticClass: "gb-talk-tip"
        }, [v_871._v(v_871._s(v_871.$t("SystemParams.GB28181Server.TalkTip")))])]);
      }, [], !1, null, "1f1aa988", null);
    arg_772.a = v_780.exports;
  },
  f2f5: function (arg_879, arg_880, arg_881) {},
  fe87: function (arg_885, arg_886, arg_887) {
    'use strict';

    arg_887("e00a");
  }
}]);