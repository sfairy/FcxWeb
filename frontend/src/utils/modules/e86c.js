// External webpack module e86c (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 1 source files (e.g. components/video/GB28181DeviceManager.vue); deleting it breaks the build.
import * as module_666 from "@/constants/modules/1d40";
import * as module_671 from "@/utils/modules/2877";
var local667 = 160;
function fn668(param683) {
  var local684 = 0,
    local685 = param683;
  local685 < 0 ? local685 = -local685 : local684 = 128;
  local685 > 32767 && (local685 = 32767);
  local685 >>= 3;
  for (var local686 = 0, local687 = 32; local686 < 7 && local685 >= local687;) {
    local686++;
    local687 <<= 1;
  }
  return 85 ^ (local684 | local686 << 4 | local685 >> local686 + 1 & 15);
}
function fn669(param693) {
  for (var local694 = "", local695 = 0; local695 < param693.length; local695 += 32768) local694 += String.fromCharCode.apply(null, param693.subarray(local695, local695 + 32768));
  return btoa(local694);
}
var record670 = {
    name: "GB28181TalkPanel",
    props: {
      deviceId: {
        type: String,
        default: ""
      },
      compact: {
        type: Boolean,
        default: false
      }
    },
    data: function () {
      return {
        talkMode: "talk",
        active: false,
        starting: false,
        error: "",
        audioContext: null,
        processor: null,
        stream: null,
        source: null,
        resamplePos: 0,
        frame: [],
        queue: [],
        sending: false,
        failCount: 0
      };
    },
    destroyed: function () {
      this.releaseAudio();
      this.active && (this.active = false, module_666.W({
        deviceId: this.deviceId
      }).catch(function () {}));
    },
    methods: {
      payloadOf: function (param699) {
        return param699 && void 0 !== param699.data ? param699.data : param699;
      },
      releaseAudio: function () {
        if (this.processor) {
          try {
            this.processor.disconnect();
          } catch (local703) {}
          this.processor.onaudioprocess = null;
          this.processor = null;
        }
        if (this.source) {
          try {
            this.source.disconnect();
          } catch (local705) {}
          this.source = null;
        }
        if (this.stream && (this.stream.getTracks().forEach(function (param707) {
          try {
            param707.stop();
          } catch (local709) {}
        }), this.stream = null), this.audioContext) {
          var local701 = this.audioContext;
          this.audioContext = null;
          local701.close && local701.close().catch(function () {});
        }
        this.frame = [];
        this.queue = [];
        this.sending = false;
        this.resamplePos = 0;
        this.failCount = 0;
      },
      startTalk: function () {
        var vm711 = this;
        !this.deviceId || this.starting || this.active || (this.error = "", navigator.mediaDevices && navigator.mediaDevices.getUserMedia ? (this.starting = true, navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        }).then(function (param713) {
          return vm711.stream = param713, module_666.V({
            deviceId: vm711.deviceId,
            mode: vm711.talkMode
          }).then(function (param715) {
            var local716 = vm711.payloadOf(param715);
            if (local716 && local716.code !== 0) throw new Error(local716.msg || local716.result || "start talk failed");
            return param713;
          });
        }).then(function (param719) {
          var local720 = window.AudioContext || window.webkitAudioContext;
          if (!local720) throw new Error("AudioContext unsupported");
          var instance721 = new local720();
          vm711.audioContext = instance721;
          vm711.source = instance721.createMediaStreamSource(param719);
          vm711.processor = instance721.createScriptProcessor(1024, 1, 1);
          vm711.processor.onaudioprocess = vm711.onAudioProcess;
          vm711.source.connect(vm711.processor);
          vm711.processor.connect(instance721.destination);
          vm711.active = true;
          vm711.starting = false;
          vm711.$emit("change", true);
        }).catch(function (param725) {
          vm711.releaseAudio();
          vm711.starting = false;
          vm711.active = false;
          vm711.error = param725 && param725.message || vm711.$t("SystemParams.GB28181Server.TalkStartFailed");
        })) : this.error = this.$t("SystemParams.GB28181Server.TalkMicDenied"));
      },
      onAudioProcess: function (param727) {
        if (this.active) {
          var local728 = param727.inputBuffer.getChannelData(0);
          if (local728 && local728.length && this.audioContext) {
            for (var local729 = (this.audioContext.sampleRate || 44100) / 8000, local730 = this.resamplePos; local730 < local728.length;) {
              var local731 = Math.floor(local730),
                local732 = local730 - local731,
                local733 = local728[local731] || 0,
                local734 = void 0 !== local728[local731 + 1] ? local728[local731 + 1] : local733;
              if (this.frame.push(Math.max(-1, Math.min(1, local733 + (local734 - local733) * local732))), this.frame.length >= local667) {
                var local735 = this.frame.splice(0, local667);
                this.queue.length >= 5 && this.queue.shift();
                this.queue.push(local735);
                this.flushQueue();
              }
              local730 += local729;
            }
            this.resamplePos = local730 - local728.length;
          }
        }
      },
      flushQueue: function () {
        var vm745 = this;
        if (!this.sending && this.active && this.queue.length) {
          for (var local746 = this.queue.shift(), instance747 = new Uint8Array(local667), local748 = 0; local748 < local667; local748++) instance747[local748] = fn668(Math.round(32767 * local746[local748]));
          this.sending = true;
          module_666.J({
            deviceId: this.deviceId,
            data: fn669(instance747)
          }).then(function (param753) {
            var local754 = vm745.payloadOf(param753);
            local754 && local754.code === 0 ? vm745.failCount = 0 : vm745.failCount++;
          }).catch(function () {
            vm745.failCount++;
          }).finally(function () {
            vm745.sending = false;
            vm745.active && vm745.queue.length && vm745.flushQueue();
          });
        }
      },
      stopTalk: function (param757) {
        if (this.active || this.starting) {
          this.active = false;
          this.releaseAudio();
          var local758 = this.deviceId;
          local758 && true !== param757 && (module_666.W({
            deviceId: local758
          }).catch(function () {}), this.$emit("change", false));
        }
      }
    }
  },
  local672 = module_671.a(record670, function () {
    var vm761 = this,
      local762 = vm761._self._c;
    return local762("div", {
      staticClass: "gb-talk-panel",
      class: {
        "gb-talk-panel-compact": vm761.compact
      }
    }, [local762("div", {
      staticClass: "gb-talk-toolbar"
    }, [local762("strong", [vm761._v(vm761._s(vm761.$t("SystemParams.GB28181Server.TalkControl")))]), local762("span", {
      staticClass: "gb-talk-target",
      attrs: {
        title: vm761.deviceId
      }
    }, [vm761._v(vm761._s(vm761.deviceId))]), local762("a-select", {
      staticStyle: {
        width: "120px"
      },
      attrs: {
        size: "small",
        disabled: vm761.active || vm761.starting
      },
      model: {
        value: vm761.talkMode,
        callback: function (param765) {
          vm761.talkMode = param765;
        },
        expression: "talkMode"
      }
    }, [local762("a-select-option", {
      attrs: {
        value: "talk"
      }
    }, [vm761._v(vm761._s(vm761.$t("SystemParams.GB28181Server.TalkModeTalk")))]), local762("a-select-option", {
      attrs: {
        value: "broadcast"
      }
    }, [vm761._v(vm761._s(vm761.$t("SystemParams.GB28181Server.TalkModeBroadcast")))])], 1), vm761.active ? local762("a-button", {
      attrs: {
        size: "small",
        type: "danger"
      },
      on: {
        click: function (param767) {
          return vm761.stopTalk(false);
        }
      }
    }, [vm761._v(" " + vm761._s(vm761.$t("SystemParams.GB28181Server.TalkStop")) + " ")]) : local762("a-button", {
      attrs: {
        size: "small",
        type: "primary",
        loading: vm761.starting
      },
      on: {
        click: vm761.startTalk
      }
    }, [vm761._v(" " + vm761._s(vm761.$t("SystemParams.GB28181Server.TalkStart")) + " ")]), local762("span", {
      staticClass: "gb-talk-state",
      class: {
        "gb-talk-state-active": vm761.active
      }
    }, [vm761._v(" " + vm761._s(vm761.active ? vm761.$t("SystemParams.GB28181Server.TalkActive") : vm761.$t("SystemParams.GB28181Server.TalkIdle")) + " ")])], 1), vm761.error ? local762("div", {
      staticClass: "gb-talk-error"
    }, [vm761._v(vm761._s(vm761.error))]) : vm761._e(), local762("div", {
      staticClass: "gb-talk-tip"
    }, [vm761._v(vm761._s(vm761.$t("SystemParams.GB28181Server.TalkTip")))])]);
  }, [], false, null, "3a07f211", null);
export default local672.exports;
