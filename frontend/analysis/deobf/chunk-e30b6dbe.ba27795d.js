(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-e30b6dbe"], {
  "0fe5": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("a4d3"), arg_3("e01a"), arg_3("b0c0");
    var v_4 = arg_3("c7eb"),
      v_5 = arg_3("1da1"),
      v_6 = (arg_3("14d9"), arg_3("b64b"), arg_3("d3b7"), arg_3("ac1f"), arg_3("00b4"), arg_3("3ca3"), arg_3("ddb0"), arg_3("2b3d"), arg_3("bf19"), arg_3("9861"), arg_3("88a7"), arg_3("271a"), arg_3("5494"), arg_3("daf8")),
      v_7 = arg_3("b775"),
      v_8 = arg_3("028b"),
      v_9 = arg_3("cf45"),
      v_10 = arg_3("8237"),
      v_11 = arg_3.n(v_10),
      v_12 = arg_3("a06e"),
      v_13 = "updatable",
      v_14 = {
        name: "Project",
        components: {
          ProjectLayout: v_8.a,
          Mtextarea: v_6.a
        },
        i18n: arg_3("89fe"),
        data: function () {
          return {
            loading: !1,
            importingProject: !1,
            exportingProject: !1,
            exportVisible: !1,
            exportProjectItem: null,
            exportOptions: {
              password: "",
              includeHistory: !0,
              includeAlarms: !0,
              includeJournals: !0
            },
            textAreValue: "",
            OptLoading: !1,
            isEditStatus: 0,
            editProjectUUid: "",
            Industry: [{
              value: 1,
              label: "project.IndustrialInternet"
            }, {
              value: 2,
              label: "project.SmartAgriculture"
            }, {
              value: 3,
              label: "project.Education"
            }, {
              value: 4,
              label: "project.NewEnergy"
            }, {
              value: 5,
              label: "project.IntelligentManufacturing"
            }, {
              value: 6,
              label: "project.SmartCity"
            }, {
              value: 7,
              label: "project.IntelligentMedicalTreatment"
            }, {
              value: 8,
              label: "project.OtherIndustry"
            }],
            AddModelForm: this.$form.createForm(this),
            projectVisible: !1,
            projects: [],
            form: this.$form.createForm(this)
          };
        },
        filters: {
          formatDate: function (arg_35) {
            return Object(v_9.a)(arg_35, "yyyy-MM-dd hh:mm:ss");
          }
        },
        computed: {
          SystemDynamicUrl: function () {
            return this.$store.state.setting.SystemDynamicUrl;
          }
        },
        created: function () {
          this.GetProjectList();
        },
        methods: {
          getI18nUserName: function (arg_37) {
            var v_38 = {
              "超级管理员": "project.SuperAdmin",
              "超級管理員": "project.SuperAdmin",
              "Super Administrator": "project.SuperAdmin",
              "Super Admin": "project.SuperAdmin"
            };
            return v_38[arg_37] ? this.$t(v_38[arg_37]) : arg_37;
          },
          openAddProject: function () {
            var v_41 = this;
            this.projectVisible = !0, this.isEditStatus = 0, this.editProjectUUid = "", this.textAreValue = "", this.$nextTick(function () {
              v_41.AddModelForm.resetFields();
            });
          },
          selectImportProject: function () {
            this.$refs.projectImportInput && (this.$refs.projectImportInput.value = "", this.$refs.projectImportInput.click());
          },
          ImportProject: function (arg_43) {
            var v_44 = this,
              v_45 = arg_43.target.files && arg_43.target.files[0];
            if (v_45) {
              if (/\.proj$/i.test(v_45.name)) {
                var v_46 = new FormData();
                v_46.append("file", v_45), this.importingProject = !0, Object(v_12.b)(v_46).then(function (arg_51) {
                  arg_51.data && 0 === arg_51.data.code ? (v_44.$message.success(v_44.$t("project.ImportProject") + " success", 3), v_44.GetProjectList()) : arg_51.data && 4001 === arg_51.data.code ? v_44.$message.warning("项目已存在，请不要重复导入", 3) : v_44.$message.error(v_44.$t("project.ImportProject") + " failed", 3);
                }).catch(function () {
                  v_44.$message.error(v_44.$t("project.ImportProject") + " failed", 3);
                }).finally(function () {
                  v_44.importingProject = !1;
                });
              } else this.$message.error(this.$t("project.ImportProject") + " failed");
            }
          },
          GoProject: function (arg_53) {
            Object(v_7.h)({
              token: arg_53
            }, v_7.a.AUTH1), this.$router.push("/dashboard");
          },
          editProject: function (arg_55, arg_56) {
            this.projectVisible = !0, this.isEditStatus = 1;
            var v_57 = this;
            this.editProjectUUid = arg_56.uuid, this.$nextTick(function () {
              v_57.textAreValue = arg_56.description, v_57.AddModelForm.setFieldsValue({
                ProjectName: arg_56.name,
                ProjectIndustry: arg_56.industry,
                description: arg_56.description
              });
            });
          },
          openExportProject: function (arg_61, arg_62) {
            this.exportProjectItem = arg_62, this.exportOptions = {
              password: "",
              includeHistory: !0,
              includeAlarms: !0,
              includeJournals: !0
            }, this.exportVisible = !0;
          },
          closeExportProject: function () {
            this.exportVisible = !1, this.exportProjectItem = null;
          },
          ExportProject: function () {
            var v_65 = this.exportProjectItem;
            if (v_65) {
              if (this.exportOptions.password) {
                var v_66 = this,
                  v_67 = {
                    uuid: v_65.uuid,
                    password: v_11()(this.exportOptions.password),
                    includeHistory: this.exportOptions.includeHistory,
                    includeAlarms: this.exportOptions.includeAlarms,
                    includeJournals: this.exportOptions.includeJournals
                  };
                this.exportingProject = !0, v_66.$message.loading({
                  content: "Loading...",
                  key: v_13,
                  duration: 0
                }), Object(v_12.a)(v_67).then(function () {
                  var v_71 = Object(v_5.a)(Object(v_4.a)().mark(function v_74(arg_73) {
                    var v_75, v_76, v_77, v_78, v_79;
                    return Object(v_4.a)().wrap(function (arg_87) {
                      for (;;) switch (arg_87.prev = arg_87.next) {
                        case 0:
                          if (!(arg_73.data && arg_73.data.type && arg_73.data.type.indexOf("application/json") > -1)) {
                            arg_87.next = 8;
                            break;
                          }
                          return arg_87.next = 3, arg_73.data.text();
                        case 3:
                          v_75 = arg_87.sent, v_76 = {};
                          try {
                            v_76 = JSON.parse(v_75);
                          } catch (v_89) {
                            v_76 = {};
                          }
                          return -10 === v_76.code ? v_66.$message.error({
                            content: v_66.$t("project.ExportPasswordError"),
                            key: v_13,
                            duration: 3
                          }) : v_66.$message.error({
                            content: v_66.$t("project.ExportProject") + " failed",
                            key: v_13,
                            duration: 3
                          }), arg_87.abrupt("return");
                        case 8:
                          if (0 !== (v_77 = new Blob([arg_73.data], {
                            type: "application/octet-stream"
                          })).size) {
                            arg_87.next = 12;
                            break;
                          }
                          return v_66.$message.error({
                            content: v_66.$t("project.ExportProject") + " failed",
                            key: v_13,
                            duration: 3
                          }), arg_87.abrupt("return");
                        case 12:
                          v_78 = window.URL.createObjectURL(v_77), (v_79 = document.createElement("a")).href = v_78, v_79.download = "".concat(v_65.name || "project", ".proj"), document.body.appendChild(v_79), v_79.click(), document.body.removeChild(v_79), window.URL.revokeObjectURL(v_78), v_66.exportVisible = !1, v_66.$message.success({
                            content: v_66.$t("project.ExportProject") + " success",
                            key: v_13,
                            duration: 3
                          });
                        case 22:
                        case "end":
                          return arg_87.stop();
                      }
                    }, v_74);
                  }));
                  return function (arg_91) {
                    return v_71.apply(this, arguments);
                  };
                }()).catch(function () {
                  v_66.$message.error({
                    content: v_66.$t("project.ExportProject") + " failed",
                    key: v_13,
                    duration: 3
                  });
                }).finally(function () {
                  v_66.exportingProject = !1;
                });
              } else this.$message.warning(this.$t("project.ExportPasswordRequired"), 3);
            }
          },
          delProject: function (arg_93, arg_94) {
            var v_95 = this;
            this.$confirm({
              title: arg_94.name,
              content: v_95.$t("project.DelProjectTips"),
              okText: v_95.$t("displayModel.ConfirmOk"),
              onOk: function () {
                v_95.$message.loading({
                  content: "Loading...",
                  loadingKey: v_13,
                  duration: 0
                });
                var v_99 = {
                  uuid: arg_94.uuid
                };
                Object(v_12.d)(v_99).then(function (arg_101) {
                  200 == arg_101.data.code ? (v_95.GetProjectList(), v_95.$message.success(v_95.$t("project.ProjectDelSuccess"), 3), setTimeout(function () {
                    v_95.$message.destroy();
                  }, 300)) : (v_95.$message.error(v_95.$t("project.ProjectDelFailed"), 3), setTimeout(function () {
                    v_95.$message.destroy();
                  }, 300));
                });
              },
              cancelText: v_95.$t("displayModel.ConfirmCancel"),
              onCancel: function () {}
            });
          },
          doAddProject: function (arg_103) {
            0 == this.isEditStatus ? this.addProjectModel(arg_103) : this.editProjectModel(arg_103);
          },
          editProjectModel: function (arg_105) {
            var v_106 = this,
              v_107 = this;
            arg_105.preventDefault(), this.AddModelForm.validateFields(function (arg_111) {
              if (!arg_111) {
                v_107.OptLoading = !0;
                var v_112 = {
                  uuid: v_107.editProjectUUid,
                  data: {
                    name: v_106.AddModelForm.getFieldValue("ProjectName"),
                    industry: parseInt(v_106.AddModelForm.getFieldValue("ProjectIndustry")),
                    description: v_106.AddModelForm.getFieldValue("description")
                  }
                };
                Object(v_12.e)(v_112).then(function (arg_115) {
                  v_107.OptLoading = !1, 200 == arg_115.data.code ? (v_107.GetProjectList(), v_107.projectVisible = !1, v_107.$message.success(v_107.$t("project.ProjectEditSuccess"), 3)) : v_107.$message.error(v_107.$t("project.ProjectEditFailed"), 3);
                });
              }
            });
          },
          addProjectModel: function (arg_117) {
            var v_118 = this,
              v_119 = this;
            arg_117.preventDefault(), this.AddModelForm.validateFields(function (arg_123) {
              if (!arg_123) {
                v_119.OptLoading = !0;
                var v_124 = {
                  name: v_118.AddModelForm.getFieldValue("ProjectName"),
                  industry: parseInt(v_118.AddModelForm.getFieldValue("ProjectIndustry")),
                  description: v_118.AddModelForm.getFieldValue("description")
                };
                Object(v_12.c)(v_124).then(function (arg_127) {
                  v_119.OptLoading = !1, 4002 == arg_127.data.code ? (v_119.GetProjectList(), v_119.projectVisible = !1, v_119.$message.success(v_119.$t("project.ProjectAddSuccess"), 3)) : v_119.$message.error(v_119.$t("project.ProjectAddFailed"), 3);
                });
              }
            });
          },
          GetProjectList: function () {
            var v_129 = this;
            v_129.loading = !0, this.projects = [], Object(v_12.f)().then(function (arg_131) {
              v_129.loading = !1, 0 == arg_131.data.code && (null == arg_131.data.list ? v_129.projects = [] : v_129.projects = arg_131.data.list);
            }).finally(function (arg_133) {
              v_129.loading = !1;
            });
          }
        }
      },
      v_15 = v_14,
      v_16 = (arg_3("695d"), arg_3("2877")),
      v_17 = Object(v_16.a)(v_15, function () {
        var v_135 = this,
          v_136 = v_135._self._c;
        return v_136("project-layout", [v_136("a-row", [v_136("a-col", {
          staticStyle: {
            padding: "0px"
          },
          attrs: {
            xl: 24,
            lg: 24,
            md: 24,
            sm: 24,
            xs: 24
          }
        }, [v_136("a-card", {
          staticClass: "project-list",
          staticStyle: {
            padding: "0px",
            "min-height": "400px"
          },
          attrs: {
            loading: v_135.loading,
            bordered: !1,
            title: v_135.$t("project.MyProject")
          }
        }, [v_136("a", {
          attrs: {
            slot: "extra"
          },
          slot: "extra"
        }, [v_136("a-button", {
          staticStyle: {
            width: "132px",
            height: "30px",
            "font-size": "15px",
            "font-weight": "500"
          },
          attrs: {
            type: "primary"
          },
          on: {
            click: v_135.openAddProject
          }
        }, [v_135._v(" " + v_135._s(v_135.$t("project.AddProject")) + " ")]), v_136("a-button", {
          staticStyle: {
            width: "132px",
            height: "30px",
            "font-size": "15px",
            "margin-left": "20px",
            "font-weight": "500"
          },
          attrs: {
            type: "primary",
            loading: v_135.importingProject
          },
          on: {
            click: v_135.selectImportProject
          }
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ImportProject")) + " ")]), v_136("input", {
          ref: "projectImportInput",
          staticStyle: {
            display: "none"
          },
          attrs: {
            type: "file",
            accept: ".proj"
          },
          on: {
            change: v_135.ImportProject
          }
        })], 1), v_136("a-row", [v_135.projects.length > 0 ? v_136("div", v_135._l(v_135.projects, function (arg_139, arg_140) {
          return v_136("a-col", {
            key: arg_140,
            staticStyle: {
              "padding-left": "10px",
              "padding-right": "10px"
            },
            attrs: {
              xl: 12
            }
          }, [v_136("a-card", {
            staticClass: "project-card",
            attrs: {
              hoverable: !0,
              bordered: !0
            },
            on: {
              click: function (arg_143) {
                return v_135.GoProject(arg_139.ProjectInfo.uuid);
              }
            }
          }, [v_136("a-card-meta", [v_136("div", {
            staticClass: "projectTitle",
            attrs: {
              slot: "title"
            },
            slot: "title"
          }, [v_136("p", [v_135._v(v_135._s(arg_139.ProjectInfo.name))])]), v_136("div", {
            staticClass: "description",
            attrs: {
              slot: "description"
            },
            slot: "description"
          }, [v_136("p", [v_135._v(v_135._s(arg_139.ProjectInfo.description))])])]), v_136("div", {
            staticClass: "nav-box"
          }, [v_136("div", {
            staticClass: "nav-item"
          }, [v_136("div", {
            staticClass: "top"
          }, [v_135._v(v_135._s(v_135.$t("project.ProjectDeviceCount")))]), v_136("div", {
            staticClass: "bottom"
          }, [v_135._v(v_135._s(arg_139.DeviceCount))])]), v_136("div", {
            staticClass: "nav-item"
          }, [v_136("div", {
            staticClass: "top"
          }, [v_135._v(v_135._s(v_135.$t("project.ProjectAppCount")))]), v_136("div", {
            staticClass: "bottom"
          }, [v_135._v(v_135._s(arg_139.AppCount))])]), v_136("div", {
            staticClass: "nav-item"
          }, [v_136("div", {
            staticClass: "top"
          }, [v_135._v(v_135._s(v_135.$t("project.ProjectDeviceOfflineCount")))]), v_136("div", {
            staticClass: "bottom"
          }, [v_135._v(v_135._s(arg_139.DeviceOffCount))])])]), v_136("div", {
            staticClass: "operate-box"
          }, [v_136("div", {
            staticClass: "create-time"
          }, [v_136("label", {
            attrs: {
              for: "create-time-label"
            }
          }, [v_135._v(v_135._s(v_135.$t("project.ProjectCreateTime")) + ":")]), v_136("span", {
            attrs: {
              id: "create-time-label"
            }
          }, [v_135._v(v_135._s(v_135._f("formatDate")(arg_139.ProjectInfo.CreatedAt)))])]), v_136("div", {
            staticClass: "create-time"
          }, [v_136("label", {
            attrs: {
              for: "create-time-label"
            }
          }, [v_135._v(v_135._s(v_135.$t("project.ProjectCreator")) + ":")]), v_136("span", {
            attrs: {
              id: "creator-label"
            }
          }, [v_135._v(v_135._s(v_135.getI18nUserName(arg_139.ProjectInfo.creator)))])]), v_136("div", {
            staticClass: "operate-btn"
          }, [v_136("a-tooltip", [v_136("template", {
            slot: "title"
          }, [v_135._v(" " + v_135._s(v_135.$t("project.ExportProject")) + " ")]), v_136("button", {
            attrs: {
              type: "default"
            },
            on: {
              click: function (arg_145) {
                return arg_145.stopPropagation(), v_135.openExportProject(arg_145, arg_139.ProjectInfo);
              }
            }
          }, [v_136("a-icon", {
            attrs: {
              type: "export"
            }
          })], 1)], 2), v_136("a-tooltip", [v_136("template", {
            slot: "title"
          }, [v_135._v(" " + v_135._s(v_135.$t("project.EditProject")) + " ")]), v_136("button", {
            attrs: {
              type: "primary"
            },
            on: {
              click: function (arg_147) {
                return arg_147.stopPropagation(), v_135.editProject(arg_147, arg_139.ProjectInfo);
              }
            }
          }, [v_136("a-icon", {
            attrs: {
              type: "edit"
            }
          })], 1)], 2), v_136("a-tooltip", [v_136("template", {
            slot: "title"
          }, [v_135._v(" " + v_135._s(v_135.$t("project.DelProject")) + " ")]), v_136("button", {
            attrs: {
              type: "danger"
            },
            on: {
              click: function (arg_149) {
                return arg_149.stopPropagation(), v_135.delProject(arg_149, arg_139.ProjectInfo);
              }
            }
          }, [v_136("a-icon", {
            staticStyle: {
              color: "#ff4d4f"
            },
            attrs: {
              type: "delete"
            }
          })], 1)], 2)], 1)])], 1)], 1);
        }), 1) : v_136("div", [v_136("a-empty", [v_136("span", {
          attrs: {
            slot: "description"
          },
          slot: "description"
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ProjectEmpty")))])])], 1)])], 1), v_136("a-card", {
          staticStyle: {
            "margin-top": "20px"
          },
          attrs: {
            bordered: !0,
            title: v_135.$t("project.ProjectHelp")
          }
        }, [v_136("a-steps", {
          attrs: {
            type: "navigation",
            current: 4,
            direction: "horizontal"
          }
        }, [v_136("a-step", {
          attrs: {
            status: "finish"
          }
        }, [v_136("template", {
          slot: "title"
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ProjectHelpStep1")) + " ")]), v_136("span", {
          attrs: {
            slot: "description"
          },
          slot: "description"
        }, [v_135._v(v_135._s(v_135.$t("project.ProjectHelpStep1Description")))])], 2), v_136("a-step", [v_136("template", {
          slot: "title"
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ProjectHelpStep2")) + " ")]), v_136("span", {
          attrs: {
            slot: "description"
          },
          slot: "description"
        }, [v_135._v(v_135._s(v_135.$t("project.ProjectHelpStep2Description")))])], 2), v_136("a-step", [v_136("template", {
          slot: "title"
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ProjectHelpStep3")) + " ")]), v_136("span", {
          attrs: {
            slot: "description"
          },
          slot: "description"
        }, [v_135._v(v_135._s(v_135.$t("project.ProjectHelpStep3Description")))])], 2), v_136("a-step", [v_136("template", {
          slot: "title"
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ProjectHelpStep4")) + " ")]), v_136("span", {
          attrs: {
            slot: "description"
          },
          slot: "description"
        }, [v_135._v(v_135._s(v_135.$t("project.ProjectHelpStep4Description")))])], 2), v_136("a-step", {
          attrs: {
            status: "finish"
          }
        }, [v_136("template", {
          slot: "title"
        }, [v_135._v(" " + v_135._s(v_135.$t("project.ProjectHelpStep5")) + " ")]), v_136("span", {
          attrs: {
            slot: "description"
          },
          slot: "description"
        }, [v_135._v(v_135._s(v_135.$t("project.ProjectHelpStep5Description")))])], 2)], 1)], 1)], 1)], 1), v_136("a-modal", {
          attrs: {
            lg: "",
            title: v_135.isEditStatus ? v_135.$t("project.EditProject") : v_135.$t("project.AddProject")
          },
          model: {
            value: v_135.projectVisible,
            callback: function (arg_151) {
              v_135.projectVisible = arg_151;
            },
            expression: "projectVisible"
          }
        }, [v_136("template", {
          slot: "footer"
        }, [v_136("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: v_135.doAddProject
          }
        }, [v_135._v(" " + v_135._s(v_135.$t("displayModel.ModelSure")) + " ")]), v_136("a-button", {
          on: {
            click: function (arg_153) {
              v_135.projectVisible = !1;
            }
          }
        }, [v_135._v(" " + v_135._s(v_135.$t("displayModel.ModelCancel")) + " ")])], 1), v_136("a-form", {
          attrs: {
            form: v_135.AddModelForm,
            "label-col": {
              span: 5
            },
            "wrapper-col": {
              span: 16
            }
          }
        }, [v_136("a-form-item", {
          attrs: {
            label: v_135.$t("project.ProjectName")
          }
        }, [v_136("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ProjectName", {
              rules: [{
                required: !0,
                message: v_135.$t("project.ProjectName")
              }]
            }],
            expression: "['ProjectName', { rules: [{ required: true, message: $t('project.ProjectName') }] }]"
          }]
        })], 1), v_136("a-form-item", {
          attrs: {
            label: v_135.$t("project.ProjectIndustry")
          }
        }, [v_136("a-select", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["ProjectIndustry", {
              rules: [{
                required: !0,
                message: v_135.$t("project.ProjectIndustry")
              }]
            }],
            expression: "['ProjectIndustry', { rules: [{ required: true, message: $t('project.ProjectIndustry') }] }]"
          }],
          staticStyle: {
            width: "100%",
            height: "100%"
          },
          attrs: {
            getPopupContainer: function (arg_155) {
              return arg_155.parentNode || v_135.document.body;
            },
            allowClear: !0,
            dropdownStyle: {
              maxHeight: "500px",
              overflow: "auto"
            },
            dropdownMenuStyle: {
              height: "100%",
              maxHeight: "500px",
              overflow: "auto"
            }
          }
        }, v_135._l(v_135.Industry, function (arg_157) {
          return v_136("a-select-option", {
            key: arg_157.value,
            attrs: {
              value: arg_157.value
            }
          }, [v_135._v(" " + v_135._s(v_135.$t(arg_157.label)) + " ")]);
        }), 1)], 1), v_136("a-form-item", {
          attrs: {
            label: v_135.$t("project.ProjectDescription")
          }
        }, [v_136("Mtextarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["description", {
              rules: [{
                required: !0,
                message: v_135.$t("project.ProjectDescription")
              }]
            }],
            expression: "['description', { rules: [{ required: true, message: $t('project.ProjectDescription') }] }]"
          }],
          attrs: {
            rows: "4",
            showWordLimit: !0,
            maxLength: 100,
            autoSize: !1
          },
          model: {
            value: v_135.textAreValue,
            callback: function (arg_159) {
              v_135.textAreValue = arg_159;
            },
            expression: "textAreValue"
          }
        })], 1)], 1)], 2), v_136("a-modal", {
          attrs: {
            title: v_135.$t("project.ExportProjectTitle"),
            confirmLoading: v_135.exportingProject
          },
          on: {
            ok: v_135.ExportProject,
            cancel: v_135.closeExportProject
          },
          model: {
            value: v_135.exportVisible,
            callback: function (arg_161) {
              v_135.exportVisible = arg_161;
            },
            expression: "exportVisible"
          }
        }, [v_136("div", {
          staticClass: "export-password-row"
        }, [v_136("span", {
          staticClass: "export-password-label"
        }, [v_135._v(v_135._s(v_135.$t("project.ExportPassword")))]), v_136("a-input-password", {
          staticClass: "export-password-input",
          attrs: {
            placeholder: v_135.$t("project.ExportPasswordPlaceholder")
          },
          model: {
            value: v_135.exportOptions.password,
            callback: function (arg_163) {
              v_135.$set(v_135.exportOptions, "password", arg_163);
            },
            expression: "exportOptions.password"
          }
        })], 1), v_136("a-checkbox", {
          model: {
            value: v_135.exportOptions.includeHistory,
            callback: function (arg_165) {
              v_135.$set(v_135.exportOptions, "includeHistory", arg_165);
            },
            expression: "exportOptions.includeHistory"
          }
        }, [v_135._v(v_135._s(v_135.$t("project.ExportIncludeHistory")))]), v_136("a-checkbox", {
          staticStyle: {
            display: "block",
            "margin-top": "12px",
            "margin-left": "0"
          },
          model: {
            value: v_135.exportOptions.includeAlarms,
            callback: function (arg_167) {
              v_135.$set(v_135.exportOptions, "includeAlarms", arg_167);
            },
            expression: "exportOptions.includeAlarms"
          }
        }, [v_135._v(v_135._s(v_135.$t("project.ExportIncludeAlarms")))]), v_136("a-checkbox", {
          staticStyle: {
            display: "block",
            "margin-top": "12px",
            "margin-left": "0"
          },
          model: {
            value: v_135.exportOptions.includeJournals,
            callback: function (arg_169) {
              v_135.$set(v_135.exportOptions, "includeJournals", arg_169);
            },
            expression: "exportOptions.includeJournals"
          }
        }, [v_135._v(v_135._s(v_135.$t("project.ExportIncludeJournals")))])], 1)], 1);
      }, [], !1, null, "676c2958", null);
    arg_2.default = v_17.exports;
  },
  "376d": function (arg_171, arg_172, arg_173) {
    'use strict';

    arg_173("adbb");
  },
  "695d": function (arg_177, arg_178, arg_179) {
    'use strict';

    arg_179("7fd9");
  },
  "7fd9": function (arg_183, arg_184, arg_185) {},
  adbb: function (arg_189, arg_190, arg_191) {},
  daf8: function (arg_195, arg_196, arg_197) {
    'use strict';

    var v_198 = {
        props: {
          showWordLimit: {
            type: Boolean,
            default: !1
          }
        },
        model: {
          prop: "value",
          event: "change"
        },
        computed: {
          textLength: function () {
            return (this.$attrs.value || "").length;
          }
        },
        methods: {
          onChange: function (arg_207) {
            this.$emit("change", arg_207.target.value);
          }
        }
      },
      v_199 = (arg_197("376d"), arg_197("2877")),
      v_200 = Object(v_199.a)(v_198, function () {
        var v_209 = this,
          v_210 = v_209._self._c;
        return v_210("div", {
          staticClass: "textarea-wrapper"
        }, [v_210("a-textarea", v_209._b({
          staticClass: "m-textarea",
          on: {
            change: v_209.onChange
          },
          model: {
            value: v_209.$attrs.value,
            callback: function (arg_213) {
              v_209.$set(v_209.$attrs, "value", arg_213);
            },
            expression: "$attrs.value"
          }
        }, "a-textarea", v_209.$attrs, !1)), v_209.showWordLimit ? v_210("span", {
          staticClass: "m-count"
        }, [v_209._v(v_209._s(v_209.textLength) + "/"), v_209.$attrs.maxLength ? [v_209._v(v_209._s(v_209.$attrs.maxLength))] : v_209._e()], 2) : v_209._e()], 1);
      }, [], !1, null, "b9c09c60", null);
    arg_196.a = v_200.exports;
  }
}]);