(window.webpackJsonp = window.webpackJsonp || []).push([["chunk-20ddf892"], {
  4827: function (arg_1, arg_2, arg_3) {},
  7852: function (arg_7, arg_8, arg_9) {
    'use strict';

    arg_9.r(arg_8), arg_9("14d9"), arg_9("c19f"), arg_9("ace4"), arg_9("2c66"), arg_9("249d"), arg_9("40e9"), arg_9("b0c0"), arg_9("d3b7"), arg_9("3ca3"), arg_9("5cc6"), arg_9("907a"), arg_9("9a8c"), arg_9("a975"), arg_9("735e"), arg_9("c1ac"), arg_9("d139"), arg_9("3a7b"), arg_9("986a"), arg_9("1d02"), arg_9("d5d6"), arg_9("82f8"), arg_9("e91f"), arg_9("60bd"), arg_9("5f96"), arg_9("3280"), arg_9("3fcc"), arg_9("ca91"), arg_9("25a1"), arg_9("cd26"), arg_9("3c5d"), arg_9("2954"), arg_9("649e"), arg_9("219c"), arg_9("170b"), arg_9("b39a"), arg_9("6ce5"), arg_9("2834"), arg_9("72f7"), arg_9("4ea1"), arg_9("81b2"), arg_9("ddb0"), arg_9("0eb6"), arg_9("b7ef"), arg_9("8bd4"), arg_9("2b3d"), arg_9("bf19"), arg_9("9861"), arg_9("88a7"), arg_9("271a"), arg_9("5494");
    var v_10 = arg_9("93d6"),
      v_11 = {
        name: "UserAdd",
        i18n: arg_9("89fe"),
        data: function () {
          return {
            pagination: {
              pageSize: 15,
              showSizeChanger: !0
            },
            UserList: [],
            refIconLoading: !1,
            messageShowLoad: !1,
            platformVisible: !1,
            bindingUser: null,
            bindingPlatform: "windows",
            columns: [{
              width: "7%",
              slotName: "dataModel.modelTableIndex",
              scopedSlots: {
                customRender: "serial",
                title: "dataModel.modelTableIndex"
              },
              dataIndex: "ID"
            }, {
              width: "10%",
              slotName: "account.settings.basic.UserName",
              scopedSlots: {
                customRender: "serial",
                title: "account.settings.basic.UserName"
              },
              dataIndex: "Username"
            }, {
              width: "10%",
              slotName: "account.settings.basic.name",
              scopedSlots: {
                customRender: "serial",
                title: "account.settings.basic.name"
              },
              dataIndex: "name"
            }, {
              slotName: "account.settings.basic.position",
              width: "10%",
              scopedSlots: {
                customRender: "serial",
                title: "account.settings.basic.position"
              },
              dataIndex: "job"
            }, {
              width: "10%",
              slotName: "account.settings.basic.phone",
              scopedSlots: {
                customRender: "serial",
                title: "account.settings.basic.phone"
              },
              dataIndex: "phone"
            }, {
              width: "10%",
              slotName: "account.settings.basic.email",
              scopedSlots: {
                customRender: "serial",
                title: "account.settings.basic.email"
              },
              dataIndex: "email"
            }, {
              width: "10%",
              slotName: "account.settings.basic.Role",
              scopedSlots: {
                customRender: "role",
                title: "account.settings.basic.Role"
              },
              dataIndex: "role"
            }, {
              width: "10%",
              title: "设备绑定",
              scopedSlots: {
                customRender: "deviceBinding"
              },
              dataIndex: "device_bind_enabled"
            }, {
              width: "30%",
              title: "操作",
              scopedSlots: {
                customRender: "action",
                title: "dataModel.modelTableOpt"
              }
            }]
          };
        },
        created: function () {
          this.SystemUserList();
        },
        activated: function () {
          this._hasBeenActivated && this.SystemUserList(), this._hasBeenActivated = !0;
        },
        methods: {
          resetLoading: function () {
            this.messageShowLoad = !1, this.refIconLoading = !1;
          },
          refresh: function () {
            this.refIconLoading = !0, this.SystemUserList();
          },
          SystemUserList: function () {
            var v_21 = this;
            v_21.UserList = [], this.messageShowLoad = !0, Object(v_10.k)().then(function (arg_23) {
              0 == arg_23.data.code && (v_21.UserList = arg_23.data.List);
            }).finally(function (arg_25) {
              v_21.resetLoading();
            });
          },
          UserAdd: function () {
            this.$router.push("/Setting/UserAdd");
          },
          UserDel: function (arg_27) {
            var v_28 = this,
              v_29 = {
                id: arg_27.ID,
                Name: arg_27.name
              };
            v_28.messageShowLoad = !0, Object(v_10.i)(v_29).then(function (arg_33) {
              200 == arg_33.data.code && v_28.SystemUserList();
            }).finally(function (arg_35) {
              v_28.resetLoading();
            });
          },
          bindDevice: function (arg_37) {
            this.bindingUser = arg_37, this.bindingPlatform = "windows", this.platformVisible = !0;
          },
          confirmBindDevice: function () {
            var v_39 = this;
            v_39.bindingUser && (v_39.platformVisible = !1, v_39.messageShowLoad = !0, Object(v_10.j)({
              Uuid: v_39.bindingUser.uuid,
              Enabled: !0,
              Platform: v_39.bindingPlatform
            }).then(function (arg_41) {
              if (200 == arg_41.data.code) {
                v_39.downloadInstaller(arg_41.data.installer, arg_41.data.filename);
                var v_42 = "android" === v_39.bindingPlatform || "ios" === v_39.bindingPlatform;
                v_39.$message.success(v_42 ? "移动证书包已下载，请在 App 登录页导入" : "安装包已下载，请在目标电脑运行"), v_39.SystemUserList();
              } else v_39.$message.error(arg_41.data.msg || "证书生成失败");
            }).finally(function () {
              v_39.resetLoading();
            }));
          },
          unbindDevice: function (arg_45) {
            var v_46 = this;
            v_46.messageShowLoad = !0, Object(v_10.j)({
              Uuid: arg_45.uuid,
              Enabled: !1
            }).then(function (arg_49) {
              200 == arg_49.data.code ? (v_46.$message.success("设备绑定已解除"), v_46.SystemUserList()) : v_46.$message.error(arg_49.data.msg || "解绑失败");
            }).finally(function () {
              v_46.resetLoading();
            });
          },
          downloadInstaller: function (arg_51, arg_52) {
            for (var v_53 = window.atob(arg_51), v_54 = new Uint8Array(v_53.length), v_55 = 0; v_55 < v_53.length; v_55++) v_54[v_55] = v_53.charCodeAt(v_55);
            var v_56 = new Blob([v_54], {
                type: "application/octet-stream"
              }),
              v_57 = window.URL.createObjectURL(v_56),
              v_58 = document.createElement("a");
            v_58.href = v_57, v_58.download = arg_52 || "device_installer.cmd", document.body.appendChild(v_58), v_58.click(), document.body.removeChild(v_58), window.URL.revokeObjectURL(v_57);
          }
        }
      },
      v_12 = (arg_9("c01a"), arg_9("2877")),
      v_13 = Object(v_12.a)(v_11, function () {
        var v_67 = this,
          v_68 = v_67._self._c;
        return v_68("a-card", [v_68("a-modal", {
          attrs: {
            title: "选择目标系统",
            "ok-text": "下载安装包",
            "cancel-text": "取消"
          },
          on: {
            ok: v_67.confirmBindDevice
          },
          model: {
            value: v_67.platformVisible,
            callback: function (arg_71) {
              v_67.platformVisible = arg_71;
            },
            expression: "platformVisible"
          }
        }, [v_68("a-radio-group", {
          model: {
            value: v_67.bindingPlatform,
            callback: function (arg_73) {
              v_67.bindingPlatform = arg_73;
            },
            expression: "bindingPlatform"
          }
        }, [v_68("a-radio", {
          attrs: {
            value: "windows"
          }
        }, [v_67._v("Windows")]), v_68("a-radio", {
          attrs: {
            value: "linux"
          }
        }, [v_67._v("Linux")]), v_68("a-radio", {
          attrs: {
            value: "android"
          }
        }, [v_67._v("Android")]), v_68("a-radio", {
          attrs: {
            value: "ios"
          }
        }, [v_67._v("iOS")])], 1), "android" === v_67.bindingPlatform || "ios" === v_67.bindingPlatform ? v_68("p", {
          staticClass: "platform-hint"
        }, [v_67._v("移动端证书包由 App 自动导入，不需要在系统设置中安装证书。")]) : v_68("p", {
          staticClass: "platform-hint"
        }, [v_67._v("安装包会自动导入客户端证书，安装完成后重启浏览器。")])], 1), v_68("a-space", {
          staticClass: "operator"
        }, [v_68("a-button", {
          attrs: {
            type: "primary",
            icon: "user-add"
          },
          on: {
            click: v_67.UserAdd
          }
        }, [v_67._v(v_67._s(v_67.$t("dataModel.newModel")))]), v_68("a-button", {
          attrs: {
            type: "default",
            icon: "sync",
            loading: v_67.refIconLoading
          },
          on: {
            click: function (arg_75) {
              return v_67.refresh();
            }
          }
        }, [v_67._v(v_67._s(v_67.$t("dataModel.refModel")))])], 1), v_68("a-spin", {
          staticStyle: {
            padding: "1px"
          },
          attrs: {
            spinning: v_67.messageShowLoad,
            tip: v_67.$t("account.settings.basic.loading")
          }
        }, [v_68("a-table", {
          attrs: {
            rowKey: "ID",
            pagination: v_67.pagination,
            columns: v_67.columns,
            "data-source": v_67.UserList
          },
          scopedSlots: v_67._u([{
            key: "role",
            fn: function (arg_77) {
              return v_68("div", {}, ["Operator" == arg_77 ? v_68("span", [v_67._v(v_67._s(v_67.$t("account.settings.UserList.RoleOperator")))]) : v_67._e(), "User" == arg_77 ? v_68("span", [v_67._v(v_67._s(v_67.$t("account.settings.UserList.RoleUser")))]) : v_67._e(), "Operator" != arg_77 && "User" != arg_77 ? v_68("span", [v_67._v(v_67._s(arg_77))]) : v_67._e()]);
            }
          }, {
            key: "deviceBinding",
            fn: function (arg_79, arg_80) {
              return v_68("div", {}, [arg_80.device_bind_enabled ? v_68("a-tag", {
                attrs: {
                  color: "green"
                }
              }, [v_67._v("已绑定")]) : v_68("a-tag", [v_67._v("未绑定")])], 1);
            }
          }, {
            key: "action",
            fn: function (arg_83, arg_84) {
              return v_68("div", {}, [v_68("div", {
                staticClass: "user-actions"
              }, [arg_84.device_bind_enabled ? v_68("a-button", {
                attrs: {
                  type: "link",
                  size: "small",
                  icon: "download"
                },
                on: {
                  click: function (arg_87) {
                    return v_67.bindDevice(arg_84);
                  }
                }
              }, [v_67._v("重生成")]) : v_68("a-popconfirm", {
                attrs: {
                  title: "绑定后该账号只能在导入证书的电脑登录，确定继续吗？"
                },
                on: {
                  confirm: function (arg_89) {
                    return v_67.bindDevice(arg_84);
                  }
                }
              }, [v_68("a-button", {
                attrs: {
                  type: "link",
                  size: "small",
                  icon: "lock"
                }
              }, [v_67._v("绑定")])], 1), arg_84.device_bind_enabled ? v_68("a-popconfirm", {
                attrs: {
                  title: "解绑后该账号可以在任意电脑登录，确定继续吗？"
                },
                on: {
                  confirm: function (arg_91) {
                    return v_67.unbindDevice(arg_84);
                  }
                }
              }, [v_68("a-button", {
                attrs: {
                  type: "link",
                  size: "small",
                  icon: "unlock"
                }
              }, [v_67._v("解绑")])], 1) : v_67._e(), v_68("a-popconfirm", {
                attrs: {
                  title: v_67.$t("dataModel.deleteConfirm")
                },
                on: {
                  confirm: function (arg_93) {
                    return v_67.UserDel(arg_84);
                  }
                }
              }, [v_68("a-icon", {
                staticStyle: {
                  color: "red"
                },
                attrs: {
                  slot: "icon",
                  type: "question-circle-o"
                },
                slot: "icon"
              }), v_68("a-button", {
                staticClass: "danger-action",
                attrs: {
                  type: "link",
                  size: "small",
                  icon: "delete"
                }
              }, [v_67._v(v_67._s(v_67.$t("dataModel.delete")))])], 1)], 1)]);
            }
          }])
        }, [v_67._l(v_67.columns, function (arg_95, arg_96) {
          return v_68("template", {
            slot: arg_95.slotName
          }, [v_68("span", {
            key: arg_96
          }, [v_67._v(v_67._s(v_67.$t(arg_95.slotName)))])]);
        })], 2)], 1)], 1);
      }, [], !1, null, "7188c005", null);
    arg_8.default = v_13.exports;
  },
  c01a: function (arg_99, arg_100, arg_101) {
    'use strict';

    arg_101("4827");
  }
}]);