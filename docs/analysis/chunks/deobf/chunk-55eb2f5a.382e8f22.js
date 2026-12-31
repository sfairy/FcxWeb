(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-55eb2f5a"], {
  "0ce4": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("a4d3"), arg_3("e01a"), arg_3("b0c0"), arg_3("ac1f"), arg_3("841c"), arg_3("498a");
    var v_4 = arg_3("c7eb"),
      v_5 = arg_3("1da1"),
      v_6 = (arg_3("d9e2"), arg_3("99af"), arg_3("4de4"), arg_3("caad"), arg_3("14d9"), arg_3("a9e3"), arg_3("b64b"), arg_3("d3b7"), arg_3("2532"), arg_3("3ca3"), arg_3("5319"), arg_3("0643"), arg_3("2382"), arg_3("ddb0"), arg_3("b6fc")),
      v_7 = arg_3("5530"),
      v_8 = (arg_3("7db0"), arg_3("4e82"), arg_3("fffc"), arg_3("4e3e"), arg_3("159b"), arg_3("41b1"));
    arg_3("8ea8");
    function v_9(arg_33) {
      var v_34 = {},
        v_35 = [];
      arg_33.forEach(function (arg_43) {
        v_34[arg_43.uuid] = Object(v_7.a)(Object(v_7.a)({}, arg_43), {}, {
          children: []
        });
      }), arg_33.forEach(function (arg_45) {
        arg_45.parentUuid && v_34[arg_45.parentUuid] ? v_34[arg_45.parentUuid].children.push(v_34[arg_45.uuid]) : v_35.push(v_34[arg_45.uuid]);
      });
      var v_36 = [],
        v_37 = function (arg_47, arg_48) {
          v_36.push(Object(v_7.a)(Object(v_7.a)({}, arg_47), {}, {
            depth: arg_48
          })), arg_47.children.sort(function (arg_51, arg_52) {
            return (arg_51.sortOrder || 0) - (arg_52.sortOrder || 0);
          }).forEach(function (arg_55) {
            return v_37(arg_55, arg_48 + 1);
          });
        };
      return v_35.sort(function (arg_57, arg_58) {
        return Number(arg_58.isRoot) - Number(arg_57.isRoot);
      }).forEach(function (arg_61) {
        return v_37(arg_61, 0);
      }), v_36;
    }
    var v_10 = {
        name: "CustomReportGroupManager",
        data: function () {
          return {
            visible: !1,
            formVisible: !1,
            saving: !1,
            editing: !1,
            groups: [],
            draft: {
              uuid: "",
              name: "",
              parentUuid: ""
            }
          };
        },
        computed: {
          columns: function () {
            return [{
              title: this.$t("customReport.groupName"),
              dataIndex: "name",
              key: "name",
              scopedSlots: {
                customRender: "name"
              }
            }, {
              title: this.$t("customReport.operation"),
              key: "actions",
              scopedSlots: {
                customRender: "actions"
              },
              width: 150
            }];
          }
        },
        methods: {
          open: function () {
            var v_63 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_65() {
              return Object(v_4.a)().wrap(function (arg_67) {
                for (;;) switch (arg_67.prev = arg_67.next) {
                  case 0:
                    return v_63.visible = !0, arg_67.next = 3, v_63.load();
                  case 3:
                  case "end":
                    return arg_67.stop();
                }
              }, v_65);
            }))();
          },
          load: function () {
            var v_69 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_71() {
              var v_72, v_73;
              return Object(v_4.a)().wrap(function (arg_77) {
                for (;;) switch (arg_77.prev = arg_77.next) {
                  case 0:
                    return arg_77.prev = 0, arg_77.next = 3, Object(v_8.x)();
                  case 3:
                    if (v_72 = arg_77.sent, (v_73 = v_72 && v_72.data) && 0 === Number(v_73.code)) {
                      arg_77.next = 7;
                      break;
                    }
                    throw new Error(v_73 && v_73.error ? v_73.error : v_69.$t("customReport.operationFailed"));
                  case 7:
                    v_69.groups = v_9(Array.isArray(v_73.list) ? v_73.list : []), arg_77.next = 13;
                    break;
                  case 10:
                    arg_77.prev = 10, arg_77.t0 = arg_77.catch(0), v_69.$message.error(arg_77.t0.message || v_69.$t("customReport.operationFailed"));
                  case 13:
                  case "end":
                    return arg_77.stop();
                }
              }, v_71, null, [[0, 10]]);
            }))();
          },
          openCreate: function () {
            var v_79 = this.groups.find(function (arg_81) {
              return arg_81.isRoot;
            });
            this.draft = {
              uuid: "",
              name: "",
              parentUuid: v_79 ? v_79.uuid : ""
            }, this.editing = !1, this.formVisible = !0;
          },
          openEdit: function (arg_83) {
            this.draft = {
              uuid: arg_83.uuid,
              name: arg_83.name,
              parentUuid: arg_83.parentUuid
            }, this.editing = !0, this.formVisible = !0;
          },
          save: function () {
            var v_85 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_87() {
              var v_88, v_89;
              return Object(v_4.a)().wrap(function (arg_93) {
                for (;;) switch (arg_93.prev = arg_93.next) {
                  case 0:
                    if (v_85.draft.name) {
                      arg_93.next = 3;
                      break;
                    }
                    return v_85.$message.warning(v_85.$t("customReport.groupNameRequired")), arg_93.abrupt("return");
                  case 3:
                    if (v_85.saving = !0, arg_93.prev = 4, !v_85.editing) {
                      arg_93.next = 11;
                      break;
                    }
                    return arg_93.next = 8, Object(v_8.L)(v_85.draft.uuid, v_85.draft);
                  case 8:
                    arg_93.t0 = arg_93.sent, arg_93.next = 14;
                    break;
                  case 11:
                    return arg_93.next = 13, Object(v_8.d)(v_85.draft);
                  case 13:
                    arg_93.t0 = arg_93.sent;
                  case 14:
                    if (v_88 = arg_93.t0, (v_89 = v_88 && v_88.data) && 0 === Number(v_89.code)) {
                      arg_93.next = 18;
                      break;
                    }
                    throw new Error(v_89 && v_89.error ? v_89.error : v_85.$t("customReport.operationFailed"));
                  case 18:
                    return v_85.formVisible = !1, arg_93.next = 21, v_85.load();
                  case 21:
                    v_85.$emit("changed"), arg_93.next = 27;
                    break;
                  case 24:
                    arg_93.prev = 24, arg_93.t1 = arg_93.catch(4), v_85.$message.error(arg_93.t1.message || v_85.$t("customReport.operationFailed"));
                  case 27:
                    return arg_93.prev = 27, v_85.saving = !1, arg_93.finish(27);
                  case 30:
                  case "end":
                    return arg_93.stop();
                }
              }, v_87, null, [[4, 24, 27, 30]]);
            }))();
          },
          remove: function (arg_95) {
            var v_96 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_99() {
              var v_100, v_101;
              return Object(v_4.a)().wrap(function (arg_105) {
                for (;;) switch (arg_105.prev = arg_105.next) {
                  case 0:
                    return arg_105.prev = 0, arg_105.next = 3, Object(v_8.h)(arg_95.uuid);
                  case 3:
                    if (v_100 = arg_105.sent, (v_101 = v_100 && v_100.data) && 0 === Number(v_101.code)) {
                      arg_105.next = 7;
                      break;
                    }
                    throw new Error(v_101 && v_101.error ? v_101.error : v_96.$t("customReport.operationFailed"));
                  case 7:
                    return arg_105.next = 9, v_96.load();
                  case 9:
                    v_96.$emit("changed"), arg_105.next = 15;
                    break;
                  case 12:
                    arg_105.prev = 12, arg_105.t0 = arg_105.catch(0), v_96.$message.error(arg_105.t0.message || v_96.$t("customReport.operationFailed"));
                  case 15:
                  case "end":
                    return arg_105.stop();
                }
              }, v_99, null, [[0, 12]]);
            }))();
          }
        }
      },
      v_11 = (arg_3("a734"), arg_3("2877")),
      v_12 = Object(v_11.a)(v_10, function () {
        var v_107 = this,
          v_108 = v_107._self._c;
        return v_108("a-modal", {
          attrs: {
            title: v_107.$t("customReport.groupManager"),
            footer: null,
            width: "min(620px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          model: {
            value: v_107.visible,
            callback: function (arg_111) {
              v_107.visible = arg_111;
            },
            expression: "visible"
          }
        }, [v_108("div", {
          staticClass: "group-toolbar"
        }, [v_108("span", [v_107._v(v_107._s(v_107.$t("customReport.groupTooltip")))]), v_108("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_107.openCreate
          }
        }, [v_107._v(v_107._s(v_107.$t("customReport.groupNew")))])], 1), v_108("a-table", {
          attrs: {
            columns: v_107.columns,
            "data-source": v_107.groups,
            "row-key": "uuid",
            size: "small",
            pagination: !1
          },
          scopedSlots: v_107._u([{
            key: "name",
            fn: function (arg_113, arg_114) {
              return [v_108("span", {
                style: {
                  paddingLeft: "".concat(18 * arg_114.depth, "px")
                }
              }, [v_107._v(v_107._s(arg_114.depth ? "└ " : "") + v_107._s(arg_113))])];
            }
          }, {
            key: "actions",
            fn: function (arg_117, arg_118) {
              return [arg_118.isRoot ? v_107._e() : v_108("a-button", {
                attrs: {
                  type: "link",
                  icon: "edit"
                },
                on: {
                  click: function (arg_121) {
                    return v_107.openEdit(arg_118);
                  }
                }
              }, [v_107._v(v_107._s(v_107.$t("customReport.edit")))]), arg_118.isRoot ? v_107._e() : v_108("a-popconfirm", {
                attrs: {
                  title: v_107.$t("customReport.groupDeleteConfirm", {
                    name: arg_118.name
                  })
                },
                on: {
                  confirm: function (arg_123) {
                    return v_107.remove(arg_118);
                  }
                }
              }, [v_108("a-button", {
                attrs: {
                  type: "link",
                  danger: "",
                  icon: "delete"
                }
              }, [v_107._v(v_107._s(v_107.$t("customReport.delete")))])], 1)];
            }
          }])
        }), v_108("a-modal", {
          attrs: {
            title: v_107.editing ? v_107.$t("customReport.groupEdit") : v_107.$t("customReport.groupNew"),
            "confirm-loading": v_107.saving,
            width: "min(460px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            ok: v_107.save
          },
          model: {
            value: v_107.formVisible,
            callback: function (arg_125) {
              v_107.formVisible = arg_125;
            },
            expression: "formVisible"
          }
        }, [v_108("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_108("a-form-item", {
          attrs: {
            label: v_107.$t("customReport.groupName"),
            required: ""
          }
        }, [v_108("a-input", {
          model: {
            value: v_107.draft.name,
            callback: function (arg_127) {
              v_107.$set(v_107.draft, "name", "string" == typeof arg_127 ? arg_127.trim() : arg_127);
            },
            expression: "draft.name"
          }
        })], 1), v_108("a-form-item", {
          attrs: {
            label: v_107.$t("customReport.groupParent")
          }
        }, [v_108("a-select", {
          model: {
            value: v_107.draft.parentUuid,
            callback: function (arg_129) {
              v_107.$set(v_107.draft, "parentUuid", arg_129);
            },
            expression: "draft.parentUuid"
          }
        }, v_107._l(v_107.groups.filter(function (arg_131) {
          return arg_131.uuid !== v_107.draft.uuid;
        }), function (arg_133) {
          return v_108("a-select-option", {
            key: arg_133.uuid,
            attrs: {
              value: arg_133.uuid
            }
          }, [v_107._v(" " + v_107._s(arg_133.name) + " ")]);
        }), 1)], 1)], 1)], 1)], 1);
      }, [], !1, null, "0192e6d0", null).exports,
      v_13 = arg_3("3bef"),
      v_14 = arg_3("28e6"),
      v_15 = {
        name: "CustomReportList",
        components: {
          CustomReportDataSourceManager: v_6.a,
          CustomReportGroupManager: v_12,
          CustomReportRuntimePanel: v_13.a
        },
        data: function () {
          return {
            search: "",
            groupUuid: void 0,
            loading: !1,
            creating: !1,
            createVisible: !1,
            draft: {
              name: "",
              description: ""
            },
            reports: [],
            groups: [],
            versionsVisible: !1,
            versionsLoading: !1,
            versions: [],
            selectedReport: {},
            restoringUuid: ""
          };
        },
        computed: {
          versionColumns: function () {
            return [{
              title: this.$t("customReport.versionNumber", {
                n: ""
              }).replace(/ /g, ""),
              dataIndex: "version",
              key: "version",
              width: 80
            }, {
              title: this.$t("customReport.publishedAt"),
              dataIndex: "publishedAt",
              key: "publishedAt",
              scopedSlots: {
                customRender: "publishedAt"
              }
            }, {
              title: this.$t("customReport.publishedBy"),
              dataIndex: "publishedByName",
              key: "publishedByName"
            }, {
              title: this.$t("customReport.status"),
              key: "status",
              scopedSlots: {
                customRender: "versionStatus"
              },
              width: 100
            }, {
              title: this.$t("customReport.action"),
              key: "action",
              scopedSlots: {
                customRender: "versionActions"
              },
              width: 140
            }];
          },
          columns: function () {
            return [{
              title: this.$t("customReport.reportName"),
              dataIndex: "name",
              key: "name",
              width: 220,
              ellipsis: !0
            }, {
              title: this.$t("customReport.description"),
              dataIndex: "description",
              key: "description",
              ellipsis: !0
            }, {
              title: this.$t("customReport.status"),
              dataIndex: "status",
              key: "status",
              width: 100,
              align: "center",
              scopedSlots: {
                customRender: "status"
              }
            }, {
              title: this.$t("customReport.version"),
              dataIndex: "version",
              key: "version",
              width: 90,
              align: "center"
            }, {
              title: this.$t("customReport.updatedAt"),
              dataIndex: "updatedAt",
              key: "updatedAt",
              width: 190,
              scopedSlots: {
                customRender: "updated"
              }
            }, {
              title: this.$t("customReport.action"),
              key: "actions",
              width: 320,
              className: "report-actions-cell",
              scopedSlots: {
                customRender: "actions"
              }
            }];
          },
          filteredReports: function () {
            var v_135 = this,
              v_136 = this.search.trim().toLowerCase();
            return this.reports.filter(function (arg_139) {
              return (!v_136 || "".concat(arg_139.name || "", " ").concat(arg_139.description || "").toLowerCase().includes(v_136)) && (!v_135.groupUuid || arg_139.groupUuid === v_135.groupUuid);
            });
          },
          publishedCount: function () {
            return this.reports.filter(function (arg_141) {
              return "published" === arg_141.status;
            }).length;
          }
        },
        mounted: function () {
          this.load();
        },
        activated: function () {
          this.load();
        },
        methods: {
          load: function () {
            var v_143 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_145() {
              var v_146, v_147;
              return Object(v_4.a)().wrap(function (arg_151) {
                for (;;) switch (arg_151.prev = arg_151.next) {
                  case 0:
                    return v_143.loading = !0, arg_151.prev = 1, arg_151.next = 4, Object(v_8.B)();
                  case 4:
                    if ((v_146 = arg_151.sent).data && 0 === Number(v_146.data.code)) {
                      arg_151.next = 7;
                      break;
                    }
                    throw new Error(v_143.$t("customReport.loadFailed"));
                  case 7:
                    return v_143.reports = Array.isArray(v_146.data.list) ? v_146.data.list : [], arg_151.next = 10, Object(v_8.x)();
                  case 10:
                    v_147 = arg_151.sent, v_143.groups = v_147.data && Array.isArray(v_147.data.list) ? v_147.data.list : [], arg_151.next = 17;
                    break;
                  case 14:
                    arg_151.prev = 14, arg_151.t0 = arg_151.catch(1), v_143.$message.error(v_143.$t("customReport.loadFailed"));
                  case 17:
                    return arg_151.prev = 17, v_143.loading = !1, arg_151.finish(17);
                  case 20:
                  case "end":
                    return arg_151.stop();
                }
              }, v_145, null, [[1, 14, 17, 20]]);
            }))();
          },
          openCreate: function () {
            var v_153 = this;
            this.draft = {
              name: "",
              description: ""
            }, this.createVisible = !0, this.$nextTick(function () {
              return v_153.$refs.nameInput && v_153.$refs.nameInput.focus();
            });
          },
          create: function () {
            var v_155 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_157() {
              var v_158, v_159, v_160;
              return Object(v_4.a)().wrap(function (arg_165) {
                for (;;) switch (arg_165.prev = arg_165.next) {
                  case 0:
                    if (!v_155.creating) {
                      arg_165.next = 2;
                      break;
                    }
                    return arg_165.abrupt("return");
                  case 2:
                    if (v_155.draft.name) {
                      arg_165.next = 5;
                      break;
                    }
                    return v_155.$message.warning(v_155.$t("customReport.inputNameRequired")), arg_165.abrupt("return");
                  case 5:
                    return v_155.creating = !0, (v_158 = window.open("about:blank", "_blank")) && (v_158.opener = null), arg_165.prev = 8, arg_165.next = 11, Object(v_8.a)({
                      name: v_155.draft.name,
                      description: v_155.draft.description,
                      groupUuid: v_155.groupUuid || "",
                      schema: {}
                    });
                  case 11:
                    if ((v_159 = arg_165.sent).data && 0 === Number(v_159.data.code) && v_159.data.data) {
                      arg_165.next = 14;
                      break;
                    }
                    throw new Error(v_159.data && (v_159.data.error || v_159.data.msg) || v_155.$t("customReport.saveFailed"));
                  case 14:
                    v_155.createVisible = !1, v_160 = {
                      path: "/CustomReportDesigner/".concat(v_159.data.data.uuid)
                    }, v_158 && !v_158.closed ? v_158.location.replace(v_155.$router.resolve(v_160).href) : v_155.$router.push(v_160), v_155.load(), arg_165.next = 24;
                    break;
                  case 20:
                    arg_165.prev = 20, arg_165.t0 = arg_165.catch(8), v_158 && !v_158.closed && v_158.close(), v_155.$message.error(arg_165.t0.message || v_155.$t("customReport.saveFailed"));
                  case 24:
                    return arg_165.prev = 24, v_155.creating = !1, arg_165.finish(24);
                  case 27:
                  case "end":
                    return arg_165.stop();
                }
              }, v_157, null, [[8, 20, 24, 27]]);
            }))();
          },
          preview: function (arg_167) {
            this.openPreview({
              path: "/CustomReportPreview/".concat(arg_167.uuid)
            });
          },
          run: function (arg_169) {
            this.openPreview({
              path: "/CustomReportPreview/".concat(arg_169.uuid),
              query: {
                mode: "published"
              }
            });
          },
          openPreview: function (arg_171) {
            var v_172 = window.open("about:blank", "_blank");
            v_172 && (v_172.opener = null), v_172 && !v_172.closed ? v_172.location.replace(this.$router.resolve(arg_171).href) : this.$router.push(arg_171);
          },
          openRuntime: function (arg_175) {
            this.$refs.runtimePanel.open(arg_175.uuid, arg_175.name);
          },
          showVersions: function (arg_177) {
            var v_178 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_181() {
              var v_182, v_183;
              return Object(v_4.a)().wrap(function (arg_187) {
                for (;;) switch (arg_187.prev = arg_187.next) {
                  case 0:
                    return v_178.selectedReport = arg_177, v_178.versionsVisible = !0, v_178.versionsLoading = !0, arg_187.prev = 3, arg_187.next = 6, Object(v_8.A)(arg_177.uuid);
                  case 6:
                    if (v_182 = arg_187.sent, (v_183 = v_182 && v_182.data) && 0 === Number(v_183.code)) {
                      arg_187.next = 10;
                      break;
                    }
                    throw new Error(v_178.$t("customReport.operationFailed"));
                  case 10:
                    v_178.versions = Array.isArray(v_183.list) ? v_183.list : [], arg_187.next = 16;
                    break;
                  case 13:
                    arg_187.prev = 13, arg_187.t0 = arg_187.catch(3), v_178.$message.error(arg_187.t0.message || v_178.$t("customReport.operationFailed"));
                  case 16:
                    return arg_187.prev = 16, v_178.versionsLoading = !1, arg_187.finish(16);
                  case 19:
                  case "end":
                    return arg_187.stop();
                }
              }, v_181, null, [[3, 13, 16, 19]]);
            }))();
          },
          restoreVersion: function (arg_189) {
            var v_190 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_193() {
              var v_194, v_195, v_196, v_197;
              return Object(v_4.a)().wrap(function (arg_203) {
                for (;;) switch (arg_203.prev = arg_203.next) {
                  case 0:
                    if (v_190.selectedReport.uuid && !v_190.restoringUuid) {
                      arg_203.next = 2;
                      break;
                    }
                    return arg_203.abrupt("return");
                  case 2:
                    return v_190.restoringUuid = arg_189.uuid, arg_203.prev = 3, arg_203.next = 6, Object(v_8.o)(v_190.selectedReport.uuid, arg_189.uuid);
                  case 6:
                    if (v_194 = arg_203.sent, (v_195 = v_194 && v_194.data) && 0 === Number(v_195.code) && v_195.data) {
                      arg_203.next = 10;
                      break;
                    }
                    throw new Error(v_195 && v_195.error || v_190.$t("customReport.operationFailed"));
                  case 10:
                    return v_196 = "string" == typeof v_195.data.schema ? JSON.parse(v_195.data.schema) : v_195.data.schema, Object(v_14.a)(v_196), Object(v_14.b)(v_196), arg_203.next = 15, Object(v_8.I)(v_190.selectedReport.uuid, {
                      name: v_190.selectedReport.name,
                      description: v_190.selectedReport.description,
                      schema: v_196
                    });
                  case 15:
                    if ((v_197 = arg_203.sent).data && 0 === Number(v_197.data.code)) {
                      arg_203.next = 18;
                      break;
                    }
                    throw new Error(v_197.data && (v_197.data.error || v_197.data.msg) || v_190.$t("customReport.restoreFailed"));
                  case 18:
                    return arg_203.next = 20, Promise.all([v_190.load(), v_190.showVersions(v_190.selectedReport)]);
                  case 20:
                    v_190.$message.success(v_190.$t("customReport.restoreSuccess", {
                      version: arg_189.version
                    })), arg_203.next = 26;
                    break;
                  case 23:
                    arg_203.prev = 23, arg_203.t0 = arg_203.catch(3), v_190.$message.error(arg_203.t0.message || v_190.$t("customReport.restoreFailed"));
                  case 26:
                    return arg_203.prev = 26, v_190.restoringUuid = "", arg_203.finish(26);
                  case 29:
                  case "end":
                    return arg_203.stop();
                }
              }, v_193, null, [[3, 23, 26, 29]]);
            }))();
          },
          remove: function (arg_205) {
            var v_206 = this;
            return Object(v_5.a)(Object(v_4.a)().mark(function v_209() {
              var v_210;
              return Object(v_4.a)().wrap(function (arg_213) {
                for (;;) switch (arg_213.prev = arg_213.next) {
                  case 0:
                    return arg_213.prev = 0, arg_213.next = 3, Object(v_8.e)(arg_205.uuid);
                  case 3:
                    if ((v_210 = arg_213.sent).data && 0 === Number(v_210.data.code)) {
                      arg_213.next = 6;
                      break;
                    }
                    throw new Error(v_210.data && v_210.data.error || v_206.$t("customReport.deleteFailed"));
                  case 6:
                    return arg_213.next = 8, v_206.load();
                  case 8:
                    arg_213.next = 13;
                    break;
                  case 10:
                    arg_213.prev = 10, arg_213.t0 = arg_213.catch(0), v_206.$message.error(arg_213.t0.message || v_206.$t("customReport.deleteFailed"));
                  case 13:
                  case "end":
                    return arg_213.stop();
                }
              }, v_209, null, [[0, 10]]);
            }))();
          },
          formatDate: function (arg_215) {
            return arg_215 ? new Date(arg_215).toLocaleString() : "-";
          }
        }
      },
      v_16 = (arg_3("f13f"), Object(v_11.a)(v_15, function () {
        var v_217 = this,
          v_218 = v_217._self._c;
        return v_218("div", {
          staticClass: "custom-report-list"
        }, [v_218("div", {
          staticClass: "report-list-toolbar"
        }, [v_218("div", {
          staticClass: "report-list-heading"
        }, [v_218("h2", [v_217._v(v_217._s(v_217.$t("customReport.reportList")))]), v_218("span", {
          staticClass: "report-list-subtitle"
        }, [v_217._v(v_217._s(v_217.$t("customReport.reportListDesc")))])]), v_218("div", {
          staticClass: "report-list-actions"
        }, [v_218("a-input-search", {
          staticClass: "report-search",
          attrs: {
            placeholder: v_217.$t("customReport.searchReport"),
            "allow-clear": ""
          },
          model: {
            value: v_217.search,
            callback: function (arg_221) {
              v_217.search = arg_221;
            },
            expression: "search"
          }
        }), v_218("a-button", {
          attrs: {
            icon: "folder"
          },
          on: {
            click: function (arg_223) {
              return v_217.$refs.groupManager.open();
            }
          }
        }, [v_217._v(v_217._s(v_217.$t("customReport.groups")))]), v_218("a-button", {
          attrs: {
            icon: "database"
          },
          on: {
            click: function (arg_225) {
              return v_217.$refs.dataSourceManager.open();
            }
          }
        }, [v_217._v(v_217._s(v_217.$t("customReport.dataSources")))]), v_218("a-button", {
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: v_217.openCreate
          }
        }, [v_217._v(v_217._s(v_217.$t("customReport.newReport")))])], 1)]), v_218("div", {
          staticClass: "report-list-meta"
        }, [v_218("div", {
          staticClass: "report-filter-row"
        }, [v_218("a-select", {
          staticClass: "group-filter",
          attrs: {
            "allow-clear": "",
            placeholder: v_217.$t("customReport.allGroups")
          },
          model: {
            value: v_217.groupUuid,
            callback: function (arg_227) {
              v_217.groupUuid = arg_227;
            },
            expression: "groupUuid"
          }
        }, v_217._l(v_217.groups, function (arg_229) {
          return v_218("a-select-option", {
            key: arg_229.uuid,
            attrs: {
              value: arg_229.uuid
            }
          }, [v_217._v(v_217._s(arg_229.name))]);
        }), 1), v_218("span", {
          staticClass: "muted"
        }, [v_217._v(v_217._s(v_217.$t("customReport.recordCount", {
          total: v_217.filteredReports.length
        })))])], 1), v_218("div", {
          staticClass: "report-summary"
        }, [v_218("span", [v_218("strong", [v_217._v(v_217._s(v_217.reports.length))]), v_217._v(" " + v_217._s(v_217.$t("customReport.reportCount", {
          count: v_217.reports.length
        })))]), v_218("span", [v_218("i", {
          staticClass: "status-dot is-published"
        }), v_217._v(v_217._s(v_217.$t("customReport.publishedCount", {
          count: v_217.publishedCount
        })))]), v_218("span", [v_218("i", {
          staticClass: "status-dot is-draft"
        }), v_217._v(v_217._s(v_217.$t("customReport.draftCount", {
          count: v_217.reports.length - v_217.publishedCount
        })))])])]), v_218("a-table", {
          staticClass: "report-list-table",
          attrs: {
            columns: v_217.columns,
            "data-source": v_217.filteredReports,
            loading: v_217.loading,
            "row-key": "uuid",
            pagination: {
              pageSize: 12,
              showSizeChanger: !0,
              pageSizeOptions: ["12", "24", "48"]
            },
            scroll: {
              x: 1080
            }
          },
          scopedSlots: v_217._u([{
            key: "status",
            fn: function (arg_231) {
              return [v_218("a-tag", {
                attrs: {
                  color: "published" === arg_231 ? "green" : "orange"
                }
              }, [v_217._v(v_217._s("published" === arg_231 ? v_217.$t("customReport.statusPublished") : v_217.$t("customReport.statusDraft")))])];
            }
          }, {
            key: "updated",
            fn: function (arg_233) {
              return [v_217._v(v_217._s(v_217.formatDate(arg_233)))];
            }
          }, {
            key: "actions",
            fn: function (arg_235, arg_236) {
              return [v_218("router-link", {
                staticClass: "report-design-link",
                attrs: {
                  to: {
                    path: "/CustomReportDesigner/".concat(arg_236.uuid)
                  },
                  target: "_blank",
                  rel: "noopener noreferrer"
                }
              }, [v_218("a-icon", {
                attrs: {
                  type: "edit"
                }
              }), v_217._v(v_217._s(v_217.$t("customReport.actionDesign")))], 1), v_218("a-button", {
                attrs: {
                  type: "link",
                  icon: "eye"
                },
                on: {
                  click: function (arg_239) {
                    return v_217.preview(arg_236);
                  }
                }
              }, [v_217._v(v_217._s(v_217.$t("customReport.actionPreview")))]), "published" === arg_236.status && arg_236.publishedVersion ? v_218("a-button", {
                attrs: {
                  type: "link",
                  icon: "play-circle"
                },
                on: {
                  click: function (arg_241) {
                    return v_217.run(arg_236);
                  }
                }
              }, [v_217._v(" " + v_217._s(v_217.$t("customReport.actionRun")) + " ")]) : v_217._e(), v_218("a-dropdown", {
                attrs: {
                  trigger: ["click"]
                }
              }, [v_218("a-button", {
                attrs: {
                  type: "link",
                  icon: "ellipsis",
                  title: v_217.$t("customReport.actionMore"),
                  "aria-label": v_217.$t("customReport.actionMore")
                }
              }), v_218("a-menu", {
                attrs: {
                  slot: "overlay"
                },
                slot: "overlay"
              }, [v_218("a-menu-item", {
                key: "runtime",
                on: {
                  click: function (arg_243) {
                    return v_217.openRuntime(arg_236);
                  }
                }
              }, [v_218("a-icon", {
                attrs: {
                  type: "clock-circle"
                }
              }), v_217._v(v_217._s(v_217.$t("customReport.menuRuntime")))], 1), v_218("a-menu-item", {
                key: "versions",
                on: {
                  click: function (arg_245) {
                    return v_217.showVersions(arg_236);
                  }
                }
              }, [v_218("a-icon", {
                attrs: {
                  type: "history"
                }
              }), v_217._v(v_217._s(v_217.$t("customReport.reportVersions")))], 1)], 1)], 1), v_218("a-popconfirm", {
                attrs: {
                  title: v_217.$t("customReport.confirmDelete")
                },
                on: {
                  confirm: function (arg_247) {
                    return v_217.remove(arg_236);
                  }
                }
              }, [v_218("a-button", {
                attrs: {
                  type: "link",
                  danger: "",
                  icon: "delete"
                }
              }, [v_217._v(v_217._s(v_217.$t("customReport.actionDelete")))])], 1)];
            }
          }])
        }), v_218("a-modal", {
          attrs: {
            title: v_217.$t("customReport.reportVersions"),
            footer: null,
            width: "min(640px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          model: {
            value: v_217.versionsVisible,
            callback: function (arg_249) {
              v_217.versionsVisible = arg_249;
            },
            expression: "versionsVisible"
          }
        }, [v_218("a-table", {
          attrs: {
            size: "small",
            "row-key": "uuid",
            columns: v_217.versionColumns,
            "data-source": v_217.versions,
            loading: v_217.versionsLoading,
            pagination: {
              pageSize: 6
            }
          },
          scopedSlots: v_217._u([{
            key: "publishedAt",
            fn: function (arg_251) {
              return [v_217._v(v_217._s(v_217.formatDate(arg_251)))];
            }
          }, {
            key: "versionStatus",
            fn: function (arg_253, arg_254) {
              return [v_218("a-tag", {
                attrs: {
                  color: arg_254.version === v_217.selectedReport.publishedVersion ? "green" : "default"
                }
              }, [v_217._v(" " + v_217._s(arg_254.version === v_217.selectedReport.publishedVersion ? v_217.$t("customReport.currentPublished") : v_217.$t("customReport.historicalVersions")) + " ")])];
            }
          }, {
            key: "versionActions",
            fn: function (arg_257) {
              return [v_218("a-popconfirm", {
                attrs: {
                  title: v_217.$t("customReport.restoreConfirm")
                },
                on: {
                  confirm: function (arg_259) {
                    return v_217.restoreVersion(arg_257);
                  }
                }
              }, [v_218("a-button", {
                attrs: {
                  type: "link",
                  loading: v_217.restoringUuid === arg_257.uuid,
                  icon: "rollback"
                }
              }, [v_217._v(v_217._s(v_217.$t("customReport.restoreVersion")))])], 1)];
            }
          }])
        })], 1), v_218("a-modal", {
          attrs: {
            title: v_217.$t("customReport.modalCreateReport"),
            "confirm-loading": v_217.creating,
            width: "min(520px, calc(100vw - 32px))",
            "wrap-class-name": "custom-report-dialog"
          },
          on: {
            ok: v_217.create
          },
          model: {
            value: v_217.createVisible,
            callback: function (arg_261) {
              v_217.createVisible = arg_261;
            },
            expression: "createVisible"
          }
        }, [v_218("a-form", {
          attrs: {
            layout: "vertical"
          }
        }, [v_218("a-form-item", {
          attrs: {
            label: v_217.$t("customReport.reportName"),
            required: ""
          }
        }, [v_218("a-input", {
          ref: "nameInput",
          attrs: {
            placeholder: v_217.$t("customReport.reportNamePlaceholder")
          },
          on: {
            pressEnter: v_217.create
          },
          model: {
            value: v_217.draft.name,
            callback: function (arg_263) {
              v_217.$set(v_217.draft, "name", "string" == typeof arg_263 ? arg_263.trim() : arg_263);
            },
            expression: "draft.name"
          }
        })], 1), v_218("a-form-item", {
          attrs: {
            label: v_217.$t("customReport.description")
          }
        }, [v_218("a-textarea", {
          attrs: {
            rows: 3,
            placeholder: v_217.$t("customReport.reportDescPlaceholder")
          },
          model: {
            value: v_217.draft.description,
            callback: function (arg_265) {
              v_217.$set(v_217.draft, "description", "string" == typeof arg_265 ? arg_265.trim() : arg_265);
            },
            expression: "draft.description"
          }
        })], 1)], 1)], 1), v_218("custom-report-data-source-manager", {
          ref: "dataSourceManager"
        }), v_218("custom-report-group-manager", {
          ref: "groupManager",
          on: {
            changed: v_217.load
          }
        }), v_218("custom-report-runtime-panel", {
          ref: "runtimePanel"
        })], 1);
      }, [], !1, null, "652db624", null));
    arg_2.default = v_16.exports;
  },
  "69bf": function (arg_267, arg_268, arg_269) {},
  9748: function (arg_273, arg_274, arg_275) {},
  a734: function (arg_279, arg_280, arg_281) {
    'use strict';

    arg_281("69bf");
  },
  f13f: function (arg_285, arg_286, arg_287) {
    'use strict';

    arg_287("9748");
  }
}]);