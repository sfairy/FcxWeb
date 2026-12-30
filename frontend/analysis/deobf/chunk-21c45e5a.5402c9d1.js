(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-21c45e5a"], {
  "376d": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("adbb");
  },
  7528: function (arg_7, arg_8, arg_9) {},
  "8f42": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.r(arg_14), arg_15("b0c0"), arg_15("e9c4"), arg_15("b64b"), arg_15("d3b7");
    var v_16 = arg_15("cf45"),
      v_17 = arg_15("daf8"),
      v_18 = arg_15("f64d"),
      v_19 = arg_15("600d"),
      v_20 = {
        name: "diyDataHistoryTemplete",
        i18n: arg_15("89fe"),
        components: {
          Mtextarea: v_17.a
        },
        data: function () {
          return {
            messageShowLoad: !1,
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            textAreValue: "",
            editVisible: !1,
            addVisible: !1,
            SelectAlarmData: 7,
            SelectPeriod: 3,
            IsExport: !1,
            TimeGeList: [{
              value: 1,
              name: "diyReport.TimeGeOneMin"
            }, {
              value: 2,
              name: "diyReport.TimeGeFiveMin"
            }, {
              value: 3,
              name: "diyReport.TimeGeTenMin"
            }, {
              value: 4,
              name: "diyReport.TimeGeTenFiveMin"
            }, {
              value: 5,
              name: "diyReport.TimeGeTenThreeMin"
            }, {
              value: 6,
              name: "diyReport.TimeGeTenOneHour"
            }, {
              value: 7,
              name: "diyReport.TimeGeTenOneDay"
            }],
            Period: [{
              value: 1,
              name: "diyReportTemplete.PeriodList.oneDay"
            }, {
              value: 2,
              name: "diyReportTemplete.PeriodList.threeDay"
            }, {
              value: 3,
              name: "diyReportTemplete.PeriodList.sevenDay"
            }, {
              value: 4,
              name: "diyReportTemplete.PeriodList.fivethDay"
            }, {
              value: 5,
              name: "diyReportTemplete.PeriodList.onemonth"
            }],
            AddForm: this.$form.createForm(this),
            EditForm: this.$form.createForm(this),
            columns: [{
              slotName: "diyReportTemplete.Name",
              width: "15%",
              scopedSlots: {
                customRender: "Name",
                title: "diyReportTemplete.Name"
              },
              dataIndex: "Name"
            }, {
              width: "20%",
              slotName: "diyReportTemplete.Describe",
              scopedSlots: {
                customRender: "Describe",
                title: "diyReportTemplete.Describe"
              },
              dataIndex: "Describe"
            }, {
              slotName: "configComponent.video.TableVideoOpt",
              width: "20%",
              scopedSlots: {
                customRender: "Opt",
                title: "configComponent.video.TableVideoOpt"
              }
            }],
            dataSource: [],
            SelectDevice: [],
            deviceTreeData: []
          };
        },
        authorize: {
          DelTemplateAction: "delete"
        },
        mounted: function () {
          this.getMonitorTree(), this.GetReportTempletes();
        },
        activated: function () {},
        filters: {
          formatDate: function (arg_33) {
            return Object(v_16.a)(arg_33, "yyyy-MM-dd hh:mm:ss");
          }
        },
        created: function () {},
        watch: {},
        methods: {
          getMonitorTree: function () {
            var v_35 = this;
            this.deviceTreeData = [], Object(v_19.j)().then(function (arg_37) {
              0 == arg_37.data.code && (v_35.deviceTreeData = arg_37.data.list);
            });
          },
          HandExport: function (arg_39) {
            var v_40 = this,
              v_41 = {
                uuid: arg_39.Uuid
              };
            v_40.$message.loading({
              content: v_40.$t("diyReportTemplete.ExportLoading"),
              duration: 0
            }), v_40.IsExport = !0, Object(v_18.e)(v_41).then(function (arg_45) {
              if (0 == arg_45.data.code) {
                v_40.$message.destroy();
                var v_46 = document.createElement("a");
                v_46.href = arg_45.data.path, v_46.setAttribute("download", arg_39.Name + ".zip"), v_46.style.display = "none", document.body.appendChild(v_46), setTimeout(function () {
                  v_46.click(), document.body.removeChild(v_46);
                }, 66);
              } else v_40.IsExport = !1, v_40.$message.destroy(), v_40.$message.error(v_40.$t("diyReportTemplete.HandExportFailed"));
            }).finally(function (arg_49) {
              v_40.IsExport = !1;
            });
          },
          AddTemplateAction: function () {
            var v_51 = this,
              v_52 = this;
            this.AddForm.validateFields(function (arg_55) {
              if (!arg_55) {
                var v_56 = {
                  Name: v_51.AddForm.getFieldValue("Name"),
                  DeviceUuids: JSON.stringify(v_51.SelectDevice),
                  TimeGe: v_51.SelectAlarmData,
                  Period: v_51.SelectPeriod,
                  Describe: v_51.textAreValue
                };
                Object(v_18.a)(v_56).then(function (arg_59) {
                  0 == arg_59.data.code ? (v_52.GetReportTempletes(), v_52.addVisible = !1) : v_52.$message.success(v_52.$t("alarm.trigger.AddFailed"));
                });
              }
            });
          },
          EditTempleteAction: function () {
            var v_61 = this,
              v_62 = this;
            this.EditForm.validateFields(function (arg_65) {
              if (!arg_65) {
                var v_66 = {
                  uuid: v_62.editUuid,
                  data: {
                    Name: v_61.EditForm.getFieldValue("Name"),
                    DeviceUuids: JSON.stringify(v_61.SelectDevice),
                    TimeGe: v_61.SelectAlarmData,
                    Period: v_61.SelectPeriod,
                    Describe: v_61.textAreValue
                  }
                };
                Object(v_18.c)(v_66).then(function (arg_69) {
                  0 == arg_69.data.code ? (v_62.GetReportTempletes(), v_62.$message.success(v_62.$t("alarm.trigger.EditSuccess")), v_62.editVisible = !1) : v_62.$message.success(v_62.$t("VideoManager.EditFailed"));
                });
              }
            });
          },
          goToEdit: function (arg_71) {
            this.editUuid = arg_71.Uuid, this.textAreValue = arg_71.Describe, 0 == arg_71.TimeGe ? this.SelectAlarmData = 7 : this.SelectAlarmData = arg_71.TimeGe, 0 == arg_71.Period ? this.SelectPeriod = 3 : this.SelectPeriod = arg_71.Period;
            try {
              this.SelectDevice = JSON.parse(arg_71.DeviceUuids);
            } catch (v_75) {
              this.SelectDevice = [];
            }
            var v_72 = this;
            this.editVisible = !0, this.$message.loading(this.$t("monitor.loading"), 0.5), setTimeout(function () {
              v_72.EditForm.setFieldsValue({
                Name: arg_71.Name,
                Describe: arg_71.Describe
              });
            }, 200);
          },
          DelTemplateAction: function (arg_77) {
            var v_78 = this,
              v_79 = {
                Uuid: arg_77
              };
            Object(v_18.b)(v_79).then(function (arg_83) {
              0 == arg_83.data.code ? (v_78.GetReportTempletes(), v_78.$message.success(v_78.$t("component.systemImageModel.delImageSuccess")), v_78.addVisible = !1) : v_78.$message.error(v_78.$t("component.systemImageModel.delImageFailed"));
            });
          },
          GetReportTempletes: function () {
            var v_85 = this;
            v_85.loading = !0, this.dataSource = [], Object(v_18.d)().then(function (arg_87) {
              v_85.loading = !1, 0 == arg_87.data.code && (null == arg_87.data.list ? v_85.dataSource = [] : v_85.dataSource = arg_87.data.list);
            }).finally(function (arg_89) {
              v_85.loading = !1;
            });
          }
        }
      },
      v_21 = (arg_15("e524"), arg_15("2877")),
      v_22 = Object(v_21.a)(v_20, function () {
        var v_91 = this,
          v_92 = v_91._self._c;
        return v_92("a-card", [v_92("a-button", {
          attrs: {
            type: "primary"
          },
          on: {
            click: function (arg_95) {
              v_91.addVisible = !0, v_91.textAreValue = "", v_91.SelectDevice = [], v_91.SelectAlarmData = 7, v_91.SelectPeriod = 3;
            }
          }
        }, [v_91._v(" " + v_91._s(v_91.$t("configComponent.video.AddVideo")) + " ")]), v_92("a-divider", {
          attrs: {
            type: "vertical"
          }
        }), v_92("a-button", {
          attrs: {
            disabled: v_91.messageShowLoad,
            type: "default"
          },
          on: {
            click: function (arg_97) {
              return v_91.GetReportTempletes();
            }
          }
        }, [v_91._v(" " + v_91._s(v_91.$t("configComponent.video.VideoRefresh")) + " ")]), v_92("div", {
          staticStyle: {
            "margin-top": "5px"
          }
        }, [v_92("a-table", {
          attrs: {
            rowKey: "Name",
            pagination: v_91.pagination,
            columns: v_91.columns,
            "data-source": v_91.dataSource
          },
          scopedSlots: v_91._u([{
            key: "Status",
            fn: function (arg_99) {
              return v_92("span", {}, [1 == arg_99 ? v_92("div", {
                staticStyle: {
                  color: "#74f808"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("configComponent.video.VideoOnline")) + " ")]) : 0 == arg_99 ? v_92("div", {
                staticStyle: {
                  color: "#ea1111"
                }
              }, [v_91._v(" " + v_91._s(v_91.$t("configComponent.video.VideoOffline")) + " ")]) : v_91._e()]);
            }
          }, {
            key: "Opt",
            fn: function (arg_101, arg_102) {
              return v_92("div", {}, [v_92("a-button", {
                staticStyle: {
                  "margin-right": "2px",
                  padding: "0",
                  cursor: "pointer",
                  color: "#13C2C2"
                },
                attrs: {
                  type: "link",
                  disabled: v_91.IsExport
                },
                on: {
                  click: function (arg_105) {
                    return v_91.goToEdit(arg_102);
                  }
                }
              }, [v_92("a-icon", {
                attrs: {
                  type: "edit"
                }
              }), v_92("span", {
                staticStyle: {
                  "margin-left": "2px"
                }
              }, [v_91._v(v_91._s(v_91.$t("monitor.nodeEdit")))])], 1), v_91._v(" | "), v_92("a-button", {
                staticStyle: {
                  "margin-right": "2px",
                  padding: "0",
                  cursor: "pointer",
                  color: "#13C2C2"
                },
                attrs: {
                  type: "link",
                  disabled: v_91.IsExport
                },
                on: {
                  click: function (arg_107) {
                    return v_91.HandExport(arg_102);
                  }
                }
              }, [v_92("a-icon", {
                attrs: {
                  type: "export"
                }
              }), v_92("span", {
                staticStyle: {
                  "margin-left": "2px"
                }
              }, [v_91._v(v_91._s(v_91.$t("diyReportTemplete.HandExport")))])], 1), v_91._v(" | "), v_92("router-link", {
                staticStyle: {
                  color: "darkorange"
                },
                attrs: {
                  disabled: v_91.IsExport,
                  to: "/Reporting/ReportTempleteContent/".concat(arg_102.Uuid)
                }
              }, [v_92("a-icon", {
                attrs: {
                  type: "file-excel"
                }
              }), v_91._v(v_91._s(v_91.$t("diyReportTemplete.TempleteContent")))], 1), v_91._v(" | "), v_92("a-popconfirm", {
                attrs: {
                  disabled: v_91.IsExport,
                  title: v_91.$t("configComponent.video.DelVideoConfirm"),
                  "ok-text": v_91.$t("component.systemImageModel.delImageYes"),
                  "cancel-text": v_91.$t("component.systemImageModel.delImageNo")
                },
                on: {
                  confirm: function (arg_109) {
                    return v_91.DelTemplateAction(arg_102.Uuid);
                  }
                }
              }, [v_92("a-icon", {
                staticStyle: {
                  color: "red"
                },
                attrs: {
                  slot: "icon",
                  type: "question-circle-o"
                },
                slot: "icon"
              }), v_92("a-icon", {
                attrs: {
                  type: "delete",
                  theme: "twoTone",
                  "two-tone-color": "#eb2f96"
                }
              }), v_92("a", {
                staticStyle: {
                  color: "#eb2f96"
                }
              }, [v_91._v(v_91._s(v_91.$t("configComponent.video.DelVideo")))])], 1)], 1);
            }
          }])
        }, [v_91._l(v_91.columns, function (arg_111, arg_112) {
          return v_92("template", {
            slot: arg_111.slotName
          }, [v_92("span", {
            key: arg_112
          }, [v_91._v(v_91._s(v_91.$t(arg_111.slotName)))])]);
        })], 2)], 1), v_92("a-modal", {
          attrs: {
            title: v_91.$t("configComponent.video.AddVideo")
          },
          on: {
            ok: v_91.AddTemplateAction
          },
          model: {
            value: v_91.addVisible,
            callback: function (arg_115) {
              v_91.addVisible = arg_115;
            },
            expression: "addVisible"
          }
        }, [v_92("a-form", {
          attrs: {
            form: v_91.AddForm,
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 19
            }
          }
        }, [v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReportTemplete.Name")
          }
        }, [v_92("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Name", {
              rules: [{
                required: !0
              }]
            }],
            expression: "[\n              'Name',\n              { rules: [{ required: true}] },\n            ]"
          }]
        })], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("reporting.AlarmHistory.DeviceList")
          }
        }, [v_92("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_91.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_91.$t("reporting.AlarmHistory.DeviceList"),
            "tree-default-expand-all": ""
          },
          model: {
            value: v_91.SelectDevice,
            callback: function (arg_117) {
              v_91.SelectDevice = arg_117;
            },
            expression: "SelectDevice"
          }
        })], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReport.TimeGe")
          }
        }, [v_92("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_91.SelectAlarmData,
            callback: function (arg_119) {
              v_91.SelectAlarmData = arg_119;
            },
            expression: "SelectAlarmData"
          }
        }, v_91._l(v_91.TimeGeList, function (arg_121, arg_122) {
          return v_92("a-select-option", {
            key: arg_122,
            attrs: {
              value: arg_121.value
            }
          }, [v_91._v(" " + v_91._s(v_91.$t(arg_121.name)) + " ")]);
        }), 1)], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReportTemplete.Period")
          }
        }, [v_92("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_91.SelectPeriod,
            callback: function (arg_125) {
              v_91.SelectPeriod = arg_125;
            },
            expression: "SelectPeriod"
          }
        }, v_91._l(v_91.Period, function (arg_127, arg_128) {
          return v_92("a-select-option", {
            key: arg_128,
            attrs: {
              value: arg_127.value
            }
          }, [v_91._v(" " + v_91._s(v_91.$t(arg_127.name)) + " ")]);
        }), 1)], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReportTemplete.Describe")
          }
        }, [v_92("Mtextarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Describe", {
              rules: [{
                required: !0,
                message: v_91.$t("diyReportTemplete.Describe")
              }]
            }],
            expression: "['Describe', { rules: [{ required: true, message: $t('diyReportTemplete.Describe') }] }]"
          }],
          attrs: {
            rows: "4",
            showWordLimit: !0,
            maxLength: 100,
            autoSize: !1
          },
          model: {
            value: v_91.textAreValue,
            callback: function (arg_131) {
              v_91.textAreValue = arg_131;
            },
            expression: "textAreValue"
          }
        })], 1)], 1)], 1), v_92("a-modal", {
          attrs: {
            title: v_91.$t("configComponent.video.AddVideo")
          },
          on: {
            ok: v_91.EditTempleteAction
          },
          model: {
            value: v_91.editVisible,
            callback: function (arg_133) {
              v_91.editVisible = arg_133;
            },
            expression: "editVisible"
          }
        }, [v_92("a-form", {
          attrs: {
            form: v_91.EditForm,
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 19
            }
          }
        }, [v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReportTemplete.Name")
          }
        }, [v_92("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Name", {
              rules: [{
                required: !0
              }]
            }],
            expression: "[\n              'Name',\n              { rules: [{ required: true}] },\n            ]"
          }]
        })], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("reporting.AlarmHistory.DeviceList")
          }
        }, [v_92("a-tree-select", {
          staticStyle: {
            width: "100%"
          },
          attrs: {
            "show-search": "",
            "tree-node-filter-prop": "title",
            "tree-checkable": "",
            "allow-clear": "",
            "dropdown-style": {
              maxHeight: "400px",
              overflow: "auto"
            },
            "tree-data": v_91.deviceTreeData,
            "replace-fields": {
              value: "key",
              title: "text"
            },
            placeholder: v_91.$t("reporting.AlarmHistory.DeviceList"),
            "tree-default-expand-all": ""
          },
          model: {
            value: v_91.SelectDevice,
            callback: function (arg_135) {
              v_91.SelectDevice = arg_135;
            },
            expression: "SelectDevice"
          }
        })], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReport.TimeGe")
          }
        }, [v_92("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_91.SelectAlarmData,
            callback: function (arg_137) {
              v_91.SelectAlarmData = arg_137;
            },
            expression: "SelectAlarmData"
          }
        }, v_91._l(v_91.TimeGeList, function (arg_139, arg_140) {
          return v_92("a-select-option", {
            key: arg_140,
            attrs: {
              value: arg_139.value
            }
          }, [v_91._v(" " + v_91._s(v_91.$t(arg_139.name)) + " ")]);
        }), 1)], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReportTemplete.Period")
          }
        }, [v_92("a-select", {
          staticStyle: {
            width: "100%"
          },
          model: {
            value: v_91.SelectPeriod,
            callback: function (arg_143) {
              v_91.SelectPeriod = arg_143;
            },
            expression: "SelectPeriod"
          }
        }, v_91._l(v_91.Period, function (arg_145, arg_146) {
          return v_92("a-select-option", {
            key: arg_146,
            attrs: {
              value: arg_145.value
            }
          }, [v_91._v(" " + v_91._s(v_91.$t(arg_145.name)) + " ")]);
        }), 1)], 1), v_92("a-form-item", {
          attrs: {
            label: v_91.$t("diyReportTemplete.Describe")
          }
        }, [v_92("Mtextarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["Describe", {
              rules: [{
                required: !0,
                message: v_91.$t("diyReportTemplete.Describe")
              }]
            }],
            expression: "['Describe', { rules: [{ required: true, message: $t('diyReportTemplete.Describe') }] }]"
          }],
          attrs: {
            rows: "4",
            showWordLimit: !0,
            maxLength: 100,
            autoSize: !1
          },
          model: {
            value: v_91.textAreValue,
            callback: function (arg_149) {
              v_91.textAreValue = arg_149;
            },
            expression: "textAreValue"
          }
        })], 1)], 1)], 1)], 1);
      }, [], !1, null, null, null);
    arg_14.default = v_22.exports;
  },
  adbb: function (arg_151, arg_152, arg_153) {},
  daf8: function (arg_157, arg_158, arg_159) {
    'use strict';

    var v_160 = {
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
          onChange: function (arg_169) {
            this.$emit("change", arg_169.target.value);
          }
        }
      },
      v_161 = (arg_159("376d"), arg_159("2877")),
      v_162 = Object(v_161.a)(v_160, function () {
        var v_171 = this,
          v_172 = v_171._self._c;
        return v_172("div", {
          staticClass: "textarea-wrapper"
        }, [v_172("a-textarea", v_171._b({
          staticClass: "m-textarea",
          on: {
            change: v_171.onChange
          },
          model: {
            value: v_171.$attrs.value,
            callback: function (arg_175) {
              v_171.$set(v_171.$attrs, "value", arg_175);
            },
            expression: "$attrs.value"
          }
        }, "a-textarea", v_171.$attrs, !1)), v_171.showWordLimit ? v_172("span", {
          staticClass: "m-count"
        }, [v_171._v(v_171._s(v_171.textLength) + "/"), v_171.$attrs.maxLength ? [v_171._v(v_171._s(v_171.$attrs.maxLength))] : v_171._e()], 2) : v_171._e()], 1);
      }, [], !1, null, "b9c09c60", null);
    arg_158.a = v_162.exports;
  },
  e524: function (arg_177, arg_178, arg_179) {
    'use strict';

    arg_179("7528");
  },
  f64d: function (arg_183, arg_184, arg_185) {
    'use strict';

    arg_185.d(arg_184, "d", function () {
      return v_190;
    }), arg_185.d(arg_184, "a", function () {
      return v_192;
    }), arg_185.d(arg_184, "b", function () {
      return v_194;
    }), arg_185.d(arg_184, "c", function () {
      return v_196;
    }), arg_185.d(arg_184, "f", function () {
      return v_198;
    }), arg_185.d(arg_184, "e", function () {
      return v_200;
    });
    var v_186 = arg_185("c7eb"),
      v_187 = arg_185("1da1"),
      v_188 = arg_185("7424"),
      v_189 = arg_185("b775");
    function v_190(arg_221) {
      return v_191.apply(this, arguments);
    }
    function v_191() {
      return (v_191 = Object(v_187.a)(Object(v_186.a)().mark(function v_224(arg_223) {
        return Object(v_186.a)().wrap(function (arg_227) {
          for (;;) switch (arg_227.prev = arg_227.next) {
            case 0:
              return arg_227.abrupt("return", Object(v_189.g)(v_188.GETREPORTTEMPLETE, v_189.b.POST, arg_223, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_227.stop();
          }
        }, v_224);
      }))).apply(this, arguments);
    }
    function v_192(arg_229) {
      return v_193.apply(this, arguments);
    }
    function v_193() {
      return (v_193 = Object(v_187.a)(Object(v_186.a)().mark(function v_232(arg_231) {
        return Object(v_186.a)().wrap(function (arg_235) {
          for (;;) switch (arg_235.prev = arg_235.next) {
            case 0:
              return arg_235.abrupt("return", Object(v_189.g)(v_188.ADDREPORTTEMPLETE, v_189.b.POST, arg_231, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_235.stop();
          }
        }, v_232);
      }))).apply(this, arguments);
    }
    function v_194(arg_237) {
      return v_195.apply(this, arguments);
    }
    function v_195() {
      return (v_195 = Object(v_187.a)(Object(v_186.a)().mark(function v_240(arg_239) {
        return Object(v_186.a)().wrap(function (arg_243) {
          for (;;) switch (arg_243.prev = arg_243.next) {
            case 0:
              return arg_243.abrupt("return", Object(v_189.g)(v_188.DelREPORTTEMPLETE, v_189.b.POST, arg_239, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_243.stop();
          }
        }, v_240);
      }))).apply(this, arguments);
    }
    function v_196(arg_245) {
      return v_197.apply(this, arguments);
    }
    function v_197() {
      return (v_197 = Object(v_187.a)(Object(v_186.a)().mark(function v_248(arg_247) {
        return Object(v_186.a)().wrap(function (arg_251) {
          for (;;) switch (arg_251.prev = arg_251.next) {
            case 0:
              return arg_251.abrupt("return", Object(v_189.g)(v_188.EDITREPORTTEMPLETE, v_189.b.POST, arg_247, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_251.stop();
          }
        }, v_248);
      }))).apply(this, arguments);
    }
    function v_198(arg_253) {
      return v_199.apply(this, arguments);
    }
    function v_199() {
      return (v_199 = Object(v_187.a)(Object(v_186.a)().mark(function v_256(arg_255) {
        return Object(v_186.a)().wrap(function (arg_259) {
          for (;;) switch (arg_259.prev = arg_259.next) {
            case 0:
              return arg_259.abrupt("return", Object(v_189.g)(v_188.SAVEREPORTTEMPLETE, v_189.b.POST, arg_255, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_259.stop();
          }
        }, v_256);
      }))).apply(this, arguments);
    }
    function v_200(arg_261) {
      return v_201.apply(this, arguments);
    }
    function v_201() {
      return (v_201 = Object(v_187.a)(Object(v_186.a)().mark(function v_264(arg_263) {
        return Object(v_186.a)().wrap(function (arg_267) {
          for (;;) switch (arg_267.prev = arg_267.next) {
            case 0:
              return arg_267.abrupt("return", Object(v_189.g)(v_188.HANDEXPORT, v_189.b.POST, arg_263, {
                timeout: 600000000
              }));
            case 1:
            case "end":
              return arg_267.stop();
          }
        }, v_264);
      }))).apply(this, arguments);
    }
  }
}]);