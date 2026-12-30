(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-2d946314"], {
  "2e3d": function (arg_1, arg_2, arg_3) {},
  5085: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("2e3d");
  },
  "6c1e": function (arg_13, arg_14, arg_15) {
    'use strict';

    arg_15.r(arg_14), arg_15("b0c0"), arg_15("caad"), arg_15("fb6a"), arg_15("b680"), arg_15("ac1f"), arg_15("00b4"), arg_15("2532"), arg_15("5319"), arg_15("498a");
    var v_16 = arg_15("c7eb"),
      v_17 = arg_15("1da1"),
      v_18 = arg_15("7424"),
      v_19 = arg_15("b775");
    function v_20() {
      return v_21.apply(this, arguments);
    }
    function v_21() {
      return (v_21 = Object(v_17.a)(Object(v_16.a)().mark(function v_55() {
        return Object(v_16.a)().wrap(function (arg_57) {
          for (;;) switch (arg_57.prev = arg_57.next) {
            case 0:
              return arg_57.abrupt("return", Object(v_19.g)(v_18.PLUGIN_LIST, v_19.b.GET));
            case 1:
            case "end":
              return arg_57.stop();
          }
        }, v_55);
      }))).apply(this, arguments);
    }
    function v_22(arg_59) {
      return v_23.apply(this, arguments);
    }
    function v_23() {
      return (v_23 = Object(v_17.a)(Object(v_16.a)().mark(function v_62(arg_61) {
        return Object(v_16.a)().wrap(function (arg_65) {
          for (;;) switch (arg_65.prev = arg_65.next) {
            case 0:
              return arg_65.abrupt("return", Object(v_19.g)(v_18.PLUGIN_UPLOAD, v_19.b.POST, arg_61, {
                headers: {
                  "Content-Type": "multipart/form-data"
                },
                timeout: 600000
              }));
            case 1:
            case "end":
              return arg_65.stop();
          }
        }, v_62);
      }))).apply(this, arguments);
    }
    function v_24(arg_67) {
      return v_25.apply(this, arguments);
    }
    function v_25() {
      return (v_25 = Object(v_17.a)(Object(v_16.a)().mark(function v_70(arg_69) {
        return Object(v_16.a)().wrap(function (arg_73) {
          for (;;) switch (arg_73.prev = arg_73.next) {
            case 0:
              return arg_73.abrupt("return", Object(v_19.g)(v_18.PLUGIN_ENABLE, v_19.b.POST, arg_69));
            case 1:
            case "end":
              return arg_73.stop();
          }
        }, v_70);
      }))).apply(this, arguments);
    }
    function v_26(arg_75) {
      return v_27.apply(this, arguments);
    }
    function v_27() {
      return (v_27 = Object(v_17.a)(Object(v_16.a)().mark(function v_78(arg_77) {
        return Object(v_16.a)().wrap(function (arg_81) {
          for (;;) switch (arg_81.prev = arg_81.next) {
            case 0:
              return arg_81.abrupt("return", Object(v_19.g)(v_18.PLUGIN_DISABLE, v_19.b.POST, arg_77));
            case 1:
            case "end":
              return arg_81.stop();
          }
        }, v_78);
      }))).apply(this, arguments);
    }
    function v_28(arg_83) {
      return v_29.apply(this, arguments);
    }
    function v_29() {
      return (v_29 = Object(v_17.a)(Object(v_16.a)().mark(function v_86(arg_85) {
        return Object(v_16.a)().wrap(function (arg_89) {
          for (;;) switch (arg_89.prev = arg_89.next) {
            case 0:
              return arg_89.abrupt("return", Object(v_19.g)(v_18.PLUGIN_DELETE, v_19.b.POST, arg_85));
            case 1:
            case "end":
              return arg_89.stop();
          }
        }, v_86);
      }))).apply(this, arguments);
    }
    var v_30 = /^[A-Za-z0-9_-]{1,64}$/,
      v_31 = {
        name: "PluginManager",
        data: function () {
          return {
            loading: !1,
            list: [],
            columns: [{
              title: "ID",
              dataIndex: "id",
              width: 110
            }, {
              title: "名称",
              dataIndex: "name",
              width: 140
            }, {
              title: "状态",
              dataIndex: "status",
              scopedSlots: {
                customRender: "status"
              },
              width: 90
            }, {
              title: "活动版本",
              dataIndex: "activeFile",
              scopedSlots: {
                customRender: "activeFile"
              },
              width: 200
            }, {
              title: "版本",
              dataIndex: "versions",
              scopedSlots: {
                customRender: "versions"
              },
              width: 100
            }, {
              title: "描述",
              dataIndex: "describe",
              scopedSlots: {
                customRender: "describe"
              },
              width: 180
            }, {
              title: "最后错误",
              dataIndex: "lastError",
              scopedSlots: {
                customRender: "lastError"
              },
              width: 180
            }, {
              title: "操作",
              dataIndex: "action",
              scopedSlots: {
                customRender: "action"
              },
              width: 180
            }],
            uploadVisible: !1,
            uploading: !1,
            uploadForm: {
              id: "",
              name: ""
            },
            uploadFile: null,
            versionVisible: !1,
            activeVersionRecord: {
              activeFile: ""
            },
            versionRows: [],
            versionColumns: [{
              title: "文件",
              dataIndex: "file"
            }, {
              title: "大小",
              dataIndex: "size",
              scopedSlots: {
                customRender: "size"
              },
              width: 100
            }, {
              title: "MD5",
              dataIndex: "md5",
              width: 170
            }, {
              title: "上传时间",
              dataIndex: "uploadedAt",
              width: 170
            }, {
              title: "状态",
              dataIndex: "active",
              scopedSlots: {
                customRender: "active"
              },
              width: 100
            }, {
              title: "操作",
              dataIndex: "op",
              scopedSlots: {
                customRender: "op"
              },
              width: 110
            }]
          };
        },
        computed: {
          uploadFileList: function () {
            return this.uploadFile ? [{
              uid: "-1",
              name: this.uploadFile.name,
              status: "done"
            }] : [];
          }
        },
        mounted: function () {
          this.loadList();
        },
        methods: {
          ok: function (arg_91, arg_92) {
            var v_93 = arg_91 && arg_91.data ? arg_91.data : {};
            return 0 !== v_93.code ? (this.$message.error(v_93.msg || "操作失败"), !1) : (arg_92 && this.$message.success(arg_92), !0);
          },
          fail: function (arg_97) {
            this.$message.error(arg_97 && arg_97.response && arg_97.response.data && arg_97.response.data.msg || "请求失败");
          },
          baseName: function (arg_99) {
            if (!arg_99) return "-";
            var v_100 = String(arg_99).replace(/\\/g, "/").split("/");
            return v_100[v_100.length - 1];
          },
          statusColor: function (arg_103) {
            return "running" === arg_103.status && arg_103.enabled ? "green" : "error" === arg_103.status ? "red" : "default";
          },
          statusText: function (arg_105) {
            return "running" === arg_105.status && arg_105.enabled ? "运行中" : "error" === arg_105.status ? "错误" : "已停用";
          },
          formatSize: function (arg_107) {
            return arg_107 || 0 === arg_107 ? arg_107 < 1024 ? arg_107 + " B" : arg_107 < 1048576 ? (arg_107 / 1024).toFixed(1) + " KB" : (arg_107 / 1024 / 1024).toFixed(1) + " MB" : "-";
          },
          loadList: function () {
            var v_109 = this;
            return this.loading = !0, v_20().then(function (arg_111) {
              v_109.loading = !1, v_109.ok(arg_111) && (v_109.list = arg_111.data.data && arg_111.data.data.list || []);
            }).catch(function (arg_113) {
              v_109.loading = !1, v_109.fail(arg_113);
            });
          },
          openUpload: function () {
            this.uploadForm = {
              id: "",
              name: ""
            }, this.uploadFile = null, this.uploadVisible = !0;
          },
          beforeUpload: function (arg_115) {
            var v_116 = arg_115 && (arg_115.name || arg_115.originFileObj && arg_115.originFileObj.name) || "",
              v_117 = String(v_116).replace(/\\/g, "/").split("/").pop(),
              v_118 = v_117.includes(".") ? v_117.split(".").pop().toLowerCase() : "";
            return "dll" !== v_118 && "so" !== v_118 && "zip" !== v_118 ? (this.$message.error("仅支持 .dll / .so 动态库或 .zip 完整包（当前：" + (v_117 || "未知文件") + "）"), !1) : 0 === arg_115.size || arg_115.size > 524288000 ? (this.$message.error("文件大小非法（不能超过 500MB 且不能为空）"), !1) : (this.uploadFile = arg_115.originFileObj || arg_115, !1);
          },
          removeUploadFile: function () {
            return this.uploadFile = null, !0;
          },
          submitUpload: function () {
            var v_123 = this,
              v_124 = (this.uploadForm.id || "").trim();
            if (v_30.test(v_124)) {
              if (this.uploadFile) {
                var v_125 = new FormData();
                v_125.append("id", v_124), v_125.append("name", (this.uploadForm.name || "").trim()), v_125.append("file", this.uploadFile, this.uploadFile.name), this.uploading = !0, v_22(v_125).then(function (arg_129) {
                  if (v_123.uploading = !1, v_123.ok(arg_129)) {
                    var v_130 = (arg_129.data.data || {}).hotLoaded ? "上传成功，已热加载新版本" : "上传成功（插件当前未启用）";
                    v_123.$message.success(v_130), v_123.uploadVisible = !1, v_123.loadList();
                  }
                }).catch(function (arg_133) {
                  v_123.uploading = !1, v_123.fail(arg_133);
                });
              } else this.$message.error("请选择动态库文件");
            } else this.$message.error("插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）");
          },
          handleEnable: function (arg_135) {
            var v_136 = this;
            v_24({
              id: arg_135.id
            }).then(function (arg_139) {
              v_136.ok(arg_139, "已启用") && v_136.loadList();
            }).catch(function (arg_141) {
              return v_136.fail(arg_141);
            });
          },
          handleDisable: function (arg_143) {
            var v_144 = this;
            v_26({
              id: arg_143.id
            }).then(function (arg_147) {
              v_144.ok(arg_147, "已停用") && v_144.loadList();
            }).catch(function (arg_149) {
              return v_144.fail(arg_149);
            });
          },
          handleDelete: function (arg_151) {
            var v_152 = this;
            v_28({
              id: arg_151.id
            }).then(function (arg_155) {
              v_152.ok(arg_155, "已删除") && v_152.loadList();
            }).catch(function (arg_157) {
              return v_152.fail(arg_157);
            });
          },
          openVersions: function (arg_159) {
            this.activeVersionRecord = arg_159, this.versionRows = (arg_159.versions || []).slice().reverse(), this.versionVisible = !0;
          },
          enableVersion: function (arg_161) {
            var v_162 = this;
            v_24({
              id: this.activeVersionRecord.id,
              version: arg_161.file
            }).then(function (arg_165) {
              v_162.ok(arg_165, "已切换到版本 " + v_162.baseName(arg_161.file)) && (v_162.versionVisible = !1, v_162.loadList());
            }).catch(function (arg_167) {
              return v_162.fail(arg_167);
            });
          }
        }
      },
      v_32 = (arg_15("5085"), arg_15("2877")),
      v_33 = Object(v_32.a)(v_31, function () {
        var v_169 = this,
          v_170 = v_169._self._c;
        return v_170("div", {
          staticClass: "plugin-manager"
        }, [v_170("a-card", [v_170("div", {
          staticStyle: {
            "font-size": "16px",
            "font-weight": "600"
          },
          attrs: {
            slot: "title"
          },
          slot: "title"
        }, [v_169._v(" 插件管理 "), v_170("span", {
          staticStyle: {
            "font-size": "12px",
            "font-weight": "400",
            color: "#999",
            "margin-left": "12px"
          }
        }, [v_169._v(" 启用状态下上传新版本会自动热加载（插件动态库常驻，不卸载） ")])]), v_170("a-row", {
          staticStyle: {
            "margin-bottom": "12px"
          }
        }, [v_170("a-col", {
          attrs: {
            span: 24
          }
        }, [v_170("a-button", {
          attrs: {
            icon: "reload",
            loading: v_169.loading
          },
          on: {
            click: v_169.loadList
          }
        }, [v_169._v("刷新")]), v_170("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            type: "primary",
            icon: "upload"
          },
          on: {
            click: v_169.openUpload
          }
        }, [v_169._v("上传插件")]), v_170("a-button", {
          staticStyle: {
            "margin-left": "8px"
          },
          attrs: {
            loading: v_169.loading
          },
          on: {
            click: v_169.loadList
          }
        }, [v_169._v("查询状态")])], 1)], 1), 0 !== v_169.list.length || v_169.loading ? v_169._e() : v_170("a-alert", {
          staticStyle: {
            "margin-bottom": "12px"
          },
          attrs: {
            message: "暂无插件，点击“上传插件”添加动态库",
            type: "info",
            "show-icon": ""
          }
        }), v_170("a-table", {
          attrs: {
            columns: v_169.columns,
            dataSource: v_169.list,
            rowKey: "id",
            pagination: !1,
            loading: v_169.loading,
            size: "middle",
            scroll: {
              x: 1180
            }
          },
          scopedSlots: v_169._u([{
            key: "status",
            fn: function (arg_173, arg_174) {
              return [v_170("a-tag", {
                attrs: {
                  color: v_169.statusColor(arg_174)
                }
              }, [v_169._v(v_169._s(v_169.statusText(arg_174)))])];
            }
          }, {
            key: "activeFile",
            fn: function (arg_177, arg_178) {
              return [v_170("span", {
                attrs: {
                  title: arg_178.activeFile
                }
              }, [v_169._v(v_169._s(v_169.baseName(arg_178.activeFile)))])];
            }
          }, {
            key: "versions",
            fn: function (arg_181, arg_182) {
              return [v_170("a-button", {
                attrs: {
                  type: "link",
                  size: "small"
                },
                on: {
                  click: function (arg_185) {
                    return v_169.openVersions(arg_182);
                  }
                }
              }, [v_169._v(" " + v_169._s((arg_182.versions || []).length) + " 个版本 ")])];
            }
          }, {
            key: "describe",
            fn: function (arg_187, arg_188) {
              return [v_170("span", {
                attrs: {
                  title: arg_188.describe
                }
              }, [v_169._v(v_169._s(arg_188.describe || "-"))])];
            }
          }, {
            key: "lastError",
            fn: function (arg_191, arg_192) {
              return [v_170("span", {
                staticStyle: {
                  color: "#f5222d"
                },
                attrs: {
                  title: arg_192.lastError
                }
              }, [v_169._v(v_169._s(arg_192.lastError || "-"))])];
            }
          }, {
            key: "action",
            fn: function (arg_195, arg_196) {
              return [arg_196.enabled ? v_170("a-popconfirm", {
                attrs: {
                  title: "确认停用该插件？停用后不再接收控制通知和周期调用。",
                  okText: "确认",
                  cancelText: "取消"
                },
                on: {
                  confirm: function (arg_199) {
                    return v_169.handleDisable(arg_196);
                  }
                }
              }, [v_170("a-button", {
                attrs: {
                  type: "link",
                  size: "small"
                }
              }, [v_169._v("停用")])], 1) : v_170("a-button", {
                attrs: {
                  type: "link",
                  size: "small"
                },
                on: {
                  click: function (arg_201) {
                    return v_169.handleEnable(arg_196);
                  }
                }
              }, [v_169._v("启用")]), v_170("a-divider", {
                attrs: {
                  type: "vertical"
                }
              }), v_170("a-popconfirm", {
                attrs: {
                  title: "确认删除该插件？注册表记录将被移除（已加载模块常驻直到进程重启）。",
                  okText: "确认",
                  cancelText: "取消"
                },
                on: {
                  confirm: function (arg_203) {
                    return v_169.handleDelete(arg_196);
                  }
                }
              }, [v_170("a-button", {
                attrs: {
                  type: "link",
                  size: "small"
                }
              }, [v_169._v("删除")])], 1)];
            }
          }])
        })], 1), v_170("a-modal", {
          attrs: {
            visible: v_169.uploadVisible,
            title: "上传插件",
            width: 640,
            confirmLoading: v_169.uploading,
            okText: "上传",
            cancelText: "取消"
          },
          on: {
            cancel: function (arg_205) {
              v_169.uploadVisible = !1;
            },
            ok: v_169.submitUpload
          }
        }, [v_170("a-alert", {
          staticStyle: {
            "margin-bottom": "12px"
          },
          attrs: {
            message: "插件 ID 只允许字母、数字、下划线、连字符（1-64 字符）。可直接上传 .dll / .so，也可上传包含动态库的 .zip 完整包。ISM 不接收运行配置，点名和算法全部写在动态库里；已启用插件上传新版本会立即热加载。",
            type: "info",
            "show-icon": ""
          }
        }), v_170("a-form", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 19
            }
          }
        }, [v_170("a-form-item", {
          attrs: {
            label: "插件 ID",
            required: ""
          }
        }, [v_170("a-input", {
          attrs: {
            placeholder: "例如 agc_algo"
          },
          model: {
            value: v_169.uploadForm.id,
            callback: function (arg_207) {
              v_169.$set(v_169.uploadForm, "id", arg_207);
            },
            expression: "uploadForm.id"
          }
        })], 1), v_170("a-form-item", {
          attrs: {
            label: "显示名称"
          }
        }, [v_170("a-input", {
          attrs: {
            placeholder: "例如 AGC 算法插件"
          },
          model: {
            value: v_169.uploadForm.name,
            callback: function (arg_209) {
              v_169.$set(v_169.uploadForm, "name", arg_209);
            },
            expression: "uploadForm.name"
          }
        })], 1), v_170("a-form-item", {
          attrs: {
            label: "动态库",
            required: ""
          }
        }, [v_170("a-upload", {
          attrs: {
            fileList: v_169.uploadFileList,
            beforeUpload: v_169.beforeUpload,
            accept: ".dll,.so,.zip",
            multiple: !1
          },
          on: {
            remove: v_169.removeUploadFile
          }
        }, [v_170("a-button", [v_170("a-icon", {
          attrs: {
            type: "upload"
          }
        }), v_169._v(" 选择 .dll / .so / .zip ")], 1)], 1)], 1)], 1)], 1), v_170("a-modal", {
          attrs: {
            visible: v_169.versionVisible,
            title: "插件版本",
            width: 780,
            footer: null
          },
          on: {
            cancel: function (arg_211) {
              v_169.versionVisible = !1;
            }
          }
        }, [v_170("a-table", {
          attrs: {
            columns: v_169.versionColumns,
            dataSource: v_169.versionRows,
            rowKey: "file",
            pagination: !1,
            size: "small"
          },
          scopedSlots: v_169._u([{
            key: "size",
            fn: function (arg_213, arg_214) {
              return [v_169._v(" " + v_169._s(v_169.formatSize(arg_214.size)) + " ")];
            }
          }, {
            key: "active",
            fn: function (arg_217, arg_218) {
              return [v_170("a-tag", {
                attrs: {
                  color: arg_218.file === v_169.activeVersionRecord.activeFile ? "green" : "default"
                }
              }, [v_169._v(" " + v_169._s(arg_218.file === v_169.activeVersionRecord.activeFile ? "当前活动" : "历史") + " ")])];
            }
          }, {
            key: "op",
            fn: function (arg_221, arg_222) {
              return [v_170("a-button", {
                attrs: {
                  type: "link",
                  size: "small",
                  disabled: arg_222.file === v_169.activeVersionRecord.activeFile
                },
                on: {
                  click: function (arg_225) {
                    return v_169.enableVersion(arg_222);
                  }
                }
              }, [v_169._v("启用此版本")])];
            }
          }])
        })], 1)], 1);
      }, [], !1, null, "3de13750", null);
    arg_14.default = v_33.exports;
  }
}]);