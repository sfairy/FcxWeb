// External webpack module b6fc (id referenced by recovered chunks; definition absent from all 149 chunks).
// Evidence: docs/analysis/module-destinations.json records sourceMeta.chunk = "external" and no
// frontend/analysis/deobf/chunk-*.js defines it; frontend-modules.json lists it under external_modules.
// Its definition lives in the entry bundles static/js/app.d566ded2.js / static/js/vendor.95dcf79f.js
// (referenced by 原项目/views/index.html), which are not present under 原项目/static/js.
// Statically imported by 3 source files (e.g. components/report/CustomReportList.vue, views/customReport/index.vue, views/customReportDesigner/index.vue); deleting it breaks the build.
import * as module_614 from "@/constants/modules/5530";
import * as module_615 from "@/utils/runtime/c7eb";
import * as module_616 from "@/utils/runtime/1da1";
import * as module_617 from "@/api/services/41b1";
import * as module_619 from "@/utils/modules/2877";
var record618 = {
    name: "CustomReportDataSourceManager",
    data: function () {
      return {
        visible: false,
        formVisible: false,
        loading: false,
        saving: false,
        testing: false,
        sources: [],
        drivers: [],
        draft: {
          name: "",
          driver: "mysql",
          version: "2",
          host: "",
          port: "",
          database: "",
          schema: "",
          username: "",
          password: "",
          filePath: "",
          enabled: true
        },
        editingUuid: "",
        testState: "",
        testMessage: ""
      };
    },
    computed: {
      columns: function () {
        return [{
          title: this.$t("customReport.dataSourceName"),
          dataIndex: "name",
          key: "name"
        }, {
          title: this.$t("customReport.dataSourceType"),
          dataIndex: "driver",
          key: "driver",
          scopedSlots: {
            customRender: "driver"
          },
          width: 120
        }, {
          title: this.$t("customReport.dataSourceEndpoint"),
          key: "endpoint",
          scopedSlots: {
            customRender: "endpoint"
          }
        }, {
          title: this.$t("customReport.dataSourceStatus"),
          dataIndex: "enabled",
          key: "enabled",
          scopedSlots: {
            customRender: "enabled"
          },
          width: 90
        }, {
          title: this.$t("customReport.operation"),
          key: "actions",
          scopedSlots: {
            customRender: "actions"
          },
          width: 145
        }];
      }
    },
    methods: {
      open: function () {
        var vm631 = this;
        return module_616.a(module_615.a().mark(function fn633() {
          return module_615.a().wrap(function (param635) {
            for (;;) switch (param635.prev = param635.next) {
              case 0:
                return vm631.visible = true, param635.next = 3, vm631.load();
              case 3:
              case "end":
                return param635.stop();
            }
          }, fn633);
        }))();
      },
      close: function () {
        this.visible = false;
        this.formVisible = false;
      },
      load: function () {
        var vm637 = this;
        return module_616.a(module_615.a().mark(function fn639() {
          var local640, local641;
          return module_615.a().wrap(function (param645) {
            for (;;) switch (param645.prev = param645.next) {
              case 0:
                return vm637.loading = true, param645.prev = 1, param645.next = 4, module_617.u();
              case 4:
                if (local640 = param645.sent, (local641 = local640 && local640.data) && Number(local641.code) === 0) {
                  param645.next = 8;
                  break;
                }
                throw new Error(local641 && local641.error ? local641.error : vm637.$t("customReport.operationFailed"));
              case 8:
                vm637.sources = Array.isArray(local641.sources) ? local641.sources : [];
                vm637.drivers = Array.isArray(local641.drivers) ? local641.drivers : [];
                param645.next = 15;
                break;
              case 12:
                param645.prev = 12;
                param645.t0 = param645.catch(1);
                vm637.$message.error(param645.t0.message || vm637.$t("customReport.operationFailed"));
              case 15:
                return param645.prev = 15, vm637.loading = false, param645.finish(15);
              case 18:
              case "end":
                return param645.stop();
            }
          }, fn639, null, [[1, 12, 15, 18]]);
        }))();
      },
      openCreate: function () {
        this.editingUuid = "";
        this.draft = {
          name: "",
          driver: "mysql",
          version: "2",
          host: "",
          port: "",
          database: "",
          schema: "",
          username: "",
          password: "",
          filePath: "",
          enabled: true
        };
        this.resetTest();
        this.formVisible = true;
      },
      openEdit: function (param647) {
        this.editingUuid = param647.uuid;
        this.draft = module_614.a(module_614.a(module_614.a({}, {
          name: "",
          driver: "mysql",
          version: "2",
          host: "",
          port: "",
          database: "",
          schema: "",
          username: "",
          password: "",
          filePath: "",
          enabled: true
        }), param647), {}, {
          password: ""
        });
        this.resetTest();
        this.formVisible = true;
      },
      changeDriver: function () {
        this.resetTest();
      },
      resetTest: function () {
        this.testState = "";
        this.testMessage = "";
      },
      resetDraft: function () {
        this.formVisible = false;
        this.draft = {
          name: "",
          driver: "mysql",
          version: "2",
          host: "",
          port: "",
          database: "",
          schema: "",
          username: "",
          password: "",
          filePath: "",
          enabled: true
        };
        this.editingUuid = "";
        this.resetTest();
      },
      payload: function () {
        return module_614.a(module_614.a({}, this.draft), {}, {
          uuid: this.editingUuid
        });
      },
      defaultPort: function (param649, param650) {
        return "influxdb" === param649 ? "3" === param650 ? "8181" : "8086" : {
          mysql: "3306",
          postgres: "5432",
          sqlserver: "1433",
          clickhouse: "9000",
          taos: "6041"
        }[param649] || "";
      },
      validate: function () {
        if (!this.draft.name) return this.$t("customReport.dataSourceNameRequired");
        if ("sqlite" === this.draft.driver) {
          if (!this.draft.filePath) return this.$t("customReport.dataSourceFilePathRequired");
        } else {
          if ("influxdb" === this.draft.driver) {
            if (!this.draft.host || !this.draft.database || "3" !== this.draft.version && !this.draft.schema || !this.draft.password && !this.editingUuid) return this.$t("customReport.dataSourceInfluxRequired");
          } else {
            if (!this.draft.host || !this.draft.database) return this.$t("customReport.dataSourceHostDbRequired");
          }
        }
        return "";
      },
      testConnection: function () {
        var vm653 = this;
        return module_616.a(module_615.a().mark(function fn655() {
          var local656, local657, local658;
          return module_615.a().wrap(function (param663) {
            for (;;) switch (param663.prev = param663.next) {
              case 0:
                if (!(local656 = vm653.validate())) {
                  param663.next = 4;
                  break;
                }
                return vm653.$message.warning(local656), param663.abrupt("return");
              case 4:
                return vm653.testing = true, vm653.resetTest(), param663.prev = 6, param663.next = 9, module_617.H(vm653.payload());
              case 9:
                if (local657 = param663.sent, (local658 = local657 && local657.data) && Number(local658.code) === 0) {
                  param663.next = 13;
                  break;
                }
                throw new Error(local658 && local658.error ? local658.error : vm653.$t("customReport.dataSourceTestFailed"));
              case 13:
                vm653.testState = "success";
                vm653.testMessage = vm653.$t("customReport.dataSourceTestSuccess");
                param663.next = 21;
                break;
              case 17:
                param663.prev = 17;
                param663.t0 = param663.catch(6);
                vm653.testState = "error";
                vm653.testMessage = param663.t0.message || vm653.$t("customReport.dataSourceTestFailed");
              case 21:
                return param663.prev = 21, vm653.testing = false, param663.finish(21);
              case 24:
              case "end":
                return param663.stop();
            }
          }, fn655, null, [[6, 17, 21, 24]]);
        }))();
      },
      save: function () {
        var vm665 = this;
        return module_616.a(module_615.a().mark(function fn667() {
          var local668, local669, local670, local671;
          return module_615.a().wrap(function (param677) {
            for (;;) switch (param677.prev = param677.next) {
              case 0:
                if (!(local668 = vm665.validate())) {
                  param677.next = 4;
                  break;
                }
                return vm665.$message.warning(local668), param677.abrupt("return");
              case 4:
                if (vm665.saving = true, param677.prev = 5, local669 = vm665.payload(), !vm665.editingUuid) {
                  param677.next = 13;
                  break;
                }
                return param677.next = 10, module_617.J(vm665.editingUuid, local669);
              case 10:
                param677.t0 = param677.sent;
                param677.next = 16;
                break;
              case 13:
                return param677.next = 15, module_617.b(local669);
              case 15:
                param677.t0 = param677.sent;
              case 16:
                if (local670 = param677.t0, (local671 = local670 && local670.data) && Number(local671.code) === 0) {
                  param677.next = 20;
                  break;
                }
                throw new Error(local671 && local671.error ? local671.error : vm665.$t("customReport.operationFailed"));
              case 20:
                return vm665.$message.success(vm665.$t("customReport.dataSourceSaved")), vm665.resetDraft(), param677.next = 24, vm665.load();
              case 24:
                vm665.$emit("changed");
                param677.next = 30;
                break;
              case 27:
                param677.prev = 27;
                param677.t1 = param677.catch(5);
                vm665.$message.error(param677.t1.message || vm665.$t("customReport.operationFailed"));
              case 30:
                return param677.prev = 30, vm665.saving = false, param677.finish(30);
              case 33:
              case "end":
                return param677.stop();
            }
          }, fn667, null, [[5, 27, 30, 33]]);
        }))();
      },
      remove: function (param679) {
        var vm680 = this;
        return module_616.a(module_615.a().mark(function fn683() {
          var local684, local685;
          return module_615.a().wrap(function (param689) {
            for (;;) switch (param689.prev = param689.next) {
              case 0:
                return param689.prev = 0, param689.next = 3, module_617.f(param679.uuid);
              case 3:
                if (local684 = param689.sent, (local685 = local684 && local684.data) && Number(local685.code) === 0) {
                  param689.next = 7;
                  break;
                }
                throw new Error(local685 && local685.error ? local685.error : vm680.$t("customReport.operationFailed"));
              case 7:
                return vm680.$message.success(vm680.$t("customReport.dataSourceDeleted")), param689.next = 10, vm680.load();
              case 10:
                vm680.$emit("changed");
                param689.next = 16;
                break;
              case 13:
                param689.prev = 13;
                param689.t0 = param689.catch(0);
                vm680.$message.error(param689.t0.message || vm680.$t("customReport.operationFailed"));
              case 16:
              case "end":
                return param689.stop();
            }
          }, fn683, null, [[0, 13]]);
        }))();
      },
      driverLabel: function (param691) {
        var local692 = this.drivers.find(function (param695) {
          return param695.value === param691;
        });
        return local692 ? local692.label : param691;
      },
      endpoint: function (param697) {
        if ("sqlite" === param697.driver) return param697.filePath || "-";
        var local698 = "".concat(param697.host || "-").concat(param697.port ? ":".concat(param697.port) : "");
        return "influxdb" === param697.driver ? "".concat(local698, " / ").concat(param697.schema || "-", " / ").concat(param697.database || "-") : "".concat(local698, " / ").concat(param697.database || "-");
      }
    }
  },
  local620 = module_619.a(record618, function () {
    var vm701 = this,
      local702 = vm701._self._c;
    return local702("div", [local702("a-modal", {
      attrs: {
        title: vm701.$t("customReport.dataSourceManager"),
        footer: null,
        width: "min(820px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        cancel: vm701.close
      },
      model: {
        value: vm701.visible,
        callback: function (param705) {
          vm701.visible = param705;
        },
        expression: "visible"
      }
    }, [local702("div", {
      staticClass: "source-manager-toolbar"
    }, [local702("span", [vm701._v(vm701._s(vm701.$t("customReport.dataSourceDesc")))]), local702("a-button", {
      attrs: {
        type: "primary",
        icon: "plus"
      },
      on: {
        click: vm701.openCreate
      }
    }, [vm701._v(vm701._s(vm701.$t("customReport.dataSourceNew")))])], 1), local702("a-table", {
      attrs: {
        size: "small",
        "row-key": "uuid",
        columns: vm701.columns,
        "data-source": vm701.sources,
        loading: vm701.loading,
        pagination: {
          pageSize: 6
        }
      },
      scopedSlots: vm701._u([{
        key: "driver",
        fn: function (param707) {
          return [vm701._v(vm701._s(vm701.driverLabel(param707)))];
        }
      }, {
        key: "endpoint",
        fn: function (param709, param710) {
          return [local702("span", [vm701._v(vm701._s(vm701.endpoint(param710)))])];
        }
      }, {
        key: "enabled",
        fn: function (param713) {
          return [local702("a-tag", {
            attrs: {
              color: param713 ? "green" : "default"
            }
          }, [vm701._v(vm701._s(param713 ? vm701.$t("customReport.dataSourceEnabled") : vm701.$t("customReport.dataSourceDisabled")))])];
        }
      }, {
        key: "actions",
        fn: function (param715, param716) {
          return [local702("a-button", {
            attrs: {
              type: "link",
              icon: "edit"
            },
            on: {
              click: function (param719) {
                return vm701.openEdit(param716);
              }
            }
          }, [vm701._v(vm701._s(vm701.$t("customReport.edit")))]), local702("a-popconfirm", {
            attrs: {
              title: vm701.$t("customReport.dataSourceDeleteConfirm", {
                name: param716.name
              })
            },
            on: {
              confirm: function (param721) {
                return vm701.remove(param716);
              }
            }
          }, [local702("a-button", {
            attrs: {
              type: "link",
              danger: "",
              icon: "delete"
            }
          }, [vm701._v(vm701._s(vm701.$t("customReport.delete")))])], 1)];
        }
      }])
    }, [local702("template", {
      slot: "emptyText"
    }, [local702("a-empty", {
      attrs: {
        description: vm701.$t("customReport.dataSourceEmpty")
      }
    })], 1)], 2)], 1), local702("a-modal", {
      attrs: {
        title: vm701.editingUuid ? vm701.$t("customReport.dataSourceEdit") : vm701.$t("customReport.dataSourceNew"),
        "confirm-loading": vm701.saving,
        width: "min(680px, calc(100vw - 32px))",
        "wrap-class-name": "custom-report-dialog"
      },
      on: {
        ok: vm701.save,
        cancel: vm701.resetDraft
      },
      model: {
        value: vm701.formVisible,
        callback: function (param723) {
          vm701.formVisible = param723;
        },
        expression: "formVisible"
      }
    }, [local702("a-form", {
      staticClass: "source-form",
      attrs: {
        layout: "vertical"
      }
    }, [local702("div", {
      staticClass: "source-form-grid"
    }, [local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceName"),
        required: ""
      }
    }, [local702("a-input", {
      attrs: {
        placeholder: vm701.$t("customReport.dataSourceNamePlaceholder")
      },
      model: {
        value: vm701.draft.name,
        callback: function (param725) {
          vm701.$set(vm701.draft, "name", "string" == typeof param725 ? param725.trim() : param725);
        },
        expression: "draft.name"
      }
    })], 1), local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceType"),
        required: ""
      }
    }, [local702("a-select", {
      on: {
        change: vm701.changeDriver
      },
      model: {
        value: vm701.draft.driver,
        callback: function (param727) {
          vm701.$set(vm701.draft, "driver", param727);
        },
        expression: "draft.driver"
      }
    }, vm701._l(vm701.drivers, function (param729) {
      return local702("a-select-option", {
        key: param729.value,
        attrs: {
          value: param729.value
        }
      }, [vm701._v(" " + vm701._s(param729.label) + " ")]);
    }), 1)], 1)], 1), "sqlite" === vm701.draft.driver ? [local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceFilePath"),
        required: ""
      }
    }, [local702("a-input", {
      attrs: {
        placeholder: vm701.$t("customReport.dataSourceFilePathPlaceholder")
      },
      model: {
        value: vm701.draft.filePath,
        callback: function (param731) {
          vm701.$set(vm701.draft, "filePath", "string" == typeof param731 ? param731.trim() : param731);
        },
        expression: "draft.filePath"
      }
    })], 1)] : "influxdb" === vm701.draft.driver ? [local702("a-form-item", {
      attrs: {
        label: "InfluxDB version"
      }
    }, [local702("a-select", {
      model: {
        value: vm701.draft.version,
        callback: function (param733) {
          vm701.$set(vm701.draft, "version", param733);
        },
        expression: "draft.version"
      }
    }, [local702("a-select-option", {
      attrs: {
        value: "2"
      }
    }, [vm701._v("InfluxDB 2.x (Flux)")]), local702("a-select-option", {
      attrs: {
        value: "3"
      }
    }, [vm701._v("InfluxDB 3.x (InfluxQL)")])], 1)], 1), local702("div", {
      staticClass: "source-form-grid"
    }, [local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceHost"),
        required: ""
      }
    }, [local702("a-input", {
      attrs: {
        placeholder: vm701.$t("customReport.dataSourceHostPlaceholder")
      },
      model: {
        value: vm701.draft.host,
        callback: function (param735) {
          vm701.$set(vm701.draft, "host", "string" == typeof param735 ? param735.trim() : param735);
        },
        expression: "draft.host"
      }
    })], 1), local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourcePort")
      }
    }, [local702("a-input", {
      attrs: {
        placeholder: vm701.defaultPort(vm701.draft.driver, vm701.draft.version)
      },
      model: {
        value: vm701.draft.port,
        callback: function (param737) {
          vm701.$set(vm701.draft, "port", "string" == typeof param737 ? param737.trim() : param737);
        },
        expression: "draft.port"
      }
    })], 1)], 1), local702("div", {
      staticClass: "source-form-grid"
    }, [local702("a-form-item", {
      attrs: {
        label: "3" === vm701.draft.version ? "Database" : vm701.$t("customReport.dataSourceBucket"),
        required: ""
      }
    }, [local702("a-input", {
      model: {
        value: vm701.draft.database,
        callback: function (param739) {
          vm701.$set(vm701.draft, "database", "string" == typeof param739 ? param739.trim() : param739);
        },
        expression: "draft.database"
      }
    })], 1), "3" !== vm701.draft.version ? local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceOrg"),
        required: ""
      }
    }, [local702("a-input", {
      model: {
        value: vm701.draft.schema,
        callback: function (param741) {
          vm701.$set(vm701.draft, "schema", "string" == typeof param741 ? param741.trim() : param741);
        },
        expression: "draft.schema"
      }
    })], 1) : vm701._e()], 1), local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceToken"),
        required: ""
      }
    }, [local702("a-input-password", {
      attrs: {
        placeholder: vm701.editingUuid ? vm701.$t("customReport.dataSourcePasswordKeep") : vm701.$t("customReport.dataSourceTokenPlaceholder")
      },
      model: {
        value: vm701.draft.password,
        callback: function (param743) {
          vm701.$set(vm701.draft, "password", param743);
        },
        expression: "draft.password"
      }
    })], 1)] : [local702("div", {
      staticClass: "source-form-grid source-form-grid-3"
    }, [local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceHost"),
        required: ""
      }
    }, [local702("a-input", {
      attrs: {
        placeholder: vm701.$t("customReport.dataSourceHostPlaceholderDB")
      },
      model: {
        value: vm701.draft.host,
        callback: function (param745) {
          vm701.$set(vm701.draft, "host", "string" == typeof param745 ? param745.trim() : param745);
        },
        expression: "draft.host"
      }
    })], 1), local702("a-form-item", {
      attrs: {
        label: "taos" === vm701.draft.driver ? vm701.$t("customReport.dataSourceWsPort") : vm701.$t("customReport.dataSourcePort")
      }
    }, [local702("a-input", {
      attrs: {
        placeholder: vm701.defaultPort(vm701.draft.driver)
      },
      model: {
        value: vm701.draft.port,
        callback: function (param747) {
          vm701.$set(vm701.draft, "port", "string" == typeof param747 ? param747.trim() : param747);
        },
        expression: "draft.port"
      }
    })], 1), local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceDatabase"),
        required: ""
      }
    }, [local702("a-input", {
      model: {
        value: vm701.draft.database,
        callback: function (param749) {
          vm701.$set(vm701.draft, "database", "string" == typeof param749 ? param749.trim() : param749);
        },
        expression: "draft.database"
      }
    })], 1)], 1), local702("div", {
      staticClass: "source-form-grid",
      class: {
        "source-form-grid-3": "clickhouse" !== vm701.draft.driver
      }
    }, ["clickhouse" !== vm701.draft.driver ? local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceSchema")
      }
    }, [local702("a-input", {
      model: {
        value: vm701.draft.schema,
        callback: function (param751) {
          vm701.$set(vm701.draft, "schema", "string" == typeof param751 ? param751.trim() : param751);
        },
        expression: "draft.schema"
      }
    })], 1) : vm701._e(), local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourceUsername")
      }
    }, [local702("a-input", {
      model: {
        value: vm701.draft.username,
        callback: function (param753) {
          vm701.$set(vm701.draft, "username", "string" == typeof param753 ? param753.trim() : param753);
        },
        expression: "draft.username"
      }
    })], 1), local702("a-form-item", {
      attrs: {
        label: vm701.$t("customReport.dataSourcePassword")
      }
    }, [local702("a-input-password", {
      attrs: {
        placeholder: vm701.editingUuid ? vm701.$t("customReport.dataSourcePasswordKeep") : ""
      },
      model: {
        value: vm701.draft.password,
        callback: function (param755) {
          vm701.$set(vm701.draft, "password", param755);
        },
        expression: "draft.password"
      }
    })], 1)], 1)], local702("a-checkbox", {
      model: {
        value: vm701.draft.enabled,
        callback: function (param757) {
          vm701.$set(vm701.draft, "enabled", param757);
        },
        expression: "draft.enabled"
      }
    }, [vm701._v(vm701._s(vm701.$t("customReport.dataSourceEnable")))])], 2), local702("div", {
      staticClass: "source-form-footer"
    }, [local702("span", {
      class: "success" === vm701.testState ? "test-success" : "test-error"
    }, [vm701._v(vm701._s(vm701.testMessage))]), local702("a-button", {
      attrs: {
        icon: "api",
        loading: vm701.testing
      },
      on: {
        click: vm701.testConnection
      }
    }, [vm701._v(vm701._s(vm701.$t("customReport.dataSourceTestConnection")))])], 1)], 1)], 1);
  }, [], false, null, "4edf2fca", null);
export default local620.exports;
