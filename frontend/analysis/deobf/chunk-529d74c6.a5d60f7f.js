(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-529d74c6"], {
  "076f": function (arg_1, arg_2, arg_3) {
    'use strict';

    arg_3.r(arg_2), arg_3("a4d3"), arg_3("e01a"), arg_3("b0c0"), arg_3("14d9"), arg_3("d3b7"), arg_3("25f0");
    var v_4 = arg_3("456a"),
      v_5 = arg_3("c2f7"),
      v_6 = arg_3("7424"),
      v_7 = arg_3("93d6"),
      v_8 = {
        name: "ISM3DAppList",
        i18n: arg_3("89fe"),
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
            AddModelForm: this.$form.createForm(this),
            loading: !1,
            uploadDisPlayUrl: v_6.DISPLAYIMAGEUPLOAD,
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
          VueHoverMask: v_5.a
        },
        authorize: {
          addModel: "add",
          editModel: "edit",
          showEditModel: "edit",
          ShowModelUser: "edit",
          AddModelUser: "edit",
          DelModelUser: "edit",
          delModel: "delete"
        },
        created: function () {
          this.modelList = [], this.SystemUserList(), this.getModelList();
        },
        activated: function () {
          this._hasBeenActivated && (this.modelList = [], this.SystemUserList(), this.getModelList()), this._hasBeenActivated = !0;
        },
        methods: {
          filterOption: function (arg_21, arg_22) {
            return arg_22.description.indexOf(arg_21) > -1;
          },
          handleChange: function (arg_25, arg_26, arg_27) {
            this.targetKeys = [];
            for (var v_28 = [], v_29 = 0; v_29 < arg_27.length; v_29++) for (var v_30 = 0; v_30 < this.UserList.length; v_30++) arg_27[v_29] == this.UserList[v_30].key && v_28.push(this.UserList[v_30]);
            "right" == arg_26 ? this.AddModelUser(v_28) : "left" == arg_26 && this.DelModelUser(v_28), this.targetKeys = arg_25;
          },
          ShowModelUser: function (arg_37) {
            this.targetKeys = [], this.selectDisplayUuid = arg_37, this.addAuthVisible = !0, this.GetDisplayModelUser();
          },
          handleSearch: function (arg_39, arg_40) {},
          updateImageIndex: function (arg_43) {
            this.listIndex = arg_43;
          },
          beforeUpload: function () {
            this.$message.loading({
              content: this.$t("configComponent.uploading"),
              duration: 0
            });
          },
          SystemUserList: function () {
            var v_45 = this;
            v_45.UserList = [], Object(v_7.h)().then(function (arg_47) {
              if (0 == arg_47.data.code) for (var v_48 = 0; v_48 < arg_47.data.List.length; v_48++) {
                var v_49 = {
                  key: v_48.toString(),
                  title: arg_47.data.List[v_48].name,
                  uuid: arg_47.data.List[v_48].uuid,
                  Username: arg_47.data.List[v_48].Username,
                  chosen: 2 * Math.random() > 1
                };
                v_45.UserList.push(v_49);
              }
            }).finally(function () {
              v_45.messageShowLoad = !1, v_45.refIconLoading = !1;
            });
          },
          copyFn: function (arg_53) {
            arg_53 = location.protocol + "//" + location.hostname + ":" + location.port + arg_53;
            var v_54 = document.createElement("input");
            v_54.setAttribute("value", arg_53), document.body.appendChild(v_54), v_54.select();
            try {
              document.execCommand("copy") && (document.body.removeChild(v_54), this.$message.success(this.$t("device.CopySuccess")));
            } catch (v_57) {
              this.$message.error(this.$t("device.CopyFailed"));
            }
          },
          afterUpload: function (arg_59) {
            if ("done" === arg_59.file.status) {
              var v_60 = arg_59.file.response;
              this.$message.destroy(), 200 == v_60.Code ? (this.modelList[this.listIndex].DisplayImage = v_60.Path, this.$message.success(this.$t("component.systemImageModel.uploadSuccess"))) : this.$message.error(this.$t("component.systemImageModel.uploadFailed"));
            }
          },
          doWhat: function (arg_63) {
            0 == this.isEditStatus ? this.addModel(arg_63) : this.editModel();
          },
          addModel: function (arg_65) {
            var v_66 = this;
            arg_65.preventDefault(), this.AddModelForm.validateFields(function (arg_69) {
              if (!arg_69) {
                var v_70 = {
                    name: v_66.AddModelForm.getFieldValue("name"),
                    description: v_66.AddModelForm.getFieldValue("description"),
                    DisplayType: 2
                  },
                  v_71 = v_66;
                Object(v_4.m)(v_70).then(function (arg_75) {
                  4002 == arg_75.data.code ? (v_71.getModelList(), v_71.visible = !1, v_71.$message.success(v_71.$t("displayModel3D.AddModelSuccess"), 3)) : 4001 == arg_75.data.code ? v_71.$message.error(v_71.$t("displayModel3D.ModelExist"), 3) : 4003 == arg_75.data.code ? v_71.$message.error(v_71.$t("displayModel3D.AddModelFailed"), 3) : 4005 == arg_75.data.code && v_71.$message.error(v_71.$t("displayModel3D.AppOutCount"), 3);
                });
              }
            });
          },
          showEditModel: function (arg_77, arg_78) {
            this.visible = !0, this.isEditStatus = 1, this.editIndex = arg_78;
            var v_79 = this;
            setTimeout(function () {
              v_79.AddModelForm.setFieldsValue({
                name: arg_77.name,
                uuid: arg_77.uuid,
                description: arg_77.description
              });
            }, 300);
          },
          editModel: function () {
            var v_83 = this;
            this.AddModelForm.validateFields(function (arg_85) {
              if (!arg_85) {
                var v_86 = {
                    uuid: v_83.AddModelForm.getFieldValue("uuid"),
                    updateData: {
                      name: v_83.AddModelForm.getFieldValue("name"),
                      description: v_83.AddModelForm.getFieldValue("description")
                    }
                  },
                  v_87 = v_83;
                Object(v_4.o)(v_86).then(function (arg_91) {
                  if (200 == arg_91.data.code) {
                    v_87.visible = !1;
                    for (var v_92 = 0; v_92 < v_87.modelList.length; v_92++) if (v_87.modelList[v_92].uuid == v_86.uuid) {
                      v_87.modelList[v_92].name = v_86.updateData.name, v_87.modelList[v_92].description = v_86.updateData.description;
                      break;
                    }
                    v_87.$message.success(v_87.$t("displayModel3D.EditModelSuccess"), 3);
                  } else 4001 == arg_91.data.code ? v_87.$message.error(v_87.$t("displayModel3D.ModelExist"), 3) : 500 == arg_91.data.code && v_87.$message.error(v_87.$t("displayModel3D.EditModelFailed"), 3);
                });
              }
            });
          },
          DelModelUser: function (arg_95) {
            for (var v_96 = this, v_97 = [], v_98 = 0; v_98 < arg_95.length; v_98++) v_97.push(arg_95[v_98].uuid);
            var v_99 = {
              displayuuid: this.selectDisplayUuid,
              users: v_97
            };
            Object(v_4.c)(v_99).finally(function () {
              v_96.messageShowLoad = !1, v_96.refIconLoading = !1;
            });
          },
          AddModelUser: function (arg_105) {
            var v_106 = this,
              v_107 = {
                displayuuid: this.selectDisplayUuid,
                users: arg_105
              };
            Object(v_4.b)(v_107).finally(function () {
              v_106.messageShowLoad = !1, v_106.refIconLoading = !1;
            });
          },
          GetDisplayModelUser: function () {
            var v_111 = this,
              v_112 = {
                displayuuid: this.selectDisplayUuid
              };
            Object(v_4.k)(v_112).then(function (arg_115) {
              if (200 == arg_115.data.code) {
                for (var v_116 = 0; v_116 < arg_115.data.List.length; v_116++) for (var v_117 = 0; v_117 < v_111.UserList.length; v_117++) arg_115.data.List[v_116].suuid == v_111.UserList[v_117].uuid && v_111.targetKeys.push(v_111.UserList[v_117].key);
              }
            }).finally(function () {
              v_111.messageShowLoad = !1, v_111.refIconLoading = !1;
            });
          },
          delModel: function (arg_121, arg_122) {
            var v_123 = this;
            this.$confirm({
              title: v_123.$t("displayModel3D.DelModelConfirm"),
              okText: v_123.$t("displayModel3D.ConfirmOk"),
              onOk: function () {
                var v_127 = {
                  displayUid: arg_121
                };
                Object(v_4.n)(v_127).then(function (arg_129) {
                  200 == arg_129.data.code ? (v_123.getModelList(), v_123.$message.success(v_123.$t("displayModel3D.DelModelSuccess"), 3)) : 2004 == arg_129.data.code ? v_123.$message.error(v_123.$t("displayModel3D.modelHavedBind"), 3) : v_123.$message.error(v_123.$t("displayModel3D.DelModelFailed"), 3);
                });
              },
              cancelText: v_123.$t("displayModel3D.ConfirmCancel"),
              onCancel: function () {}
            });
          },
          handleCancel: function () {
            this.visible = !1;
          },
          getModelList: function () {
            this.modelList = [];
            var v_131 = this;
            this.loading = !0, Object(v_4.p)({
              DisplayType: 2
            }).then(function (arg_133) {
              if (null != arg_133.data.list) for (var v_134 = 0; v_134 < arg_133.data.list.length; v_134++) {
                var v_135 = {};
                v_135.name = arg_133.data.list[v_134].name, v_135.description = arg_133.data.list[v_134].description, v_135.uuid = arg_133.data.list[v_134].displayUid, "" == arg_133.data.list[v_134].DisplayImage ? v_135.DisplayImage = "" : v_135.DisplayImage = arg_133.data.list[v_134].DisplayImage, v_131.modelList.push(v_135), v_135 = {};
              }
              v_131.loading = !1;
            });
          }
        }
      },
      v_9 = (arg_3("e3249"), arg_3("2877")),
      v_10 = Object(v_9.a)(v_8, function () {
        var v_139 = this,
          v_140 = v_139._self._c;
        return v_140("div", {
          staticClass: "digital-twin-page"
        }, [v_140("a-card", {
          staticClass: "project-list digital-twin-list-card",
          attrs: {
            loading: v_139.loading,
            bordered: !1,
            title: v_139.$t("displayModel3D.DisplayList")
          }
        }, [v_140("a", {
          attrs: {
            slot: "extra"
          },
          slot: "extra"
        }, [v_140("a-button", {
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
            click: function (arg_143) {
              v_139.visible = !0, v_139.isEditStatus = 0;
            }
          }
        }, [v_139._v(" " + v_139._s(v_139.$t("displayModel3D.AddModel")) + " ")])], 1), v_140("a-list", {
          attrs: {
            grid: {
              gutter: 16,
              column: 3
            },
            dataSource: v_139.modelList,
            pagination: v_139.pagination
          },
          scopedSlots: v_139._u([{
            key: "renderItem",
            fn: function (arg_145, arg_146) {
              return v_140("a-list-item", {}, [v_140("a-card", {
                staticClass: "digital-twin-card",
                attrs: {
                  id: "display3dCard",
                  hoverable: ""
                },
                scopedSlots: v_139._u([{
                  key: "cover",
                  fn: function () {
                    return [v_140("vue-hover-mask", {
                      scopedSlots: v_139._u([{
                        key: "action",
                        fn: function () {
                          return [v_140("div", {
                            staticClass: "digital-twin-upload-mask",
                            on: {
                              click: function (arg_149) {
                                return v_139.updateImageIndex(arg_146);
                              }
                            }
                          }, [v_140("a-upload", {
                            attrs: {
                              progress: "line",
                              name: "file",
                              multiple: !0,
                              action: v_139.uploadDisPlayUrl + "/" + arg_145.uuid,
                              showUploadList: !1,
                              beforeUpload: v_139.beforeUpload
                            },
                            on: {
                              change: v_139.afterUpload
                            }
                          }, [v_140("a-row", [v_140("span", {
                            staticClass: "digital-twin-upload-icon"
                          }, [v_140("a-icon", {
                            attrs: {
                              type: "upload"
                            }
                          })], 1)]), v_140("a-row", [v_140("span", {
                            staticClass: "digital-twin-upload-text"
                          }, [v_139._v(v_139._s(v_139.$t("displayModel3D.UploadImage")))])])], 1)], 1)];
                        },
                        proxy: !0
                      }], null, !0)
                    }, [v_140("img", {
                      staticClass: "digital-twin-cover",
                      attrs: {
                        src: "" == arg_145.DisplayImage ? "/static/images/appDefaultCover.svg" : arg_145.DisplayImage
                      }
                    })])];
                  },
                  proxy: !0
                }, {
                  key: "actions",
                  fn: function () {
                    return [v_140("router-link", {
                      directives: [{
                        name: "auth",
                        rawName: "v-auth:role",
                        value: "edit",
                        expression: "`edit`",
                        arg: "role"
                      }],
                      staticClass: "digital-twin-action",
                      attrs: {
                        to: "/DisPlay3DEditor/".concat(arg_145.uuid),
                        target: "_blank"
                      }
                    }, [v_140("a-icon", {
                      attrs: {
                        type: "form"
                      }
                    }), v_139._v(" " + v_139._s(v_139.$t("displayModel3D.ModelDesign")))], 1), v_140("router-link", {
                      staticClass: "digital-twin-action",
                      attrs: {
                        to: "/DisPlay3DRunApp/".concat(arg_145.uuid),
                        target: "_blank"
                      }
                    }, [v_140("a-icon", {
                      attrs: {
                        type: "play-circle"
                      }
                    }), v_139._v(" " + v_139._s(v_139.$t("displayModel3D.modelRun")))], 1), v_140("a-dropdown", {
                      scopedSlots: v_139._u([{
                        key: "overlay",
                        fn: function () {
                          return [v_140("a-menu", [v_140("a-menu-item", [v_140("a", {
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
                              click: function (arg_151) {
                                return v_139.ShowModelUser(arg_145.uuid);
                              }
                            }
                          }, [v_140("icon-font", {
                            staticStyle: {
                              color: "#565c64",
                              "font-size": "15px"
                            },
                            attrs: {
                              type: "icon-authority"
                            }
                          }), v_139._v(" " + v_139._s(v_139.$t("displayModel3D.Auth")))], 1)]), v_140("a-menu-item", [v_140("a", {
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
                              click: function (arg_153) {
                                return v_139.copyFn("/#/DisPlay3DRunApp/".concat(arg_145.uuid));
                              }
                            }
                          }, [v_140("a-icon", {
                            attrs: {
                              type: "share-alt"
                            }
                          }), v_139._v(" " + v_139._s(v_139.$t("displayModel3D.ModelShare")))], 1)]), v_140("a-menu-item", [v_140("a", {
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
                              click: function (arg_155) {
                                return v_139.showEditModel(arg_145, arg_146);
                              }
                            }
                          }, [v_140("a-icon", {
                            attrs: {
                              type: "edit"
                            }
                          }), v_139._v(" " + v_139._s(v_139.$t("displayModel3D.ModelEdit")))], 1)]), v_140("a-menu-item", [v_140("a", {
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
                              click: function (arg_157) {
                                return v_139.delModel(arg_145.uuid, arg_146);
                              }
                            }
                          }, [v_140("a-icon", {
                            attrs: {
                              type: "delete"
                            }
                          }), v_139._v(" " + v_139._s(v_139.$t("displayModel3D.ModelDelete")))], 1)])], 1)];
                        },
                        proxy: !0
                      }], null, !0)
                    }, [v_140("a", {
                      staticClass: "ant-dropdown-link digital-twin-action digital-twin-action-muted",
                      on: {
                        click: function (arg_159) {
                          arg_159.preventDefault();
                        }
                      }
                    }, [v_139._v(" " + v_139._s(v_139.$t("displayModel3D.More")) + " "), v_140("a-icon", {
                      attrs: {
                        type: "down"
                      }
                    })], 1)])];
                  },
                  proxy: !0
                }], null, !0)
              }, [v_140("a-card-meta", {
                attrs: {
                  title: arg_145.name,
                  description: arg_145.description
                }
              })], 1)], 1);
            }
          }])
        })], 1), v_140("a-modal", {
          attrs: {
            title: 0 === v_139.isEditStatus ? v_139.$t("displayModel3D.AddModel") : v_139.$t("displayModel3D.EditModelTitle")
          },
          model: {
            value: v_139.visible,
            callback: function (arg_161) {
              v_139.visible = arg_161;
            },
            expression: "visible"
          }
        }, [v_140("template", {
          slot: "footer"
        }, [v_140("a-button", {
          directives: [{
            name: "auth",
            rawName: "v-auth:role",
            value: 0 === v_139.isEditStatus ? "add" : "edit",
            expression: "isEditStatus===0 ? `add` : `edit`",
            arg: "role"
          }],
          attrs: {
            type: "primary"
          },
          on: {
            click: v_139.doWhat
          }
        }, [v_139._v(" " + v_139._s(v_139.$t("displayModel3D.ModelSure")) + " ")]), v_140("a-button", {
          on: {
            click: v_139.handleCancel
          }
        }, [v_139._v(" " + v_139._s(v_139.$t("displayModel3D.ModelCancel")) + " ")])], 1), v_140("a-form", {
          attrs: {
            form: v_139.AddModelForm,
            "label-col": {
              span: 3
            },
            "wrapper-col": {
              span: 18
            }
          }
        }, [v_140("a-form-item", {
          attrs: {
            label: v_139.$t("displayModel3D.ModelName")
          }
        }, [v_140("a-input", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["name", {
              rules: [{
                required: !0,
                message: v_139.$t("displayModel3D.ModelName")
              }]
            }],
            expression: "['name', { rules: [{ required: true, message: $t('displayModel3D.ModelName') }] }]"
          }]
        })], 1), v_140("a-form-item", {
          attrs: {
            label: v_139.$t("displayModel3D.ModelDescription")
          }
        }, [v_140("a-textarea", {
          directives: [{
            name: "decorator",
            rawName: "v-decorator",
            value: ["description", {
              rules: [{
                required: !0,
                message: v_139.$t("displayModel3D.ModelDescription")
              }]
            }],
            expression: "['description', { rules: [{ required: true, message: $t('displayModel3D.ModelDescription') }] }]"
          }]
        })], 1), v_140("a-form-item", {
          staticStyle: {
            display: "none"
          },
          attrs: {
            label: v_139.$t("displayModel3D.ModelDescription")
          }
        }, [v_140("a-input", {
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
        })], 1)], 1)], 2), v_140("a-modal", {
          attrs: {
            footer: null,
            width: 620,
            wrapClassName: "display-auth-transfer-modal",
            title: v_139.$t("displayModel3D.AuthManage"),
            bodyStyle: {
              height: "450px"
            }
          },
          model: {
            value: v_139.addAuthVisible,
            callback: function (arg_163) {
              v_139.addAuthVisible = arg_163;
            },
            expression: "addAuthVisible"
          }
        }, [v_140("a-transfer", {
          attrs: {
            listStyle: {
              height: "400px",
              width: "220px"
            },
            titles: [v_139.$t("displayModel3D.UserList"), v_139.$t("displayModel3D.AuthUserList")],
            "data-source": v_139.UserList,
            "show-search": "",
            "filter-option": v_139.filterOption,
            "target-keys": v_139.targetKeys,
            render: function (arg_165) {
              return arg_165.title;
            }
          },
          on: {
            change: v_139.handleChange,
            search: v_139.handleSearch
          }
        })], 1)], 1);
      }, [], !1, null, "d814995c", null);
    arg_2.default = v_10.exports;
  },
  3138: function (arg_167, arg_168, arg_169) {
    'use strict';

    arg_169("5edd");
  },
  "5edd": function (arg_173, arg_174, arg_175) {},
  67519: function (arg_179, arg_180, arg_181) {},
  c2f7: function (arg_185, arg_186, arg_187) {
    'use strict';

    var v_188 = {
        name: "VueHoverMask",
        methods: {
          handleClick: function () {
            this.$emit("click");
          }
        }
      },
      v_189 = (arg_187("3138"), arg_187("2877")),
      v_190 = Object(v_189.a)(v_188, function () {
        var v_197 = this,
          v_198 = v_197._self._c;
        return v_198("div", {
          staticClass: "vue-hover-mask"
        }, [v_197._t("default"), v_198("span", {
          staticClass: "vue-hover-mask_action",
          on: {
            click: v_197.handleClick
          }
        }, [v_197._t("action")], 2)], 2);
      }, [], !1, null, null, null);
    arg_186.a = v_190.exports;
  },
  e3249: function (arg_201, arg_202, arg_203) {
    'use strict';

    arg_203("67519");
  }
}]);