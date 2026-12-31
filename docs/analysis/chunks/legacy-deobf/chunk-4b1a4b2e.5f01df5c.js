(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-4b1a4b2e"], {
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
            var v_35 = this;
            if (this.stop(!0), this.offerUrl) {
              if ("undefined" != typeof RTCPeerConnection) {
                this.activeUrl = this.offerUrl, this.message = "";
                var v_36 = new RTCPeerConnection({
                  iceServers: []
                });
                this.pc = v_36;
                var v_37 = this.$refs.video;
                v_36.ontrack = function (arg_41) {
                  if (v_37) {
                    var v_42 = arg_41.streams && arg_41.streams[0];
                    v_42 ? v_37.srcObject = v_42 : arg_41.track && (v_37.srcObject = new MediaStream([arg_41.track]));
                    var v_43 = v_37.play();
                    v_43 && v_43.catch && v_43.catch(function () {}), v_35.$emit("play");
                  }
                }, v_36.oniceconnectionstatechange = function () {
                  "failed" === v_36.iceConnectionState && v_35.$emit("error", new Error("WebRTC ICE failed"));
                }, fetch(this.offerUrl, {
                  method: "GET"
                }).then(function (arg_47) {
                  if (!arg_47.ok) throw new Error("WebRTC offer HTTP " + arg_47.status);
                  return arg_47.json();
                }).then(function (arg_49) {
                  return v_36.setRemoteDescription({
                    type: arg_49.type || "offer",
                    sdp: arg_49.sdp
                  });
                }).then(function () {
                  return v_36.createAnswer();
                }).then(function (arg_51) {
                  return v_36.setLocalDescription(arg_51);
                }).then(function () {
                  return fetch(v_35.offerUrl, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json"
                    },
                    body: JSON.stringify(v_36.localDescription)
                  });
                }).then(function (arg_53) {
                  if (!arg_53.ok) throw new Error("WebRTC answer HTTP " + arg_53.status);
                }).catch(function (arg_55) {
                  v_35.message = arg_55 && arg_55.message ? arg_55.message : String(arg_55), v_35.$emit("error", arg_55);
                });
              } else this.$emit("error", new Error("WebRTC not supported"));
            }
          },
          stop: function (arg_57) {
            if (this.pc) {
              try {
                this.pc.close();
              } catch (v_59) {}
              this.pc = null;
            }
            this.$refs.video && (this.$refs.video.srcObject = null), arg_57 && this.activeUrl && fetch(this.activeUrl, {
              method: "DELETE"
            }).catch(function () {}), this.activeUrl = "";
          }
        }
      }),
      v_9 = (arg_3("fe87"), arg_3("2877")),
      v_10 = Object(v_9.a)(v_8, function () {
        var v_61 = this,
          v_62 = v_61._self._c;
        return v_62("div", {
          staticClass: "gb-webrtc-player"
        }, [v_62("video", {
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
        }), v_61.message ? v_62("div", {
          staticClass: "gb-webrtc-msg"
        }, [v_61._v(v_61._s(v_61.message))]) : v_61._e()]);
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
            var v_65 = this;
            if (this.stop(), this.playUrl) {
              var v_66 = this.$refs.video;
              if (v_66) {
                if (this.message = "", v_12.a.isSupported()) {
                  var v_67 = new v_12.a({
                    enableWorker: !1,
                    lowLatencyMode: !1,
                    maxBufferLength: 10,
                    liveSyncDurationCount: 3
                  });
                  this.hls = v_67;
                  var v_68 = !1;
                  v_67.on(v_12.a.Events.ERROR, function (arg_73, arg_74) {
                    if (arg_74 && arg_74.fatal) {
                      if (arg_74.type === v_12.a.ErrorTypes.NETWORK_ERROR && !v_68) return v_68 = !0, void v_67.startLoad();
                      if (arg_74.type === v_12.a.ErrorTypes.MEDIA_ERROR && !v_68) return v_68 = !0, void v_67.recoverMediaError();
                      v_65.message = arg_74.details || "HLS error", v_65.$emit("error", arg_74);
                    }
                  }), v_67.on(v_12.a.Events.MANIFEST_PARSED, function () {
                    v_66.play().catch(function () {});
                  }), v_67.loadSource(this.playUrl), v_67.attachMedia(v_66), v_66.play().catch(function () {});
                } else v_66.canPlayType("application/vnd.apple.mpegurl") ? (v_66.src = this.playUrl, v_66.play().catch(function () {})) : (this.message = "HLS not supported", this.$emit("error", new Error(this.message)));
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
              } catch (v_79) {}
              this.hls = null;
            }
            var v_77 = this.$refs.video;
            v_77 && (v_77.removeAttribute("src"), v_77.load());
          }
        }
      },
      v_14 = (arg_3("b384"), Object(v_9.a)(v_13, function () {
        var v_81 = this,
          v_82 = v_81._self._c;
        return v_82("div", {
          staticClass: "gb-hls-player"
        }, [v_82("video", {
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
            playing: v_81.onPlaying
          }
        }), v_81.videoTitle ? v_82("div", {
          staticClass: "gb-hls-title"
        }, [v_81._v(v_81._s(v_81.videoTitle))]) : v_81._e(), v_81.message ? v_82("div", {
          staticClass: "gb-hls-msg"
        }, [v_81._v(v_81._s(v_81.message))]) : v_81._e()]);
      }, [], !1, null, "7d8ebf71", null).exports),
      v_15 = arg_3("e86c"),
      v_16 = {
        name: "GB28181DeviceManager",
        components: {
          LivePlayer: v_7.a,
          GB28181WebRTCPlayer: v_10,
          GB28181HLSPlayer: v_14,
          GB28181TalkPanel: v_15.a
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
              customRender: function (arg_85, arg_86) {
                return arg_86.longitude && arg_86.latitude ? "".concat(arg_86.longitude, ", ").concat(arg_86.latitude) : "";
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
              customRender: function (arg_89, arg_90) {
                return arg_90.longitude && arg_90.latitude ? "".concat(arg_90.longitude, ", ").concat(arg_90.latitude) : "";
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
          playerVisible: function (arg_93) {
            arg_93 || (this.playerUrl = "", this.playerTitle = "", this.playerError = "");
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
            return this.devices.filter(function (arg_95) {
              return !!arg_95.online;
            }).length;
          },
          offlineDeviceCount: function () {
            return this.devices.length - this.onlineDeviceCount;
          },
          filteredDevices: function () {
            var v_97 = this.deviceKeyword.trim().toLowerCase(),
              v_98 = this.deviceStatusFilter;
            return this.devices.filter(function (arg_101) {
              return !("online" === v_98 && !arg_101.online) && ("offline" !== v_98 || !arg_101.online) && (!v_97 || String(arg_101.deviceId || "").toLowerCase().indexOf(v_97) >= 0 || String(arg_101.ip || "").toLowerCase().indexOf(v_97) >= 0 || String(arg_101.contactIp || "").toLowerCase().indexOf(v_97) >= 0);
            });
          },
          pagedDevices: function () {
            return this.filteredDevices.slice((this.devicePage - 1) * this.devicePageSize, this.devicePage * this.devicePageSize);
          },
          filteredChannels: function () {
            if (this.status.channelPaged) return this.channels;
            var v_103 = this.selectedDeviceId,
              v_104 = this.channelKeyword.trim().toLowerCase();
            return this.channels.filter(function (arg_107) {
              return (!v_103 || arg_107.deviceId === v_103 || arg_107.parentId === v_103) && (!v_104 || String(arg_107.deviceId || "").toLowerCase().indexOf(v_104) >= 0 || String(arg_107.name || "").toLowerCase().indexOf(v_104) >= 0 || String(arg_107.stream || "").toLowerCase().indexOf(v_104) >= 0);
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
            var v_109 = this.status.outputs || {},
              v_110 = function (arg_113) {
                return void 0 !== v_109[arg_113] ? !!v_109[arg_113] : "httpFlv" === arg_113;
              };
            return [{
              value: "httpFlv",
              label: "HTTP-FLV",
              disabled: !1
            }, {
              value: "wsFlv",
              label: "WebSocket-FLV",
              disabled: !v_110("wsFlv")
            }, {
              value: "hls",
              label: "HLS",
              disabled: !v_110("hls")
            }, {
              value: "webrtc",
              label: "WebRTC",
              disabled: !v_110("webrtc")
            }, {
              value: "rtmp",
              label: "RTMP",
              disabled: !v_110("rtmp")
            }];
          },
          isLivePlayerProtocol: function () {
            return ["httpFlv", "wsFlv"].indexOf(this.playerProtocol) >= 0;
          },
          cascadeState: function () {
            var v_115 = this.health.cascade;
            if (!v_115) return "-";
            var v_116 = void 0 !== v_115.enabled ? v_115.enabled : v_115.Enabled,
              v_117 = void 0 !== v_115.registered ? v_115.registered : v_115.Registered;
            return v_116 ? v_117 ? "OK" : "Registering" : "Disabled";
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
            var v_121 = this.$t("SystemParams.GB28181Server.ChannelAnalysisTitle"),
              v_122 = this.channelAnalysisRecord;
            if (!v_122) return v_121;
            var v_123 = v_122.name || v_122.deviceId || v_122.stream || "";
            return v_123 ? v_121 + " - " + v_123 : v_121;
          },
          channelAnalysisState: function () {
            var v_127 = this.channelAnalysisRecord;
            return v_127 ? this.analysisOf(v_127) : null;
          }
        },
        created: function () {
          var v_129 = this;
          this.loadStatus(!0), this.refreshChannelAnalysisList(), this.timer = setInterval(function () {
            v_129.autoRefresh && v_129.loadStatus();
          }, 10000), this.visibilityHandler = function () {
            "undefined" == typeof document || document.hidden || v_129.loadStatus(!0);
          }, "undefined" != typeof document && document.addEventListener("visibilitychange", this.visibilityHandler), this.$EventBus && (this.$EventBus.$on("GB28181Position", this.onPositionEvent), this.$EventBus.$on("GB28181PTZPosition", this.onPTZPositionEvent));
        },
        beforeDestroy: function () {
          this.timer && (clearInterval(this.timer), this.timer = null), this.channelSearchTimer && (clearTimeout(this.channelSearchTimer), this.channelSearchTimer = null), this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null), this.visibilityHandler && "undefined" != typeof document && (document.removeEventListener("visibilitychange", this.visibilityHandler), this.visibilityHandler = null), this.$EventBus && (this.$EventBus.$off("GB28181Position", this.onPositionEvent), this.$EventBus.$off("GB28181PTZPosition", this.onPTZPositionEvent));
        },
        methods: Object(v_4.a)({
          payloadOf: function (arg_131) {
            return arg_131 && void 0 !== arg_131.data ? arg_131.data : arg_131;
          },
          loadStatus: function (arg_133) {
            var v_134 = this;
            this.loadingRequest ? this.pendingRefresh = !0 : !arg_133 && "undefined" != typeof document && document.hidden || (this.loadingRequest = !0, Object(v_5.s)(this.statusQuery()).then(function (arg_137) {
              var v_138 = v_134.payloadOf(arg_137);
              v_138 && 0 === v_138.code && v_138.result && (v_134.applyStatus(v_138.result), v_134.refreshChannelAnalysisList());
            }).catch(function () {}).then(function () {
              v_134.loadingRequest = !1, v_134.pendingRefresh && (v_134.pendingRefresh = !1, v_134.loadStatus(!0));
            }));
          },
          statusQuery: function () {
            var v_141 = {
              channelOffset: (this.channelPage - 1) * this.channelPageSize,
              channelLimit: this.channelPageSize
            };
            return this.selectedDeviceId && (v_141.deviceId = this.selectedDeviceId), this.channelKeyword.trim() && (v_141.channelKeyword = this.channelKeyword.trim()), v_141;
          },
          hashList: function (arg_143, arg_144) {
            var v_145 = 2166136261,
              v_146 = function (arg_159) {
                for (var v_160 = String(null == arg_159 ? "" : arg_159), v_161 = 0; v_161 < v_160.length; v_161++) v_145 ^= v_160.charCodeAt(v_161), v_145 = Math.imul(v_145, 16777619);
              },
              v_147 = arg_143 || [];
            v_146(v_147.length);
            for (var v_148 = 0; v_148 < v_147.length; v_148++) for (var v_149 = v_147[v_148], v_150 = 0; v_150 < arg_144.length; v_150++) v_146(v_149[arg_144[v_150]]);
            return v_145 >>> 0;
          },
          applyStatus: function (arg_165) {
            var v_166 = this.hashList(arg_165.devices, ["deviceId", "online", "channels", "ip"]),
              v_167 = this.hashList(arg_165.channels, ["deviceId", "status", "name"]),
              v_168 = v_166 !== this.deviceSignature || !this.statusInitialized,
              v_169 = v_167 !== this.channelSignature || !this.statusInitialized,
              v_170 = !!arg_165.channelPaged;
            this.statusInitialized = !0, this.deviceSignature = v_166, this.channelSignature = v_167, this.status.running = arg_165.running, this.status.lastError = arg_165.lastError, this.status.onlineDevices = arg_165.onlineDevices, this.status.totalDevices = arg_165.totalDevices, this.status.totalChannels = arg_165.totalChannels, this.status.allChannels = arg_165.allChannels, this.status.channelPaged = v_170, this.status.health = arg_165.health || {}, this.status.outputs = arg_165.outputs || {}, v_168 && (this.status.devices = arg_165.devices || [], this.rebuildDeviceIndex()), (v_170 || v_169) && (this.status.channels = arg_165.channels || [], this.channelRowCache = {});
          },
          rebuildDeviceIndex: function () {
            for (var v_177 = {}, v_178 = this.status.devices || [], v_179 = 0; v_179 < v_178.length; v_179++) v_177[v_178[v_179].deviceId] = !!v_178[v_179].online;
            this.deviceOnlineMap = v_177;
          },
          showTotal: function (arg_183) {
            return function (arg_185) {
              return arg_183 + ": " + arg_185;
            };
          },
          onDeviceKeywordChange: function () {
            this.devicePage = 1;
          },
          onDeviceStatusFilterChange: function () {
            var v_187 = this;
            this.devicePage = 1, this.selectedDeviceId && !this.filteredDevices.some(function (arg_189) {
              return arg_189.deviceId === v_187.selectedDeviceId;
            }) && this.selectDevice("");
          },
          onChannelKeywordChange: function () {
            var v_191 = this;
            this.channelPage = 1, this.status.channelPaged && (this.channelSearchTimer && clearTimeout(this.channelSearchTimer), this.channelSearchTimer = setTimeout(function () {
              v_191.channelSearchTimer = null, v_191.loadStatus(!0);
            }, 300));
          },
          onDevicePageChange: function (arg_193, arg_194) {
            this.devicePage = arg_193, this.devicePageSize = arg_194;
          },
          onChannelPageChange: function (arg_197, arg_198) {
            this.channelPage = arg_197, this.channelPageSize = arg_198, this.status.channelPaged && this.loadStatus(!0);
          },
          onAutoRefreshChange: function (arg_201) {
            this.autoRefresh = arg_201;
          },
          selectDevice: function (arg_203) {
            this.selectedDeviceId = this.selectedDeviceId === arg_203 ? "" : arg_203, this.channelPage = 1, this.status.channelPaged && this.loadStatus(!0);
          },
          channelRowProps: function (arg_205) {
            var v_206 = this,
              v_207 = arg_205.stream || arg_205.deviceId,
              v_208 = this.channelRowCache[v_207];
            if (!v_208) {
              var v_209 = arg_205;
              v_208 = {
                on: {
                  click: function () {
                    return v_206.playChannel(v_209);
                  }
                }
              }, this.channelRowCache[v_207] = v_208;
            }
            return v_208;
          },
          channelRowClass: function (arg_215) {
            return this.playerVisible && this.playerRecord && this.playerRecord.deviceId === arg_215.deviceId ? "gb-device-row-selected" : "";
          },
          formatTime: function (arg_217) {
            return arg_217 ? String(arg_217).replace("T", " ").slice(0, 19) : "-";
          },
          unregister: function (arg_219) {
            var v_220 = this;
            Object(v_5.Z)({
              deviceId: arg_219.deviceId
            }).then(function (arg_223) {
              var v_224 = v_220.payloadOf(arg_223);
              v_224 && 0 === v_224.code ? (v_220.$message.success(v_220.$t("SystemParams.GB28181Server.Unregister") + " OK"), v_220.selectedDeviceId === arg_219.deviceId && (v_220.selectedDeviceId = "", v_220.channelPage = 1), v_220.loadStatus(!0)) : v_220.$message.error(v_224 && v_224.result || "error");
            }).catch(function () {
              v_220.$message.error("error");
            });
          },
          buildStreamUrl: function (arg_227, arg_228) {
            var v_229 = [];
            arg_227.parentId && arg_227.parentId !== arg_227.deviceId && v_229.push(arg_227.parentId), v_229.push(arg_227.deviceId || arg_227.stream);
            var v_230 = v_229.map(function (arg_237) {
                return encodeURIComponent(arg_237);
              }).join("/"),
              v_231 = window.location.origin;
            switch (arg_228 || this.playerProtocol) {
              case "wsFlv":
                return v_231.replace(/^http/i, "ws") + "/gb28181/ws/" + v_230 + ".flv";
              case "hls":
                return v_231 + "/gb28181/hls/" + v_230 + "/index.m3u8";
              case "webrtc":
                return v_231 + "/gb28181/webrtc/" + v_230;
              case "rtmp":
                return "rtmp://" + window.location.hostname + ":1935/live/" + v_230;
              default:
                return v_231 + "/gb28181/hdl/" + v_230 + ".flv";
            }
          },
          isVideoChannel: function (arg_239) {
            if (!arg_239) return !1;
            if (Object.prototype.hasOwnProperty.call(arg_239, "video")) return !!arg_239.video;
            var v_240 = String(arg_239.deviceId || "");
            if (!/^\d{20}$/.test(v_240)) return !0;
            var v_241 = v_240.slice(10, 13);
            return "131" === v_241 || "132" === v_241;
          },
          channelAnalysisKey: function (arg_245) {
            return arg_245 ? String(arg_245.deviceId || arg_245.stream || "") : "";
          },
          errorTextOf: function (arg_247) {
            return arg_247 ? "string" == typeof arg_247.result && arg_247.result ? arg_247.result : "string" == typeof arg_247.msg && arg_247.msg ? arg_247.msg : "" : "";
          },
          applyChannelAnalysisList: function (arg_249) {
            var v_250 = {};
            (arg_249 && Array.isArray(arg_249.list) ? arg_249.list : []).forEach(function (arg_253) {
              arg_253 && arg_253.channelId && (v_250[String(arg_253.channelId)] = arg_253);
            }), this.channelAnalysisMap = v_250, this.channelAnalysisModels = arg_249 && Array.isArray(arg_249.models) ? arg_249.models : [];
          },
          refreshChannelAnalysisList: function () {
            var v_255 = this;
            this.channelAnalysisRequesting || (this.channelAnalysisRequesting = !0, Object(v_5.e)({}).then(function (arg_257) {
              var v_258 = v_255.payloadOf(arg_257);
              v_258 && 0 === v_258.code && v_258.result && (v_255.applyChannelAnalysisList(v_258.result), v_255.channelAnalysisRecord && (v_255.channelAnalysisConfigured = !!v_255.analysisOf(v_255.channelAnalysisRecord)));
            }).catch(function () {}).then(function () {
              v_255.channelAnalysisRequesting = !1;
            }));
          },
          analysisOf: function (arg_261) {
            var v_262 = this.channelAnalysisKey(arg_261);
            return v_262 && this.channelAnalysisMap[v_262] || null;
          },
          analysisTagLabel: function (arg_265) {
            return arg_265 ? arg_265.enabled ? arg_265.active ? this.$t("SystemParams.GB28181Server.ChannelAnalysisActive") : this.$t("SystemParams.GB28181Server.ChannelAnalysisConfigured") : this.$t("SystemParams.GB28181Server.ChannelAnalysisInactive") : "";
          },
          analysisTagColor: function (arg_267) {
            return arg_267 && arg_267.enabled ? arg_267.active ? "green" : "blue" : "";
          },
          analysisModelsText: function (arg_269) {
            var v_270 = arg_269 && Array.isArray(arg_269.models) ? arg_269.models : [];
            return v_270.length ? v_270.join(", ") : "-";
          },
          analysisTooltip: function (arg_273) {
            return arg_273 ? this.analysisTagLabel(arg_273) + ": " + this.analysisModelsText(arg_273) : "";
          },
          openChannelAnalysis: function (arg_275) {
            var v_276 = this;
            if (this.isVideoChannel(arg_275)) {
              this.channelAnalysisRecord = arg_275, this.channelAnalysisVisible = !0, this.channelAnalysisSaving = !1, this.channelAnalysisLoading = !0;
              var v_277 = this.channelAnalysisKey(arg_275),
                v_278 = this.channelAnalysisMap[v_277];
              this.channelAnalysisSelected = v_278 && Array.isArray(v_278.models) ? v_278.models.slice() : [], this.channelAnalysisEnabled = !v_278 || !!v_278.enabled, this.channelAnalysisConfigured = !!v_278, Object(v_5.e)({}).then(function (arg_283) {
                var v_284 = v_276.payloadOf(arg_283);
                if (v_284 && 0 === v_284.code && v_284.result) {
                  v_276.applyChannelAnalysisList(v_284.result);
                  var v_285 = v_276.channelAnalysisMap[v_277];
                  v_276.channelAnalysisSelected = v_285 && Array.isArray(v_285.models) ? v_285.models.slice() : [], v_276.channelAnalysisEnabled = !v_285 || !!v_285.enabled, v_276.channelAnalysisConfigured = !!v_285;
                } else v_276.$message && v_276.$message.error(v_276.errorTextOf(v_284) || v_276.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
              }).catch(function () {
                v_276.$message && v_276.$message.error(v_276.$t("SystemParams.GB28181Server.ChannelAnalysisLoadFailed"));
              }).then(function () {
                v_276.channelAnalysisLoading = !1;
              });
            }
          },
          closeChannelAnalysis: function () {
            this.channelAnalysisVisible = !1;
          },
          saveChannelAnalysis: function () {
            var v_289 = this,
              v_290 = this.channelAnalysisRecord;
            if (v_290 && !this.channelAnalysisSaving) {
              var v_291 = {};
              this.channelAnalysisModels.forEach(function (arg_301) {
                arg_301 && arg_301.enabled && (v_291[arg_301.name] = !0);
              });
              var v_292 = (this.channelAnalysisSelected || []).filter(function (arg_303) {
                  return v_291[arg_303];
                }),
                v_293 = !!this.channelAnalysisEnabled;
              if (!v_293 || v_292.length) {
                this.channelAnalysisSaving = !0;
                var v_294 = {
                  channelId: v_290.deviceId || v_290.stream || "",
                  deviceId: v_290.parentId || v_290.deviceId || "",
                  channelName: v_290.name || "",
                  models: v_292,
                  enabled: v_293
                };
                Object(v_5.f)(v_294).then(function (arg_305) {
                  var v_306 = v_289.payloadOf(arg_305);
                  v_306 && 0 === v_306.code ? (v_289.$message && v_289.$message.success(v_289.$t("SystemParams.GB28181Server.ChannelAnalysisSaveSuccess")), v_289.channelAnalysisVisible = !1, v_289.refreshChannelAnalysisList()) : v_289.$message && v_289.$message.error(v_289.errorTextOf(v_306) || v_289.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
                }).catch(function () {
                  v_289.$message && v_289.$message.error(v_289.$t("SystemParams.GB28181Server.ChannelAnalysisSaveFailed"));
                }).then(function () {
                  v_289.channelAnalysisSaving = !1;
                });
              } else this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.ChannelAnalysisModelRequired"));
            }
          },
          deleteChannelAnalysis: function () {
            var v_309 = this,
              v_310 = this.channelAnalysisRecord;
            v_310 && !this.channelAnalysisSaving && (this.channelAnalysisSaving = !0, Object(v_5.d)({
              channelId: v_310.deviceId || v_310.stream || ""
            }).then(function (arg_313) {
              var v_314 = v_309.payloadOf(arg_313);
              v_314 && 0 === v_314.code ? (v_309.$message && v_309.$message.success(v_309.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteSuccess")), v_309.channelAnalysisSelected = [], v_309.channelAnalysisEnabled = !1, v_309.channelAnalysisConfigured = !1, v_309.channelAnalysisVisible = !1, v_309.refreshChannelAnalysisList()) : v_309.$message && v_309.$message.error(v_309.errorTextOf(v_314) || v_309.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
            }).catch(function () {
              v_309.$message && v_309.$message.error(v_309.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteFailed"));
            }).then(function () {
              v_309.channelAnalysisSaving = !1;
            }));
          },
          isChannelOnline: function (arg_317) {
            if (!arg_317) return !1;
            if (arg_317.status && "OFF" === String(arg_317.status).toUpperCase()) return !1;
            var v_318 = arg_317.parentId || arg_317.deviceId;
            return !Object.prototype.hasOwnProperty.call(this.deviceOnlineMap, v_318) || !!this.deviceOnlineMap[v_318];
          },
          playChannel: function (arg_321) {
            var v_322 = this;
            if (this.isVideoChannel(arg_321)) {
              if (this.isChannelOnline(arg_321)) {
                var v_323 = this.protocolOptions.find(function (arg_327) {
                  return arg_327.value === v_322.playerProtocol;
                });
                v_323 && !v_323.disabled || (this.playerProtocol = "httpFlv"), this.playerRecord = arg_321, this.ptzDeviceId = arg_321.stream || arg_321.deviceId || "", this.ptzCurrent = {
                  panAngle: "",
                  tiltAngle: "",
                  zoomMultiple: ""
                }, this.playerTitle = (arg_321.name || arg_321.deviceId || arg_321.stream) + " - " + this.$t("SystemParams.GB28181Server.PlayerTitle"), this.playerError = "", this.playerUrl = "", this.$nextTick(function () {
                  v_322.playerUrl = v_322.buildStreamUrl(arg_321, v_322.playerProtocol), v_322.playerVisible = !0;
                });
              } else this.$message.warning(this.$t("SystemParams.GB28181Server.DeviceOfflineTip"));
            }
          },
          onProtocolChange: function (arg_329) {
            var v_330 = this;
            this.playerProtocol = arg_329, this.playerError = "", this.playerVisible && this.playerRecord && (this.playerUrl = "", this.$nextTick(function () {
              v_330.playerUrl = v_330.buildStreamUrl(v_330.playerRecord, arg_329);
            }));
          },
          onPlayerError: function () {
            this.playerError = this.$t("SystemParams.GB28181Server.PlayFailedTip");
          },
          onPlayerPlay: function () {
            this.playerError = "";
          },
          retryPlay: function () {
            var v_333 = this;
            if (this.loadStatus(!0), this.playerRecord) this.playChannel(this.playerRecord);else {
              this.playerError = "";
              var v_334 = this.playerUrl;
              this.playerUrl = "", this.$nextTick(function () {
                v_333.playerUrl = v_334;
              });
            }
          },
          copyText: function (arg_337) {
            var v_338 = this;
            arg_337 && navigator.clipboard && navigator.clipboard.writeText && navigator.clipboard.writeText(arg_337).then(function () {
              v_338.$message.success(v_338.$t("SystemParams.GB28181Server.CopyPlayUrl"));
            }).catch(function () {});
          },
          copyCurrentUrl: function () {
            this.copyText(this.playerUrl);
          },
          copyStreamURL: function (arg_341) {
            this.copyText(this.buildStreamUrl(arg_341));
          },
          editInDeviceLibrary: function (arg_343, arg_344) {
            var v_345 = this;
            if (!this.editingInLibrary) {
              var v_346 = arg_344 && arg_343.parentId || arg_343.deviceId,
                v_347 = arg_344 ? arg_343.deviceId : "",
                v_348 = arg_344 ? arg_343.name || arg_343.deviceId : arg_343.deviceId || "";
              this.editingInLibrary = !0, Object(v_5.H)({
                deviceId: v_346,
                channelId: v_347,
                name: v_348
              }).then(function (arg_355) {
                var v_356 = v_345.payloadOf(arg_355);
                if (v_356 && 0 === v_356.code) {
                  var v_357 = v_356.result && v_356.result.uuid;
                  v_357 ? v_345.$router.push({
                    path: "/DeviceLibraryConfig",
                    query: {
                      gbEditUuid: v_357
                    }
                  }).catch(function () {}) : v_345.$message && v_345.$message.warning("设备已导入，但未返回设备UUID，请在设备管理中手动选择编辑");
                } else v_345.$message && v_345.$message.error(v_356 && v_356.result || "error");
              }).catch(function () {
                v_345.$message && v_345.$message.error("error");
              }).finally(function () {
                v_345.editingInLibrary = !1;
              });
            }
          },
          onPositionEvent: function (arg_361) {
            arg_361 && arg_361.DeviceID && (this.latestPosition = arg_361, this.eventVisible && "position" === this.eventTab && this.loadPositionEvents());
          },
          openEventCenter: function () {
            this.eventVisible = !0, this.loadEventData();
          },
          loadEventData: function () {
            this.loadAlarmEvents(), this.loadPositionEvents();
          },
          loadAlarmEvents: function () {
            var v_363 = this;
            this.eventLoading = !0, Object(v_5.n)({
              deviceId: this.eventDeviceId || "",
              limit: 100
            }).then(function (arg_365) {
              var v_366 = v_363.payloadOf(arg_365);
              v_366 && 0 === v_366.code && Array.isArray(v_366.result) && (v_363.alarmEvents = v_366.result);
            }).catch(function () {}).finally(function () {
              v_363.eventLoading = !1;
            });
          },
          loadPositionEvents: function () {
            var v_369 = this;
            Object(v_5.p)({
              deviceId: this.eventDeviceId || "",
              limit: 100
            }).then(function (arg_371) {
              var v_372 = v_369.payloadOf(arg_371);
              v_372 && 0 === v_372.code && Array.isArray(v_372.result) && (v_369.positionEvents = v_372.result);
            }).catch(function () {});
          },
          subscribeEvent: function () {
            var v_375 = this;
            this.eventDeviceId && (this.subscribeLoading = !0, Object(v_5.X)({
              deviceId: this.eventDeviceId,
              event: this.eventType,
              duration: 3600
            }).then(function (arg_377) {
              var v_378 = v_375.payloadOf(arg_377);
              v_378 && 0 === v_378.code ? v_375.$message && v_375.$message.success(v_375.$t("SystemParams.GB28181Server.SubscribeSuccess")) : v_375.$message && v_375.$message.error(v_378 && v_378.msg || v_375.$t("SystemParams.GB28181Server.SubscribeFailed"));
            }).catch(function () {
              v_375.$message && v_375.$message.error(v_375.$t("SystemParams.GB28181Server.SubscribeFailed"));
            }).finally(function () {
              v_375.subscribeLoading = !1;
            }));
          },
          onTalkChange: function (arg_381) {
            !arg_381 && this.playerVisible && this.retryPlay();
          },
          onPTZPositionEvent: function (arg_383) {
            if (arg_383 && this.playerVisible) {
              var v_384 = this.playerRecord && this.playerRecord.deviceId,
                v_385 = this.ptzDeviceId;
              v_385 && arg_383.DeviceID !== v_385 && arg_383.ChannelID !== v_385 && (!v_384 || arg_383.DeviceID !== v_384 && arg_383.ChannelID !== v_384) || (this.ptzCurrent = {
                panAngle: arg_383.PanAngle || "",
                tiltAngle: arg_383.TiltAngle || "",
                zoomMultiple: arg_383.ZoomMultiple || ""
              });
            }
          },
          ptzSend: function (arg_389) {
            if (this.ptzDeviceId) {
              var v_390 = Number(this.ptzSpeed) || 128,
                v_391 = 9 === arg_389 || 10 === arg_389 ? Math.max(1, Math.min(15, Math.round(v_390 / 17))) : 0;
              Object(v_5.g)({
                deviceId: this.ptzDeviceId,
                action: arg_389,
                pan: v_390,
                tilt: v_390,
                zoom: v_391
              }).catch(function () {});
            }
          },
          ptzMove: function (arg_395) {
            var v_396 = this;
            this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null), this.ptzSend(arg_395), this.ptzRepeatTimer = setInterval(function () {
              return v_396.ptzSend(arg_395);
            }, 180);
          },
          ptzStop: function () {
            this.ptzRepeatTimer && (clearInterval(this.ptzRepeatTimer), this.ptzRepeatTimer = null), this.ptzSend(0);
          },
          submitPTZPrecise: function () {
            var v_399 = this;
            if (this.ptzDeviceId) {
              var v_400 = this.ptzPrecise || {};
              void 0 !== v_400.pan || void 0 !== v_400.tilt || void 0 !== v_400.zoom ? (this.ptzSubmitting = !0, Object(v_5.j)({
                deviceId: this.ptzDeviceId,
                panAngle: void 0 === v_400.pan || null === v_400.pan ? void 0 : String(v_400.pan),
                tiltAngle: void 0 === v_400.tilt || null === v_400.tilt ? void 0 : String(v_400.tilt),
                zoomMultiple: void 0 === v_400.zoom || null === v_400.zoom ? void 0 : String(v_400.zoom)
              }).then(function (arg_403) {
                v_399.ptzSubmitting = !1;
                var v_404 = v_399.payloadOf(arg_403);
                v_404 && 0 === v_404.code ? v_399.$message && v_399.$message.success(v_399.$t("SystemParams.GB28181Server.PTZSendSuccess")) : v_399.$message && v_399.$message.error(v_404 && (v_404.msg || v_404.result) || "error");
              }).catch(function () {
                v_399.ptzSubmitting = !1, v_399.$message && v_399.$message.error("error");
              })) : this.$message && this.$message.warning(this.$t("SystemParams.GB28181Server.PTZPreciseTip"));
            }
          },
          queryPTZPosition: function () {
            var v_407 = this;
            this.ptzDeviceId && Object(v_5.h)({
              deviceId: this.ptzDeviceId
            }).then(function (arg_409) {
              var v_410 = v_407.payloadOf(arg_409);
              v_410 && 0 === v_410.code ? v_407.$message && v_407.$message.success(v_407.$t("SystemParams.GB28181Server.PTZQuerySent")) : v_407.$message && v_407.$message.error(v_410 && (v_410.msg || v_410.result) || "error");
            }).catch(function () {});
          },
          onPTZSubscribeChange: function (arg_413) {
            var v_414 = this;
            this.ptzDeviceId && Object(v_5.i)({
              deviceId: this.ptzDeviceId,
              interval: 0,
              duration: arg_413 ? 3600 : 0
            }).then(function (arg_417) {
              var v_418 = v_414.payloadOf(arg_417);
              v_418 && 0 === v_418.code ? (v_414.ptzPositionSubscribed = arg_413, v_414.$message && v_414.$message.success(v_414.$t("SystemParams.GB28181Server.SubscribeSuccess"))) : v_414.$message && v_414.$message.error(v_418 && (v_418.msg || v_418.result) || "error");
            }).catch(function () {
              v_414.$message && v_414.$message.error(v_414.$t("SystemParams.GB28181Server.SubscribeFailed"));
            });
          }
        }, "formatTime", function (arg_421) {
          if (!arg_421) return "";
          var v_422 = new Date(arg_421);
          if (isNaN(v_422.getTime())) return String(arg_421);
          var v_423 = function (arg_427) {
            return arg_427 < 10 ? "0" + arg_427 : "" + arg_427;
          };
          return "".concat(v_422.getFullYear(), "-").concat(v_423(v_422.getMonth() + 1), "-").concat(v_423(v_422.getDate()), " ").concat(v_423(v_422.getHours()), ":").concat(v_423(v_422.getMinutes()), ":").concat(v_423(v_422.getSeconds()));
        })
      },
      v_17 = (arg_3("cb29c"), Object(v_9.a)(v_16, function () {
        var v_429 = this,
          v_430 = v_429._self._c;
        return v_430("a-card", [v_430("a-spin", {
          attrs: {
            spinning: v_429.loading
          }
        }, [v_430("div", {
          staticClass: "gb-device-header"
        }, [v_430("div", [v_430("div", {
          staticClass: "gb-device-title"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.DeviceManagerTitle")))]), v_430("div", {
          staticClass: "gb-device-desc"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.DeviceManagerDesc")))])]), v_430("div", {
          staticClass: "gb-device-tools"
        }, [v_430("a-input", {
          staticStyle: {
            width: "220px"
          },
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_429.deviceSearchPlaceholder
          },
          on: {
            change: v_429.onDeviceKeywordChange
          },
          model: {
            value: v_429.deviceKeyword,
            callback: function (arg_433) {
              v_429.deviceKeyword = arg_433;
            },
            expression: "deviceKeyword"
          }
        }), v_430("span", {
          staticClass: "gb-device-auto"
        }, [v_430("a-switch", {
          attrs: {
            checked: v_429.autoRefresh,
            size: "small"
          },
          on: {
            change: v_429.onAutoRefreshChange
          }
        }), v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.AutoRefresh")) + " ")], 1), v_430("a-button", {
          attrs: {
            size: "small",
            icon: "reload"
          },
          on: {
            click: function (arg_435) {
              return v_429.loadStatus(!0);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.Refresh")))]), v_430("a-button", {
          attrs: {
            size: "small",
            icon: "alert"
          },
          on: {
            click: v_429.openEventCenter
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.EventCenter")))])], 1)]), v_430("a-row", {
          staticClass: "gb-device-summary",
          attrs: {
            gutter: 12
          }
        }, [v_430("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_430("div", {
          staticClass: "gb-metric"
        }, [v_430("div", {
          staticClass: "gb-metric-label"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.Status")))]), v_430("div", {
          staticClass: "gb-metric-value"
        }, [v_430("a-tag", {
          attrs: {
            color: v_429.status.running ? "green" : "red"
          }
        }, [v_429._v(" " + v_429._s(v_429.status.running ? v_429.$t("SystemParams.GB28181Server.Running") : v_429.$t("SystemParams.GB28181Server.Stopped")) + " ")]), !v_429.status.running && v_429.status.lastError ? v_430("div", {
          staticStyle: {
            color: "#f5222d",
            "font-size": "12px",
            "margin-top": "4px"
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.StartError")) + ": " + v_429._s(v_429.status.lastError) + " ")]) : v_429._e()], 1)])]), v_430("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_430("div", {
          staticClass: "gb-metric"
        }, [v_430("div", {
          staticClass: "gb-metric-label"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.OnlineDevices")))]), v_430("div", {
          staticClass: "gb-metric-value"
        }, [v_429._v(v_429._s(v_429.status.onlineDevices || 0) + " / " + v_429._s(v_429.status.totalDevices || v_429.devices.length))])])]), v_430("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_430("div", {
          staticClass: "gb-metric"
        }, [v_430("div", {
          staticClass: "gb-metric-label"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.TotalDevices")))]), v_430("div", {
          staticClass: "gb-metric-value"
        }, [v_429._v(v_429._s(v_429.status.totalDevices || v_429.devices.length))])])]), v_430("a-col", {
          attrs: {
            xs: 24,
            sm: 12,
            lg: 6
          }
        }, [v_430("div", {
          staticClass: "gb-metric"
        }, [v_430("div", {
          staticClass: "gb-metric-label"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.TotalChannels")))]), v_430("div", {
          staticClass: "gb-metric-value"
        }, [v_429._v(v_429._s(v_429.status.allChannels || v_429.channels.length))])])])], 1), v_430("div", {
          staticClass: "gb-probe"
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.HealthSummary")) + ": " + v_429._s(v_429.health.sipAddr || "-") + " (" + v_429._s(v_429.health.sipProtocol || "-") + ") · " + v_429._s(v_429.$t("SystemParams.GB28181Server.ActiveSessions")) + ": " + v_429._s(v_429.health.activeSessions || 0) + " · " + v_429._s(v_429.$t("SystemParams.GB28181Server.Streams")) + ": " + v_429._s((v_429.health.streams || []).length) + " · " + v_429._s(v_429.$t("SystemParams.GB28181Server.CascadeStatus")) + ": " + v_429._s(v_429.cascadeState) + " ")]), v_430("div", {
          staticClass: "gb-split"
        }, [v_430("div", {
          staticClass: "gb-split-pane gb-device-pane"
        }, [v_430("div", {
          staticClass: "gb-pane-header"
        }, [v_430("span", {
          staticClass: "gb-section-title"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.GroupStatus")))])]), v_430("div", {
          staticClass: "gb-device-filter"
        }, [v_430("a-input", {
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_429.deviceSearchPlaceholder
          },
          on: {
            change: v_429.onDeviceKeywordChange
          },
          model: {
            value: v_429.deviceKeyword,
            callback: function (arg_437) {
              v_429.deviceKeyword = arg_437;
            },
            expression: "deviceKeyword"
          }
        }), v_430("a-radio-group", {
          staticClass: "gb-device-status-filter",
          attrs: {
            size: "small",
            "button-style": "solid"
          },
          on: {
            change: v_429.onDeviceStatusFilterChange
          },
          model: {
            value: v_429.deviceStatusFilter,
            callback: function (arg_439) {
              v_429.deviceStatusFilter = arg_439;
            },
            expression: "deviceStatusFilter"
          }
        }, [v_430("a-radio-button", {
          attrs: {
            value: "all"
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.FilterAll")) + " (" + v_429._s(v_429.devices.length) + ") ")]), v_430("a-radio-button", {
          attrs: {
            value: "online"
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.FilterOnline")) + " (" + v_429._s(v_429.onlineDeviceCount) + ") ")]), v_430("a-radio-button", {
          attrs: {
            value: "offline"
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.FilterOffline")) + " (" + v_429._s(v_429.offlineDeviceCount) + ") ")])], 1)], 1), v_430("div", {
          staticClass: "gb-device-list"
        }, [v_430("div", {
          staticClass: "gb-device-item gb-device-item-all",
          class: {
            "gb-device-item-active": !v_429.selectedDeviceId
          },
          on: {
            click: function (arg_441) {
              return v_429.selectDevice("");
            }
          }
        }, [v_430("span", {
          staticClass: "gb-device-item-title"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.AllDevices")))]), v_430("span", {
          staticClass: "gb-device-item-count"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.TotalDevices")) + ": " + v_429._s(v_429.filteredDevices.length))])]), v_429._l(v_429.pagedDevices, function (arg_443) {
          return v_430("div", {
            key: arg_443.deviceId,
            staticClass: "gb-device-item",
            class: {
              "gb-device-item-active": v_429.selectedDeviceId === arg_443.deviceId
            },
            on: {
              click: function (arg_445) {
                return v_429.selectDevice(arg_443.deviceId);
              }
            }
          }, [v_430("div", {
            staticClass: "gb-device-item-head"
          }, [v_430("span", {
            staticClass: "gb-status-dot",
            class: arg_443.online ? "gb-status-dot-online" : "gb-status-dot-offline"
          }), v_430("span", {
            staticClass: "gb-device-item-code",
            attrs: {
              title: arg_443.deviceId
            }
          }, [v_429._v(v_429._s(arg_443.deviceId))]), v_430("span", {
            staticClass: "gb-device-item-channels"
          }, [v_429._v(v_429._s(arg_443.channels || 0) + " " + v_429._s(v_429.$t("SystemParams.GB28181Server.DeviceChannels")))])]), v_430("div", {
            staticClass: "gb-device-item-meta"
          }, [v_430("span", [v_429._v(v_429._s(arg_443.ip || "-") + ":" + v_429._s(arg_443.port || "-"))]), v_430("span", [v_429._v(v_429._s(arg_443.transport || "-") + " · SIP " + v_429._s(arg_443.sipVersion || "-"))])]), v_430("div", {
            staticClass: "gb-device-item-foot"
          }, [v_430("span", {
            attrs: {
              title: v_429.formatTime(arg_443.registeredAt)
            }
          }, [v_429._v(v_429._s(v_429.formatTime(arg_443.registeredAt)))]), v_430("span", {
            staticClass: "gb-action-links",
            on: {
              click: function (arg_447) {
                arg_447.stopPropagation();
              }
            }
          }, [v_430("a", {
            on: {
              click: function (arg_449) {
                return v_429.editInDeviceLibrary(arg_443, !1);
              }
            }
          }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.EditToDeviceLibrary")))]), v_430("a-divider", {
            attrs: {
              type: "vertical"
            }
          }), v_430("a-popconfirm", {
            attrs: {
              title: v_429.$t("SystemParams.GB28181Server.UnregisterConfirm")
            },
            on: {
              confirm: function (arg_451) {
                return v_429.unregister(arg_443);
              }
            }
          }, [v_430("a", {
            staticStyle: {
              color: "#f5222d"
            }
          }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.Unregister")))])])], 1)])]);
        }), v_429.pagedDevices.length ? v_429._e() : v_430("a-empty")], 2), v_430("div", {
          staticClass: "gb-pane-pager"
        }, [v_430("a-pagination", {
          attrs: {
            size: "small",
            current: v_429.devicePage,
            "page-size": v_429.devicePageSize,
            total: v_429.filteredDevices.length,
            "show-size-changer": !0,
            "page-size-options": ["20", "50", "100"],
            "show-total": v_429.showTotal(v_429.$t("SystemParams.GB28181Server.TotalDevices"))
          },
          on: {
            change: v_429.onDevicePageChange,
            showSizeChange: v_429.onDevicePageChange
          }
        })], 1)]), v_430("div", {
          staticClass: "gb-split-pane gb-channel-pane"
        }, [v_430("div", {
          staticClass: "gb-pane-header"
        }, [v_430("span", {
          staticClass: "gb-section-title"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelList")))]), v_430("span", {
          staticClass: "gb-pane-scope",
          attrs: {
            title: v_429.selectedDeviceId
          }
        }, [v_429._v(v_429._s(v_429.selectedDeviceId || v_429.$t("SystemParams.GB28181Server.AllDevices")))])]), v_430("div", {
          staticClass: "gb-channel-filter"
        }, [v_430("div", {
          staticClass: "gb-channel-filter-left"
        }, [v_430("span", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.TotalChannels")) + ": " + v_429._s(v_429.channelTotal))]), v_429.selectedDeviceId ? v_430("a", {
          on: {
            click: function (arg_453) {
              return v_429.selectDevice("");
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.AllDevices")))]) : v_429._e()]), v_430("a-input", {
          staticStyle: {
            width: "240px"
          },
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_429.channelSearchPlaceholder
          },
          on: {
            change: v_429.onChannelKeywordChange
          },
          model: {
            value: v_429.channelKeyword,
            callback: function (arg_455) {
              v_429.channelKeyword = arg_455;
            },
            expression: "channelKeyword"
          }
        })], 1), v_430("a-table", {
          staticClass: "gb-table gb-channel-table",
          attrs: {
            columns: v_429.channelColumns,
            "data-source": v_429.pagedChannels,
            "row-key": "stream",
            size: "small",
            pagination: !1,
            scroll: {
              y: 360
            },
            customRow: v_429.channelRowProps,
            rowClassName: v_429.channelRowClass
          },
          scopedSlots: v_429._u([{
            key: "channelName",
            fn: function (arg_457, arg_458) {
              return [v_430("div", {
                staticClass: "gb-channel-name-cell"
              }, [v_430("span", {
                staticClass: "gb-channel-name-text",
                attrs: {
                  title: arg_457
                }
              }, [v_429._v(v_429._s(arg_457))]), v_429.analysisOf(arg_458) ? v_430("a-tag", {
                staticClass: "gb-channel-analysis-tag",
                attrs: {
                  color: v_429.analysisTagColor(v_429.analysisOf(arg_458)),
                  title: v_429.analysisTooltip(v_429.analysisOf(arg_458))
                }
              }, [v_429._v(v_429._s(v_429.analysisTagLabel(v_429.analysisOf(arg_458))))]) : v_429._e()], 1)];
            }
          }, {
            key: "action",
            fn: function (arg_461, arg_462) {
              return [v_430("span", {
                staticClass: "gb-action-links"
              }, [v_429.isVideoChannel(arg_462) ? [v_430("a", {
                on: {
                  click: function (arg_465) {
                    return arg_465.stopPropagation(), v_429.playChannel(arg_462);
                  }
                }
              }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.Play")))]), v_430("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_430("a", {
                on: {
                  click: function (arg_467) {
                    return arg_467.stopPropagation(), v_429.copyStreamURL(arg_462);
                  }
                }
              }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.CopyStreamURL")))]), v_430("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_430("a", {
                on: {
                  click: function (arg_469) {
                    return arg_469.stopPropagation(), v_429.editInDeviceLibrary(arg_462, !0);
                  }
                }
              }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.EditToDeviceLibrary")))]), v_430("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_430("a", {
                on: {
                  click: function (arg_471) {
                    return arg_471.stopPropagation(), v_429.openChannelAnalysis(arg_462);
                  }
                }
              }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysis")))])] : v_430("span", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.AlarmChannel")))])], 2)];
            }
          }])
        }), v_430("div", {
          staticClass: "gb-table-pager"
        }, [v_430("a-pagination", {
          attrs: {
            size: "small",
            current: v_429.channelPage,
            "page-size": v_429.channelPageSize,
            total: v_429.channelTotal,
            "show-size-changer": !0,
            "page-size-options": ["20", "50", "100"],
            "show-total": v_429.showTotal(v_429.$t("SystemParams.GB28181Server.TotalChannels"))
          },
          on: {
            change: v_429.onChannelPageChange,
            showSizeChange: v_429.onChannelPageChange
          }
        })], 1)], 1)])], 1), v_430("a-modal", {
          attrs: {
            title: v_429.playerTitle,
            footer: null,
            width: 960,
            destroyOnClose: !0
          },
          model: {
            value: v_429.playerVisible,
            callback: function (arg_473) {
              v_429.playerVisible = arg_473;
            },
            expression: "playerVisible"
          }
        }, [v_430("div", {
          staticClass: "gb-player-toolbar"
        }, [v_430("span", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PlayProtocol")))]), v_430("a-select", {
          staticStyle: {
            width: "150px"
          },
          attrs: {
            value: v_429.playerProtocol,
            size: "small"
          },
          on: {
            change: v_429.onProtocolChange
          }
        }, v_429._l(v_429.protocolOptions, function (arg_475) {
          return v_430("a-select-option", {
            key: arg_475.value,
            attrs: {
              disabled: arg_475.disabled
            }
          }, [v_429._v(" " + v_429._s(arg_475.label) + " ")]);
        }), 1), v_429.playerUrl ? v_430("a-button", {
          attrs: {
            size: "small",
            icon: "copy"
          },
          on: {
            click: v_429.copyCurrentUrl
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.CopyPlayUrl")) + " ")]) : v_429._e(), v_430("span", {
          staticClass: "gb-player-url",
          attrs: {
            title: v_429.playerUrl
          }
        }, [v_429._v(v_429._s(v_429.playerUrl))])], 1), v_430("div", {
          staticClass: "gb-player-stage"
        }, [v_429.playerUrl && v_429.isLivePlayerProtocol ? v_430("LivePlayer", {
          key: v_429.playerUrl,
          attrs: {
            "video-url": v_429.playerUrl,
            "video-title": v_429.playerTitle,
            aspect: "fullscreen",
            fluent: "",
            autoplay: "",
            live: "",
            stretch: ""
          },
          on: {
            error: v_429.onPlayerError,
            play: v_429.onPlayerPlay
          }
        }) : v_429.playerUrl && "hls" === v_429.playerProtocol ? v_430("GB28181HLSPlayer", {
          key: v_429.playerUrl,
          attrs: {
            "play-url": v_429.playerUrl,
            "video-title": v_429.playerTitle
          },
          on: {
            error: v_429.onPlayerError,
            play: v_429.onPlayerPlay
          }
        }) : v_429.playerUrl && "webrtc" === v_429.playerProtocol ? v_430("GB28181WebRTCPlayer", {
          key: v_429.playerUrl,
          attrs: {
            "offer-url": v_429.playerUrl,
            "video-title": v_429.playerTitle
          },
          on: {
            error: v_429.onPlayerError,
            play: v_429.onPlayerPlay
          }
        }) : v_429._e(), "rtmp" === v_429.playerProtocol ? v_430("div", {
          staticClass: "gb-player-error"
        }, [v_430("div", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.RTMPExternalTip")))]), v_430("div", {
          staticClass: "gb-player-url-inline"
        }, [v_429._v(v_429._s(v_429.playerUrl))])]) : v_429.playerError ? v_430("div", {
          staticClass: "gb-player-error"
        }, [v_430("div", [v_429._v(v_429._s(v_429.playerError))]), v_430("a-button", {
          staticStyle: {
            "margin-top": "12px"
          },
          attrs: {
            size: "small",
            type: "primary"
          },
          on: {
            click: v_429.retryPlay
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.Retry")) + " ")])], 1) : v_429._e()], 1), v_430("div", {
          staticClass: "gb-ptz-panel"
        }, [v_430("div", {
          staticClass: "gb-ptz-toolbar"
        }, [v_430("strong", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZControl")))]), v_430("span", {
          staticClass: "gb-ptz-target",
          attrs: {
            title: v_429.ptzDeviceId
          }
        }, [v_429._v(v_429._s(v_429.ptzDeviceId))]), v_430("span", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZSpeed")))]), v_430("a-slider", {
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
            value: v_429.ptzSpeed,
            callback: function (arg_477) {
              v_429.ptzSpeed = arg_477;
            },
            expression: "ptzSpeed"
          }
        }), v_430("span", [v_429._v(v_429._s(v_429.ptzSpeed))]), v_430("a-switch", {
          attrs: {
            size: "small",
            checked: v_429.ptzPositionSubscribed
          },
          on: {
            change: v_429.onPTZSubscribeChange
          }
        }), v_430("span", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZSubscribe")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          on: {
            click: v_429.queryPTZPosition
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZQuery")))])], 1), v_430("div", {
          staticClass: "gb-ptz-body"
        }, [v_430("div", {
          staticClass: "gb-ptz-pad"
        }, [v_430("div", {
          staticClass: "gb-ptz-row"
        }, [v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_479) {
              return v_429.ptzMove(5);
            },
            mouseup: function (arg_481) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_483) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_485) {
              return arg_485.preventDefault(), v_429.ptzMove(5);
            },
            touchend: function (arg_487) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZLeftUp")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_489) {
              return v_429.ptzMove(3);
            },
            mouseup: function (arg_491) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_493) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_495) {
              return arg_495.preventDefault(), v_429.ptzMove(3);
            },
            touchend: function (arg_497) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZUp")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_499) {
              return v_429.ptzMove(6);
            },
            mouseup: function (arg_501) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_503) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_505) {
              return arg_505.preventDefault(), v_429.ptzMove(6);
            },
            touchend: function (arg_507) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZRightUp")))])], 1), v_430("div", {
          staticClass: "gb-ptz-row"
        }, [v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_509) {
              return v_429.ptzMove(1);
            },
            mouseup: function (arg_511) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_513) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_515) {
              return arg_515.preventDefault(), v_429.ptzMove(1);
            },
            touchend: function (arg_517) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZLeft")))]), v_430("a-button", {
          attrs: {
            size: "small",
            type: "primary"
          },
          on: {
            click: v_429.ptzStop
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZStop")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_519) {
              return v_429.ptzMove(2);
            },
            mouseup: function (arg_521) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_523) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_525) {
              return arg_525.preventDefault(), v_429.ptzMove(2);
            },
            touchend: function (arg_527) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZRight")))])], 1), v_430("div", {
          staticClass: "gb-ptz-row"
        }, [v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_529) {
              return v_429.ptzMove(7);
            },
            mouseup: function (arg_531) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_533) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_535) {
              return arg_535.preventDefault(), v_429.ptzMove(7);
            },
            touchend: function (arg_537) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZLeftDown")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_539) {
              return v_429.ptzMove(4);
            },
            mouseup: function (arg_541) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_543) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_545) {
              return arg_545.preventDefault(), v_429.ptzMove(4);
            },
            touchend: function (arg_547) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZDown")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_549) {
              return v_429.ptzMove(8);
            },
            mouseup: function (arg_551) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_553) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_555) {
              return arg_555.preventDefault(), v_429.ptzMove(8);
            },
            touchend: function (arg_557) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZRightDown")))])], 1)]), v_430("div", {
          staticClass: "gb-ptz-zoom"
        }, [v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_559) {
              return v_429.ptzMove(9);
            },
            mouseup: function (arg_561) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_563) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_565) {
              return arg_565.preventDefault(), v_429.ptzMove(9);
            },
            touchend: function (arg_567) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZZoomIn")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_569) {
              return v_429.ptzMove(10);
            },
            mouseup: function (arg_571) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_573) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_575) {
              return arg_575.preventDefault(), v_429.ptzMove(10);
            },
            touchend: function (arg_577) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZZoomOut")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_579) {
              return v_429.ptzMove(11);
            },
            mouseup: function (arg_581) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_583) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_585) {
              return arg_585.preventDefault(), v_429.ptzMove(11);
            },
            touchend: function (arg_587) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZFocusNear")))]), v_430("a-button", {
          attrs: {
            size: "small"
          },
          nativeOn: {
            mousedown: function (arg_589) {
              return v_429.ptzMove(12);
            },
            mouseup: function (arg_591) {
              return v_429.ptzStop.apply(null, arguments);
            },
            mouseleave: function (arg_593) {
              return v_429.ptzStop.apply(null, arguments);
            },
            touchstart: function (arg_595) {
              return arg_595.preventDefault(), v_429.ptzMove(12);
            },
            touchend: function (arg_597) {
              return v_429.ptzStop.apply(null, arguments);
            }
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.PTZFocusFar")))])], 1), v_430("div", {
          staticClass: "gb-ptz-precise"
        }, [v_430("div", {
          staticClass: "gb-ptz-readout"
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.PTZCurrent")) + ": "), v_429.ptzCurrent.panAngle || v_429.ptzCurrent.tiltAngle || v_429.ptzCurrent.zoomMultiple ? v_430("span", [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.PTPanAngle")) + " " + v_429._s(v_429.ptzCurrent.panAngle || "--") + "° / " + v_429._s(v_429.$t("SystemParams.GB28181Server.PTTiltAngle")) + " " + v_429._s(v_429.ptzCurrent.tiltAngle || "--") + "° / " + v_429._s(v_429.$t("SystemParams.GB28181Server.PTZZoomMultiple")) + " " + v_429._s(v_429.ptzCurrent.zoomMultiple || "--") + " ")]) : v_430("span", [v_429._v("--")])]), v_430("div", {
          staticClass: "gb-ptz-inputs"
        }, [v_430("a-input-number", {
          staticStyle: {
            width: "115px"
          },
          attrs: {
            size: "small",
            placeholder: v_429.$t("SystemParams.GB28181Server.PTPanAngle")
          },
          model: {
            value: v_429.ptzPrecise.pan,
            callback: function (arg_599) {
              v_429.$set(v_429.ptzPrecise, "pan", arg_599);
            },
            expression: "ptzPrecise.pan"
          }
        }), v_430("a-input-number", {
          staticStyle: {
            width: "115px"
          },
          attrs: {
            size: "small",
            placeholder: v_429.$t("SystemParams.GB28181Server.PTTiltAngle")
          },
          model: {
            value: v_429.ptzPrecise.tilt,
            callback: function (arg_601) {
              v_429.$set(v_429.ptzPrecise, "tilt", arg_601);
            },
            expression: "ptzPrecise.tilt"
          }
        }), v_430("a-input-number", {
          staticStyle: {
            width: "115px"
          },
          attrs: {
            size: "small",
            placeholder: v_429.$t("SystemParams.GB28181Server.PTZZoomMultiple")
          },
          model: {
            value: v_429.ptzPrecise.zoom,
            callback: function (arg_603) {
              v_429.$set(v_429.ptzPrecise, "zoom", arg_603);
            },
            expression: "ptzPrecise.zoom"
          }
        }), v_430("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            loading: v_429.ptzSubmitting
          },
          on: {
            click: v_429.submitPTZPrecise
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.PTZPreciseGo")) + " ")])], 1)])])]), v_429.playerVisible && v_429.ptzDeviceId ? v_430("GB28181TalkPanel", {
          attrs: {
            "device-id": v_429.ptzDeviceId
          },
          on: {
            change: v_429.onTalkChange
          }
        }) : v_429._e()], 1), v_430("a-modal", {
          attrs: {
            title: v_429.$t("SystemParams.GB28181Server.EventCenter"),
            width: 1000,
            footer: null,
            destroyOnClose: !0
          },
          model: {
            value: v_429.eventVisible,
            callback: function (arg_605) {
              v_429.eventVisible = arg_605;
            },
            expression: "eventVisible"
          }
        }, [v_430("div", {
          staticClass: "gb-event-toolbar"
        }, [v_430("a-select", {
          staticStyle: {
            width: "260px"
          },
          attrs: {
            size: "small",
            "allow-clear": "",
            placeholder: v_429.$t("SystemParams.GB28181Server.AllDevices")
          },
          model: {
            value: v_429.eventDeviceId,
            callback: function (arg_607) {
              v_429.eventDeviceId = arg_607;
            },
            expression: "eventDeviceId"
          }
        }, v_429._l(v_429.devices, function (arg_609) {
          return v_430("a-select-option", {
            key: arg_609.deviceId,
            attrs: {
              value: arg_609.deviceId
            }
          }, [v_429._v(v_429._s(arg_609.deviceId))]);
        }), 1), v_430("a-select", {
          staticStyle: {
            width: "160px"
          },
          attrs: {
            size: "small"
          },
          model: {
            value: v_429.eventType,
            callback: function (arg_611) {
              v_429.eventType = arg_611;
            },
            expression: "eventType"
          }
        }, [v_430("a-select-option", {
          attrs: {
            value: "MobilePosition"
          }
        }, [v_429._v("MobilePosition")]), v_430("a-select-option", {
          attrs: {
            value: "Alarm"
          }
        }, [v_429._v("Alarm")]), v_430("a-select-option", {
          attrs: {
            value: "Catalog"
          }
        }, [v_429._v("Catalog")])], 1), v_430("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            disabled: !v_429.eventDeviceId || v_429.subscribeLoading
          },
          on: {
            click: v_429.subscribeEvent
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.SubscribeEvent")) + " ")]), v_430("a-button", {
          attrs: {
            size: "small",
            icon: "reload"
          },
          on: {
            click: v_429.loadEventData
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.Refresh")))])], 1), v_429.latestPosition ? v_430("div", {
          staticClass: "gb-latest-position"
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.LatestPosition")) + ": " + v_429._s(v_429.latestPosition.DeviceID) + " / " + v_429._s(v_429.latestPosition.ChannelID) + " — " + v_429._s(v_429.latestPosition.Longitude) + ", " + v_429._s(v_429.latestPosition.Latitude) + " (" + v_429._s(v_429.formatTime(v_429.latestPosition.HappenTime)) + ") ")]) : v_429._e(), v_430("a-tabs", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_429.eventTab,
            callback: function (arg_613) {
              v_429.eventTab = arg_613;
            },
            expression: "eventTab"
          }
        }, [v_430("a-tab-pane", {
          key: "alarm",
          attrs: {
            tab: v_429.$t("SystemParams.GB28181Server.AlarmChannel")
          }
        }, [v_430("a-table", {
          attrs: {
            "row-key": "ID",
            size: "small",
            columns: v_429.alarmEventColumns,
            "data-source": v_429.alarmEvents,
            pagination: {
              pageSize: 10
            },
            loading: v_429.eventLoading
          },
          scopedSlots: v_429._u([{
            key: "happenTime",
            fn: function (arg_615) {
              return [v_429._v(v_429._s(v_429.formatTime(arg_615)))];
            }
          }])
        })], 1), v_430("a-tab-pane", {
          key: "position",
          attrs: {
            tab: v_429.$t("SystemParams.GB28181Server.PositionReport")
          }
        }, [v_430("a-table", {
          attrs: {
            "row-key": "ID",
            size: "small",
            columns: v_429.positionColumns,
            "data-source": v_429.positionEvents,
            pagination: {
              pageSize: 10
            },
            loading: v_429.eventLoading
          },
          scopedSlots: v_429._u([{
            key: "happenTime",
            fn: function (arg_617) {
              return [v_429._v(v_429._s(v_429.formatTime(arg_617)))];
            }
          }])
        })], 1)], 1)], 1), v_430("a-modal", {
          attrs: {
            title: v_429.channelAnalysisTitle,
            width: 560,
            "mask-closable": !1,
            destroyOnClose: !0
          },
          on: {
            cancel: v_429.closeChannelAnalysis
          },
          model: {
            value: v_429.channelAnalysisVisible,
            callback: function (arg_619) {
              v_429.channelAnalysisVisible = arg_619;
            },
            expression: "channelAnalysisVisible"
          }
        }, [v_430("a-alert", {
          staticStyle: {
            "margin-bottom": "12px"
          },
          attrs: {
            type: "info",
            "show-icon": "",
            message: v_429.$t("SystemParams.GB28181Server.ChannelAnalysisHint")
          }
        }), v_430("a-spin", {
          attrs: {
            spinning: v_429.channelAnalysisLoading
          }
        }, [v_430("div", {
          staticClass: "gb-analysis-row"
        }, [v_430("div", {
          staticClass: "gb-analysis-label"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisModels")))]), v_429.channelAnalysisModels.length ? v_430("a-checkbox-group", {
          staticClass: "gb-analysis-models",
          model: {
            value: v_429.channelAnalysisSelected,
            callback: function (arg_621) {
              v_429.channelAnalysisSelected = arg_621;
            },
            expression: "channelAnalysisSelected"
          }
        }, v_429._l(v_429.channelAnalysisModels, function (arg_623) {
          return v_430("a-checkbox", {
            key: arg_623.name,
            attrs: {
              value: arg_623.name,
              disabled: !arg_623.enabled
            }
          }, [v_429._v(" " + v_429._s(arg_623.name) + " "), arg_623.enabled ? v_429._e() : v_430("span", {
            staticClass: "gb-analysis-model-disabled"
          }, [v_429._v("(" + v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisModelDisabled")) + ")")])]);
        }), 1) : v_430("div", {
          staticClass: "gb-analysis-empty"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisNoModels")))])], 1), v_430("div", {
          staticClass: "gb-analysis-row"
        }, [v_430("div", {
          staticClass: "gb-analysis-label"
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisEnabled")))]), v_430("a-switch", {
          attrs: {
            size: "small"
          },
          model: {
            value: v_429.channelAnalysisEnabled,
            callback: function (arg_625) {
              v_429.channelAnalysisEnabled = arg_625;
            },
            expression: "channelAnalysisEnabled"
          }
        })], 1), v_429.channelAnalysisState ? v_430("div", {
          staticClass: "gb-analysis-state"
        }, [v_430("span", [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisCurrent")) + "：")]), v_430("a-tag", {
          staticStyle: {
            "margin-right": "4px"
          },
          attrs: {
            color: v_429.analysisTagColor(v_429.channelAnalysisState)
          }
        }, [v_429._v(v_429._s(v_429.analysisTagLabel(v_429.channelAnalysisState)))]), v_430("span", [v_429._v(v_429._s(v_429.analysisModelsText(v_429.channelAnalysisState)))])], 1) : v_429._e()]), v_430("template", {
          slot: "footer"
        }, [v_429.channelAnalysisConfigured ? v_430("a-popconfirm", {
          attrs: {
            title: v_429.$t("SystemParams.GB28181Server.ChannelAnalysisDeleteConfirm")
          },
          on: {
            confirm: v_429.deleteChannelAnalysis
          }
        }, [v_430("a-button", {
          staticStyle: {
            float: "left"
          },
          attrs: {
            type: "danger",
            loading: v_429.channelAnalysisSaving
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisClear")) + " ")])], 1) : v_429._e(), v_430("a-button", {
          on: {
            click: v_429.closeChannelAnalysis
          }
        }, [v_429._v(v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisCancel")))]), v_430("a-button", {
          attrs: {
            type: "primary",
            loading: v_429.channelAnalysisSaving
          },
          on: {
            click: v_429.saveChannelAnalysis
          }
        }, [v_429._v(" " + v_429._s(v_429.$t("SystemParams.GB28181Server.ChannelAnalysisConfirm")) + " ")])], 1)], 2)], 1);
      }, [], !1, null, "05b41cc1", null));
    arg_2.default = v_17.exports;
  },
  "5a70": function (arg_627, arg_628, arg_629) {
    'use strict';

    arg_629("d47b");
  },
  a590: function (arg_633, arg_634, arg_635) {},
  b384: function (arg_639, arg_640, arg_641) {
    'use strict';

    arg_641("f2f5");
  },
  cb29c: function (arg_645, arg_646, arg_647) {
    'use strict';

    arg_647("a590");
  },
  d47b: function (arg_651, arg_652, arg_653) {},
  e00a: function (arg_657, arg_658, arg_659) {},
  e86c: function (arg_663, arg_664, arg_665) {
    'use strict';

    arg_665("d9e2"), arg_665("14d9"), arg_665("a434"), arg_665("c19f"), arg_665("ace4"), arg_665("2c66"), arg_665("249d"), arg_665("40e9"), arg_665("d3b7"), arg_665("5cc6"), arg_665("907a"), arg_665("9a8c"), arg_665("a975"), arg_665("735e"), arg_665("c1ac"), arg_665("d139"), arg_665("3a7b"), arg_665("986a"), arg_665("1d02"), arg_665("d5d6"), arg_665("82f8"), arg_665("e91f"), arg_665("60bd"), arg_665("5f96"), arg_665("3280"), arg_665("3fcc"), arg_665("ca91"), arg_665("25a1"), arg_665("cd26"), arg_665("3c5d"), arg_665("2954"), arg_665("649e"), arg_665("219c"), arg_665("170b"), arg_665("b39a"), arg_665("6ce5"), arg_665("2834"), arg_665("72f7"), arg_665("4ea1"), arg_665("0643"), arg_665("4e3e"), arg_665("313d"), arg_665("159b"), arg_665("0eb6"), arg_665("b7ef"), arg_665("8bd4");
    var v_666 = arg_665("1d40"),
      v_667 = 160;
    function v_668(arg_683) {
      var v_684 = 0,
        v_685 = arg_683;
      v_685 < 0 ? v_685 = -v_685 : v_684 = 128, v_685 > 32767 && (v_685 = 32767), v_685 >>= 3;
      for (var v_686 = 0, v_687 = 32; v_686 < 7 && v_685 >= v_687;) v_686++, v_687 <<= 1;
      return 85 ^ (v_684 | v_686 << 4 | v_685 >> v_686 + 1 & 15);
    }
    function v_669(arg_693) {
      for (var v_694 = "", v_695 = 0; v_695 < arg_693.length; v_695 += 32768) v_694 += String.fromCharCode.apply(null, arg_693.subarray(v_695, v_695 + 32768));
      return btoa(v_694);
    }
    var v_670 = {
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
          this.releaseAudio(), this.active && (this.active = !1, Object(v_666.W)({
            deviceId: this.deviceId
          }).catch(function () {}));
        },
        methods: {
          payloadOf: function (arg_699) {
            return arg_699 && void 0 !== arg_699.data ? arg_699.data : arg_699;
          },
          releaseAudio: function () {
            if (this.processor) {
              try {
                this.processor.disconnect();
              } catch (v_703) {}
              this.processor.onaudioprocess = null, this.processor = null;
            }
            if (this.source) {
              try {
                this.source.disconnect();
              } catch (v_705) {}
              this.source = null;
            }
            if (this.stream && (this.stream.getTracks().forEach(function (arg_707) {
              try {
                arg_707.stop();
              } catch (v_709) {}
            }), this.stream = null), this.audioContext) {
              var v_701 = this.audioContext;
              this.audioContext = null, v_701.close && v_701.close().catch(function () {});
            }
            this.frame = [], this.queue = [], this.sending = !1, this.resamplePos = 0, this.failCount = 0;
          },
          startTalk: function () {
            var v_711 = this;
            !this.deviceId || this.starting || this.active || (this.error = "", navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? (this.starting = !0, navigator.mediaDevices.getUserMedia({
              audio: {
                channelCount: 1,
                echoCancellation: !0,
                noiseSuppression: !0,
                autoGainControl: !0
              }
            }).then(function (arg_713) {
              return v_711.stream = arg_713, Object(v_666.V)({
                deviceId: v_711.deviceId,
                mode: v_711.talkMode
              }).then(function (arg_715) {
                var v_716 = v_711.payloadOf(arg_715);
                if (v_716 && 0 !== v_716.code) throw new Error(v_716.msg || v_716.result || "start talk failed");
                return arg_713;
              });
            }).then(function (arg_719) {
              var v_720 = window.AudioContext || window.webkitAudioContext;
              if (!v_720) throw new Error("AudioContext unsupported");
              var v_721 = new v_720();
              v_711.audioContext = v_721, v_711.source = v_721.createMediaStreamSource(arg_719), v_711.processor = v_721.createScriptProcessor(1024, 1, 1), v_711.processor.onaudioprocess = v_711.onAudioProcess, v_711.source.connect(v_711.processor), v_711.processor.connect(v_721.destination), v_711.active = !0, v_711.starting = !1, v_711.$emit("change", !0);
            }).catch(function (arg_725) {
              v_711.releaseAudio(), v_711.starting = !1, v_711.active = !1, v_711.error = arg_725 && arg_725.message || v_711.$t("SystemParams.GB28181Server.TalkStartFailed");
            })) : this.error = this.$t("SystemParams.GB28181Server.TalkMicDenied"));
          },
          onAudioProcess: function (arg_727) {
            if (this.active) {
              var v_728 = arg_727.inputBuffer.getChannelData(0);
              if (v_728 && v_728.length && this.audioContext) {
                for (var v_729 = (this.audioContext.sampleRate || 44100) / 8000, v_730 = this.resamplePos; v_730 < v_728.length;) {
                  var v_731 = Math.floor(v_730),
                    v_732 = v_730 - v_731,
                    v_733 = v_728[v_731] || 0,
                    v_734 = void 0 !== v_728[v_731 + 1] ? v_728[v_731 + 1] : v_733;
                  if (this.frame.push(Math.max(-1, Math.min(1, v_733 + (v_734 - v_733) * v_732))), this.frame.length >= v_667) {
                    var v_735 = this.frame.splice(0, v_667);
                    this.queue.length >= 5 && this.queue.shift(), this.queue.push(v_735), this.flushQueue();
                  }
                  v_730 += v_729;
                }
                this.resamplePos = v_730 - v_728.length;
              }
            }
          },
          flushQueue: function () {
            var v_745 = this;
            if (!this.sending && this.active && this.queue.length) {
              for (var v_746 = this.queue.shift(), v_747 = new Uint8Array(v_667), v_748 = 0; v_748 < v_667; v_748++) v_747[v_748] = v_668(Math.round(32767 * v_746[v_748]));
              this.sending = !0, Object(v_666.J)({
                deviceId: this.deviceId,
                data: v_669(v_747)
              }).then(function (arg_753) {
                var v_754 = v_745.payloadOf(arg_753);
                v_754 && 0 === v_754.code ? v_745.failCount = 0 : v_745.failCount++;
              }).catch(function () {
                v_745.failCount++;
              }).finally(function () {
                v_745.sending = !1, v_745.active && v_745.queue.length && v_745.flushQueue();
              });
            }
          },
          stopTalk: function (arg_757) {
            if (this.active || this.starting) {
              this.active = !1, this.releaseAudio();
              var v_758 = this.deviceId;
              v_758 && !0 !== arg_757 && (Object(v_666.W)({
                deviceId: v_758
              }).catch(function () {}), this.$emit("change", !1));
            }
          }
        }
      },
      v_671 = (arg_665("5a70"), arg_665("2877")),
      v_672 = Object(v_671.a)(v_670, function () {
        var v_761 = this,
          v_762 = v_761._self._c;
        return v_762("div", {
          staticClass: "gb-talk-panel",
          class: {
            "gb-talk-panel-compact": v_761.compact
          }
        }, [v_762("div", {
          staticClass: "gb-talk-toolbar"
        }, [v_762("strong", [v_761._v(v_761._s(v_761.$t("SystemParams.GB28181Server.TalkControl")))]), v_762("span", {
          staticClass: "gb-talk-target",
          attrs: {
            title: v_761.deviceId
          }
        }, [v_761._v(v_761._s(v_761.deviceId))]), v_762("a-select", {
          staticStyle: {
            width: "120px"
          },
          attrs: {
            size: "small",
            disabled: v_761.active || v_761.starting
          },
          model: {
            value: v_761.talkMode,
            callback: function (arg_765) {
              v_761.talkMode = arg_765;
            },
            expression: "talkMode"
          }
        }, [v_762("a-select-option", {
          attrs: {
            value: "talk"
          }
        }, [v_761._v(v_761._s(v_761.$t("SystemParams.GB28181Server.TalkModeTalk")))]), v_762("a-select-option", {
          attrs: {
            value: "broadcast"
          }
        }, [v_761._v(v_761._s(v_761.$t("SystemParams.GB28181Server.TalkModeBroadcast")))])], 1), v_761.active ? v_762("a-button", {
          attrs: {
            size: "small",
            type: "danger"
          },
          on: {
            click: function (arg_767) {
              return v_761.stopTalk(!1);
            }
          }
        }, [v_761._v(" " + v_761._s(v_761.$t("SystemParams.GB28181Server.TalkStop")) + " ")]) : v_762("a-button", {
          attrs: {
            size: "small",
            type: "primary",
            loading: v_761.starting
          },
          on: {
            click: v_761.startTalk
          }
        }, [v_761._v(" " + v_761._s(v_761.$t("SystemParams.GB28181Server.TalkStart")) + " ")]), v_762("span", {
          staticClass: "gb-talk-state",
          class: {
            "gb-talk-state-active": v_761.active
          }
        }, [v_761._v(" " + v_761._s(v_761.active ? v_761.$t("SystemParams.GB28181Server.TalkActive") : v_761.$t("SystemParams.GB28181Server.TalkIdle")) + " ")])], 1), v_761.error ? v_762("div", {
          staticClass: "gb-talk-error"
        }, [v_761._v(v_761._s(v_761.error))]) : v_761._e(), v_762("div", {
          staticClass: "gb-talk-tip"
        }, [v_761._v(v_761._s(v_761.$t("SystemParams.GB28181Server.TalkTip")))])]);
      }, [], !1, null, "3a07f211", null);
    arg_664.a = v_672.exports;
  },
  f2f5: function (arg_769, arg_770, arg_771) {},
  fe87: function (arg_775, arg_776, arg_777) {
    'use strict';

    arg_777("e00a");
  }
}]);