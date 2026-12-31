(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-5a871558"], {
  "596c": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("498a");
    var v_4 = arg_3("c7eb"),
      v_5 = arg_3("1da1"),
      v_6 = (arg_3("d9e2"), arg_3("a9e3"), arg_3("7424")),
      v_7 = arg_3("b775");
    function v_8() {
      return v_9.apply(this, arguments);
    }
    function v_9() {
      return (v_9 = Object(v_5.a)(Object(v_4.a)().mark(function v_35() {
        return Object(v_4.a)().wrap(function (arg_37) {
          for (;;) switch (arg_37.prev = arg_37.next) {
            case 0:
              return arg_37.abrupt("return", Object(v_7.g)(v_6.REDUNDANCYSTATUS, v_7.b.GET, {}));
            case 1:
            case "end":
              return arg_37.stop();
          }
        }, v_35);
      }))).apply(this, arguments);
    }
    function v_10() {
      return v_11.apply(this, arguments);
    }
    function v_11() {
      return (v_11 = Object(v_5.a)(Object(v_4.a)().mark(function v_39() {
        return Object(v_4.a)().wrap(function (arg_41) {
          for (;;) switch (arg_41.prev = arg_41.next) {
            case 0:
              return arg_41.abrupt("return", Object(v_7.g)(v_6.REDUNDANCYSWITCHOVER, v_7.b.POST, {}));
            case 1:
            case "end":
              return arg_41.stop();
          }
        }, v_39);
      }))).apply(this, arguments);
    }
    function v_12(arg_43) {
      return v_13.apply(this, arguments);
    }
    function v_13() {
      return (v_13 = Object(v_5.a)(Object(v_4.a)().mark(function v_46(arg_45) {
        return Object(v_4.a)().wrap(function (arg_49) {
          for (;;) switch (arg_49.prev = arg_49.next) {
            case 0:
              return arg_49.abrupt("return", Object(v_7.g)(v_6.REDUNDANCYCONFIG, v_7.b.POST, arg_45, {
                headers: {
                  "Content-Type": "application/json"
                }
              }));
            case 1:
            case "end":
              return arg_49.stop();
          }
        }, v_46);
      }))).apply(this, arguments);
    }
    var v_14 = {
        name: "RedundancySettings",
        data: function () {
          var v_51 = this,
            v_52 = function (arg_55, arg_56, arg_57) {
              Number(arg_56) > 0 ? arg_57() : arg_57(new Error(v_51.$t("redundancy.positiveRequired")));
            };
          return {
            loading: !1,
            saving: !1,
            switching: !1,
            refreshTimer: null,
            form: {
              enabled: !0,
              mode: "primary",
              level: "cold",
              failover_timeout_ms: 10000,
              connection_wait_ms: 10000,
              recovery_mode: "auto",
              primary_address: "",
              primary_port: 8081,
              heartbeat_interval_ms: 1000,
              heartbeat_timeout_ms: 3000,
              heartbeat_failure_limit: 3,
              http_connection_timeout_ms: 10000
            },
            status: {},
            formLayout: {
              labelCol: {
                xs: {
                  span: 24
                },
                sm: {
                  span: 9
                }
              },
              wrapperCol: {
                xs: {
                  span: 24
                },
                sm: {
                  span: 15
                }
              }
            },
            rules: {
              mode: [{
                required: !0,
                message: this.$t("redundancy.modeRequired"),
                trigger: "change"
              }],
              primary_address: [{
                required: !0,
                message: this.$t("redundancy.addressRequired"),
                trigger: "blur"
              }],
              primary_port: [{
                validator: v_52,
                trigger: "change"
              }],
              failover_timeout_ms: [{
                validator: v_52,
                trigger: "change"
              }],
              connection_wait_ms: [{
                validator: v_52,
                trigger: "change"
              }],
              heartbeat_interval_ms: [{
                validator: v_52,
                trigger: "change"
              }],
              heartbeat_timeout_ms: [{
                validator: v_52,
                trigger: "change"
              }],
              heartbeat_failure_limit: [{
                validator: v_52,
                trigger: "change"
              }],
              http_connection_timeout_ms: [{
                validator: v_52,
                trigger: "change"
              }]
            }
          };
        },
        created: function () {
          this.startRefresh();
        },
        activated: function () {
          this.startRefresh();
        },
        deactivated: function () {
          this.stopRefresh();
        },
        beforeDestroy: function () {
          this.stopRefresh();
        },
        beforeRouteLeave: function (arg_61, arg_62, arg_63) {
          this.stopRefresh(), arg_63();
        },
        methods: {
          startRefresh: function () {
            var v_67 = this;
            null === this.refreshTimer && (this.loadStatus(), this.refreshTimer = window.setInterval(function () {
              return v_67.loadStatus(!1);
            }, 3000));
          },
          stopRefresh: function () {
            null !== this.refreshTimer && (window.clearInterval(this.refreshTimer), this.refreshTimer = null);
          },
          loadStatus: function () {
            var v_69 = arguments,
              v_70 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_73() {
              var v_74, v_75;
              return Object(v_4.a)().wrap(function (arg_79) {
                for (;;) switch (arg_79.prev = arg_79.next) {
                  case 0:
                    if (v_74 = !(v_69.length > 0 && void 0 !== v_69[0]) || v_69[0], !v_70.loading) {
                      arg_79.next = 3;
                      break;
                    }
                    return arg_79.abrupt("return");
                  case 3:
                    return v_70.loading = v_74, arg_79.prev = 4, arg_79.next = 7, v_8();
                  case 7:
                    v_75 = arg_79.sent, v_70.status = v_75.data || {}, v_70.status.config && v_74 && (v_70.form = Object.assign({
                      enabled: !0,
                      mode: "primary",
                      level: "cold",
                      failover_timeout_ms: 10000,
                      connection_wait_ms: 10000,
                      recovery_mode: "auto",
                      primary_address: "",
                      primary_port: 8081,
                      heartbeat_interval_ms: 1000,
                      heartbeat_timeout_ms: 3000,
                      heartbeat_failure_limit: 3,
                      http_connection_timeout_ms: 10000
                    }, v_70.status.config, {
                      enabled: !0
                    })), arg_79.next = 15;
                    break;
                  case 12:
                    arg_79.prev = 12, arg_79.t0 = arg_79.catch(4), v_74 && v_70.$message.error(v_70.$t("redundancy.loadFailed"));
                  case 15:
                    return arg_79.prev = 15, v_70.loading = !1, arg_79.finish(15);
                  case 18:
                  case "end":
                    return arg_79.stop();
                }
              }, v_73, null, [[4, 12, 15, 18]]);
            }))();
          },
          saveConfig: function () {
            var v_81 = this;
            this.$refs.form.validate(function () {
              var v_83 = Object(v_5.a)(Object(v_4.a)().mark(function v_86(arg_85) {
                var v_87;
                return Object(v_4.a)().wrap(function (arg_91) {
                  for (;;) switch (arg_91.prev = arg_91.next) {
                    case 0:
                      if (arg_85) {
                        arg_91.next = 2;
                        break;
                      }
                      return arg_91.abrupt("return");
                    case 2:
                      return v_81.saving = !0, arg_91.prev = 3, arg_91.next = 6, v_12(v_81.form);
                    case 6:
                      if ((v_87 = arg_91.sent).data && 0 === v_87.data.code) {
                        arg_91.next = 9;
                        break;
                      }
                      throw new Error("save failed");
                    case 9:
                      v_81.$message.success(v_81.$t("redundancy.saveSuccess")), arg_91.next = 15;
                      break;
                    case 12:
                      arg_91.prev = 12, arg_91.t0 = arg_91.catch(3), v_81.$message.error(v_81.$t("redundancy.saveFailed"));
                    case 15:
                      return arg_91.prev = 15, v_81.saving = !1, arg_91.finish(15);
                    case 18:
                    case "end":
                      return arg_91.stop();
                  }
                }, v_86, null, [[3, 12, 15, 18]]);
              }));
              return function (arg_93) {
                return v_83.apply(this, arguments);
              };
            }());
          },
          switchRole: function () {
            var v_95 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_97() {
              var v_98;
              return Object(v_4.a)().wrap(function (arg_101) {
                for (;;) switch (arg_101.prev = arg_101.next) {
                  case 0:
                    return v_95.switching = !0, arg_101.prev = 1, arg_101.next = 4, v_10();
                  case 4:
                    if ((v_98 = arg_101.sent).data && 0 === v_98.data.code) {
                      arg_101.next = 7;
                      break;
                    }
                    throw new Error("switch failed");
                  case 7:
                    return arg_101.next = 9, v_95.loadStatus(!1);
                  case 9:
                    arg_101.next = 14;
                    break;
                  case 11:
                    arg_101.prev = 11, arg_101.t0 = arg_101.catch(1), v_95.$message.error(v_95.$t("redundancy.switchoverFailed"));
                  case 14:
                    return arg_101.prev = 14, v_95.switching = !1, arg_101.finish(14);
                  case 17:
                  case "end":
                    return arg_101.stop();
                }
              }, v_97, null, [[1, 11, 14, 17]]);
            }))();
          },
          statusClass: function (arg_103) {
            return "Running" === arg_103 || "Connected" === arg_103 ? "status-ok" : "status-muted";
          }
        }
      },
      v_15 = v_14,
      v_16 = (arg_3("75e4"), arg_3("2877")),
      v_17 = Object(v_16.a)(v_15, function () {
        var v_105 = this,
          v_106 = v_105._self._c;
        return v_106("section", {
          staticClass: "redundancy-page"
        }, [v_106("div", {
          staticClass: "page-actions"
        }, [v_106("a-button", {
          attrs: {
            icon: "reload",
            loading: v_105.loading
          },
          on: {
            click: v_105.loadStatus
          }
        }, [v_105._v(" " + v_105._s(v_105.$t("redundancy.refresh")) + " ")]), v_106("a-button", {
          attrs: {
            type: "primary",
            icon: "save",
            loading: v_105.saving
          },
          on: {
            click: v_105.saveConfig
          }
        }, [v_105._v(" " + v_105._s(v_105.$t("redundancy.save")) + " ")])], 1), v_106("a-form-model", v_105._b({
          ref: "form",
          staticClass: "settings-form",
          attrs: {
            model: v_105.form,
            rules: v_105.rules
          }
        }, "a-form-model", v_105.formLayout, !1), [v_106("div", {
          staticClass: "settings-section"
        }, [v_106("h2", [v_105._v(v_105._s(v_105.$t("redundancy.modeSection")))]), v_106("div", {
          staticClass: "section-content"
        }, [v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.mode"),
            prop: "mode"
          }
        }, [v_106("a-select", {
          model: {
            value: v_105.form.mode,
            callback: function (arg_109) {
              v_105.$set(v_105.form, "mode", arg_109);
            },
            expression: "form.mode"
          }
        }, [v_106("a-select-option", {
          attrs: {
            value: "primary"
          }
        }, [v_105._v(v_105._s(v_105.$t("redundancy.primaryServer")))]), v_106("a-select-option", {
          attrs: {
            value: "backup"
          }
        }, [v_105._v(v_105._s(v_105.$t("redundancy.backupServer")))])], 1)], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.failoverTimeout"),
            prop: "failover_timeout_ms"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 1000,
            step: 1000
          },
          model: {
            value: v_105.form.failover_timeout_ms,
            callback: function (arg_111) {
              v_105.$set(v_105.form, "failover_timeout_ms", arg_111);
            },
            expression: "form.failover_timeout_ms"
          }
        })], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.connectionWait"),
            prop: "connection_wait_ms"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 1000,
            step: 1000
          },
          model: {
            value: v_105.form.connection_wait_ms,
            callback: function (arg_113) {
              v_105.$set(v_105.form, "connection_wait_ms", arg_113);
            },
            expression: "form.connection_wait_ms"
          }
        })], 1)], 1)]), "primary" === v_105.form.mode ? v_106("div", {
          staticClass: "settings-section"
        }, [v_106("h2", [v_105._v(v_105._s(v_105.$t("redundancy.primaryConfig")))]), v_106("div", {
          staticClass: "section-content inline-action"
        }, [v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.recoveryMode"),
            prop: "recovery_mode"
          }
        }, [v_106("a-select", {
          model: {
            value: v_105.form.recovery_mode,
            callback: function (arg_115) {
              v_105.$set(v_105.form, "recovery_mode", arg_115);
            },
            expression: "form.recovery_mode"
          }
        }, [v_106("a-select-option", {
          attrs: {
            value: "auto"
          }
        }, [v_105._v(v_105._s(v_105.$t("redundancy.automatic")))]), v_106("a-select-option", {
          attrs: {
            value: "manual"
          }
        }, [v_105._v(v_105._s(v_105.$t("redundancy.manual")))])], 1)], 1), v_106("a-button", {
          staticClass: "switch-button",
          attrs: {
            disabled: "manual" !== v_105.form.recovery_mode,
            loading: v_105.switching
          },
          on: {
            click: v_105.switchRole
          }
        }, [v_105._v(" " + v_105._s(v_105.$t("redundancy.switchover")) + " ")])], 1)]) : v_106("div", {
          staticClass: "settings-section"
        }, [v_106("h2", [v_105._v(v_105._s(v_105.$t("redundancy.backupConfig")))]), v_106("div", {
          staticClass: "section-content"
        }, [v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.primaryAddress"),
            prop: "primary_address"
          }
        }, [v_106("a-input", {
          attrs: {
            placeholder: v_105.$t("redundancy.addressPlaceholder")
          },
          model: {
            value: v_105.form.primary_address,
            callback: function (arg_117) {
              v_105.$set(v_105.form, "primary_address", "string" == typeof arg_117 ? arg_117.trim() : arg_117);
            },
            expression: "form.primary_address"
          }
        })], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.primaryPort"),
            prop: "primary_port"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 1,
            max: 65535
          },
          model: {
            value: v_105.form.primary_port,
            callback: function (arg_119) {
              v_105.$set(v_105.form, "primary_port", arg_119);
            },
            expression: "form.primary_port"
          }
        })], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.heartbeatInterval"),
            prop: "heartbeat_interval_ms"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 100,
            step: 100
          },
          model: {
            value: v_105.form.heartbeat_interval_ms,
            callback: function (arg_121) {
              v_105.$set(v_105.form, "heartbeat_interval_ms", arg_121);
            },
            expression: "form.heartbeat_interval_ms"
          }
        })], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.heartbeatTimeout"),
            prop: "heartbeat_timeout_ms"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 100,
            step: 100
          },
          model: {
            value: v_105.form.heartbeat_timeout_ms,
            callback: function (arg_123) {
              v_105.$set(v_105.form, "heartbeat_timeout_ms", arg_123);
            },
            expression: "form.heartbeat_timeout_ms"
          }
        })], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.failureLimit"),
            prop: "heartbeat_failure_limit"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 1
          },
          model: {
            value: v_105.form.heartbeat_failure_limit,
            callback: function (arg_125) {
              v_105.$set(v_105.form, "heartbeat_failure_limit", arg_125);
            },
            expression: "form.heartbeat_failure_limit"
          }
        })], 1), v_106("a-form-model-item", {
          attrs: {
            label: v_105.$t("redundancy.httpTimeout"),
            prop: "http_connection_timeout_ms"
          }
        }, [v_106("a-input-number", {
          attrs: {
            min: 100,
            step: 100
          },
          model: {
            value: v_105.form.http_connection_timeout_ms,
            callback: function (arg_127) {
              v_105.$set(v_105.form, "http_connection_timeout_ms", arg_127);
            },
            expression: "form.http_connection_timeout_ms"
          }
        })], 1)], 1)])]), v_106("div", {
          staticClass: "settings-section status-section"
        }, [v_106("h2", [v_105._v(v_105._s(v_105.$t("redundancy.statusSection")))]), v_106("div", {
          staticClass: "status-grid"
        }, [v_106("div", [v_106("span", [v_105._v(v_105._s(v_105.$t("redundancy.currentNodeStatus")) + ":")]), v_106("strong", {
          class: v_105.statusClass(v_105.status.current_node_status)
        }, [v_105._v(v_105._s(v_105.status.current_node_status || "-"))])]), v_106("div", [v_106("span", [v_105._v(v_105._s(v_105.$t("redundancy.redundantNodeStatus")) + ":")]), v_106("strong", {
          class: v_105.statusClass(v_105.status.redundant_node_status)
        }, [v_105._v(v_105._s(v_105.status.redundant_node_status || "-"))])])])])], 1);
      }, [], !1, null, "86639b9e", null);
    arg_2.default = v_17.exports;
  },
  "73d5": function (arg_129, arg_130, arg_131) {},
  "75e4": function (arg_135, arg_136, arg_137) {
    'use strict';

    arg_137("73d5");
  }
}]);