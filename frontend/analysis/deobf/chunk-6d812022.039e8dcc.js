(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-6d812022"], {
  2961: function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3("ea1b");
  },
  3138: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9("5edd");
  },
  "5edd": function (arg_13, arg_14, arg_15) {},
  "9cf1": function (arg_19, arg_20, arg_21) {
    'use strict';

    arg_21.r(arg_20), arg_21("a4d3"), arg_21("e01a"), arg_21("b0c0"), arg_21("4de4"), arg_21("7db0"), arg_21("d81d"), arg_21("14d9"), arg_21("fb6a"), arg_21("d3b7"), arg_21("25f0"), arg_21("3ca3"), arg_21("0643"), arg_21("2382"), arg_21("fffc"), arg_21("a573"), arg_21("ddb0");
    var v_22 = arg_21("456a"),
      v_23 = (arg_21("ceac"), arg_21("c2f7")),
      v_24 = arg_21("7424"),
      v_25 = arg_21("93d6"),
      v_26 = {
        name: "DisplayModelList",
        i18n: arg_21("89fe"),
        data: function () {
          return {
            editIndex: 0,
            isEditStatus: 0,
            UserList: [],
            mockData: [],
            targetKeys: [],
            selectDisplayUuid: "",
            showSearch: !0,
            addAuthVisible: !1,
            runtimeDownloadVisible: !1,
            runtimeSearching: !1,
            runtimeDownloading: !1,
            runtimeDownloadApp: null,
            runtimeDevices: [],
            runtimeSelectedKeys: [],
            runtimeCredential: {
              username: "",
              password: ""
            },
            runtimeDeviceColumns: [{
              title: "名称",
              dataIndex: "name"
            }, {
              title: "IP",
              dataIndex: "ip"
            }, {
              title: "版本",
              dataIndex: "version"
            }, {
              title: "类型",
              dataIndex: "device"
            }],
            AddModelForm: this.$form.createForm(this),
            loading: !1,
            uploadDisPlayUrl: v_24.DISPLAYIMAGEUPLOAD,
            visible: !1,
            listIndex: -1,
            pagination: {
              hideOnSinglePage: !0,
              showQuickJumper: !0,
              pageSize: 3
            },
            modelList: []
          };
        },
        components: {
          VueHoverMask: v_23.a
        },
        authorize: {
          addModel: "add",
          editModel: "edit",
          showEditModel: "edit",
          ShowModelUser: "edit",
          AddModelUser: "edit",
          DelModelUser: "edit",
          openRuntimeDownloadModal: "edit",
          downloadRuntimeApp: "edit",
          delModel: "delete"
        },
        mounted: function () {},
        created: function () {
          this.modelList = [], this.SystemUserList(), this.getModelList();
        },
        activated: function () {
          this._hasBeenActivated && (this.modelList = [], this.SystemUserList(), this.getModelList()), this._hasBeenActivated = !0;
        },
        methods: {
          filterOption: function (arg_39, arg_40) {
            return arg_40.description.indexOf(arg_39) > -1;
          },
          handleChange: function (arg_43, arg_44, arg_45) {
            this.targetKeys = [];
            for (var v_46 = [], v_47 = 0; v_47 < arg_45.length; v_47++) for (var v_48 = 0; v_48 < this.UserList.length; v_48++) arg_45[v_47] == this.UserList[v_48].key && v_46.push(this.UserList[v_48]);
            "right" == arg_44 ? this.AddModelUser(v_46) : "left" == arg_44 && this.DelModelUser(v_46), this.targetKeys = arg_43;
          },
          ShowModelUser: function (arg_55) {
            this.targetKeys = [], this.selectDisplayUuid = arg_55, this.addAuthVisible = !0, this.GetDisplayModelUser();
          },
          handleSearch: function (arg_57, arg_58) {},
          updateImageIndex: function (arg_61) {
            this.listIndex = arg_61;
          },
          beforeUpload: function () {
            this.$message.loading({
              content: this.$t("dataModel.opcuaModel.ImportNodeIDLoading"),
              duration: 0
            });
          },
          SystemUserList: function () {
            var v_63 = this;
            v_63.UserList = [], this.messageShowLoad = !0, Object(v_25.h)().then(function (arg_65) {
              if (0 == arg_65.data.code) for (var v_66 = 0; v_66 < arg_65.data.List.length; v_66++) {
                var v_67 = {
                  key: v_66.toString(),
                  title: arg_65.data.List[v_66].name,
                  uuid: arg_65.data.List[v_66].uuid,
                  Username: arg_65.data.List[v_66].Username,
                  chosen: 2 * Math.random() > 1
                };
                v_63.UserList.push(v_67);
              }
            }).finally(function (arg_71) {
              v_63.messageShowLoad = !1, v_63.refIconLoading = !1;
            });
          },
          copyFn: function (arg_73) {
            arg_73 = location.protocol + "//" + location.hostname + ":" + location.port + arg_73;
            var v_74 = document.createElement("input");
            v_74.setAttribute("value", arg_73), document.body.appendChild(v_74), v_74.select();
            try {
              document.execCommand("copy") && (document.body.removeChild(v_74), this.$message.success(this.$t("device.CopySuccess")));
            } catch (v_77) {
              this.$message.error(this.$t("device.CopyFailed"));
            }
          },
          openRuntimeDownloadModal: function (arg_79) {
            this.runtimeDownloadApp = arg_79, this.runtimeDownloadVisible = !0, this.discoverRuntimeDevices();
          },
          discoverRuntimeDevices: function () {
            var v_81 = this;
            this.runtimeSearching = !0, Object(v_22.a)({}).then(function (arg_83) {
              var v_84 = arg_83.data.devices || arg_83.data.Devices || [];
              v_81.runtimeDevices = v_84;
              var v_85 = v_84.map(function (arg_89) {
                return arg_89.ip;
              });
              v_81.runtimeSelectedKeys = v_81.runtimeSelectedKeys.filter(function (arg_91) {
                return -1 !== v_85.indexOf(arg_91);
              }), 1 === v_84.length && 0 === v_81.runtimeSelectedKeys.length && (v_81.runtimeSelectedKeys = [v_84[0].ip]), 0 === v_84.length && v_81.$message.warning("未搜索到在线的LVGL运行时板子", 3);
            }).catch(function () {
              v_81.$message.error("搜索LVGL运行时板子失败", 3);
            }).finally(function () {
              v_81.runtimeSearching = !1;
            });
          },
          onRuntimeDeviceSelect: function (arg_93) {
            this.runtimeSelectedKeys = arg_93;
          },
          downloadRuntimeApp: function () {
            if (this.runtimeDownloadApp && this.runtimeDownloadApp.uuid) {
              var v_95 = this.runtimeSelectedKeys.slice();
              if (0 !== v_95.length) {
                if (this.runtimeCredential.username && this.runtimeCredential.password) {
                  var v_96 = this,
                    v_97 = this.$store && this.$store.state && this.$store.state.setting && this.$store.state.setting.lang || "CN",
                    v_98 = v_95.map(function (arg_103) {
                      return Object(v_22.j)({
                        displayUid: v_96.runtimeDownloadApp.uuid,
                        targetIp: arg_103,
                        username: v_96.runtimeCredential.username,
                        password: v_96.runtimeCredential.password,
                        language: v_97
                      });
                    });
                  this.runtimeDownloading = !0, this.$message.loading({
                    content: "正在下载/升级LVGL运行时...",
                    duration: 0
                  }), Promise.all(v_98).then(function (arg_105) {
                    v_96.$message.destroy();
                    var v_106 = arg_105.find(function (arg_109) {
                      return 200 != arg_109.data.code;
                    });
                    v_106 ? v_96.$message.error(v_106.data.msg || "下载/升级LVGL运行时失败", 3) : (v_96.runtimeDownloadVisible = !1, v_96.$message.success("已下载/升级LVGL运行时", 3));
                  }).catch(function () {
                    v_96.$message.destroy(), v_96.$message.error("下载/升级LVGL运行时失败", 3);
                  }).finally(function () {
                    v_96.runtimeDownloading = !1;
                  });
                } else this.$message.error("请输入运行账号和密码", 3);
              } else this.$message.error("请选择要下载的LVGL运行时板子", 3);
            } else this.$message.error("请选择要下载的应用", 3);
          },
          afterUpload: function (arg_111) {
            if ("done" === arg_111.file.status) {
              var v_112 = arg_111.file.response;
              this.$message.destroy(), 200 == v_112.Code ? (this.modelList[this.listIndex].DisplayImage = v_112.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
            }
          },
          doWhat: function (arg_115) {
            0 == this.isEditStatus ? this.addModel(arg_115) : this.editModel();
          },
          addModel: function (arg_117) {
            var v_118 = this;
            arg_117.preventDefault(), this.AddModelForm.validateFields(function (arg_121) {
              if (!arg_121) {
                var v_122 = {
                    name: v_118.AddModelForm.getFieldValue("name"),
                    description: v_118.AddModelForm.getFieldValue("description"),
                    DisplayType: 1
                  },
                  v_123 = v_118;
                Object(v_22.m)(v_122).then(function (arg_127) {
                  4002 == arg_127.data.code ? (v_123.getModelList(), v_123.visible = !1, v_123.$message.success(v_123.$t("displayModel.AddModelSuccess"), 3)) : 4001 == arg_127.data.code ? v_123.$message.error(v_123.$t("displayModel.ModelExist"), 3) : 4003 == arg_127.data.code ? v_123.$message.error(v_123.$t("displayModel.AddModelFailed"), 3) : 4005 == arg_127.data.code && v_123.$message.error(v_123.$t("displayModel.AppOutCount"), 3);
                });
              }
            });
          },
          showEditModel: function (arg_129, arg_130) {
            this.visible = !0, this.isEditStatus = 1, this.editIndex = arg_130;
            var v_131 = this;
            setTimeout(function () {
              v_131.AddModelForm.setFieldsValue({
                name: arg_129.name,
                uuid: arg_129.uuid,
                description: arg_129.description
              });
            }, 300);
          },
          editModel: function () {
            var v_135 = this;
            this.AddModelForm.validateFields(function (arg_137) {
              if (!arg_137) {
                var v_138 = {
                    uuid: v_135.AddModelForm.getFieldValue("uuid"),
                    updateData: {
                      name: v_135.AddModelForm.getFieldValue("name"),
                      description: v_135.AddModelForm.getFieldValue("description")
                    }
                  },
                  v_139 = v_135;
                Object(v_22.o)(v_138).then(function (arg_143) {
                  if (200 == arg_143.data.code) {
                    v_139.visible = !1;
                    for (var v_144 = 0; v_144 < v_139.modelList.length; v_144++) if (v_139.modelList[v_144].uuid == v_138.uuid) {
                      v_139.modelList[v_144].name = v_138.updateData.name, v_139.modelList[v_144].description = v_138.updateData.description;
                      break;
                    }
                    v_139.$message.success(v_139.$t("displayModel.EditModelSuccess"), 3);
                  } else 4001 == arg_143.data.code ? v_139.$message.error(v_139.$t("displayModel.ModelExist"), 3) : 500 == arg_143.data.code && v_139.$message.error(v_139.$t("displayModel.EditModelFailed"), 3);
                });
              }
            });
          },
          DelModelUser: function (arg_147) {
            var v_148 = this,
              v_149 = [];
            this.messageShowLoad = !0;
            for (var v_150 = 0; v_150 < arg_147.length; v_150++) v_149.push(arg_147[v_150].uuid);
            var v_151 = {
              displayuuid: this.selectDisplayUuid,
              users: v_149
            };
            Object(v_22.c)(v_151).finally(function (arg_157) {
              v_148.messageShowLoad = !1, v_148.refIconLoading = !1;
            });
          },
          AddModelUser: function (arg_159) {
            var v_160 = this,
              v_161 = {
                displayuuid: this.selectDisplayUuid,
                users: arg_159
              };
            this.messageShowLoad = !0, Object(v_22.b)(v_161).finally(function (arg_165) {
              v_160.messageShowLoad = !1, v_160.refIconLoading = !1;
            });
          },
          GetDisplayModelUser: function (arg_167) {
            var v_168 = this,
              v_169 = {
                displayuuid: this.selectDisplayUuid
              };
            this.messageShowLoad = !0, Object(v_22.k)(v_169).then(function (arg_173) {
              if (200 == arg_173.data.code) {
                for (var v_174 = 0; v_174 < arg_173.data.List.length; v_174++) for (var v_175 = 0; v_175 < v_168.UserList.length; v_175++) arg_173.data.List[v_174].suuid == v_168.UserList[v_175].uuid && v_168.targetKeys.push(v_168.UserList[v_175].key);
              }
            }).finally(function (arg_179) {
              v_168.messageShowLoad = !1, v_168.refIconLoading = !1;
            });
          },
          delModel: function (arg_181, arg_182) {
            var v_183 = this;
            this.$confirm({
              title: v_183.$t("displayModel.DelModelConfirm"),
              okText: v_183.$t("displayModel.ConfirmOk"),
              onOk: function () {
                var v_187 = {
                  displayUid: arg_181
                };
                Object(v_22.n)(v_187).then(function (arg_189) {
                  200 == arg_189.data.code ? (v_183.getModelList(), v_183.$message.success(v_183.$t("displayModel.DelModelSuccess"), 3)) : 2004 == arg_189.data.code ? v_183.$message.error(v_183.$t("displayModel.modelHavedBind"), 3) : v_183.$message.error(v_183.$t("displayModel.DelModelFailed"), 3);
                });
              },
              cancelText: v_183.$t("displayModel.ConfirmCancel"),
              onCancel: function () {}
            });
          },
          handleCancel: function (arg_191) {
            this.visible = !1;
          },
          getModelList: function () {
            this.modelList = [];
            var v_193 = this;
            this.loading = !0, Object(v_22.p)({
              DisplayType: 1
            }).then(function (arg_195) {
              if (null != arg_195.data.list) for (var v_196 = 0; v_196 < arg_195.data.list.length; v_196++) {
                var v_197 = {};
                v_197.name = arg_195.data.list[v_196].name, v_197.description = arg_195.data.list[v_196].description, v_197.uuid = arg_195.data.list[v_196].displayUid, "" == arg_195.data.list[v_196].DisplayImage ? v_197.DisplayImage = "" : v_197.DisplayImage = arg_195.data.list[v_196].DisplayImage, v_193.modelList.push(v_197), v_197 = {};
              }
              v_193.loading = !1;
            });
          }
        }
      },
      v_27 = (arg_21("2961"), arg_21("2877")),
      v_28 = Object(v_27.a)(v_26, function () {
        var v_201 = this,
          v_202 = v_201._self._c;
        return v_202("div", {
          staticClass: "display-model-page"
        }, [v_202("a-card", {
          staticClass: "project-list display-model-list-card",
          attrs: {
            loading: v_201.loading,
            bordered: !1,
            title: v_201.$t("displayModel.DisplayList")
          }
        }, [v_202("a", {
          attrs: {
            slot: "extra"
          },
          slot: "extra"
        }, [v_202("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: "add",
            expression: "`add`",
            arg: "role"
          }],
          attrs: {
            type: "primary",
            icon: "plus"
          },
          on: {
            click: function (arg_205) {
              v_201.visible = !0, v_201.isEditStatus = 0;
            }
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("displayModel.AddModel")) + " ")])], 1), v_202("a-list", {
          attrs: {
            grid: {
              gutter: 16,
              column: 3
            },
            dataSource: v_201.modelList,
            pagination: v_201.pagination
          },
          scopedSlots: v_201._u([{
            key: "renderItem",
            fn: function (arg_207, arg_208) {
              return v_202("a-list-item", {}, [v_202("a-card", {
                staticClass: "display-model-card",
                attrs: {
                  id: "displayCard",
                  hoverable: ""
                },
                scopedSlots: v_201._u([{
                  key: "cover",
                  fn: function () {
                    return [v_202("vue-hover-mask", {
                      scopedSlots: v_201._u([{
                        key: "action",
                        fn: function () {
                          return [v_202("div", {
                            staticClass: "display-model-upload-mask",
                            on: {
                              click: function (arg_211) {
                                return v_201.updateImageIndex(arg_208);
                              }
                            }
                          }, [v_202("a-upload", {
                            attrs: {
                              progress: "line",
                              name: "file",
                              multiple: !0,
                              action: v_201.uploadDisPlayUrl + "/" + arg_207.uuid,
                              showUploadList: !1,
                              beforeUpload: v_201.beforeUpload
                            },
                            on: {
                              change: v_201.afterUpload
                            }
                          }, [v_202("a-row", [v_202("span", {
                            staticClass: "display-model-upload-icon"
                          }, [v_202("a-icon", {
                            attrs: {
                              type: "upload"
                            }
                          })], 1)]), v_202("a-row", [v_202("span", {
                            staticClass: "display-model-upload-text"
                          }, [v_201._v(v_201._s(v_201.$t("displayModel.UploadImage")))])])], 1)], 1)];
                        },
                        proxy: !0
                      }], null, !0)
                    }, [v_202("img", {
                      staticClass: "display-model-cover",
                      attrs: {
                        src: "" == arg_207.DisplayImage ? "/static/images/appDefaultCover.svg" : arg_207.DisplayImage
                      }
                    })])];
                  },
                  proxy: !0
                }, {
                  key: "actions",
                  fn: function () {
                    return [v_202("router-link", {
                      directives: [{
                        name: "auth",
                        rawName: "v-auth:role",
                        value: "edit",
                        expression: "`edit`",
                        arg: "role"
                      }],
                      staticClass: "display-model-action",
                      attrs: {
                        to: "/DisPlayEditor/".concat(arg_207.uuid),
                        target: "_blank"
                      }
                    }, [v_202("a-icon", {
                      attrs: {
                        type: "form"
                      }
                    }), v_201._v(" " + v_201._s(v_201.$t("displayModel.ModelDesign")))], 1), v_202("router-link", {
                      staticClass: "display-model-action",
                      attrs: {
                        to: "/AppRun/".concat(arg_207.uuid),
                        target: "_blank"
                      }
                    }, [v_202("a-icon", {
                      attrs: {
                        type: "play-circle"
                      }
                    }), v_201._v(" " + v_201._s(v_201.$t("displayModel.modelRun")))], 1), v_202("a-dropdown", {
                      scopedSlots: v_201._u([{
                        key: "overlay",
                        fn: function () {
                          return [v_202("a-menu", [v_202("a-menu-item", [v_202("a", {
                            directives: [{
                              name: "auth",
                              rawName: "v-auth:role",
                              value: "edit",
                              expression: "`edit`",
                              arg: "role"
                            }],
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "13px"
                            },
                            on: {
                              click: function (arg_213) {
                                return v_201.ShowModelUser(arg_207.uuid);
                              }
                            }
                          }, [v_202("icon-font", {
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "15px"
                            },
                            attrs: {
                              type: "icon-authority"
                            }
                          }), v_201._v(" " + v_201._s(v_201.$t("displayModel.Auth")))], 1)]), v_202("a-menu-item", [v_202("a", {
                            directives: [{
                              name: "auth",
                              rawName: "v-auth:role",
                              value: "edit",
                              expression: "`edit`",
                              arg: "role"
                            }],
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "13px"
                            },
                            on: {
                              click: function (arg_215) {
                                return v_201.copyFn("/#/AppRun/".concat(arg_207.uuid));
                              }
                            }
                          }, [v_202("a-icon", {
                            attrs: {
                              type: "share-alt"
                            }
                          }), v_201._v(" " + v_201._s(v_201.$t("displayModel.ModelShare")))], 1)]), v_202("a-menu-item", [v_202("a", {
                            directives: [{
                              name: "auth",
                              rawName: "v-auth:role",
                              value: "edit",
                              expression: "`edit`",
                              arg: "role"
                            }],
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "13px"
                            },
                            on: {
                              click: function (arg_217) {
                                return v_201.openRuntimeDownloadModal(arg_207);
                              }
                            }
                          }, [v_202("a-icon", {
                            attrs: {
                              type: "download"
                            }
                          }), v_201._v(" 下载")], 1)]), v_202("a-menu-item", [v_202("a", {
                            directives: [{
                              name: "auth",
                              rawName: "v-auth:role",
                              value: "edit",
                              expression: "`edit`",
                              arg: "role"
                            }],
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "13px"
                            },
                            on: {
                              click: function (arg_219) {
                                return v_201.showEditModel(arg_207, arg_208);
                              }
                            }
                          }, [v_202("a-icon", {
                            attrs: {
                              type: "edit"
                            }
                          }), v_201._v(" " + v_201._s(v_201.$t("displayModel.ModelEdit")))], 1)]), v_202("a-menu-item", [v_202("a", {
                            directives: [{
                              name: "auth",
                              rawName: "v-auth:role",
                              value: "delete",
                              expression: "`delete`",
                              arg: "role"
                            }],
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "13px"
                            },
                            on: {
                              click: function (arg_221) {
                                return v_201.delModel(arg_207.uuid, arg_208);
                              }
                            }
                          }, [v_202("a-icon", {
                            attrs: {
                              type: "delete"
                            }
                          }), v_201._v(" " + v_201._s(v_201.$t("displayModel.ModelDelete")))], 1)])], 1)];
                        },
                        proxy: !0
                      }], null, !0)
                    }, [v_202("a", {
                      staticClass: "ant-dropdown-link display-model-action display-model-action-muted",
                      on: {
                        click: function (arg_223) {
                          arg_223.preventDefault();
                        }
                      }
                    }, [v_201._v(" " + v_201._s(v_201.$t("displayModel.More")) + " "), v_202("a-icon", {
                      attrs: {
                        type: "down"
                      }
                    })], 1)])];
                  },
                  proxy: !0
                }], null, !0)
              }, [v_202("a-card-meta", {
                attrs: {
                  title: arg_207.name,
                  description: arg_207.description
                }
              })], 1)], 1);
            }
          }])
        })], 1), v_202("a-modal", {
          attrs: {
            title: v_201.$t("displayModel.AddModel")
          },
          model: {
            value: v_201.visible,
            callback: function (arg_225) {
              v_201.visible = arg_225;
            },
            expression: "visible"
          }
        }, [v_202("template", {
          slot: "footer"
        }, [v_202("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: 0 === v_201.isEditStatus ? "add" : "edit",
            expression: "isEditStatus===0 ? `add` : `edit`",
            arg: "role"
          }],
          attrs: {
            type: "primary"
          },
          on: {
            click: v_201.doWhat
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("displayModel.ModelSure")) + " ")]), v_202("a-button", {
          on: {
            click: v_201.handleCancel
          }
        }, [v_201._v(" " + v_201._s(v_201.$t("displayModel.ModelCancel")) + " ")])], 1), v_202("a-form", {
          attrs: {
            form: v_201.AddModelForm,
            "label-col": {
              span: 3
            },
            "wrapper-col": {
              span: 18
            }
          }
        }, [v_202("a-form-item", {
          attrs: {
            label: v_201.$t("displayModel.ModelName")
          }
        }, [v_202("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_201.$t("displayModel.ModelName")
              }]
            }],
            expression: "['name', { rules: [{ required: true, message: $t('displayModel.ModelName') }] }]"
          }]
        })], 1), v_202("a-form-item", {
          attrs: {
            label: v_201.$t("displayModel.ModelDescription")
          }
        }, [v_202("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["description", {
              rules: [{
                required: !0,
                message: v_201.$t("displayModel.ModelDescription")
              }]
            }],
            expression: "['description', { rules: [{ required: true, message: $t('displayModel.ModelDescription') }] }]"
          }]
        })], 1), v_202("a-form-item", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            label: v_201.$t("displayModel.ModelDescription")
          }
        }, [v_202("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["uuid", {
              rules: [{
                required: !1
              }]
            }],
            expression: "['uuid', { rules: [{ required: false }] }]"
          }]
        })], 1)], 1)], 2), v_202("a-modal", {
          attrs: {
            footer: null,
            width: 620,
            wrapClassName: "display-auth-transfer-modal",
            title: v_201.$t("displayModel.AuthManage"),
            bodyStyle: {
              height: "450px"
            }
          },
          model: {
            value: v_201.addAuthVisible,
            callback: function (arg_227) {
              v_201.addAuthVisible = arg_227;
            },
            expression: "addAuthVisible"
          }
        }, [v_202("a-transfer", {
          attrs: {
            listStyle: {
              height: "400px",
              width: "220px"
            },
            titles: [v_201.$t("displayModel.UserList"), v_201.$t("displayModel.AuthUserList")],
            "data-source": v_201.UserList,
            "show-search": "",
            "filter-option": v_201.filterOption,
            "target-keys": v_201.targetKeys,
            render: function (arg_229) {
              return arg_229.title;
            }
          },
          on: {
            change: v_201.handleChange,
            search: v_201.handleSearch
          }
        })], 1), v_202("a-modal", {
          attrs: {
            title: "下载到LVGL运行时",
            "confirm-loading": v_201.runtimeDownloading,
            "ok-text": "下载/升级",
            "cancel-text": "取消",
            width: "720px"
          },
          on: {
            ok: v_201.downloadRuntimeApp
          },
          model: {
            value: v_201.runtimeDownloadVisible,
            callback: function (arg_231) {
              v_201.runtimeDownloadVisible = arg_231;
            },
            expression: "runtimeDownloadVisible"
          }
        }, [v_202("a-form", {
          attrs: {
            "label-col": {
              span: 4
            },
            "wrapper-col": {
              span: 18
            }
          }
        }, [v_202("a-form-item", {
          attrs: {
            label: "运行账号"
          }
        }, [v_202("a-input", {
          attrs: {
            placeholder: "请输入已授权当前应用的用户名"
          },
          model: {
            value: v_201.runtimeCredential.username,
            callback: function (arg_233) {
              v_201.$set(v_201.runtimeCredential, "username", arg_233);
            },
            expression: "runtimeCredential.username"
          }
        })], 1), v_202("a-form-item", {
          attrs: {
            label: "运行密码"
          }
        }, [v_202("a-input-password", {
          attrs: {
            placeholder: "请输入运行账号密码"
          },
          model: {
            value: v_201.runtimeCredential.password,
            callback: function (arg_235) {
              v_201.$set(v_201.runtimeCredential, "password", arg_235);
            },
            expression: "runtimeCredential.password"
          }
        })], 1), v_202("a-form-item", {
          attrs: {
            label: "目标板子"
          }
        }, [v_202("a-button", {
          attrs: {
            size: "small",
            icon: "reload",
            loading: v_201.runtimeSearching
          },
          on: {
            click: v_201.discoverRuntimeDevices
          }
        }, [v_201._v("重新搜索")]), v_202("span", {
          staticClass: "runtime-download-hint"
        }, [v_201._v("可选择一块或多块在线板子")])], 1)], 1), v_202("a-table", {
          attrs: {
            size: "small",
            rowKey: "ip",
            pagination: !1,
            loading: v_201.runtimeSearching,
            columns: v_201.runtimeDeviceColumns,
            dataSource: v_201.runtimeDevices,
            "row-selection": {
              selectedRowKeys: v_201.runtimeSelectedKeys,
              onChange: v_201.onRuntimeDeviceSelect
            }
          }
        })], 1)], 1);
      }, [], !1, null, "679534e3", null);
    arg_20.default = v_28.exports;
  },
  c2f7: function (arg_237, arg_238, arg_239) {
    'use strict';

    var v_240 = {
        name: "VueHoverMask",
        methods: {
          handleClick: function () {
            this.$emit("click");
          }
        }
      },
      v_241 = (arg_239("3138"), arg_239("2877")),
      v_242 = Object(v_241.a)(v_240, function () {
        var v_249 = this,
          v_250 = v_249._self._c;
        return v_250("div", {
          staticClass: "vue-hover-mask"
        }, [v_249._t("default"), v_250("span", {
          staticClass: "vue-hover-mask_action",
          on: {
            click: v_249.handleClick
          }
        }, [v_249._t("action")], 2)], 2);
      }, [], !1, null, null, null);
    arg_238.a = v_242.exports;
  },
  ea1b: function (arg_253, arg_254, arg_255) {}
}]);